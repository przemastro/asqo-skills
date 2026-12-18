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
 const suspect=[],files=new Set();
 for(const {text,path,line} of lines(d)){
  if(/^\s*(\/\/|#)/.test(text))continue;
  if(/\b(expect|assert\w*|should)\s*\(/.test(text))files.add(path);
  if(/expect\(\s*(true|false)\s*\)|expect\((\w+)\)\.to(?:Be|Equal)\(\2\)|assertTrue\(\s*true\s*\)/.test(text))suspect.push({path,line});
 }
 return {suspect,withoutRecognizedAssertion:d.files.filter(f=>!files.has(f.path)).map(f=>f.path)};
}
