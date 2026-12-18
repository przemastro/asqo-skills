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

function evaluate(d){
 const ranked=rows(d.risks).map(({id,likelihood,impact})=>{
  if(![impact,likelihood].every(v=>Number.isInteger(v)&&v>=1&&v<=5))throw Error('Expected ratings 1 to 5');
  return {id,likelihood,impact,score:impact*likelihood};
 }).sort((a,b)=>b.score-a.score||b.impact-a.impact);
 strings(ranked.map(r=>r.id));
 return {ranked};
}
