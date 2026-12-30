"use strict";
const K=10n**30n;
const v=s=>{const [a,b=""]=s.split(".");return BigInt(a)*K+BigInt(b.padEnd(30,"0"));};
const up=(a,b)=>(a+b-1n)/b;
const need=(name,got,want)=>{if(got!==want)throw Error(name+": "+got+" !== "+want);};
let l2=0n,h2=0n;
for(let j=0n;j<=31n;j++){
 const d=(2n*j+1n)*3n**(2n*j+1n);
 l2+=2n*K/d;
 h2+=up(2n*K,d);
}
h2+=up(18n*K,8n*65n*3n**65n);
const cL=v("1.7767739075004998170269781"),cH=v("2.1942990005240279714593171");
const iL=v("1.985536288206378520558199"),iH=v("1.985536387167581889667312");
const pL=v("1.9002512744844835050118956"),pH=v("2.0696616063218637419693385");
const a=v("0.12974799503385855504"),n34=up(a,2n),sum=up(3n*a,2n);
const qL=cL*l2/K,qH=up(cH*h2,K);
const eL=iL-pH-qH-sum,eH=iH-pL-qL+sum;
need("log2 down",l2,693147180559945309417232121442n);
need("log2 up",h2,693147180559945309417232121475n);
need("N2 lower",qL,1231565824476448512162597788385n);
need("N2 upper",qH,1520972165518735943460496164134n);
need("N34 upper",n34,64873997516929277520000000000n);
need("giant signed width",sum,194621992550787832560000000000n);
need("nongiant lower",eL,-1799719476185008997431635664134n);
need("nongiant upper",eH,-951658719242562294947181388385n);
console.log(JSON.stringify({scale:String(K),n34:String(n34),N2:[String(qL),String(qH)],nongiant:[String(eL),String(eH)]}));
