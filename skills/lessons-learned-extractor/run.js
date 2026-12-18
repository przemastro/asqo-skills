async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!d.runId||!d.status)throw Error('Expected reflection');
 if(d.status!=='review')return {drafts:[]};
 if(!d.step||!d.evidence?.length||d.expected==null||d.actual==null||d.expected===d.actual)throw Error('Missing evidence');
 return {drafts:[{status:'PROPOSED',runId:d.runId,step:d.step,evidence:d.evidence,regression:{expected:d.expected,observed:d.actual},privacyReviewRequired:true}]};
}
