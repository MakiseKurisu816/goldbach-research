// Independent directed replay of hard147_prime_output_positive_majorant_20270101.json.
// All pointwise checks and the labeled reciprocal-simplex convolution are exact integers.
const assert=require("node:assert/strict");
const r=require("./hard147_prime_output_positive_majorant_20270101.json");
const H=10000,S=10n**9n,D=10n**18n,lo=1470,E=r.edges.map(x=>10*x);
const fac=[1n,1n,2n,6n,24n,120n,720n],eul={2:[1n],3:[1n,1n],4:[1n,4n,1n],5:[1n,11n,11n,1n],6:[1n,26n,66n,26n,1n]};
const t2=[0,0,1,3,7,15,31],t3=[0,0,0,2,12,50,180],target=[0,0,0,0,6,36,150];
const P=new Map(r.plain),W=new Map(r.weighted.map(([s,i,c])=>[s+"_"+i,c])),F=new Map(r.full.map(([s,k,c])=>[s+"_"+k,c]));
const words=[...new Set([...r.plain.map(x=>x[0]),...r.weighted.map(x=>x[0]),...r.full.map(x=>x[0])])];
assert.equal(r.coefficient_scale,1000000); assert.equal(words.length,61);
let nNumeric=0,nGiant=0,nSplit=0;
for(let w of words){
 let q=w.split("").map(c=>r.edges[c.charCodeAt(0)-64]),s=q.reduce((a,b)=>a+b,0);
 if(s<=525){nNumeric++;continue;}
 if(w.length===1&&r.edges[w.charCodeAt(0)-65]>=525&&s<=598){nGiant++;continue;}
 let ok=false;
 for(let mask=1;mask<(1<<q.length)-1;mask++){
  let a=q.reduce((v,t,i)=>v+(mask>>i&1?t:0),0),b=s-a;
  if(2*(a+2*b)<1999&&875+20*a+8*b<7998&&73*a+39*b<31992)ok=true;
 }
 assert.ok(ok,w);nSplit++;
}
assert.equal(nNumeric,42);assert.equal(nGiant,5);assert.equal(nSplit,14);
for(let [w,k] of r.full){assert.equal(w,"Q");assert.ok(k>=2&&k<=4);assert.equal(r.edges[16],502);assert.equal(r.edges[17],513);}
let count=0,margins={};
for(let K=1;K<=6;K++){
 let min=Infinity;
 function rec(a,L,U,start){
  if(a.length===K){
   if(L>1000||U<1000)return;
   count++;
   let v=r.rank[0]+r.rank[1]*t2[K]+r.rank[2]*t3[K],sl=a.map(()=>0);
   for(let mask=1;mask<(1<<K);mask++){
    let ids=a.map((_,i)=>i).filter(i=>mask>>i&1),w=ids.map(i=>String.fromCharCode(65+a[i])).join("");
    v+=(P.get(w)||0)+(F.get(w+"_"+K)||0);
    for(let i of ids)sl[i]+=W.get(w+"_"+a[i])||0;
   }
   let rem=1000-L;
   let seg=sl.map((s,i)=>[s,r.edges[a[i]+1]-r.edges[a[i]]]).sort((a,b)=>a[0]-b[0]);
   for(let [s,c] of seg){let z=Math.min(c,rem);v+=s*z;rem-=z;}
   assert.equal(rem,0);assert.ok(Number.isSafeInteger(v));min=Math.min(min,v-target[K]*1e6);
   return;
  }
  for(let j=start;j<r.edges.length-1;j++){
   if(L+r.edges[j]*(K-a.length)>1000)break;
   rec(a.concat(j),L+r.edges[j],U+r.edges[j+1],j);
  }
 }
 rec([],0,0,0);margins[K]=min;
}
assert.equal(count,696);
assert.deepEqual(margins,{1:173,2:162,3:158,4:110,5:1,6:6784508});
function ceil(a,b){return (a+b-1n)/b;}
function array(l,h,mark,up){
 let a=[];
 for(let i=l;i<h;i++){
  if(mark){
   let n=S*BigInt(i-l+(up?1:0)),den=10n*BigInt(i+(up?0:1));
   a.push(up?ceil(n,den):n/den);
  }else{
   let den=BigInt(i+(up?0:1));a.push(up?ceil(S,den):S/den);
  }
 }
 return {l,a};
}
function conv(x,y,max){
 let l=x.l+y.l,z=Array(Math.max(0,Math.min(max-l+1,x.a.length+y.a.length-1))).fill(0n);
 for(let i=0;i<x.a.length&&i<z.length;i++){
  let q=x.a[i];if(!q)continue;
  let n=Math.min(y.a.length,z.length-i);
  for(let j=0;j<n;j++)z[i+j]+=q*y.a[j];
 }
 return {l,a:z};
}
let un=[[],[]];
for(let up=0;up<2;up++){
 un[up][0]={l:0,a:[1n]};
 for(let k=1;k<=6;k++)un[up][k]=conv(un[up][k-1],array(lo,H+1,0,up),H-1);
}
function integral(word,marked,K,up){
 let j=word.length;
 if(K===1)return j===0?D:0n;
 let ids=word.split("").map(c=>c.charCodeAt(0)-65),counts={};
 ids.forEach(i=>counts[i]=(counts[i]||0)+1);
 let rep=1n;for(let [i,k] of Object.entries(counts))rep*=fac[k-(+i===marked?1:0)];
 let c={l:0,a:[1n]},used=false;
 for(let i of ids){
  let flag=i===marked&&!used;if(flag)used=true;
  c=conv(c,array(E[i],E[i+1],flag,up),H-1);
 }
 let u=un[up][K-j],sum=0n;
 for(let d=1;d<K;d++){
  let n=H-d-c.l-u.l;if(n<0)continue;
  for(let i=Math.max(0,n-u.a.length+1);i<=Math.min(n,c.a.length-1);i++)sum+=eul[K][d-1]*c.a[i]*u.a[n-i];
 }
 let num=D*BigInt(H)*sum,den=S**BigInt(K)*fac[K-1]*fac[K-j]*rep;
 return up?ceil(num,den):num/den;
}
function all(word,marked,rank,up){
 let s=0n;
 for(let K=1;K<=6;K++){if(K<word.length||rank&&K!==rank)continue;s+=integral(word,marked,K,up);}
 return s;
}
let obj=0n,il=[],iu=[];
for(let K=1;K<=6;K++){il[K]=integral("",-1,K,0);iu[K]=integral("",-1,K,1);}
for(let j=0;j<3;j++){
 let c=r.rank[j],sum=0n;
 for(let K=1;K<=6;K++)sum+=BigInt(j===0?1:j===1?t2[K]:t3[K])*(c>=0?iu[K]:il[K]);
 obj+=BigInt(c)*sum;
}
for(let [w,c] of r.plain)obj+=BigInt(c)*all(w,-1,0,c>=0?1:0);
for(let [w,i,c] of r.weighted)obj+=BigInt(c)*all(w,i,0,c>=0?1:0);
for(let [w,k,c] of r.full)obj+=BigInt(c)*all(w,-1,k,c>=0?1:0);
let fp=il[1]+6n*il[4]+36n*il[5]+150n*il[6];
assert.equal(obj,2056847443113838117654806n);
assert.equal(fp,2123792533437190708n);
const den=D*1000000n,gap=fp*1000000n-obj;
assert.ok(gap>den*66n/1000n);
console.log(JSON.stringify({count,margins,nNumeric,nGiant,nSplit,il:il.map(String),iu:iu.map(String),Wupper:String(obj),den:String(den),FplusLower:String(fp),FplusDen:String(D),gap:String(gap)}));
