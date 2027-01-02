// R103: directed Q=10^24 replay, ordered and grouped independent log bounds.
'use strict';
const Q=10n**24n,Z=[0n,0n],O=[Q,Q];
const A=(x,y)=>[x[0]+y[0],x[1]+y[1]];
const S=(x,y)=>[x[0]-y[1],x[1]-y[0]];
const M=(x,y)=>{if(x[0]<0n||y[0]<0n)throw Error('negative factor');return [x[0]*y[0]/Q,(x[1]*y[1]+Q-1n)/Q]};
const D=(x,n)=>[x[0]/n,(x[1]+n-1n)/n];
const R=(n,d)=>[n*Q/d,(n*Q+d-1n)/d];
const F=n=>{let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f};
const prod=a=>a.reduce(M,O);
function logOrdered(l,v){
 let t=R(BigInt(v-l),BigInt(v+l)),t2=M(t,t),p=t,s=Z;
 for(let k=0;k<12;k++){s=A(s,D(p,BigInt(2*k+1)));p=M(p,t2)}
 let f=25n*(Q-t2[1]);return [2n*s[0],2n*(s[1]+(p[1]*Q+f-1n)/f)];
}
function logGrouped(l,v){
 const t=R(BigInt(v-l),BigInt(v));let p=t,s=Z;
 for(let k=1;k<=24;k++){s=A(s,D(p,BigInt(k)));p=M(p,t)}
 const f=25n*(Q-t[1]);return [s[0],s[1]+(p[1]*Q+f-1n)/f];
}
const bounds=[[2010,2100],[2510,2600]];
const moments=log=>bounds.map(([l,v])=>[log(l,v),R(BigInt(v-l),10000n),R(BigInt(v*v-l*l),200000000n)]);
function seq(k,ids){if(k===0)return [[]];return seq(k-1,ids).flatMap(a=>ids.map(b=>a.concat(b)))}
function check(a,cut){
 const l=a.reduce((s,b)=>s+bounds[b][0],0),v=a.reduce((s,b)=>s+bounds[b][1],0);
 if(l>cut)return 1;if(v<cut)return -1;throw Error('boundary '+a+' '+cut);
}
function integralOrdered(a,B){
 let first=Z,second=Z;
 for(let i=0;i<a.length;i++){
  first=A(first,prod(a.map((b,k)=>B[b][k===i?1:0])));
  second=A(second,prod(a.map((b,k)=>B[b][k===i?2:0])));
  for(let j=i+1;j<a.length;j++){let p=prod(a.map((b,k)=>B[b][k===i||k===j?1:0]));second=A(second,A(p,p))}
 }
 return S(first,second).map(x=>6n*x);
}
function ordered(ids){
 const B=moments(logOrdered);let sum=Z;
 for(let j=1;j<=4;j++)for(const a of seq(j,ids)){
  if(check(a,10000)>0||check(a,5000)<0)continue;
  let g=Z;
  for(let h=0;h<=4-j;h++){let term=Z;
   for(const b of seq(h,ids))if(check(a.concat(b),10000)<0)term=A(term,prod(b.map(i=>B[i][0])));
   term=D(term,F(h));g=h%2?S(g,term):A(g,term);
  }
  sum=A(sum,D(M(integralOrdered(a,B),g),F(j)));
 }
 return sum;
}
function pow(a,n){let z=O;for(let i=0;i<n;i++)z=M(z,a);return z}
function integralGrouped(a,b,B){
 let f=Z,s=Z;const counts=[a,b],ns=[...Array(a).fill(0),...Array(b).fill(1)];
 for(let i=0;i<2;i++){let n=counts[i];if(!n)continue;let rest=ns.slice();rest.splice(rest.indexOf(i),1);let p=rest.reduce((x,k)=>M(x,B[k][0]),O);
  for(let j=0;j<n;j++){f=A(f,M(B[i][1],p));s=A(s,M(B[i][2],p))}}
 for(let j=0;j<ns.length;j++)for(let k=j+1;k<ns.length;k++){let p=ns.reduce((x,i,l)=>M(x,B[i][l===j||l===k?1:0]),O);s=A(s,A(p,p))}
 return S(f,s).map(x=>6n*x);
}
function feasible(a,b){return a+b<=4&&!(a===0&&b===4)}
function grouped(lo,hi){
 let B=moments(logGrouped),j=Z;
 for(let a=0;a<=(lo?4:0);a++)for(let b=0;b<=(hi?4:0);b++){
  if(!feasible(a,b)||2010*a+2510*b<=5000)continue;
  let g=Z;
  for(let c=0;c<=(lo?4:0);c++)for(let d=0;d<=(hi?4:0);d++){
   if(!feasible(a+c,b+d))continue;
   const t=D(M(pow(B[0][0],c),pow(B[1][0],d)),F(c)*F(d));g=(c+d)%2?S(g,t):A(g,t);
  }
  j=A(j,D(M(integralGrouped(a,b,B),g),F(a)*F(b)));
 }
 return j;
}
const orderedRows=[ordered([0]),ordered([1]),ordered([0,1])], groupedRows=[grouped(true,false),grouped(false,true),grouped(true,true)];
const [a,b,c]=orderedRows;
if(c[0]<=a[1]+b[1] || 10000n*c[0]<=10578n*b[1])throw Error('strict gain failed');
for(let k=0;k<3;k++)if(orderedRows[k][0]>groupedRows[k][1]||groupedRows[k][0]>orderedRows[k][1])throw Error('disjoint verifier intervals');
const [X,Y,W]=[1970,2170,1171],lo=2010,hi=2600;
const margins=[lo-X,10000-2*hi-Y-2*W,32*(20000-hi-X-5*Y-2*W)-70000,16*(20000-X)-23*hi-73*Y-39*W];
if(margins.some(x=>x<=0))throw Error('margin');
const receipt={ordered:orderedRows.map(x=>x.map(String)),grouped:groupedRows.map(x=>x.map(String)),margins};
console.log(JSON.stringify(receipt,null,2));
