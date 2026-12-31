"use strict";
// Normalized one-dimensional linear-sieve interval recurrence of the pinned director.
// Integer arithmetic only for all certified bounds.
const J=96000,S=10n**20n,bi=BigInt;
const up=(a,b)=>(a+b-1n)/b, min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const RR=up(5n*S,12n*bi(J)**3n), OO=up(S,6n*bi(J)**3n);
let a0=[],a1=[],o0=[],o1=[],b0=S,b1=S;
for(let i=0;i<=999400;i++){
 if(i<=J){a0[i]=a1[i]=S}else{
 let aa=a0[i-J-1]*bi(J)/bi(i-1),ab=a0[i-J]*bi(J)/bi(i),
     ba=up(a1[i-J-1]*bi(J),bi(i-1)),bb=up(a1[i-J]*bi(J),bi(i));
 a0[i]=max(0n,a0[i-1]-up(ba+bb,2n*bi(J))-RR);
 a1[i]=min(S,a1[i-1]-(aa+ab)/(2n*bi(J))+RR);
 }
 if(i<J){o0[i]=o1[i]=0n}else{
 if(i>2*J){b0=max(S,b0+(o0[i-J-1]+o0[i-J])/(2n*bi(J))-OO);
 b1+=up(o1[i-J-1]+o1[i-J],2n*bi(J))+OO;}
 o0[i]=b0*bi(J)/bi(i);o1[i]=min(S,up(b1*bi(J),bi(i)));
 }
}
const f=j=>max(0n,o0[j]-up(a1[j-J]*bi(J),bi(j)));
const F=j=>min(S,o1[j]+up(a1[j-J]*bi(J),bi(j)));
const gd=1000000n,B=48000n,C=164000n,H=499700n,Z=1000n,K=Number((C-B)/Z),Jb=bi(J);
if(C-B!==116n*Z||H+40n>=499800n||3n*C+500000n>=gd||3n*C>=H)throw Error('strict true levels');
const ix=t=>{let num=(H-t)*Jb;if(num<0n||num%B)throw Error('index');return Number(num/B)};
const ff=t=>{let i=ix(t);return i<=2*J?0n:f(i)};
const FF=t=>{let i=ix(t);return i<=3*J?up(2n*S*B,H-t):F(i)};
const cub=(x,y)=>-54n*(y-x)*gd**2n+72n*(y*y-x*x)*gd-32n*(y**3n-x**3n);
let nU=3n*gd**3n*FF(0n),nL=3n*gd**3n*ff(0n);
let parts=[nU,0n,0n,0n];
for(let i=0;i<K;i++){const x=B+Z*bi(i);nU+=cub(x,x+Z)*ff(x+Z);nL+=cub(x,x+Z)*FF(x+Z);parts[1]+=cub(x,x+Z)*ff(x+Z);}
function ck2(n){n=bi(n);return n<0n?0n:n+1n}function ck3(n){n=bi(n);return n<0n?0n:(n+1n)*(n+2n)/2n}
for(let u=0;u<2*K-1;u++){const t=2n*B+bi(u)*Z,j2=ck2(u)-2n*ck2(u-K)+ck2(u-2*K);let z=144n*Z**2n*(gd-t-Z)*j2;nU+=z*FF(t+2n*Z); nL+=z*ff(t+2n*Z);parts[2]+=z*FF(t+2n*Z)}
for(let u=0;u<3*K-2;u++){const t=3n*B+bi(u)*Z,j3=ck3(u)-3n*ck3(u-K)+3n*ck3(u-2*K)-ck3(u-3*K);let z=96n*Z**3n*j3;nU-=z*ff(t+3n*Z);nL-=z*FF(t+3n*Z);parts[3]-=z*ff(t+3n*Z)}
const denom=3n*gd**2n*B*S;
const T=10n**18n;
if(nL>nU||nU>=0n)throw Error('sign');
const lo=-up(-nL*T,denom),hi=-((-nU*T)/denom);
if(lo!==-1131023261565152419n||hi!==-871355113299804877n)throw Error('directed assertion');
console.log('common denominator',denom.toString());
console.log('lower numerator',nL.toString(),'upper numerator',nU.toString());
console.log('directed lower and upper in units of 1e-18 M',lo.toString(),hi.toString());
console.log('upper parts, common denominator',parts.map(x=>x.toString()).join(' '));