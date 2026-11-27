// fixtures: mansfield_report mansfield
// A report saved by an older version opens in this version with its sections, and its sections can be imported from it.
const rep=new File([new Blob([FIX.mansfield_report])],'old_report.html',{type:'text/html'});
// a sections-free copy of the same course first, so there is something open (and browser-saved sections to compete with)
A.handleBuffer(FIX.mansfield,'mansfield');
const before=A.S.length;
await A.openFiles([rep],false);
check('old report: opens',A.RIDERS.length===1&&!!A.M,A.RIDERS.length);
check('old report: sections kept (Mine, 29 sections)',A.state.secMode==='user'&&A.S.length===29,`${A.state.secMode} ${A.S.length} (auto had ${before})`);
check('old report: marks kept',(A.M&&document.body.innerText.length>0));
check('old report: note says so',/kept its 29 sections/.test(txt('filenote')),txt('notes').slice(0,200));
// a non-report html is refused with a message
const bad=new File(['<html>hi</html>'],'x.html');await A.openFiles([bad],false);
check('non-report html refused',/isn't a saved report/.test(document.body.innerText),'');
