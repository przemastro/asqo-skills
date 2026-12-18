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

function groups(xs,key){
 const g=new Map();
 for(const x of rows(xs)){
  const k=key(x);
  if(!g.has(k))g.set(k,[]);
  g.get(k).push(x);
 }
 return [...g];
}

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 return {scores:groups(d.runs,r=>{
  if(!r.id||!r.version||typeof r.passed!=='boolean')throw Error('Expected versioned verdict');
  return JSON.stringify([r.id,r.version]);
 }).map(([key,xs])=>{
  const [id,version]=JSON.parse(key),n=xs.length,p=xs.filter(x=>x.passed).length/n,z=1.96;
  const lower=(p+z*z/(2*n)-z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n)))/(1+z*z/n);
  return {id,version,trials:n,passRate:p,lower95:Math.max(0,lower),tokens:xs.reduce((a,x)=>a+number(x.tokens),0)};
 })};
}
