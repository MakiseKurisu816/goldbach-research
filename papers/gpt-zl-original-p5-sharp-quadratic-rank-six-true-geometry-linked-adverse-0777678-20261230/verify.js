"use strict";
let I6lower,I6upper,IL,IU,VU;
{
"use strict";
// Every charged number is exact integer arithmetic. The finite grid uses
// safe IEEE integers below 2^53 and verifies quotient rounding by multiplication.
const P=10n**24n;
const floor=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d);
const ceil=(n,d)=>-floor(-n,d);
function dec(s){let [a,b=""]=s.split(".");return BigInt(a)*(P)+BigInt((b+"0".repeat(24)).slice(0,24));}
function lograt(a,b,K=64){a=BigInt(a);b=BigInt(b); const u=a-b,v=a+b; if(!(u>=0n&&u<v))throw Error("log domain");
let l=0n,h=0n;
for(let j=0;j<K;j++){let k=BigInt(2*j+1),n=2n*P*u**k,d=k*v**k;l+=floor(n,d);h+=ceil(n,d);}
let k=BigInt(2*K+1);
h+=ceil(2n*P*u**k*v*v,k*v**k*(v*v-u*u));return [l,h];}
function atanInv(a,K){let l=0n,h=0n;a=BigInt(a);
for(let j=0;j<K;j++){let k=BigInt(2*j+1),n=(j%2?-1n:1n)*P,d=k*a**k;l+=floor(n,d);h+=ceil(n,d);}
let k=BigInt(2*K+1),r=ceil(P,k*a**k);if(K%2)l-=r;else h+=r;return [l,h];}
let [pl,ph]=atanInv(5,44),[ql,qh]=atanInv(239,17);
const pi=[16n*pl-4n*qh,16n*ph-4n*ql],log2=lograt(2,1);
const K=200000n,zeta3=[0n,0n];
for(let n=1n;n<=K;n++){zeta3[0]+=P/n**3n;zeta3[1]+=ceil(P,n**3n);}
zeta3[0]+=floor(P,2n*(K+1n)**2n);zeta3[1]+=ceil(P,2n*K**2n);
const sq=[floor(pi[0]**2n,P),ceil(pi[1]**2n,P)],qu=[floor(sq[0]**2n,P),ceil(sq[1]**2n,P)];
const I=[floor(sq[0]*log2[0],3n*P)-ceil(3n*zeta3[1],2n)-ceil(qu[1],240n),
ceil(sq[1]*log2[1],3n*P)-floor(3n*zeta3[0],2n)-floor(qu[0],240n)];
if(!(I[0]>dec(".071406253900")&&I[1]<dec(".071406253910")))throw Error("I5");


let z5lo=0n,z5hi=0n,K5=20000n;
for(let n=1n;n<=K5;n++){z5lo+=P/n**5n;z5hi+=ceil(P,n**5n);}
z5lo+=floor(P,4n*(K5+1n)**4n);z5hi+=ceil(P,4n*K5**4n);
const I6lo=floor(15n*z5lo,16n)-ceil((12n*P+sq[1])*zeta3[1],8n*P)+floor((40n*sq[0]+qu[0])*log2[0],120n*P)-ceil(qu[1],240n);
const I6hi=ceil(15n*z5hi,16n)-floor((12n*P+sq[0])*zeta3[0],8n*P)+ceil((40n*sq[1]+qu[1])*log2[1],120n*P)-floor(qu[0],240n);
I6lower=I6lo; I6upper=I6hi; console.log("I6",String(I6lo),String(I6hi));}
{const Q=1000,S=1e9,M=1e12,PS=1e8;
const bigS=BigInt(S),cache=new Map(),ceil=(a,b)=>(a+b-1n)/b;
function logUp(a,b){if(a<=b)return 0;const key=String(a)+":"+b;if(cache.has(key))return cache.get(key);let A=BigInt(a),B=BigInt(b),k=0n;while(A>=2n*B){B*=2n;k++;}function tlog(a,b){let u=a-b,v=a+b,sum=0n;for(let j=0;j<18;j++){let h=BigInt(2*j+1);sum+=ceil(2n*bigS*u**h,h*v**h);}let h=37n;return sum+ceil(2n*bigS*u**h*v*v,h*v**h*(v*v-u*u));}let ans=Number(tlog(A,B)+k*tlog(2n,1n));cache.set(key,ans);return ans;}
function fl(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d<=0)throw Error("unsafe "+n);let v=Math.floor(n/d);while(v*d>n)v--;while((v+1)*d<=n)v++;if(!Number.isSafeInteger(v*d)||!Number.isSafeInteger((v+1)*d))throw Error('unsafe quotient product');return v;}
function ce(n,d){return -fl(-n,d)}
function cdf(x,y,w,up){if(w<0)return 0;if(w>=x+y)return PS;if(x===0||y===0)return (up?ce:fl)(w*PS,x+y);let s=Math.max(0,w)**2-Math.max(0,w-x)**2-Math.max(0,w-y)**2+Math.max(0,w-x-y)**2;return (up?ce:fl)(PS*s,2*x*y)}
let total=0,raw=0,cnt=0,special=0,sv=0,clip=0,clipCount=0;
for(let i=0;i<=fl(Q,6);i++)
for(let j=i;j<=fl(Q,5);j++)
for(let k=Math.max(1,j);k<=fl(Q,4);k++){
let H=i+j+k;if(H>Q/2)continue;
let mult=i===j&&j===k?6:(i===j||j===k?2:1);
if(j===0){
 let lo=Math.max(2*k,Q/2-(H+3)),hi=Math.min(Q/2,Q/2-H+2),e=Q/2-2;
 if(lo>hi||hi<2*k)continue;
 let v=ce(4*(M/S)*logUp(hi-k,k),mult*k*e*lo);total+=v;raw+=v;special++;sv+=v;continue;
}
let loW=Math.max(0,H+2*k-Q/2),hiW=Math.min(i+j+2,fl(H+3,2),Q/4);
let cell=0,max=0;
for(let l=loW;l<=hiW;l++){
 let lo=Math.max(2*k,Q/2-H-3+l),hi=Math.min(Q/2,Q/2-H+l+1),e=Math.max(Q/4,Q/2-l-1);
 if(lo>hi||hi<2*k)continue;
 let u=i===0?1:Math.max(0,Math.min(i,l+1,i+j+2-l)),de=(i===0?j:i*j);
 let n=4*(M/S)*logUp(hi-k,k),den=mult*k*e*lo;
 let v=ce(n*u,den*de),p=ce(n,den);
 cell+=v;max=Math.max(max,p);cnt++;
}
if(max>0){
 let pp=Math.min(PS,Math.max(0,cdf(i,j,hiW+1,true)-cdf(i+1,j+1,loW,false)));
 let upper=Number(ceil(BigInt(pp)*BigInt(max),BigInt(PS)));
 raw+=cell;
 if(upper<cell){clip+=cell-upper;clipCount++;}
 total+=Math.min(cell,upper);
}
}
const log=logUp(Q/2,1),tiny=ce(2*(M/S)*(log+S/2),(Q/2-3)*(Q-3));
if(total!==128183131388||tiny!==27101862||cnt!==49271007||special!==167||clip!==10315833030||clipCount!==100016)throw Error("negative upper grid"); IU=BigInt(total+tiny); console.log("negative upper",JSON.stringify({Q,total,raw,cnt,special,sv,clip,clipCount,tiny,IU:String(IU)}));}
{
const Q=600,P=10n**12n,S=10n**10n,cache=new Map();
const floor=(n,d)=>n/d;const ceil=(n,d)=>(n+d-1n)/d;
function logLow(a,b){if(a<=b)return 0n;let key=a+":"+b;if(cache.has(key))return cache.get(key);let A=BigInt(a),B=BigInt(b),k=0n;while(A>=2n*B){B*=2n;k++;}function tlog(a,b){let u=a-b,v=a+b,s=0n;for(let j=0;j<20;j++){let h=BigInt(2*j+1);s+=floor(2n*S*u**h,h*v**h);}return s;}let n=tlog(A,B)+k*tlog(2n,1n);cache.set(key,n);return n;}
let low=0n,cnt=0,non=0;
for(let i=1;i<=Q/6;i++)for(let j=i+1;j<=Q/5;j++)for(let k=j+1;k<=Q/4;k++){
 let H=i+j+k;if(H+3>Q/2)continue;
 let loW=Math.max(0,H+3+2*(k+1)-Q/2),hiW=Math.min(i+j-1,Math.floor(H/2)-1,Q/4-1);
 for(let l=loW;l<=hiW;l++){
  let cHi=Math.max(k+1,l+1),B0=Q/2-H-3+l,B1=Q/2-H+l+1,e=Q/2-l;
  if(B0<=2*cHi)continue;
  let T0=Math.max(0,Math.min(l,i,i+j-l-1)),T1=Math.max(0,l+1-k);
  let cub=0;
  for(let m=0;m<8;m++){let ss=(m&1?i:0)+(m&2?j:0)+(m&4?k:0),r=(m===1||m===2||m===4||m===7)?1:0,np=(m&1?1:0)+(m&2?1:0)+(m&4?1:0);let v=r?Math.max(0,l-ss-np):Math.max(0,l+1-ss);cub+=(r?-1:1)*v**3;}
  let score=(T0-T1)*Q*Q-2*cub;
  cnt++;if(score<=0)continue;
  let ln=logLow(B0-cHi,cHi);let den=BigInt(Q)**2n*BigInt(i+1)*BigInt(j+1)*BigInt(k+1)*BigInt(e)*BigInt(B1);
  low+=floor(4n*P*BigInt(score)*ln,S*den);non++;
 }
}
if(low!==74463996339n||cnt!==5152035||non!==4929830)throw Error("negative lower grid"); IL=low; console.log("negative lower",JSON.stringify({Q,cnt,non,IL:String(IL)}));}
{
const Q=2000,S=10n**20n,P=10n**24n,b=96,max=904;
const ceil=(n,d)=>(n+d-1n)/d;
function choose(n,k){let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n+1-i)/BigInt(i);return a;}
function fact(n){let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f;}
let logs=Array(max+1).fill(0n);
for(let i=b;i<=max;i++){let q=BigInt(i);logs[i]=ceil(S,q)-S/(2n*q*q)+ceil(S,3n*q**3n)-S/(4n*q**4n)+ceil(S,5n*q**5n)}
let old=Array(max+1).fill(0n);old[0]=1n;
let out=[],total=0n;
for(let k=1;k<=9;k++){
 let a=Array(max+1).fill(0n);
 for(let j=(k-1)*b;j<=max-b;j++){if(old[j]===0n)continue;for(let i=b;i+j<=max;i++)a[i+j]+=old[j]*logs[i]}
 old=a;
 if(k<3)continue;
 const r=2*k+2;
 let n=0n;
 for(let j=k*b;j<=max;j++){
  // D0=.4998; t+ = (j+k)/Q
  const resid=4998n*BigInt(Q)-10000n*BigInt(j+k);
  if(resid<=0n)throw Error("invalid strict residual");
  const u1=ceil(2n*1000n*P,3n*48n),u2=ceil(2n*10000n*BigInt(Q)*P,resid);
  n+=a[j]*(u1>u2?u1:u2);
 }
 const R=BigInt(r),numB=2n**BigInt(r-1)*(10n*R**2n+99n),denB=2n*R**5n;
 const lam=choose(r-1,k);
 const tick=ceil(n*numB,S**BigInt(k)*fact(k)*lam*denB);
 total+=tick;out.push({r,k,lam:String(lam),tick:String(tick)});
}
if(total!==577536439083212496118947n)throw Error("generic high V tariff"); VU=total; console.log("high V tariff",JSON.stringify({out,VU:String(VU)}));}

const P=10n**24n,Iscale=10n**12n,ceil=(a,b)=>(a+b-1n)/b;
if(I6lower!==123204735054622953700905n||I6upper!==123204735054623295979543n)throw Error("I6 ticks");
const negI=IU*(P/Iscale),posI=I6lower+IL*(P/Iscale);
const Kbase=6025189272164280613069972n,K=Kbase+VU;
const negative=ceil(K*negI,P),positive=posI*348357260110258535828328n/P;
if(negative!==846537003524813240006880n||positive!==68859337677753138526858n)throw Error("final rate");
console.log(JSON.stringify({K:String(K),negI:String(negI),posI:String(posI),negative:String(negative),positive:String(positive),negativeMinusPositive:String(negative-positive)}));
