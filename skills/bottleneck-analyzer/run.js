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
 let total=0;
 const groups=new Map();
 for(const s of rows(d.stages)){
  if(!s.id)throw Error('Missing stage');
  const g=groups.get(s.id)??{id:s.id,ms:0,count:0};
  g.ms+=number(s.ms);total+=s.ms;g.count++;
  groups.set(s.id,g);
 }
 return {total,ranked:[...groups.values()].sort((a,b)=>b.ms-a.ms).map(x=>({...x,average:x.ms/x.count,share:total?x.ms/total:null}))};
}
