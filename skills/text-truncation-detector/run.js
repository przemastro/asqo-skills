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
 const candidates=[];
 for(const x of rows(d.elements)){
  if(!x.id||x.scrollWidth==null&&x.scrollHeight==null)throw Error('Missing dimensions');
  const axes=['Width','Height'].filter(k=>x['scroll'+k]!=null&&number(x['scroll'+k])>number(x['client'+k]));
  if(axes.length)candidates.push({id:x.id,axes});
 }
 return {candidates};
}
