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

function evaluate(d){
 if(!Array.isArray(d.documented))throw Error('List documented pairs');
 const questions=strings(d.actions).flatMap(a=>['offline','cancel','retry'].filter(k=>!d.documented.includes(a+':'+k)).map(k=>({action:a,question:'What is expected for '+a+' during '+k+'?'})));
 return {questions};
}
