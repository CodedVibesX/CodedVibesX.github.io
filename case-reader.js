(() => {
  'use strict';
  const invitation=document.querySelector('#case-invite');
  const dialog=document.querySelector('#case-reader');
  if(!dialog || !invitation || typeof dialog.showModal!=='function') return;
  const $=s=>dialog.querySelector(s);
  const getCard=id=>document.getElementById('p-'+id);
  const cases={
    fieldnote:{
      name:'Fieldnote', role:'GTM Engineering', icon:'mail', sheet:'Sales inbox', caption:'One buyer',
      question:'The buyer said stop. Why could we still book a meeting?',
      records:[['Arrived first','Interested in a demo'],['Arrived late','Stop contacting me']],
      states:[
        ['Meeting','Allowed','A late stop slipped through','The buyer sent the stop first, but it arrived last. The original rule ignored the older message.'],
        ['Meeting','Blocked','A stop takes priority','Once Fieldnote accepts a stop, it blocks new meetings for that email in either arrival order.']
      ],
      test:getCard('fieldnote').querySelector('[data-evidence="tests"]').href
    },
    silna:{
      name:'Silna',role:'AI Operations',icon:'calendar',sheet:'Authorization letter',caption:'April 1 visit',
      question:'The AI noticed a correction. Which date did it save?',
      records:[['Printed end date','April 4'],['Handwritten correction','February 28']],
      states:[
        ['Saved by AI','April 4','The saved field missed the correction','The AI flagged February 28 but saved April 4. Only the printed date covers April 1.'],
        ['April 1 visit','Ask the insurer','Check the correction first','Ask if February 28 is the corrected end date. If the insurer confirms it, request a new approval for April.']
      ],
      test:'https://github.com/CodedVibesX/approval-still-good/blob/main/test/decide.test.mjs#L76-L93'
    },
    accesslab:{
      name:'Access Lab',role:'Forward Deployed Engineering',icon:'key',sheet:'Access request',caption:'Pending',
      question:'Who approves a manager’s own access request?',
      records:[['Requested by','Priya Raman'],['Backup approver','Tomas Lindqvist']],
      states:[
        ['Ticket approver','Priya Raman','The ticket named the requester','Priya could not approve her own request, yet the ticket still told the team to ask her.'],
        ['Ticket approver','Tomas Lindqvist','The backup gets the decision','Only Tomas can decide this request. The ticket names him and keeps access pending.']
      ],
      test:'https://github.com/CodedVibesX/temporary-access-lab/blob/main/test/api.test.mjs#L70-L86'
    }
  };
  const icons={
    mail:'M3 5h18v14H3z M3 6l9 7 9-7',
    calendar:'M4 5h16v16H4z M4 10h16 M8 3v4m8-4v4 M8 15h3m2 0h3',
    key:'M5 10h14v11H5z M8 10V7a4 4 0 018 0v3m-4 5v2'
  };
  const choices=[...dialog.querySelectorAll('[data-storycase]')];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let active, fixed=false, caller=null, move;
  const links=$('.qr-links');
  function present(change=false){
    const data=cases[active], [field,value,title,text]=data.states[Number(fixed)];
    dialog.dataset.view=fixed?'fixed':'original';
    $('.qr-current').textContent=fixed?'After the fix':'Before the fix';
    $('.qr-toggle-copy').textContent=fixed?'Show original':'Show the fix';
    $('.qr-field').textContent=field;
    $('.qr-value').textContent=value;
    for(const [index,block] of [...$('.qr-explanation').children].entries()){
      block.setAttribute('aria-hidden',String(index!==Number(fixed)));
    }
    move?.cancel();
    if(change && !reduce.matches && typeof dialog.animate==='function'){
      move=$('.qr-last').animate([{opacity:0.55,transform:'translateY(3px)'},{opacity:1,transform:'none'}],
        {duration:170,easing:'ease-out'});
    }
    if(change) $('.qr-announce').textContent=[data.name, $('.qr-current').textContent, field,value,title,text].join('. ');
  }
  function select(key,announce){
    if(!Object.hasOwn(cases,key))return;
    active=key;fixed=false;
    const data=cases[key];
    dialog.dataset.caseKey=key;
    $('.qr-explanation').replaceChildren(...data.states.map(([, ,headline,copy])=>{
      const block=document.createElement('div'),h=document.createElement('h3'),p=document.createElement('p');
      h.className='qr-insight';p.className='qr-detail';h.textContent=headline;p.textContent=copy;
      block.append(h,p);return block;
    }));
    for(const tab of choices)tab.setAttribute('aria-pressed',String(tab.dataset.storycase===key));
    $('.qr-role').textContent=data.role;
    $('#qr-question').textContent=data.question;
    $('.qr-icon').setAttribute('d',icons[data.icon]);
    $('.qr-sheet').textContent=data.sheet;
    $('.qr-ref').textContent=data.caption;
    const rows=$('.qr-rows');
    rows.replaceChildren(...data.records.map(([label,value])=>{
      const row=document.createElement('div'),term=document.createElement('dt'),val=document.createElement('dd');
      term.textContent=label;val.textContent=value;row.append(term,val);return row;
    }));
    const card=getCard(key);
    links.querySelector('.qr-demo').href=card.querySelector('.actions .demo').href;
    links.querySelector('.qr-test').href=data.test;
    links.querySelector('.qr-code').href=card.querySelector('.actions .code').href;
    present(false);
    if(announce) $('.qr-announce').textContent=[data.name,data.question,...data.states[0]].join('. ');
    dialog.scrollTop=0;
  }
  function openCase(key,opener){
    caller=opener;
    select(key,false);
    dialog.showModal();
    $('.qr-close').focus({preventScroll:true});
    dialog.scrollTop=0;
  }
  choices.forEach(button=>button.addEventListener('click',()=>{
    if(active!==button.dataset.storycase)select(button.dataset.storycase,true);
  }));
  $('.qr-toggle').addEventListener('click',()=>{
    fixed=!fixed;
    present(true);
  });
  $('.qr-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const r=dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
  });
  dialog.addEventListener('close',()=>{
    move?.cancel();
    $('.qr-announce').textContent='';
    if(caller?.isConnected)caller.focus({preventScroll:true});
    caller=null;
  });
  reduce.addEventListener('change',()=>{if(reduce.matches)move?.cancel()});
  invitation.addEventListener('click',()=>openCase('fieldnote',invitation));
  for (const [key,info] of Object.entries(cases)){
    const root=getCard(key).querySelector('.sources .proof');
    if(!root)continue;
    const launch=document.createElement('button');
    launch.className='qr-shortcut';launch.type='button';launch.dataset.replay=key;
    launch.setAttribute('aria-haspopup','dialog');
    launch.setAttribute('aria-label','Quick replay for '+info.name);
    launch.append(invitation.querySelector('svg').cloneNode(true),'Quick replay');
    launch.addEventListener('click',()=>openCase(key,launch));
    root.prepend(launch);
  }
  invitation.hidden=false;
})();
