async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function rows(xs){
 if(!Array.isArray(xs)||!xs.length||xs.length>500||xs.some(x=>!x||typeof x!=='object'||Array.isArray(x))) throw Error('Expected 1 to 500 records');
 return xs;
}

function lines(d){
 return rows(d.files).flatMap(f=>{
  if(typeof f.text!=='string'||!f.path)throw Error('Expected path and source');
  return f.text.split(/\r?\n/).map((text,i)=>({text,path:f.path,line:i+1}));
 });
}

function evaluate(d){
 const hints=[];
 for(const {text,path,line} of lines(d)){
  if(/^\s*(\/\/|#)/.test(text))continue;
  if(/waitForTimeout\(|Thread\.sleep\(|cy\.wait\(\d/.test(text))hints.push({path,line,reason:'fixed wait'});
  if(/\b(?:it|test|describe)\.(only|skip|fixme)\b/.test(text))hints.push({path,line,reason:'restricted execution'});
 }
 return {hints};
}
