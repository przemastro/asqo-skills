async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 for(const k of ['missing','blocked','available'])if(!Array.isArray(d[k]))throw Error('Missing inventory');
 const proposals=d.missing.map(id=>{
  if(!/^[a-z][a-z0-9-]*$/.test(id)||d.blocked.includes(id)||d.available.includes(id))throw Error('Invalid or already known capability');
  return {id,status:'PROPOSED',permissions:[],questions:['Input contract for '+id+'?','Expected evidence?','Failure and rejection examples?']};
 });
 return {proposals,blocked:d.blocked};
}
