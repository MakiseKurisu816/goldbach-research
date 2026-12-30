"use strict";
const X=10n**24n,B=BigInt,G=300,M=12*G,IS=B(G)**2n;
const max=(...a)=>Math.max(...a),min=(...a)=>Math.min(...a);
const up=(n,d)=>{if(d<=0n)throw Error("den");return n>=0n?(n+d-1n)/d:n/d};
const dn=(n,d)=>{if(d<=0n)throw Error("den");return n>=0n?n/d:-up(-n,d)};
function logb(a,b){
 if(a<b){let [l,h]=logb(b,a);return [-h,-l]}
 if(a===b)return [0n,0n];
 let n=a-b,d=a+b,p=n,q=d,l=0n,h=0n;
 for(let i=0n;i<160n;i++){l+=dn(2n*X*p,q*(2n*i+1n));h+=up(2n*X*p,q*(2n*i+1n));p*=n*n;q*=d*d}
 h+=up(2n*X*p*d*d,q*321n*(d*d-n*n));return[l,h];
}
function cdf(a,x,y,upper){
 if(a<=0)return 0n;
 if(x+y<=a)return X;
 if(!x||!y)return (upper?up:dn)(X*B(a),B(x+y));
 const p=z=>B(max(0,z))**2n;
 const a0=p(a)-p(a-x)-p(a-y)+p(a-x-y);
 return (upper?up:dn)(a0*X,2n*B(x)*B(y));
}
function even(D,k){
 if(4*D<=9*k)return 100;
 if(2*D<=5*k)return 163;
 if(4*D<=11*k)return 204;
 if(D<=3*k)return 232;
 return 284;
}
for(const [a,b,c,d] of [[5,4,225,1000],[3,2,815,2000],[7,4,561,1000],[2,1,696,1000]])if(logb(B(a),B(b))[1]>up(X*B(c),B(d)))throw Error("density rate");
// Positive left-endpoint comparison for (sF)' and (sf)' on the delay mesh.
// The denominator is a lower endpoint; H,K are increasing.
const JM=10000, HT=[2n*X], KT=[0n];
for(let j=1;j<=12*JM;j++){
 const p=j-JM;
 HT[j]=HT[j-1]+(j<=3*JM?0n:up(KT[p],B(p-1)));
 KT[j]=KT[j-1]+(j<=2*JM?0n:up(HT[p],B(p-1)));
}

function run(BAND){
const [al,ah,r0,q0,d0,T0]=BAND.map(B);
const minBig=(a,b)=>a<b?a:b;
const b2=up(logb(5000n-q0,q0)[1]*10000n,r0);
const b3=5000n>3n*q0?up(X*(5000n-3n*q0)**2n*10000n,12n*q0**3n):0n;
function BadNorm(i,kk){
 let s1=up(X*B(i+1),2n*B(G)), L=5000n*2n*B(G)-10000n*B(i)-r0*2n*B(G);
 if(L<=0n)return 0n;
 let R=up(X*L*B(M),10000n*2n*B(G)*B(kk)),J=up(R,3n)+up(98613n*s1,1000000n);
 let ans=up(J*10000n,r0)+up(b2*(s1+up(284n*R,1000n)),X);
 let L3=5000n*2n*B(G)-10000n*B(i)-3n*q0*2n*B(G);
 if(L3>0n){let R3=up(X*L3*B(M),10000n*2n*B(G)*B(kk)),J3=up(R3,3n)+up(98613n*s1,1000000n);ans+=up(b3*J3,X)}
 return ans;
}

function fRateNew(r,cut){let p=Number(up(B(JM)*r,cut));if(p>=HT.length)return maxBig(up(2n*X,3n*cut),up(2n*X,r));return up(HT[p],r)}
const maxBig=(a,b)=>a>b?a:b;
function isGood(i,marks,R){
  // all true explicitly frozen marks fit q-min; actual remainder gap >T0.
  return B(marks*(i+1))*10000n<=q0*B(M*2*G) && B(max(0,R)*i)*10000n>=T0*B(M*2*G);
}
function Plus(i){return (d0-5000n)*B(M*2*G)/(10000n*B(i+1));}
function high(mode){
 let ct=0, zc=0,nd=0,opened=0,slabs=0,sum=0n;
 for(let i=0;i<G;i++){
  const D=i?Number(up(B(M*(G-i)),B(i))):1e9, isM=mode==="M",step=isM?8:6;
  for(let j=0;j<G;j++){
   const u0=step*j,u1=u0+step;
   let klo,khi,cut,lo,wm,mark=0;
   if(mode==="C"){
    const l=max(u0,M/3-u1,M-u1-D),h=min((2*M-u0)/3,D/2,M-u0);
    if(h<l)continue;
    klo=max(l,(M-u1-h)/2);khi=min(D/2,M,2*(u1+h)-l,2*M-u0-2*l);
    if(khi<klo)continue;
    cut=l;lo=M-u1;mark=u1;
    const zl=Math.floor(max(l,M-u1-h-khi)), zw=Math.ceil(min(2*(u1+h),2*M-u0-l,2*khi));
    const F=cdf(M-Math.floor(klo),u0,Math.floor(l),true)-
            cdf(M-zw,u1,Math.ceil(h),false)-X+cdf(M-zl,u0,Math.floor(l),true);
    const a=X*B(Math.ceil(min(h,max(0,2*M-u0-2*l-klo))));
    const bb=B(Math.ceil(h))*(F>0n?F:0n);
    wm=a<bb?a:bb;
   }else if(mode==="M"){
    const l=max(u0/2,(M-3*u1)/3,M-u1-D/2,2*u0-D/2,2*u0-M);
    const h=min(M-u0/2,D/2);
    if(h<l)continue;
    klo=max(l,(M-u1)/2,M-u1-h,2*u0-h,u0);khi=min(D/2,M,2*(u1+h),2*M-u0-l);
    if(khi<klo)continue;
    cut=l;lo=M-u1;mark=Math.ceil(h);
    const DD=Math.ceil(max(0,2*M-u0-l-klo));
    const num=u0===0?1:min(u0,2*DD),den=u0||1;
    wm=up(X*B(u1)*B(num),2n*B(den));
   }else{
    klo=max(2*u0,M-u1);khi=min(M,2*M-u0,D/2);
    if(khi<klo)continue;
    cut=klo;lo=M-u1;mark=u1;wm=up(X*B(u1),4n);
   }
   ct++;if(!wm){zc++;continue;}
   const rr=Math.floor(min(lo,3*cut)),kk=Math.floor(klo);
   if(rr<=0||kk<=0)throw Error("bad denom");
   const old=up(16n*wm*B(M)*B(even(D,kk)),1000n*B(rr)*B(kk)*IS*(isM?3n:4n));
   const rb=B(Math.floor(lo)),cb=B(Math.floor(cut)),si=Number(up(B(JM)*rb,cb));
   if(si>=HT.length)throw Error("extend H table");
   
   let Aall=up(X*B(M)*B(even(D,kk)),1000n*B(kk));
   let bnorm=minBig(Aall,BadNorm(i,kk));
   let oldRate=minBig(up(HT[si],rb),up(2n*X,B(rr)));
   let newRate=oldRate;
   if(isGood(i,mark,Math.floor(lo))) newRate=minBig(oldRate,fRateNew(rb+Plus(i),cb));
   let mix=Aall*newRate+bnorm*(oldRate-newRate);
   let better=up(8n*wm*mix,X*X*IS*(isM?3n:4n));

   if(mode==="C"){
    let open=0n;
    const UStep=60;
    for(let yy0=0;yy0<M;yy0+=UStep){
      const ll=max(yy0,u0,M/3-u1,M-u1-D),hh=min(yy0+UStep,(2*M-u0)/3,D/2,M-u0);
      if(hh<ll)continue;
      const kl=max(ll,(M-u1-hh)/2),ku=min(D/2,M,2*(u1+hh)-ll,2*M-u0-2*ll);
      if(ku<kl)continue;
      const zl=Math.floor(max(ll,M-u1-hh-ku)),zw=Math.ceil(min(2*(u1+hh),2*M-u0-ll,2*ku));
      const F=cdf(M-Math.floor(kl),u0,Math.floor(ll),true)-cdf(M-zw,u1,Math.ceil(hh),false)-X+cdf(M-zl,u0,Math.floor(ll),true);
      const Ku=up(X*B(Math.ceil(max(0,2*M-u0-2*ll-kl))),B(Math.floor(ll)));
      let ku0=F<Ku?F:Ku;ku0=ku0<X?ku0:X; if(ku0<=0n)continue;
      const ro0=B(Math.floor(M-u1-hh)),ro1=B(Math.ceil(M-u0-ll));
      const s0=Number(up(B(JM)*ro1,B(zl)));
      const Hz=s0<=3*JM?2n*X:HT[s0];
      if(!Hz)throw Error("delay too far");
      const a=up(2n*X,B(Math.floor(ll))), rhs=ro0>0n?up(ku0,ro0):a;
      const kR=a<rhs?a:rhs;
      const width=B(Math.ceil(hh)-Math.floor(ll)); if(width<=0n)continue; slabs++;
      
      let AA=up(X*B(M)*B(even(D,Math.floor(kl))),1000n*B(Math.floor(kl)));
      let bb=minBig(AA,BadNorm(i,Math.floor(kl)));
      let Uold=up(kR*Hz,X);
      let Unew=Uold;
      if(isGood(i,Math.ceil(hh),Number(ro0))) {
       let R0=B(max(0,Number(ro0)))+Plus(i), cut0=B(zl);
       Unew=minBig(Uold,up(ku0*fRateNew(R0,cut0),X));
      }
      open+=up(8n*width*(AA*Unew+bb*(Uold-Unew)),X*IS*4n);

    }
    if(open<better){better=open;opened++;}
   }
   if(better<old)nd++;
   sum+=better<old?better:old;
  }
 }
 return {mode,ct,zc,nd,opened,slabs,sum};
}
const hs=[high("C"),high("M"),high("H")], oldUnit=64573359380082739829618n,hi=oldUnit+hs.reduce((s,x)=>s+x.sum,0n);
const receipts={
4100:[423310693344297946182524n,419326445088578124375677n,30953432709154012782448n,938163930522112823170267n],
4170:[397302571595048083274541n,428971558408621068307481n,30441037962263718428296n,921288527346015609839936n],
4270:[389422859078316063973617n,428055651976477535007873n,29276725855384418176009n,911328596290260756987117n],
3950:[530546883171991484444010n,431233576981654168790874n,35168763068078228828194n,1061522582601806621892696n],
3750:[638582037179606146522184n,461192671247151296655020n,40938007771059931420807n,1205286075577900114427629n],
3650:[669939722801616576821593n,472872359357420855353355n,42997050389446110513836n,1250382491928566282518402n]};
const e=receipts[BAND[0]];if(!e||hi!==e[3]||hs.some((v,i)=>v.sum!==e[i]))throw Error("rates");
console.log(JSON.stringify({BAND:BAND.map(String),hs,hi},(k,v)=>typeof v==="bigint"?String(v):v));return hi;}

const bands=[[4100,4284,4099,1431,5710,62],[4170,4350,4169,1299,5644,0],[4270,4368,4269,1263,5620,0],[3950,4175,3949,1649,5658,230],[3750,4050,3749,1692,5505,406],[3650,4000,3649,1704,5430,460]];
// Exact strict reserve checks on source alpha expanded by 10^-6 on either side.
// B_new = min(1-2a,(57-50a)/217). All linear walls hold at both endpoints.
const Z=1000000n,K=217n;
for(const [ll,hh,rr,qq,DD,TT] of bands){
 for(const a of [100n*B(ll)-1n,100n*B(hh)+1n]){
  for(const z of [(Z-2n*a)*K,57n*Z-50n*a]){
   if(z<=K*100n*B(qq)||a<=100n*B(rr)||z+K*a<=K*100n*B(DD))throw Error("capacity");
   const g=z+2n*K*a-K*Z+200n*K*B(TT);
   if(TT?g<=0n:g<0n)throw Error("packing");
  }
 }
}
const rates=bands.map(run).concat(1411633249756655865124082n);
const mass=[4127164956050839401656n,1912636899180927382026n,217775635120874415210n,2514043428839969376832n,3164288064127104072752n,1493105346927612421144n,6504326163385610410356n];
const H=mass.reduce((a,x,i)=>a+up(x*rates[i],X),0n),mt=mass.reduce((a,b)=>a+b,0n);
const old=up(mt*rates[6],X),gain=8n*(old-H);
if(H!==23363774973202289973980n||old!==28138566219533006344296n||gain!==38198329970645730962528n)throw Error("ledger");
console.log(JSON.stringify({H,mt,old,gain},(k,v)=>typeof v==="bigint"?String(v):v));
