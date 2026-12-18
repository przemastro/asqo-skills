async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!Array.isArray(d.candidates))throw Error('Expected candidates');
 const drafts=d.candidates.map(c=>{
  if(!c.id||!Object.hasOwn(c,'expected')||!Object.hasOwn(c,'actual')||c.actual===c.expected)throw Error('No mismatch');
  const missing=['steps','evidence'].filter(k=>!Array.isArray(c[k])||!c[k].length);
  if(!c.build)missing.push('build');
  return {id:c.id,title:'['+(c.area||c.id)+'] Expected '+c.expected+', observed '+c.actual,
   build:c.build,steps:(c.steps??[]).map((text,i)=>(i+1)+'. '+text),expected:c.expected,actual:c.actual,
   evidence:c.evidence??[],missing,status:missing.length?'needs evidence':'review'};
 });
 return {drafts};
}
