async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!Array.isArray(d.matches))throw Error('Missing historical defects');
 return {tests:[...new Set(d.matches.map(x=>x.test).filter(Boolean))],missing:d.matches.filter(x=>!x.test).map(x=>x.id)};
}
