"use strict";
// Standalone exact directed comparison of the two genuine conditional lower means.
const B=1000000n,Q=2496n,S=10n**32n,K=42;
const B0=555200n*Q,C=597500n,physical=597400n,eps=80n;
const ceil=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const seq=t=>[(B+t)*Q/2n,(32n*B-34n*t)*(Q/39n),57n*B*(Q/64n)-3n*t*(Q/2n)];
const Dbound=(l,h)=> {
 const a=seq(l),b=seq(h);
 let dl=physical*Q,dh=physical*Q;
 for(let i=0;i<3;i++){dl=min(dl,min(a[i],b[i])-100n*Q); dh=min(dh,max(a[i],b[i])-100n*Q);}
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
assertion(physical<C&&Dbound(111200n,111201n)[0]===555500n*Q,"fixed cutoff");
let fresh=0n,old=0n,count=0;
for(let l=111200n;l<198000n;l++){
 const h=l+1n,[d0,d1]=Dbound(l,h);
 assertion(d0>=B0&&d1<5n*l*Q,"whole adaptive level comparison and f index");
 if(d0>3n*h*Q)fresh+=2n*B*Q*logDir(d0,h,false)/(h*(d1-l*Q));
 if(B0>3n*l*Q)old+=ceil(2n*B*Q*logDir(B0,l,true),l*(B0-h*Q));
 ++count;
}
const gain=fresh-old;
const c=ceil(2n*B*Q*S,B0)-gain;
const upper=ceil(c*(c-2n*S),S);
assertion(gain>162448n*S/1000000n,"certified adaptive gain");
assertion(upper<495291n*S/100000n,"quadratic bracket");
assertion(upper<4953n*S/1000n,"headline rounded threshold");
const fmt=x=>{const z=x.toString().padStart(33,"0");return z.slice(0,-32)+"."+z.slice(-32);};
console.log(JSON.stringify({count,newLower:fmt(fresh),oldUpper:fmt(old),gainLower:fmt(gain),coefUpper:fmt(c),quadraticUpper:fmt(upper),packingMargin:"23520/103000000"}));
