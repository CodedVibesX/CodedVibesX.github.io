// A local sales exercise. The snapshot rows map to street positions in brooklyn.js.
(() => {
  const $ = id => document.getElementById(id);
  const demo = $('visit-demo'), grid = window.BROOKLYN_GRID, data = window.FOOD_DATA;
  if (!demo || !grid || !data || !window.drawVisitMap) return;
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const control = (cls, text) => {
    const b = el('button', cls, text);
    b.type = 'button';
    return b;
  };
  const records = grid.places.map(([id, v]) => {
    const [name, rawStreet, hood, , type, zip, lat, lon, fresh] = data.spots[id];
    const street = rawStreet.replace(/ (North|South|East|West)-Facing$/i, (_, side) => ' (faces ' + side.toLowerCase() + ')');
    const area = data.hoods[hood].replace(/^Bushwick (North|South)$/, 'Bushwick');
    return {name, street, area, type:data.types[type], zip, fresh:!!fresh, v, id, lat, lon};
  });
  // Snapshots can be reordered. Never bind a new permit to an unrelated street.
  if (records.some(r => Math.hypot(grid.points[r.v][0] - (r.lon+74)*84397,
    grid.points[r.v][1] - (40.75-r.lat)*110570) > 60)) return;
  const graph = grid.points.map(() => []);
  for (const [kind, , ...line] of grid.lines) {
    if (!kind) continue;
    for(let i=1; i<line.length; i++) {
      const a=line[i-1], b=line[i], [x,y]=grid.points[a], [u,v]=grid.points[b];
      const d=Math.hypot(x-u,y-v);
      graph[a].push([b,d]);
      graph[b].push([a,d]);
    }
  }
  // Cache only the origins actually used. Street lengths are projected metres.
  const paths = new Map();
  function from(start) {
    if (paths.has(start)) return paths.get(start);
    const prev=new Int32Array(graph.length).fill(-1);
    const dist=new Float64Array(graph.length).fill(Infinity);
    const queue=[start], queued=new Uint8Array(graph.length);
    dist[start]=0;
    for(let i=0;i<queue.length;i++){
      const a=queue[i]; queued[a]=0;
      for(const [b,w] of graph[a]){
        if(dist[a]+w>=dist[b])continue;
        dist[b]=dist[a]+w;
        prev[b]=a;
        if(!queued[b]){queued[b]=1;queue.push(b);}
      }
    }
    paths.set(start,{prev,dist});
    return paths.get(start);
  }
  const distance=(a,b)=>from(a.v).dist[b.v];
  function streetPath(stops) {
    const path=[stops[0].v];
    for(let i=1;i<stops.length;i++){
      const {prev}=from(stops[i-1].v), leg=[];
      for(let id=stops[i].v;id!==stops[i-1].v;id=prev[id]) {
        if(id<0)throw new Error('No connecting street');
        leg.push(id);
      }
      path.push(...leg.reverse());
    }
    return path.map(i=>grid.points[i]);
  }
  // Bound the search by the best complete route seen. No return leg or assumed origin.
  function plan(input) {
    const pool=Array.from(new Map(input.map(r=>[r.v,r])).values());
    const nearby=new Map(pool.map(a=>[a,pool.filter(b=>a!==b).sort((b,c)=>distance(a,b)-distance(a,c))]));
    let best={length:Infinity,stops:[]};
    function add(steps,length) {
      if(steps.length===5) {best={stops:steps.slice(),length};return;}
      const here=steps[steps.length-1];
      for(const next of nearby.get(here)) {
        const cost=length+distance(here,next);
        if(cost>=best.length)break;
        if(steps.includes(next))continue;
        steps.push(next); add(steps,cost);steps.pop();
      }
    }
    for(const stop of pool)add([stop],0);
    if(best.stops.length) {
      const first=grid.points[best.stops[0].v], last=grid.points[best.stops[4].v];
      if(first[0]+first[1]>last[0]+last[1])best.stops.reverse();
    }
    return best;
  }
  const miles=m=>(m/1609.344).toFixed(2)+' mi';
  const filing=r=>r.fresh?'Filed since October':'Filed before October';
  const marker=n=>String(n+1).padStart(2,'0');
  const menu=$('visit-dialog'), list=$('visit-stops'), pins=$('route-pins'), map=$('route-map');
  const neighborhoods=[...demo.querySelectorAll('[data-area]')];
  const swapIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h17m-4-4 4 4-4 4m5 6H4m4-4-4 4 4 4"/></svg>';
  let area='Williamsburg', pool=[], route, baseline, selected=0, path=[], sites=[];
  function focusStop(i){
    selected=i;
    [...list.children].forEach((row,n)=>{
      row.querySelector('.focus-stop').setAttribute('aria-pressed',String(n===i));
      pins.children[n].setAttribute('aria-pressed',String(n===i));
    });
    const here=route.stops[i], next=route.stops[i===4?3:i+1];
    const feet=Math.max(10, Math.round(distance(here,next)*3.28084/10)*10);
    $('why-number').textContent=marker(i);
    $('why-title').textContent=here.name;
    $('why-detail').textContent=here.type+' · '+filing(here)+'. '+feet.toLocaleString('en-US')+' ft '+(i===4?'from stop 4.':'to stop '+(i+2)+'.');
  }
  function redraw(){
    if(!route || !map.clientWidth)return;
    window.drawVisitMap(map,grid,sites,path);
  }
  function paint(chosen=0){
    list.replaceChildren(); pins.replaceChildren();
    path=streetPath(route.stops);
    sites=route.stops.map(r=>grid.points[r.v]);
    for (const [i,r] of route.stops.entries()){
      const row=el('li'), name=control('focus-stop'), swap=control('swap-stop'), pin=control('visit-pin',i+1);
      const meta=el('span','place-info');
      meta.append(el('strong','place-name',r.name),el('span','place-street',r.street));
      name.append(el('span','place-n',i+1),meta);
      name.onclick=pin.onclick=()=>focusStop(i);
      swap.innerHTML=swapIcon+'Swap';
      swap.setAttribute('aria-label','Swap '+r.name);
      swap.setAttribute('aria-haspopup','dialog');
      swap.onclick=()=>chooseReplacement(i);
      pin.dataset.pin=i;
      pin.setAttribute('aria-label','Stop '+(i+1)+', '+r.name);
      row.append(name,swap);list.append(row);pins.append(pin);
    }
    const delta=route.length-baseline.length;
    $('visit-length').textContent=miles(route.length)+' est.'+(delta>16?'  ·  +'+miles(delta):'');
    $('visit-count').textContent=pool.length+' permits · 5 stops';
    $('visit-reset').disabled=route===baseline;
    focusStop(chosen);redraw();
  }
  function refresh(){
    neighborhoods.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.area===area)));
    pool=records.filter(r=>r.area===area && (!$('visit-fresh').checked||r.fresh));
    baseline=route=plan(pool);
    if(!route.stops.length){demo.hidden=true;return;}
    demo.hidden=false;paint();
  }
  function dialog(title,desc,body){
    $('visit-eyebrow').textContent=area+' · '+miles(route.length)+' estimated';
    $('visit-title').textContent=title;
    $('visit-intro').textContent=desc;
    $('visit-options').replaceChildren(body);
    menu.showModal();
    $('visit-options').scrollTop=0;
  }
  function chooseReplacement(i){
    const choices=el('div','alternates');
    const keep=route.stops.filter((_,n)=>n!==i);
    const options=pool.filter(r=>!route.stops.some(x=>x.v===r.v)).map(r=>({r,trial:plan([...keep,r])}))
      .filter(item=>item.trial.stops.length).sort((a,b)=>a.trial.length-b.trial.length);
    for(const {r,trial} of options){
      const btn=control('alternative'), meta=el('span');
      meta.append(el('strong','',r.name),el('span','',r.street+' · '+filing(r)));
      btn.append(meta,el('b','',miles(trial.length)));
      btn.onclick=()=>{
        menu.close();
        route=trial;
        const n=route.stops.indexOf(r);
        paint(n);list.children[n].querySelector('.focus-stop').focus({preventScroll:true});
      };
      choices.append(btn);
    }
    dialog('Replace '+route.stops[i].name,'Keep your other four visits. Each distance is the new route total after I reorder the stops.', choices);
  }
  function crm(){
    const rows=el('ol','visit-records');
    route.stops.forEach((r,i)=>{
      const li=el('li'),a=el('div'),name=el('strong','',r.name);
      name.dataset.account='';
      a.append(name,el('span','',r.street+', Brooklyn, NY '+r.zip));
      const meta=el('div');
      meta.append(el('b','',r.type),el('span','',filing(r)));
      li.append(el('span','place-n',marker(i)),a,meta);rows.append(li);
    });
    dialog('CRM preview','Five prospects from NYC Open Data. Next step for each account is to verify opening status. Nothing is sent or saved.',rows);
  }
  neighborhoods.forEach(btn=>btn.onclick=()=>{if(area!==btn.dataset.area){area=btn.dataset.area;refresh();}});
  $('visit-fresh').onchange=refresh;
  $('visit-reset').onclick=()=>{route=baseline;paint();list.querySelector('.focus-stop').focus({preventScroll:true});};
  $('visit-crm').onclick=crm;
  $('visit-close').onclick=()=>menu.close();
  menu.addEventListener('click',e=>{if(e.target===menu){
    const r=menu.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)menu.close();
  }});
  refresh();
  if(window.ResizeObserver)new ResizeObserver(redraw).observe(map);
  else window.addEventListener('resize',redraw);
  document.fonts.ready.then(redraw);
})();
