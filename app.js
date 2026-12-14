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
        fade(target, true);
      }
    }
    motion();
  });
  for (const el of all('header,.front,.section,.walk,#intro')) {
    if (el.matches('header,.front,.walk')) el.classList.add('moving');
    observer.observe(el);
  }
  calm.addEventListener('change', motion);
  document.addEventListener('visibilitychange', motion);

  const cards = all('[data-project]');
  const filters = all('[data-filter]');
  function filter(role, animate = true) {
    filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === role)));
    const shown = cards.filter(card => {
      card.hidden = role === 'featured' ? cards.indexOf(card) >= 3 : role !== 'all' && !card.dataset.roles.split(' ').includes(role);
      card.classList.remove('wide');
      return !card.hidden;
    });
    if (shown.length % 3 === 1) shown.at(-1).classList.add('wide');
    one('#count').textContent = shown.length + ' projects shown';
    if (animate) fade(one('.projects'));
  }
  one('.filters').hidden = false;
  filters.forEach(b => b.onclick = () => filter(b.dataset.filter));
  // The edition sets reading order. The Work filter can still narrow that list.
  const editions = {
    eval: ['Exa measures tool selection. Agentgate tests approval rules. Access Lab checks recovery after a missing confirmation.',
      'exa agentgate accesslab nextunit preopen priormap trustline creative-intel palworld'],
    gtm: ['Nextunit checks restaurant groups. Preopen turns permits into sales routes. Priormap checks contact data.',
      'nextunit preopen priormap accesslab exa trustline agentgate creative-intel palworld'],
    ops: ['Try a failed access request. See what the workflow checks before it retries.',
      'accesslab palworld exa agentgate trustline creative-intel nextunit preopen priormap'],
    fde: ['Change the approval policy in Temporary Access Lab and see how a pending request responds.',
      'accesslab trustline creative-intel exa agentgate nextunit preopen priormap palworld']
  };
  const roleButtons = all('[data-role]');
  const roleMenu = one('.edition select');
  function prioritize(role) {
    const [lead, keys] = editions[role];
    const order = keys.split(' ');
    roleMenu.value = role;
    roleButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.role === role)));
    one('#lead-proof').textContent = lead;
    for (const [selector, key] of [
      ['.results', el => el.dataset.result],
      ['.benefits', el => el.hash.slice(3)],
      ['.choices', el => el.dataset.choice],
      ['.projects', el => el.dataset.project]
    ]) {
      const parent = one(selector);
      const sorted = [...parent.children].sort((a,b) => order.indexOf(key(a)) - order.indexOf(key(b)));
      parent.append(...sorted);
    }
    // Filtering and full width layout follow the screen and keyboard order.
    cards.splice(0, cards.length, ...all('[data-project]'));
    filter('featured', false);
  }
  roleButtons.forEach(b => b.onclick = () => prioritize(b.dataset.role));
  roleMenu.onchange = () => prioritize(roleMenu.value);
  prioritize('gtm');
  one('.edition').hidden = false;

  function revealCard(hash) {
    const target = cards.find(c => '#' + c.id === hash);
    if (!target) {
      const fold = all('details[id]').find(el => '#' + el.id === hash);
      if (fold) {fold.open = true; fold.scrollIntoView(); one('summary',fold).focus({preventScroll:true});}
      return;
    }
    if (target.hidden) filter('all', false);
    target.focus({preventScroll: true});
    target.scrollIntoView({block:'start'});
  }
  all('a[href^="#p-"],a[href="#grokbot"]').forEach(link => link.onclick = () => revealCard(link.hash));
  window.addEventListener('hashchange', () => revealCard(location.hash));
  if (location.hash) revealCard(location.hash);

  const walk = one('.walk'), steps = one('.steps'), lane = one('.lane');
  const sales = all('[data-step][data-person]', steps);
  const realSteps = all('[data-step]:not([data-person])', steps);
  const scenarios = all('[data-scenario]');
  const casesByKey = new Map(all('[data-casefile]').map(panel => [panel.dataset.casefile,panel]));
  const permits = all('[data-permit]');
  const filing = one('#permit-choice');
  filing.onchange = () => permits.forEach((p,i) => p.hidden = i !== filing.selectedIndex);
  filing.onchange();
  const proposed = all('.action-menu button');
  const verdicts = all('[data-verdict]');
  function inspectAction(index) {
    proposed.forEach((btn,i) => btn.setAttribute('aria-pressed',String(index === i)));
    verdicts.forEach((el,i) => el.hidden = index !== i);
  }
  proposed.forEach((btn,i) => {
    btn.onclick = () => inspectAction(i);
    btn.onkeydown = e => {
      if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault();
      const n = proposed.length;
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? n-1 : (i+n+(e.key === 'ArrowRight' ? 1 : -1))%n;
      proposed[next].focus();
      inspectAction(next);
    };
  });
  const icons = one('#team-marks').content;
  const prevStage = one('[data-back]', walk);
  const nextStage = one('[data-step-next]', walk);
  const roles = {
    Larry:'Leads the work', ChatGPT:'Helps me plan', Fable:'Assigns tasks',
    Grok:'Researches X', Astra:'Builds and fixes', Opus:'Reviews work'
  };
  const menu = one('.examples'), summary = one('summary',menu);
  const picker = one('.stage-pick select');
  let current, stage = 0, owners;
  function showStage(to) {
    stage = Math.max(0, Math.min(current.length - 1, to));
    current.forEach((step,i) => step.hidden = i !== stage);
    for (const button of lane.children) {
      if (button.dataset.owner === owners[stage]) button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
    }
    picker.selectedIndex = stage;
    one('.stage-pick span').textContent = 'Step ' + (stage + 1) + ' of ' + current.length;
    prevStage.disabled = stage === 0;
    nextStage.textContent = stage === current.length - 1 ? 'Start over' : 'Next · ' + owners[stage + 1];
    if (document.activeElement === prevStage && prevStage.disabled) nextStage.focus({preventScroll:true});
  }
  function scenario(button) {
    const key = button.dataset.scenario;
    const real = key === 'real';
    scenarios.forEach(b => b.setAttribute('aria-pressed', String(button === b)));
    one('b',summary).textContent = button.textContent;
    menu.open = false;
    const project = casesByKey.get(key);
    walk.hidden = Boolean(project);
    for (const panel of casesByKey.values()) panel.hidden = panel !== project;
    one('.sim-label').hidden = key !== 'sales';
    const dek = one('#team .dek');
    dek.hidden = Boolean(project);
    if (project) return;
    current = real ? realSteps : sales;
    dek.textContent = real ?
      'A tool for assigning build jobs passed its first 13 tests. An independent AI reviewer found two faults when jobs overlapped.' : salesIntro;
    lane.classList.toggle('four',real);
    steps.replaceChildren(...current);
    owners = current.map(step => step.dataset.person || step.dataset.reviewer);
    picker.replaceChildren(...current.map((step,i) => {
      const title = one('h3',step).textContent;
      return new Option((i+1) + '. ' + title, String(i));
    }));
    lane.replaceChildren(...[...new Set(owners)].map(name => {
      const member = document.createElement('button');
      const label = document.createElement('b'), role = document.createElement('span');
      member.dataset.owner = name;
      label.textContent = name;
      role.textContent = roles[name];
      member.append(one('[data-icon="' + name + '"] svg', icons).cloneNode(true), label, role);
      member.onclick = () => {
        const later = owners.indexOf(name,stage+1);
        showStage(later === -1 ? owners.indexOf(name) : later);
      };
      return member;
    }));
    showStage(0);
  }
  const salesIntro = 'In this fictional exercise, a sales team wants to find companies looking for help with AI automation.';
  menu.hidden = lane.hidden = one('.step-head',walk).hidden = one('.transport',walk).hidden = false;
  picker.onchange = () => showStage(picker.selectedIndex);
  scenarios.forEach(button => button.onclick = () => {scenario(button);summary.focus({preventScroll:true});});
  menu.addEventListener('keydown', e => {
    if (e.key === 'Escape') {menu.open = false; summary.focus();}
  });
  document.addEventListener('click', e => {if (menu.open && !menu.contains(e.target)) menu.open = false;});
  menu.addEventListener('focusout', e => {
    if (e.relatedTarget && !menu.contains(e.relatedTarget)) menu.open = false;
  });
  prevStage.onclick = () => showStage(stage - 1);
  nextStage.onclick = () => showStage((stage + 1) % current.length);
  walk.addEventListener('keydown', e => {
    if (e.target === picker || !['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
    e.preventDefault();
    showStage(e.key === 'Home' ? 0 : e.key === 'End' ? current.length - 1 : stage + (e.key === 'ArrowRight' ? 1 : -1));
    if (lane.contains(e.target)) one('[aria-current]',lane).focus();
  });
  scenario(one('[data-real]'));
  all('[data-stage]').forEach(b => b.onclick = () => {
    scenario(one('[data-real]'));
    showStage(Number(b.dataset.stage));
    one('[aria-current]',lane).focus({preventScroll:true});
    walk.scrollIntoView({block:'center'});
  });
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
  // Print all steps of the selected example.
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
