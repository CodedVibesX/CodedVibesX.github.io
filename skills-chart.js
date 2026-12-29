(() => {
  'use strict';
  const root = document.getElementById('skill-chart');
  if (!root) return;
  const library = document.getElementById('skills-library');
  const approval = document.getElementById('access-case');
  function revealApproval() {
    if (location.hash !== '#access-case' && location.hash !== '#implementation') return;
    library.open = approval.open = true;
    document.getElementById(location.hash.slice(1)).scrollIntoView();
  }
  window.addEventListener('hashchange', revealApproval);
  window.addEventListener('load', revealApproval, { once: true });
  if (!window.skillsEvidence) {
    library.open = true;
    root.textContent = 'Explore examples of GTM Engineering, AI Operations and Forward Deployed Engineering below.';
    return;
  }
  const { skills, samples } = window.skillsEvidence;
  const publicSamples = [...new Map(samples.filter(s => s.public === true && s.skills.length)
    .map(s => [s.id, s])).values()];
  const fronts = [
    {
      id: 'gtm', label: 'GTM Engineering',
      featured: ['gtm-lead-qualification', 'gtm-crm-exports', 'gtm-sales-workflows'],
      example: 'clay-catalyst', action: 'See the decision',
      story: 'Of 34 companies that mentioned Clay in job ads, only 13 described using it. I wanted the shortlist to reflect that distinction.'
    },
    {
      id: 'ai', label: 'AI Operations',
      featured: ['auto-routing', 'ai-evaluations', 'ai-guardrails'],
      example: 'approval-still-good', action: 'See the AI test',
      story: 'After three instruction changes, both models went from 3 false approvals to 0 on the same 9 fictional cases. Fresh cases still need testing.'
    },
    {
      id: 'fde', label: 'Forward Deployed Engineering',
      featured: ['fde-acceptance-tests', 'fde-payments', 'fde-handoffs'],
      example: 'clay-catalyst', action: 'Try the crash test',
      story: 'We interrupted a $450 test payout at 40 different moments. Every run ended with one transfer in Stripe’s sandbox.'
    },
    {
      id:'design', label:'Design',
      featured:['design-data','design-story','design-motion'],
      example:'varick-film', action:'Watch at 0:04',
      story:'A timeline shows why cutting 25 minutes of work in half barely changes the 11 days it takes to approve an invoice.'
    }
  ].map(front => {
    const rows = skills.filter(k => k.id.startsWith(front.id + '-') ||
      (front.id === 'ai' && k.id.startsWith('auto-'))).map(k => ({
      ...k, samples: publicSamples.filter(s => s.skills.some(t => t.skill === k.id))
    }));
    return { ...front, rows, total: new Set(rows.flatMap(k => k.samples)).size };
  });

  function el(tag, name, text) {
    const node = document.createElement(tag);
    node.className = 'sc-' + name;
    if (text) node.textContent = text;
    return node;
  }
  function button(name, text, action) {
    const b = el('button', name, text);
    b.type = 'button';
    b.onclick = () => action(b);
    return b;
  }
  function link(url, text, context) {
    const a = el('a', 'link', text + ' ↗');
    a.href = url;
    a.setAttribute('aria-label', text + ', ' + context);
    return a;
  }
  const count = n => n + (n === 1 ? ' sample' : ' samples');
  let overviewButton = null;
  const overview = document.querySelector('#skills .sc-overview');
  const lead = el('p', 'lead');
  lead.append(el('strong', 'headline-count', publicSamples.length + ' projects. ' + skills.length + ' skills.'),
    ' I update this as I build and test new projects. Select a skill to see which projects count toward it.');
  const columns = el('div', 'columns');
  overview.append(lead, columns);
  library.querySelector('summary').textContent = 'Explore all ' + skills.length + ' skills and their evidence';
  library.addEventListener('toggle', () => {
    if (!library.open) overviewButton = null;
  });
  function openEvidence(k, source = null) {
    overviewButton = source;
    library.open = true;
    show(k);
  }
  for (const front of fronts) {
    const column = el('article', 'column-card');
    column.dataset.area = front.id;
    const title = el('h3', 'area', front.label);
    const icon = document.querySelector('#work [data-role="' + front.id + '"] svg');
    if (icon) title.prepend(icon.cloneNode(true));
    const bars = el('div', 'bars');
    for (const id of front.featured) {
      const k = front.rows.find(row => row.id === id);
      if (!k) continue;
      const bar = button('bar', '', source => openEvidence(k, source));
      bar.dataset.skill = id;
      bar.setAttribute('aria-controls', 'sc-evidence');
      bar.setAttribute('aria-label', k.label + ', ' + count(k.samples.length) + '. Show evidence');
      const label = el('span', 'bar-label', k.label);
      label.append(el('b', 'bar-value', String(k.samples.length)));
      const ticks = el('span', 'ticks');
      ticks.style.setProperty('--samples', publicSamples.length);
      ticks.setAttribute('aria-hidden', 'true');
      for (const s of k.samples) ticks.append(el('span', 'tick'));
      bar.append(label);
      bars.append(bar);
    }
    column.append(title, bars);
    const sample = publicSamples.find(s => s.id === front.example);
    const claim = sample?.skills.find(t => t.skill === (front.id === 'ai' ? 'ai-evaluations' : front.featured[0]));
    const url = front.id === 'fde' ? 'https://codedvibes.si/clay-catalyst/?page=pay' : front.id === 'gtm' ? '#decision-catalyst' : claim?.url;
    if (sample && url) {
      const feature = el('div', 'feature');
      const headlines={gtm:'Qualifying prospects',ai:'Evaluating AI decisions',fde:'Recovering payments',design:'Visualizing a delay'};
      feature.append(el('span','source',front.id==='ai'?'Silna Health':sample.name),el('h4','example',headlines[front.id]), el('p', 'story', front.story),
        link(url, front.action, sample.name));
      column.insertBefore(feature,bars);
    }
    columns.append(column);
  }
  const toolbar = el('div', 'toolbar');
  const board = el('div', 'board');
  const catalog = el('div', 'catalog');
  const picker = el('div', 'picker');
  const table = el('table', 'table');
  const panel = el('div', 'panel');
  const status = el('div', 'sr');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-atomic', 'true');
  panel.id = 'sc-evidence';
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-labelledby', 'sc-title');
  picker.setAttribute('role', 'group');
  picker.setAttribute('aria-label', 'Work areas');
  table.hidden = true;
  const toggle = button('toggle', 'Table view', () => {
    catalog.hidden = !catalog.hidden;
    table.hidden = !catalog.hidden;
    toggle.textContent = table.hidden ? 'Table view' : 'Chart view';
    updateIntro();
    status.textContent = table.hidden ? 'Showing chart.' : 'Showing table.';
  });
  const intro = el('div', 'intro');
  function updateIntro() {
    const key = table.hidden
      ? 'Each mark represents one public work sample, with no proficiency rating.'
      : 'Each count shows distinct public work samples, with no proficiency rating.';
    const action = table.hidden ? 'Choose a skill for evidence or a mark for a sample.' : 'Choose a skill for evidence.';
    intro.replaceChildren(el('p', 'key', key), el('p', 'note',
      action + ' The ' + publicSamples.length + ' samples can appear in more than one work area.'));
  }
  updateIntro();
  toolbar.append(intro, toggle);
  catalog.append(picker);
  board.append(catalog, table, panel);
  root.classList.add('sc-root');
  root.replaceChildren(toolbar, board, status);

  const heading = table.createTHead().insertRow();
  for (const name of ['Work area or skill', 'Samples']) {
    const cell = el('th', 'column', name);
    cell.scope = 'col';
    heading.append(cell);
  }
  table.setAttribute('aria-label', 'Distinct public samples by work area and skill');
  function tableRow(body, name, content, n) {
    const row = body.insertRow();
    row.className = 'sc-' + name;
    const th = el('th', 'label');
    th.scope = 'row';
    th.append(content);
    row.append(th, el('td', 'number', String(n)));
  }

  const selections = [];
  function register(b, skill, sample) {
    b.setAttribute('aria-controls', panel.id);
    selections.push({ b, skill, sample });
    return b;
  }
  function tally(k) {
    const group = el('div', 'marks');
    group.setAttribute('role', 'toolbar');
    group.setAttribute('aria-label', k.label + ' samples. Use left and right arrow keys.');
    k.samples.forEach((s, i) => {
      const b = register(button('mark', '', () => show(k, s)), k, s);
      b.setAttribute('aria-label', s.name + ', ' + k.label + '. Show all skills for this sample.');
      b.title = s.name;
      b.tabIndex = i ? -1 : 0;
      b.onfocus = () => {
        for (const mark of group.children) mark.tabIndex = mark === b ? 0 : -1;
      };
      b.onkeydown = event => {
        const n = k.samples.length;
        const index = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1 }[event.key];
        if (index === undefined) return;
        event.preventDefault();
        group.children[index].focus();
      };
      group.append(b);
    });
    return group;
  }

  for (const front of fronts) {
    const { label, total, rows } = front;
    const tab = button('tab', label, () => show(rows[0], null, false));
    tab.append(el('span', 'total', count(total)));
    picker.append(tab);
    const group = el('div', 'group');
    group.dataset.area = front.id;
    const title = el('h3', 'front', label);
    title.append(el('span', 'total', count(total)));
    const list = el('div', 'list');
    group.append(title, list);
    catalog.append(group);
    front.tab = tab;
    front.group = group;
    const body = table.createTBody();
    tableRow(body, 'summary', label, total);
    for (const k of rows) {
      const row = el('div', 'row');
      const b = register(button('skill', '', () => show(k)), k);
      const arrow = el('span', 'arrow', '→');
      arrow.setAttribute('aria-hidden', 'true');
      b.append(el('span', 'name', k.label), el('span', 'count', count(k.samples.length)), arrow);
      row.append(b, tally(k));
      list.append(row);
      k.button = b;
      k.tableButton = register(button('plain', k.label, () => show(k)), k);
      tableRow(body, 'entry', k.tableButton, k.samples.length);
    }
  }

  function proof(s, k) {
    const claim = s.skills.find(t => t.skill === k.id);
    const detail = el('div', 'proof');
    detail.append(el('p', 'why', claim.evidence),
      link(claim.url, claim.count || 'View evidence', s.name + ', ' + k.label));
    return detail;
  }

  function show(k, sample = null, move = true) {
    const front = fronts.find(f => f.rows.includes(k));
    for (const f of fronts) {
      f.tab.setAttribute('aria-pressed', String(f === front));
      f.group.classList.toggle('sc-active', f === front);
    }
    for (const item of selections) {
      const selected = item.skill === k && (item.sample ? item.sample === sample : !sample);
      item.b.setAttribute('aria-pressed', String(selected));
    }
    const title = el('h3', 'title', sample ? sample.name : k.label);
    title.id = 'sc-title';
    title.tabIndex = -1;
    const caption = sample ? 'Sample / ' + sample.data_kind : 'Evidence / ' + count(k.samples.length);
    const top = el('div', 'top');
    const goBack = () => {
      if (sample) show(k);
      else if (overviewButton) {
        library.open = false;
        overviewButton.focus();
        overviewButton = null;
      }
      else (table.hidden ? k.button : k.tableButton).focus();
    };
    const back = button('back', sample ? '← ' + k.label : 'Back to skills', goBack);
    panel.onkeydown = event => {
      if (event.key === 'Escape') goBack();
    };
    top.append(el('span', 'caption', caption), back);
    panel.replaceChildren(top, title);
    if (sample) {
      panel.append(el('p', 'description', sample.one_line),
        link(sample.demo, sample.demo.includes('github.com/') ? 'Open sample files' : 'Open sample', sample.name));
      for (const row of fronts.flatMap(f => f.rows)) {
        if (!row.samples.includes(sample)) continue;
        const item = el('div', 'record');
        const h = el('h4', 'subhead');
        h.append(button('related', row.label + ' →', () => show(row)));
        item.append(h, proof(sample, row));
        panel.append(item);
      }
    } else {
      panel.append(el('p', 'description', k.plain.replace(/[.]$/, '') + '.'));
      for (const s of k.samples) {
        const item = el('div', 'record');
        const h = el('h4', 'subhead');
        const open = button('sample', s.name + ' →', () => show(k, s));
        open.setAttribute('aria-label', s.name + ', see all skills');
        h.append(open);
        item.append(h, el('span', 'kind', s.data_kind), proof(s, k));
        panel.append(item);
      }
    }
    if (panel.querySelectorAll('.sc-record').length > 3) {
      panel.append(button('back', back.textContent, goBack));
    }
    status.textContent = front.label + '. ' + title.textContent + '. ' + caption + '.';
    if (move) {
      title.focus({ preventScroll: true });
      const bounds = panel.getBoundingClientRect();
      if (bounds.top < 0 || bounds.top > innerHeight * 0.4) panel.scrollIntoView({ block: 'start' });
    }
  }
  window.addEventListener('skill-chart:open', event => {
    const skill = fronts.flatMap(front => front.rows).find(row => row.id === event.detail?.skill);
    if (skill) openEvidence(skill);
  });
  show(fronts[0].rows[0], null, false);
})();
