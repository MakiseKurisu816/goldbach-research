
'use strict';
const S=10000,Q=10n**24n,SB=BigInt(S);
// Genuine odd/even K≥6 same shape, four exact w subintervals.
// Prefix is a sum of lower-directed integrals on single angular ticks, so difference is again lower.
const Klist=[6,7,8,9,10,11,12,13,14,15];
const fac=n=>{let z=1n;for(let i=2n;i<=n;i++)z*=i;return z;};
const prefixes={};
function make(K){
 const r=BigInt(K-2),cut=Math.floor(S/(2*K-2)),p=[0n],coef=(2n*r)**r,div=8n*fac(r-1n)*fac(r);
 function moments(l,v,j){
  const c=BigInt(16*K-20-j),A=8n*SB-c*BigInt(l),B=8n*SB-c*BigInt(v),U=8n*SB;
  if(B<=0n||A<=B)throw Error("nonpositive T");
  const D0=A**r-B**r,D1=A**(r+1n)-B**(r+1n),D2=A**(r+2n)-B**(r+2n);
  const n0=D0;
  const n1=U*(r+1n)*D0-r*D1;
  const n2=U*U*(r+1n)*(r+2n)*D0-2n*U*r*(r+2n)*D1+r*(r+1n)*D2;
  if(n0<=0n||n1<=0n||n2<=0n)throw Error("nonpositive moments");
  const base=(16n*SB)**(r-1n);
  const I0=Q*n0/(r*c*SB*base);
  const I1=Q*n1/(r*(r+1n)*(c*SB)**2n*base);
  const I2=Q*n2/(r*(r+1n)*(r+2n)*(c*SB)**3n*base);
  return [I0,I1,I2];
 }
 for(let l=0;l<cut;l++){
  let total=0n;
  for(let j=0;j<4;j++){
   const q=BigInt(4+j),[I0,I1,I2]=moments(l,l+1,j);
   if(K%2) total+=coef*(I0+r*I1)/div;
   else {
    // avg(3t−4t^3) on [q a/16,(q+1)a/16] ≥ β_j a, with β=3(2q+1)/32−.005.
    const c3=(q+1n)**3n+(q+1n)**2n*q+(q+1n)*q*q+q**3n;
    if(c3>2048n)throw Error("cubic loss not paid at a<=.1");
    const bn=600n*(2n*q+1n)-32n;
    if(bn<=0n)throw Error("bad beta");
    total+=coef*bn*(I1+r*I2)/(6400n*div);
   }
  }
  p.push(p.at(-1)+total);
 }
 prefixes[K]=[p,cut];
}
for(let K of Klist)make(K);
function intensity(K,lo,hi){const [p,cut]=prefixes[K];hi=Math.min(hi,cut);lo=Math.min(lo,cut);if(lo>=hi)return 0n;return p[hi]-p[lo];}
function bank(k,H){let max=4500,logs=[],all=(1<<k)-1,masks=[];for(let a=0;a<=all;a++)for(let b=0;b<=all;b++)if(!(a&b))masks.push([a,b,all^(a|b)]);for(let i=H;i<max;i+=H){let log=0n;for(let p of [1n,3n,5n,7n])log+=2n*Q*BigInt(H)**p/(p*BigInt(2*i+H)**p);logs[i]=log;}
let count=0,totals=Klist.map(()=>0n),initial=0,mins=[Infinity,Infinity,Infinity,Infinity],minE=Infinity,maxE=0,maxp=0,maxWidth=0,maxComp=0;
function rec(xs,E){if(xs.length<k){for(let i=xs.length?xs.at(-1)+H:H;i<max;i+=H){if(E+i+(k-xs.length)*H+11>6000)break;rec([...xs,i],E+i);}return;}if(E<5250||E+k*H+11>6000)return;initial++;
let sums=[0];for(let a=1;a<=all;a++){let b=a&-a;sums[a]=sums[a^b]+xs[31-Math.clz32(b)]+H;}
let iv=[];
for(let [a,b,c] of masks){let t1=sums[a],t2=sums[b],w=sums[c]+11,lo=t1+2,hi=Math.min(2475,Math.floor((S-2-t2-2*w)/2),Math.floor((32*(2*S-2-t1-5*t2-2*w)-7*S)/32),Math.floor((16*(2*S-2-t1)-73*t2-39*w)/23));if(hi<=lo)continue;let slack=[lo-t1,S-(2*hi+t2+2*w),64*S-(7*S+32*(hi+t1+5*t2+2*w)),32*S-(23*hi+16*t1+73*t2+39*w)];if(slack[0]<2||slack[1]<2||slack[2]<64||slack[3]<32||hi>2475||lo<2)throw Error('invalid');for(let u=0;u<4;u++)mins[u]=Math.min(mins[u],slack[u]);iv.push([lo,hi]);}
if(!iv.length)return;iv.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let U=[];for(let p of iv){if(!U.length||U.at(-1)[1]<p[0])U.push(p);else U.at(-1)[1]=Math.max(U.at(-1)[1],p[1]);}
let W=0;for(let [l,v] of U)W+=v-l;
maxWidth=Math.max(maxWidth,W);maxComp=Math.max(maxComp,U.length);
for(let j=0;j<Klist.length;j++){let I=0n;for(let [l,v] of U)I+=intensity(Klist[j],l,v);for(let x of xs)I=I*logs[x]/Q;totals[j]+=I;}count++;minE=Math.min(minE,E);maxE=Math.max(maxE,E+k*H+1);maxp=Math.max(maxp,xs[k-1]+H);
}
rec([],0);console.log({k,initial,count,totals:totals.map(String),mins,minE,maxE,maxp,maxWidth,maxComp});return totals}
const x=bank(4,50),y=bank(6,100);console.log("ranks",Klist,"total",x.map((v,i)=>(v+y[i]).toString()));
