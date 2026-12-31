"use strict";
// Exact outward box certificate for the genuine sixth finite difference and bank.
const T=10n**30n,D=125000n;                // H(z)=10w^3-15w^4+6w^5 at w=7z/125000
const U=Array.from({length:310},(_,i)=>{const n=7n*BigInt(i);return n**3n*(10n*D**2n-15n*n*D+6n*n**2n)});
const H=i=>U[Math.max(0,i)]; const hden=D**5n;
let best=-hden,boxes=0;
function loops(a,lo){
 if(a.length<6){for(let i=lo;i<10;i++){a.push(90+2*i);loops(a,i);a.pop()}return}
 for(let z=285;z<296;z++){
  let B=H(z+1);
  for(let i=0;i<6;i++){B-=H(z-a[i]-2);
    for(let j=i+1;j<6;j++){B+=H(z+1-a[i]-a[j]);
      for(let k=j+1;k<6;k++)B-=H(z-a[i]-a[j]-a[k]-6);
    }
  }
  if(B>best)best=B;boxes++;
 }
}
loops([],0);
const gcd=(x,y)=>y?gcd(y,x%y):x<0n?-x:x,R=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<=0n)throw Error("denominator");const k=gcd(a,b);return[a/k,b/k]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>R(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>mul(a,R(b[1],b[0])),pow=(a,n)=>R(a[0]**n,a[1]**n),lt=(a,b)=>a[0]*b[1]<a[1]*b[0],scaled=(a,k)=>a[0]*10n**BigInt(k)/a[1];
const t=R(7,2500000),v=R(11,100000),s1=R(999,2000),delta=R(1,2000),c=R(568,1000);
const rr=div(t,delta);if(rr[0]!==7n||rr[1]!==1250n)throw Error("argument scale");
// log(3)/2 = atanh(1/2). Retain six positive terms; log(11/9)>1/5.
let f=R(0); for(let i=0n;i<6n;i++)f=add(f,R(1n,2n**(2n*i+1n)*(2n*i+1n)));
const sung=R(33,5), summax=mul(sung,t); // upper sum of the six true mark angles
const lev=add(s1,add(summax,mul(R(4),v)));
if(!lt(lev,R(49998,100000))||!lt(R(2n*v[0],v[1]),sub(sub(R(1),mul(R(2),s1)),summax)))throw Error("levels");
const coeff=sub(f,div(mul(R(8),mul(pow(c,2n),summax)),v));
const qharm=div(mul(R(11,100),t),s1), rharm=div(pow(R(1,5),6n),R(720));
const cnt=div(mul(coeff,mul(qharm,rharm)),v), negval=R(-best,hden), bank=mul(cnt,negval);
if(best>=0n||boxes!==55055||cnt[0]<=0n)throw Error("failed sign or count");
console.log("boxes, worst sixth-difference upper numerator and denominator:",boxes,String(best),String(hden));
console.log("relative debit-surviving lower at 1e18, outward magnitude lower at 1e24:",String(scaled(coeff,18)),String(scaled(negval,24)));
console.log("actual distinct count and negative-R magnitude lower at 1e30:",String(scaled(cnt,30)),String(scaled(bank,30)));
if(scaled(cnt,30)!==57644303597514461711n||scaled(bank,30)!==101015887241481n||best!==-53479008997708376124n)throw Error("receipt mismatch");
