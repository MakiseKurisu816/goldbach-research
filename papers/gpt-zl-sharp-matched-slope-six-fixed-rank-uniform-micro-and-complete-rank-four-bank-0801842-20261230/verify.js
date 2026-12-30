"use strict";
const Q=10n**36n,P=10n**30n,up=(a,b)=>(a+b-1n)/b;
function atan(q,n){
 let l=0n,u=0n;
 for(let k=0n;k<n;k++){
  const d=(2n*k+1n)*q**(2n*k+1n);
  if(k%2n){l-=up(Q,d);u-=Q/d;}else{l+=Q/d;u+=up(Q,d);}
 }
 const z=(2n*n+1n)*q**(2n*n+1n);
 if(n%2n)l-=up(Q,z);else u+=up(Q,z);
 return[l,u];
}
const [l5,u5]=atan(5n,60n),[l239,u239]=atan(239n,30n);
const l=16n*l5-4n*u239,u=16n*u5-4n*l239;
const I4=427n*P/54n-up(7n*u*u*P,9n*Q**2n);
const I3=up(u*u*P,3n*Q**2n)-29n*P/9n;
const Bmin=3470451949765296265504977164801n;
const p4=Bmin*I4/P,q3=474302468173713716765369128957n;
const threshold=450040784891589117050824n*10n**6n;
const out=[l,u,I4,I3,p4,q3,p4-q3,p4-threshold,threshold-(p4-q3)];
const want=[3141592653589793238462643383279502364n,3141592653589793238462643383279503416n,231048428782350703869469963058n,67645911474230650722608111071n,801842470157917196743249546981n,474302468173713716765369128957n,327540001984203479977880418024n,351801685266328079692425546981n,122500782907385637072943581976n];
if(out.some((t,i)=>t!==want[i]))throw Error("receipt");
console.log(JSON.stringify({pi:[l,u].map(String),scale:P.toString(),I4:I4.toString(),I3:I3.toString(),rank4:p4.toString(),rank3:q3.toString(),lowNet:(p4-q3).toString(),otherCompensation:(p4-threshold).toString(),sufficientHighLower:(threshold-(p4-q3)).toString()}));
