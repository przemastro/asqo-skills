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

function groups(xs,key){
 const g=new Map();
 for(const x of rows(xs)){
  const k=key(x);
  if(!g.has(k))g.set(k,[]);
  g.get(k).push(x);
 }
 return [...g];
}

function tokens(c){
 if(![c.input,c.output].every(n=>Number.isSafeInteger(n)&&n>=0)||typeof c.model!=='string'||!c.model.trim())throw Error('Invalid token record');
 return c.input+c.output;
}

function evaluate(d){
 const models=groups(d.calls,c=>c.model).map(([model,calls])=>{
  if(calls.some(c=>typeof c.accepted!=='boolean'))throw Error('Missing acceptance outcome');
  const total=calls.reduce((n,c)=>n+tokens(c),0),accepted=calls.filter(c=>c.accepted).length;
  return {model,total,accepted,perAccepted:accepted?total/accepted:null};
 });
 return {models};
}
