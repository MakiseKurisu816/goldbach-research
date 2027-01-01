// R27 exact disjoint full-profile slack using the actual numeric-variance regrouping.
// Original R25 coefficient file; rank3–6, giant in [.570,.836],
// residual factors >= .082 and at least one literal factor in [.082,.147].
const assert=require('node:assert/strict');
const r=require('./combined_bank_prime_upper_20270101.json');
function giantSlack(r,H=1000,loG=526,hiG=532,minRes=82,maxK=6,mean=true){
const edge=r.edges,n=edge.length-1,scale=BigInt(r.scale),P=new Map(r.plain),W=new Map(r.weighted.map(([j,i,c])=>[j+"_"+i,c])),F=new Map(r.full.map(([j,K,c])=>[j+"_"+K,c])),S=10n**18n;
if(H%1000)throw Error("aligned bins");let g=H/1000,bins=Array(H).fill(-1);for(let i=0;i<n;i++)for(let j=edge[i]*g;j<edge[i+1]*g;j++)bins[j]=i;
const fac=[1,1,2,6,24,120,720],eul={2:[1],3:[1,1],4:[1,4,1],5:[1,11,11,1],6:[1,26,66,26,1]};
let cache=new Map(),ans=[];
function get(k){
let b=k.map(i=>bins[i]),K=k.length,key=b.join(",");if(cache.has(key))return cache.get(key);
let base=-r.scale+r.rankc*(2**(K-1)-1)-r.mobc,sl=Array(K).fill(0);
for(let mask=1;mask<(1<<(K-1));mask++){let ids=[];for(let i=0;i<K-1;i++)if(mask>>i&1)ids.push(i);let word=ids.map(i=>String.fromCharCode(65+b[i])).join("");base+=(P.get(word)||0)+(F.get(word+"_"+K)||0);for(let i of ids)sl[i]+=W.get(word+"_"+b[i])||0}
let out={base,sl,offset:b.map(i=>i<0?0:edge[i]*g)};cache.set(key,out);return out
}
function cell(ix,d){let K=ix.length,{base,sl,offset}=get(ix),v=base*g;for(let i=0;i<K;i++)v+=sl[i]*(ix[i]-offset[i]);let q=1;if(mean){v=K*v+d*sl.reduce((a,b)=>a+b,0);q=K}else{let ss=sl.slice().sort((a,b)=>b-a);for(let j=0;j<d;j++)v+=ss[j]}if(v>=0)return 0n;
let rep=1,c=1;for(let j=1;j<K;j++){if(ix[j]===ix[j-1])c++;else{rep*=fac[c];c=1}}rep*=fac[c];
let den=BigInt(fac[K-1]*rep*q)*BigInt(g)*scale*ix.reduce((a,b)=>a*BigInt(b+1),1n),num=BigInt(-v)*BigInt(H)*BigInt(eul[K][d-1])*S;return num/den
}
for(let K=3;K<=maxK;K++){let total=0n,N=0,positive=0;for(let d=1;d<K;d++)for(let q=loG*g;q<hiG*g;q++){let sum=H-d-q;
function visit(ix,left,min){let t=K-1-ix.length;if(t===1){if(left<min||left>=525*g)return;if((ix.length?ix[0]:left)>=147*g)return;N++;let v=cell(ix.concat(left,q),d);if(v>0n){total+=v;positive++}return}
for(let i=min;i<=Math.min(Math.floor(left/t),525*g-1,ix.length===0?147*g-1:525*g-1);i++)visit(ix.concat(i),left-i,i)
}
visit([],sum,minRes*g)}
ans.push({K,N,positive,total:String(total),value:Number(total)/1e18})
}
return {H,loG,hiG,minRes,mean,ans,cache:cache.size,total:String(ans.reduce((s,v)=>s+BigInt(v.total),0n))}
}

const out=giantSlack(r,1000,570,836,82,6,true);
const expected=[
[3,26195,"18498487917364247"],
[4,531898,"4615528783971717"],
[5,843489,"328686697635276"],
[6,3247,"106354516450"]];
for(let i=0;i<expected.length;i++){
 const [K,N,total]=expected[i];assert.equal(out.ans[i].K,K);
 assert.equal(out.ans[i].N,N);assert.equal(out.ans[i].positive,N);
 assert.equal(out.ans[i].total,total);
}
assert.equal(out.total,"23442809753487690");
assert.equal(BigInt(out.total)+174300618222867963n,197743427976355653n);
console.log(JSON.stringify(out));
