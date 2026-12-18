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
 const exceptions=[],frames=[];
 for(const line of logLines(d)){
  const cause=line.match(/^\s*(?:Caused by: )?([\w.$]+(?:Exception|Error))\b/);
  const frame=line.match(/^\s*at\s+[\w.$/<>]+\(([\w.-]+):(\d+)\)/);
  if(cause)exceptions.push(cause[1]);
  if(frame)frames.push({file:frame[1],line:Number(frame[2])});
 }
 return {exceptions,frames};
}
