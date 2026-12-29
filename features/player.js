(() => {
 const one=s=>document.querySelector(s);
 const tab=one('[data-role="design"]'), box=one('#demos');
 const players=[...box.querySelectorAll('video')];
 const cover=v=>v.parentElement.querySelector('.film-cover');
 const reveal=v=>v.parentElement.querySelector('.film-fallback').hidden=false;
 const stopOthers=v=>players.forEach(p=>{ if(p!==v && !p.paused)p.pause() });
 function focusFilm(id,time,scroll=true,play=true){
   const v=document.getElementById('watch-'+id);
   if(!players.includes(v))return;
   if(tab && box.hidden)tab.click();
   stopOthers(v);
   const entry=v.closest('.film-entry'),content=entry.getBoundingClientRect();
   if(scroll && (content.top<0 || content.top+v.getBoundingClientRect().height>innerHeight)) entry.scrollIntoView({block:'center',behavior:'instant'});
   if(!play)return;
   cover(v).hidden=true;
   v.controls=true;
   v.currentTime=time;
   v.play().catch(e=>{if(e.name!=='AbortError' && e.name!=='NotAllowedError')reveal(v)});
   v.focus({preventScroll:true});
 }
 for(const v of players){
   v.controls=false;cover(v).hidden=false;
   v.addEventListener('play',()=>{stopOthers(v);cover(v).hidden=true;v.controls=true});
   v.addEventListener('error',()=>reveal(v));
   v.addEventListener('ended',()=>{v.controls=false;cover(v).hidden=false});
   v.addEventListener('timeupdate',()=>{
     const controls=[...v.closest('.film-entry').querySelectorAll('.chapters button')];
     const active=controls.filter(c=>Number(c.dataset.time)<=v.currentTime).pop();
     controls.forEach(c=>{if(c===active&&!v.ended)c.setAttribute('aria-current','true');else c.removeAttribute('aria-current')});
   });
 }
 const match=s=>/^#watch-(clay|varick)-(\d+)$/.exec(s);
 document.addEventListener('click',e=>{
   if (e.defaultPrevented || e.altKey || e.ctrlKey || e.shiftKey || e.metaKey || e.button!==0)return;
   const c=e.target.closest('a,button');
   if(!c)return;
   if(c.matches('#audioNY') || c.matches('[data-intro-open]')) {stopOthers(null);return}
   const m=match(c.hash);
   if(c.dataset.watch || m){
     e.preventDefault();
     const id=c.dataset.watch||m[1], t=Number(c.dataset.time||m?.[2]||0);
     focusFilm(id,t,!c.matches('.film-cover'));
     history.replaceState(null,'','#watch-'+id+'-'+t);
   }else if(c.hash==='#demos' && tab) {
     e.preventDefault();if(box.hidden)tab.click();
     history.replaceState(null,'','#demos');one('#work').scrollIntoView();
   }
 });
 window.addEventListener('pagehide',()=>stopOthers(null));
 const fromUrl=()=>{
   const m=match(location.hash);
   if(m)focusFilm(m[1],Number(m[2]),true,false);
   else if(location.hash==='#demos' && tab) one('#work').scrollIntoView();
 };
 window.addEventListener('load',fromUrl,{once:true});
 window.addEventListener('hashchange',fromUrl);
})();
