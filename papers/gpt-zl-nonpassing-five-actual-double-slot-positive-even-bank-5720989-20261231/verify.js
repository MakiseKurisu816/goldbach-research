"use strict";
// True 4-dimensional coordinate grid, fifth actual mark v−w; all weights rounded down.
const Q=4000, D=10n**24n;let count=0n,floor=0n;
const cap=2316,v0=1996,v1=2004,l=288,h=312;
for(let a=644;a+1<=808;a++)
for(let b=312;b+1<=a;b++)
for(let c=312;c+1<=b;c++){
 const lo=Math.max(312,v1-h-a-b-c),hi=Math.min(c-1,v0-l-a-b-c-4);
 for(let d=lo;d<=hi;d++){
  const w=a+b+c+d,H=v1-w,L=v0-w-4;
  if(H<l||L<l||H>h||H>=d)continue;
  const u=[a+1,b+1,c+1,d+1];
  if(u[0]+2*u[1]>cap||u[0]+u[1]+2*u[2]>cap||u[0]+u[1]+u[2]+2*u[3]>cap||v1+H>cap)continue;
  const den=u.reduce((n,v)=>n*BigInt(v),1n)*BigInt(H)**2n;
  floor += 3n*BigInt(Q)**2n*D/(2000n*den); ++count;
 }
}
if(count!==599448n||floor!==5720989754944576206n)throw Error("directed certificate mismatch");
console.log(String(count),String(floor)+"/"+String(D));
