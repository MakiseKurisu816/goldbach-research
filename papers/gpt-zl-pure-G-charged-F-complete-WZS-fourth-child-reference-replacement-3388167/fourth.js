'use strict';
// Exact directed evaluation of the complete WZS (4.4) reference scalar in M units.
// Exact shared-endpoint lower for the actual WZS (4.5) fourth child.
const M=Number(process.argv[2]||2000), E=96*125*M;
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

function vu(l,u){return ce(Math.min((E+u)/2,(32*E-34*l)/39,(57*E-96*l)/64,153*E/256));}
function wau(y,z){return ce(Math.min((66*E-34*z)/107,(153*E-96*z)/256,E-2*y));}
function up3(x,y,z,X,Y,Z,base){
 if(128*x>=25*E)return base;
 if(128*X>25*E)return E;
 let rc=Math.max(base,vu(y,Y),vu(x+y,X+Y),vu(x+y+z,X+Y+Z));
 let p=wau(y,z); if(2*p>=E+x)rc=Math.max(rc,p);
 p=wau(z,y); if(2*p>=E+x)rc=Math.max(rc,p);
 p=vu(x+z,X+Z); if(p>=x+2*y+z)rc=Math.max(rc,p);
 p=vu(y+z,Y+Z); if(p>=2*x+y+z)rc=Math.max(rc,p);
 return rc;
}
const e6=E/1000000;
if(!Number.isInteger(e6))throw Error('M must be a multiple of 250');
const cut4=22000*e6; // All omitted boxes are nonnegative gains.
const starts=[],ends=[],hh=[];
for(let l=cut4;l+step<=rho;l+=step){
 const u=l+step;
 starts.push(l); ends.push(u);
 hh.push(fl((u-l)*2e7/(u+l)));
}
const DT=new Int32Array(starts.length);
const prec=51*e6,margin=25*e6;
let total=0, count5=0, good=0, accepted=0, big=0, addOfOldOut=0, extra=0,maxD=0;
const LIMIT=2**52;
for(let i=3;i<starts.length;i++){
 const x=starts[i],X=ends[i],v1l=vb(x,X),v1u=vu(x,X);
 for(let j=2;j<i;j++){
   const y=starts[j],Y=ends[j],h12=fl(hh[i]*hh[j]/1000);
   for(let k=1;k<j;k++){
     const z=starts[k],Z=ends[k],L=x+y+z,U=X+Y+Z;
     const dl=low3(x,y,z,X,Y,Z,v1l),du=up3(x,y,z,X,Y,Z,v1u);
     if(dl<=U+2*Z+margin||du>ce(153*E/256))continue;
     count5++;
     DT.fill(0,0,k);
     const h123=fl(h12*hh[k]/100000),fp=Math.max(2*X,X+2*Y,X+Y+2*Z);
     // Selected lower-endpoint support with slot four in the actual chosen subset.
     for(let m=0;m<8;m++){
       let A=0,B=0,o=0,comp=0;
       if(m&1){A+=x;B+=X;}
       if(m&2){A+=y;B+=Y;}
       if(m&4){A+=z;B+=Z;}
       if(!(m&1)){comp=Math.max(comp,B+2*X);o+=X;}
       if(!(m&2)){comp=Math.max(comp,B+o+2*Y);o+=Y;}
       if(!(m&4)){comp=Math.max(comp,B+o+2*Z);}
       const cap=du+prec+1;
       const tmin=2*cap-E-A;
       const tmax=Math.min((32*E-39*cap)/34,(57*E-64*cap)/96)-B-step;
       const aa=Math.max(0,ce((tmin-cut4)/step)),bb=Math.min(k-1,fl((tmax-cut4)/step));
       for(let p=aa;p<=bb;p++){
         const u=starts[p],w=ends[p],d=vb(A+u,B+w)-prec;
         if(d>du && d>fp && d>U+2*w && d>comp+w && d>DT[p])DT[p]=d;
       }
     }
     // Genuine subsets omitting slot four, optional.
     for(let m=1;m<8;m++){
       let A=0,B=0,o=0,comp=0;
       if(m&1){A+=x;B+=X;}
       if(m&2){A+=y;B+=Y;}
       if(m&4){A+=z;B+=Z;}
       if(!(m&1)){comp=Math.max(comp,B+2*X);o+=X;}
       if(!(m&2)){comp=Math.max(comp,B+o+2*Y);o+=Y;}
       if(!(m&4)){comp=Math.max(comp,B+o+2*Z);}
       const d=vb(A,B)-prec;
       if(d<=Math.max(du,fp,comp))continue;
       const upper=Math.min(k-1,fl(((d-U-1)/2-step-cut4)/step));
       for(let p=0;p<=upper;p++){if(d>DT[p]){DT[p]=d;extra++;}}
     }
     for(let p=0;p<k;p++){
       const d=DT[p];if(!d)continue; accepted++;
       const u=starts[p],r0=du-L-u,r1=d-L-u;
       if(!(r0>u&&r1>r0))throw Error('physical index');
       const j0=qUp(r0*S,u),j1=fl(r1*S/u);
       const diff=(j0>=T?fL[T]:FL[j0])-(j1>=T?FU[T]:FU[j1]);
       if(diff<=0)continue;
       const rate=fl(diff*E/u),harm=fl(h123*hh[p]/1000);
       const val=rate*harm;
       let inc;
       if(val>=LIMIT){big++;inc=Number(BigInt(rate)*BigInt(harm)/1000000000000n);}
       else inc=fl(val/1e12);
       total+=inc;
       if(128*x>=25*E)addOfOldOut+=inc;
       if(inc>0)good++;
       maxD=Math.max(maxD,d);
     }
   }
 }
}
if(!Number.isSafeInteger(total))throw Error('ticks overflow');
console.log(JSON.stringify({M,E,count5,accepted,good,big,extra,addOfOldOut,maxD,total,scale:1e13,value:total/1e13}));
