'use strict';
// Exact directed evaluation of the complete WZS (4.4) reference scalar in M units.
// No fourth-prefix choice is changed by this script.
const M=Number(process.argv[2]||4800), E=96*125*M;
const D=E*299/500,rho=E*19/96,mu=E*25/128;
const step=E/M, cut=E*7/400; // .0175, with the omitted D(10) tail paid.
if(![E,D,rho,mu,step,cut].every(Number.isSafeInteger))throw Error('choose grid divisible by 5');
const S=20000,Q=10n**21n,Sb=BigInt(S),T=12*S,Qn=100000000;
const A0=Array(T+1).fill(2n*Q),A1=Array(T+1).fill(2n*Q),B0=Array(T+1).fill(0n),B1=Array(T+1).fill(0n);
const FL=new Float64Array(T+1),FU=new Float64Array(T+1),fL=new Float64Array(T+1),fU=new Float64Array(T+1);
const ceil=(a,b)=>(a+b-1n)/b;
const floor=(a,b)=>a>=0n?a/b:-ceil(-a,b);
const up=(a,b)=>a>=0n?ceil(a,b):-((-a)/b);
const trap=ceil(Q,Sb**3n);
for(let i=S;i<=T;i++){
 const k=BigInt(i),r=i-S,q=BigInt(r),q1=q-1n;
 if(i>3*S){A0[i]=A0[i-1]+floor(B0[r-1]*Sb/q1+B0[r]*Sb/q,2n*Sb)-trap;
           A1[i]=A1[i-1]+ceil(ceil(B1[r-1]*Sb,q1)+ceil(B1[r]*Sb,q),2n*Sb)+trap;}
 if(i>2*S){B0[i]=B0[i-1]+floor(A0[r-1]*Sb/q1+A0[r]*Sb/q,2n*Sb)-trap;
           B1[i]=B1[i-1]+ceil(ceil(A1[r-1]*Sb,q1)+ceil(A1[r]*Sb,q),2n*Sb)+trap;}
 const f0=B0[i]>=0n?B0[i]:0n;
 FL[i]=Number((A0[i]*Sb*BigInt(Qn))/(Q*k));
 FU[i]=Number(ceil(A1[i]*Sb*BigInt(Qn),Q*k));
 fL[i]=Number((f0*Sb*BigInt(Qn))/(Q*k));
 fU[i]=Number(ceil(B1[i]*Sb*BigInt(Qn),Q*k));
}
// Integer quotients and valid tiny integer outward rates (guards below).
const fl=Math.floor,ce=Math.ceil;
function qUp(a,b){if(!Number.isSafeInteger(a)||a<0||b<=0)throw Error('qUp'); const v=fl(a/b); return v*b===a?v:v+1;}
function fv(t){return fl(Math.min((E+t)/2,(32*E-34*t)/39,(57*E-96*t)/64));}
function vb(l,u){return Math.min(fv(l),fv(u));}
function wa(y,z){return fl(Math.min((66*E-34*z)/107,(153*E-96*z)/256,E-2*y));}
function low3(x,y,z,X,Y,Z,base){
 if(128*X>25*E)return base;
 let rc=Math.max(base,vb(y,Y),vb(x+y,X+Y),vb(x+y+z,X+Y+Z));
 let p=wa(Y,Z); if(2*p>E+X)rc=Math.max(rc,p);
 p=wa(Z,Y); if(2*p>E+X)rc=Math.max(rc,p);
 p=vb(x+z,X+Z); if(p>X+2*Y+Z)rc=Math.max(rc,p);
 p=vb(y+z,Y+Z); if(p>2*X+Y+Z)rc=Math.max(rc,p);
 return rc;
}
function upf(a,b){ // s=a/b, physical a may be negative only below cut.
 if(a<=2*b)return 0;
 const j=qUp(a*S,b);
 if(j>T)return FU[T]; // f(s)≤F(12) for all s≥12.
 return fU[j];
}
function lof(a,b){
 if(a<=2*b)return 0;
 return fL[Math.min(T,fl(a*S/b))];
}
const starts=[],ends=[],h1=[];
for(let l=cut;l<rho;l+=step){
 const u=Math.min(l+step,rho); starts.push(l);ends.push(u);
 h1.push(qUp((u-l)*1e9,l));
}
const dF10=1300000000; // integer representing D_full(10)<1.3e-8 on scale 10^17.
const maxSafe=2**52;
let total=0, cells=0, tailCells=0, kink=0, positives=0, exactBig=0;
for(let i=0;i<starts.length;i++){
 const x=starts[i],X=ends[i],b0=vb(x,X),hx=h1[i];
 for(let j=0;j<=i;j++){
  const y=starts[j],Y=ends[j],Slo=x+y,Sup=X+Y,h12=qUp(hx*h1[j],1e6);
  for(let k=0;k<=j;k++){
   const z=starts[k],Z=ends[k],d=low3(x,y,z,X,Y,Z,b0);
   // Difference of f at the common actual residual coordinate s=(d-S)/u-1.
   let diff,pr;
   if(d-Sup>=11*Z){
     // f(M)-f(L) ≤ D_full(s_min) ≤ 100 D_full(10)/s_min².
     // Any s_min≥10 lets us safely retain the simpler exact D_full(10) upper.
     diff=2; pr=z; // Qn*1.3e-8 < 2.
     tailCells++;
   }else if(d-Sup>=3*Z){
     diff=upf(D-Sup-Z,Z)-lof(d-Sup-Z,Z);pr=Z;
   }else if(d-Slo<=3*z){
     diff=upf(D-Slo-z,z);pr=z;
   }else{
     // kink u≥max(z,(d-Sup)/3); keep this endpoint as a rational.
     const zn=Math.max(3*z,d-Sup);
     diff=upf(2*zn+3*(D-d),zn); pr=zn/3; kink++;
   }
   if(diff<=0)continue; positives++;
   // diff normalized by 1/pr, at the same Qn scale; all needed integers fit.
   const rateN=diff*E, rateD=pr;
   const rn=rateN*(pr===fl(pr)?1:3), rd=pr===fl(pr)?rateD:Math.max(3*z,d-Sup);
   const rate=rn<2**52?qUp(rn,rd):Number(ceil(BigInt(diff)*BigInt(E)*(pr===fl(pr)?1n:3n),BigInt(rd)));
   const h123=qUp(h12*h1[k],1e6), mult=i===k?6:(i===j||j===k?2:1);
   const prod=rate*h123, den=mult*1e10;
   if(prod>=maxSafe){exactBig++; total+=Number(ceil(BigInt(rate)*BigInt(h123),BigInt(den)));}
   else total+=qUp(prod,den);
   cells++;
  }
 }
}
// F(D/rho)/rho, use the true lower argument at the directed table.
const j=fl(D*S/rho);
const first=Number(ceil(BigInt(FU[j])*BigInt(E)*100000n,BigInt(rho)));
const small=48000000; // .0000048 upper for z<.0175, derived explicitly in the proof.
const sum=first+total+small;
if(!Number.isSafeInteger(sum))throw Error('integral scale');
console.log(JSON.stringify({M,E,cells,tailCells,kink,positives,exactBig,first,total,small,sum,scale:1e13,value:sum/1e13}));
