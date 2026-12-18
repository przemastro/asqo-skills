async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 if(!d.build)throw Error('Unknown build');
 const reasons=['blockers','failed','missing','unresolved'].filter(k=>{
  if(!Array.isArray(d[k]))throw Error('Incomplete release evidence');
  return d[k].length;
 });
 return {...d,reasons,recommendation:reasons.length?'hold':'request review',requiresHuman:true};
}
