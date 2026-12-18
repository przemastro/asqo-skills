async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function logLines(d){
 if(typeof d.text!=='string'||!d.text.trim())throw Error('Expected log text');
 return d.text.split(/\r?\n/);
}

function evaluate(d){
 const counts={},errors=[];
 logLines(d).forEach((line,i)=>{
  const level=line.match(/\b(FATAL|ERROR|WARN(?:ING)?|INFO|DEBUG|TRACE)\b/i)?.[0].toUpperCase()??'OTHER';
  counts[level]=(counts[level]??0)+1;
  if(['ERROR','FATAL'].includes(level))errors.push(i+1);
 });
 return {counts,errors};
}
