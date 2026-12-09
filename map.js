// Attached: a paper map of New York, one dot per place to eat the city hasn't inspected yet.
// Plain canvas, no libraries. The visitor's location never leaves the browser.
(() => {
  const $ = (id) => document.getElementById(id);
  const canvas = $('map'), box = $('mapbox'), tip = $('tip');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INK = '23,22,20', RED = '179,19,30', PAPER = '#F4F0E8';
  const PIN = 11, MAXPINS = 9;

  // places in kilometers, so distance on the map is real distance
  const KX = 111.32 * Math.cos((40.7 * Math.PI) / 180), KY = 110.57;
  const px = (lon) => (lon + 73.94) * KX, py = (lat) => (40.7 - lat) * KY;
  let spots = [], dim = [], W = 0, H = 0, dpr = 1, view = { x: 0, y: 0, k: 10 };
  let hits = new Set(), pins = [], you = null, flight = null, frame = 0, ready = false, pending = null;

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
    // the city underneath: faint ink
    ctx.fillStyle = `rgba(${INK},.16)`; const d = 1.8 + z * 2.4;
    for (const p of dim) { const x = sx(p.x), y = sy(p.y); if (inside(x, y, 4)) ctx.fillRect(x - d / 2, y - d / 2, d, d); }
    const some = hits.size > 0, r = (W > 600 ? 2 : 1.6) + z * 2.6;
    for (const p of spots) {
      if (some && hits.has(p)) continue;
      const x = sx(p.x), y = sy(p.y); if (!inside(x, y)) continue;
      ctx.fillStyle = some ? `rgba(${INK},.2)` : p.fresh ? `rgba(${RED},.95)` : `rgba(${INK},.6)`;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
    if (some) {
      // matches stay true to the key: red only if filed since October, the other matches in solid ink
      for (const p of hits) { if (pins.includes(p)) continue; const x = sx(p.x), y = sy(p.y); if (!inside(x, y)) continue; ctx.fillStyle = p.fresh ? `rgba(${RED},.95)` : `rgba(${INK},.88)`; ctx.beginPath(); ctx.arc(x, y, r + 1, 0, 7); ctx.fill(); }
      if (!flight) { drawPins(); scale(); }
    } else if (!flight && ready) scale();
    if (you) {
      const x = sx(you.x), y = sy(you.y);
      ctx.fillStyle = 'rgba(30,123,69,.2)'; ctx.beginPath(); ctx.arc(x, y, 15, 0, 7); ctx.fill();
      ctx.fillStyle = '#1E7B45'; ctx.strokeStyle = PAPER; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); ctx.stroke();
    }
    if (flight) ask();
  };
  const ask = () => { if (!frame) frame = requestAnimationFrame(draw); };

  // pins first, then a name beside each pin only where the whole name fits without touching anything
  const drawPins = () => {
    const pts = pins.map((p) => ({ x: sx(p.x), y: sy(p.y), p }));
    const boxes = pts.map((s) => ({ x0: s.x - PIN - 2, x1: s.x + PIN + 2, y0: s.y - PIN - 2, y1: s.y + PIN + 2 }));
    const dots = [];
    for (const p of hits) { if (pins.includes(p)) continue; const x = sx(p.x), y = sy(p.y); if (inside(x, y)) dots.push({ x0: x - 4, x1: x + 4, y0: y - 4, y1: y + 4 }); }
    ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.font = '600 13px "IBM Plex Sans", system-ui, sans-serif';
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
    for (const l of labels) { ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(244,240,232,.95)'; ctx.strokeText(l.t, l.x, l.y); ctx.fillStyle = '#171614'; ctx.fillText(l.t, l.x, l.y); }
    ctx.font = '600 12px "IBM Plex Mono", ui-monospace, monospace'; ctx.textAlign = 'center';
    pts.forEach((s, i) => {
      ctx.fillStyle = s.p.fresh ? `rgb(${RED})` : `rgb(${INK})`; ctx.strokeStyle = PAPER; ctx.lineWidth = 2;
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
    ctx.strokeStyle = '#171614'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x, y); ctx.lineTo(x + len, y); ctx.lineTo(x + len, y - 5); ctx.stroke();
    ctx.font = '600 12px "IBM Plex Mono", ui-monospace, monospace'; ctx.textBaseline = 'middle';
    const t = pick === 0.25 ? '1/4 mile' : pick === 0.5 ? '1/2 mile' : `${pick} mile${pick > 1 ? 's' : ''}`;
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(244,240,232,.95)'; ctx.strokeText(t, x + len + 8, y - 3); ctx.fillStyle = '#171614'; ctx.fillText(t, x + len + 8, y - 3);
  };
  const fly = (to) => { if (calm) { view = to; flight = null; } else flight = { a: { ...view }, b: to, t: performance.now(), ms: 900 }; ask(); };
  const home = () => frameFor(spots, 1.04);

  // ---------- search ----------
  const plain = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\bst\b\.?/g, 'street').replace(/\bave?\b\.?/g, 'avenue').replace(/\bblvd\b\.?/g, 'boulevard').replace(/\brd\b\.?/g, 'road').replace(/(\d+)(st|nd|rd|th)\b/g, '$1').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
  const look = (q) => {
    const w = plain(q); if (!w) return null; const zip = /^\d{5}$/.test(w);
    const ways = [
      (p) => zip && p.zip === w,
      (p) => p.hoodKey.split('|').some((h) => h === w),
      (p) => p.boroKey === w || ({ 'the bronx': 'bronx', si: 'staten island' })[w] === p.boroKey,
      (p) => p.hoodKey.includes(w),
      (p) => (' ' + p.streetKey + ' ').includes(' ' + w + ' ') || p.streetKey.includes(w),
      (p) => p.nameKey.includes(w),
    ];
    for (const f of ways) { const r = spots.filter(f); if (r.length) return r; }
    return [];
  };
  const maps = (p) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${p.name}, ${p.street}, ${p.boro}, NY ${p.zip}`);
  const miles = (km) => { const m = km * 0.621; return m < 0.1 ? 'on your block' : `${m.toFixed(1)} mi`; };
  const toForm = () => { const f = $('find'); const r = f.getBoundingClientRect(); if (r.top < 0 || r.top > innerHeight * 0.4) f.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); };
  const press = (el) => document.querySelectorAll('.chip-b').forEach((b) => b.setAttribute('aria-pressed', String(b === el)));
  const show = (list, title, sub, from) => {
    tip.hidden = true; $('back').hidden = false; keyOff(true);
    $('found').textContent = title; $('foundsub').textContent = sub;
    let to = null;
    if (list.length) { to = frameFor(from ? [...list, from] : list, 1.3); pins = choosePins(list, to); } else pins = [];
    hits = new Set(list);
    const rest = list.filter((p) => !pins.includes(p)), order = [...pins, ...rest];
    const ul = $('list'); ul.textContent = ''; ul.scrollTop = 0;
    order.slice(0, 60).forEach((p, i) => {
      const li = document.createElement('li'), a = document.createElement('a'), no = document.createElement('span'), b = document.createElement('b'), s = document.createElement('span'), tag = document.createElement('i');
      a.href = maps(p); a.target = '_blank'; a.rel = 'noopener';
      no.className = 'no'; no.textContent = i < pins.length ? String(i + 1).padStart(2, '0') : '';
      b.textContent = p.name; s.className = 'ad'; s.textContent = `${p.type}, ${p.street}`;
      tag.textContent = from ? miles(Math.hypot(p.x - from.x, p.y - from.y)) : p.fresh ? 'New' : '';
      if (from) tag.className = 'far';
      a.append(no, b, tag, s); li.append(a); ul.append(li);
    });
    if (order.length > 60) { const li = document.createElement('li'); li.className = 'cut'; li.textContent = `Showing 60 of ${order.length.toLocaleString('en-US')}. Try a street or ZIP to narrow it.`; ul.append(li); }
    if (to) fly(to); else ask();
  };
  const search = (q, chip) => {
    if (!ready) { pending = () => search(q, chip); $('foundsub').textContent = 'Loading the map. Your search runs when it lands.'; return; }
    const r = look(q);
    if (r === null) { if (!$('back').hidden) clear(); $('q').focus(); return; }
    you = null;
    press(chip || null); toForm();
    if (!r.length) { pins = []; show([], `Nothing new for "${q.trim()}"`, 'Try a neighborhood like Bushwick, a street like Grand Street, or a ZIP code.'); return; }
    const sorted = [...r].sort((a, b) => b.fresh - a.fresh || a.name.localeCompare(b.name));
    const one = new Set(r.map((p) => p.hood)).size === 1, t = q.trim();
    const where = one ? r[0].hood : t.charAt(0).toUpperCase() + t.slice(1);
    const fresh = r.filter((p) => p.fresh).length;
    const lead = fresh ? `${fresh} filed since October, marked New. ` : '';
    show(sorted, `${r.length.toLocaleString('en-US')} new ${r.length === 1 ? 'place' : 'places'} in ${where}`, `${lead}Numbers match the pins. Tap a name to open it in Google Maps.`);
  };
  // a failed Near me clears the old results, so the header never describes a list that is not there
  const sorry = (m) => { clear('Location not available', m); };
  const nearMe = () => {
    const b = $('near'), label = b.lastChild;
    if (!ready) { pending = nearMe; $('foundsub').textContent = 'Loading the map. Near me runs when it lands.'; return; }
    if (!navigator.geolocation) { sorry('This browser can\'t share your location. Type your street instead.'); return; }
    label.textContent = 'Looking...';
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      label.textContent = 'Near me'; const me = { x: px(coords.longitude), y: py(coords.latitude) };
      const r = [...spots].sort((p, q) => Math.hypot(p.x - me.x, p.y - me.y) - Math.hypot(q.x - me.x, q.y - me.y));
      if (Math.hypot(r[0].x - me.x, r[0].y - me.y) > 12) { sorry('You\'re outside New York right now. Try a neighborhood instead.'); return; }
      you = me; $('q').value = ''; press(b); toForm(); show(r.slice(0, 25), '25 closest to you', 'Your location stays in this browser. Numbers match the pins.', me);
    }, () => { label.textContent = 'Near me'; sorry('I couldn\'t get your location. Type your street instead.'); }, { timeout: 9000, maximumAge: 60000 });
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
    const w = W, h = H; size(); if (!ready || (w === W && h === H)) { ask(); return; }
    view = hits.size ? frameFor(you ? [...hits, you] : [...hits], 1.3) : home();
    flight = null; ask();
  };
  if ('ResizeObserver' in window) new ResizeObserver(refit).observe(box); else addEventListener('resize', refit);
  fetch('data/food.json').then((r) => r.json()).then((j) => {
    spots = j.spots.map(([name, street, h, b, t, zip, lat, lon, fresh]) => {
      const hood = j.hoods[h], boro = j.boros[b];
      name = name.replace(/\s+[-\u2010-\u2015]\s*|\s*[-\u2010-\u2015]\s+/g, ', ');
      return { name, street, hood, boro, type: j.types[t], zip, x: px(lon), y: py(lat), fresh, nameKey: plain(name), streetKey: plain(street), boroKey: plain(boro), hoodKey: [hood, ...hood.split(/, | and /)].map(plain).join('|') };
    });
    dim = j.dim.map(([lat, lon]) => ({ x: px(lon), y: py(lat) }));
    $('source').textContent = `Map data: NYC Open Data, pulled ${j.asOf}.`;
    ready = true; view = home(); ask();
    if (pending) { const run = pending; pending = null; run(); }
    else { const q = new URLSearchParams(location.search).get('q'); if (q) { $('q').value = q; search(q); } }
  }).catch(() => { $('found').textContent = 'Map unavailable'; $('foundsub').textContent = 'The map didn\'t load. Refresh to try again.'; });
})();
