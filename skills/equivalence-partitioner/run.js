async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function range(d){
 const {min,max}=d;
 if(![min,max,min-1,max+1].every(Number.isSafeInteger)||min>max)throw Error('Use an inclusive safe integer range');
 return [min,max];
}

function evaluate(d){
 const [a,b]=range(d);
 return {partitions:[{max:a-1,valid:false,example:a-1},{min:a,max:b,valid:true,example:a},{min:b+1,valid:false,example:b+1}]};
}
