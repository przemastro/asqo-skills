async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function logLines(d){
 if(typeof d.text!=='string'||!d.text.trim())throw Error('Expected log text');
 return d.text.split(/\r?\n/);
}

function evaluate(d){
 const signals=[];
 logLines(d).forEach((line,i)=>{
  for(const [category,pattern] of [['assertion',/AssertionError|expected .+ received/i],['locator',/NoSuchElement|strict mode violation/i],['network',/ECONNREFUSED|ENOTFOUND/],['timeout',/timeout|timed out/i]])
   if(pattern.test(line))signals.push({line:i+1,category});
 });
 return {signals,classification:signals.length===1?signals[0].category:'review'};
}
