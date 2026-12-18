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

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function groups(xs,key){
 const g=new Map();
 for(const x of rows(xs)){
  const k=key(x);
  if(!g.has(k))g.set(k,[]);
  g.get(k).push(x);
 }
 return [...g];
}

function evaluate(d){
 const ids=strings(rows(d.nodes).map(n=>n.id));
 const transitions=groups(d.edges,e=>{
  if(!ids.includes(e.from)||!ids.includes(e.to)||!e.action)throw Error('Invalid edge');
  return JSON.stringify([e.from,e.action,e.control??'',e.label??'']);
 }).map(([key,xs])=>{
  const [from,action,control,label]=JSON.parse(key),destinations=[...new Set(xs.map(e=>e.to))];
  return {from,action,control,label,destinations,ambiguous:destinations.length>1,observations:xs.length};
 });
 return {transitions,unexplored:ids.filter(id=>!transitions.some(t=>t.from===id))};
}
