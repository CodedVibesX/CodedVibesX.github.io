/* Map engine from the live site, unchanged except: data comes from window.FOOD_DATA (load food.js first). Needs the ids in map_markup.html. */
// The map: New York in ink and grey, one dot per place to eat the city hasn't inspected yet.
// Plain canvas, no libraries. The visitor's location never leaves the browser.
// Version 3: closed, the block is one sentence, Open the map and the credit. Everything else (the counts line, search, Near me,
// the chips, the key, the map and the list) sits in the panel that opens in place. Ink marks places filed since October, grey the earlier ones.
(() => {
  const $ = (id) => document.getElementById(id);
  const canvas = $('map'), box = $('mapbox'), tip = $('tip'), panel = $('panel'), opener = $('open');
  if (!canvas || !canvas.getContext) return;
  opener.hidden = false;
  const ctx = canvas.getContext('2d');
  const prefs = matchMedia('(prefers-reduced-motion: reduce)');
  let calm = prefs.matches;
  const INK = '10,10,10', GREY = '143,143,143', PIN_OLD = '107,107,107', PAPER = '#fafafa', NEW = '196,44,24';
  const PIN = 11, MAXPINS = 9;

  // places in kilometers, so distance on the map is real distance
  const KX = 111.32 * Math.cos((40.7 * Math.PI) / 180), KY = 110.57;
  const px = (lon) => (lon + 73.94) * KX, py = (lat) => (40.7 - lat) * KY;
  let spots = [], dim = [], W = 0, H = 0, dpr = 1, view = { x: 0, y: 0, k: 10 };
  let hits = new Set(), pins = [], you = null, flight = null, frame = 0, ready = false, failed = false, pending = null;

  const size = () => { const b = box.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = b.width; H = b.height; canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); };
  const frameFor = (pts, pad = 1.12, maxK = 300) => {
    const m = 28; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const p of pts) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
    const k = Math.min(maxK, (W - 2 * m) / Math.max(0.3, (x1 - x0) * pad), (H - 2 * m - 30) / Math.max(0.3, (y1 - y0) * pad));
    return { k, x: (x0 + x1) / 2, y: (y0 + y1) / 2 - 12 / k };
  };
  const at = (v, p) => ({ x: (p.x - v.x) * v.k + W / 2, y: (p.y - v.y) * v.k + H / 2 });
  const sx = (x) => (x - view.x) * view.k + W / 2, sy = (y) => (y - view.y) * view.k + H / 2;
  const inside = (x, y, m = 12) => x > -m && x < W + m && y > -m && y < H + m;

  // numbered pins: walk the sorted results and keep only pins that do not touch one already placed
  const choosePins = (list, v) => {
    const out = [];
    for (const p of list) {
      const s = at(v, p);
      if (s.x < PIN + 4 || s.x > W - PIN - 4 || s.y < PIN + 4 || s.y > H - PIN - 34) continue;
      if (out.some((q) => { const t = at(v, q); return Math.hypot(t.x - s.x, t.y - s.y) < PIN * 2 + 6; })) continue;
      out.push(p); if (out.length === MAXPINS) break;
    }
    return out;
  };

  const draw = (t) => {
    frame = 0;
    if (flight) {
      const p = Math.min(1, (t - flight.t) / flight.ms), e = 1 - Math.pow(1 - p, 3);
      const lk = Math.log(flight.a.k) + (Math.log(flight.b.k) - Math.log(flight.a.k)) * e;
      view = { k: Math.exp(lk), x: flight.a.x + (flight.b.x - flight.a.x) * e, y: flight.a.y + (flight.b.y - flight.a.y) * e };
      if (p === 1) flight = null;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const z = Math.min(1, Math.max(0, Math.log(view.k / 12) / Math.log(16)));
    // the city underneath: a very faint texture, lighter than any place on the key, so it never reads as places
    ctx.fillStyle = `rgba(${INK},.06)`; const d = 1.4 + z * 2;
    for (const p of dim) { const x = sx(p.x), y = sy(p.y); if (inside(x, y, 4)) ctx.fillRect(x - d / 2, y - d / 2, d, d); }
    const some = hits.size > 0, r = (W > 600 ? 2 : 1.6) + z * 2.6;
    for (const p of spots) {
      if (some && hits.has(p)) continue;
      const x = sx(p.x), y = sy(p.y); if (!inside(x, y)) continue;
      ctx.fillStyle = some ? `rgba(${INK},.13)` : p.fresh ? `rgba(${NEW},.95)` : `rgba(${GREY},.95)`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
    if (some) {
      // matches stay true to the key: red only if filed since October, the other matches in grey
      for (const p of hits) { if (pins.includes(p)) continue; const x = sx(p.x), y = sy(p.y); if (!inside(x, y)) continue; ctx.fillStyle = p.fresh ? `rgba(${NEW},.95)` : `rgb(${GREY})`; ctx.beginPath(); ctx.arc(x, y, r + 1, 0, 7); ctx.fill(); }
      if (!flight) { drawPins(); scale(); }
    } else if (!flight && ready) scale();
    if (you) {
      const x = sx(you.x), y = sy(you.y);
      // you: a white ring with a thick ink edge and a soft halo, so it never reads as a place
      ctx.fillStyle = `rgba(${INK},.12)`; ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.strokeStyle = `rgb(${INK})`; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); ctx.stroke();
    }
    if (flight) ask();
  };
  let onScreen = false;
  const ask = () => {
    if (!frame && !panel.hidden && !document.hidden && onScreen) frame = requestAnimationFrame(draw);
  };
  const settle = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (flight) { view = flight.b; flight = null; }
    ask();
  };
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    settle();
  }).observe(box);
  prefs.addEventListener('change', () => { calm = prefs.matches; settle(); });
  document.addEventListener('visibilitychange', settle);

  // pins first, then a name beside each pin only where the whole name fits without touching anything
  const drawPins = () => {
    const pts = pins.map((p) => ({ x: sx(p.x), y: sy(p.y), p }));
    const boxes = pts.map((s) => ({ x0: s.x - PIN - 2, x1: s.x + PIN + 2, y0: s.y - PIN - 2, y1: s.y + PIN + 2 }));
    const dots = [];
    for (const p of hits) { if (pins.includes(p)) continue; const x = sx(p.x), y = sy(p.y); if (inside(x, y)) dots.push({ x0: x - 4, x1: x + 4, y0: y - 4, y1: y + 4 }); }
    ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.font = '500 13px "Geist", system-ui, sans-serif';
    const labels = [];
    for (const s of pts) {
      const w = ctx.measureText(s.p.name).width; if (w > 170) continue;
      for (const side of [1, -1]) {
        const x0 = side > 0 ? s.x + PIN + 5 : s.x - PIN - 5 - w, b = { x0: x0 - 3, x1: x0 + w + 3, y0: s.y - 10, y1: s.y + 10 };
        if (b.x0 < 4 || b.x1 > W - 4 || b.y0 < 4 || b.y1 > H - 32) continue;
        const hit = (o) => b.x0 < o.x1 && b.x1 > o.x0 && b.y0 < o.y1 && b.y1 > o.y0;
        if (boxes.some(hit) || dots.some(hit)) continue;
        boxes.push(b); labels.push({ x: x0, y: s.y, t: s.p.name }); break;
      }
    }
    for (const l of labels) { ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(250,250,250,.95)'; ctx.strokeText(l.t, l.x, l.y); ctx.fillStyle = '#0a0a0a'; ctx.fillText(l.t, l.x, l.y); }
    ctx.font = '500 13px "Geist Mono", ui-monospace, monospace'; ctx.textAlign = 'center';
    pts.forEach((s, i) => {
      ctx.fillStyle = s.p.fresh ? `rgb(${NEW})` : `rgb(${PIN_OLD})`; ctx.strokeStyle = PAPER; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(s.x, s.y, PIN, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = PAPER; ctx.fillText(String(i + 1), s.x, s.y + 1);
    });
    ctx.textAlign = 'left';
  };
  // a scale bar in miles, bottom left
  const scale = () => {
    const kmPerMi = 1.609;
    const pick = [0.25, 0.5, 1, 2, 5].find((m) => m * kmPerMi * view.k >= 46) || 5;
    const len = pick * kmPerMi * view.k, x = 12, y = H - 14;
    ctx.strokeStyle = '#0a0a0a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x, y); ctx.lineTo(x + len, y); ctx.lineTo(x + len, y - 5); ctx.stroke();
    ctx.font = '500 13px "Geist Mono", ui-monospace, monospace'; ctx.textBaseline = 'middle';
    const t = pick === 0.25 ? '1/4 mile' : pick === 0.5 ? '1/2 mile' : `${pick} mile${pick > 1 ? 's' : ''}`;
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(250,250,250,.95)'; ctx.strokeText(t, x + len + 8, y - 3); ctx.fillStyle = '#0a0a0a'; ctx.fillText(t, x + len + 8, y - 3);
  };
  // open in place: size the canvas right away, so the frame for the first search uses the real box
  const frameNow = () => (hits.size ? frameFor(you ? [...hits, you] : [...hits], 1.3) : home());
  const setOpen = (on) => {
    if (on === !panel.hidden) return;
    panel.hidden = !on; opener.setAttribute('aria-expanded', String(on)); opener.querySelector('span').textContent = on ? 'Close the map' : 'Open the map';
    if (!on) { tip.hidden = true; return; }
    size(); if (ready) { view = frameNow(); flight = null; } else if (!failed) $('foundsub').textContent = 'Loading the map.'; ask();
  };
  const openMap = () => setOpen(true);
  const fly = (to) => { if (calm) { view = to; flight = null; } else flight = { a: { ...view }, b: to, t: performance.now(), ms: 900 }; ask(); };
  const home = () => frameFor(spots, 1.04);

  // ---------- search ----------
  const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\bst\b\.?/g, 'street').replace(/\bave?\b\.?/g, 'avenue').replace(/\bblvd\b\.?/g, 'boulevard').replace(/\brd\b\.?/g, 'road').replace(/(\d+)(st|nd|rd|th)\b/g, '$1').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  // common ways people type a place: nicknames, spelled out street numbers, a trailing borough or NY
  // the city's data splits Bed Stuy into two neighborhoods, Bedford and Stuyvesant Heights
  const BEDSTUY = ['bedford', 'stuyvesant heights'];
  const ALIAS = { 'bed stuy': BEDSTUY, bedstuy: BEDSTUY, 'bedford stuyvesant': BEDSTUY, 'the bronx': 'bronx', si: 'staten island' };
  const ORD = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10 };
  const BORO_END = /\s+(brooklyn|manhattan|queens|the bronx|bronx|staten island|new york|nyc|ny)$/;
  const tries = (w) => {
    w = ALIAS[w] || w;
    if (Array.isArray(w)) { const set = w, r = spots.filter((p) => p.hoodKey.split('|').some((h) => set.includes(h))); r.via = 'hood'; return r; }
    const zip = /^\d{5}$/.test(w), long = w.length >= 3;
    const ways = [
      ['zip', (p) => zip && p.zip === w],
      ['hood', (p) => p.hoodKey.split('|').some((h) => h === w)],
      ['boro', (p) => p.boroKey === w],
      ['hood', (p) => long && p.hoodKey.includes(w)],
      ['street', (p) => long && ((' ' + p.streetKey + ' ').includes(' ' + w + ' ') || p.streetKey.includes(w))],
      ['name', (p) => long && p.nameKey.includes(w)],
    ];
    for (const [via, f] of ways) { const r = spots.filter(f); if (r.length) { r.via = via; return r; } }
    return [];
  };
  // the whole query first; only if that finds nothing, again without a trailing borough or NY
  const look = (q) => {
    let w = plain(q); if (!w) return null;
    w = w.replace(/\b(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth)\b/g, (x) => String(ORD[x]));
    const r = tries(w); if (r.length) return r;
    let s = w; for (let k = 0; k < 2; k++) { const t = s.replace(BORO_END, ''); if (t) s = t; }
    return s !== w ? tries(s) : r;
  };
  const maps = (p) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${p.name}, ${p.street}, ${p.boro}, NY ${p.zip}`);
  const miles = (km) => { const m = km * 0.621; return m < 0.1 ? 'on your block' : `${m.toFixed(1)} mi`; };
  const toForm = () => { const f = $('find'); const r = f.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * 0.4) f.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); };
  const press = (el) => document.querySelectorAll('.chip-b').forEach((b) => b.setAttribute('aria-pressed', String(b === el)));
  const show = (list, title, sub, from) => {
    tip.hidden = true; $('back').hidden = false; keyOff(list.length > 0);
    $('found').textContent = title; $('foundsub').textContent = sub;
    let to = null;
    if (list.length) { to = frameFor(from ? [...list, from] : list, 1.3); pins = choosePins(list, to); } else pins = [];
    hits = new Set(list);
    const rest = list.filter((p) => !pins.includes(p)), order = from ? list : [...pins, ...rest];
    const ul = $('list'); ul.textContent = ''; ul.scrollTop = 0;
    order.slice(0, 60).forEach((p, i) => {
      const li = document.createElement('li'), a = document.createElement('a'), no = document.createElement('span'), b = document.createElement('b'), s = document.createElement('span'), tag = document.createElement('i');
      a.href = maps(p); a.target = '_blank'; a.rel = 'noopener';
      const pn = pins.indexOf(p); no.className = 'no'; no.textContent = pn >= 0 ? String(pn + 1).padStart(2, '0') : '';
      b.textContent = p.name; s.className = 'ad'; s.textContent = `${p.type}, ${p.street}`;
      tag.textContent = from ? miles(Math.hypot(p.x - from.x, p.y - from.y)) : p.fresh ? 'New' : '';
      if (from) tag.className = 'far';
      a.append(no, b, tag, s); li.append(a); ul.append(li);
    });
    if (order.length > 60) { const li = document.createElement('li'); li.className = 'cut'; li.textContent = `Showing 60 of ${order.length.toLocaleString('en-US')}. Try a street or ZIP to narrow it.`; ul.append(li); }
    if (to) fly(to); else if (ready) fly(home()); else ask();
  };
  const search = (q, chip) => {
    if (!plain(q)) { if (!$('back').hidden) clear(); $('q').focus(); return; }
    openMap();
    if (failed) return;
    if (!ready) { pending = () => search(q, chip); $('foundsub').textContent = 'Loading the map. Your search runs when it lands.'; return; }
    const r = look(q);
    if (r === null) { if (!$('back').hidden) clear(); $('q').focus(); return; }
    you = null;
    press(chip || null); toForm();
    const said = q.trim().length > 40 ? q.trim().slice(0, 40).trimEnd() + '\u2026' : q.trim();
    if (!r.length) { pins = []; show([], `Nothing new for "${said}"`, 'Try a neighborhood like Bushwick, a street like Grand Street, or a ZIP code.'); return; }
    const sorted = [...r].sort((a, b) => b.fresh - a.fresh || a.name.localeCompare(b.name));
    const one = new Set(r.map((p) => p.hood)).size === 1;
    const where = r.via === 'boro' ? (r[0].boro === 'Bronx' ? 'the Bronx' : r[0].boro) : one ? r[0].hood : said.charAt(0).toUpperCase() + said.slice(1);
    const at = r.via === 'street' && !one ? 'on' : 'in'; // "on Grand Street", "in the Bronx"
    const fresh = r.filter((p) => p.fresh).length;
    const lead = fresh ? `${fresh} filed since October, marked New. ` : '';
    show(sorted, `${r.length.toLocaleString('en-US')} new ${r.length === 1 ? 'place' : 'places'} ${at} ${where}`, `${lead}Numbers match the pins. Tap a name to open it in Google Maps.`);
  };
  // a failed Near me clears the old results, so the header never describes a list that is not there
  const sorry = (m) => { clear('Location not available', m); };
  const nearMe = () => {
    const b = $('near'), label = b.lastChild;
    openMap();
    if (failed) return;
    if (!ready) { pending = nearMe; $('foundsub').textContent = 'Loading the map. Near me runs when it lands.'; return; }
    if (!navigator.geolocation) { sorry('This browser can\'t share your location. Type your street instead.'); return; }
    label.textContent = 'Looking...';
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      label.textContent = 'Near me'; const me = { x: px(coords.longitude), y: py(coords.latitude) };
      const r = [...spots].sort((p, q) => Math.hypot(p.x - me.x, p.y - me.y) - Math.hypot(q.x - me.x, q.y - me.y));
      if (Math.hypot(r[0].x - me.x, r[0].y - me.y) > 12) { sorry('You\'re outside New York right now. Try a neighborhood instead.'); return; }
      you = me; $('q').value = ''; press(b); toForm(); show(r.slice(0, 25), '25 closest to you', 'Closest first. Numbers match the pins.', me);
    }, () => { label.textContent = 'Near me'; sorry('I couldn\'t get your location. Type your street instead.'); }, { timeout: 9000, maximumAge: 0 });
  };
  const keyOff = (on) => { document.querySelector('.k-off-w').hidden = !on; };
  const clear = (title, sub) => {
    hits = new Set(); pins = []; you = null; tip.hidden = true; $('back').hidden = true; $('list').textContent = ''; press(null); keyOff(false);
    $('found').textContent = title || `${spots.length.toLocaleString('en-US')} places across the five boroughs`; $('foundsub').textContent = sub || 'Search above, or tap a dot.';
    if (ready) fly(home());
  };
  // Whole city: clear the box too, and keep focus on the page instead of dropping it to the top
  const reset = (e) => {
    clear(); $('q').value = '';
    if (e && e.detail === 0) $('q').focus(); else $('found').focus({ preventScroll: true });
  };

  $('find').addEventListener('submit', (e) => { e.preventDefault(); const v = $('q').value, chip = [...document.querySelectorAll('[data-q]')].find((b) => plain(b.dataset.q) === plain(v)); search(v, chip); });
  document.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => { $('q').value = b.dataset.q; search(b.dataset.q, b); }));
  $('q').addEventListener('input', () => press(null));
  $('near').addEventListener('click', nearMe);
  $('back').addEventListener('click', reset);
  opener.addEventListener('click', () => setOpen(panel.hidden));
  canvas.addEventListener('click', (e) => {
    const b = canvas.getBoundingClientRect(), mx = e.clientX - b.left, my = e.clientY - b.top;
    // a numbered pin wins: the tap names the place the pin and the list row stand for
    let best = null, bd = PIN + 4;
    for (const p of pins) { const dd = Math.hypot(sx(p.x) - mx, sy(p.y) - my); if (dd < bd) { bd = dd; best = p; } }
    if (!best) { bd = 22; const pool = hits.size ? hits : spots; for (const p of pool) { const dd = Math.hypot(sx(p.x) - mx, sy(p.y) - my); if (dd < bd) { bd = dd; best = p; } } }
    if (!best) { tip.hidden = true; return; }
    tip.textContent = ''; const n = document.createElement('b'); n.textContent = best.name;
    tip.append(n, `${best.type}, ${best.street}, ${best.hood}${best.fresh ? '. Filed since October.' : ''}`); tip.hidden = false;
    tip.style.left = Math.min(W - 125, Math.max(125, sx(best.x))) + 'px'; tip.style.top = Math.max(84, sy(best.y)) + 'px';
  });

  // ---------- start ----------
  size();
  const refit = () => {
    const w = W, h = H; size(); if (!ready || !W || !H || (w === W && h === H)) { ask(); return; }
    view = frameNow();
    flight = null; ask();
  };
  if ('ResizeObserver' in window) new ResizeObserver(refit).observe(box); else addEventListener('resize', refit);
  Promise.resolve(window.FOOD_DATA).then((j) => {
    spots = j.spots.map(([name, street, h, b, t, zip, lat, lon, fresh]) => {
      const hood = j.hoods[h], boro = j.boros[b];
      name = name.replace(/\s+[-\u2010-\u2015]\s*|\s*[-\u2010-\u2015]\s+/g, ', ');
      street = street.replace(/([A-Za-z])\s*[-\u2010-\u2015]\s*(?=[A-Za-z])/g, '$1 ');
      return { name, street, hood, boro, type: j.types[t], zip, x: px(lon), y: py(lat), fresh, nameKey: plain(name), streetKey: plain(street), boroKey: plain(boro), hoodKey: [hood, ...hood.split(/, | and /)].map(plain).join('|') };
    });
    dim = j.dim.map(([lat, lon]) => ({ x: px(lon), y: py(lat) }));
    $('map-total').textContent = spots.length.toLocaleString('en-US');
    $('map-invite').hidden = false;
    $('source').textContent = `NYC Open Data · ${j.asOf}`;
    ready = true; if (W && H) view = home(); ask();
    if (pending) { const run = pending; pending = null; run(); }
    else { const q = new URLSearchParams(location.search).get('q'); if (q) { $('q').value = q; search(q); } }
  }).catch(() => { failed = true; pending = null; $('found').textContent = 'Map unavailable'; $('foundsub').textContent = 'The map didn\'t load. Refresh to try again.'; });
})();
