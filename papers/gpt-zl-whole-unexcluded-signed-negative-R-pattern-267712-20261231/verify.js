"use strict";
// Exact outward box certificate for the genuine sixth finite difference and bank.
const T=10n**30n,D=250000n;                // H(z)=10w^3-15w^4+6w^5 at w=3z/250000
const U=Array.from({length:310},(_,i)=>{const n=3n*BigInt(i);return n**3n*(10n*D**2n-15n*n*D+6n*n**2n)});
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
const t=R(3,5000000),v=R(12,100000),s1=R(999,2000),delta=R(1,2000),c=R(568,1000);
let f=R(0);for(let i=0n;i<8n;i++)f=add(f,R(1n,2n**(2n*i+1n)*(2n*i+1n)));
const K=R(28,10),eta=div(t,delta);
if(eta[0]!==3n||eta[1]!==2500n||!lt(div(mul(R(2),v),R(5,1000)),R(5,100))||!lt(div(R(32,100),mul(R(95,100),mul(R(1,2),sub(R(242,1000),v)))),K))throw Error("Euler/rough constants");
const lev=add(s1,add(mul(R(66,10),t),mul(R(4),v)));
if(!lt(lev,R(49999,100000))||!lt(mul(R(2),v),sub(sub(R(1),mul(R(2),s1)),mul(R(66,10),t))))throw Error("physical level");
const b=R(-best,hden),gain=mul(f,b);
let l1=add(mul(R(480),mul(t,pow(eta,3n))),add(mul(R(1440),mul(t,pow(eta,4n))),mul(R(1440),mul(t,pow(eta,5n)))));
const cost=div(mul(K,mul(c,l1)),v),reserve=sub(gain,cost);
const i=div(mul(R(11,100),t),s1),Y=div(pow(R(1,5),6n),R(720)),net=div(mul(reserve,mul(i,Y)),v);
if(boxes!==55055||best>=0n||net[0]<=0n)throw Error("no true signed coefficient");
const ceil=(u,k)=>(u[0]*10n**BigInt(k)+u[1]-1n)/u[1];
console.log("worst B upper numerator, denominator:",String(best),String(hden));
console.log("at 1e24: B-amplitude lower, pre-exclusion relative gain lower, full relative debit upper, relative reserve lower:",String(scaled(b,24)),String(scaled(gain,24)),String(ceil(cost,24)),String(scaled(reserve,24)));
console.log("whole unexcluded weighted negative-R net lower at 1e36:",String(scaled(net,36)));

if(scaled(net,36)!==267712258592163737n||best!==-16630920618556564476n)throw Error("receipt mismatch");
