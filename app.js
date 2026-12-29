(() => {
  'use strict';
  const one = (sel, parent = document) => parent.querySelector(sel);
  const all = (sel, parent = document) => [...parent.querySelectorAll(sel)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const clock = one('#ny-clock');
  const ny = new Intl.DateTimeFormat('en-US', {
    hour: 'numeric', minute: '2-digit', timeZone: 'America/New_York'
  });
  let tick;
  function updateTime() {
    clearTimeout(tick);
    if (document.hidden) return;
    clock.textContent = ny.format(new Date());
    tick = setTimeout(updateTime, 60020 - Date.now() % 60000);
  }
  updateTime();
  document.addEventListener('visibilitychange', updateTime);

  // Keep all content readable in the initial HTML. Animate only on entry.
  const visible = new Set();
  const fx = new Set();
  const intro = one('#intro');
  function fade(el, reveal = false) {
    if (calm.matches || document.hidden || !el.animate) return;
    const { top, bottom } = el.getBoundingClientRect();
    if (bottom <= 0 || top >= innerHeight) return;
    const effect = el.animate([
      { opacity: reveal ? .72 : .42, transform: reveal ? 'translateY(5px)' : 'none' },
      { opacity: 1, transform: 'none' }
    ], { duration: reveal ? 220 : 160, easing: 'ease-out' });
    fx.add(effect);
    effect.onfinish = effect.oncancel = () => fx.delete(effect);
  }
  function motion() {
    for (const el of all('.moving')) {
      el.classList.toggle('onscreen', !document.hidden && visible.has(el) && !intro.open);
    }
    if (calm.matches || document.hidden) for (const effect of fx) effect.cancel();
  }
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) { visible.delete(target); continue; }
      visible.add(target);
      if (target.matches('.section') && !target.dataset.seen) {
        target.dataset.seen = 'yes';
        // Anchor jumps should land on a stationary target, including the work tree.
        if (!target.matches(':target') && !target.querySelector(':target')) fade(target, true);
      }
    }
    motion();
  });
  for (const el of all('header,.front,.section,#intro')) {
    if (el.matches('header,.front')) el.classList.add('moving');
    observer.observe(el);
  }
  calm.addEventListener('change', motion);
  document.addEventListener('visibilitychange', motion);

  const cards = all('[data-project]');
  const roleButtons = all('#work [data-role]');
  const projectIntro = one('#lead-proof');
  const groups = {
    gtm: [projectIntro.textContent],
    design: ['Product demos. Play either film or jump to a specific skill.'],
    ai: ['Check AI decisions, evaluate search tools and review agent research.', 'See the Silna test', '#decision-silna'],
    fde: ['Adapt access rules, verify funding dates and prioritize calls for a sales team.', 'Read the approval case', '#access-case']
  };
  const action = one('[data-role-action]');
  const decisions = one('#decisions');
  const decisionRoles = one('#decision-roles', decisions);
  const decisionButtons = roleButtons.map(button => {
    button.setAttribute('aria-controls', 'project-list demos story-options decision-examples');
    const copy = button.cloneNode(true);
    copy.type = 'button';
    copy.value = button.dataset.role;
    copy.removeAttribute('data-role');
    decisionRoles.append(copy);
    return copy;
  });
  const picker = one('.story-picker', decisions);
  const examples = all('[data-story]', picker).map(button => ({
    button,
    card: cards.find(card => card.dataset.project === button.dataset.story),
    panel: document.getElementById(button.getAttribute('aria-controls'))
  }));
  const lastExample = new Map([['ai', 'silna']]);
  function selectExample(id) {
    for (const {button, panel, card} of examples) {
      const current = button.dataset.story === id;
      button.setAttribute('aria-pressed', String(current));
      panel.hidden = !current;
      if (current) lastExample.set(card.dataset.category, id);
    }
  }
  for (const {button, panel} of examples) {
    button.onclick = () => {
      selectExample(button.dataset.story);
      if (location.hash.startsWith('#decision-')) history.replaceState(null, '', '#' + panel.id);
    };
  }
  picker.hidden = false;
  function showProjects(role, animate = true) {
    const [lead, label, destination] = groups[role];
    decisionButtons.forEach(button => button.setAttribute('aria-pressed', String(button.value === role)));
    roleButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.role === role)));
    for (const card of cards) card.hidden = card.dataset.category !== role;
    for (const {button, card} of examples) button.hidden = card.hidden;
    selectExample(lastExample.get(role) || cards.find(card => !card.hidden).dataset.project);
    picker.dataset.category = role;
    projectIntro.textContent = lead;
    one('[data-intro-open]').hidden = !!destination || role === 'design';
    one('[data-fde-preview]').hidden = role !== 'fde';
    if(one('[data-role="design"]')) {
      one('#demos').hidden = role !== 'design';
      one('#project-list').hidden = role === 'design';
      if(role !== 'design') all('#demos video').forEach(v=>v.pause());
    }
    action.hidden = !destination;
    if (destination) {
      action.textContent = label + ' ↓';
      action.href = destination;
    } else action.removeAttribute('href');
    if (animate) fade(one('.projects'));
  }
  roleButtons.forEach(button => button.onclick = () => {
    showProjects(button.dataset.role);
    if (/^#(?:decision-|p-|demos|watch-)/.test(location.hash)) history.replaceState(null, '', '#work');
  });
  showProjects('gtm', false);
  one('.edition').hidden = false;
  decisionRoles.hidden = false;
  decisionButtons.forEach(button => button.onclick = () => {
    // The project grid above can change height. Keep the buttons in place.
    const before = decisionRoles.getBoundingClientRect().top;
    showProjects(button.value, false);
    const shift = decisionRoles.getBoundingClientRect().top - before;
    if (shift) window.scrollBy({top:shift, behavior:'instant'});
    history.replaceState(history.state, '', '#decision-' + lastExample.get(button.value));
  });

  function revealCard(hash) {
    if (hash === '#demos' && one('[data-role="design"]')) {
      showProjects('design',false);one('#work').scrollIntoView();return;
    }
    const decision = examples.find(example => '#' + example.panel.id === hash);
    if (decision) {
      lastExample.set(decision.card.dataset.category, decision.card.dataset.project);
      showProjects(decision.card.dataset.category, false);
      decisions.scrollIntoView({block:'start'});
      return;
    }
    const target = cards.find(c => '#' + c.id === hash);
    if (!target) {
      const fold = all('details[id]').find(el => '#' + el.id === hash);
      if (fold) {fold.open = true; fold.scrollIntoView(); one('summary',fold).focus({preventScroll:true});}
      return;
    }
    if (target.hidden) showProjects(target.dataset.category, false);
    selectExample(target.dataset.project);
    target.focus({preventScroll: true});
    target.scrollIntoView({block:'start'});
  }
  all('a[href^="#p-"]').forEach(link => link.onclick = () => revealCard(link.hash));
  action.onclick = e => revealCard(e.currentTarget.hash);
  // The tree owns case selection. On phones the story sits below the diagram.
  function focusCase() {
    if (!/^#team-(workflow|silna|fieldnote|research|review)$/.test(location.hash)) return;
    const priorFocus = document.activeElement, destination = location.hash;
    requestAnimationFrame(() => {
      const picker = one('#team-tree .tt-cases [aria-pressed=true]');
      if (!picker || location.hash !== destination || document.activeElement !== priorFocus) return;
      picker.focus({preventScroll:true});
      if (matchMedia('(max-width:999px)').matches) picker.scrollIntoView({block:'start'});
    });
  }
  all('a[href^="#team-"]').forEach(link => link.addEventListener('click', e => {
    if (!e.defaultPrevented && !e.ctrlKey && !e.shiftKey && !e.metaKey && !e.altKey && link.hash === location.hash) focusCase();
  }));
  window.addEventListener('hashchange', () => {
    revealCard(location.hash);
    focusCase();
  });
  window.addEventListener('load', focusCase, {once:true});
  if (location.hash.startsWith('#decision-')) {
    window.addEventListener('load', () => revealCard(location.hash), {once:true});
  }
  if (location.hash) revealCard(location.hash);

  const slides = all('.slides > div', intro);
  const cases = all('[data-case]', intro);
  const back = one('[data-back]', intro), next = one('[data-next]', intro);
  let page = 0;
  function showPage(n) {
    page = Math.max(0, Math.min(n, slides.length - 1));
    slides.forEach((el,i) => el.hidden = i !== page);
    one('progress', intro).value = page + 1;
    one('.slides', intro).scrollTop = 0;
    back.disabled = page === 0;
    next.textContent = ['Check filing', 'See tests', 'See output', 'Start over'][page];
    if (document.activeElement === back && back.disabled) next.focus({preventScroll:true});
  }
  cases.forEach(button => button.onclick = () => {
    cases.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    all('[data-for]', intro).forEach(el => el.hidden = el.dataset.for !== button.dataset.case);
  });
  back.onclick = () => showPage(page - 1);
  next.onclick = () => showPage((page + 1) % slides.length);
  intro.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    showPage(page + (e.key === 'ArrowRight' ? 1 : -1));
    if (document.activeElement.closest('[hidden]')) next.focus({preventScroll:true});
  });
  const opener = one('[data-intro-open]');
  opener.onclick = () => {
    opener.focus({preventScroll:true});
    showPage(0);
    intro.showModal();
    motion();
  };
  one('[data-intro-skip]').onclick = () => intro.close();
  intro.addEventListener('close', motion);
  // Clipboard failure leaves a normal text selection for the browser's Copy menu.
  async function copy(node, status, message) {
    try {
      await navigator.clipboard.writeText(node.textContent);
      status.textContent = message;
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(node);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Text selected. Use Copy in your browser.';
    }
  }
  all('.copy-address').forEach(button => {
    const wrap = button.parentElement;
    const address = one('span', button);
    const status = one('.address-status', wrap);
    let timeout;
    button.hidden = false;
    one('.address-fallback', wrap).hidden = true;
    button.onclick = async () => {
      clearTimeout(timeout);
      await copy(address, status, 'Address copied');
      timeout = setTimeout(() => { status.textContent = ''; }, 3200);
    };
  });
  // These examples run entirely on the page and never read or send mail.
  const inboxSteps = all('#inbox-flow p');
  const inboxExamples = {
    role: inboxSteps.map(p => p.textContent),
    challenge: [
      'When a sales rep is away, leads sit in their inbox. Could you help us route those messages?',
      'Thanks for the details. I’m Larry’s Grok Bot. I’ve received your question about lead routing.',
      'Sales replies need a backup owner. Ask how the team tracks availability and assigns accounts.'
    ]
  };
  const exampleButtons = all('[data-inbox]');
  one('.inbox-choice').hidden = false;
  exampleButtons.forEach(button => button.onclick = () => {
    exampleButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    inboxSteps.forEach((p, i) => { p.textContent = inboxExamples[button.dataset.inbox][i]; });
  });
  all('.doors form').forEach((form,i) => {
    const preview = form.nextElementSibling;
    const body = one('.body', preview), draft = one('[data-draft]', preview);
    const status = one('[role=status]', preview);
    form.addEventListener('input', () => {
      preview.hidden = true;
      draft.removeAttribute('href');
      status.textContent = '';
      form.elements[0].setCustomValidity('');
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const fields = [...new FormData(form)].filter(([,value]) => value.trim());
      if (!form.elements[0].value.trim()) {
        form.elements[0].setCustomValidity('Please fill in this field.');
        form.reportValidity();
        return;
      }
      const subject = i ? 'A challenge for Larry' : fields.slice(0,2).filter(([name]) => name === 'Role' || name === 'Company').map(([,v]) => v.trim()).join(' at ');
      const message = fields.map(([label,value]) => label + ': ' + value.trim()).join('\n\n');
      const url = 'mailto:codedvibesx@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
      body.textContent = message;
      draft.hidden = url.length >= 1800;
      one('.limit', preview).hidden = !draft.hidden;
      if (draft.hidden) draft.removeAttribute('href');
      else draft.href = url;
      preview.hidden = false;
      preview.focus();
    });
    one('[data-copy]', preview).onclick = () => copy(body, status, 'Email copied.');
  });
  // Include closed notes when printing.
  let prior;
  window.addEventListener('beforeprint', () => {
    prior = all('details:not([open])');
    prior.forEach(d => d.open = true);

  });
  window.addEventListener('afterprint', () => {
    prior?.forEach(d => d.open = false);

  });
})();

// Keep each skill's original link and add a direct path to the supporting work.
for(const link of document.querySelectorAll('.skill-links > a')){
 const card=document.querySelector(link.hash || '#p-accesslab');
 const row=document.createElement('div');
 link.before(row);row.append(link);
 const evidence=document.createElement('div');evidence.className='skill-proof';
 const tests=card.querySelector('[data-evidence="tests"]');
 const code=card.querySelector('.actions .code');
 for(const [label,href] of [['Project','#'+card.id],['Tests',tests?.href],['Code',code?.href]]){
  if(!href || link.href===new URL(href,location.href).href)continue;
  const a=document.createElement('a');a.href=href;a.textContent=label+' ↗';evidence.append(a)
 }
 row.append(evidence);
}
