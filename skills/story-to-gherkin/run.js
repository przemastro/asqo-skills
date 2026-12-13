async function run(stories){
 if(!Array.isArray(stories)||!stories.length||stories.length>30)throw Error('Choose 1–30 stories.');
 return stories.map(({text,name})=>{
  if(typeof name!=='string'||!name.trim()||/[\r\n]/.test(name)||typeof text!=='string')throw Error('Missing scenario title or story.');
  const lines=text.split(/\r?\n/).map(s=>s.trim().replace(/^[-*]\s+/,''));
  if(lines.filter(s=>/^Scenario:/.test(s)).length>1||lines.some(s=>/^(Scenario Outline:|Examples:|Background:|\||""")/.test(s)))throw Error('Use one plain scenario per story.');
  const steps=lines.filter(s=>/^(Given|When|Then|And|But)\s+\S/.test(s));
  let phase=0;
  for(const s of steps){
   const next=['','Given','When','Then'].indexOf(s.split(/\s/)[0]);
   if(next<0?!phase:next!==phase+1)throw Error(name+' needs ordered Given / When / Then steps.');
   if(next>0)phase=next;
  }
  if(phase!==3)throw Error(name+' needs explicit Given / When / Then criteria.');
  return 'Scenario: '+name.trim()+'\n  '+steps.join('\n  ');
 });
}
