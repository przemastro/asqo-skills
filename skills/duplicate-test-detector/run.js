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
 strings(rows(d.tests).map(t=>t.id));
 const clean=v=>{
  if(typeof v!=='string'||!v.trim())throw Error('Expected step or oracle');
  return v.trim().normalize('NFC');
 };
 return {duplicates:groups(d.tests,t=>{
  if(!Array.isArray(t.steps)||!t.steps.length)throw Error('Missing steps');
  return JSON.stringify([t.steps.map(clean),clean(t.expected),t.data]);
 }).filter(([,xs])=>xs.length>1).map(([,xs])=>xs.map(t=>t.id))};
}
