"use strict";
const S=10n**28n,U=10n**6n,b=48000n,D=519000n,D0=499990n,step=100n;
const ceil=(a,c)=>(a+c-1n)/c;
const ml=(a,b)=>a*b/S;
const mu=(a,b)=>ceil(a*b,S);
const lo=(a,b)=>a*S/b;
const up=(a,b)=>ceil(a*S,b);
function lnUp(xn,xd) {
 if(xn<xd||xn>3n*xd)throw Error("log range");
 const z=up(xn-xd,xn+xd), z2=mu(z,z);
 let p=z,out=0n;
 for(let j=1n;j<=101n;j+=2n){out+=ceil(2n*p,j);p=mu(p,z2);}
 return out+ceil(2n*p*S,103n*(S-z2));
}
function C(y){let h=lo(500000n-y,U),H=up(500000n-y,U),h3=ml(h,ml(h,h)),H2=mu(H,H),H5=mu(mu(H2,H2),H);return 20n*h3-48n*H5;}
function slopeUp(y) {
 let sn=D-y;
 let rs=lo(b,sn),fs=2n*rs,r=0n;
 if(sn>3n*b)r=mu(2n*lnUp(sn-2n*b,b),up(b,sn-b));
 let k=fs-r;
 if(k<=0n)throw Error("nonpositive F slope");
 return ml(k,rs);
}
function slopeLo(y) {
 let sn=D-y, d=lo(sn,sn-b)-lnUp(sn-b,b);
 if(d<=0n||sn>4n*b)throw Error("f slope");
 let rs=lo(b,sn);
 return ml(2n*d,ml(rs,rs));
}
let upGain=0n,loGain=0n,count=0n;
const scale=lo((D-D0)*U,b*b);
for(let t=260100n;t<288900n;t+=step)
 for(let r=90200n;r<96500n;r+=step){
   let y=t+r, c=C(y+2n*step), m=lo(step*step,(t+step)*(r+step));
   let V=ml(c,m);
   upGain+=ml(V,ml(scale,slopeUp(y)));
   loGain+=ml(V,ml(scale,slopeLo(y)));
   count++;
 }
console.log("count",String(count),"lowerGain",String(loGain),"upperGain",String(upGain),"scale",String(S));