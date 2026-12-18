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

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function paired(d){
 const xs=rows(d.cases);
 strings(xs.map(x=>x.id));
 return xs.map(({id,before,after})=>{
  if(number(before)>1||number(after)>1)throw Error('Grade outside range');
  return {id,delta:after-before};
 });
}

function evaluate(d){
 const tolerance=number(d.tolerance??0),xs=paired(d);
 return {regressions:xs.filter(x=>x.delta< -tolerance),improvements:xs.filter(x=>x.delta>tolerance),within:xs.filter(x=>Math.abs(x.delta)<=tolerance).length};
}
