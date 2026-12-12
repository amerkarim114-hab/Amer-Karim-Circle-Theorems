const angle = x => x > 0 && x < 180;
const fixed = new Set(['semicircle','tangentRadius']);
const single = new Set(['centre','inscribed','cyclic','tangentChord','sameSegment']);
const near = x => Math.abs(x-180)<1e-9;
const need = ok => { if (!ok) throw new RangeError('INVALID_INPUT'); };

export function calculate(mode, values) {
  need(values.every(Number.isFinite));
  if (fixed.has(mode)) {need(values.length===0); return [90];}
  if (single.has(mode)) {
    need(values.length===1);
    const [x]=values;
    if (mode==='inscribed') {need(x>0 && x<360); return [x/2];}
    need(angle(x));
    if (mode==='centre') return [2*x];
    if (mode==='cyclic') return [180-x];
    return [x];
  }
  if (mode==='triangle') {
    need(values.length===2 && values.every(angle));
    const [a,b]=values;
    if (a+b>=180) throw new RangeError('NO_TRIANGLE');
    return [180-a-b];
  }
  if (mode==='check') {
    need(values.length===4 && values.every(angle));
    const [a,b,c,d]=values;
    return [a+b+c+d,a+c,b+d,Number(near(a+c)&&near(b+d)),180-a,180-b];
  }
  throw new RangeError('UNKNOWN_MODE');
}
