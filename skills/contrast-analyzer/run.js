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
 function luminance(hex){
  if(typeof hex!=='string'||!/^#[0-9a-f]{6}$/i.test(hex))throw Error('Expected opaque hex');
  return hex.slice(1).match(/../g).reduce((sum,h,i)=>{
   const c=parseInt(h,16)/255;
   return sum+[0.2126,0.7152,0.0722][i]*(c<=0.04045?c/12.92:((c+0.055)/1.055)**2.4);
  },0);
 }
 return {ratios:rows(d.pairs).map(p=>{
  const a=luminance(p.foreground),b=luminance(p.background),threshold=number(p.threshold??4.5);
  if(threshold<1||threshold>21)throw Error('Bad contrast target');
  const ratio=(Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
  return {ratio,threshold,meets:ratio>=threshold};
 })};
}
