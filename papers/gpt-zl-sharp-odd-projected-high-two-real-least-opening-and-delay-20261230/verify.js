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
function high(mode){
 let ct=0, zc=0,nd=0,opened=0,slabs=0,sum=0n;
 for(let i=0;i<G;i++){
  const D=i?Number(up(B(M*(G-i)),B(i))):1e9, isM=mode==="M",step=isM?8:6;
  for(let j=0;j<G;j++){
   const u0=step*j,u1=u0+step;
   let klo,khi,cut,lo,wm;
   if(mode==="C"){
    const l=max(u0,M/3-u1,M-u1-D),h=min((2*M-u0)/3,D/2,M-u0);
    if(h<l)continue;
    klo=max(l,(M-u1-h)/2);khi=min(D/2,M,2*(u1+h)-l,2*M-u0-2*l);
    if(khi<klo)continue;
    cut=l;lo=M-u1;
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
    cut=l;lo=M-u1;
    const DD=Math.ceil(max(0,2*M-u0-l-klo));
    const num=u0===0?1:min(u0,2*DD),den=u0||1;
    wm=up(X*B(u1)*B(num),2n*B(den));
   }else{
    klo=max(2*u0,M-u1);khi=min(M,2*M-u0,D/2);
    if(khi<klo)continue;
    cut=klo;lo=M-u1;wm=up(X*B(u1),4n);
   }
   ct++;if(!wm){zc++;continue;}
   const rr=Math.floor(min(lo,3*cut)),kk=Math.floor(klo);
   if(rr<=0||kk<=0)throw Error("bad denom");
   const old=up(16n*wm*B(M)*B(even(D,kk)),1000n*B(rr)*B(kk)*IS*(isM?3n:4n));
   const rb=B(Math.floor(lo)),cb=B(Math.floor(cut)),si=Number(up(B(JM)*rb,cb));
   if(si>=HT.length)throw Error("extend H table");
   let better=up(8n*wm*B(M)*B(even(D,kk))*HT[si],1000n*rb*B(kk)*IS*(isM?3n:4n)*X);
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
      open+=up(8n*kR*width*B(M)*B(even(D,Math.floor(kl)))*Hz,1000n*B(Math.floor(kl))*IS*4n*X);
    }
    if(open<better){better=open;opened++;}
   }
   if(better<old)nd++;
   sum+=better<old?better:old;
  }
 }
 return {mode,ct,zc,nd,opened,slabs,sum};
}
const hs=[high("C"),high("M"),high("H")], oldUnit=64573359380082739829618n,
 hi=oldUnit+hs.reduce((s,x)=>s+x.sum,0n);
const N=1200,NB=B(N),r5old=1940994692555748264453088n;
let gain5=0n,cnt5=0;
for(let j=1;j<N/4;j++){
 const y=j, yy=j+1;
 for(let i=1;i<y;i++){
  const x=i, xx=i+1;
  if(xx>y||xx+4*yy>N||4*(x+y)<=N)continue;
  gain5+=dn(2n*X*B(4*(x+y)-N)**2n,3n*NB*B(xx)*B(yy)*B(N/2-x-y));cnt5++;
 }
}
const r5=r5old-gain5;



const k3=3439766819310933246570186n,k3t=1720922058321343571443450n;
const posOld=26087988804326045144292n,posNew=19933340493632937479615n;
const fold=(p,k,m)=>BigInt(m)*up(p*(k+r5+hi),X);
const lO=fold(posOld,k3,2),lT=fold(posOld,k3t,8),lON=fold(posNew,k3,2),lTN=fold(posNew,k3t,8);
const ts=20n*X-lTN;
function ck(a,b){if(a!==b)throw Error("tick "+a+" != "+b);}
ck(gain5,82715611991391237228891n);ck(cnt5,13113);ck(r5,1858279080564357027224197n);
const k3Latest=882656950461115147953742n;
const debit=fold(posNew,k3Latest,8),need=20n*X-debit,ordinarySlack=need-1925n*X/100n;
for(const [i,ct,zc,nd,op,sl,S] of [[0,54534,5,54529,54529,864213,777745095352749090214885n],[1,47527,0,25919,0,0,521831679770449298030951n],[2,34108,0,0,0,0,47483115253374737048628n]]){const z=hs[i];ck(z.ct,ct);ck(z.zc,zc);ck(z.nd,nd);ck(z.opened,op);ck(z.slabs,sl);ck(z.sum,S);}
ck(hi,1411633249756655865124082n);ck(debit,662196619177844770487744n);ck(need,19337803380822155229512256n);ck(ordinarySlack,87803380822155229512256n);
console.log(JSON.stringify({hs,hi,gain5,cnt5,r5,lO,lT,lON,lTN,ts,debit,need,ordinarySlack},(k,v)=>typeof v==="bigint"?String(v):v));
