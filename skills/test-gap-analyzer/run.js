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
 const items=rows(d.matrix);
 if(d.total!==items.length||d.covered!==items.filter(x=>x.tests.length).length)throw Error('Inconsistent coverage');
 return {...d,gaps:items.filter(x=>!x.tests.length).map(x=>({id:x.id,reason:x.disabled?.length?'disabled-only':'missing'}))};
}
