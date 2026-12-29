"use strict";
const hi0=525900n, hi1=574000n, step=100n, X0=545400n;
const L=113250n, UR=238600n, pad=10n, T=1000000n, W=5999800n, DEN=128n*T;
const pos=x=>x>0n?x:0n;
const ex=(x,y,a)=>{
  const d=x+y-T;
  const base=64n*(x+y)-128n*T+192n*a+128n*pos(T/4n-a);
  return [base+64n*pos(3n*x+y-2n*T-a)+14n*(a-d),
          base+128n*(x-T/2n)];
};
let n=0n, omin=L, kmin=T, L1=-DEN,L2=-DEN,R1=-DEN,R2=-DEN, mx=-1n;
for(let x=hi0+step;x<=hi1;x+=step)for(let y=x;y<=hi1;y+=step){
  if(y<=X0||9n*x+2n*y>W)continue;
  const U=x/2n+pad, delta=x+y-T, left=ex(x,y,U),right=ex(y,x,UR);
  const k0=x-step+L-y,k1=y-step+L-x;
  if(2n*U<=x||2n*L>U||2n*L>UR||3n*UR<=y||y-UR>=2n*UR||
     delta>=L||k0<=0n||k1<=0n||U>=x-step||UR>=y-step||
     left.some(t=>t>=0n)||right.some(t=>t>=0n))throw Error("physical wall");
  n++; if(x>mx)mx=x;
  if(L-delta<omin)omin=L-delta;
  if(k0<kmin)kmin=k0;if(k1<kmin)kmin=k1;
  if(left[0]>L1)L1=left[0];if(left[1]>L2)L2=left[1];
  if(right[0]>R1)R1=right[0];if(right[1]>R2)R2=right[1];
}
const cap=L+hi1-UR;
if(9n*539000n+2n*574000n>W||cap!==448650n||
   mx!==545400n||L1>=0n||L2>=0n||R1>=0n||R2>=0n)throw Error("final");
for(const [k,v] of Object.entries({n,mx,omin,kmin,L1,L2,R1,R2,cap,DEN}))console.log(k,v.toString());