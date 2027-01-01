// Directed upper of the original centered B_v via identical rough-carrier/excess decomposition.
const H=100000n,Q=10n**18n,max=463000; 
const ceil=(a,b)=>(a+b-1n)/b;
const lo=[],hi=[];
lo[1]=new BigInt64Array(max+1);hi[1]=new BigInt64Array(max+1);
for(let i=Number(H);i<=max;i++)lo[1][i]=hi[1][i]=Q;
for(let j=2;j<=4;j++){
 lo[j]=new BigInt64Array(max+1);hi[j]=new BigInt64Array(max+1);
 for(let i=j*Number(H)+1;i<=max;i++){
   let d=BigInt(i)-H;
   lo[j][i]=lo[j][i-1]+lo[j-1][i-1-Number(H)]/d;
   hi[j][i]=hi[j][i-1]+ceil(hi[j-1][i-Number(H)],d-1n);
 }
}
let Rlo=0n,Rhi=0n;for(let j=1;j<=4;j++){Rlo+=lo[j][max];Rhi+=hi[j][max];}
const S=10n**21n;const kHi=840855343611220408013n;
const K0=3391366285n*Q/1000000000n;
const debit=(S-kHi)*(Rlo-Q)/S; // lower of (1-kappa)(I(R)-1), scaled Q
const factorU=Q-debit;const cap=ceil(K0*factorU,Q);
const rawcap=ceil(K0*kHi,S);
console.log("R intensity",String(Rlo),String(Rhi),"factor upper",String(factorU),"B+G cap",String(cap),"raw positive Bcomp cap",String(rawcap),"saving at G=0",String(rawcap-cap));