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
 const counts={low:0,moderate:0,medium:0,high:0,critical:0,unknown:0},withFix=[];
 for(const x of rows(d.findings)){
  if(!x.id)throw Error('Missing finding');
  const level=String(x.severity).toLowerCase();
  counts[Object.hasOwn(counts,level)?level:'unknown']++;
  if(x.fixedVersion)withFix.push(x.id);
 }
 return {counts,withFix};
}
