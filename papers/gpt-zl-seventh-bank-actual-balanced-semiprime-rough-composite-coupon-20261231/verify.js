'use strict';
// GPT and ZL. All inequalities after the decimal labels are integer-exact.
const pow=(a,b)=>a**BigInt(b), gcd=(a,b)=>b?gcd(b,a%b):a;
function frac(n,d){let g=gcd(n,d);return[n/g,d/g];}
function add([a,b],[c,d]){return frac(a*d+c*b,b*d);}
const alphaN=2n*501n**7n, alphaD=1000n**7n;
const rateN=1027n, rateD=10000n; // bank head > .1027
for(let r=2;r<=7;r++){
 let l=7-r, f=1n;for(let i=0;i<r;i++)f*=BigInt(7-i);
 let n=f*BigInt(9-r), d=pow(8n,r);
 let lhs=pow(n*alphaD*rateD,2), rhs=pow(d*alphaN*rateN,2);
 if(l>=2)rhs*=pow(BigInt(12*r),l);
 if(l===1)rhs*=BigInt(4*r)**2n;
 if(lhs<=rhs)throw Error('source bound failed at '+r); 
}
const u=249n,v=499n; // v0=(2.992-1)/(2.992+1)=249/499
let lower=[0n,1n];for(let j=1;j<=15;j+=2)lower=add(lower,[2n*pow(u,j),BigInt(j)*pow(v,j)]);
// 2 log(2.992)/.499−4 > .3925
if(2000n*lower[0]*10000n<=43925n*499n*lower[1])throw Error('prime-facing reserve');
if(2n*1027n*3925n*100000n<=8061n*10000n**2n)throw Error('whole coupon rounding');
console.log('Ranks 2..7 > .1027; reserve > .3925; ordered coupon > .08061 d');