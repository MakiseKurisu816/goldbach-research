// Directed receipt for a separate true-rough finite-rank Hu--Liu signed criterion.
// All numerical comparisons are rational fixed point; no floating point integration.
const H=100000n, K=10n**18n, max=540000;
const ceil=(a,b)=>(a+b-1n)/b;
const fracL=(a,b)=>a*K/b;
const fracU=(a,b)=>ceil(a*K,b);
const mulL=(a,b)=>a*b/K;
const mulU=(a,b)=>ceil(a*b,K);
const lo=[],hi=[];
lo[1]=new BigInt64Array(max+1);hi[1]=new BigInt64Array(max+1);
for(let i=Number(H);i<=max;i++)lo[1][i]=hi[1][i]=K;
for(let j=2;j<=4;j++){
  lo[j]=new BigInt64Array(max+1);hi[j]=new BigInt64Array(max+1);
  for(let i=j*Number(H)+1;i<=max;i++){
    const d=BigInt(i)-H;
    lo[j][i]=lo[j][i-1]+lo[j-1][i-1-Number(H)]/d;
    hi[j][i]=hi[j][i-1]+ceil(hi[j-1][i-Number(H)],d-1n);
  }
}
const val=(arr,j,i)=>arr[j][Number(i)];
const a=9500n,b=31000n,c=24950n,th=49760n,eta=10n;
const eArg=th*H/a;
const H1L=(val(lo,2,eArg)+val(lo,4,eArg))*H/th;
let intH2U=0n,intJU=0n;
for(let i=a;i<b;i++){
  let u=ceil((th-i)*H,a);
  let O=val(hi,1,u)+val(hi,3,u);
  intH2U+=ceil(O*H,i*(th-i-1n));
  let v=ceil((H-i)*H,b);
  let C=val(hi,2,v);
  intJU+=ceil(C*H,i*(H-i-1n));
}
const H2U=ceil(intH2U,2n);
const JU=val(hi,3,ceil(H*H,b))+ceil(intJU,2n);
const H3U=ceil(JU*H,th);
let fact=1n; for(let j=2n;j<=13n;j++)fact*=j;
// F(14) <= 1 + 6/(14*13!) and log(b/a)<6/5.
const F0U=K+fracU(6n,14n*fact);
const bracketL=H1L-mulU(F0U,H2U+H3U);
const errBodyU=fracU(8n*a,5n*H)+mulU(JU,fracU(c,H));
const errU=ceil(errBodyU*2n*H*H,14n*fact*eta*eta);
const netL=2n*bracketL-errU;
console.log("Scale",String(K),"H1 lower",String(H1L),"H2 upper",String(H2U),"J upper",String(JU),"H3 upper",String(H3U));
console.log("F0 upper",String(F0U),"preliminary error upper",String(errU),"retained lower coefficient",String(netL));
if(netL<=353n*K/1000n)throw Error("Insufficient directed margin");