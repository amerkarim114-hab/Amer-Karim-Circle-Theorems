import {calculate} from './core.mjs';
const el=id=>document.getElementById(id);
const format=new Intl.NumberFormat('en',{maximumSignificantDigits:7});
const fmt=value=>format.format(value);
const deg=value=>`${fmt(value)}°`;
const fixed=new Set(['semicircle','tangentRadius']);
const rules={
 centre:'The central angle is twice the inscribed angle subtended by the same arc.',
 inscribed:'The inscribed angle is half the central angle subtended by the same arc.',
 semicircle:'The angle subtended by a diameter at the circumference is a right angle.',
 cyclic:'Opposite interior angles in a cyclic quadrilateral add to 180°.',
 tangentChord:'The tangent–chord angle equals the angle in the alternate segment.',
 sameSegment:'Inscribed angles in the same segment subtended by the same chord are equal.',
 tangentRadius:'The tangent is perpendicular to the radius at the point of contact.',
};
const errors={INVALID_INPUT:'Enter valid angles for the selected theorem.',NO_TRIANGLE:'The two angles must add to less than 180°.'};
const read=ids=>ids.map(id=>el(id).valueAsNumber);

function show(output,rows) {
 const list=document.createElement('dl');
 for (const [title,result] of rows) {
   const term=document.createElement('dt'), value=document.createElement('dd');
   term.textContent=title; value.textContent=result; list.append(term,value);
 }
 el(output).replaceChildren(list);
}

function node(tag,attrs,text) {
 const n=document.createElementNS('http://www.w3.org/2000/svg',tag);
 for (const [key,val] of Object.entries(attrs)) n.setAttribute(key,val);
 if (text) n.textContent=text;
 return n;
}

function diagram(mode,known,answer) {
 const graph=el('plot'); graph.replaceChildren();
 graph.hidden=!['centre','inscribed','semicircle','tangentRadius'].includes(mode);
 if (graph.hidden) return;
 const x=320,y=125,r=88;
 const circle=node('circle',{cx:x,cy:y,r,fill:'none',stroke:'#66b4ff','stroke-width':2});
 const label=(cx,cy,text)=>node('text',{x:cx,y:cy,fill:'#dcecff','font-size':16},text);
 const path=(d,stroke='#9bc5ed')=>node('path',{d,fill:'none',stroke,'stroke-width':2});
 graph.setAttribute('aria-label',`${rules[mode]} Answer ${deg(answer)}.`);
 graph.append(circle);
 if (mode==='tangentRadius') {
   graph.append(path(`M ${x} ${y} V ${y-r} M ${x-r} ${y-r} H ${x+r}`),
     path(`M ${x+13} ${y-r} v 13 h -13`,'#72db9e'),label(x+22,y-r+21,deg(answer)));
   return;
 }
 const central=mode==='semicircle' ? 180 : mode==='centre' ? answer : known;
 const theta=central*Math.PI/360;
 const dx=r*Math.sin(theta),dy=r*Math.cos(theta);
 const left=x-dx,right=x+dx,base=y-dy,bottom=y+r;
 graph.append(path(`M ${x} ${y} L ${left} ${base} L ${x} ${bottom} L ${right} ${base} Z`),
   label(x+10,y-6,`Central ${deg(central)}`),label(x+10,bottom+22,`Inscribed ${deg(central/2)}`));
}

function angleRows() {
 const mode=el('thm').value;
 const known=el('known').valueAsNumber;
 el('known').disabled=fixed.has(mode);
 const [answer]=calculate(mode,fixed.has(mode) ? [] : [known]);
 diagram(mode,known,answer);
 const step=mode==='centre' ? `2 × ${deg(known)}` : mode==='inscribed' ? `${deg(known)} ÷ 2` : mode==='cyclic' ? `180° − ${deg(known)}` : fixed.has(mode) ? 'Fixed right angle' : `Equal to ${deg(known)}`;
 return [['Rule',rules[mode]],['Working',step],['Answer',deg(answer)]];
}

function quadRows() {
 const [sum,ac,bd,match,c,d]=calculate('check',read(['qa1','qb1','qc1','qd1']));
 return [['Total',deg(sum)],['A + C',deg(ac)],['B + D',deg(bd)],['Cyclic angle test',match ? 'Consistent: both opposite pairs sum to 180°' : 'Fails: the opposite pairs must each sum to 180°'],['C needed for given A',deg(c)],['D needed for given B',deg(d)]];
}

function triangleRows() {
 const [answer]=calculate('triangle',read(['ta','tb']));
 return [['Third angle',deg(answer)],['Rule','The interior angles of a triangle sum to 180°.']];
}

function mount(output,fn) {
 function update() {
  try {show(output,fn());}
  catch (error) {
   if (!Object.hasOwn(errors,error.message)) throw error;
   const item=document.createElement('p'); item.className='err'; item.textContent=errors[error.message]; el(output).replaceChildren(item);
   if (output==='outAngle') el('plot').hidden=true;
  }
 }
 el(output).closest('form').addEventListener('submit',event=>{event.preventDefault();update();});
 if (output==='outAngle') el('thm').addEventListener('change',update);
 update();
}
mount('outAngle',angleRows); mount('outQuad',quadRows); mount('outTri',triangleRows);
