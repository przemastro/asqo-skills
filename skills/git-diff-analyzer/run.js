async function run(data) {
  if (data == null || typeof data !== "object" || JSON.stringify(data).length > 96000) throw Error("Expected bounded JSON input");
  const result = evaluate(data);
  if (JSON.stringify(result).length > 96000) throw Error("Split the input into smaller batches");
  return result;
}

function evaluate(d){
 const files=[];
 let current,inHunk=false;
 for(const line of d.patch.split(/\r?\n/)){
  if(line.startsWith('diff --git ')){
   const match=line.match(/^diff --git a\/(.+) b\/(.+)$/);
   if(!match)throw Error('Unsupported path encoding');
   current={before:match[1],path:match[2],added:0,removed:0,binary:false};files.push(current);inHunk=false;
  }else if(current){
   if(line.startsWith('@@ '))inHunk=true;
   else if(inHunk&&line.startsWith('+'))current.added++;
   else if(inHunk&&line.startsWith('-'))current.removed++;
   else if(/^Binary files |^GIT binary patch/.test(line))current.binary=true;
  }
 }
 if(!files.length)throw Error('Expected Git patch');
 return {files};
}
