async function run(pair) {
  const {baseline:a,current:b}=pair??{};
  if(!a?.packageName||a.packageName!==b?.packageName) throw Error('Expected two maps for the same package');
  function collect(map) {
    if(!Array.isArray(map.screens)||!map.screens.length) throw Error('No observations');
    const groups=new Map();
    for(const [i,s] of map.screens.entries()) {
      const key=s.viewKey?'key:'+s.viewKey:'window:'+(s.window||'');
      const raw=s.labels??s.nodes?.filter(n=>!n.editable&&!n.password).map(n=>n.text||n.description);
      if(!Array.isArray(raw)) throw Error('Missing labels');
      const labels=[...new Set(raw.filter(Boolean).map(x=>x.normalize('NFC').trim()).filter(Boolean))].sort();
      if(!groups.has(key)) groups.set(key,new Map());
      const group=groups.get(key),hash=JSON.stringify(labels);
      if(!group.has(hash)) group.set(hash,{labels,observations:[]});
      group.get(hash).observations.push(s.screen??s.screenNumber??i+1);
    }
    return groups;
  }
  const left=collect(a),right=collect(b),changed=[],onlyBaseline=[],onlyCurrent=[],ambiguous=[];
  let unchanged=0;
  for(const key of new Set([...left.keys(),...right.keys()])) {
    const before=left.get(key)??new Map(),after=right.get(key)??new Map();
    const unique=before.size===1&&after.size===1&&key!=='window:';
    for(const hash of before.keys()) if(after.has(hash)) {
      before.delete(hash); after.delete(hash); unchanged++;
    }
    const old=[...before.values()],now=[...after.values()];
    if(!old.length) onlyCurrent.push(...now.map(x=>({key,...x})));
    else if(!now.length) onlyBaseline.push(...old.map(x=>({key,...x})));
    else if(!unique) ambiguous.push({key,before:old,after:now});
    else changed.push({key,before:old[0].observations,after:now[0].observations,
      added:now[0].labels.filter(x=>!old[0].labels.includes(x)),
      missing:old[0].labels.filter(x=>!now[0].labels.includes(x))});
  }
  return {packageName:a.packageName,runs:[a.runId,b.runId],builds:[a.build,b.build],
    partial:[a,b].some(m=>m.coverage?.partial!==false),unchanged,changed,onlyBaseline,onlyCurrent,ambiguous};
}
