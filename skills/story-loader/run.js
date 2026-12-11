async function run(files) {
 if(!files.length) throw Error('Select a story first.');
 return files.map(({file,text})=>{
  const name=text.trim().split(/\r?\n/)[0].replace(/^#+\s*/,'');
  if(!name||text.includes('\0')) throw Error('Unreadable story: '+file);
  return {file,text,name};
 });
}
