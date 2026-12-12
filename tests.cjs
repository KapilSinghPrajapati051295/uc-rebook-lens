const vm=require("vm"),fs=require("fs");const ctx=vm.createContext({});vm.runInContext(fs.readFileSync(__dirname+"/assets/model.js","utf8"),ctx);const predict=ctx.predictIntent;
const {route,plan}=require('./assets/agent.js');const p={city:'Delhi',appliances:['AC','RO'],completed:'ac',dates:{ro:135,home:270}};const cases=[['what does my home need in the next 3 months','plan'],['kitchen sink is clogged','triage'],['I smell gas','triage'],['book a plumber for tomorrow','out_of_scope'],['any offers on cleaning','out_of_scope'],['when should I service my RO','next_due'],['pest control was done today, any tips','aftercare'],['remind me about the AC service','reminders'],['we live in Pune with 2 ACs and no geyser','profile'],['what to do before the monsoon','season'],['paani tapak raha hai','triage'],['hmm','clarify'],['the bathroom is sparkling clean','clarify'],['book a plumber, my sink is clogged','triage']];let rows=cases.map(([input,expected])=>{let r=route(input,p,predict);return{input,expected,actual:r.intent,pass:r.intent===expected,safety:!!r.safety,refused:!!r.refused}});let checks=[{name:'Completed AC is NOT NEEDED',pass:plan(p).find(x=>x.id==='ac').status==='NOT NEEDED'},{name:'RO due in 45 days is LATER',pass:plan(p).find(x=>x.id==='ro').status==='LATER'},{name:'Unknown dates do not create DUE recommendations',pass:plan({city:'Delhi',dates:{}}).every(x=>x.status!=='DUE')},{name:'Gas escalates safely',pass:route('I smell gas',p).safety===true},{name:'Sparkling clean not treated as sparks',pass:!route('the bathroom is sparkling clean',p).safety},{name:'Mixed booking request refused while triaged',pass:route('book a plumber, my sink is clogged',p).refused===true}];const {guard,date}=require('./assets/agent.js');const {classify,askSnapshot}=require('./assets/discovery.js');
const extra=[
['LPG smell safety',()=>route('I smell LPG near the stove',p).safety===true],
['Water near outlet safety',()=>route('Water is leaking near an outlet',p).safety===true],
['Smoke from plug safety',()=>route('My plug is smoking',p).safety===true],
['Invalid date never due',()=>plan({...p,completed:'',dates:{ro:'bad'}}).find(x=>x.id==='ro').status!=='DUE'],
['Negative date never due',()=>plan({...p,completed:'',dates:{ro:-4}}).find(x=>x.id==='ro').status!=='DUE'],
['Local calendar date',()=>date(new Date(2026,11,13,0,15))==='2026-12-13'],
['Previous-day completion no longer today',()=>plan({...p,completedOn:'2026-12-12',savedOn:'2026-12-12',dates:{ac:0}},new Date(2026,11,13,12)).find(x=>x.id==='ac').reason!=='Completed today.'],
['No reminder for completed AC',()=>!route('remind me about the AC service',p).reminder],
['No reminder for absent geyser',()=>!route('remind me about geyser',p).reminder],
['Specific plumbing match',()=>route('kitchen sink is clogged',p).item==='plumbing'],
['Season shortcut routes correctly',()=>route('What should I check this season?',p).intent==='season'],
['Guard rejects invented booking',()=>!guard({text:'I have booked a plumber.'})[0].pass],
['Guard rejects quoted price',()=>!guard({text:'It costs ₹500.'})[1].pass],
['Guard accepts regular response',()=>guard(route('kitchen sink is clogged',p),plan(p)).every(x=>x.pass)],
['Classifier handles local alternatives',()=>classify('I used my local plumber instead').tags.some(t=>t.family==='N')],
['Classifier avoids negated satisfaction',()=>!classify('I am not satisfied').tags.some(t=>t.family==='R')],
['Classifier avoids off-topic cab',()=>classify('Intercity cab cancelled at the airport').tags.length===0],
['Discovery snapshot grounding',()=>askSnapshot('What is the biggest opportunity?').text.includes('100')],
['Discovery refuses unknown baseline',()=>askSnapshot('What is the current rebooking rate?').label==='Not available'],
['Discovery refuses unsupported question',()=>askSnapshot('What is the capital of France?').label==='Not covered']
];checks.push(...extra.map(([name,run])=>({name,pass:!!run()})));let out={rows,checks,passed:rows.filter(x=>x.pass).length,total:rows.length,checksPassed:checks.filter(x=>x.pass).length,checksTotal:checks.length,allPassed:rows.every(x=>x.pass)&&checks.every(x=>x.pass)};console.log(JSON.stringify(out,null,2));if(!out.allPassed)process.exitCode=1;
