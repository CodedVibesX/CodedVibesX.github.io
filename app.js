// The sheet: his local time in Brooklyn, the make the call card, the Email me buttons, and the phone dock
// that steps aside while the closing block shows the same three buttons.
(() => {
  // ---------- his local time: "Brooklyn, Dec 9, 4:09 PM" ----------
  const tz = 'America/New_York';
  const fmtM = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: tz });
  const fmtD = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: tz });
  const stamps = document.querySelectorAll('[data-stamp]');
  const tick = () => { const now = new Date(); stamps.forEach((el) => { const d = document.createElement('span'); d.className = 'sd'; d.textContent = `, ${fmtD.format(now)}`; el.replaceChildren(d, `, ${fmtM.format(now)}`); }); }; // the date sits in its own span so a very narrow phone can drop it
  tick(); setInterval(tick, 15000);

  // ---------- you make the call ----------
  const names = { run: 'Run it', hold: 'Hold', block: 'Block' };
  const opts = document.querySelectorAll('[data-call]'), yours = document.getElementById('yours');
  opts.forEach((b) => b.addEventListener('click', () => {
    opts.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
    const c = b.dataset.call;
    yours.textContent = c === 'hold'
      ? 'You said Hold. Same call as mine.'
      : `You said ${names[c]}. Mine is Hold.`;
  }));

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
    const addr = b.dataset.mail || mail; // the Grok bot button carries its own address
    const ok = await copy(addr);
    say(ok ? 'Address copied too' : (addr === mail ? `My email: ${addr}` : `My Grok bot: ${addr}`));
  }));

  // ---------- phone: hide the dock while the Recommendation buttons are on screen ----------
  const ways = document.querySelector('.rec .ways');
  if (ways && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => document.body.classList.toggle('dock-off', e.isIntersecting), { rootMargin: '0px 0px -40px 0px' }).observe(ways);
  }
})();
