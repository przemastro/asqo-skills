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
 const relevant=strings(d.relevant),retrieved=strings(d.retrieved);
 const hits=retrieved.filter(id=>relevant.includes(id));
 return {precision:hits.length/retrieved.length,recall:hits.length/relevant.length,reciprocalRank:hits.length?1/(retrieved.indexOf(hits[0])+1):0,missing:relevant.filter(id=>!hits.includes(id))};
}
