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
 const requestsPerSecond=number(d.sessionsPerHour)*number(d.requestsPerSession)/3600;
 return {requestsPerSecond,meanConcurrent:requestsPerSecond*number(d.meanResponseMs)/1000};
}
