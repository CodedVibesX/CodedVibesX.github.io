(() => {
  'use strict';
  function mount() {
    const root = document.getElementById('team-tree');
    if (!root || root.classList.contains('tt-root')) return;
    root.classList.add('tt-root');
    if (root.parentElement.matches('section#team') && root.parentElement.querySelector('.steering')) {
      root.parentElement.classList.add('tt-section');
    }

    const builders = ['build-a', 'build-b', 'build-c', 'build-d'];
    const checks = ['evidence', 'engineering', 'security'];
    const start = ['goal', 'relay'];
    const plan = ['orchestrator', 'research', 'design'];
    const critique = checks;
    const github = 'https://github.com/CodedVibesX/';
    const person = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="6" r="3.4"/><path d="M3 18v-1a7 5 0 0 1 14 0v1Z"/></svg>';
    const intro = "I built a dashboard to track each agent's work as it happens. My voice agent brings me updates and questions, then relays my feedback to the team. I check the revised demo and decide what needs another pass.";
    const assignments = ['the SQLite engine and its tests', 'the local server and replay checks', 'the workbench page', 'the proof tour'];
    const models = {
      Larry: ['Larry'], intake: ['Codex app', 'OpenAI'],
      Fable: ['Claude Fable 5.2', 'Anthropic'], Astra: ['GPT 6.3 Astra', 'OpenAI'],
      Sol: ['GPT 6.2 Sol', 'OpenAI'], Opus: ['Claude Opus 5.5', 'Anthropic']
    };
    // Each row names the job, who does it, the task, inputs, handoff, limit and example.
    const roles = {
      goal: ['Problem framing and acceptance criteria', 'Larry',
        'I define the customer’s task and set the criteria the team must meet.', 'A problem worth solving', 'My brief and pass conditions', 'I direct the team. Agents write the code.',
        'For the build job tool I required review by a different vendor before release.'],
      relay: ['Requirements intake', 'intake',
        'A voice agent in Codex passes my exact words to the orchestrator and reads the answer back.', 'My spoken request', 'My words unchanged', 'I confirm public, paid or hard to undo actions directly.',
        'I asked for a deeper Fieldnote demo from a recruiter’s point of view.'],
      steer: ['Live guidance', 'Larry', intro, 'Updates and questions from the orchestrator', 'Pointers, answers and corrections that become revised briefs', 'My dashboard and voice relay are private. The demos have no access to them.'],
      orchestrator: ['AI workflow orchestration', 'Fable',
        'Fable planned all three builds, assigned each file to one owner and ran checks. Astra can also coordinate, as in my <a href="' + github + 'artisan-hiring-desk/blob/main/workflow/plan.js#L7-L18">public role plan ↗</a>.',
        'My brief and acceptance criteria', 'Briefs to builders and findings to me', 'Counts every helper against my limit.',
        'Fable turned the build job rule into a test list.'],
      research: ['Market and account research', 'Sol',
        'I use Grok only to find public posts on X. Sol verifies claims against dated sources before the team uses them.', 'The brief, original sources and any relevant X posts', 'Verified facts and open questions for the orchestrator', 'A post alone cannot confirm an opening. I hold leads when evidence is missing.',
        'Sol rechecked the employer facts for Fieldnote. For hiring research, Sol checks the role, pay, location and application page.'],
      design: ['Interface design', 'Astra',
        'Astra renders three design options so I can compare how each handles the task.', 'The design brief', 'Three options for a decision', 'Cannot override my choice.',
        'For Qualitate, I chose one design over the reviewers’ proposed mix.'],
      pick: ['Design decision', 'Larry',
        'I choose the layout the team will build.', 'Three rendered options and the judges’ advice', 'My choice to the orchestrator', 'Judges cannot override me.',
        'On the research site I chose A over the mix three blind judges proposed.'],
      ...Object.fromEntries(builders.map((id, i) => [id, ['Workflow implementation', 'Astra',
        'Each builder owns a defined part of the workflow and its tests. Reviewers send a failed check back to the builder who owns that file.',
        'One shared contract and a separate brief', 'Working files and tests for independent review', 'Edits only assigned files. No release authority.',
        'On Fieldnote, this builder handled ' + assignments[i] + '.']])),
      human: ['Human evaluation', 'Larry',
        'I try the task myself while the team builds. I talk through what I see with my agents, point out problems and suggest changes.',
        'A working preview and updates from the builders', 'My voice agent relays specific changes. I check the revised build before it goes to review.', 'Independent reviewers still check the work, even when it looks right to me.',
        'On Qualitate, I wanted to see what changed from one week to the next. I asked the team to add a weekly comparison while the dashboard was taking shape.'],
      evidence: ['Data validation', 'Astra',
        'A fresh session compares the outputs with the original records.', 'Only outputs and raw records', 'Errors and missed cases to the file owner', 'No contract, builder notes or earlier grades.',
        'Its own script matched 2,184 numbers and 3,248 listed interviews. It still caught the misleading panel.'],
      engineering: ['Code review and quality assurance', 'Opus',
        'For code review, Opus reads changes and runs its own probes. For quality assurance it checks usability, wording and design from screenshots.',
        'The build, task and screenshots', 'Reproducible faults to the file owner', 'I require a different vendor from the builders.',
        'Opus started 25 jobs at once, found 5 failures in 100 and checked both fixes.'],
      security: ['Security and access review', 'Astra',
        'A separate fresh session checks server paths, security policy, storage, injection and outgoing links.',
        'The build and permission rules', 'Findings to the owner for correction', 'Works independently of data validation.',
        'On the research site its verdict moved from “ship after fixes” to “ship”.'],
      regression: ['Regression testing of every fix', 'Fable',
        'Replays the original failure and one case that must stay blocked. Findings return to the builder who owns the file, then reviewers check again.',
        'The failing steps and the fix', 'Results for a second independent review', 'After two failed fixes of the same case the team stops for me.',
        'Across 36 lost confirmations in Fieldnote, no retry created a second CRM record.'],
      release: ['Demo acceptance and release decision', 'Larry',
        'I try the revised demo, direct changes and decide whether to release.', 'The demo and review findings', 'Changes or my release decision', 'No agent can publish on its own.',
        'The build job tool went into use only after the third review passed.']
    };

    // Steps add only recorded participants. Guidance is momentary, never cumulative.
    // [selected seat, newly reached seats, heading, account, live guidance]
    const stories = {
      fieldnote: {
        name: 'Fieldnote · Fictional CRM data',
        steering: 'I asked for a deeper demo for recruiters, let the judges’ design choice stand and tried the finished version before release.',
        proof: '<a href="' + github + 'fieldnote/blob/main/test_recovery.py#L390-L407">Test both arrival orders ↗</a> My review history and early counts are private.',
        steps: [
          ['goal', start, 'A buyer says stop', 'I asked by voice for a deeper Fieldnote demo. Could a buyer still get a meeting if their request to stop arrived late?', true],
          ['design', plan, 'Who chose the design?', 'Fable wrote the brief and Sol verified the company research. Astra created three layouts. Three independent judges compared the options in a blind review.'],
          ['build-a', builders, 'Every test passed', 'Four builders split the work. All 48 builder tests passed. Fable ran a random walk of 34,644 checks. All passed too.'],
          ['evidence', critique, 'Three reviewers broke it', 'Three reviewers independently booked a meeting after a buyer said stop. The contract covered message order but left out which reply takes priority.'],
          ['regression', ['regression'], 'What an accepted stop blocks', 'Fable changed the rule and the builder fixed it. Every accepted stop blocks new meetings for that email. During an outage the demo queues nothing. Send any missed stop again after restart.'],
          ['regression', [], 'Replay the failures', 'Fable replayed the sequences and a negative case. Across 36 lost confirmations, no retry created a second CRM record. Reviewers checked again. The tests grew from 48 to 71.'],
          ['release', ['release'], 'Decide on release', 'I tried the demo and made the release decision. I gave no corrections during this build.', true]
        ]
      },
      research: {
        name: 'Qualitate · Invented interviews',
        steering: 'I picked the design, approved 28 helpers for this build and added a weekly comparison while the team worked. I gave feedback by voice and in writing.',
        proof: '<a href="' + github + 'qualitate-concept/blob/main/test/engine.test.mjs">Inspect the study tests ↗</a> My earlier panel, recounts and review logs are private.',
        steps: [
          ['goal', start, 'Can I trace a finding?', 'I asked by voice for an interactive dashboard in place of static screenshots. This independent study uses invented interviews and has no company affiliation.'],
          ['pick', [...plan, 'pick'], 'I chose the design', 'After Fable and Sol prepared the work, Astra drew three layouts. Three blind judges proposed a mix. I chose layout A and raised the helper limit for this job.', true],
          ['build-a', builders, 'Four builders worked in parallel', 'The team built the interactive dashboard. I followed progress on my own dashboard and could send feedback while the work was underway.'],
          ['human', ['human'], 'I asked for a weekly comparison', 'I wanted to see what changed between weeks. While the builders worked, I asked them to add a “What changed?” view.', true],
          ['evidence', checks, 'Every count matched', 'Fable ran about 185,000 recounts. A blind reviewer matched 2,184 numbers. The engineering check used four reviewers and two verifiers this time.'],
          ['engineering', ['engineering'], 'One click changed the meaning', 'Five reviewers found “49 of 106 interviews (46%)” beside a panel showing “1 of 106 interviews (1%)” for the same finding.'],
          ['regression', ['regression'], 'Test every study', 'The new rule kept a single interview from appearing as a share. The team made three fix rounds. Fable checked all four studies at laptop and phone sizes.'],
          ['release', ['release'], 'Decide on release', 'I judged the revised demo and decided on release. One example had to stay distinct from the full finding.']
        ]
      },
      review: {
        name: 'Build job tool · Private logs',
        steering: 'I required independent review before release. I applied that rule at the end. The record shows no corrections from me in between.',
        proof: '<a href="' + github + 'CodedVibesX.github.io/blob/3ddfff022e4b2d994bc2c4d0b32ded5ac8979591/index.html#L369-L375">My published account ↗</a> Only my account is public. The job logs are private.',
        steps: [
          ['goal', ['goal'], 'Set the rule',
            'I wanted to send build jobs to a coding agent from a second vendor. I required a different model to review each build before release.'],
          ['orchestrator', ['orchestrator'], 'Plan the work',
            'Fable wrote the requirements and the test list. Astra would build the tool and Opus would review it.'],
          ['build-a', ['build-a'], 'Build and test',
            'Astra wrote the tool and ran its own tests. All 13 passed.'],
          ['engineering', ['engineering'], 'Test overlapping jobs',
            'Opus repeated those tests, then started 25 jobs at once. Across 4 runs, 5 of 100 jobs failed. Opus sent the build back.'],
          ['engineering', [], 'Check the first fix',
            'Astra fixed the first fault. Opus started 25 more jobs while 8 were still running. 20 of 25 new jobs failed. Opus asked for another fix.'],
          ['engineering', [], 'Verify the second fix',
            'Astra made a second correction. Opus repeated the review. 25 of 25 passed. The logs showed 65 starts, 65 ends and no duplicates.'],
          ['release', ['release'], 'Apply my release rule',
            'The tool went into use only after the third review passed. The agents ran the tests. I set the condition for release.']
        ]
      }
    };

    const get = name => root.querySelector('.tt-' + name);
    const all = name => [...root.querySelectorAll('.tt-' + name)];
    const stages = ['Define','Design','Build','Human Eval','Review','Release'];
    const positions = {
      goal:[0,1],relay:[0,2],orchestrator:[0,3],research:[0,4],
      design:[1,4],pick:[1,1],
      'build-a':[2,1], 'build-b':[2,2], 'build-c':[2,3], 'build-d':[2,4],
      human:[3,2],
      evidence:[4,1],engineering:[4,2],security:[4,3],regression:[4,4],release:[5,1]
    };
    const labels = {
      goal:'Scope & success criteria',relay:'Voice relay',orchestrator:'Task orchestration',research:'Source verification',
      design:'Interface design',pick:'Design approval',
      'build-a':'Workflow logic','build-b':'Backend services','build-c':'User interface','build-d':'Product walkthrough',
      evidence:'Data validation',engineering:'Code review & QA',security:'Security review',
      human:'Feedback Loop',regression:'Regression testing',release:'Final approval'
    };
    const watch = [
      'I define the problem and what a passing result looks like.',
      'I compare the options and can override a recommendation.',
      'I monitor progress and send corrections through my voice agent.',
      'My voice agent relays my suggestions to the builders. I decide when the work can move to review.',
      'I check the evidence and can send work back for another pass.',
      'I try the result and decide whether to release it.'
    ];
    const stageOf = id => id==='steer' ? 2 : positions[id][0];
    const cases = {fieldnote:'Fieldnote',research:'Qualitate',review:'Build jobs'};
    const icon = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';
    const mic = icon('M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M8 22h8');
    const left = icon('M21 12H3m7-7-7 7 7 7'),right = icon('M3 12h18m-7-7 7 7-7 7');
    const again = icon('M4 4v6h6M4 10a8.5 8.5 0 1 1 1 8');
    const logo = name => '<img alt="" width="18" height="18" src="img/marks/'+(name==='xAI'?'grok':name.toLowerCase())+'.svg">';
    function brand(id) {return models[roles[id][1]][1]||'Larry'}
    function meta(id) {
      const [name,company]=models[roles[id][1]];
      return '<span class="tt-meta">'+(company?logo(company):person)+name+'</span>';
    }
    const order=Object.keys(roles);
    function seat(id) {
      const [stage,row]=positions[id];
      return `<button class="tt-node" type="button" data-seat="${id}" data-brand="${brand(id)}" aria-controls="tt-role-info" tabindex="-1"
        style="--column:${stage+1};--row:${row+1}" aria-label="${labels[id]}, ${models[roles[id][1]][0]}${brand(id)==='Larry'?'':', '+brand(id)}${id==='research'?', Grok for X posts only':id==='human'?', Human evaluation and corrections':''}">
        <strong>${labels[id]}</strong>${meta(id)}
        ${id==='research'?'<span class="tt-meta tt-x">'+logo('xAI')+'Grok · X posts only</span>':''}
        ${id==='human'?'<span class="tt-feedback">I test the build, point out issues to my agents and confirm each fix.</span>':''}</button>`;
    }
    root.dataset.layout='a';
    root.innerHTML=`
      <div class="tt-board">
        <div class="tt-team" role="group" aria-label="Work tree. Use the arrow keys to move between roles.">
          <button type="button" class="tt-node tt-command" data-seat="steer" data-brand="Larry" aria-controls="tt-role-info" tabindex="-1">
            <span class="tt-led">${person} Larry <span>Live oversight</span></span>
            <span class="tt-exchange"><span>${left} Updates & questions</span>
            <b>${mic} Voice agent in Codex</b><span>Feedback & corrections ${right}</span></span>
          </button>
          <div class="tt-graph">
            <svg class="tt-lines" aria-hidden="true"></svg>
            ${stages.map((s,i)=>`<div class="tt-stage" data-stage="${i}" style="--column:${i+1}"><span>0${i+1}</span>${s}</div>`+
              Object.keys(positions).filter(id=>stageOf(id)===i).map(seat).join('')).join('')}
            <span class="tt-caption tt-compare">Compare<br>options</span>
            <span class="tt-caption tt-changes">Request<br>changes</span>
            <span class="tt-caption tt-pass">Checks<br>pass</span>
          </div>
        </div>
        <div class="tt-watch"><b></b><span></span></div>
      </div>
      <div class="tt-guide">
        <div class="tt-color-key">
          <span>${person} Larry</span><span>${logo('OpenAI')} OpenAI</span>
          <span class="tt-claude">${logo('Anthropic')} Anthropic</span><span class="tt-grok">${logo('xAI')} Grok · X posts only</span>
        </div>
        <span>Select a role to see its responsibilities.</span>
      </div>
      <section class="tt-walk" aria-labelledby="tt-walk-title">
        <div class="tt-bar">
          <h3 id="tt-walk-title">Follow a build</h3>
          <div class="tt-cases" role="group" aria-label="Choose a project walkthrough">
            ${Object.entries(cases).map(([key,name])=>`<button type="button" data-story-key="${key}">${name}</button>`).join('')}
          </div>
          <div class="tt-player">
            <button type="button" class="tt-replay" aria-label="Replay from the first step">${again} Replay</button>
            <button type="button" class="tt-back">${left} Back</button>
            <button type="button" class="tt-next">Next ${right}</button>
          </div>
        </div>
        <div class="tt-track" role="group" aria-label="Go to a step"></div>
        <div class="tt-reader">
          <div class="tt-example">
            <div class="tt-label"><span class="tt-count"></span><span class="tt-subject"></span></div>
            <div class="tt-now"></div>
            <div class="tt-frame"></div>
            <p class="tt-difference"></p>
            <div class="tt-proof"></div>
          </div>
          <div id="tt-role-info" class="tt-detail"></div>
        </div>
      </section>
      <div class="tt-rules">
        <div><b>Team size</b> My usual limit is 12 helpers. I approve exceptions.</div>
        <div><b>When I step in</b> If two fixes fail on the same case, the team pauses for my decision.</div>
      </div>
      <section class="tt-key" id="model-selection" aria-labelledby="tt-key-title">
        <h3 id="tt-key-title">How I Choose Each Model</h3>
        <ol class="tt-method">
          <li><h4><span>01</span> Same assignments</h4>
            <p>I gave five models the same <b>14 assignments</b> and scored their work across <b>13 roles</b>.</p></li>
          <li><h4><span>02</span> Stress tests</h4>
            <p>I tested what happened when a reply arrived twice, a receipt went missing or an approval changed.</p></li>
          <li><h4><span>03</span> Blind review</h4>
            <p>AI reviewers scored anonymous work. When scores tied, I looked at the mistakes each model caught on a build.</p></li>
        </ol>
        <table class="tt-choices" aria-label="Model assignments and the evidence behind them">
          <thead><tr><th scope="col">Model</th><th scope="col">What I assign</th><th scope="col">Why I chose it</th></tr></thead>
          <tbody>
            <tr>
              <th scope="row"><span class="tt-model">${logo('OpenAI')}<span>GPT 6.2 Sol<small>OpenAI · Codex</small></span></span></th>
              <td>Source verification</td>
              <td>Sol scored <b>99.7 out of 100</b> on three sets of supplied sources. I use it to separate what an employer confirms from what a post implies.</td>
            </tr>
            <tr>
              <th scope="row"><span class="tt-model">${logo('Anthropic')}<span>Claude Fable 5.2<small>Anthropic · Claude Code</small></span></span></th>
              <td>Coordination and retesting</td>
              <td>In the Fieldnote demo, reviewers could book a meeting after a buyer opted out. Fable clarified the rule, assigned the fix and replayed the failure.</td>
            </tr>
            <tr>
              <th scope="row"><span class="tt-model">${logo('OpenAI')}<span>GPT 6.3 Astra<small>OpenAI · Codex</small></span></span></th>
              <td>Interface design and implementation</td>
              <td>In a separate comparison, <b>all three AI judges</b>, including Astra itself, rated Astra’s layouts above Sol’s. Its fixes passed <b>278 debugging checks</b>.</td>
            </tr>
            <tr>
              <th scope="row"><span class="tt-model">${logo('OpenAI')}<span>GPT 6.3 Astra<small>Fresh sessions</small></span></span></th>
              <td>Data and access checks</td>
              <td>Astra and Sol scored <b>62 of 62</b> on simulated record matching. All five tied on approval rules. I give each check a fresh Astra session without the builder’s notes.</td>
            </tr>
            <tr>
              <th scope="row"><span class="tt-model">${logo('Anthropic')}<span>Claude Opus 5.5<small>Anthropic · Claude Code</small></span></span></th>
              <td>Code review and quality assurance</td>
              <td>After the builder passed all 13 tests, Opus ran 25 jobs at once and found <b>5 failures in 100 attempts</b>. I use a different provider for code review.</td>
            </tr>
            <tr>
              <th scope="row"><span class="tt-model">${logo('Anthropic')}<span>Claude Sonnet 5.5<small>Anthropic · Claude Code</small></span></span></th>
              <td>Outreach openings</td>
              <td>In a separate writing test, other models rated its opening lines <b>4.17 out of 5</b>. I ask for three options, then write and send the message myself.</td>
            </tr>
            <tr>
              <th scope="row"><span class="tt-model">${logo('xAI')}<span>Grok<small>xAI</small></span></span></th>
              <td>X posts only</td>
              <td>I chose Grok for its access to public posts and replies on X. It finds the original post, author and date. Sol checks the claim against the employer’s listing.</td>
            </tr>
          </tbody>
        </table>
        <p class="tt-note">The scores reflect my own tests. I use Grok separately. My dashboard and voice relay run privately. The logos identify the tools I use and imply no endorsement.</p>
      </section>
      <div class="tt-live" aria-live="polite" aria-atomic="true"></div>`;
    const nodes=Object.fromEntries(all('node').map(n=>[n.dataset.seat,n]));
    const graph=get('graph');
    const narrow=window.matchMedia('(max-width:999px)');
    let story,step,lit,current;
    // Layout A. Split one decision into parallel builds and merge their checks before approval.
    function draw() {
      const lines=get('lines');
      if(narrow.matches||!graph.clientWidth){lines.replaceChildren();return}
      const origin=graph.getBoundingClientRect(), boxes={};
      for(const id of Object.keys(positions)){
        const b=nodes[id].getBoundingClientRect(),l=b.left-origin.left,t=b.top-origin.top;
        boxes[id]={l,t,r:l+b.width,d:t+b.height,x:l+b.width/2,y:t+b.height/2};
      }
      const {goal:g,orchestrator:o,research:r,design:d,pick:p,'build-a':a,human:u,
        evidence:e,engineering:h,regression:f,release:q}=boxes;
      const input=(p.r+a.l)/2,output=(a.r+u.l)/2,review=(u.r+e.l)/2,report=(e.r+q.l)/2;
      const colors=['#6b85a2','#395578','#b2561e',getComputedStyle(root).getPropertyValue('--human-accent').trim()];
      const defs=colors.map((c,i)=>`<marker id="tt-arrow${i}" markerUnits="userSpaceOnUse" markerWidth="5" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0 0L5 4 0 8Z" fill="${c}"/></marker>`).join('');
      const strokes=colors.map(()=>[]);
      const single=story===stories.review;
      function edge(from,to,path,active=lit.has(from)&&lit.has(to)){
        const index=active ? ['','OpenAI','Anthropic','Larry'].indexOf(brand(to)) : 0;
        strokes[index].push(`<path data-from="${from}" data-to="${to}" class="tt-edge" d="M${path}" stroke="${colors[index]}" stroke-width="${index?2:1.35}" marker-end="url(#tt-arrow${index})"/>`);
      }
      const down=(first,last)=>edge(first,last,boxes[first].x+' '+boxes[first].d+'V'+(boxes[last].t-3));
      down('goal','relay');down('relay','orchestrator');down('orchestrator','research');
      edge('research','design',r.r+' '+r.y+'H'+(d.l-3));
      edge('design','pick',d.x+' '+d.t+'V'+(p.d+3));
      if(single){
        const x=(g.r+p.l)/2;
        edge('goal','orchestrator',g.r+' '+g.y+'H'+x+'V'+o.y+'H'+(o.r+3));
        const between=(o.d+r.t)/2;
        edge('orchestrator','build-a',o.r+' '+o.y+'H'+x+'V'+between+'H'+input+'V'+a.y+'H'+(a.l-3));
      }
      for(const id of builders){
        const b=boxes[id];
        edge('pick',id,p.r+' '+p.y+'H'+input+'V'+b.y+'H'+(b.l-3));
        if(story===stories.fieldnote&&lit.has(id))edge('design',id,d.r+' '+d.y+'H'+input+'V'+b.y+'H'+(b.l-3));
        edge(id,'human',b.r+' '+b.y+'H'+output+'V'+u.y+'H'+(u.l-3));
      }
      // A replay only lights up the human check when the project records include it.
      if(!lit.has('human')&&lit.has('engineering')){
        const dest=single?h:e;
        edge('build-a',single?'engineering':'evidence',a.r+' '+a.y+'H'+review+'V'+dest.y+'H'+(dest.l-3));
      }
      const backToBuild='V'+(origin.height-12)+'H'+input+'V'+a.y+'H'+(a.l-3);
      edge('human','build-a',u.x+' '+u.d+backToBuild);
      for(const id of checks){
        const c=boxes[id];
        edge('human',id,u.r+' '+u.y+'H'+review+'V'+c.y+'H'+(c.l-3));
        edge(id,'regression',c.r+' '+c.y+'H'+report+'V'+(f.t-3));
      }
      edge('regression','release',q.x+' '+f.t+'V'+(q.d+3));
      edge('regression','build-a',f.x+' '+f.d+backToBuild);
      if(single){
        if(step>=4)edge('engineering','build-a',h.l+' '+h.y+'H'+(review-4)+'V'+(a.y+12)+'H'+(a.r+3));
        edge('engineering','release',h.r+' '+h.y+'H'+q.x+'V'+(q.d+3));
      }
      lines.innerHTML='<defs>'+defs+'</defs>'+strokes.flat().join('');
    }
    function rove(id){
      for(const key of order)nodes[key].tabIndex=key===id?0:-1;
    }
    function inspect(id,playback=false) {
      const [title,model,task,input,handoff,limit,example]=roles[id];
      rove(id);
      for(const key of order)nodes[key].setAttribute('aria-pressed',String(key===id));
      root.classList.toggle('tt-explore',!playback);
      const phase=stageOf(id);
      all('stage').forEach((s,i)=>s.classList.toggle('tt-ongoing',i===phase));
      get('watch b').textContent='My role · '+stages[phase];
      get('watch span').textContent=watch[phase];
      const steering=id==='steer';
      const sample=steering?story.steering:(id==='build-a'&&story===stories.review
        ?'Astra built the job tool, passed its first 13 tests and made both corrections.':example);
      const name=labels[id]||'Live oversight';
      const detail=get('detail');
      detail.dataset.brand=brand(id);
      detail.innerHTML=`
        <div class="tt-label">${playback?'Current role':'Selected role'}${meta(id)}</div>
        <h4>${name}</h4>
        <p>${task}</p>
        <dl><div><dt>${steering?'To me':'Input'}</dt><dd>${input}</dd></div>
          <div><dt>${steering?'To team':'Handoff'}</dt><dd>${handoff}</dd></div>
          <div><dt>Limit</dt><dd>${limit}</dd></div></dl>
        <p class="tt-example-text"><b>${steering?'This build':'Example'}</b> · ${sample}</p>
        ${playback?'':'<button type="button" class="tt-return">Back to the tree ↑</button>'}`;
      const message=playback?[get('count').textContent,name,story.steps[step][2],story.steps[step][3]].join('. '):name+', '+models[model][0]+'. '+detail.querySelector('p').textContent;
      if(get('live').textContent!==message)get('live').textContent=message;
    }
    function play(i){
      if(!Number.isInteger(i)||i<0||i>=story.steps.length)return;
      step=i;
      root.dataset.step=String(i+1);
      const [id,,heading,text,direction]=story.steps[i];
      current=id;
      lit=new Set(story.steps.slice(0,i+1).flatMap(row=>row[1]));
      if(direction)lit.add('steer');
      for(const key of order) {
        const node=nodes[key];
        node.dataset.lit=String(lit.has(key));
        if(key===current)node.setAttribute('aria-current','step');
        else node.removeAttribute('aria-current');
      }
      get('count').textContent='Step '+(i+1)+' of '+story.steps.length;
      get('subject').textContent=story.name;
      get('now').dataset.brand=brand(id);
      get('now').innerHTML='<strong>'+(labels[id]||'Live oversight')+'</strong>'+meta(id);
      get('frame').innerHTML='<h4>'+heading+'</h4><p>'+text+'</p>';
      all('track button').forEach((b,n)=>{
        if(n===i)b.setAttribute('aria-current','step');
        else b.removeAttribute('aria-current');
        b.classList.toggle('tt-past',n<i);
      });
      const active=document.activeElement;
      get('back').disabled=i===0;
      get('next').disabled=i===story.steps.length-1;
      if(active===get('next')&&active.disabled)get('replay').focus({preventScroll:true});
      if(active===get('back')&&active.disabled)get('next').focus({preventScroll:true});
      inspect(current,true);
      draw();
    }
    function openCase(key,num=1){
      if(!Object.hasOwn(stories,key))return;
      story=stories[key];root.dataset.case=key;
      all('cases button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.storyKey===key)));
      get('difference').innerHTML='<strong>My involvement</strong> '+story.steering;
      get('proof').innerHTML=story.proof;
      get('track').innerHTML=story.steps.map((entry,i)=>`<button type="button" aria-label="Step ${i+1}. ${entry[2]}" title="${entry[2]}"><span>${i+1}</span></button>`).join('');
      all('track button').forEach((button,i)=>button.onclick=()=>play(i));
      play(Number.isInteger(num)&&num>0&&num<=story.steps.length?num-1:0);
    }
    all('cases button').forEach(b=>b.onclick=()=>openCase(b.dataset.storyKey));
    get('team').addEventListener('click',event=>{
      const node=event.target.closest('.tt-node');
      if(!node)return;
      inspect(node.dataset.seat);
      const detail=get('detail');
      if(detail.getBoundingClientRect().bottom>innerHeight||detail.getBoundingClientRect().top<0){
        detail.scrollIntoView({block:'nearest',behavior:'instant'});
      }
    });
    get('detail').addEventListener('click',event=>{
      if(!event.target.closest('.tt-return'))return;
      const node=get('node[aria-pressed=true]');
      node.focus({preventScroll:true});
      node.scrollIntoView({block:'center',behavior:'instant'});
    });
    get('team').addEventListener('keydown',event=>{
      const i=order.indexOf(event.target.dataset.seat);
      const keys={ArrowRight:i+1,ArrowDown:i+1,ArrowLeft:i-1,ArrowUp:i-1,Home:0,End:order.length-1};
      if(i<0||!Object.hasOwn(keys,event.key))return;
      event.preventDefault();
      const id=order[(keys[event.key]+order.length)%order.length];
      rove(id);nodes[id].focus();
    });
    get('back').onclick=()=>play(step-1);
    get('next').onclick=()=>play(step+1);
    get('replay').onclick=()=>play(0);
    function fromHash(hash){
      const found=/^#team-(fieldnote|research|review)$/.exec(hash);
      if(found)openCase(found[1]);
      return !!found;
    }
    window.addEventListener('team-tree:open',e=>openCase(e.detail?.case,e.detail?.step));
    window.addEventListener('hashchange',()=>fromHash(location.hash));
    document.addEventListener('click',event=>{
      if(event.defaultPrevented||event.ctrlKey||event.shiftKey||event.altKey||event.metaKey)return;
      const href=event.target.closest('a')?.getAttribute('href');
      if(href===location.hash)fromHash(href);
    });
    if(!fromHash(location.hash))openCase('research');
    narrow.addEventListener('change',draw);
    new ResizeObserver(draw).observe(graph);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();