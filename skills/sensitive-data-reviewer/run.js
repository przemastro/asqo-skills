async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function sensitive(s){
 const kinds=[];
 if(/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(s))kinds.push('email');
 if(/\b(?:password|passwd|api[_-]?key|token|authorization|hasło)\b["']?\s*[:=]\s*\S/i.test(s))kinds.push('credential field');
 if(/\b(?:\d[ -]?){13,19}\b/.test(s))kinds.push('long number');
 return kinds;
}

function evaluate(d){
 if(!Array.isArray(d.artifacts)||!d.artifacts.length||d.artifacts.some(s=>typeof s!=='string'))throw Error('Expected text artifacts');
 return {findings:d.artifacts.map((s,i)=>({index:i,kinds:sensitive(s)})).filter(x=>x.kinds.length),manualReview:true};
}
