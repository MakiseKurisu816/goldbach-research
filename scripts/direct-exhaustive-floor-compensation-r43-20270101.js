'use strict';
// GPT and ZL. Exact exhaustive marked source floor compensation; original raw walls only.
const S=10000n,Q=10n**24n,ceil=(a,b)=>(a+b-1n)/b;
const factorial=[1n];for(let i=1n;i<=2499n;i++)factorial.push(factorial.at(-1)*i);
const upperNum=5000n,upperDen=factorial[2499];if(upperNum*Q>=upperDen)throw Error('small-floor upper');
function sign(v){const u=BigInt(Math.ceil(6000/v));return 3n*upperDen>50n*upperNum*(2n*u)**(2n*u-2n);}
if(!sign(6)||sign(5))throw Error('sign threshold');
const lowerCache=new Map;
function fullLower(v){
 if(lowerCache.has(v))return lowerCache.get(v);let L=0n;
 for(let t=v;t<5000;t++){
  let j=Math.max(0,Math.ceil(2*(10000-t-3*v)/v));if(j+4>2499)continue;
  let x=BigInt(t),P=3n*x*S**3n+x*x*S*S+x**3n*S+x**4n;
  L+=Q*P*72n/(10n*S**5n*factorial[j+4]);
 }
 const r=L>0n?L-1n:0n;lowerCache.set(v,r);return r;
}
function logBounds(p,q){
 if(p<q||q<=0n)throw Error('bad ratio');if(p===q)return [0n,0n];
 const a=p-q,d=p+q;let num=a,den=d,L=0n,U=0n;
 for(let k=1n;k<=39n;k+=2n){L+=2n*Q*num/(k*den);U+=ceil(2n*Q*num,k*den);num*=a*a;den*=d*d;}
 U+=ceil(2n*Q*num*d*d,41n*den*(d*d-a*a));return [L,U];
}
function macroLower(i,j){let h=BigInt(j-i),d=BigInt(j+i),r=0n;for(let p=1n;p<=7n;p+=2n)r+=2n*Q*h**p/(p*d**p);return r;}
function cap(t1,t2,w){return Math.min(2475,Math.floor((9998-t2-2*w)/2),Math.floor((32*(19998-t1-5*t2-2*w)-70000)/32),Math.floor((16*(19998-t1)-73*t2-39*w)/23));}
function union(bins){
 const all=(1<<bins.length)-1,ss=new Int32Array(all+1),marks=[];
 for(let q=1;q<=all;q++){const bb=q&-q;ss[q]=ss[q^bb]+bins[31-Math.clz32(bb)][1];}
 for(let a=0;a<=all;a++){
  const t1=ss[a],l=t1+2;if(l>=2475)continue;const rem=all^a;let bestV=0,bbest=0;
  for(let b=rem;;b=(b-1)&rem){const c=rem^b,t2=ss[b],w=ss[c]+11,v=cap(t1,t2,w);if(v>l){if(!b||!c)throw Error('invalid empty');if(v>bestV){bestV=v;bbest=b;}}if(!b)break;}
  if(bestV>l){const t2=ss[bbest],w=ss[rem^bbest]+11,v=bestV;
   if(l-t1<2||10000-2*v-t2-2*w<2||32*(20000-v-t1-5*t2-2*w)-70000<64||16*(20000-t1)-23*v-73*t2-39*w<32)throw Error('bad margin');marks.push([l,v]);}
 }
 marks.sort((x,y)=>x[0]-y[0]||x[1]-y[1]);const U=[];
 for(let [l,v] of marks){const p=U.at(-1);if(p&&l<=p[1])p[1]=Math.max(p[1],v);else U.push([l,v]);}
 return U;
}
function evenBank(k,H){
 let initial=0,excluded=0,count=0,countSign=0,countDirected=0,total=0n,maxV=0,minV=10000;
 const patterns=[[[1930,1940],[4000,4010]],[[1948,1949],[4021,4022]],[[1850,1860],[3890,3900]]],overlap=(a,I)=>a<=I[1]&&a+H>=I[0];
 function rec(xs,E){
  if(xs.length<k){for(let i=xs.length?xs.at(-1)+H:H;i<4500;i+=H){if(E+i+(k-xs.length)*H+11>6000)break;rec([...xs,i],E+i);}return;}
  if(E<5250||E+k*H+11>6000)return;initial++;
  const bins=xs.map(x=>[x,x+H]),U=union(bins);if(!U.length)return;
  if(k===2&&patterns.some(P=>overlap(xs[0],P[0])&&overlap(xs[1],P[1]))){excluded++;return;}
  count++;if(U[0][0]!==2||U[0][1]<6)throw Error('not strict initial contiguous floor');
  const v=U[0][1];countSign++;maxV=Math.max(maxV,v);minV=Math.min(minV,v);
  let I=fullLower(v);if(!I)return;countDirected++;for(let [i,j] of bins)I=I*macroLower(i,j)/Q;total+=I;
 }rec([],0);
 console.log({k,initial,excluded,count,countSign,countDirected,total:total.toString(),minV,maxV});
 const expected={2:[439,5,209,209,38,'19401722614'],4:[86829,0,64173,64173,17419,'36077170527425940351'],6:[1540,0,1316,1316,0,'0']};
 if([initial,excluded,count,countSign,countDirected,total.toString()].join('/')!==expected[k].join('/'))throw Error('even receipt');
 return total;
}
const even=evenBank(2,50)+evenBank(4,50)+evenBank(6,100);
if(even!==36077170546827662965n)throw Error('even total');
const xs=[50,350,950,1900,2000],bins=xs.map(x=>[x,x+50]),U=union(bins);
if(U.length!==1||U[0][0]!==2||U[0][1]!==2475)throw Error('odd physical box union');
const N=100000n,beta=24750n,[l2]=logBounds(2n,1n);
function integrand(T){
 const pu=N-T-beta,qu=beta;if(pu<qu)throw Error('u<1');
 const [lu,uu]=logBounds(pu,qu);let rhoL=Q-uu,rhoU;
 if(pu<=2n*qu)rhoU=Q-lu;
 else {const [_,logUM]=logBounds(pu-qu,qu),[logLHalf]=logBounds(pu,2n*qu);const factor=Q-logUM;if(factor<0n)throw Error('bad factor');rhoU=Q-l2-factor*logLHalf/Q;}
 if(rhoL<=0n||rhoU<rhoL)throw Error('rho bounds');
 let HLo=Q,HHi=Q;if(T>=2n*beta){const [a,b]=logBounds(T-beta,beta);HLo+=a;HHi+=b;}
 const den=N*(N-T),num=3n*T*N-2n*T*T,DLo=Q*num/den,DHi=ceil(Q*num,den);
 const lo=(DLo*HLo/Q)*rhoL/Q,hi=ceil(ceil(DHi*HHi,Q)*rhoU,Q);if(hi<lo)throw Error('integrand bounds');return [lo,hi];
}
let L=0n,H=0n,prior=integrand(beta);
for(let T=beta;T<50000n;T++){const cur=integrand(T+1n);L+=prior[0]/N;H+=ceil(cur[1],N);prior=cur;}
const fullL=L-1n,fullU=H;
if(L!==221751363108444873245093n||H!==221771205581498241547062n)throw Error('full-source receipt');
const xi=2n,betaTick=2475n,A=4950n;
const [gLogL,gLogU]=logBounds(S-xi,S-betaTick),pol=(betaTick*betaTick-xi*xi)-(betaTick-xi)*S;
const floorSigned=(a,b)=>a>=0n?a/b:-ceil(-a,b),ceilSigned=(a,b)=>-floorSigned(-a,b);
const i2L=gLogL+floorSigned(Q*pol,S*S),i2U=gLogU+ceilSigned(Q*pol,S*S);
const i3L=Q*3n*(A-2n*xi)**2n/(2n*S*S),i3U=ceil(Q*3n*(A-2n*xi)**2n,2n*S*S);
const B=3n*xi,T=A-B,C=S-B,[jlogL,jlogU]=logBounds(C,S-A),sub=Q*(T*T+2n*C*T),den=2n*S*S;
const jL=(2n*C*C*jlogL-sub)/den,jU=ceil(2n*C*C*jlogU-sub,den);
const gL=i2L+i3L-jU,gU=i2U+i3U-jL;
if(gL!==399595452990455005817397n||gU!==399595452990455005818276n)throw Error('giant source receipt');
function wall(lo,hi){for(let x of xs){const [l,h]=logBounds(BigInt(x+50),BigInt(x));lo=lo*l/Q;hi=ceil(hi*h,Q);}return [lo,hi];}
const full=wall(fullL,fullU),giant=wall(gL,gU),comp=wall(fullL+gL,fullU+gU);
console.log('full source magnitude',fullL.toString(),fullU.toString(),'giant',gL.toString(),gU.toString(),'nongiant complement',(fullL+gL).toString(),(fullU+gU).toString());
console.log('full raw adverse',full.map(String),'giant raw negative',giant.map(String),'nongiant raw debit',comp.map(String));
if(full.join('/')!=='675252906286960689/675313328407525763'||giant.join('/')!=='1216804204440913141/1216804204440913142'||comp.join('/')!=='1892057110727873830/1892117532848438904')throw Error('wall receipt');
