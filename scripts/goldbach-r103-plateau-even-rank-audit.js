// Exact R103 plateau and even-rank replay, BigInt only. No floating-point scores.
function choose(n,k){let v=1n;for(let i=1n;i<=BigInt(k);i++)v=v*BigInt(n+1-Number(i))/i;return v;}
function score(x,D,A,B,m,h){let den=BigInt(D*(B-2*A)),s=0n;for(let a=0;a<(1<<x.length);a++){let u=0,k=0;for(let i=0;i<x.length;i++)if(a>>i&1){u+=x[i];k++;}let p=0n;if(2*u<D){if(u*B<=A*D)p=den**BigInt(m);else{let y=BigInt((D-2*u)*B);for(let j=h;j<=m;j++)p+=choose(m,j)*y**BigInt(j)*(den-y)**BigInt(m-j);}}s+=(k%2?1n:-1n)*p;}return s;}
const cuts=[[1,4],[2,5],[9,20],[19,40]];let triples=0,negative=0,zeros=0;
for(let h=3;h<=6;h++){let m=3*h-2;for(const [A,B] of cuts)for(let D of [20,40,80])for(let a=1;a<D-1;a++)for(let b=1;b<D-a;b++){let val=score([a,b,D-a-b],D,A,B,m,h);triples++;if(val<0n)negative++;if(val===0n)zeros++;}}
function* parts(D,k,min=1,p=[]){if(k===1){if(D>=min)yield [...p,D];return;}for(let a=min;a*k<=D;a++)yield*parts(D-a,k-1,a,[...p,a]);}
let evenTests=0,noMark=0,noMarkBad=0,giantZero=0,giantBad=0;
for(let r of [2,4,6])for(let D of [21,31,41])for(const x of parts(D,r))for(const [A,B] of cuts){evenTests++;let m=13,h=5,mark=false;for(let a=0;a<(1<<r);a++){let u=0;for(let i=0;i<r;i++)if(a>>i&1)u+=x[i];if(u*B>A*D&&2*u<D)mark=true;}let val=score(x,D,A,B,m,h);if(!mark){noMark++;if(val!==0n)noMarkBad++;}if((D-x[r-1])*B<=A*D){giantZero++;if(val!==0n)giantBad++;}}
const Knum=1953125n,Kden=17280n;
// K= (5^5 / 5!)*(625 / 144). delta*=12/125, 10 K delta*^3=1.
const volumeIdentity=Knum*120n*144n===Kden*3125n*625n;
const threshold=10n*Knum*12n**3n===Kden*125n**3n;
const integral=(6n*25n-9n*12n)===42n; // 6/25 - (9/5)*(12/125) = 42/625.
if(!volumeIdentity||!threshold||!integral||triples!==63888||negative!==0||zeros!==31416||evenTests!==14988||noMark!==2493||noMarkBad!==0||giantZero!==1920||giantBad!==0)throw Error("audit mismatch");
console.log(JSON.stringify({triples,negative,zeros,evenTests,noMark,noMarkBad,giantZero,giantBad,volumeIdentity,threshold,integral,lower:"42/625"}));