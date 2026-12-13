async function run({files=[],map,knowledge=[]}){
 const screens=(map?.screens||[]).map((s,i)=>({
  name:String(s.window||s.name||'Screen '+(i+1)),
  labels:[...new Set([...(s.labels||[]),...(s.nodes||[]).map(n=>n.text||n.description)].filter(Boolean).map(String))]
 }));
 if(!files.length&&!screens.length)throw Error('Provide stories or a map with at least one screen.');
 const plan=['# Test plan · Draft',files.length+' stories · '+screens.length+' observations'];
 const gaps=[];
 if(!screens.length)gaps.push('Missing application map.');
 else if(map.coverage?.partial!==false)gaps.push('Partial map · '+(map.coverage?.reason||'coverage unknown'));
 if(!files.length)gaps.push('Missing requirements. Confirm expected results before execution.');
 for(const [i,{file,text}] of files.entries()){
  if(!text?.trim())throw Error('Empty requirement');
  const id='TP-'+String(i+1).padStart(2,'0');
  const lines=text.split(/\r?\n/).map(x=>x.trim().replace(/^[-*]\s+/,'')).filter(Boolean);
  const title=lines[0].replace(/^#+\s*/,'');
  const terms=title.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(s=>s.length>3);
  const matches=screens.filter(s=>s.labels.some(label=>terms.some(t=>label.toLowerCase().includes(t))));
  const risk=/\b(delete|payment|password|transfer|permission)\b|usuni|usuń|płatno|hasł|uprawnie/iu.test(text);
  plan.push('','## '+id+' · '+title,'Source: '+(file||id),'Proposed priority: '+(risk?'P1 · sensitive operation, confirm authorization and recovery':'P2 · confirm impact with QA'));
  const conditions=lines.filter(l=>/^(Given|When|Then|And|But)\s/.test(l));
  if(!['Given','When','Then'].every(k=>conditions.some(l=>l.startsWith(k+' '))))gaps.push(id+' · Clarify preconditions, action and expected result.');
  plan.push(...conditions.map((line,j)=>'- '+id+'.'+(j+1)+' · '+line));
  if(!conditions.length)plan.push('Requirement excerpt: '+text.slice(0,600));
  if(matches.length)plan.push('Possible screens for review: '+matches.map(x=>x.name).join(', '));
  else gaps.push(id+' · No confirmed screen match.');
  for(const m of text.matchAll(/(?:od|from)\s+(\d+)\s+(?:do|to)\s+(\d+)(?![\d.,]\d)/giu)){
   const a=Number(m[1]),b=Number(m[2]);
   if(a<b&&Number.isSafeInteger(a-1)&&Number.isSafeInteger(b+1))plan.push('Proposed integer boundaries · '+[...new Set([a-1,a,a+1,b-1,b,b+1])].sort((a,b)=>a-b).join(', ')+'. Confirm units, inclusivity and precision.');
  }
  plan.push('Suggested checks · invalid input, interrupted operation, recovery and accessible labels.');
 }
 if(screens.length)plan.push('','## Observed screens',...screens.map((s,i)=>'- '+(i+1)+'. '+s.name+' · '+(s.labels.slice(0,16).join(', ')||'inspect on device')));
 if(Array.isArray(knowledge)&&knowledge.length)plan.push('','## Context for review',...knowledge.filter(x=>typeof x==='string').slice(0,5).map(x=>x.slice(0,500)));
 return [...plan,'','## Open questions',...gaps.map(g=>'- '+g),'- Confirm priorities, coverage and scope with QA.'].join('\n');
}
