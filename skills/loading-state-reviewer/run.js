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

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 const active=new Map(),slow=[],limit=number(d.limitMs);
 let prev=-1;
 for(const e of rows(d.events)){
  if(!e.id||number(e.ms)<prev)throw Error('Invalid chronology');
  prev=e.ms;
  if(e.type==='start'&&!active.has(e.id))active.set(e.id,e.ms);
  else if(['end','fail'].includes(e.type)&&active.has(e.id)){
   if(e.ms-active.get(e.id)>limit)slow.push(e.id);active.delete(e.id);
  }else throw Error('Unmatched event');
 }
 return {slow,pending:[...active.keys()]};
}
