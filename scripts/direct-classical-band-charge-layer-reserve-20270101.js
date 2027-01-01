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
// a=m/b; the normalized linear sieve argument s=1/(2a)=b/(2m).
function chen(m,b,n) {
  const DB=3n*b*n, DC=2n*m*n, rN=b-2n*m;
  let B=0n,C=0n;
  for(let i=0n;i<n;i++){
    const x=3n*m*n+(b-3n*m)*i;
    const [,L]=logbounds(2n*DB-3n*x,DB);
    B+=ceil(ceil(L*DB*DB,x*(DB-x))*(b-3n*m),DB);
    if (b>8n*m) {
      const h=b-8n*m, u=6n*m*n+h*i,v=u+h;
      const [,L1]=logbounds(v-2n*DC,DC);
      const [,L2]=logbounds(u*(b*n-u),rN*2n*m*n*n);
      const A=ceil(L1*DC,v-DC);
      C+=ceil(2n*mu(A,L2)*h,DC);
    }
  }
  const [L0,]=logbounds(rN,4n*m);
  const H=2n*L0-2n*B-C;
  return [B,C,2n*L0,H]
}
// Additional rank-three band switch: reduce mark charge by the specified delta.
function logwide(p,q){
  if(p<q) throw Error("negative log");
  let k=0n;
  while(2n*(p-q)>p+q){q*=2n;k++;}
  // The loop may overshoot below 1 if ratio was in (1,2), but it
  // is entered only for ratio >3, so the final ratio stays >1.
  const [l,u]=logbounds(p,q),[l2,u2]=logbounds(2n,1n);
  return [l+k*l2,u+k*u2];
}
function band(m,b,n,dnum,dden){
 // u=m/b; endpoint a=max((1-u)/3, .446-1.4u).
 const db=3000n*b;
 const a1=1000n*(b-m),a2=1338n*b-4200n*m;
 const a=a1>a2?a1:a2;
 const c=db/3n;
 if(a>=c)return [a,db,0n,0n,0n];
 // ∫2/[x(1/2−x)] dx = 4 log((db−2a)/a).
 const [lo,]=logwide(db-2n*a,a), gain=4n*lo;
 // ∫ log((1−x−u)/u)/(x(1−x)) dx; decreasing, left upper.
 let H=0n;const DX=db*n;
 for(let i=0n;i<n;i++){
   let x=a*n+(c-a)*i;
   let [,lg]=logwide(b*(DX-x)-m*DX,m*DX);
   H+=ceil(ceil(lg*DX*DX,x*(DX-x))*(c-a),DX);
 }
 const loss=4n*H;
 // Directed floor for arbitrary exact nonnegative delta, including negative net gain.
 let diff=dnum*(gain-loss), net=diff>=0n?diff/dden:-ceil(-diff,dden);
 return [a,db,gain,loss,net];
}
let last=0n,R=0n,R0=0n;const A=[...Array.from({length:34},(_,j)=>940n+10n*BigInt(j)),1274n];
const b=10000n,den=9n*b*b; const d1=2n*A[0]*(b-A[0]); const [a1,ab]=band(A[0],b,1n,0n,1n); const amin=1000n*(b-A[A.length-1]); if(18n*b*b*amin*(ab-amin)<(4n*b*b-9n*d1)*ab*ab) throw Error('later tariff unsafe'); if(9n*b*b*(a1*(ab-a1))*50n < (100n*b*b-18n*d1)*ab*ab) throw Error('first tariff unsafe');
for(let j=0;j<A.length;j++) {
  const m=A[j], n=j===0?32768n:8192n;
  let cap=18n*m*(b-m);
  if(cap>2n*b*b)cap=2n*b*b;
  const [B,C,L,H]=chen(m,b,n);
  const [an,ad,G,E,I]=band(m,b,16384n,j===0?23n:1n,j===0?50n:2n);
  if(I<0n) throw Error("nonpositive band improvement");
  const Rj=(cap-last)*(H+I)/den, R0j=(cap-last)*H/den;
  R+=Rj;R0+=R0j;
  console.log(m,an,ad,H,I,Rj);last=cap;
}
console.log("base reserve",R0,"band reserve",R,"scale",S,"improvement",R-R0);
