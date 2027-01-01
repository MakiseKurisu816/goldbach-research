// Exact directed full-profile negative slack of the R25 combined-bank prime-upper minorant.
// Run: node scripts/verify_expanded_profile_slack_20270101.js
// The source JSON is the existing independently checked pointwise certificate.
// All angular inputs are integer milliangles. Coefficient arithmetic fits IEEE exact integers;
// products/divisions for directed integrals use BigInt and floor at scale 10^18.
const assert=require('node:assert/strict');
const r=require('./combined_bank_prime_upper_20270101.json');
function certSlack(r,H=1000,maxK=4,band=[5020,5135]){
const edge=r.edges,n=edge.length-1,scale=BigInt(r.scale),P=new Map(r.plain),W=new Map(r.weighted.map(([j,i,c])=>[j+"_"+i,c])),F=new Map(r.full.map(([j,K,c])=>[j+"_"+K,c])),S=10n**18n,lo=80*H/1000,upper=Math.floor((band[1]/10000)*H),lower=Math.ceil((band[0]/10000)*H);
if(H%1000)throw Error("aligned bins");let g=H/1000,bins=Array(H).fill(-1);for(let i=0;i<n;i++)for(let j=edge[i]*g;j<edge[i+1]*g;j++)bins[j]=i;
const fac=[1,1,2,6,24,120,720],eul={2:[1],3:[1,1],4:[1,4,1],5:[1,11,11,1]};
let cache=new Map(),ans=[];
function getSlope(k){
let b=k.map(i=>bins[i]),K=k.length,key=b.join(",");if(cache.has(key))return cache.get(key);
let base=-r.scale+r.rankc*(2**(K-1)-1),sl=Array(K).fill(0);
for(let mask=1;mask<(1<<K);mask++){let ids=[];for(let i=0;i<K;i++)if(mask>>i&1)ids.push(i);let word=ids.map(i=>String.fromCharCode(65+b[i])).join("");base+=(P.get(word)||0)+(F.get(word+"_"+K)||0);for(let i of ids)sl[i]+=W.get(word+"_"+b[i])||0;}
let out={base,sl,offset:b.map(i=>edge[i]*g)};cache.set(key,out);return out
}
function compareCell(ix,d){let K=ix.length,ok=false;
for(let m=1;m<(1<<K)-1&&!ok;m++){let sum=0,t=0;for(let j=0;j<K;j++)if(m>>j&1){sum+=ix[j];t++}let a=sum+Math.max(0,d-(K-t)),b=sum+Math.min(d,t);if(a>=lower&&b<=upper)ok=true}
if(!ok)return null;
let M=-1;if(K%2){let mn=0,mx=0;for(let m=1;m<(1<<K);m++){if(!(m&1))continue;if(m===(1<<K)-1)continue; // choose complement pair by requiring first index, excludes all-set/unit
let sum=0,t=0;for(let j=0;j<K;j++)if(m>>j&1){sum+=ix[j];t++}let a=sum+Math.max(0,d-(K-t)),b=sum+Math.min(d,t),sgn=t%2?-1:1;if(b<H/2){mn+=sgn;mx+=sgn}else if(a>H/2){mn-=sgn;mx-=sgn}else{mn--;mx++}}
M=r.mobc<0?mn:mx;
}
let {base,sl,offset}=getSlope(ix),v=(base+r.mobc*M)*g;for(let i=0;i<K;i++)v+=sl[i]*(ix[i]-offset[i]);let ss=sl.slice().sort((a,b)=>b-a);for(let j=0;j<d;j++)v+=ss[j];if(v>=0)return 0n;
let rep=1,c=1;for(let j=1;j<K;j++){if(ix[j]===ix[j-1])c++;else{rep*=fac[c];c=1}}rep*=fac[c];
let den=BigInt(fac[K-1]*rep)*BigInt(g)*scale*ix.reduce((a,b)=>a*BigInt(b+1),1n),num=BigInt(-v)*BigInt(H)*BigInt(eul[K][d-1])*S;return num/den;
}
for(let K=2;K<=maxK;K++){let total=0n,N=0,positive=0;for(let d=1;d<K;d++){let sum=H-d;
function visit(ix,left,min){let t=K-ix.length;if(t===1){if(left<min||left>=edge[n]*g)return;let v=compareCell(ix.concat(left),d);if(v!==null){N++;if(v>0n){total+=v;positive++}}return}
for(let i=min;i<=Math.min(Math.floor(left/t),edge[n]*g-1);i++)visit(ix.concat(i),left-i,i)
}
visit([],sum,lo)}
ans.push({K,N,positive,total:String(total),value:Number(total)/1e18});
}
return {H,band,ans,cache:cache.size,total:ans.reduce((a,b)=>a+b.value,0)}
}
const out=certSlack(r,1000,4);
const expected=[
 {K:2,N:11,positive:11,total:"16997915443175580"},
 {K:3,N:7491,positive:7491,total:"2393148454404946"},
 {K:4,N:1252676,positive:1252676,total:"11973740547131425"}
];
for(let i=0;i<expected.length;i++) for(let k of Object.keys(expected[i])) assert.equal(out.ans[i][k],expected[i][k]);
const sum=out.ans.reduce((a,b)=>a+BigInt(b.total),0n);
assert.equal(sum,31364804444711951n); assert.ok(sum>31_000_000_000_000_000n);
console.log(JSON.stringify({H:out.H,band:out.band,ans:out.ans,numerator:sum.toString(),denominator:"1000000000000000000"}));
