async function run(stories) {
 return stories.map(({text,name})=>{
  const steps=text.split(/\r?\n/).map(l=>l.trim().replace(/^[-*]\s+/, ''))
   .filter(l=>/^(Given|When|Then|And|But)\s+\S/.test(l));
  if(!/^Given .+\n(?:And .+\n)*When .+\n(?:And .+\n)*Then .+/m.test(steps.join('\n')))
   throw Error(name+' needs structured Given / When / Then criteria. Free text needs a reasoning skill.');
  return 'Scenario: '+name+'\n  '+steps.join('\n  ');
 });
}
