"use strict";
const Q=10n**24n,S=10n**48n,E=1000000n,A=157330n,e=E-3n*A;
const ce=(a,b)=>(a+b-1n)/b;
const fl=(a,b)=>(a<0n?(a-b+1n):a)/b;
function isqrt(n){if(n<2n)return n;let z=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let w=(z+n/z)/2n;if(w>=z)return z;z=w;}}
function lrat(n,d){ // positive log(n/d), n>d>0
 const r=n-d,b=n+d;let lo=0n,hi=0n;
 for(let j=1n;j<=139n;j+=2n){const num=2n*S*r**j,den=j*b**j;lo+=num/den;hi+=ce(num,den);}
 hi+=ce(2n*S*r**141n*b*b,141n*b**141n*(b*b-r*r));
 return [lo,hi];
}
function arc(t,J,up){let v=0n;for(let j=0n;j<=J;j++){const k=2n*j+1n,d=k*t**k;
 if(j%2n===0n)v+=up?ce(S,d):S/d;else v-=up?S/d:ce(S,d);
}return v;}
const pl=16n*arc(5n,39n,false)-4n*arc(239n,20n,true);
const pu=16n*arc(5n,40n,true)-4n*arc(239n,19n,false);
function asin(){let l=0n,h=0n,B=1n;for(let j=0n;j<70n;j++){
 const k=2n*j+1n,n=S*B*e**k,d=4n**j*k*E**k;
 l+=n/d;h+=ce(n,d);B=B*(2n*j+2n)*(2n*j+1n)/((j+1n)**2n);
 }return [l,h+ce(S*e**141n*E*E,141n*E**141n*(E*E-e*e))];}
const as=asin(),p=x=>12n*x**4n-24n*E*x**3n+14n*E*E*x*x-2n*E**3n*x;
const P=p(E/2n)-p(A), LR=lrat(2n*(E-A),E);
const I2L=fl(P*S,E**4n)+2n*LR[0],I2U=ce(P*S,E**4n)+2n*LR[1];
const sqL=isqrt((E*E-e*e)*S*S/(E*E)),sqU=sqL+1n;
const r3L=isqrt(3n*S*S),r3U=r3L+1n,T=e*(5n*E*E-2n*e*e);
const zL=T*sqL/E**3n+3n*as[0]-ce(pu,2n),zU=ce(T*sqU,E**3n)+3n*as[1]-pl/2n;
const lower=(I2L+5n*zL*S/(18n*r3U))*Q/S;
const upper=ce((I2U+ce(5n*zU*S,18n*r3L))*Q,S);
if(lower!==1683348317120422326519134n||upper!==1683348317120422326519135n)throw Error("H angle bracket");
const D=562400n,L1=lrat(7n*D-E,E),L2=lrat(6n*A,E-A);
if(2n*E*L1[0]/D-4n*L2[1]<=3377n*S/1000n)throw Error("rough placed lower");
const C=499750n,d=C/2n-A;
const A3N=60n*Q*(E-C)*(3n*(C*C-(E-2n*C)**2n)*d-4n*d**3n), A3D=3n*E**4n;
if(A3N%A3D!==0n)throw Error('nonintegral A3 tick');
const A3=A3N/A3D;
if(A3!==662019384973581615000000n)throw Error("A3 boundary");
const N=50000n,i0=N*E/A,lo=[],hi=[];
for(let i=0n;i<=2n*N;i++){lo.push(Q);hi.push(Q);}
for(let i=2n*N;i<=i0;i++){lo.push(lo[Number(i)]+lo[Number(i-N)]/(i+1n-N));hi.push(hi[Number(i)]+ce(hi[Number(i+1n-N)],i-N));}
const x=lo[Number(i0)],y=hi[Number(i0+1n)],IHlo=1683347090285887548016949n,IHhi=upper;
if(IHlo>lower)throw Error("conservative H lower");
const root=3377n*IHlo/1000n,Bfour=3717755911803635716307513n;
const ls=(3377n*IHlo*(Q/1000n)-y*A3)/Q,us=ce(Bfour*IHhi-x*A3,Q);
const Pcap=3248121000000000000000000n;
const rough=fl(Pcap-root+ce((y-Q)*A3,Q),2n);
const outL=ls/2n-IHhi+A3,outU=ce(us,2n)-IHlo+A3;
const result=[i0,lower,upper,x,y,A3,ls,us,rough,outL,outU].map(String);
const expected="317803,1683348317120422326519134,1683348317120422326519135,3568645700191404629126424,3568705844366265082266477,662019384973581615000000,3322110675656461170092427,3895765525969821215032827,-368004530315021392546213,639726405681389873527078,926555057672604674499465";
if(result.join(",")!==expected)throw Error(result.join(","));
console.log(result.join("\n"));
const halfHlo=(3377n*(Q/1000n)-2n*Q)*IHlo/(2n*Q);
const halfHhi=ce((Bfour-2n*Q)*IHhi,2n*Q);
const halfTlo=(x-2n*Q)*A3/(2n*Q),halfThi=ce((y-2n*Q)*A3,2n*Q);
const split=[halfHlo,halfHhi,halfTlo,halfThi].map(String);
if(split.join(",")!=="1158984471661833576809669,1445790761679153390409367,519236930841083494412088,519256839145908924780405")throw Error(split.join(","));
console.log(split.join(" "));
