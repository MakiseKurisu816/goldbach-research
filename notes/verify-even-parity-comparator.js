// GPT and ZL. Exact angular bounds for the even-parity comparator.
const Q=10n**24n;
const up=(a,b)=>(a+b-1n)/b;
function logpair(a,b){
 const r=a-b,s=a+b,rr=r*r,ss=s*s;
 let x=r,y=s,l=0n;
 for(let j=1n;j<=57n;j+=2n){l+=2n*Q*x/(j*y);x*=rr;y*=ss;}
 return [l,l+29n+up(2n*Q*x,59n*(y/ss)*(ss-rr))];}
const [a0,a1]=logpair(51507n,16307n),[b0,b1]=logpair(885n,709n),[c0,c1]=logpair(709n,291n);
const lo=15n*a0/1000n+985n*b0/291n+c0,hi=up(15n*a1,1000n)+up(985n*b1,291n)+c1;
let I4=0n;
for(let i=23;i<=131;i++)for(let j=23;j<=154-i;j++)for(let k=23;k<=177-i-j;k++){
 const p=200-i-j-k,L=[i,j,k,Math.max(23,p-3)],U=[i+1,j+1,k+1,p];
 let z=291000;for(const e of U)z-=985*Math.max(0,291-5*e);
 for(let x=0;x<4;x++)for(let y=x+1;y<4;y++)z+=582*Math.max(0,368-5*(L[x]+L[y]));
 if(z>0) I4+=up(Q*200n*BigInt(z),291000n*24n*BigInt(L.reduce((u,v)=>u*v,1)));
}
const I6=up(Q*5140n*310n**5n,120n*720n*115n**5n*425n);
const I8=up(Q*8728n*80n**7n,5040n*40320n*115n**7n*195n);
const Slo=1996n*lo/1000n,Shi=up(1996n*(hi+I4+I6+I8),1000n);
if(Slo<=3310008n*10n**18n || Shi>=352n*10n**22n)throw Error("comparator bounds");
console.log([lo,hi,I4,I6,I8,Slo,Shi].map(String).join(' '));