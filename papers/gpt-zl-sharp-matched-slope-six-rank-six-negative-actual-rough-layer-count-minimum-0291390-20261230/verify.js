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

// Actual rough layer upper with independent linear Richert or integer-count threshold.
const W2=48;
function logmLo(i){if(i===G)return 0n;let u=BigInt(i-G),v=BigInt(i+G),a=0n;
for(let j=1n;j<=19n;j+=2n)a+=2n*LS*u**j/(j*v**j);
return a;}
const loglo=Array.from({length:G+1},(_,i)=>logmLo(i+G));
function logLow(a,b){if(a<=b)return 0n;let k=0n;while(a>2*b){b*=2;k++}
let m=Math.floor(a*G/b);if(!Number.isSafeInteger(a*G+b)||m<G||m>2*G||m*b>a*G||(m+1)*b<=a*G)throw Error('log lower mantissa');return k*loglo[G]+loglo[m-G];}
function max(a,b){return a>b?a:b}
function min(a,b){return a<b?a:b}
function richD(r,t,T,s,sc,c){
  let e=Math.max(t,Math.min(T,r-3*t)),a=0n,b=0n;
  const tb=BigInt(t),rb=BigInt(r),Tb=BigInt(T);
  if(e>t){let lu=logUp(e,t);
    if(c>0) a=ceil(2n*Q*sc*lu,3n*tb*LS);
    else a=ceil(2n*Q*max(0n,Tb*lu-LS*BigInt(e-t)),3n*tb*LS);
  }
  if(e<T){let lu=logUp(T,e);
    if(c>0)b=ceil(2n*Q*sc*(lu+logUp(r-e,r-T)),rb*LS);
    else b=ceil(2n*Q*max(0n,Tb*lu-BigInt(r-T)*logLow(r-e,r-T)),rb*LS);
  }
  return c>0?ceil(a+b,BigInt(c)):ceil((a+b)*sc,BigInt(4*T-s));
}
function rate(r,t,z,s,sc){
 let out=max(ceil(2n*Q*sc,BigInt(r)),ceil(2n*Q*sc,3n*BigInt(t)));
 for(let h=1;h<16;h++){let T=z+Math.floor((r-z)*h/16);if(T<=z||T>=r||T<=t)continue;out=min(out,richD(r,t,T,s,sc,0));}
 for(let c=1;c<=4;c++){
   // (5-c)T+(c-1)t>s is sufficient for >=c actual marks u<T.
   let T=Math.floor((s-(c-1)*t)/(5-c))+1;
   if(T<=t)T=t+1;
   if(T>=r)continue;
   if((5-c)*T+(c-1)*t<=s)throw Error('bad occupancy');
   out=min(out,richD(r,t,T,s,sc,c));
 }
 return out;
}
function fval(v,t,sc){
 let w=v+BigInt(t);if(4n*w<=sc)return [BigInt(t),sc];
 let d=16n*w**3n,num=d-(4n*w-sc)**3n;
 return [BigInt(t)*num,sc*d];
}
function layered(vm,R,Z,y){
 let step=Z-y,sc=BigInt(40*n*W2),v=BigInt(40*vm*W2),r=R*W2,z=Z*W2,s=40*(n-vm)*W2;
 let t0=y*W2,[fa,fb]=fval(v,t0,sc),q0=rate(r,t0,z,s,sc),sum=ceil(q0*fa,fb);
 for(let k=0;k<W2;k++){
   let t=t0+k*step,tp=t+step,rr=k===0?q0:rate(r,t,z,s,sc),[ga,gb]=fval(v,tp,sc);
   let delta=ga*fb-fa*gb;if(delta<0n)throw Error('nonmonotone f');
   sum+=ceil(rr*delta,gb*fb);fa=ga;fb=gb;
 }
 return sum;
}

const NN=BigInt(n),R1=Q*4n*NN, R2=Q*14n*NN;
let gain=0n,oldtot=0n,newtot=0n,ct=0,ctg=0,hist=Array(10).fill(0),gc=0n,extra=0n,ctextra=0,newTotal=0n;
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
 const lay=layered(vm,R,Z,y);if(lay<best){extra+=96n*S*(best-lay)/den;ctextra++;best=lay;}
 newTotal+=96n*S*best/den;
}
console.log(JSON.stringify({n,W,ct,ctg,hist,gain:String(gain),oldtot:String(oldtot),newtot:String(newtot),W2,extra:String(extra),ctextra,newTotal:String(newTotal),totalGain:String(gain+extra),Knew:String(1431218837205105483132512n-gain-extra)}));
if(ct!==5979||ctg!==5554||ctextra!==5627||JSON.stringify(hist)!=='[0,124,348,519,782,1280,1658,480,308,55]'||
gain!==397230803618506666664817n||extra!==88970171841359999998100n||
oldtot!==1347860778515346666664691n||newtot!==950629974896839999998042n||newTotal!==861659803055479999998049n)throw Error('full integral receipts');
const tg=gain+extra,Knew=1431218837205105483132512n-tg;
const N6=39215545509305544458882n,NH=2222319293326606763602n,PH=4766314837506817781922n,
  J=5182668528344563744700n,oldN=100343270897891004374987n,restore=10272449756166130234797n,
  oldV=45425543104335495755021n,Wnew=34638267092073390898090n,
  NE=102182475896184246886934n,PE=102182475896196246608185n;
const d0=tg*(N6+2n*NH)/S,d1=tg*PH/S,d2=tg*J/S,nnew=oldN+restore-d0,Vnew=oldV-d1-d2;
const adv=ceil(2n*(38n*NE+100n*Vnew),115n),pp=ceil(38n*PE+100n*Wnew,115n),pos=nnew+pp;
const ledger=[tg,Knew,d0,d1,d2,nnew,Vnew,Wnew,adv,pp,pos,36n*S-adv,36n*S+pos,adv+pos];
const ex=[486200975459866666662917n,945017861745238816469595n,21227624096212505018721n,2317386923344650691308n,
2519818493966278529171n,89388096557844629591063n,40588337687024566534542n,34638267092073390898090n,
138117701787086226698395n,63884876463154751834088n,153272973020999381425151n,35861882298212913773301605n,
36153272973020999381425151n,291390674808085608123546n];
if(!ledger.every((v,i)=>v===ex[i]))throw Error('ledger');
console.log(JSON.stringify(ledger.map(String)));
