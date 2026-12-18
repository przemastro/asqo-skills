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
 function quote(name){
  if(typeof name!=='string'||!/^[a-zA-Z_][a-zA-Z0-9_]{0,62}$/.test(name))throw Error('Invalid identifier');
  return '"'+name+'"';
 }
 const table=quote(d.table);
 const queries=strings(d.columns).map(quote).flatMap(c=>[
  'SELECT COUNT(*) AS missing FROM '+table+' WHERE '+c+' IS NULL',
  'SELECT COUNT(*) AS duplicate_groups FROM (SELECT '+c+' FROM '+table+' WHERE '+c+' IS NOT NULL GROUP BY '+c+' HAVING COUNT(*) > 1) AS groups_found'
 ]);
 return {queries};
}
