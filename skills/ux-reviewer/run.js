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

function norm(s){
 if(typeof s!=='string'||!s.trim())throw Error('Missing text');
 return s.normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ');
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

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 return {tasks:groups(d.trials,t=>norm(t.task)).map(([task,xs])=>{
  if(xs.some(x=>typeof x.success!=='boolean'||typeof x.assisted!=='boolean'))throw Error('Missing outcome');
  const ok=xs.filter(x=>x.success);
  return {task,attempts:xs.length,success:ok.length,independent:ok.filter(x=>!x.assisted).length,meanMs:ok.length?ok.reduce((n,x)=>n+number(x.ms),0)/ok.length:null};
 })};
}
