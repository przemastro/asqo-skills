async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
 return xs;
}

function paths(d){
 const transitions=rows(d.transitions);
 const seen=new Set(),routes=new Map([[d.initial,[]]]);
 if(typeof d.initial!=='string'||!d.initial.trim())throw Error('Missing start');
 for(const {from,action,to} of transitions){
  if([from,action,to].some(v=>typeof v!=='string'||!v.trim()))throw Error('Invalid transition');
  const key=JSON.stringify([from,action]);
  if(seen.has(key))throw Error('Ambiguous transition');
  seen.add(key);
 }
 for(const [state,prefix] of routes)for(const e of transitions)if(e.from===state&&!routes.has(e.to))routes.set(e.to,[...prefix,e.action]);
 return {transitions,routes};
}

function evaluate(d){
 const {transitions,routes}=paths(d);
 const goals=d.goals?strings(d.goals):[...routes.keys()].filter(k=>!transitions.some(e=>e.from===k));
 return {journeys:goals.filter(k=>routes.has(k)).map(goal=>({goal,actions:routes.get(goal)})),unreachable:goals.filter(k=>!routes.has(k)),needsGoals:!goals.length};
}
