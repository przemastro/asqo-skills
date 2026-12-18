async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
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
 return {tests:transitions.filter(t=>routes.has(t.from)).map(t=>({...t,setup:routes.get(t.from)})),unreachable:transitions.filter(t=>!routes.has(t.from))};
}
