"use strict";
function gcd(a,b){while(b){let z=a%b;a=b;b=z}return a}
function mod(a,n){return ((a%n)+n)%n}
function trim(a){while(a.length>1&&a[a.length-1]===0)a.pop();return a}
function divrem(a,b){a=a.slice();let q=Array(Math.max(1,a.length-b.length+1)).fill(0);for(let i=a.length-b.length;i>=0;i--){let u=a[i+b.length-1]/b[b.length-1];if(!Number.isInteger(u))throw Error("noninteger polynomial division");q[i]=u;for(let j=0;j<b.length;j++)a[i+j]-=u*b[j]}return [trim(q),trim(a)]}
let memo={};
function cyclo(n){if(memo[n])return memo[n];let a=Array(n+1).fill(0);a[0]=-1;a[n]=1;for(let d=1;d<n;d++)if(n%d===0){let q,r;[q,r]=divrem(a,cyclo(d));if(r.some(x=>x))throw Error("cyclo");a=q}return memo[n]=a}


function gram(p,h,N){
 const q=p**h,phi=q-q/p,units=[];for(let a=1;a<q;a++)if(gcd(a,q)===1)units.push(a);
 const admissible=units.filter(a=>gcd(mod(N-a,q),q)===1);
 let g,idx;for(let a of units){let arr=new Map(),z=1;while(!arr.has(z)){arr.set(z,arr.size);z=z*a%q}if(arr.size===phi){g=a;idx=arr;break}}
 if(!g)throw Error("primitive root");let pol=cyclo(phi),tame=0,wild=0;
 for(let d=0;d<phi;d++){
   let counts=Array(phi).fill(0);for(let a of admissible)counts[mod(d*idx.get(a),phi)]++;
   if(d===0)counts[0]-=admissible.length;
   else if(d%(p**(h-1))===0){counts[mod(d*idx.get(N%q),phi)]+=p**(h-1);tame++}
   else wild++;
   if(divrem(counts,pol)[1].some(x=>x))throw Error("Gram rank-one block mismatch "+[p,h,d])
 }
 return [p,h,N,q,phi,admissible.length,tame,wild]
}
const out=[[3,3,1],[3,3,2],[5,2,3],[5,3,2],[7,2,3]].map(x=>gram(...x));
if(JSON.stringify(out)!==JSON.stringify([[3,3,1,27,18,9,1,16],[3,3,2,27,18,9,1,16],[5,2,3,25,20,15,3,16],[5,3,2,125,100,75,3,96],[7,2,3,49,42,35,5,36]]))throw Error('Gram receipt mismatch');
for(const r of out)console.log(r.join('\t'));
