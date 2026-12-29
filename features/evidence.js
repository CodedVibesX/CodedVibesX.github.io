(() => {
  const {skills, samples} = window.skillsEvidence;
  if (samples.some(s=>s.id==='clay-catalyst')) return;
  const project = 'https://codedvibes.si/clay-catalyst/';
  const point=(skill,evidence,url,count)=>({skill,evidence,url,count});
  for(const [id,label,plain] of [
    ['fde-payments','Payment recovery','Check if the first transfer went through before trying again.'],
    ['design-story','Product storytelling','Explain a product through a user and a decision.'],
    ['design-motion','Motion design','Use movement and type to make a change easy to follow.'],
    ['design-data','Data visualization','Give an abstract number a visible scale or comparison.']
  ])skills.push({id,label,plain});
  samples.unshift(
    {id:'clay-catalyst',name:'Clay Catalyst',public:true,one_line:'A prospect shortlist and an expert marketplace with simulated payments.',data_kind:'public job ads and simulated payments',demo:project,skills:[
      point('gtm-lead-qualification','A first pass excluded 34 companies that mentioned Clay. Only 13 described using it. The revised review separates evidence from assumptions.','https://github.com/CodedVibesX/clay-catalyst/blob/main/data/signals_run.json','Check the scan'),
      point('gtm-sales-workflows','The shortlist shows a reason to reach out, a reason to wait and the source behind each recommendation.',project,'Explore the shortlist'),
      point('fde-payments','A $450 test transfer loses its confirmation. Restart the shop and compare the result with the duplicate check turned off.',project+'?page=pay','Break a simulated payout'),
      point('auto-recovery','The marketplace resumes an interrupted run for 200 fictional experts. It distinguishes paid orders from ones that need review.',project+'?page=crash','Explore the crash lab'),
      point('design-story','The shop helps everyone else find customers. Its own empty line sets up the question that opens the software.','#watch-clay-10','Watch at 0:10'),
      point('design-motion','An animated storefront becomes the product interface. The same shopkeeper appears on both sides of the transition.','#watch-clay-11','Watch at 0:11'),
      point('design-data','Each square represents an expert. Changes in color show which payments completed and which still need attention.','#watch-clay-39','Watch at 0:39')
    ]},
    {id:'varick-film',name:'Varick',public:true,one_line:'A concept film about where invoice approvals stall.',data_kind:'concept film based on Varick’s examples',demo:'#watch-varick-0',skills:[
      point('design-story','One invoice follows the buyer into a meeting and the approver onto a train. The film returns to the same trip after the workflow changes.','#watch-varick-6','Watch at 0:06'),
      point('design-motion','The letters in “waiting” shift into the Varick name around the same blue dot.','#watch-varick-11','Watch at 0:11'),
      point('design-data','A timeline puts 25 minutes of processing against 11 days of elapsed time. Halving the work barely changes the total.','#watch-varick-4','Watch at 0:04')
    ]}
  );
})();
