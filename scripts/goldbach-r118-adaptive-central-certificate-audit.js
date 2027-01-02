// R112 exact rational projection of flexible receiving group targets.
'use strict';
const S=1000000n,ell=1000n,smooth=500n,r=300n;
function eliminate(rows,idx){
 const pos=[],neg=[],zero=[];for(const row of rows){if(row[idx]>0n)pos.push(row);else if(row[idx]<0n)neg.push(row);else zero.push(row)}
 const out=zero.slice();for(const p of pos)for(const n of neg){const a=p[idx],b=-n[idx];out.push(p.map((x,i)=>b*x+a*n[i]))}return out
}
function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
function min(a,b){return cmp(a,b)<=0?a:b}function max(a,b){return cmp(a,b)>=0?a:b}
function interval(q,A,l=100000n,v=335000n,sig=5000n){
 const [A1,A2,A3]=A;
 // Each row [coefficient u, coefficient t1, coefficient t2, RHS].
 let rows=[[0n,-1n,0n,-(A1+r)],[0n,0n,-1n,-(A2+r)],
 [0n,1n,1n,q-A3-sig-ell-smooth-r],[-1n,1n,0n,-sig-r],
 [2n,-2n,-1n,S-2n*q-r],
 [32n,-32n,96n,57n*S-64n*q-96n*sig-32n*r],
 [46n,-46n,68n,64n*S-78n*q-68n*sig-32n*r]];
 rows=eliminate(eliminate(rows,2),1);
 let lo=[l,1n],hi=[v,1n];
 for(const [a,b,c,d] of rows){if(b||c)throw Error('elim');if(!a){if(d<0n)return null;continue}
  if(a>0n)hi=min(hi,[d,a]);else lo=max(lo,[-d,-a]);
 }
 return cmp(lo,hi)<=0?[lo,hi]:null;
}
function cover(atoms,q,l=100000n,v=335000n,sig=5000n){
 let ints=[];function walk(i,A){if(i===atoms.length){let a=interval(q,A,l,v,sig);if(a)ints.push({A:A.slice(),a});return;}
 for(let j=0;j<3;j++){A[j]+=atoms[i];walk(i+1,A);A[j]-=atoms[i]}}
 walk(0,[0n,0n,0n]);ints.sort((x,y)=>cmp(x.a[0],y.a[0]));
 let union=[];for(const {a:[lo,hi]} of ints){if(union.length&&cmp(lo,union.at(-1)[1])<=0)union.at(-1)[1]=max(hi,union.at(-1)[1]);else union.push([lo,hi]);}
 return {atoms,q,intervals:ints,union,covered:union.some(([x,y])=>cmp(x,[l,1n])<=0&&cmp(y,[v,1n])>=0)}
}

const R0=999800n,R1=1000000n,gm=100n,eps0=1000n;
function ceilf(a,b){return (a+b-1n)/b}
function mx(a,b){return a>b?a:b}function mn(a,b){return a<b?a:b}
function merge(U){U=U.filter(([a,b])=>a<=b).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);let V=[];for(const[a,b]of U){if(V.length&&a<=V.at(-1)[1])V.at(-1)[1]=mx(b,V.at(-1)[1]);else V.push([a,b])}return V}
function maynard(atoms,T,sig){
 let total=atoms.reduce((a,b)=>a+b,0n),bal=[],tern=-1n,tw=null;
 for(let m=0;m<(1<<atoms.length);m++){
 let A=0n;for(let j=0;j<atoms.length;j++)if((m>>j)&1)A+=atoms[j];
 let low=A+r,high=T-(total-A)-sig-ell-smooth-r;
 if(low>high)continue;
 let t=mx(low,ceilf(12n*T-4n*S+300n,5n));
 if(t<=high){
   let u0=2n*T-S+t+sig+r,u1=S-t-sig-r;
   if(u0<=u1)bal.push([u0,u1]);
 }
 let opt=2n*(S-T-sig)/3n;
 opt=mx(low,mn(high,opt));
 let cap=mn(2n*S-3n*T-opt-sig,opt/2n-2n*T+S)-r;
 if(cap>tern){tern=cap;tw={A,t:opt,cap,low,high}}
 }
 return {bal:merge(bal),tern,tw}
}
function cert(atoms,T,sig){
 let U=cover(atoms,T,2000n,494000n,sig).union.map(([a,b])=>[ceilf(a[0],a[1])+gm,b[0]/b[1]-gm]);
 const ma=maynard(atoms,T,sig);U=merge(U.concat(ma.bal));
 const sym=merge(U.concat(U.map(([a,b])=>[R1-b,R0-a])));
 for(const [a,b] of sym){
  let w=mx(a,R1-b)+gm;
  if(w>=399800n||R0-w<=T+eps0)continue;
  let h=(3n*w-R0)/2n;
  if(ma.tern<=0n)continue;
  let small=ma.tern-500n; // smooth <= .0001, strict .0004 slack
  if(h<=small || U.some(([l,v])=>l<=small&&h<=v)){
   return {atoms,T,sig,U,bal:ma.bal,sym,w,h,tern:ma.tern,tw:ma.tw};
  }
 }return null
}

function prior(atoms,T,sig){let U=cover(atoms,T,2000n,494000n,sig).union.map(([a,b])=>[ceilf(a[0],a[1])+gm,b[0]/b[1]-gm]);return {U,quarter:U.some(([a,b])=>a<=250000n&&250000n<=b),old:U.some(([l,v])=>v>333333n&&v>2n*l&&3n*T+2n*l<1999000n)}}


function det(M){const [a,b,c]=M;return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function intervalVertex(q,A,l=2000n,v=494000n,sig=5000n){
 const [A1,A2,A3]=A;
 const rows=[[0n,-1n,0n,-(A1+r)],[0n,0n,-1n,-(A2+r)],
 [0n,1n,1n,q-A3-sig-ell-smooth-r],[-1n,1n,0n,-sig-r],
 [2n,-2n,-1n,S-2n*q-r],
 [32n,-32n,96n,57n*S-64n*q-96n*sig-32n*r],
 [46n,-46n,68n,64n*S-78n*q-68n*sig-32n*r],
 [-1n,0n,0n,-l],[1n,0n,0n,v]];
 let lo=null,hi=null;
 for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)for(let k=j+1;k<rows.length;k++){
  const mat=[rows[i],rows[j],rows[k]],D0=det(mat);if(!D0)continue;let sign=D0<0n?-1n:1n,D=D0*sign;
  const X=[0,1,2].map(c=>sign*det(mat.map(r=>r.slice(0,3).map((x,h)=>h===c?r[3]:x))));
  if(rows.some(r=>r[0]*X[0]+r[1]*X[1]+r[2]*X[2]>r[3]*D))continue;
  const u=[X[0],D];lo=lo?min(lo,u):u;hi=hi?max(hi,u):u;
 }
 return lo?[lo,hi]:null
}
function auditLP(atoms,T,sig){
 let c=0,non=0;function walk(i,A){if(i===atoms.length){let x=interval(T,A,2000n,494000n,sig),y=intervalVertex(T,A,2000n,494000n,sig);c++;
  if(!!x!==!!y||(x&&(cmp(x[0],y[0])!==0||cmp(x[1],y[1])!==0)))throw Error("projection disagreement "+[T,sig,...A]);
  if(x)non++;return;}
 for(let z=0;z<3;z++){A[z]+=atoms[i];walk(i+1,A);A[z]-=atoms[i]}}
 walk(0,[0n,0n,0n]);return {c,non}
}
let tests=[
[519500n,2500n,[61000n,251000n,123000n,56000n]],
[502500n,2500n,[83000n,289000n,70000n,30000n]],
[509500n,3500n,[343000n,56000n,84000n]],
[514000n,4500n,[80000n,345000n,40000n]],
[520000n,1000n,[101000n,307000n,39000n,43000n]]
];
let seed=9172161;function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let profiles=tests.map(([T,sig,atoms])=>{let z=cert(atoms,T,sig);if(!z)throw Error("missing strict example");let p=prior(atoms,T,sig);if(p.quarter||p.old)throw Error("not strict relative to Prop5.2");return {z,p,lp:auditLP(atoms,T,sig)}});
let ct=0,non=0;
for(let k=0;k<200;k++){let T=BigInt(499500+rand(40000)),sig=BigInt(1000+rand(5000)),n=2+rand(3),at=[];
 for(let j=0;j<n;j++)at.push(BigInt(10000+rand(220000)));
 if(at.reduce((a,b)=>a+b,0n)>T-10000n)continue;
 let q=auditLP(at,T,sig);ct+=q.c;non+=q.non
}
let checked=0,nomid=0,giant=0,triple=0;let ws=[...profiles.map(x=>x.z.w),397500n,388800n];for(let w of ws){for(let k=0;k<10000;k++){
 let R=R0+BigInt(rand(Number(R1-R0+1n))),n=2+rand(9),x=[],left=R;
 for(let j=0;j<n-1;j++){let a=BigInt(rand(Number(left+1n)));if(a)x.push(a);left-=a}if(left)x.push(left);
 if(k%4===0){let s=BigInt(rand(90000)),a=BigInt(275000+rand(150000)),b=BigInt(275000+rand(150000));let c=R-s-a-b;if(c<0n)continue;x=[s,a,b,c].filter(t=>t>0n)}
 checked++;let middle=false;for(let m=1;m<(1<<x.length);m++){let y=0n;for(let j=0;j<x.length;j++)if((m>>j)&1)y+=x[j];if(y>=w&&y<=R-w){middle=true;break}}
 if(middle)continue;nomid++;
 if(x.some(t=>t>R-w)){giant++;continue}
 let g=R-2n*w,large=x.filter(t=>t>g),small=x.filter(t=>t<=g).reduce((a,b)=>a+b,0n);
 if(large.length!==3||2n*small>=3n*w-R)throw Error("source combinatorial failure");
 triple++;
}}
const receipt={profiles,extraLP:{ct,non},source:{checked,nomid,giant,triple}};
if(ct!==5643||non!==4581||checked!==70000||nomid!==24322||giant!==23255||triple!==1067)throw Error("R118 exact audit receipt mismatch");
const report=JSON.parse(JSON.stringify(receipt,(_,v)=>typeof v==="bigint"?String(v):v));
if(typeof text==="function")text(report);else console.log(JSON.stringify(report,null,2));
const extraProfile={T:522400n,sig:200n,atoms:[351800n,63400n,32900n,5400n,66200n]};
const ez=cert(extraProfile.atoms,extraProfile.T,extraProfile.sig),ep=prior(extraProfile.atoms,extraProfile.T,extraProfile.sig),elp=auditLP(extraProfile.atoms,extraProfile.T,extraProfile.sig);
if(!ez||ep.quarter||ep.old||ez.w!==353000n||ez.tern!==80200n)throw Error("supplemental certificate");
const er=JSON.parse(JSON.stringify({z:ez,p:ep,lp:elp},(_,v)=>typeof v==="bigint"?String(v):v));
if(typeof text==="function")text(er);else console.log(JSON.stringify(er,null,2));