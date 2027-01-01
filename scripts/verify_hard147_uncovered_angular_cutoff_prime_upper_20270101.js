
"use strict";
const assert=require("node:assert/strict");
const C=require("./hard147_uncovered_angular_cutoff_prime_upper_20270101.json");
const H=1000,S=10n**18n,E=C.edges,F=[1,1,2,6,24,120,720];
const eul={2:[1],3:[1,1],4:[1,4,1],5:[1,11,11,1],6:[1,26,66,26,1]};
assert.equal(E[0],147);assert.equal(E[E.length-1],1000);assert.equal(C.scale,1000000);
for(let i=1;i<E.length;i++)assert.ok(E[i]>E[i-1]);
const W=new Map();
for(let [w,c] of C.word_coefficients){
 assert.ok(Number.isSafeInteger(c));
 assert.ok(w.length>0&&w.every((x,i)=>Number.isSafeInteger(x)&&x>=0&&x<E.length-1&&(!i||x>=w[i-1])));
 assert.ok(w.reduce((s,i)=>s+E[i+1],0)<=599);
 assert.ok(!W.has(w.join(",")));W.set(w.join(","),c);
}
assert.equal(W.size,228);
const scores=new Map(),boundsByRank={};let nProf=0,nCovered=0;
function subsets(k,arrlo,arrhi){
 let K=k.length,N=1<<K,L=arrlo.reduce((a,b)=>a+b,0),U=arrhi.reduce((a,b)=>a+b,0);
 let a=new Int32Array(N),b=new Int32Array(N),z=new Int32Array(N),A=new Int32Array(N),B=new Int32Array(N);
 for(let m=1;m<N;m++){let bit=m&-m,j=31-Math.clz32(bit);a[m]=a[m-bit]+arrlo[j];b[m]=b[m-bit]+arrhi[j];z[m]=z[m-bit]+1;}
 for(let m=1;m<N;m++){A[m]=Math.max(a[m],H-(U-b[m]));B[m]=Math.min(b[m],H-(L-a[m]));}
 return {A,B,z,N};
}
function eligible(A,B,z,N){
 for(let m=1;m<N-1;m++){
  let a=A[m],b=B[m];
  if(a>=502&&b<=532)return true;
  if(z[m]>=2&&a>=514&&b<=549){
   for(let s=(m-1)&m;s;s=(s-1)&m){
    let l=A[s],u=B[s];
    if(2*u>a)continue;
    if(3*b-l-1499<=-2&&7*b+u<=3996&&8*b-2*l+1003-6000<=-4&&8*b+1003-6000<=-4)return true;
   }
  }
 }
 return false;
}
function coarse(k,L,U,min){
 let K=k.length;
 if(L<=H&&H<=U&&K){
  let {A,B,z,N}=subsets(k,k.map(i=>E[i]),k.map(i=>E[i+1]));
  if(eligible(A,B,z,N))nCovered++;
  else{
   let v=C.rank[0]+C.rank[1]*(2**(K-1)-1)+C.rank[2]*(3**K-3*2**K+3)/3;
   for(let m=1;m<N-1;m++)v+=W.get(k.filter((_,i)=>m>>i&1).join(","))||0;
   let target=K===1?C.scale:0;
   let raw=v;
   for(let [j,t,c]of C.cutoff_coefficients){assert.ok(c<=0&&t<=599);let possible=0;for(let m=1;m<N-1;m++)if(z[m]===j&&A[m]<=t)possible++;v+=c*possible;}
   assert.ok(Number.isSafeInteger(v)&&v>=target);
   boundsByRank[K]=Math.min(boundsByRank[K]??Infinity,v-target);
   scores.set(k.join(","),raw);nProf++;
  }
 }
 if(K===6)return;
 for(let j=min;j<E.length-1;j++){
  if(L+E[j]>H)break;
  coarse(k.concat(j),L+E[j],U+E[j+1],j);
 }
}
coarse([],0,0,0);assert.equal(nProf,1792);
console.log(JSON.stringify({coarseUncovered:nProf,coarseCovered:nCovered,rankMargins:boundsByRank}));
const bin=Array.from({length:1000},(_,x)=>E.findIndex((v,i)=>i<E.length-1&&v<=x&&x<E[i+1]));
let rows=[],total=BigInt(C.scale)*S;
for(let K=2;K<=6;K++){
 const N=1<<K,full=N-1,x=new Int32Array(K);
 const a=new Int32Array(N),z=new Int32Array(N),bits=new Int32Array(N),ids=new Int32Array(N),A=new Int32Array(N),B=new Int32Array(N);
 for(let m=1;m<N;m++){bits[m]=m&-m;ids[m]=31-Math.clz32(bits[m]);z[m]=z[m-bits[m]]+1}
 let cnt=0,covered=0,upper=0n;
 for(let d=1;d<K;d++){
  function rec(j,left,min){
   if(j===K-1){
    if(left<min||left>=H)return;x[j]=left;
    for(let u=1;u<N;u++){a[u]=a[u-bits[u]]+x[ids[u]];A[u]=a[u]+Math.max(0,d-(K-z[u]));B[u]=a[u]+Math.min(d,z[u]);}
    cnt++;if(eligible(A,B,z,N)){covered++;return;}
    let key=Array.from(x,i=>bin[i]).join(",");
    let score=scores.get(key);assert.ok(score!==undefined);
    for(let [j,t,c]of C.cutoff_coefficients){let definite=0;for(let m=1;m<full;m++)if(z[m]===j&&B[m]<=t)definite++;score+=c*definite;}assert.ok(score>=0);
    if(!score)return;
    let rep=1,c=1,prod=1n;
    for(let j=0;j<K;j++){prod*=BigInt(x[j]);if(j&&x[j]===x[j-1])c++;else{rep*=F[c];c=1}}
    rep*=F[c];
    let num=S*BigInt(H*eul[K][d-1]),den=BigInt(F[K-1]*rep)*prod;
    upper+=BigInt(score)*((num+den-1n)/den);
    return;
   }
   for(let i=min;i<=Math.floor(left/(K-j));i++){x[j]=i;rec(j+1,left-i,i)}
  }
  rec(0,H-d,147);
 }
 total+=upper;
 let row={K,cnt,covered,upper:String(upper)};rows.push(row);console.log(JSON.stringify(row));
}
assert.deepEqual(boundsByRank,{1:0,2:0,3:0,4:0,5:0,6:0});
assert.deepEqual(rows,[
{K:2,cnt:353,covered:30,upper:"0"},
{K:3,cnt:52360,covered:14492,upper:"1397476086510938553289"},
{K:4,cnt:1488968,covered:977253,upper:"183956633373422579945081"},
{K:5,cnt:7379100,covered:6115217,upper:"9587893413702158570881"},
{K:6,cnt:1795266,covered:1794203,upper:"50106053900595921"}
]);
assert.equal(total,1194942052979689577665172n);
assert.ok(total*1000n<1195n*BigInt(C.scale)*S);
console.log(JSON.stringify({upper:String(total),den:String(BigInt(C.scale)*S)}));
