// The page: his clock in the top row, the Email me buttons, the phone dock that steps aside
// while the closing block shows the same buttons, and a soft reveal for blocks below the first screen.
(() => {
  // ---------- his local time, Brooklyn (hours and minutes, no date) ----------
  const clock = document.getElementById('clock');
  if (clock && window.Intl) {
    let fmt = null;
    try { fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' }); } catch { /* no time zone data: leave the place alone */ }
    if (fmt) { const tick = () => { const t = fmt.format(new Date()).replace(/ | /g, ' '); if (clock.textContent !== t) clock.textContent = t; }; tick(); setInterval(tick, 15000); }
  }

  // ---------- Email me: a real mailto link that also copies the address ----------
  const mail = 'codedvibesx@gmail.com', toast = document.getElementById('toast');
  let hold = 0;
  const say = (msg) => { toast.textContent = msg; toast.classList.add('on'); clearTimeout(hold); hold = setTimeout(() => toast.classList.remove('on'), 3200); };
  const copy = async (mail) => {
    try { await navigator.clipboard.writeText(mail); return true; } catch { /* try the old way */ }
    try { const t = document.createElement('textarea'); t.value = mail; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0'; document.body.append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok; } catch { return false; }
  };
  // the link opens the mail app on its own (no preventDefault); the copy is extra, for people without one
  document.querySelectorAll('[data-mail]').forEach((b) => b.addEventListener('click', async () => {
    const addr = b.dataset.mail || mail; // the Grok Bot button carries its own address
    const ok = await copy(addr);
    say(ok ? 'Address copied too' : (addr === mail ? `My email: ${addr}` : `My Grok Bot: ${addr}`));
  }));

  // ---------- phone: hide the dock while the closing buttons are on screen ----------
  const ways = document.querySelector('.rec .ways');
  if (ways && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => document.body.classList.toggle('dock-off', e.isIntersecting), { rootMargin: '0px 0px -40px 0px' }).observe(ways);
    document.body.classList.add('dock-aware');
  }

  // ---------- a soft reveal, only for blocks that start below the first screen ----------
  // Without JavaScript, or with reduced motion, everything is simply there.
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('[data-rv]').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('rv'); io.observe(el); } });
    // nothing stays hidden: a block reached by Tab or by a link shows at once, and printing shows every block
    const show = (el) => { const b = el && el.closest && el.closest('.rv'); if (b) { b.classList.add('in'); io.unobserve(b); } };
    document.addEventListener('focusin', (e) => show(e.target));
    const hash = () => { try { show(location.hash.length > 1 ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null); } catch { /* a bad hash */ } };
    addEventListener('hashchange', hash); hash();
    addEventListener('beforeprint', () => document.querySelectorAll('.rv').forEach((el) => el.classList.add('in')));
  }
})();
