"use strict";
const S=10n**30n,v=(s)=>{const [a,b=""]=s.split(".");return BigInt(a)*S+BigInt(b.padEnd(30,"0"));};
const c=(x,y)=>(x+y-1n)/y,d=(a,b)=>c(a*S,b),m=(a,b)=>c(a*b,S);
const l=v("11.697072572077973018750000000000"),u=v("11.697072576608515064166666666667");
let log2lo=0n,log2hi=0n;
for(let j=0n;j<=31n;j++){const z=(2n*j+1n)*3n**(2n*j+1n);log2lo+=2n*S/z;log2hi+=c(2n*S,z);}
log2hi+=c(18n*S,8n*65n*3n**65n);
const ag=v("0.000000002263239646666667"),b=v("0.048"),D=v("0.451700"),g=v("1.651"),k=v("11.76");
const p=v("0.000283312527745586274296"),n=v("0.001301840794428403588543");
const K2=k+d(2n*b+4n*m(b,b),D),K3=m(8n*b,2n*S+g+d(S-D,D));
const K4=m(24n*d(S/2n,D),c(m(b,b)+m(b,S+g),2n)),K34=c(k*32n,243n)+K3+K4;
const vL=-(n+m(v("4.01"),p)+m(K2,p)+m(K34,n));
const vH=p+m(v("4.01"),n)+m(K2,n)+m(K34,p);
const uH=u-l-l*log2lo/S+c(3n*ag,2n),uL=l-u-m(u,log2hi)-c(3n*ag,2n);
const sL=-v("1.799719476185008997431635664134"),sH=-v("0.951658719242562294947181388385");
const bH=uH-sL-vL,bL=uL-sH-vH;
const checks=[
 [log2lo,693147180559945309417232121442n],[log2hi,693147180559945309417232121475n],
 [K2,11992933362851450077485056453399n],[K3,1868105762231569625857870267877n],
 [K4,1720858977197254815142793889751n],[K34,5137606714737466416309306132937n],
 [vL,-12524018303776547233497793286n],[vH,22572132354939891028302010953n],
 [uL,-8107792885206648619316186762489n],[uH,-8107792866215513143294002236319n],
 [bL,-7178706298319026215397307385057n],[bH,-6295549371726727598628868778899n]
];
for(let i=0;i<checks.length;i++)if(checks[i][0]!==checks[i][1])throw Error("receipt "+i);
console.log(JSON.stringify({scale:String(S),u:[String(uL),String(uH)],v:[String(vL),String(vH)],b:[String(bL),String(bH)]}));
