"use strict";
// Fixed-v directed certificate; all final values rational multiples of S.
const H=100000, S=10n**21n,V=20300,B=H/2-V,m=Math.ceil(1000*H/203);
function ceil(a,b){return (a+b-1n)/b;}
function logBounds(n,d) {
  n=BigInt(n);d=BigInt(d);
  const a=n-d,b=n+d;
  if(a<0n) throw Error("require log ratio >=1");
  let l=0n,u=0n,ap=a,bp=b;
  for(let k=1;k<=39;k+=2){
    l+=(2n*S*ap)/(BigInt(k)*bp);
    u+=ceil(2n*S*ap,BigInt(k)*bp);
    ap*=a*a;bp*=b*b;
  }
  u+=ceil(2n*S*ap*b*b,41n*bp*(b*b-a*a));
  return [l,u];
}
const lo=new Array(m+1),hi=new Array(m+1);
for(let i=H;i<=2*H;i++)lo[i]=hi[i]=S;
for(let i=2*H+1;i<=m;i++){
 const j=i-H-1;
 lo[i]=lo[i-1]+lo[j]/BigInt(j+1);
 hi[i]=hi[i-1]+ceil(hi[j+1],BigInt(j));
}
let I3upper=0n,I3lower=0n;
for(let j=V;j<B;j++){
 const u=logBounds(H/2,H/2-j-1)[1];
 I3upper+=ceil(u*BigInt(H),3n*BigInt(j)*BigInt(H-j));
 const l=logBounds(H/2,H/2-j)[0]; I3lower+=l*BigInt(H)/(3n*BigInt(j+1)*BigInt(H-j-1));
}
for(let j=B;j<H/2;j++){
 const u=logBounds(H-j-V,V)[1];
 I3upper+=ceil(u*BigInt(H),3n*BigInt(j)*BigInt(H-j));
 const l=logBounds(H-j-1-V,V)[0]; I3lower+=l*BigInt(H)/(3n*BigInt(j+1)*BigInt(H-j-1));
}
const Dlo=S-2n*I3upper;
const cLo=Dlo*S/hi[m];
// log(1/(2v)-1) = log(594/406).
const ell=logBounds(594,406)[0];
const tariff=4n*ell*cLo/S;
const Dup=S-2n*I3lower;const exUp=ceil(Dup,3n);const complement=tariff-exUp;const cr=4n*logBounds(3,1)[0]-ceil(2n*S,3n)-4n*logBounds(150,103)[1]-ceil(128n*logBounds(83636,76625)[1],57n);const wtar=cr*cLo/S;const Cup=ceil(Dup*S,lo[m-1]);const PsiUp=ceil(S*203n**3n,797n*594n*391n);const CparLo=Dlo-ceil(Cup*PsiUp,S);const remLo=(tariff+CparLo)/2n;const thetaTar=2000n*cLo*logBounds(296,203)[0]/(499n*S);const powerRem=(thetaTar+CparLo)/2n;console.log([lo[m-1],Cup,PsiUp,CparLo,remLo,thetaTar,powerRem].map(String).join("\n"));