// Directed integer gains for the genuine Hu--Liu S+K upper comparator.
// New piecewise one-mark caps with strict WZS 3.12 support margins.
const H=100000n,K=10n**18n,max=640000;
const ceil=(a,b)=>(a+b-1n)/b;
const lo=[],hi=[]; lo[1]=new BigInt64Array(max+1);hi[1]=new BigInt64Array(max+1);
for(let i=Number(H);i<=max;i++)lo[1][i]=hi[1][i]=K;
for(let j=2;j<=6;j++){
  lo[j]=new BigInt64Array(max+1);hi[j]=new BigInt64Array(max+1);
  for(let i=j*Number(H)+1;i<=max;i++){
    let d=BigInt(i)-H;
    lo[j][i]=lo[j][i-1]+lo[j-1][i-1-Number(H)]/d;
    hi[j][i]=hi[j][i-1]+ceil(hi[j-1][i-Number(H)],d-1n);
  }
}
function E(A,i){let x=0n; for(let j=2;j<=6;j+=2)x+=A[j][Number(i)];return x}
const T0=50000n,a=9500n;
function gain(l,r,T,variable){
  let sum=0n;
  for(let i=l;i<r;i++){
    let narg=(T-i-1n)*H/(variable?i+1n:a);
    let oarg=ceil((T0-i)*H,variable?i:a);
    let nl=E(lo,narg)*H/((i+1n)*(T-i));
    let ou=ceil(E(hi,oarg)*H,i*(T0-i-1n));
    if(nl>ou)sum+=nl-ou;
  }
  return (variable?4n:2n)*sum;
}
const bands=[[9500n,12000n,54700n],[12000n,15000n,55900n],[15000n,18000n,57400n],
[18000n,20000n,58900n],[20000n,22000n,56000n],[22000n,24000n,53000n],
[24000n,25000n,51500n],[25000n,25400n,50900n]];
let Vgain=0n;for(const row of bands){let g=gain(...row,false); Vgain+=g;console.log("mark lower gain",row.map(String).join(" "),String(g))}
const Ugain=gain(7500n,9500n,53700n,true);
const Ubase=1183032283n*K/100000000n,Vbase=571652528n*K/100000000n,Wbase=114924813n*K/100000000n;
const Wnew=ceil(Wbase*3391366285n,4000000000n);
const Smod=353278251279438303n; // previous separately directed finite-floor lower, same S_eta
const Sorig=3718n*K/10000n; // Hu--Liu Lemma 3.6
const net=Ubase-Ugain-Vbase-Vgain+Wnew;
const Kmod=net-Smod,Korig=net-Sorig;
console.log("Scale",String(K),"U gain lower",String(Ugain),"V gain lower",String(Vgain),"reduced W upper",String(Wnew),"S+K upper minus -2G",String(net));
console.log("Kmod upper minus -2G",String(Kmod),"Koriginal upper minus -2G",String(Korig));
if(Kmod>=644n*K/100n || Korig>=642n*K/100n)throw Error("Directed gain too weak");
// Exact rational implication for the old geometry, using their C_J lower and κ^4=4/27.
if(12n*5373n**4n<=10000n**4n || 27n*31n**4n>=4n*50n**4n)throw Error("Bad geometry rational enclosure");
// (.5373 * 6.40594)/(.62*1.11742) < 1.707^3.
if(5373n*640594n*50n*100000n*1000n**3n >= 10000n*100000n*31n*111742n*1707n**3n)throw Error("Bad cube bound");
