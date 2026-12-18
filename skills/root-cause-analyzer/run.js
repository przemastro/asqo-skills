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

function evaluate(d){
 const ranked=rows(d.hypotheses).map(h=>{
  if(!h.id||!Array.isArray(h.support)||!Array.isArray(h.against))throw Error('Evidence required');
  const support=[...new Set(h.support)],against=[...new Set(h.against)];
  return {id:h.id,support,against,score:support.length-against.length,disputed:support.some(x=>against.includes(x))};
 }).sort((a,b)=>b.score-a.score);
 return {ranked};
}
