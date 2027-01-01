// R28 exact incremental corrections on calibrated giant and anchored-profile margins.
// Run node scripts/verify_anchored_subtracted_giant_marginal_slack_20270101.js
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

// exact unanchored residual marginal correction on .570-.597; R28
const assert=require('node:assert/strict');
const r=require('./combined_bank_prime_upper_20270101.json');
const S=10n**18n;
const P=new Map(r.plain), W=new Map(r.weighted.map(([s,i,v])=>[s+"_"+i,v]));
const e=r.edges;
function bin(a){return e.findIndex((x,i)=>i<e.length-1&&x<=a&&a<e[i+1]);}
function score(ix,d){
 const b=ix.map(bin), K=ix.length+1;
 let v=-r.scale+r.rankc*(2**(K-1)-1)-r.mobc, slopes=ix.map(()=>0);
 for(let mask=1;mask<(1<<ix.length);mask++){
  let ids=ix.map((_,i)=>i).filter(i=>mask>>i&1);
  let s=ids.map(i=>String.fromCharCode(65+b[i])).join("");
  v+=P.get(s)||0;
  for(let i of ids)slopes[i]+=W.get(s+"_"+b[i])||0;
 }
 ix.forEach((a,i)=>v+=slopes[i]*(a-e[b[i]]));
 // q has slope 0; maximize on the exact sum-d unit cube slice
 slopes.push(0);slopes.sort((a,b)=>b-a);
 for(let i=0;i<d;i++)v+=slopes[i];
 return v;
}

function residualMarginal(lo,hi,old=new Map()){
 const fac=[1n,1n,2n,6n],eul={2:[1n],3:[1n,1n],4:[1n,4n,1n]};
 let total=0n,mass=0n,rows=[];
 for(let j=lo;j<hi;j++){
  let U=-Infinity,M=0n,n=0;
  for(let K=2;K<=4;K++)for(let d=1;d<K;d++){
   function visit(ix,left,min){
    if(ix.length===K-2){
     if(left<min||left>=525)return;
     let a=ix.concat(left); U=Math.max(U,score(a,d)); n++;
     let rep=1n,r=1;
     for(let i=1;i<a.length;i++)if(a[i]===a[i-1])r++;else{rep*=fac[r];r=1}
     rep*=fac[r];
     M+=S*eul[K][d-1]/(fac[K-1]*rep*a.reduce((p,i)=>p*BigInt(i+1),1n));
     return;
    }
    for(let i=min;i<=Math.min(524,Math.floor(left/(K-1-ix.length)));i++)visit(ix.concat(i),left-i,i);
   }
   visit([],1000-j-d,147);
  }
  assert(Number.isSafeInteger(U)&&U<=0);
  const gain=Math.max(0,(old.get(j)||0)-U);
  const C=M*BigInt(gain)*1000n/(1000000n*BigInt(j+1));
  rows.push([j,U,String(M),String(C),n]);total+=C;mass+=M;
 }
 return {rows,total:String(total),mass:String(mass)};
}
const out1=residualMarginal(570,597),out2=residualMarginal(534,569,new Map(uniformGiantSlack(r).rows));


function giantSlack(r,H=1000,loG=526,hiG=532,minRes=82,maxK=6,mean=true){
const edge=r.edges,n=edge.length-1,scale=BigInt(r.scale),P=new Map(r.plain),W=new Map(r.weighted.map(([j,i,c])=>[j+"_"+i,c])),F=new Map(r.full.map(([j,K,c])=>[j+"_"+K,c])),S=10n**18n;
if(H%1000)throw Error("aligned bins");let g=H/1000,bins=Array(H).fill(-1);for(let i=0;i<n;i++)for(let j=edge[i]*g;j<edge[i+1]*g;j++)bins[j]=i;
const fac=[1,1,2,6,24,120,720],eul={2:[1],3:[1,1],4:[1,4,1],5:[1,11,11,1],6:[1,26,66,26,1]};
let cache=new Map(),ans=[]; const old=new Map(uniformGiantSlack(r).rows);
function get(k){
let b=k.map(i=>bins[i]),K=k.length,key=b.join(",");if(cache.has(key))return cache.get(key);
let base=-r.scale+r.rankc*(2**(K-1)-1)-r.mobc,sl=Array(K).fill(0);
for(let mask=1;mask<(1<<(K-1));mask++){let ids=[];for(let i=0;i<K-1;i++)if(mask>>i&1)ids.push(i);let word=ids.map(i=>String.fromCharCode(65+b[i])).join("");base+=(P.get(word)||0)+(F.get(word+"_"+K)||0);for(let i of ids)sl[i]+=W.get(word+"_"+b[i])||0}
let out={base,sl,offset:b.map(i=>i<0?0:edge[i]*g)};cache.set(key,out);return out
}
function cell(ix,d){let K=ix.length,{base,sl,offset}=get(ix),v=base*g;for(let i=0;i<K;i++)v+=sl[i]*(ix[i]-offset[i]);let q=1;if(mean){v=K*v+d*sl.reduce((a,b)=>a+b,0);q=K}else{let ss=sl.slice().sort((a,b)=>b-a);for(let j=0;j<d;j++)v+=ss[j]}v-=q*g*(old.get(ix[K-1])||0); if(v>=0)return 0n;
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



const out3=giantSlack(r,1000,534,569,82,6,true);
const mid=require('./combined_bank_middle_minorant_20270101.json');
assert.deepEqual(r.edges,mid.edges);assert.equal(r.rankc,mid.rankc);assert.equal(r.mobc,mid.mobc);
const Mp=new Map(mid.plain),Mw=new Map(mid.weighted.map(([s,i,c])=>[s+"_"+i,c]));
for(const [s,v] of P) assert.equal(v-(Mp.get(s)||0),s.length===1?1000*e[s.charCodeAt(0)-65]:0);
for(const [s,v] of W) assert.equal(v-(Mw.get(s)||0),s.split('_')[0].length===1?1000:0);
assert.equal(P.size,Mp.size);assert.equal(W.size,Mw.size);
assert.equal(out1.total,"9863812339899106");
assert.equal(out1.mass,"103821824310368136");
assert.equal(out2.total,"22855026231847691");
assert.equal(out2.mass,"133833243557674065");
assert.equal(out3.total,"23744099872290031");
const total=197743427976355653n+BigInt(out1.total)+BigInt(out2.total)+BigInt(out3.total);
assert.equal(total,254206366420392481n);
console.log(JSON.stringify({newBand:out1,oldBandUnanchored:out2,oldBandAnchored:out3,cumulative:String(total)}));
