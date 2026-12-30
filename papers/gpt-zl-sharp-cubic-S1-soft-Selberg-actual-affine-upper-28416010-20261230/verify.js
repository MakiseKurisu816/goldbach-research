// Genuine soft-Selberg capacity for f(t)=6t-12t^2+8t^3, eta=.2499.
const Q=10n**30n,A=2499n,D=10000n,N=30n,F=[1n];
for(let i=1n;i<=3n*N+3n;i++)F.push(F.at(-1)*i);
const up=(n,d)=>n>=0n?(n+d-1n)/d:n/d;
const dn=(n,d)=>n>=0n?n/d:-up(-n,d);
let lo=0n,hi=0n;
for(let k=0n;k<=N;k++)for(let j=0n;j<=k;j++)for(let m=0n;m<=k-j;m++){
 const g=k+j+2n*m+1n;
 const n=Q*(-1n)**(k+j)*6n**(k-j-m)*12n**j*16n**m*A**g;
 const d=F[Number(j)]*F[Number(m)]*F[Number(k-j-m)]*F[Number(g)]*D**g;
 lo+=dn(n,d);hi+=up(n,d);
}
const tail=up(Q*A*3n**(N+1n)*2n*(N+2n),D*2n**(N+1n)*F[Number(N+1n)]*(2n*(N+2n)-3n));
lo-=tail;hi+=tail;
const K=up(Q*Q,lo), P=19933340493632937479615n;
const U=20n*Q+up((Q+2n*P*10n**6n)*K,Q);
const goal=23224035570282504152234574n*10n**6n, gap=U-goal;
const out={lo,hi,tail,K,U,goal,gap};
const expected={lo:123558154682734028762681935269n,hi:123558154682734028762681940722n,tail:10n,K:8093354927222295538109283480777n,U:28416010126222583216772228933892n,goal:23224035570282504152234574000000n,gap:5191974555940079064537654933892n};
for(const k in expected)if(out[k]!==expected[k])throw Error(k);
console.log(JSON.stringify(out,(k,v)=>typeof v==="bigint"?String(v):v));