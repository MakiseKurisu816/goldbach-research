"use strict";
const S=10n**34n,K=10n**24n,up=(a,b)=>(a+b-1n)/b;
const R=s=>{const [a,b=""]=s.split(".");return [BigInt(a+b),10n**BigInt(b.length)];};
const add=([a,b],[c,d])=>[a*d+b*c,b*d], sub=([a,b],[c,d])=>[a*d-b*c,b*d], mul=([a,b],[c,d])=>[a*c,b*d], div=([a,b],[c,d])=>[a*d,b*c];
const gt=([a,b],[c,d])=>a*d>b*c;
function logBase(n,d){const x=n-d,y=n+d;if(x<0n||3n*x>y)throw Error("log ratio");let u=0n;for(let j=0n;j<36n;j++){let k=2n*j+1n;u+=up(2n*S*x**k,k*y**k);}return u+up(3n*S*x**73n,y**73n);}
const ln2=logBase(2n,1n);
function logU(n,d){let p=0n;while(n>2n*d){d*=2n;p++;}return logBase(n,d)+p*ln2;}
const fact=n=>{let s=1n;for(let i=1n;i<=n;i++)s*=i;return s;};
const tail=[2n*3n**11n*12n*13n,fact(11n)*(12n*13n-9n)];
if(!gt(R("0.01"),tail)||!gt(sub(div(sub(R("0.56145"),[2n,10n*fact(9n)]),R("0.096")),R("0.01")),R("5.83")))throw Error("even density");
const Q=20000n;
function Pint(p){return 9n*p*Q*Q-12n*p*p*Q+4n*p*p*p;}
let lo=0n;
for(let i=960n;i<10000n;i++){
 const s=Q-i-1n, Y=logU(s-960n,960n), f=583n*S/100n-up(Y*Q,s);
 const a=Pint(i+1n)-Pint(i);
 if(f<0n||a<=0n)throw Error("positive");
 lo+=2n*a*f/(3n*Q**3n);
}
const A=R("0.790623311366969591985532"), E=add(R("0.026427321647023681741607"),R("0.006373953611615861372612"));
const BF=[558n,121n];
const bank=sub(mul(A,[lo,S]),mul(mul(BF,R("11.76")),E));
if(!gt(bank,R("0.232502917506986109542600")))throw Error("bank");
const tiny=add(div(R("7.68"),R("0.291700")),R("37.5"));
if(!gt(R("206"),mul(tiny,R("3.212"))))throw Error("tiny weighted tail");
const threshold=sub(add(add(R("0.128728264144198519321220782354"),R("1.109661019084973006403275")),R("0.232502917506986109542600")),R("0.000000206"));
if(!gt(threshold,R("1.47089")))throw Error("threshold");
console.log("angular lower", (lo*K/S).toString(),"bank lower",(bank[0]*K/bank[1]).toString(),"safe threshold",(threshold[0]*K/threshold[1]).toString());