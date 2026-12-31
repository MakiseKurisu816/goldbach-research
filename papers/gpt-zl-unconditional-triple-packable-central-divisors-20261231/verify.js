'use strict';
// The unit here is 1/1000 in logarithmic exponent. The first five real
// macro labels range over disjoint cells of side .001. The sixth is u-w.
const D=10n**18n; let count=0,floor=0n,band=0n;
for(let a=114;a+1<=142;++a)
for(let b=Math.max(76,213-a);b+1<=a;++b)
for(let j=60;j+1<=b;++j)
for(let k=35;k+1<=j;++k)
for(let t=12;t+1<=k;++t){
  const w=a+b+j+k+t, H=501-w, lo=499-w-5;
  if(lo<=3 || H>=t || H<=0) continue;
  let pre=0, ok=true;
  for(const B of [a+1,b+1,j+1,k+1,t+1,H,3]){
    if(pre+3*B>594){ok=false;break;}
    pre+=B;
  }
  if(!ok) continue;
  ++count;
  const den=BigInt(a+1)*BigInt(b+1)*BigInt(j+1)*BigInt(k+1)*BigInt(t+1)*BigInt(H);
  floor += 1000n*D/den;
  band += 1000000n*D/(den*BigInt(H));
}
if(count!==5922189 || floor!==33014125329433219n || band!==1062724025762735044n)throw Error('certificate mismatch');
console.log(count, floor.toString()+'/'+D.toString(),band.toString()+'/'+D.toString());