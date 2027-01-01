// GPT and ZL. Directed proof of the actual short-single/short-pair centered criterion.
// Q=10^21 ticks. No floating point approximations enter any interval.
const H=100000,m=493000,Q=10n**21n;
const ceil=(a,b)=>(a+b-1n)/b;
const lo=new Array(m+1),hi=new Array(m+1);
for(let i=H;i<=2*H;i++)lo[i]=hi[i]=Q;
for(let i=2*H+1;i<=m;i++){
  const j=i-H-1;
  lo[i]=lo[i-1]+lo[j]/BigInt(j+1);
  hi[i]=hi[i-1]+ceil(hi[j+1],BigInt(j));
}
// positive log ratio n/d>=1, using directed atanh cells
function logBounds(n,d){
  if(n<d)throw Error("Negative logarithm");
  if(n===d)return [0n,0n];
  const zl=(n-d)*Q/(n+d),zu=ceil((n-d)*Q,n+d);
  const vl=zl*zl/Q,vu=ceil(zu*zu,Q);
  let tl=zl,tu=zu,L=0n,U=0n;
  for(let k=1n;k<=39n;k+=2n){
    L+=2n*tl/k;U+=ceil(2n*tu,k);
    tl=tl*vl/Q;tu=ceil(tu*vu,Q);
  }
  U+=ceil(2n*tu*Q,41n*(Q-vu));
  return [L,U];
}
let A=0n,B=0n,C=0n,D=0n;
// A,B enclose single-mark integral; C,D enclose unordered pair-mark integral.
for(let j=m/2;j<m-H;j++){
  const l=BigInt(m)*lo[j]/(BigInt(j+1)*BigInt(m-j));
  const h=ceil(BigInt(m)*hi[j+1],BigInt(j)*BigInt(m-j-1));
  A+=l; B+=h;
  if(j<m-2*H){
    const ellLo=logBounds(BigInt(m-j-1-H),BigInt(H))[0];
    const ellHi=logBounds(BigInt(m-j-H),BigInt(H))[1];
    C+=l*ellLo/Q; D+=ceil(h*ellHi,Q);
  }
}
const kapLo=(A-D)*Q/hi[m],kapHi=ceil((B-C)*Q,lo[m]);
const ellLo=logBounds(BigInt(m-2*H),BigInt(2*H))[0];
const netLo=4n*ellLo*(Q-kapHi)/Q;
console.log([lo[m],hi[m],A,B,C,D,kapLo,kapHi,ellLo,netLo].map(String).join("\n"));
if(netLo<=209n*Q/1000n)throw Error("Margin too small");
