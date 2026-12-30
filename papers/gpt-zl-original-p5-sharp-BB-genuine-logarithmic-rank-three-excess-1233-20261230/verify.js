"use strict";
const P=10n**24n,G=1000n;
const floor=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d),ceil=(n,d)=>-floor(-n,d);
function dec(s){let [a,b=""]=s.split(".");return BigInt(a)*P+BigInt((b+"0".repeat(24)).slice(0,24));}
function rawlog(a,b,K=72){const u=a-b,v=a+b;if(!(a>=b&&b>0n&&u<v))throw Error("log");let l=0n,h=0n;
for(let j=0;j<K;j++){const k=BigInt(2*j+1),n=2n*P*u**k,d=k*v**k;l+=floor(n,d);h+=ceil(n,d);}
const k=BigInt(2*K+1);h+=ceil(2n*P*u**k*v*v,k*v**k*(v*v-u*u));return [l,h];}
const L2=rawlog(2n,1n);
function lograt(a,b){let h=0n;while(a>=2n*b){b*=2n;h++;}let [l,u]=rawlog(a,b);return [l+h*L2[0],u+h*L2[1]];}
const d=22n, a=53n,l=214n,r=215n,b=477n;
const rootTest=(t)=>3n*G**2n-16n*t*G-8n*d*G+12n*t**2n+12n*t*d+4n*d**2n;
if(!(rootTest(l)>0n&&rootTest(r)<0n&&b+d<G/2n))throw Error("genuine hinge ordering");
const kceil=3n*226n*G**2n-8n*225n**2n*G+4n*226n**3n;
const kd=t=>3n*G**2n-16n*t*G+12n*t**2n;
if(!(kd(225n)>0n&&kd(226n)<0n&&kceil*25n<8n*G**3n))throw Error("peak bound");
const baseline=(u,v)=>floor(8n*P*(v-u),G)-ceil(4n*P*(v**2n-u**2n),G**2n)-2n*lograt(G-u,G-v)[1];
const A=3n*G**2n-8n*d*G+4n*d**2n, B=-(G**2n)+4n*d*G+4n*d**2n;
if(!(A>0n&&B<0n))throw Error("log directions");
const lob=baseline(a,l), hib=baseline(r,b)+floor(2n*d*(A*lograt(b,r)[0]+B*lograt(G-r,G-b)[1]-12n*(b-r)*G*P),G**3n);
const I=lob+hib;
const rate=dec(".790623311366969591985532");
const IE=dec(".026427321647023681741607")+dec(".006373953611615861372612");
const cost=ceil(16n*569n*IE,25n*53n);
const gross=floor(I*rate,P), net=gross-cost;
const minL=lograt(11000000n,1n)[0], credit=floor(net*minL,P);
const old=dec("1.470891994736157635267095"), newB2=dec("2.024138591173741961494408"), oldB2=dec("1.109661019084973006403275");
const smoothBase=dec("1.470891200736157635267095");
if(!(net>0n&&credit>dec("12")))throw Error("complete exact direction");
console.log(JSON.stringify({I:String(I),creditPerLog:String(net),creditAtMinimum:String(credit),
priorHardThreshold:String(credit+old),priorSmoothThreshold:String(credit+smoothBase),
revisedHardThreshold:String(credit+old+newB2-oldB2),revisedSmoothThreshold:String(credit+smoothBase+newB2-oldB2)}));
