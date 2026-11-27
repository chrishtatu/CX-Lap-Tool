// A section that crosses the lap line (the start/finish straight): the last and first sections are one. Its time on a lap is the end of that lap plus
// the start of the same lap; nothing is lost or counted twice; it is drawn in two parts and survives export/import and a saved report.
A.loadRaw(synthRace(),'rider A');
A.state.secMode='user';A.renderAll();
const n=A.S.length,before=A.S.map(s=>s.laps.map(l=>l&&l.t)),lens=A.S.map(s=>A.sLen(s));
check('wrap off: several sections',n>=4,n);
A.setWrap(true);
let S=A.S;
check('wrap on: one section fewer',S.length===n-1,`${S.length} vs ${n}`);
check('wrap on: the first section has a tail (the old last one)',!!S[0].tail&&Math.abs(S[0].tail.s1-A.M.Lref)<1);
check('wrap on: its time = end + start of the same lap',before[0].every((_,k)=>before[0][k]==null||Math.abs(S[0].laps[k].t-(before[0][k]+before[n-1][k]))<1e-6));
check('wrap on: length = both parts',Math.abs(A.sLen(S[0])-(lens[0]+lens[n-1]))<1e-6);
const tot=k=>A.S.reduce((a,s)=>a+(s.laps[k]?s.laps[k].t:NaN),0);
check('wrap on: sections still add up to each lap time (laps 2-6)',[1,2,3,4,5].every(k=>Math.abs(tot(k)-A.M.lapSum[k].time)<0.6),[1,2,3,4,5].map(k=>(tot(k)-A.M.lapSum[k].time).toFixed(2)).join(' '));
{const late=A.M.corners.filter(c=>c.s>=A.S[0].tail.s0),early=A.M.corners.filter(c=>c.s<A.S[0].s1);
  check('wrap on: corners in either part belong to it',late.concat(early).every(c=>c.sec===1),late.concat(early).map(c=>c.sec).join(','));}
// drawn: two polylines for it on the map, no errors; the section list and tables use its full length
check('wrap on: map draws both parts',document.querySelectorAll('#map polyline.msec[data-i="0"]').length===2,document.querySelectorAll('#map polyline.msec[data-i="0"]').length);
A.selectSection(0);check('wrap on: picking it works (whole lap shown)',A.state.sel===0&&A.state.xr==null);
// editor: the checkbox
A.state.editing=true;A.renderAll();
const cb=$('ed-wrap');check('editor: checkbox is on',cb&&cb.checked);
cb.checked=false;cb.dispatchEvent(new Event('change'));check('editor: unchecking splits it again',A.S.length===n&&!A.WRAP);
cb.checked=true;cb.dispatchEvent(new Event('change'));check('editor: checking joins them',A.S.length===n-1&&A.WRAP);
A.state.editing=false;A.renderAll();
// a saved report keeps it, and opening that report brings it back
{const got=captureDownloads();$('exportpanel').hidden=false;
  const sv=[...document.querySelectorAll('button')].find(b=>/Save report as HTML/i.test(b.textContent));
  if(sv){sv.click();const files=await got();const rep=files.find(f=>/window\.CX_PRELOAD=/.test(f));
    check('saved report: has the wrap flag',rep&&/"wrap":true/.test(rep),rep&&rep.length);
    A.setWrap(false);check('wrap off again',A.S.length===n);
    await A.openFiles([new File([rep],'r.html')],false);
    check('opened report: wrap is back',A.WRAP&&A.S.length===n-1&&!!A.S[0].tail,`${A.WRAP} ${A.S.length}`);}
  else check('found the Save report button',false);}
// two riders: Compare and Leaderboard use the wrap section (its time per rider is the summed one)
A.addRaw(synthRace({}),'rider B');view('Compare');check('Compare: shows the sections',/S1/.test(document.getElementById('report').innerText),'');
check('Compare: no "—" for it',!/S1[^|]*\| —/.test(txt('detail')),txt('detail').slice(0,160));
view('Leaderboard');check('Leaderboard: still ranks every section',A.LB&&A.LB.val.every(v=>v.length===A.S.length),A.LB&&A.LB.val.map(v=>v.length).join(','));
