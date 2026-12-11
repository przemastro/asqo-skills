async function run({files,scope}){
 const rows=[];
 for(const {file,text} of files){
  let featureTags=[],tags=[],current=null,hasFeature=false;
  for(const raw of text.split(/\r?\n/)){
   const line=raw.trim();
   if(!line||line.startsWith('#'))continue;
   if(line.startsWith('@')){tags.push(...line.split(/\s+/));continue}
   if(/^Feature:/.test(line)){featureTags=tags;tags=[];hasFeature=true;current=null;continue}
   if(/^Scenario:\s*\S/.test(line)){
    current={file,name:line.slice(9).trim(),lines:[line],tags:[...featureTags,...tags]};rows.push(current);tags=[];continue
   }
   if(current&&/^(Given|When|Then|And|But)\s+\S/.test(line)){current.lines.push('  '+line);continue}
   throw Error(file+' · Unsupported Gherkin line: '+line.slice(0,100));
  }
  if(!hasFeature)throw Error(file+' · Missing Feature header');
 }
 let selected=rows;
 if(scope==='sanity')selected=rows.filter(r=>r.tags.some(t=>['@sanity','@smoke'].includes(t.toLowerCase())));
 if(!selected.length)throw Error(scope==='sanity'?'No @sanity or @smoke scenarios. Tag a scenario or choose Selected files.':'No scenarios found.');
 if(selected.length>30)throw Error('Choose at most 30 scenarios.');
 return selected.map(({file,name,lines,tags})=>{
  if(!['Given','When','Then'].every(k=>lines.some(l=>l.trim().startsWith(k+' '))))throw Error(file+' · Incomplete scenario: '+name);
  return {file,name,tags,scenario:lines.join('\n')};
 });
}
