"use strict";
const S=10n**40n,K=10n**24n;
const up=(a,b)=>(a+b-1n)/b, max=(a,b)=>a>b?a:b;
const aR=(n,d=1n)=>[n,d],add=([a,b],[c,d])=>[a*d+b*c,b*d],neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>[a*c,b*d],div=([a,b],[c,d])=>[a*d,b*c];
const gt=([a,b],[c,d])=>a*d>b*c, lo=([a,b])=>a*S/b, hi=([a,b])=>up(a*S,b);
const R=(s)=>{const [a,b=""]=s.split(".");return [BigInt(a+b),10n**BigInt(b.length)];};
function logR(n,d){
 const x=n-d,y=n+d; if(x<0n||3n*x>y)throw Error("log ratio");
 let l=0n,h=0n;
 for(let j=0n;j<80n;j++){const k=2n*j+1n,a=2n*S*x**k,b=k*y**k;l+=a/b;h+=up(a,b);}
 return [l,h+up(3n*S*x**161n,y**161n)];
}
function atanInv(m){
 let l=0n,h=0n;
 for(let j=0n;j<50n;j++){const k=2n*j+1n,b=k*m**k;if(j%2n){l-=up(S,b);h-=S/b;}else{l+=S/b;h+=up(S,b);}}
 return [l,h+up(S,101n*m**101n)];
}
const L2=logR(2n,1n), Lb=logR(1808n,1000n);
const p=atanInv(5n),q=atanInv(239n), pi0=16n*p[0]-4n*q[1],pi1=16n*p[1]-4n*q[0];
const ng0=pi0*pi0/(12n*S)-3n*S/4n,ng1=up(pi1*pi1,12n*S)-3n*S/4n;
const b=R("0.048"), T=R("0.5"), d=R("0.096");
const rat=add(mul(aR(3n),sub(mul(T,T),mul(d,d))),mul(sub(aR(2n),mul(aR(12n),b)),sub(T,d)));
const factor=mul(aR(2n),sub(aR(1n),mul(aR(2n),b)));
const nb0=lo(rat)-hi(mul(factor,[Lb[1],S])),nb1=hi(rat)-lo(mul(factor,[Lb[0],S]));
const b2=mul(b,b), margin=sub(T,b);
const loss=div(mul(b2,b),mul(aR(6n),mul(margin,margin)));
const nat0=nb0+ng0-hi(b2),nat1=nb1+ng1-lo(b2)+hi(loss);
const ext1=7n*S/4n-2n*L2[0]-nb0+hi(b2);
if(nat0<0n||nat1<nat0||ext1<0n)throw Error("mass");
const t0=R("0.002314"), Bterm=mul(aR(20n*184756n),mul(mul(t0,t0),t0));
const coA=div(mul(aR(16n),sub(mul(b,R("0.160")),div(b2,aR(2n)))),R("0.291700"));
const coB=div(mul(aR(4n),b),R("0.160"));
if(!gt(R("1.56"),add(coA,coB)))throw Error("high-debit cap");
const nat=add(mul(add(R("3.809192926498283360909527"),R("2.215992325665997252160445")),[nat1,S]),mul(R("0.015311112742478026201266"),aR(4n,27n)));
const ext=add(mul(add(sub(mul(aR(2n),R("4.083491212297941024557450")),R("1.7767779075004998170269781")),mul(R("11.76"),Bterm)),[ext1,S]),mul(R("1.56"),R("0.001301840794428403588543")));
const total=add(nat,ext), low2=R("1.109661019084973006403275");
const tu=up(total[0]*K,total[1]), lo23=up((sub(total,low2))[0]*K,(sub(total,low2))[1]);
if(!gt(R("2.758531046"),total)||!gt(R("1.648870027"),sub(total,low2)))throw Error("whole rate");
console.log("source upper",up(nat1*K,S).toString(),up(ext1*K,S).toString(),"native/exterior debit",up(nat[0]*K,nat[1]).toString(),up(ext[0]*K,ext[1]).toString(),"total/negative of rank23 lower",tu.toString(),lo23.toString());