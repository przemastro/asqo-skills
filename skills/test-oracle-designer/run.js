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
 if(!Array.isArray(d.cases))throw Error('Expected test cases');
 return {oracles:d.cases.flatMap(c=>rows(c.expected).map(e=>{
  if(!c.id||!e.text||!Number.isInteger(e.line))throw Error('Missing evidence');
  const match=e.text.match(/(>=|<=|=|<|>)\s*(-?\d+(?:\.\d+)?)\s*$/);
  return {id:c.id,line:e.line,statement:e.text,operator:match?.[1]??null,value:match?Number(match[2]):null,needsReview:true};
 })),pending:d.pending??[]};
}
