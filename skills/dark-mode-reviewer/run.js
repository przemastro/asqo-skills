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
 const items=rows(d.items),threshold=number(d.threshold);
 for(const x of items)if(!x.id||[threshold,x.light,x.dark].some(v=>number(v)<1||v>21))throw Error('Invalid ratio');
 return {regressions:items.filter(x=>x.light>=threshold&&x.dark<threshold).map(x=>x.id),belowBoth:items.filter(x=>x.light<threshold&&x.dark<threshold).map(x=>x.id)};
}
