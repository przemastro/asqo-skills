async function run({files,map}){
 const screens=(map?.screens||[]).map((s,i)=>({
  name:String(s.window||s.name||'Screen '+(i+1)),
  labels:(s.nodes||[]).map(n=>n.text||n.description).filter(Boolean).map(String)
 }));
 if(!files.length&&!screens.length)throw Error('Provide stories or a map with at least one screen.');
 const plan=['# Test plan','Status: Draft','', '## Scope',files.length+' stories · '+screens.length+' mapped screens',''];
 const gaps=[];
 files.forEach(({file,text},i)=>{
  const lines=text.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  const title=(lines[0]||file).replace(/^#+\s*/,'');
  const conditions=lines.filter(x=>/^(Given|When|Then|And|But)\s/.test(x));
  const terms=title.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(s=>s.length>3);
  const matches=screens.filter(s=>s.labels.some(label=>terms.some(t=>label.toLowerCase().includes(t))));
  plan.push('## TP-'+String(i+1).padStart(2,'0')+' · '+title,'Source: '+file,'Proposed priority: '+(conditions.some(x=>/^Then /.test(x))?'P1 · Verify acceptance criteria':'Review · Clarify expected outcome'),...conditions.map(c=>'- '+c));
  if(!conditions.length){plan.push('Requirement excerpt: '+lines.slice(1).join(' ').slice(0,600));gaps.push(file+' · Define preconditions, actions and expected results.')}
  if(matches.length)plan.push('Possible screen matches for review: '+matches.map(x=>x.name).join(', '));
  plan.push('');
 });
 if(screens.length){
  plan.push('## Screen coverage');
  screens.forEach((s,i)=>plan.push('- '+(i+1)+'. '+s.name+' · Verify navigation and visible controls: '+(s.labels.slice(0,8).join(', ')||'inspect on device')));
 }else gaps.push('No application map supplied. Screen coverage needs confirmation.');
 plan.push('','## Proposed exploratory checks','- Change one input and verify the result is updated.','- Check invalid input and recovery.','- Verify navigation and accessible labels on the target device.','','## Open questions',...(gaps.length?gaps.map(x=>'- '+x):['- Confirm priorities and screen matches before execution.']));
 return plan.join('\n');
}
