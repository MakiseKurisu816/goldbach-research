"use strict";
const U=10n**30n,B=BigInt,up=(a,b)=>(a+b-1n)/b;
function d(s){const [a,b]=s.split(".");return B(a)*U+B(b.padEnd(30,"0"));}
function logs(a,b){let lo=0n,hi=0n;for(let j=1;j<=81;j+=2){
 const n=2n*U*a**B(j),q=B(j)*b**B(j);lo+=n/q;hi+=up(n,q);
 } hi+=up(2n*U*a**83n*b*b,83n*b**83n*(b*b-a*a));return [lo,hi];}
const b=6n*U/125n;
const pol=x=>(12n*x**4n-24n*x**3n*U+14n*x*x*U*U-2n*x*U**3n)/U**3n;
const h2=U/4n-pol(b)+2n*logs(1n,3n)[0]-2n*logs(3n,122n)[1];
const ih3L=d("0.493278013840000000000000000000"),ih3U=d("0.493309035294653454653454653598");
const vp=d("0.000283312527745586274296"),js=d("1.985536387167581889667312");
const ij=U+h2+ih3L-vp-js;
const red=d("11.697072572077973018750000000000"),reu=d("11.697072576608515064166666666667");
const qu=d("3.809192926498283360909527"),su=d("2.018204518278861582585575");
const qSmooth=d("4.083491212297941024557450");
const nPrimeQ=(red-qu)*ij/U-su,n0=(red-qSmooth)*ij/U-su;
const n=(red-d('3.855891247155459895490053'))*ij/U+d('0.105163168617309474259888')-su;
const h=up(reu*ih3U,U);
const g=17n*n/20n-h,full=n-h;
console.log(JSON.stringify({h2:String(h2),ij:String(ij),jZ0:String(n),baseOldSmooth:String(n0),roughQPrime:String(nPrimeQ),h3Z0:String(h),mix17over20:String(-g),mix1:String(-full)}));
if(!(n>d("6.80")&&g>d("0.013")&&full>d("1.02")))throw Error("directed endpoints");
