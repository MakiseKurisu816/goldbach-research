"use strict";
const m=100000,M=BigInt(m),P=10n**28n,S=10n**16n;
const b=4800,a=15733,cd=(n,d)=>(n+d-1n)/d,mn=Math.min,mx=Math.max;
const ranges=[[38000,42000],[35000,42000],[35000,45000],[31500,45000],[31500,47800],[27500,47800]];
const C=[new BigUint64Array(m/2+1),new BigUint64Array(m/2+1)];
for(let i=0;i<=m/2;i++){const y=M-2n*BigInt(i),n=S*y**3n*(5n*M*M-3n*y*y),d=2n*M**5n;C[0][i]=n/d;C[1][i]=cd(n,d);}
function calc(base,ex){
 const A=ex?[[base,ex[0]],[ex[1],m]]:[[base,m]];
 const g=[null],v=[null];
 for(let r=1;r<=6;r++){
  const L=new BigUint64Array(m),U=new BigUint64Array(m);g.push([L,U]);
  if(r===1){
   for(const [l,u] of A){for(let i=l;i<u;i++){L[i]=S*M/BigInt(i+1);U[i]=cd(S*M,BigInt(i));}}
   v.push([S,S]);continue;
  }
  const pl=[0n],pu=[0n],last=g[r-1];
  for(let i=0;i<m;i++){pl.push(pl[i]+last[0][i]);pu.push(pu[i]+last[1][i]);}
  function integ(i,bin){
   let l=0n,u=0n;
   for(const [x,y] of A){
    const l0=mx(0,i+(bin?1:0)-y),l1=mx(0,i-x);
    const u0=mx(0,i-y),u1=mx(0,i+(bin?1:0)-x);
    if(l1>l0)l+=pl[l1]-pl[l0];if(u1>u0)u+=pu[u1]-pu[u0];
   }
   return [l/BigInt(i+(bin?1:0)),cd(u,BigInt(i))];
  }
  for(let i=r*base;i<m;i++){const [l,u]=integ(i,true);L[i]=l;U[i]=u;if(L[i]!==l||U[i]!==u)throw Error("g over");}
  v.push(integ(m,false));
 }
 const rows=[null,null];
 for(let r=2;r<=6;r++){
  let l=-v[r][1],u=-v[r][0];
  for(let k=1;k<r;k++){
   let p=0n,q=0n;
   for(let i=k*base;i<m/2;i++){const j=m-i-1;if(j<(r-k)*base)break;p+=C[0][i+1]*g[k][0][i]*g[r-k][0][j];q+=C[1][i]*g[k][1][i]*g[r-k][1][j];}
   p/=M*S*S;q=cd(q,M*S*S);
   if(k%2){l+=p;u+=q}else{l-=q;u-=p}
  }rows.push([l,u]);
 }return rows;
}
function add(a,b){return [a[0]+b[0],a[1]+b[1]]}
function sub(a,b){return [a[0]-b[1],a[1]-b[0]]}
function sum(a){return a.reduce(add,[0n,0n])}
function allIn(l,u,[v,w]){return l>=v&&u<=w}
function tri(){
 const p=Array(7).fill(0n),n=Array(7).fill(0n);let nu=0n;
 // Fine 1e-4 source x/y with exact angular width and true triangular boundaries.
 for(let x=b;x<a;){
  const X=mn(x+10,a),ym0=x,ym1=Math.floor((m-x)/2),yi0=X,yi1=Math.floor((m-X)/2);
  for(let y=ym0;y<ym1;){
   let Y=mn(y+10,ym1);for(const z of [yi0,yi1])if(y<z&&z<Y)Y=z;
   const zm=m-X-Y,zM=m-x-y;
   const hi=BigInt(m*m-2*(x*x+y*y+zm*zm));const low=BigInt(m*m-2*(X*X+Y*Y+zM*zM));const den=M**4n;
   const v=60n*BigInt((X-x)*(Y-y))*S;
   // Extend outer y by no more than one half tick per true x-band.
   if(hi>0n)nu+=cd(v*hi,den);
   if(y>=yi0&&Y<=yi1){
    const pl=hi<0n?(-hi*v)/den:0n,nl=low>0n?(low*v)/den:0n;
    p[0]+=pl;n[0]+=nl;
    for(let j=0;j<ranges.length;j++)if(allIn(x,X,ranges[j])||allIn(y,Y,ranges[j])||allIn(zm,zM,ranges[j])){p[j+1]+=pl;n[j+1]+=nl;}
   }
   y=Y;
  }
  // ceil-half strip not traversed above, safely bound score density by 60.
  nu+=cd(60n*S*BigInt(X-x),M*M);x=X;
 }
 return {p,n,nu};
}
const B0=calc(b),A0=calc(a),G=B0.slice(2).map((x,i)=>sub(x,A0[i+2]));
const triOut=tri();
const rp=[],rm=[];
for(let j=0;j<ranges.length;j++){
 const B1=calc(b,ranges[j]),A1=calc(a,ranges[j]);
 const gp=[4,5,6].map(r=>sub(G[r-2],sub(B1[r],A1[r])));
 const guaranteed=sum(gp.map(x=>[x[0]<0n?0n:x[0],x[1]]));
 rp.push(guaranteed[0]+triOut.p[j+1]);rm.push(triOut.n[j+1]);
}
console.log(JSON.stringify({scale:S,G,triOut,rp,rm},(_k,v)=>typeof v==='bigint'?String(v):v));
