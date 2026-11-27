// "Move lap line" stays available while editing sections (and returns to the editor), and Shift + scroll zooms the map like Ctrl + scroll.
A.loadRaw(synthRace(),'rider');
const wheel=(o)=>$('map').dispatchEvent(new WheelEvent('wheel',{bubbles:true,cancelable:true,...o}));
let z0=A.state.mz.z;wheel({ctrlKey:true,deltaY:-120});check('Ctrl + scroll zooms in',A.state.mz.z>z0,`${z0} -> ${A.state.mz.z}`);
z0=A.state.mz.z;wheel({ctrlKey:true,deltaY:120});check('Ctrl + scroll zooms out',A.state.mz.z<z0);
z0=A.state.mz.z;wheel({shiftKey:true,deltaY:-120});check('Shift + scroll no longer zooms',A.state.mz.z===z0);
// Shift + drag pans, even when it starts on a section line
A.state.mz={z:3,vx:0,vy:0};A.renderAll();
{const el=document.querySelector('#map polyline.msec'),r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  const pe=(type,tgt,dx,o)=>tgt.dispatchEvent(new PointerEvent(type,{pointerId:7,pointerType:'mouse',clientX:x+dx,clientY:y+dx/2,bubbles:true,cancelable:true,button:0,buttons:1,...o}));
  const v0={...A.state.mz};pe('pointerdown',el,0,{shiftKey:true});pe('pointermove',$('map'),60,{shiftKey:true});pe('pointerup',$('map'),60,{shiftKey:true});
  check('Shift + drag from a section line pans the map',A.state.mz.vx!==v0.vx||A.state.mz.vy!==v0.vy,JSON.stringify(v0)+' -> '+JSON.stringify(A.state.mz));
  check('...and does not select the section',A.state.sel==null,A.state.sel);
  const v1={...A.state.mz};pe('pointerdown',el,0,{});pe('pointermove',$('map'),60,{});pe('pointerup',$('map'),60,{});
  check('a plain drag from a section line does not pan',A.state.mz.vx===v1.vx&&A.state.mz.vy===v1.vy);}
A.state.mz={z:1,vx:0,vy:0};A.renderAll();
// editing sections
A.state.secMode='user';A.state.editing=true;A.renderAll();
check('Move lap line is shown while editing',!$('mappick').hidden);
$('mappick').click();
check('clicking it starts picking and shows the banner',A.state.pickLine&&!!$('cancelpick'));
$('cancelpick').click();
check('cancel returns to editing sections',!A.state.pickLine&&A.state.editing&&!!$('ed-done'));
// not editing: unchanged
A.state.editing=false;A.renderAll();$('mappick').click();$('cancelpick').click();
check('outside the editor it returns to the report',!A.state.editing&&!A.state.pickLine);
