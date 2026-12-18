async function run(map) {
  if(!map?.packageName||!Array.isArray(map.screens)||!map.screens.length) throw Error('Expected application map');
  const clean=x=>String(x??'').normalize('NFC').trim();
  const nodes=[],edges=[],trace=[],unresolved=[],views=new Map(),numbers=new Set();
  for(const [i,s] of map.screens.entries()) {
    const screen=s.screen??s.screenNumber??i+1;
    if(!Number.isSafeInteger(screen)||screen<1||numbers.has(screen)) throw Error('Invalid or duplicate observation');
    numbers.add(screen);
    const raw=s.nodes?.filter(n=>!n.editable&&!n.password);
    const labels=[...new Set((s.labels??raw?.map(n=>n.text||n.description)??[]).map(clean).filter(Boolean))].sort();
    const key=JSON.stringify([s.window,s.viewKey,labels,labels.length||s.viewKey?null:screen]);
    if(!views.has(key)) {
      const node={id:'v'+(nodes.length+1),window:s.window,labels,observations:[],controls:[],controlsKnown:false};
      nodes.push(node); views.set(key,node);
    }
    const node=views.get(key);
    node.observations.push(screen);
    const controls=s.controls??raw?.filter(n=>n.clickable&&n.enabled);
    if(Array.isArray(controls)) {
      node.controlsKnown=true;
      for(const c of controls) {
        const label=clean(typeof c==='string'?c:c.label||c.text||c.description);
        const id=String(c.id??'');
        if(label&&!node.controls.some(x=>x.id===id&&x.label===label)) node.controls.push({id,label});
      }
    }
    trace.push({screen,view:node.id});
  }
  const byScreen=new Map(trace.map((x,i)=>[x.screen,i]));
  const used=new Set();
  for(const s of map.steps??[]) {
    const i=byScreen.get(s.screen);
    if(i===undefined||typeof s.action!=='string') {unresolved.push({screen:s.screen,reason:'Unlinked event'});continue}
    if(used.has(i)) throw Error('Ambiguous observation step');
    used.add(i);
    if(['stop','reobserve'].includes(s.action)) continue;
    const [action,...rest]=s.action.split(' ');
    const a=trace[i],b=trace[i+1];
    const event={screen:a.screen,from:a.view,action,control:rest.join(' '),label:clean(s.label)};
    if(!['tap','back','scroll'].includes(action)||!b||b.screen!==a.screen+1) {
      unresolved.push({...event,reason:'No supported transition'}); continue;
    }
    edges.push({...event,to:b.view,next:b.screen});
  }
  edges.sort((a,b)=>a.screen-b.screen);
  return {packageName:map.packageName,runId:map.runId,build:map.build,coverage:map.coverage??{partial:true},
    nodes,edges,trace,unresolved};
}
