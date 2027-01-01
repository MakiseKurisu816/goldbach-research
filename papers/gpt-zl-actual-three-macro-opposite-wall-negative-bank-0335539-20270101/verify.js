'use strict';
// Directed lower on the negative magnitude of the actual three-macro wall bank.
// All exponents are literal integer ticks of 1/10000; no floating quadrature.
// The only Number divisions are floors of ratios of small exact integers.
const S=10000,H=10,a0=1,A=4950,delta=1,kappa=10,margin=2;
const D=10n**24n, SB=BigInt(S);
let count=0, excluded=0, floor=0n, minSlack=[1e9,1e9,1e9,1e9], minE=1e9, maxE=0;
const patterns=[
 [[990,1000],[1890,1900],[2990,3000]],
 [[100,110],[1690,1700],[3890,3900]],
 [[90,100],[1790,1800],[3890,3900]]
];
const overlap=(a,I)=>a<=I[1]&&a+H>=I[0];
// log((a+H)/a) >= 2(t+t^3/3), t=H/(2a+H).
function logLower(a){
  const t=BigInt(2*a+H), h=BigInt(H);
  return [2n*h*(3n*t*t+h*h),3n*t*t*t];
}
for(let a=20;a<3000;a+=H)
for(let b=a+H;b<4000;b+=H)
for(let c=b+H;c<4900;c+=H){
  const a1=a+H,a2=b+H,a3=c+H,w=a3+delta+kappa;
  if(a+b+c<5241) continue;
  const lo=a1+margin;
  const hi=Math.min(
    2475,
    Math.floor((S-margin-a2-2*w)/2),
    Math.floor((32*(2*S-margin-a1-5*a2-2*w)-7*S)/32),
    Math.floor((16*(2*S-margin-a1)-73*a2-39*w)/23)
  );
  if(hi<=lo) continue;
  if(patterns.some(P=>overlap(a,P[0])&&overlap(b,P[1])&&overlap(c,P[2]))){
    excluded++; continue;
  }
  const sl=[
    lo-a1,
    S-(2*hi+a2+2*w),
    64*S-(7*S+32*(hi+a1+5*a2+2*w)),
    32*S-(23*hi+16*a1+73*a2+39*w)
  ];
  if(sl[0]<2||sl[1]<2||sl[2]<64||sl[3]<32) throw Error('power margin');
  if(a+b+c<=5240||a3>4900||2*hi>A) throw Error('wrong physical bounds');
  // I2 >= integral(3x+x^2+x^3+x^4); I3 is exact.
  const x=BigInt(hi),y=BigInt(lo);
  let num=90n*SB**3n*(x*x-y*y)
         +20n*SB**2n*(x**3n-y**3n)
         +15n*SB*(x**4n-y**4n)
         +12n*(x**5n-y**5n)
         +360n*SB**3n*BigInt((hi-lo)*(A-a0-hi));
  let den=60n*SB**5n;
  if(num<=0n) throw Error('nonpositive source');
  for(let a0 of [a,b,c]) {
    const [p,q]=logLower(a0); num*=p; den*=q;
  }
  // All summands positive. Each exact rational contribution is rounded down.
  floor+=D*num/den;
  count++;
  for(let t=0;t<4;t++) minSlack[t]=Math.min(minSlack[t],sl[t]);
  minE=Math.min(minE,a+b+c); maxE=Math.max(maxE,a1+a2+a3);
}
console.log('retained',count);
console.log('excluded',excluded);
console.log('power margin numerators',minSlack.join(','));
console.log('e angle range',minE,maxE);
console.log('angle scale',S);
console.log('magnitude scale',D.toString());
console.log('directed magnitude floor',floor.toString());
if(count!==882889||excluded!==81||
 minSlack.join(',')!=='2,2,80,20627'||minE!==5250||maxE!==5960||
 floor!==33553948219097173951465n||floor<=335539n*D/10000000n)
 throw Error('receipt mismatch or target not proved');
