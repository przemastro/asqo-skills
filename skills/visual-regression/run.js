async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 const n=d.width*d.height,tolerance=d.tolerance??0;
 if(![d.width,d.height].every(v=>Number.isSafeInteger(v)&&v>0)||!Number.isInteger(tolerance)||tolerance<0||tolerance>255)throw Error('Invalid dimensions or threshold');
 for(const a of [d.before,d.after])if(!Array.isArray(a)||a.length!==3*n||a.some(v=>!Number.isInteger(v)||v<0||v>255))throw Error('Expected RGB crops');
 let changed=0,bounds=null;
 for(let i=0;i<n;i++)if([0,1,2].some(j=>Math.abs(d.before[3*i+j]-d.after[3*i+j])>tolerance)){
  const x=i%d.width,y=Math.floor(i/d.width);
  bounds??={left:x,right:x,top:y,bottom:y};
  bounds.left=Math.min(bounds.left,x);bounds.right=Math.max(bounds.right,x);bounds.bottom=y;changed++;
 }
 return {changed,ratio:changed/n,bounds};
}
