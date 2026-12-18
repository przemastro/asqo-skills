async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!d.runId||!Object.hasOwn(d,'first'))throw Error('Missing mission analysis');
 const s=d.first;
 if(!s)return {runId:d.runId,status:'no interruption'};
 const supported=Array.isArray(s.evidence)&&s.evidence.length&&s.expected!=null&&s.actual!=null&&s.expected!==s.actual;
 return {runId:d.runId,status:supported?'review':'collect evidence',step:s.id,expected:s.expected,actual:s.actual,evidence:s.evidence??[]};
}
