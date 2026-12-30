// GPT and ZL: genuine rank-six minus receiving gain, two least marks + Richert fourth-factor count.
const Q=10n**10n, LS=10n**10n, S=10n**24n, G=2048, n=600, W=96;
const ceil=(a,b)=>(a+b-1n)/b;
function logmUp(i){
 if(i===G)return 0n;
 let u=BigInt(i-G),v=BigInt(i+G),a=0n;
 for(let j=1n;j<=19n;j+=2n)a+=ceil(2n*LS*u**j,j*v**j);
 a+=ceil(2n*LS*u**21n,21n*v**19n*(v*v-u*u));
 return a;
}
let logtab=Array.from({length:G+1},(_,i)=>logmUp(i+G)),log2=logtab[G];
function logUp(a,b){
 if(a<=b)return 0n;let k=0n;while(a>2*b){b*=2;k++}
 let m=Math.floor((a*G+b-1)/b);
 if(!Number.isSafeInteger(a*G+b)||m<G||m>2*G||m*b<a*G||(m-1)*b>=a*G)throw Error('log mantissa');
 return k*log2+logtab[m-G];
}
function bf(v){ // B(v/n) exact
 if(4*v<=n)return [1n,1n];
 let d=16n*BigInt(v)**3n;return [d-BigInt(4*v-n)**3n,d];
}
const NN=BigInt(n),R1=Q*4n*NN, R2=Q*14n*NN;
let gain=0n,oldtot=0n,newtot=0n,ct=0,ctg=0,hist=Array(10).fill(0);
for(let i=0;i<n/6;i++)for(let j=Math.max(1,i);j<n/3;j++){
 let vm=i+j,vp=vm+2;
 const zlo=n-vp,zhi=n-vm; // z_max ticks in 4n
 if(4*(j+1)>=zlo)break; // actual complete ordered x,y box reaches no below width
 let R=20*n-40*vp,Z=10*(n-vm),y=40*j;
 if(R<=Z||y>=Z)continue;
 ct++;
 let old=0n;
 for(let k=j+1;4*(k+1)<=zlo;k++){
   let vv=vm+k,ww=vp+k+1;
   const b=bf(ww),a=R1/BigInt(n-2*vv),c=R2/(25n*BigInt(k+1));
   old+=(a>c?a:c)*b[0]/b[1];
 }
 old/=NN;
 if(old<=0n)continue;
 let best=old,zbest=0;
 const [bn,bd]=bf(vm+j);
 for(let tt=1;tt<=9;tt++){
   let T=Z+(R-Z)*tt/10,den=4*T-40*(n-vm);
   if(!Number.isSafeInteger(T)||!(T>Z&&T<R&&den>0))throw Error('choice');
   let stp=T-y,Tw=T*W,Rw=R*W,yw=y*W,Zw=Z*W,sc=BigInt(40*n*W);
   let sum=0n;
   for(let l=0;l<W;l++){
     let wm=yw+l*stp,wp=wm+stp,rr=Rw-wp,zp=Math.min(wp,Zw);
     if(rr<=0||zp<yw)throw Error('layer');
     let a=ceil(2n*Q*BigInt(zp),BigInt(rr)),b=ceil(2n*Q,3n);
     let log=logUp(Math.min(3*zp,rr),3*yw);
     let layer=(a>b?a:b)+ceil(2n*Q*log,3n*LS);
     sum+=ceil(layer*BigInt(Tw-wm)*BigInt(stp),BigInt(wm)*sc);
   }
   let val=ceil(sum*40n*NN*bn,BigInt(den)*bd);
   if(val<best){best=val;zbest=tt}
 }
 let fac=i===j?2n:1n,den=Q*NN**2n*fac;
 oldtot+=96n*S*old/den;
 newtot+=96n*S*best/den;
 if(best<old){gain+=96n*S*(old-best)/den;ctg++;hist[zbest]++;}
}
console.log(JSON.stringify({n,W,ct,ctg,hist,gain:String(gain),oldtot:String(oldtot),newtot:String(newtot)}));
function check(a,b){if(a!==b)throw Error('receipt '+a+' != '+b);}
if(JSON.stringify(hist)!=='[0,124,348,519,782,1280,1658,480,308,55]')throw Error('per-threshold counts');
check(ct,5979);check(ctg,5554);check(gain,397230803618506666664817n);
check(oldtot,1347860778515346666664691n);check(newtot,950629974896839999998042n);
// Independent directed justification of e^{-gamma}>14/25.
const C=10n**12n;
function logLower(a,b){let s=0n,u=a-b,v=a+b;for(let j=1n;j<=31n;j+=2n)s+=2n*C*u**j/(j*v**j);return s;}
let Harm=0n;for(let i=1n;i<=1000n;i++)Harm+=ceil(C,i);
const log1000=9n*logLower(2n,1n)+logLower(125n,64n),Gupper=Harm-log1000,Llower=logLower(25n,14n);
check(Harm,7485470861093n);check(log1000,6907755278915n);check(Gupper,577715582178n);check(Llower,579818495247n);
if(Gupper>=Llower)throw Error('Euler bound');
const Kold=1431218837205105483132512n,Knew=Kold-gain,
  N6=39215545509305544458882n,NH=2222319293326606763602n,PH=4766314837506817781922n,
  J=5182668528344563744700n,Nminus=102182475896184246886934n;
const oldN0=100343270897891004374987n,oldAdapt=10272449756166130234797n,Vold=48847154111686639136950n,
  Wold=41867706871675077415684n,PP=70171345836721435762430n;
const newN0=oldN0+oldAdapt-gain*(N6+2n*NH)/S,
  newV=Vold-gain*PH/S-gain*J/S;
const adv=ceil(2n*(38n*Nminus+100n*newV),115n),pos=newN0+PP;
const final=[Knew,newN0,newV,Wold,adv,pos,36n*S-adv,36n*S+pos,adv+pos,322995477521110967013913n-adv-pos];
const ex=[1033988033586598816467695n,93272550639487493188925n,44895111454082339536156n,41867706871675077415684n,
  145607743121099744962072n,163443896476208928951355n,35854392256878900255037928n,36163443896476208928951355n,
  309051639597308673913427n,13943837923802293100486n];
if(!final.every((v,i)=>v===ex[i]))throw Error('coupled ledger');
console.log(JSON.stringify({EulerUpper:String(Gupper),negativeLogLower:String(Llower),K6:String(Knew),n0:String(newN0),Vnet:String(newV),Wnet:String(Wold),lowerDebit:String(adv),upperExtra:String(pos),requiredUpper:String(36n*S-adv),Supper:String(36n*S+pos),gap:String(adv+pos),improvement:String(ex[9])}));