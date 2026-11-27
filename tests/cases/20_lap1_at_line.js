// The grid is 100 m before the lap line (lap line picked on the map). By default lap 1 starts when the rider first crosses the line: the run-in is
// cut off and shown separately, lap 1 is a lap like the others and counts in the stats. Unticking "Lap 1 starts at the lap line" keeps the run-in in lap 1.
const R=synthRace({startAt:-100}),c=SYNTH_COURSE.P[0],kx=Math.PI/180*6371000*Math.cos(40*Math.PI/180),ky=Math.PI/180*6371000;
A.loadRaw(R,'start before');
A.COURSE.lapLine={lat:40+c.y/ky,lon:-75+c.x/kx};A.COURSE.lapHeading=null;A.COURSE.lap1='line';A.run();
let M=A.M,l=M.lapSum[0];
const typ=[...M.lapSum.slice(1).map(x=>x.time)].sort((a,b)=>a-b)[2];
check('six laps',M.nl===6,M.nl);
check('run-in found, not counted in lap 1',M.runIn&&M.runIn.t>8&&M.runIn.t<18&&l.adj==null&&!l.diff,JSON.stringify(M.runIn)+' '+JSON.stringify(l.diff));
near('lap 1 is a normal lap (s)',l.time,typ,6);
check('lap 1 counts in the stats by default',A.state.incl1===true);
check('banner explains it',/before the lap line\. That \d+ s run-in isn't part of any lap/.test(txt('notes')),txt('notes').slice(0,200));
check('lap 1 has times on every section',A.S.every(s=>s.laps[0]));
A.state.settings=true;check('setting available (grid was before the line)',A.M.leadAvail);
// nudging the lap line along the course 10 m lengthens the run-in by about 10 m (the grid is behind the line) and keeps six laps
{const len0=A.M.runIn.len;A.nudgeLapLine(10);check('nudge +10 m: six laps, run-in about 10 m longer (the line is further from the grid)',A.M.nl===6&&A.M.runIn&&Math.abs((A.M.runIn.len-len0)-10)<9,A.M.nl+' '+len0+' -> '+(A.M.runIn&&A.M.runIn.len));
  A.nudgeLapLine(-10);check('nudge -10 m: back where it was',A.M.runIn&&Math.abs(A.M.runIn.len-len0)<4,A.M.runIn&&A.M.runIn.len);
  check('nudge buttons are labelled',[...document.querySelectorAll('#llnudge button')].every(b=>b.textContent.trim().length>0));}
// keep the run-in in lap 1
A.COURSE.lap1='grid';A.run();M=A.M;l=M.lapSum[0];
check('grid mode: lap 1 keeps its run-in and gets an estimate',!M.runIn&&l.diff&&l.diff[0].kind==='lead'&&l.adj!=null,JSON.stringify(l.diff));
near('grid mode: lap 1 is longer than a typical lap by about the run-in (s)',l.time-typ,12,6);
// back to the default, and a file whose grid is on the line has no run-in
A.COURSE.lap1='line';A.COURSE.lapLine=null;A.loadRaw(synthRace(),'on the line');
check('grid on the line: no run-in, no option',!A.M.runIn&&!A.M.leadAvail);
