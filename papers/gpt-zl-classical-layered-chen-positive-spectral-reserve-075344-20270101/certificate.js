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
const [aB,aC,a0,aH]=chen(481n,5000n,32768n);
const aR=aH*(2n*481n*4519n)/(5000n*5000n);
console.log("single floor .0962",aB,aC,a0,aH,aR);
if(aR<6301n*S/100000n) throw Error("single .06301 count");
let last=0n,R=0n;const A=[...Array.from({length:36},(_,j)=>920n+10n*BigInt(j)),1274n];
// All cumulative weights are exact rationals with common denominator 9*10000^2.
const b=10000n,den=9n*b*b;
for(let j=0;j<A.length;j++) {
  const m=A[j], n=j===0?32768n:8192n;
  let cap=18n*m*(b-m);
  if(cap>2n*b*b)cap=2n*b*b;
  const [B,C,L,H]=chen(m,b,n);
  if(H<0n)throw Error("nonpositive ledger");
  const Rj=(cap-last)*H/den; R+=Rj;
  console.log(m,H,Rj);last=cap;
}
console.log("composite layer reserve lower",R,"scale",S);
if(R<7534n*S/100000n)throw Error("combined .07534 not certified");
