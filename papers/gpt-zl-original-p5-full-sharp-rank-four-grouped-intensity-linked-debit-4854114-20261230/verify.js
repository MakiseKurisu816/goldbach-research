"use strict";
const P=10n**24n, Dn=4998n, Nn=10000n, Hn=2000n, cn=3000n, xn=Dn-cn, qn=2500n;
const floor=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d),ceil=(n,d)=>-floor(-n,d);
const dec=s=>{const[a,b=""]=s.split(".");return BigInt(a)*P+BigInt((b+"0".repeat(24)).slice(0,24));};
function lograt(a,b,K=64){const u=a-b,v=a+b;if(!(u>=0n&&u<v))throw Error("log domain");let l=0n,h=0n;for(let j=0;j<K;j++){let k=BigInt(2*j+1),n=2n*P*u**k,d=k*v**k;l+=floor(n,d);h+=ceil(n,d);}let k=BigInt(2*K+1);h+=ceil(2n*P*u**k*v*v,k*v**k*(v*v-u*u));return [l,h];}
function atanInv(a,K){let l=0n,h=0n;for(let j=0;j<K;j++){let k=BigInt(2*j+1),n=(j%2?-1n:1n)*P,d=k*a**k;l+=floor(n,d);h+=ceil(n,d);}let k=BigInt(2*K+1),r=ceil(P,k*a**k);if(K%2)l-=r;else h+=r;return [l,h];}
let [pl,ph]=atanInv(5n,44),[ql,qh]=atanInv(239n,17);
const pi=[16n*pl-4n*qh,16n*ph-4n*ql],log2=lograt(2n,1n);
const K=200000n,zeta3=[0n,0n];
for(let n=1n;n<=K;n++){zeta3[0]+=P/n**3n;zeta3[1]+=ceil(P,n**3n);}
zeta3[0]+=floor(P,2n*(K+1n)**2n);zeta3[1]+=ceil(P,2n*K**2n);
const sq=[floor(pi[0]**2n,P),ceil(pi[1]**2n,P)];
const I=[2n*log2[0]+floor(sq[0]*(log2[0]-P/2n),6n*P)-ceil(3n*zeta3[1],4n),
         2n*log2[1]+ceil(sq[1]*(log2[1]-P/2n),6n*P)-floor(3n*zeta3[0],4n)];
if(!(I[0]>dec(".802466060968930")&&I[1]<dec(".802466060968940")))throw Error("I4");
// Complete marked V_- price on the actual rank-four score.
const la=lograt(Dn,Dn-Hn)[1],lc=lograt(cn,Dn-qn)[1];
const left=ceil(8n*log2[1]*la,P);
const cubic=ceil(8n*log2[1]*(2n*Hn*Nn-Hn**2n),2n*Nn**2n)
  +ceil(12n*Dn*(Nn-Dn)*la,Nn**2n)
  +ceil(12n*P*((2n*Dn-Nn)*Hn*2n-Dn**2n+(Dn-Hn)**2n),2n*Nn**2n);
const high=ceil(2n*P*(60n*xn*Nn**2n-24n*xn**2n*Nn+8n*xn**3n),9n*Nn**2n*cn)
  +ceil(2n*(20n*Nn**2n-16n*Dn*Nn+8n*Dn**2n)*lc,3n*Nn**2n)
  +ceil(32n*P*(Nn-Dn)*(cn-(Dn-qn)),3n*Nn**2n)
  +ceil(8n*P*(cn**2n-(Dn-qn)**2n),3n*Nn**2n);
const mk=left+cubic+high;
if(mk>=dec("14.674"))throw Error("high V mark");
// Extra quantitative description of the exact same pair-angle projection.
const Mmax=48,ml=[],mu=[];
let oddsL=0n,oddsU=0n;
for(let j=0;j<=Mmax;j++){const n=BigInt(2*j+1);oddsL+=floor(P,n);oddsU+=ceil(P,n);
ml.push(floor(oddsL,n*(n+1n)));mu.push(ceil(oddsU,n*(n+1n)));}
const JT=ceil(sq[1],12n)-ml.reduce((a,b)=>a+b,0n);
const G=20000n;
let err=0n,maxR=0n;
for(let ku=1n;ku<=G/2n;ku++){
  const kl=ku-1n, t1=G-ku,t0=G-kl;
  const sqa=ceil(P*ku**2n,t1**2n),sqb=floor(P*kl**2n,t0**2n);
  let ap=P,bp=P,J=0n,B=ceil(log2[1],2n);
  for(let j=0;j<=Mmax;j++){
    J+=ceil(ap*mu[j],P);
    if(j>0){const j2=BigInt(2*j);B-=floor(bp*ml[j],P*j2*(j2-1n));}
    ap=ceil(ap*sqa,P);bp=floor(bp*sqb,P);
  }
  J+=ceil(ap*JT,P);
  const f=ceil(8n*ku*G*J,3n*t1**2n)+ceil(8n*ku*B,G);
  const d=floor(P*G,t0)+floor(4n*P*kl,G);
  if(f>d)err+=ceil(f-d,G);
  if(ku<=8800n&&f>d)throw Error("left group dominance");
  if(ku>=8800n&&f-d>maxR)maxR=f-d;
}
if(err>=dec(".024"))throw Error("group positive projection upper");
const K0=dec("6.025189272164280613069972"), Vm=dec(".001301840794428403588543");
const cap=ceil(K0*I[1],P)+ceil(dec("14.674")*Vm,P);
console.log(JSON.stringify({I:I.map(String),marks:[left,cubic,high,mk].map(String),positiveGroupMass:String(err),cap:String(cap)}));
