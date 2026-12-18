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

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function evaluate(d){
 const models=groups(d.runs,x=>x.model);
 strings(models.map(([name])=>name));
 if(models.length<2)throw Error('Need two models');
 for(const [,xs] of models){
  strings(xs.map(x=>x.id));
  if(xs.some(x=>number(x.score)>1))throw Error('Invalid score');
 }
 const paired=models[0][1].map(x=>x.id).filter(id=>models.every(([,xs])=>xs.some(x=>x.id===id)));
 if(!paired.length)throw Error('No shared cases');
 return {paired,ranked:models.map(([model,xs])=>({model,mean:xs.filter(x=>paired.includes(x.id)).reduce((n,x)=>n+x.score,0)/paired.length})).sort((a,b)=>b.mean-a.mean)};
}
