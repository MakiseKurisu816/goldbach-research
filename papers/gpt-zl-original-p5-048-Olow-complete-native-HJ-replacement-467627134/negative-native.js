"use strict";
// Actual least-prime-folded X x D2 two-sided global director. Angles in E, scores in T.
const E=1000000n,T=10n**24n,J=16000n,NJ=Number(J),end=22*NJ;
const rh=48000n,a=157330n,D0=499640n,step=125n;
const ce=(n,d)=>(n+d-1n)/d, mn=(...x)=>x.reduce((a,b)=>a<b?a:b),mx=(...x)=>x.reduce((a,b)=>a>b?a:b);
const lo=[],hi=[],sl=[0n],su=[0n],bl=[],bu=[];
for(let i=0;i<=end;i++){
 const k=BigInt(i);
 lo[i]=i<=NJ?T:(sl[i]-sl[i-NJ+1])/(k-1n);
 hi[i]=i<=NJ?T:ce(su[i]-su[i-NJ],k);
 sl[i+1]=sl[i]+lo[i];su[i+1]=su[i]+hi[i];
 if(i<=2*NJ){bl[i]=T;bu[i]=T;}
 else{
   bl[i]=bl[i-1]+bl[i-NJ-1]/(k-J);
   bu[i]=bu[i-1]+ce(bu[i-NJ],k-J-1n);
 }
}
function wd(l,L,u,U){
 if(l<L||u>22n*U||u*L<l*U)throw Error("sieve parameter interval");
 const ll=Number(J*l/L),hh=Number(ce(J*u,U));
 if(ll<NJ||hh>end)throw Error("table index");
 return [bl[ll]*U/u,ce(bu[hh]*L,l),lo[hh-NJ]*U/u,ce(hi[ll-NJ]*L,l)];
}
function L1(z,b){if(z<=2n*b)return 0n; const [wl,wu,rl,ru]=wd(z,b,z,b);return mx(0n,wl-ru);}
function U1(z,b){if(z<=0n)return null;if(z<=3n*b)return ce(2n*b*T,z); const [wl,wu,rl,ru]=wd(z,b,z,b);return wu+ru;}
function C(x){
 if(x>=E/2n)return 0n;
 const k=E/2n-x, n=20n*k**3n*E**2n-48n*k**5n;
 if(n<0n)throw Error("C");
 return n;
}
const Cden=E**5n;
function grid(l,u,extra=[]){
 const g=[];
 for(let x=l;x<u;){let X=mn(x+step,u);
 for(const p of extra)if(x<p&&p<X)X=p;
 g.push([x,X]);x=X;}
 return g;
}

const Hlo=1683347090285887548016949n,Hhi=1683364000000000000000000n;
const Jlo=20387074208386100000000n,Jhi=21332926615026785112258n;
const KH=3578000000000000000000000n,KJ=4280000000000000000000000n,KH0=4238000000000000000000000n,KJ0=4875000000000000000000000n;
function v(l,u) {return mn((E+l)/2n,(32n*E-34n*u)/39n,(57n*E-96n*u)/64n)-100n;}
function caps(x,X,b,B,k){
 const full=mx(2n*X-(k-1n)*b,X+2n*B);
 const v0=v(b,B),vd=v(x,X),vp=v(b+x,B+X);
 let d=D0;
 if(v0>mx(full,2n*X-(k-1n)*b+B))d=mx(d,v0);
 if(vd>full)d=mx(d,vd);
 if(vp>full)d=mx(d,vp);
 return d;
}
const directUp=(z,b,B,I)=>{
 const U=U1(z,B);return U===null?null:ce(I*U*E,T*b);
};
const trUp=(x,X,b,B,K)=>{
 const [wl,wu]=wd(E-B-X,B,E-b-x,b);
 return ce(K*wu*E,T*b);
};
const up=(z,x,X,b,B,I,K)=>{
 const d=directUp(z,b,B,I),s=trUp(x,X,b,B,K);
 return d===null?s:mn(d,s);
};
const low=(z,B,I)=>I*L1(z,B)*E/(T*B);

const coarse=250n, sourceStep=125n;
const cc=[];for(let h=340000;h<495000;h+=5000){let H=h+5000,D=Math.min(997400-H,354970+Math.floor(3*h/5));cc.push({h,H,D,A:h-1000,S:D-H+200})}
for(const c of cc){const h=BigInt(c.h),H=BigInt(c.H),D=BigInt(c.D);if(H+D+600n>998000n||7n*E+160n*D-96n*h+76800n>32n*1996000n||146n*D-68n*h+114n*600n>32n*1863626n)throw Error('primary wall');}
let sm=new Map(),H2mass=0n,H3mass=0n,H2count=0,H3count=0;
function mask(l,u){let i=Math.floor((l-340000)/5000);return i>=0&&i<cc.length&&u<=cc[i].H?1<<i:0}
function put(k,m){if(k&&m>0n)sm.set(k,(sm.get(k)||0n)+m)}
for(let x=BigInt(a);x<E/2n;){let X=mn(x+sourceStep,E/2n),maskx=mask(Number(x),Number(X));if(maskx){let sc=Cden-C(x),m=T*sc*(X-x)*E/(Cden*X*(E-X));H2mass+=m;H2count++;put(maskx,m)}x=X;}
for(let x=BigInt(a);3n*x<E;x+=sourceStep){let X=x+sourceStep;if(3n*X>E)break;
 for(let y=X;y<(E-x)/2n;y+=sourceStep){
  let Y=y+sourceStep,z=E-X-Y,Z=E-x-y;if(z<Y)continue;
  let sc=mx(0n,E*E-2n*(X*X+Y*Y+Z*Z));if(sc===0n)continue;
  let bit=mask(Number(x),Number(X))|mask(Number(y),Number(Y))|mask(Number(z),Number(Z))|mask(Number(x+y),Number(X+Y))|mask(Number(x+z),Number(X+Z))|mask(Number(y+z),Number(Y+Z));
  // Pair-containing dependent angle use genuine complement for a sharper exact h interval.
  bit|=mask(Number(E-Y),Number(E-y))|mask(Number(E-X),Number(E-x));
  if(!bit)continue;
  let m=60n*T*sc*sourceStep*sourceStep/E**4n;H3mass+=m;H3count++;put(bit,m);
 }
}
const groups=[...sm.entries()].map(([m,v])=>{let ids=[];for(let i=0;i<cc.length;i++)if(m&(1<<i))ids.push(i);return {ids,m:v}});console.log('source '+JSON.stringify([H2count,H3count,H2mass.toString(),H3mass.toString(),groups.length,cc.length]));
function vMax(l,u){return mn((E+u)/2n,(32n*E-34n*l)/39n,(57n*E-96n*l)/64n)-100n;}
function capMax(x,X,b,B,k){if(k===0n)return mx(D0,vMax(b,B));let D=D0,full=mx(2n*x-(k-1n)*B,x+2n*b),vp=vMax(b+x,B+X),vd=vMax(x,X),v0=vMax(b,B);
 if(v0>mx(full,2n*x-(k-1n)*B+b))D=mx(D,v0);if(vd>full)D=mx(D,vd);if(vp>full)D=mx(D,vp);return D;}
function ft(z,b,up){if(z<=0n)return null;if(z<=3n*b)return up?ce(2n*b*T,z):2n*b*T/z;let [wl,wu,rl,ru]=wd(z,b,z,b);return up?wu+ru:wl+rl;}
function ff(z,b,up){if(z<=2n*b)return 0n;let [wl,wu,rl,ru]=wd(z,b,z,b);return up?mx(0n,wu-rl):mx(0n,wl-ru);}
function fit(b,B,x,X,k,c){let s=Number(B+X),q=Number(B),d=Number(X),k0=Math.max(1,Number(k)),m=Math.max(q,d-(k0-1)*Number(b));let A=c.A,S=c.S;
 return s<=Math.max(A,S)||(q<=A&&d<=S)||(q<=S&&d<=A)||s+m<=A+S;}
let coarseBG=[];for(let b=rh;b<a;b+=coarse)coarseBG.push([b,mn(a,b+coarse)]);
let coarseXG=[];for(let x=rh;x<E/2n;x+=coarse)coarseXG.push([x,mn(E/2n,x+coarse)]);
let gainU=0n,gainL=0n,counts=[0,0,0,0],totals=[0n,0n,0n,0n],cells=[0,0,0,0],sumCandidate=0;
function visit(b,B,x,X,k){
  let idx=Number(k);if(k>0n&&x<k*B)return; // wholly present genuine rank band
  let Dmin=k===0n?mx(D0,v(b,B)):caps(x,X,b,B,k),Dmax=capMax(x,X,b,B,k);
  let zlo=Dmin-B-X,zup=Dmax-b-x;if(zlo<=0n||zup<=0n)return;
  let pos=(k===1n||k===3n);
  let oldup,oldlo,newrate,oldbase;
  if(pos){
   oldup=ce(ft(zlo,B,true)*E,b);oldlo=ft(zup,b,false)*E/B;
   const [wl,wu]=wd(E-B-X,B,E-b-x,b);let switched=KH*wl*E/(T*B); // genuine lower of old numerical outward switched price
   oldbase=mn(Hhi*oldlo/T,switched);
   newrate=ce(Hhi*oldup,T);
  }else{
   oldup=ce(ff(zup,b,true)*E,b);oldlo=ff(zlo,B,false)*E/B;
   oldbase=ce(Hlo*oldup,T);
   newrate=Hlo*oldlo/T;
  }
  const vals=cc.map(c=>fit(b,B,x,X,k,c)?c.D:0);
  let best=Number(Dmin),arr=new Map();
  for(let g of groups){
   let d=best;for(let i of g.ids)if(vals[i]>d)d=vals[i];
   if(d>best)arr.set(d,(arr.get(d)||0n)+g.m);
  }
  if(arr.size===0)return;sumCandidate+=arr.size;
  let gsum=0n;
  for(let [d,m]of arr){
    let z=BigInt(d)-B-X-10n;if(z<=0n)continue; // extra strict physical reserve
    let q=pos?ce(ft(z,B,true)*E,b):ff(z,B,false)*E/B;
    let diff=pos?mx(0n,oldup-q):mx(0n,q-oldlo);
    gsum+=m*diff/T;
  }
  if(pos)newrate=mx(0n,newrate-gsum);else newrate+=gsum;
  let G=pos?mx(0n,oldbase-newrate):mx(0n,newrate-oldbase);cells[idx]++;
  if(G===0n)return;
  let mass=0n,Lu=k===0n?Cden-C(b):mx(0n,C(X)-C(x+b)),width=B-b;
  if(k===0n)mass=T*Lu*width/(Cden*B);
  else {
   let den;
   if(k===1n)den=T*b/X;
   else {let [lo,hi,rl,ru]=wd(x,B,X,b);den=k===2n?mx(0n,lo-ru)/2n:mx(0n,(lo+rl)/2n-ce(T*B,x));}
   mass=T*Lu*width*(X-x)*den/(T*Cden*B*B);
  }
  let g=G*mass/T;counts[idx]++;totals[idx]+=g;if(pos)gainU+=g;else gainL+=g;
}
for(let [b,B] of coarseBG){visit(b,B,0n,0n,0n);for(let [x,X] of coarseXG){if(X<=b)continue;visit(b,B,x,X,1n);visit(b,B,x,X,2n);visit(b,B,x,X,3n)}}
let oldHo=2900916873846198484799603n,oldJo=-59171629897245790761833n,net=oldJo-oldHo+gainU+gainL;
console.log(JSON.stringify({coarse:coarse.toString(),cells,counts,sumCandidate,totals:totals.map(String),gainU:String(gainU),gainL:String(gainL),gain:String(gainU+gainL),newH:String(oldHo-gainU-gainL),newNet:String(net)}))

if([H2count,H3count,H2mass,H3mass,groups.length,cc.length,...cells,...counts,sumCandidate,...totals,gainU,gainL,gainU+gainL,oldHo-gainU-gainL,net].map(String).join(',')!=='1209,1365517,614004800410440700653911,310136042163948656250000,300,31,438,480220,320467,184937,163,113198,129356,67915,19984698,853425313200647867891,60048618617124301187948,69327527228259039651350,11703361001854645953412,71751979618978947141360,70180952541459687519241,141932932160438634660601,2758983941685759850139002,-2818155571583005640900835')throw Error('directed receipt')
