(() => {
  'use strict';
  function mount() {
    const root = document.getElementById('team-tree');
    if (!root || root.classList.contains('tt-root')) return;
    root.classList.add('tt-root');
    if (root.parentElement.matches('section#team') && root.parentElement.querySelector('.steering')) {
      root.parentElement.classList.add('tt-section');
    }

    const builders = ['build-a'];
    const checks = ['evidence','engineering','security'];
    const start = ['goal'];
    const plan = ['orchestrator','research','design'];
    const critique = checks;
    const github = 'https://github.com/CodedVibesX/';
    const person = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="6" r="3.4"/><path d="M3 18v-1a7 5 0 0 1 14 0v1Z"/></svg>';
    const models = {
      Larry: ['Larry'], Astra: ['GPT 6.3 Astra', 'OpenAI'], Opus: ['Claude Opus 5.6', 'Anthropic'], Grok: ['Grok 4.7','xAI']
    };
    const roles = {
      steer:['Direction and feedback','Larry',
        'I agree on the outcome with the team. Astra in Codex brings me questions and relays my corrections to the coordinator.',
        'Questions, findings and tradeoffs', 'Changes to the brief or a decision', 'A voice relay cannot approve a release.'],
      goal:['Set the goal','Larry',
        'I start with the person doing the work. What decision do they need to make, and what is getting in their way?',
        'The team’s problem and constraints', 'A concrete outcome and a budget', 'I approve changes in scope.',
        'A support lead needs to know whether a request has already been handled.'],
      orchestrator:['Coordinate','Opus',
        'I use Claude Opus 5.6 at Max to split the brief into tasks. Each has an owner, a check and a clear handoff. I use Ultracode for larger jobs.',
        'The outcome and constraints', 'Assignments and a way to verify the result', 'Only the roles needed for the project are active.',
        'Research and implementation can run separately once both teams agree on the inputs.'],
      analyst:['Define success','Astra',
        'Astra challenges the brief, records the starting point and proposes a measurable improvement.',
        'The current process and a goal', 'A baseline, a target and a test', 'I decide whether the work is worth doing.',
        'Count repeated records before changing how a system handles retries.'],
      research:['Verify sources','Opus',
        'A separate Opus session checks the original records, their dates and the limits of each claim.',
        'A question and primary sources', 'Relevant facts with links and dates', 'Unverified claims stay open.',
        'Check whether a new policy applies to an existing request.'],
      publicX:['Public X posts','Grok',
        'When a project depends on a public statement, I use Grok to find the original X post, its author and its date.',
        'A public claim', 'A source for the researcher to check', 'Read only. This step is optional.',
        'Find the original product announcement, then check the documentation.'],
      synthesis:['Compare findings','Astra',
        'Astra connects the findings and flags gaps or disagreements that could change the answer.',
        'Records and source notes', 'A short summary with open questions', 'Conflicting records stay visible.',
        'A published policy and an example form can refer to different dates.'],
      product:['Design the flow','Opus',
        'Opus maps the decision, the steps to reach it and what happens if a step fails. The output may be a report, a process or a working tool.',
        'The goal and verified constraints', 'A plan with success and failure cases', 'The plan must cover uncertainty.',
        'If a save times out, check what was recorded before retrying.'],
      design:['Visual design','Astra',
        'When a screen is needed, Astra studies the team’s product and comparable interfaces, then tries layouts on desktop and phone.',
        'The task and design references', 'A preview of the main action and its evidence', 'Skip this step for work without an interface.',
        'Show a disputed value beside the source so the user can check both at once.'],
      pick:['Choose a plan','Larry',
        'I compare the proposed approach with the original problem, test assumptions with the team and choose what to build.',
        'Options, risks and constraints', 'A decision and acceptance checks', 'A recommendation leaves the decision with me.',
        'I can choose a report when the team only needs a one time answer.'],
      'build-a':['Build or write','Astra',
        'Astra produces the analysis, document or working software. It runs the checks in the brief and records how to repeat them.',
        'A plan and agreed checks', 'A working result and its evidence', 'An independent reviewer still checks the work.',
        'For a report, every number should trace back to a source. For a tool, every decision needs a test.'],
      specialist:['Specialist','Opus',
        'I bring in a separate Opus specialist for one clearly defined risk, such as a fragile integration or a difficult data migration.',
        'A specific risk and a boundary', 'A tested component or recommendation', 'The specialist cannot sign off on its own work.',
        'Test whether a delayed reply can overwrite a newer change.'],
      human:['Try the result','Larry',
        'I try the task myself, compare the result with the brief and send specific feedback to the owner.',
        'A working draft or demo', 'Corrections or a request for review', 'My review does not replace independent checks.',
        'I ask whether a teammate can find the source of a result without my help.'],
      evidence:['Check evidence','Astra',
        'A fresh Astra session compares the work with original records and looks for unsupported or missing claims.',
        'The result and the source material', 'A list of gaps or verified claims', 'The reviewer works without the author’s notes.',
        'If two totals disagree, reproduce the count from the underlying records.'],
      engineering:['Test the work','Opus',
        'A fresh Opus session reproduces the result and checks a failure case. For software it also checks setup and usability.',
        'The delivered version and acceptance criteria', 'Reproducible findings for the owner', 'The reviewer did not produce the work.',
        'Compare the confirmation a user saw with the value the system actually saved.'],
      security:['Privacy & access','Opus',
        'When sensitive information or permissions are involved, a separate Opus reviewer checks what can be read, changed or shared.',
        'The result and its access rules', 'Privacy issues or clear limits', 'This review stays independent of the builder.',
        'Verify that a draft cannot send itself and that an export excludes private records.'],
      regression:['Recheck fixes','Opus',
        'The owner fixes a failure. An independent reviewer repeats the original check and another case the change could break.',
        'A reproducible issue and a correction', 'Evidence that the fix works and preserves other behavior', 'An uncertain external result stays on hold.',
        'A retry should avoid a duplicate while a genuinely new request still goes through.'],
      delivery:['Share findings','Opus',
        'The coordinator verifies the exact version and returns the result, proof, limits, resources used and a lesson for the next project.',
        'The reviewed work and open questions', 'A handoff the team can check and reuse', 'Review alone cannot authorize release.',
        'A short report links the source, the test and one remaining limitation.'],
      release:['Final decision','Larry',
        'I compare the result with the original goal, share the tradeoffs with the team and decide what happens next.',
        'The final version and review findings', 'Approval, another revision or a stop', 'Any external action requires explicit approval.',
        'I can approve a prototype for internal use and hold a public launch.']
    };
    const stories = {
      workflow: {
        name: 'A typical project',
        steering: 'I set the scope, give feedback while the work is in progress and decide what is shared. The same process works for research, software and operations.',
        proof: '<a href="#team-silna">See the process in a healthcare demo ↗</a>',
        steps: [
          ['analyst', ['goal','orchestrator','analyst'], 'Agree on a measurable outcome', 'I define the outcome with the team. Opus assigns the work and Astra checks the assumptions. We agree on how to tell whether the change helped.', true],
          ['synthesis', ['research','synthesis'], 'Gather evidence', 'Opus checks the original records. Astra compares them and points out gaps. Grok can locate a public X post if the project needs one.'],
          ['product',['product','pick'], 'Design the solution', 'We choose an approach and decide how it should handle missing information or a failed step. For a screen, I review the layout before implementation.',true],
          ['build-a',['build-a','human'], 'Produce the work', 'Astra builds the tool or writes the analysis, then documents its checks. I try the result and send feedback. A specialist can take one difficult part.',true],
          ['engineering',['evidence','engineering'], 'Review independently', 'A fresh reviewer checks the evidence. Another reproduces the result and tests a failure. If something breaks, the owner corrects it and the reviewer checks again.'],
          ['delivery',['delivery','release'], 'Deliver and learn', 'I get the exact result, its evidence, open questions, usage and a lesson to carry forward. I decide whether to revise, share or stop.',true]
        ]
      },
      silna: {
        name: 'Silna Health · Independent demo',
        steering: 'I chose a clinic comparison, kept cases where the date matters and asked the team to show what happens when the paperwork leaves a question open.',
        proof: '<a href="https://codedvibes.si/approval-still-good/">Try the April visit ↗</a> <a href="'+github+'approval-still-good/blob/main/METHOD.md">Check the method ↗</a>',
        steps: [
          ['goal', start, 'Is this visit still authorized?', 'I wanted a clinic to see which visits could go ahead and which needed a call. We used fictional patients and real public plan documents.', true],
          ['research', ['orchestrator','research','synthesis'], 'Check the original documents', 'An insurer can announce a new rule without explaining what happens to existing approvals. The team kept that uncertainty visible.'],
          ['product', ['product'], 'Ask one specific question', 'I wanted to know what a staff member should ask and who should follow up. The clinic can see the missing fact and the next action.', true],
          ['design', ['design','pick'], 'Put the mistake in view', 'In an early test, the AI mentioned a handwritten correction but saved the printed date in 5 of 6 typed replies. The demo recreates that conflict.'],
          ['build-a', builders, 'Change the date of the visit', 'The demo compares the dates in the letter and shows when the conflict matters. The reply from the insurer is scripted.'],
          ['human', ['human'], 'What would a clinic do next?', 'I asked for a way to weigh staff time against the cost of a mistake. The calculator uses adjustable assumptions. It cannot predict actual savings.', true],
          ['evidence', checks, 'Catch a different mistake', 'In a separate experiment, two models treated the first day of coverage as proof that the visit count reset. The documents left that question open.'],
          ['regression', ['regression'], 'Test the same cases again', 'With three instructions added together, each model went from 3 incorrect approvals in 9 cases to 0 in 9. That result is limited to these fictional tests.'],
          ['release', ['release'], 'Share the evidence', 'I approved the demo and code for release. Readers can compare the recorded answers, inspect the tests and try the workflow.', true]
        ]
      },
      fieldnote: {
        name: 'Fieldnote · Fictional CRM data',
        steering: 'I asked for a more detailed demo, let the judges’ design choice stand and tried the finished version before release.',
        proof: '<a href="' + github + 'fieldnote/blob/main/test_recovery.py#L390-L407">Test both arrival orders ↗</a> My review history and early counts are private.',
        steps: [
          ['goal', start, 'A buyer says stop', 'I asked by voice for a deeper Fieldnote demo. Could a buyer still get a meeting if their request to stop arrived late?', true],
          ['design', plan, 'Who chose the design?', 'The coordinator wrote the brief and the researcher verified the company research. Astra created three layouts. Three independent judges compared the options in a blind review.'],
          ['build-a', builders, 'Every test passed', 'Four builders split the work on that project. All 48 builder tests passed. The coordinator ran a random walk of 34,644 checks. All passed too.'],
          ['evidence', critique, 'Three reviewers found the same gap', 'Three reviewers independently booked a meeting after a buyer said stop. The contract covered message order but left out which reply takes priority.'],
          ['regression', ['regression'], 'What an accepted stop blocks', 'The coordinator changed the rule and the builder fixed it. Every accepted stop blocks new meetings for that email. During an outage the demo queues nothing. Send any missed stop again after restart.'],
          ['regression', [], 'Replay the failures', 'The coordinator replayed the sequences and a negative case. Across 36 lost confirmations, no retry created a second CRM record. Reviewers checked again. The tests grew from 48 to 71.'],
          ['release', ['release'], 'Decide on release', 'I tried the demo and made the release decision. I gave no corrections during this build.', true]
        ]
      },
      research: {
        name: 'Qualitate · Invented interviews',
        steering: 'I picked the design, approved 28 helpers for this build and added a weekly comparison while the team worked. I gave feedback by voice and in writing.',
        proof: '<a href="' + github + 'qualitate-concept/blob/main/test/engine.test.mjs">Inspect the study tests ↗</a> My earlier panel, recounts and review logs are private.',
        steps: [
          ['goal', start, 'Can I trace a finding?', 'I asked by voice for an interactive dashboard in place of static screenshots. This independent study uses invented interviews and has no company affiliation.'],
          ['pick', [...plan, 'pick'], 'I chose the design', 'After the planner and researcher prepared the brief, Astra drew three layouts. Three blind judges proposed a mix. I chose layout A and raised the helper limit for this job.', true],
          ['build-a', builders, 'Four builders worked in parallel', 'The team built the interactive dashboard. I followed progress on my own dashboard and could send feedback while the work was underway.'],
          ['human', ['human'], 'I asked for a weekly comparison', 'I wanted to see what changed between weeks. While the builders worked, I asked them to add a “What changed?” view.', true],
          ['evidence', checks, 'Every count matched', 'The coordinator ran about 185,000 recounts. A blind reviewer matched 2,184 numbers. The engineering check used four reviewers and two verifiers this time.'],
          ['engineering', ['engineering'], 'One click changed the meaning', 'Five reviewers found “49 of 106 interviews (46%)” beside a panel showing “1 of 106 interviews (1%)” for the same finding.'],
          ['regression', ['regression'], 'Test every study', 'The new rule kept a single interview from appearing as a share. The team made three fix rounds. The coordinator checked all four studies at laptop and phone sizes.'],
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
            'The coordinator wrote the requirements and the test list. Astra would build the tool and Opus would review it.'],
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
    const stages = ['Define','Research','Design','Produce','Review','Deliver'];
    const positions = {
      goal:[0,1],orchestrator:[0,2],analyst:[0,3],
      research:[1,1],publicX:[1,2],synthesis:[1,3],
      product:[2,1],design:[2,2],pick:[2,3],
      'build-a':[3,1],specialist:[3,2],human:[3,3],
      evidence:[4,1],engineering:[4,2],security:[4,3],
      regression:[5,1],delivery:[5,2],release:[5,3]
    };
    const labels=Object.fromEntries(Object.entries(roles).map(([id,row])=>[id,row[0]]));
    const watch = [
      'I set the outcome, limits and measures of success with the team.',
      'I ask what we can verify and where the evidence is incomplete.',
      'I choose a plan and decide what should happen if a step fails.',
      'I try the result and send corrections to the owner.',
      'I ask for a check by someone who did not produce the work.',
      'I review the evidence and decide what to share and what to improve.'
    ];
    const stageOf = id => id==='steer' ? 0 : positions[id][0];
    const cases = {workflow:'Overview',silna:'Silna',fieldnote:'Fieldnote',research:'Qualitate',review:'Build jobs'};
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
    const order=['steer',...Object.keys(positions)];
    function seat(id) {
      const [stage,row]=positions[id];
      return `<button class="tt-node" type="button" data-seat="${id}" data-brand="${brand(id)}" aria-controls="tt-role-info" tabindex="-1"
        style="--column:${stage+1};--row:${row+1}" aria-label="${labels[id]}, ${models[roles[id][1]][0]}${brand(id)==='Larry'?'':', '+brand(id)}${['publicX','specialist','design','security','regression'].includes(id)?', as needed':''}">
        <strong>${labels[id]}</strong>${meta(id)}
        ${['publicX','specialist','design','security','regression'].includes(id)?'<small class="tt-optional">As needed</small>':''}</button>`;
    }
    root.dataset.layout='a';
    root.innerHTML=`
      <div class="tt-board">
        <div class="tt-team" role="group" aria-label="Work tree. Use the arrow keys to move between roles.">
          <button type="button" class="tt-node tt-command" data-seat="steer" data-brand="Larry" aria-controls="tt-role-info" tabindex="-1">
            <span class="tt-led">${person} Larry <span>Live oversight</span></span>
            <span class="tt-exchange"><span>${left} Updates & questions</span>
            <b>${mic} Astra in Codex</b><span>Feedback & corrections ${right}</span></span>
          </button>
          <div class="tt-graph">
            <svg class="tt-lines" aria-hidden="true"></svg>
            ${stages.map((s,i)=>`<div class="tt-stage" data-stage="${i}" style="--column:${i+1}"><span>0${i+1}</span>${s}</div>`+
              Object.keys(positions).filter(id=>stageOf(id)===i).map(seat).join('')).join('')}
            <span class="tt-loop">If a check fails, fix and recheck</span>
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
          <h3 id="tt-walk-title">How it works</h3>
          <div class="tt-cases" role="group" aria-label="Choose a project walkthrough">
            ${Object.entries(cases).map(([key,name])=>`<button type="button" data-story-key="${key}">${name}</button>`).join('')}
          </div>
          <div class="tt-player">
            <button type="button" class="tt-replay" aria-label="Replay from the first step">${again} Replay</button>
            <button type="button" class="tt-back">${left} Back</button>
            <button type="button" class="tt-next">Next ${right}</button>
          </div>
        </div>
        <p class="tt-history" hidden>Earlier project. The replay follows the work by role. The diagram shows the roles I use today.</p>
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
        <div><b>Team size</b> I use the roles the project needs. Research, documentation and software can share a process without needing the same number of people.</div>
        <div><b>My decision</b> I review the evidence, check the corrected version and decide what to share. Open questions stay visible in the handoff.</div>
      </div>
      <section class="tt-key" id="model-selection" aria-labelledby="tt-key-title">
        <h3 id="tt-key-title">How I Choose Each Model</h3>
        <ol class="tt-method">
          <li><h4><span>01</span> Define the task</h4><p>I define the decision, the sources we can trust and the cost of getting it wrong.</p></li>
          <li><h4><span>02</span> Compare answers</h4><p>When comparing models, I give them the same inputs and check the result against the original evidence.</p></li>
          <li><h4><span>03</span> Check the fix</h4><p>I ask independent reviewers to reproduce the failure, test the fix and check a case that already worked.</p></li>
        </ol>
        <table class="tt-choices" aria-label="Model assignments and the evidence behind them">
          <thead><tr><th scope="col">Model</th><th scope="col">What I assign</th><th scope="col">Why I chose it</th></tr></thead>
          <tbody>
            <tr>
              <th scope="row"><span class="tt-model">${logo('Anthropic')}<span>Claude Opus 5.6<small>Claude Code · Max</small></span></span></th>
              <td>Planning and coordination</td>
              <td>I use Opus to turn a goal into assignments with clear checks and verify the delivered version. Ultracode helps split larger projects. Separate sessions check primary sources, design the solution or tackle a specific risk.</td>
            </tr>
            <tr>
              <th scope="row"><span class="tt-model">${logo('OpenAI')}<span>GPT 6.3 Astra<small>Codex · Max</small></span></span></th>
              <td>Analysis, design and production</td>
              <td>Astra can carry a finding into a report, a screen or a working tool. I use it to compare sources, flag contradictions and document how to repeat its checks.</td>
            </tr>
            <tr>
              <th scope="row"><span class="tt-model">${logo('Anthropic')}<span>Claude Opus 5.6<small>Independent reviews</small></span></span></th>
              <td>Engineering, usability and privacy</td>
              <td>I want a second provider to reproduce the result and test what happens when a step fails. When needed, another reviewer checks setup, permissions and private data.</td>
            </tr>
            <tr>
              <th scope="row"><span class="tt-model">${logo('OpenAI')}<span>GPT 6.3 Astra<small>Fresh sessions</small></span></span></th>
              <td>Independent evidence review</td>
              <td>I give a fresh session the result and source records without the author’s notes. If it cannot trace a claim, the team needs to explain or correct it.</td>
            </tr>
            <tr>
              <th scope="row"><span class="tt-model">${logo('Anthropic')}<span>Claude Sonnet 5.6<small>Document pilot</small></span></span></th>
              <td>Test an AI reader</td>
              <td>I used Sonnet to compare typed letters with scans. In <a href="${github}approval-still-good/blob/main/METHOD.md#L19">5 of 6 typed replies</a> for one case, it flagged the correction but saved the old date. That is why I check the field separately.</td>
            </tr>
            <tr>
              <th scope="row"><span class="tt-model">${logo('xAI')}<span>Grok 4.7<small>xAI · Extra High</small></span></span></th>
              <td>Public X research</td>
              <td>Grok finds the original post, author and date. I check the claim against primary documents before using it. This optional step stays read only.</td>
            </tr>
          </tbody>
        </table>
        <p class="tt-note">These assignments reflect how I work. The <a href="https://codedvibes.si/approval-still-good/#deployment">Silna experiment</a> measures a change in instructions on fictional cases. It cannot establish a general model ranking.</p>
      </section>
      <div class="tt-live" aria-live="polite" aria-atomic="true"></div>`;
    const nodes=Object.fromEntries(all('node').map(n=>[n.dataset.seat,n]));
    const graph=get('graph');
    const narrow=window.matchMedia('(max-width:999px)');
    let story,step,lit,current;
    // Each stage shares its inputs. Optional specialists do not gate the main path.
    function draw(){
      const lines=get('lines');
      if(narrow.matches||!graph.clientWidth){lines.replaceChildren();return}
      const origin=graph.getBoundingClientRect();
      const rect=id=>{
        const b=nodes[id].getBoundingClientRect(),l=b.left-origin.left,t=b.top-origin.top;
        return {l,t,r:l+b.width,d:t+b.height,x:l+b.width/2,y:t+b.height/2};
      };
      const colors=['#6484a5','#395578','#a34a17','#19704a','#4f5972'];
      const defs=colors.map((c,i)=>`<marker id="tt-arrow${i}" markerUnits="userSpaceOnUse" markerWidth="6" markerHeight="8" refX="5" refY="4" orient="auto"><path d="M0 0L5 4 0 8Z" fill="${c}"/></marker>`).join('');
      const edges=[];
      function edge(from,to,path,optional=false){
        const index=lit.has(from)&&lit.has(to)?Math.max(0,['','OpenAI','Anthropic','Larry','xAI'].indexOf(brand(to))):0;
        edges.push(`<path data-from="${from}" data-to="${to}" class="tt-edge" d="M${path}" stroke="${colors[index]}" stroke-width="${index?2:1.4}" marker-end="url(#tt-arrow${index})" ${optional?'stroke-dasharray="3 3"':''}/>`);
      }
      function down(first,last,dashed=false){
        const a=rect(first),b=rect(last);
        edge(first,last,a.x+' '+a.d+'V'+(b.t-3),dashed);
      }
      function across(first,last){
        const a=rect(first),b=rect(last),x=(a.r+b.l)/2;
        edge(first,last,a.r+' '+a.y+'H'+x+'V'+b.y+'H'+(b.l-3));
      }
      function optional(top,middle,bottom){
        down(top,middle,true);down(middle,bottom,true);
        // The optional middle step is labeled and linked with dashed arrows.
      }
      down('goal','orchestrator');down('orchestrator','analyst');
      across('analyst','research');
      optional('research','publicX','synthesis');
      across('synthesis','product');
      optional('product','design','pick');
      across('pick','build-a');
      optional('build-a','specialist','human');
      for(const id of checks){
        across('human',id);
        across(id,'regression');
      }
      down('regression','delivery');down('delivery','release');
      const a=rect('human'),b=rect('security');
      edge('security','human',(b.r-16)+' '+b.d+'V'+(origin.height-17)+'H'+(a.l+16)+'V'+(a.d+2),true);
      lines.innerHTML='<defs>'+defs+'</defs>'+edges.join('');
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
      const sample=steering?story.steering:example;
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
      get('count').textContent=(story===stories.workflow?'Stage ':'Step ')+(i+1)+' of '+story.steps.length;
      get('subject').textContent=story.name;
      get('now').dataset.brand=brand(id);
      get('now').innerHTML='<strong>'+(labels[id]||'Live oversight')+'</strong>'+(story===stories.workflow?meta(id):'');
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
      get('history').hidden=['workflow','silna'].includes(key);
      all('cases button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.storyKey===key)));
      get('difference').innerHTML='<strong>My part</strong> '+story.steering;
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
      const found=/^#team-(workflow|silna|fieldnote|research|review)$/.exec(hash);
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
    if(!fromHash(location.hash))openCase('workflow');
    narrow.addEventListener('change',draw);
    new ResizeObserver(draw).observe(graph);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();
