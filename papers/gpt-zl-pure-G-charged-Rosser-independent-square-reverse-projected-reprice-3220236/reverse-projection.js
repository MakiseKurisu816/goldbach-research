"use strict";
// Standalone exact directed comparison of the two genuine conditional lower means.
const B=1000000n,Q=2496n,S=10n**32n,K=42;
const B0=570900n*Q,C=597500n,physical=597400n,eps=80n;
const ceil=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const seq=t=>[(B+t)*Q/2n,(32n*B-34n*t)*(Q/39n),57n*B*(Q/64n)-3n*t*(Q/2n)];
const Dbound=(l,h)=> {
 const a=seq(l),b=seq(h);
 let dl=physical*Q,dh=physical*Q;
 for(let i=0;i<3;i++){dl=min(dl,min(a[i],b[i])-25n*Q); dh=min(dh,max(a[i],b[i])-25n*Q);}
 return [dl,dh];
};
const logDir=(d,t,up)=>{
 const n=d-3n*t*Q,b=d-t*Q;if(n<=0n)return 0n;
 const div=up?ceil:(a,b)=>a/b, q=div(n*S,b),q2=div(q*q,S);
 let p=q,a=0n;
 for(let j=0;j<K;j++){a+=div(2n*p,2n*BigInt(j)+1n);p=div(p*q2,S);}
 return up?a+ceil(2n*p*S,S-q2):a;
};
function assertion(ok,name){if(!ok)throw Error(name);}
assertion(153n*(B-C)-103n*C-206n*eps===23520n,"two-bin complete square reserve");
assertion(eps>20n&&eps<100n,"soft inward reserve");
assertion(physical<C&&Dbound(141900n,141901n)[0]>B0,"fixed cutoff");
let fresh=0n,old=0n,count=0;
for(let l=141900n;l<198000n;l++){
 const h=l+1n,[d0,d1]=Dbound(l,h);
 assertion(d0>=B0&&d1<5n*l*Q,"whole adaptive level comparison and f index");
 if(d1>3n*l*Q)fresh+=ceil(2n*B*Q*logDir(d1,l,true),l*(d0-h*Q));
 if(B0>3n*h*Q)old+=2n*B*Q*logDir(B0,h,false)/(h*(B0-l*Q));
 ++count;
}
const gain=fresh-old;
const c=2n*B*Q*S/B0-gain;
const o=10n**24n,cOld=ceil(2n*B*S,597600n),cGap=c-cOld;
const FOld=2747028030125376671290317n,CPrime=3391366285000000000000000n,K3old=241262920587925188205547n;
const IF=(FOld+CPrime)*S*597600n/(2n*B*o);
const IK3=235068557563396691083777n*(S/o);
const extra=cGap*(IF+IK3)/S;
const square=(FOld+K3old)*(S/o)+extra;
assertion(count===56100&&gain===7451781984831558868958872647316n&&c===342872267761183505065180206000433n,"exact coefficient receipts");
assertion(square>3157972n*S/1000000n,"square reprice floor");
const fmt=x=>{const z=x.toString().padStart(33,"0");return z.slice(0,-32)+"."+z.slice(-32);};
console.log(JSON.stringify({count,newUpper:fmt(fresh),oldLower:fmt(old),gainUpper:fmt(gain),coefLower:fmt(c),sameSourceGain:fmt(extra),sameSourceWholeLower:fmt(square)}));
