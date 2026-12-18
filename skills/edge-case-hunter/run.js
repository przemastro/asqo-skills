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

function range(d){
 const {min,max}=d;
 if(![min,max,min-1,max+1].every(Number.isSafeInteger)||min>max)throw Error('Use an inclusive safe integer range');
 return [min,max];
}

function evaluate(d){
 return {fields:rows(d.fields).map(f=>{
  const [a,b]=range(f);
  return {name:f.name,singleton:a===b,crossesZero:a<=0&&b>=0,probes:[...new Set([a-1,a,b,b+1,-1,0,1])].map(Number)};
 })};
}
