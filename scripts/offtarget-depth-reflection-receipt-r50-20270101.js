"use strict";
function gcd(a,b){while(b){let z=a%b;a=b;b=z}return a}
function mod(a,n){return ((a%n)+n)%n}
function trim(a){while(a.length>1&&a[a.length-1]===0)a.pop();return a}
function divrem(a,b){a=a.slice();let q=Array(Math.max(1,a.length-b.length+1)).fill(0);for(let i=a.length-b.length;i>=0;i--){let u=a[i+b.length-1]/b[b.length-1];if(!Number.isInteger(u))throw Error("noninteger polynomial division");q[i]=u;for(let j=0;j<b.length;j++)a[i+j]-=u*b[j]}return [trim(q),trim(a)]}
let memo={};
function cyclo(n){if(memo[n])return memo[n];let a=Array(n+1).fill(0);a[0]=-1;a[n]=1;for(let d=1;d<n;d++)if(n%d===0){let q,r;[q,r]=divrem(a,cyclo(d));if(r.some(x=>x))throw Error("cyclo");a=q}return memo[n]=a}

function testOff(p,h,N){
 const q=p**h,phi=q-q/p,units=[];for(let a=1;a<q;a++)if(gcd(a,q)===1)units.push(a);
 const admissible=units.filter(a=>gcd(mod(N-a,q),q)===1);
 let g,idx;for(let a of units){let arr=new Map(),z=1;while(!arr.has(z)){arr.set(z,arr.size);z=z*a%q}if(arr.size===phi){g=a;idx=arr;break}}
 if(!g)throw Error("primitive root");const pol=cyclo(phi);let support=0,zero=0;
 for(let ch=0;ch<phi;ch++){
   let amp=Array(phi).fill(0);
   for(let a of admissible)amp[mod(ch*idx.get(mod(N-a,q))-idx.get(a),phi)]++;
   let sq=Array(phi).fill(0);
   for(let i=0;i<phi;i++)if(amp[i])for(let j=0;j<phi;j++)if(amp[j])sq[mod(i-j,phi)]+=amp[i]*amp[j];
   let target=ch%p!==0&&(ch-1)%p!==0?q:0;
   let rem=divrem(sq,pol)[1];if(rem.length!==1||rem[0]!==target)throw Error("offtarget matrix mismatch "+[p,h,ch,rem,target]);
   target?support++:zero++;
 }
 if(support!==(p-2)*(p-1)*p**(h-2))throw Error("support");
 let wild=[];for(let ch=1;ch<p**(h-1);ch++)if(ch%p!==0)wild.push(ch);
 let single=wild.filter(ch=>ch%p===1),maxSingle=0,maxAll=0;
 for(let ch=0;ch<phi;ch++)if(ch%p!==0){
   maxSingle=Math.max(maxSingle,single.filter(x=>mod(x-ch,p)!==0).length);
   maxAll=Math.max(maxAll,wild.filter(x=>mod(x-ch,p)!==0).length);
 }
 if(single.length!==p**(h-2)||maxSingle!==p**(h-2)||maxAll!==(p-2)*p**(h-2))throw Error("wild support");
 for(let i=0;i<wild.length;i++)for(let j=i+1;j<wild.length;j++){
   let a=Array(phi).fill(0);for(let u of admissible)a[mod((wild[i]-wild[j])*idx.get(u),phi)]++;
   let rem=divrem(a,pol)[1];if(rem.some(x=>x))throw Error("wild Gram mismatch");
 }
 return [p,h,q,admissible.length,support,zero,wild.length,single.length,maxSingle,maxAll]
}
let out=[[3,3,1],[5,3,2],[7,2,2]].map(x=>testOff(...x));
if(JSON.stringify(out)!==JSON.stringify([[3,3,27,9,6,12,6,3,3,3],[5,3,125,75,60,40,20,5,5,15],[7,2,49,35,30,12,6,1,1,5]]))throw Error('receipt mismatch');
for(const r of out)console.log(r.join('\t'));
