async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function strings(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>typeof x!=='string'||!x.trim())||new Set(xs).size!==xs.length) throw Error('Expected distinct nonempty strings');
 return xs;
}

function combinations(d){
 const names=Object.keys(d.factors??{});
 if(names.length<2||names.length>10||names.some(k=>!k.trim()))throw Error('Use 2 to 10 factors');
 let cases=[{}];
 for(const k of names){
  const values=strings(d.factors[k]);
  if(cases.length*values.length>1024)throw Error('Maximum 1024 combinations');
  cases=cases.flatMap(c=>values.map(v=>({...c,[k]:v})));
 }
 return {names,cases};
}

function evaluate(d){
 const {names,cases}=combinations(d);
 const pairs=cases.map(c=>names.flatMap((x,i)=>names.slice(i+1).map(y=>JSON.stringify([x,c[x],y,c[y]]))));
 const open=new Set(pairs.flat()),total=open.size,selected=[];
 while(open.size){
  let best=-1,score=0;
  pairs.forEach((ps,i)=>{
   let n=0;
   for(const p of ps)if(open.has(p))n++;
   if(n>score){best=i;score=n}
  });
  selected.push(cases[best]);
  for(const p of pairs[best])open.delete(p);
 }
 return {pairs:total,cases:selected};
}
