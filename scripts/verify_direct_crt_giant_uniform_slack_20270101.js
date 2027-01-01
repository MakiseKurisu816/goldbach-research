// R27 giant-marginal uniform negative-slack correction, no full-profile assumption.
// Run: node scripts/verify_direct_crt_giant_uniform_slack_20270101.js
const assert=require('node:assert/strict');
const r=require('./combined_bank_prime_upper_20270101.json');
const S=10n**18n;
function uniformGiantSlack(r){
 const eb=r.edges,P=new Map(r.plain),W=new Map(r.weighted.map(([j,i,c])=>[j+"_"+i,c]));
 let profiles=[];
 function rec(ids,lo,hi,min){
  if(ids.length&&lo<=467&&hi>=430){
   let K=ids.length+1,base=-r.scale+r.rankc*(2**(K-1)-1)-r.mobc,sl=ids.map(()=>0);
   for(let z=1;z<(1<<ids.length);z++){
    let is=ids.map((x,i)=>i).filter(i=>z>>i&1);
    let word=is.map(i=>String.fromCharCode(65+ids[i])).join("");
    base+=P.get(word)||0;for(let i of is)sl[i]+=W.get(word+"_"+ids[i])||0;
   }
   profiles.push({ids,lo,hi,base,sl});
  }
  if(ids.length>=5)return;
  for(let j=min;j<eb.length-1&&lo+eb[j]<=467;j++)rec(ids.concat(j),lo+eb[j],hi+eb[j+1],j);
 }
 rec([],0,0,0);
 let rows=[],total=0n;
 for(let j=534;j<569;j++){
  let U=-Infinity;
  for(let f of profiles){
   let need=Math.max(0,1000-(j+1)-f.lo),cap=Math.min(f.hi-f.lo,1000-j-f.lo);
   if(cap<need)continue;
   let seg=f.ids.map((v,i)=>({s:f.sl[i],n:eb[v+1]-eb[v]})).sort((x,y)=>y.s-x.s);
   let score=f.base,used=0;
   for(let t of seg){
    let len=Math.min(t.n,cap-used);
    if(t.s<=0)len=Math.min(len,Math.max(0,need-used));
    score+=t.s*len;used+=len;
   }
   if(score>U)U=score;
  }
  assert(Number.isSafeInteger(U)&&U<0);
  // -U/10^6 divided by (j+1)/1000 bounds slack per giant angle.
  // Each cell's log-giant principal >= .561426 * .001 / .08.
  total+=S*BigInt(-U)*561426n*1000n/(1000000n*1000000n*80n*BigInt(j+1));
  rows.push([j,U]);
 }
 return {profiles:profiles.length,rows,total};
}
function certShortAnchorSlack(r,H=1000,maxK=4,band=[5020,5135]){
const edge=r.edges,n=edge.length-1,scale=BigInt(r.scale),P=new Map(r.plain),W=new Map(r.weighted.map(([j,i,c])=>[j+"_"+i,c])),F=new Map(r.full.map(([j,K,c])=>[j+"_"+K,c])),S=10n**18n,lo=80*H/1000,upper=Math.floor((band[1]/10000)*H),lower=Math.ceil((band[0]/10000)*H);
if(H%1000)throw Error("aligned bins");let g=H/1000,bins=Array(H).fill(-1);for(let i=0;i<n;i++)for(let j=edge[i]*g;j<edge[i+1]*g;j++)bins[j]=i;
const fac=[1,1,2,6,24,120,720],eul={2:[1],3:[1,1],4:[1,4,1],5:[1,11,11,1]};
let cache=new Map(),ans=[];
function getSlope(k){
let b=k.map(i=>bins[i]),K=k.length,key=b.join(",");if(cache.has(key))return cache.get(key);
let base=-r.scale+r.rankc*(2**(K-1)-1),sl=Array(K).fill(0);
for(let mask=1;mask<(1<<K);mask++){let ids=[];for(let i=0;i<K;i++)if(mask>>i&1)ids.push(i);if(ids.some(i=>b[i]===-1))continue;let word=ids.map(i=>String.fromCharCode(65+b[i])).join("");base+=(P.get(word)||0)+(F.get(word+"_"+K)||0);for(let i of ids)sl[i]+=W.get(word+"_"+b[i])||0;}
let out={base,sl,offset:b.map(i=>i<0?0:edge[i]*g)};cache.set(key,out);return out
}
function compareCell(ix,d){let K=ix.length,ok=false; if(ix[K-1]<534||ix[K-1]>=569)return null;
for(let m=1;m<(1<<K)-1&&!ok;m++){let sum=0,t=0;for(let j=0;j<K;j++)if(m>>j&1){sum+=ix[j];t++}let a=sum+Math.max(0,d-(K-t)),b=sum+Math.min(d,t);if(a>=lower&&b<=upper)ok=true}
if(ok||!ix.some(i=>i>=80*g&&i+1<=81*g))return null;
let M=-1;if(K%2&&bins[ix[K-1]]>=0){let mn=0,mx=0;for(let m=1;m<(1<<K);m++){if(!(m&1))continue;if(m===(1<<K)-1)continue; // choose complement pair by requiring first index, excludes all-set/unit
let sum=0,t=0;for(let j=0;j<K;j++)if(m>>j&1){sum+=ix[j];t++}let a=sum+Math.max(0,d-(K-t)),b=sum+Math.min(d,t),sgn=t%2?-1:1;if(b<H/2){mn+=sgn;mx+=sgn}else if(a>H/2){mn-=sgn;mx-=sgn}else{mn--;mx++}}
M=r.mobc<0?mn:mx;
}
let {base,sl,offset}=getSlope(ix),v=(base+r.mobc*M)*g;for(let i=0;i<K;i++)v+=sl[i]*(ix[i]-offset[i]);let ss=sl.slice().sort((a,b)=>b-a);for(let j=0;j<d;j++)v+=ss[j];if(v>=0)return 0n;
let rep=1,c=1;for(let j=1;j<K;j++){if(ix[j]===ix[j-1])c++;else{rep*=fac[c];c=1}}rep*=fac[c];
let den=BigInt(fac[K-1]*rep)*BigInt(g)*scale*ix.reduce((a,b)=>a*BigInt(b+1),1n),num=BigInt(-v)*BigInt(H)*BigInt(eul[K][d-1])*S;return num/den;
}
for(let K=2;K<=maxK;K++){let total=0n,N=0,positive=0;for(let d=1;d<K;d++){let sum=H-d;
function visit(ix,left,min){let t=K-ix.length;if(t===1){if(left<min||left>=H)return;let v=compareCell(ix.concat(left),d);if(v!==null){N++;if(v>0n){total+=v;positive++}}return}
for(let i=min;i<=Math.min(Math.floor(left/t),H-1);i++)visit(ix.concat(i),left-i,i)
}
visit([],sum,lo)}
ans.push({K,N,positive,total:String(total),value:Number(total)/1e18});
}
return {H,band,ans,cache:cache.size,total:ans.reduce((a,b)=>a+b.value,0)}
}

function markerOverlap(r){
 const E=r.edges.map(x=>10*x),p=Object.fromEntries(r.plain),w={},full={};
 for(let[a,i,v]of r.weighted){w[a]??={};w[a][i]=v}
 for(let[a,K,v]of r.full){full[a]??={};full[a][K]=v}
 const bin=(a,b)=>{for(let i=0;i<E.length-1;i++)if(a>=E[i]&&b<=E[i+1])return i;return -1};
 let total=0n,nb=0;
 // Rank1 old marker q>.918 is disjoint. Remove every old rank2 cell
 // touching the new giant interval, including cells crossing either endpoint.
 for(let a=810;a<818;a++)for(let b=820;b<3930;b+=10){
  let lo=[a,b],hi=[a+1,b+10];if(hi[0]+hi[1]>4750)continue;
  let qlo=10000-hi[0]-hi[1],qhi=10000-lo[0]-lo[1];if(qhi<5340||qlo>5690)continue;
  let ids=lo.map((v,i)=>bin(v,hi[i]));if(ids.some(i=>i<0))continue;
  let bound=-Infinity;
  for(let X of[a,a+1])for(let Y of[b,b+10]){
   let v=[X,Y],D=10*(r.rankc*3-r.mobc-r.scale);
   for(let q=1;q<4;q++){
    let ix=[];for(let i=0;i<2;i++)if(q>>i&1)ix.push(i);
    let word=ix.map(i=>String.fromCharCode(65+ids[i])).sort().join("");
    D+=10*((p[word]??0)+(full[word]?.[3]??0));let ww=w[word]??{};
    for(let i of ix)D+=(ww[ids[i]]??0)*(v[i]-E[ids[i]]);
   }
   bound=Math.max(bound,D);
  }
  assert(bound<=0);
  total+=S*10000n*10n*BigInt(-bound)/(BigInt(hi[0])*BigInt(hi[1])*BigInt(10000-lo[0]-lo[1])*10000000n);nb++;
 }
 return {total,nb};
}
const u=uniformGiantSlack(r),a=certShortAnchorSlack(r,1000,4),b=markerOverlap(r);
const debitA=a.ans.reduce((z,x)=>z+BigInt(x.total),0n),debitB=b.total;
assert.equal(u.profiles,80);
assert.equal(u.total,14287215401327007n);
assert.equal(debitA,642509634569689n);
assert.equal(debitB,192963803845559n);
assert.equal(b.nb,289);
const old=160848876259956204n;
const total=old+u.total-debitA-debitB;
assert.equal(total,174300618222867963n);
console.log(JSON.stringify({cells:u.rows,uniform:u.total.toString(),shortOverlap:debitA.toString(),markerOverlap:debitB.toString(),cumulative:total.toString(),denominator:S.toString()}));
