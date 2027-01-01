// Exact directed ordinary hard-.147 three-block giant moment. Node.js.
const assert=require('node:assert/strict'),H=4000,lo=588,S=10n**15n,N=10n**18n;
const fac=[1n,1n,2n,6n,24n,120n,720n],eul={2:[1n],3:[1n,1n],4:[1n,4n,1n],5:[1n,11n,11n,1n],6:[1n,26n,66n,26n,1n]};
function conv(a,b,D){let c=Array(D+1).fill(0n);for(let i=0;i<=Math.min(D,a.length-1);i++)if(a[i])for(let j=0;j<=Math.min(D-i,b.length-1);j++)if(b[j])c[i+j]+=a[i]*b[j];return c}
function calc(K,mode,upper){let D=H-K*lo,w=Array.from({length:D+1},(_,i)=>upper?(S+BigInt(lo+i)-1n)/BigInt(lo+i):S/BigInt(lo+i+1)),a,mult=1n;
 if(mode==='single'){a=w.map((x,i)=>i>=H/2-lo?x:0n);mult=BigInt(K);for(let k=1;k<K;k++)a=conv(a,w,D)}
 else if(mode==='pair'){a=conv(w,w,D).map((x,i)=>i>=H/2-2*lo-(upper?2:0)?x:0n);mult=BigInt(K*(K-1)/2);for(let k=2;k<K;k++)a=conv(a,w,D)}
 else{a=[1n];for(let k=0;k<K;k++)a=conv(a,w,D)}
 let t=0n;for(let d=1;d<K;d++)t+=a[D-d]*eul[K][d-1];let den=fac[K]*fac[K-1]*S**BigInt(K),num=N*BigInt(H)*t*mult;return upper?(num+den-1n)/den:num/den}
function row(upper){let I4=calc(4,'all',upper),I5=calc(5,'all',upper),I6=calc(6,'all',upper),g3=calc(3,'single',upper),g4=calc(4,'single',upper),p5=calc(5,'pair',upper);return{I4,I5,I6,g3,g4,p5,F:N+6n*I4+36n*I5+150n*I6,D:2n*g3+6n*I4+6n*g4+20n*I5+4n*p5+90n*I6}}
let l=row(false),u=row(true);
assert.equal(l.F,2122172965627146388n);assert.equal(u.F,2127598407292628284n);assert.equal(l.D,1904705040272538860n);assert.equal(u.D,1912357590140816224n);
let diffLower=N-2n*u.g3-6n*u.g4+16n*l.I5-4n*u.p5+60n*l.I6,diffUpper=N-2n*l.g3-6n*l.g4+16n*u.I5-4n*l.p5+60n*u.I6,conditionalUpper=u.D+32n*u.I5+120n*u.I6;
assert.equal(diffLower,214611507649154244n);assert.equal(diffUpper,218097234857265344n);assert.equal(conditionalUpper,2105414118893914704n);assert.ok(l.F-conditionalUpper>16700000000000000n);
console.log(JSON.stringify({lower:l,upper:u,diffLower,diffUpper,conditionalUpper,conditionalGap:l.F-conditionalUpper,denominator:N},(_,v)=>typeof v==='bigint'?String(v):v));
