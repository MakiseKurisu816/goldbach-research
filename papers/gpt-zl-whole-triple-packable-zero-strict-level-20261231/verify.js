"use strict";
function verify(TP){
// Outward rational enclosures. All data grids store scaled integers.
// D is the reciprocal log-grid pitch. R is the reciprocal Dickman pitch.
const D=20000, R=80000, A=100000, RS=1e11, B=100000000n, Z=10n**15n;
const bi=BigInt, assert=(b,m)=>{if(!b)throw Error(m)}, ceil=(a,b)=>(a+b-1n)/b;
function divlo(a,b){let q=Math.floor(a/b);while(q*b>a)q--;while((q+1)*b<=a)q++;return q;}
const divhi=(a,b)=>{let q=divlo(a,b);return q+(q*b<a?1:0)};
const rhoN=12*R, rlo=new Float64Array(rhoN+1),rhi=new Float64Array(rhoN+1);
for(let i=0;i<=R;i++)rlo[i]=rhi[i]=RS;
for(let i=R+1;i<=rhoN;i++){rlo[i]=Math.max(0,rlo[i-1]-divhi(rhi[i-1-R],i-1));rhi[i]=rhi[i-1]-divlo(rlo[i-R],i);}
const zzlo=[],zzhi=[];let zl=Z,zu=Z,bd=bi(D),EL=Z+Z/bd+Z/(2n*bd*bd),
EU=Z+ceil(Z,bd)+ceil(Z,2n*bd*bd)+ceil(Z,bd**3n);
for(let i=0;i<=2*D+2;i++){zzlo[i]=zl;zzhi[i]=zu;zl=zl*EL/Z;zu=ceil(zu*EU,Z);}
function logbin(num,den){let i=0;while(zzhi[i+1]*den<num*Z)i++;assert(zzhi[i]*den<num*Z&&zzlo[i+1]*den>num*Z,"log bin unresolved");return i;}
const TQ=1000000n;const a=[0];for(let j=1;j<=4;j++)a[j]=logbin(3n**bi(j),2n**bi(j));const X0=logbin(1000n*TP,1000n*TP-499n*TQ),X1=logbin(1000n*TP,1000n*TP-501n*TQ);
const N=X1-a[1]+3,Hlo=new Int32Array(N+1),Hhi=new Int32Array(N+1),Klo=new Int32Array(N+1),Khi=new Int32Array(N+1);
function kernel(z,up,term){ // z is an EXACT rational numerator on grid 1/B
 const u=2n*z-3n*B;let arg=term===2?u-B:u;assert(arg>=0n,"negative Dickman argument");
 let ix=Number(up?arg*bi(R)/B:ceil(arg*bi(R),B));assert(ix<=rhoN,"Dickman range");
 let rr=bi(up?rhi[ix]:rlo[ix]);
 let n=bi(A)*rr,d=bi(RS);
 if(term===0){n*=z;d*=z-B}
 if(term===1){n*=z*B;d*=(z-B)**2n}
 if(term===2){n*=2n*z*z;d*=(z-B)*u}
 return Number(up?ceil(n,d):n/d);
}
for(let i=0;i<=N;i++){
 let z0=3n*B*zzlo[i]/(2n*Z),z1=ceil(3n*B*zzhi[i+1],2n*Z);
 Hlo[i]=kernel(z1,false,0);Hhi[i]=kernel(z0,true,0);
 Klo[i]=kernel(z1,false,1)+(z0>=2n*B?kernel(z1,false,2):0);
 Khi[i]=kernel(z0,true,1)+(z1>=2n*B?kernel(z0>=2n*B?z0:2n*B,true,2):0);
}
const H=[Hlo,Hhi],K=[Klo,Khi],G=[null,H],KD=[];
function conv(P,Q,i){
 let s0=0,s1=0,z0=0n,z1=0n;const flush=()=>{assert(Number.isSafeInteger(s0)&&Number.isSafeInteger(s1),"integer dot overflow");z0+=bi(s0);z1+=bi(s1);s0=s1=0;};
 for(let k=0;k<i;k++){
  let j=i-k,v0=Math.min(Q[0][j-1],Q[0][j]),v1=Math.max(Q[1][j-1],Q[1][j]);
  s0+=P[0][k]*v0;s1+=P[1][k]*v1;if((k&127)===127)flush();
 }
 s1+=P[1][i]*Q[1][0];flush();let d=bi(D)*bi(A);return [Number(z0/d),Number(ceil(z1,d))];
}
function arr(n){return [new Int32Array(n+1),new Int32Array(n+1)];}
for(let j=2;j<=3;j++){let n=X1-a[j+1]+2,Gj=arr(n);assert(G[j-1][0].length>n,"convolution grid size");for(let i=0;i<=n;i++){let t=conv(H,G[j-1],i);Gj[0][i]=t[0];Gj[1][i]=t[1];}G[j]=Gj;}
for(let j=2;j<=4;j++){let n=X1-a[j]+1,Kj=arr(n);for(let i=X0-a[j]-1;i<=n;i++){let t=conv(K,G[j-1],i);Kj[0][i]=t[0];Kj[1][i]=t[1];}KD[j]=Kj;}
function range(T,n){return [Math.min(T[0][n-1],T[0][n]),Math.max(T[1][n-1],T[1][n])];}
let lo=Infinity,hi=-Infinity,netlo=0n,nethi=0n;
// For t=theta(1-e^{-x}), -F(t)=min(P(2000(t-.499)),P(2000(.501-t))),
// P(v)=10v^3-15v^4+6v^5 on [0,1], extended to 0 and 1.
function profile(num,den,up){if(num<=0n)return 0n;if(num>=den)return bi(A);let n=bi(A)*num**3n*(10n*den**2n-15n*den*num+6n*num**2n),dd=den**5n;return up?ceil(n,dd):n/dd;}
const min=(a,b)=>a<b?a:b;const fw=(z,side,up)=>side===0?profile((2000n*TP-998n*TQ)*z-2000n*TP*Z,TQ*z,up):profile(2000n*TP*Z+(1002n*TQ-2000n*TP)*z,TQ*z,up);
for(let i=X0;i<=X1;i++){let t=range(K,i-a[1]),l=-t[1],u=-t[0];for(let j=2;j<=4;j++){let g=range(G[j-1],i-a[j]),k=range(KD[j],i-a[j]);l+=3*g[0]-k[1];u+=3*g[1]-k[0];}lo=Math.min(lo,l);hi=Math.max(hi,u);
 let jlo=min(fw(zzlo[i],0,false),fw(zzhi[i+1],1,false)),jhi=min(fw(zzhi[i+1],0,true),fw(zzlo[i],1,true));netlo+=(u<=0?jlo:jhi)*bi(-u);nethi+=(l<=0?jhi:jlo)*bi(-l);}
const den=TP*bi(A)**2n*bi(D),S=10n**18n;
const rawlo=netlo*TQ*S,rawhi=nethi*TQ*S;const flo=rawlo>=0n?rawlo/den:-ceil(-rawlo,den),fhi=rawhi>=0n?ceil(rawhi,den):-((-rawhi)/den);
console.log("mesh, cells, derivative enclosure",D,X0,X1,lo,hi,"/ "+A);
console.log("full .001 E3 intensity",String(flo),String(fhi),"per 10^18");
const expected=TP===597280n?[36091,36502,-5994,4497,55498322235802n,354216745512993n]:[36027,36437,-4563,5998,-323666690666020n,-26689808526658n];
for(const [i,v] of [X0,X1,lo,hi,flo,fhi].entries())assert(v===expected[i],"receipt mismatch");
}
verify(597280n); verify(597655n);
