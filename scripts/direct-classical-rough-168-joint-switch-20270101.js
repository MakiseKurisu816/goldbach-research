// Directed classical weighted Chen reserve, with non-overlapping pointwise layering.
const S = 10n**30n, ceil=(a,b)=>(a+b-1n)/b; 
const mu=(a,b)=>ceil(a*b,S), md=(a,b)=>a*b/S;
function logbounds(p,q) {
  if(p<q||2n*(p-q)>p+q) throw Error("log range");
  const A=p-q,B=p+q,tl=S*A/B,tu=ceil(S*A,B);
  let pl=tl,pu=tu;
  const ll=md(tl,tl),uu=mu(tu,tu);
  let l=0n,u=0n;
  for(let j=0n;j<40n;j++){
    l+=pl/(2n*j+1n); u+=ceil(pu,2n*j+1n);
    pl=md(pl,ll);pu=mu(pu,uu);
  }
  u+=ceil(pu*S,81n*(S-uu));
  return [2n*l,2n*u]
}
function logwide(p,q){
  if(p<q) throw Error("negative log");
  let k=0n;
  while(2n*(p-q)>p+q){q*=2n;k++;}
  // The loop may overshoot below 1 if ratio was in (1,2), but it
  // is entered only for ratio >3, so the final ratio stays >1.
  const [l,u]=logbounds(p,q),[l2,u2]=logbounds(2n,1n);
  return [l+k*l2,u+k*u2];
}

const d=1000n,u=168n,a=234n;
if (u*6n<=d || u+4n*a<=d || 5n*a<=d || d-2n*a<=2n*u || d-2n*u>=6n*u || u>=a)throw Error("scope");
const [lo,]=logwide(d-2n*u,2n*u),R=4n*lo;
// ∫[u,a] dx/[x(.5−x)] = 2 log(a(.5−u)/(u(.5−a))).
const [,mk]=logwide(a*(d-2n*u),u*(d-2n*a)),M=2n*mk;
function j3(l,r,n){
 if(r<=l)return 0n;
 const den=d*n,step=r-l;let z=0n;
 for(let i=0n;i<n;i++){
  const x=l*n+step*i,y=x+step;
  const [,lg]=logwide(den-x-a*n,a*n);
  const q1=x*(den-x),q2=y*(den-y),q=q1<q2?q1:q2;
  z+=ceil(lg*den*step,q);
 }
 return z;
}
function j4(l,r,n,k){
 if(r<=l)return 0n;
 const dn=d*n,step=r-l,den=dn*k, an=a*n*k;let z=0n;
 for(let i=0n;i<n;i++){
  const xl=l*n+step*i,xr=xl+step,hy=dn-xl-3n*a*n;
  if(hy<=0n)continue;
  for(let j=0n;j<k;j++){
   const yl=an+hy*j,yr=yl+hy;
   const q=(xl*k)*yl*(den-xr*k-yr);
   if(q<=0n)throw Error("bad rectangle");
   const [,lg]=logwide(den-xl*k-yl-an,an);
   z+=ceil(2n*lg*den*step*k*hy,q);
  }
 }
 return z;
}
let J31=ceil(j3(u,a,8192n),2n),J30=ceil(j3(a,d-2n*a,8192n),3n);
let J41=ceil(j4(u,a,512n,512n),12n),J40=ceil(j4(a,d-3n*a,512n,512n),24n);
let H=R-M-4n*(J31+J30+J41+J40);
let B=2n*u*(d-u); if(a*(d-a)<B)B=a*(d-a);
let reserve=H*B/(d*d);
console.log("root",R,"mark",M,"rank3 one low",J31,"rank3 all high",J30,"rank4 one low",J41,"rank4 all high",J40,"net",H,"same restricted B2 reserve",reserve,"scale",S);
