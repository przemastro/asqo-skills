async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function number(x){
 if(!Number.isFinite(x)||x<0) throw Error('Expected nonnegative finite value');
 return x;
}

function evaluate(d){
 function sorted(xs){
  if(!Array.isArray(xs)||!xs.length)throw Error('Empty sample');
  return xs.map(number).sort((a,b)=>a-b);
 }
 const before=sorted(d.baseline),after=sorted(d.current),limit=number(d.tolerancePercent);
 const metrics=[50,95,99].map(percentile=>{
  const rank=xs=>xs[Math.ceil(percentile*xs.length/100)-1];
  const a=rank(before),b=rank(after),deltaPercent=a?(b-a)*100/a:null;
  return {percentile,baseline:a,current:b,deltaPercent,regression:deltaPercent===null?null:deltaPercent>limit};
 });
 return {metrics,smallSample:Math.min(before.length,after.length)<100};
}
