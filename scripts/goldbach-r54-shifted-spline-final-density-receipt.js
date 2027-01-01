"use strict";
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let z=a%b;a=b;b=z}return a||1n};
const Q=(n,d=1n)=>{if(d<0n){n=-n;d=-d}let g=gcd(n,d);return[n/g,d/g]};
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]);
const neg=x=>[-x[0],x[1]];
const pow=(x,n)=>Q(x[0]**BigInt(n),x[1]**BigInt(n));
const fac=n=>{let a=1n;for(let j=2n;j<=BigInt(n);j++)a*=j;return a};
const cd=(n,d)=>(n+d-1n)/d;
const S=10n**24n;
function expUpper(x){let z=Q(1n);for(let i=1;i<=30;i++)z=add(z,div(pow(x,i),Q(fac(i))));return div(Q(1n),z)}
function expLowerPoly(x,n){let z=Q(0n);for(let i=0;i<=n;i++)z=add(z,mul(Q(i%2?-1n:1n,fac(i)),pow(x,i)));return z}
function cosLowerPoly(x,n){let z=Q(0n);for(let i=0;i<=n;i++)z=add(z,mul(Q(i%2?-1n:1n,fac(2*i)),pow(x,2*i)));return z}
function Klo(T,b,u,ne=9,nc=3){
 // exp Taylor odd lower for all x>=0, cos alternating lower on |uT|<=1 (nc=3).
 if(mul(u,T)[0]*5n>mul(u,T)[1]*7n)throw Error("cos interval");
 let z=Q(0n);
 for(let i=0;i<=ne;i++)for(let j=0;j<=nc;j++){
   let k=i+2*j, coeff=mul(Q((i+j)%2?-1n:1n,fac(i)*fac(2*j)),mul(pow(b,i),pow(u,2*j)));
   // ∫_0^T (1−t/T)t^k dt=T^(k+1)/((k+1)(k+2)).
   z=add(z,mul(coeff,div(pow(T,k+1),Q(BigInt((k+1)*(k+2))))));
 }
 return z
}
function decLo(x){return (x[0]*S/x[1]).toString()}
function decHi(x){return cd(x[0]*S,x[1]).toString()}
function imposs(T,b,u,m,theta){
 let k=Klo(T,b,u),rhs=add(div(theta,Q(2n)),div(T,Q(2n))),margin=add(mul(Q(BigInt(m)),k),neg(rhs));
 if(margin[0]<=0n)throw Error("no contradiction");
 return [decLo(k),decLo(margin)]
}

function bmom(k){
 let z=add(add(Q(1n,BigInt(k+1)),Q(-3n,2n*BigInt(k+3))),Q(3n,4n*BigInt(k+4)));
 const c=[Q(2n),Q(-3n),Q(3n,2n),Q(-1n,4n)];
 for(let j=0;j<4;j++){let n=BigInt(k+j+1);z=add(z,mul(c[j],Q(2n**n-1n,n)))}
 return z
}
function BKlo(A,b,u,ne=15,nc=3){
 let max=mul(mul(Q(2n),A),u);if(max[0]*5n>max[1]*7n)throw Error("cos interval");
 let z=Q(0n);
 for(let i=0;i<=ne;i++)for(let j=0;j<=nc;j++){
   let k=i+2*j,coeff=mul(Q((i+j)%2?-1n:1n,fac(i)*fac(2*j)),mul(pow(b,i),pow(u,2*j)));
   z=add(z,mul(coeff,mul(pow(A,k+1),bmom(k))))
 }return z
}
function pair(A,b,u,theta){let k=BKlo(A,b,u),rhs=add(div(theta,Q(2n)),mul(Q(3n,4n),A)),margin=add(mul(Q(2n),k),neg(rhs));if(margin[0]<=0n)throw Error("no contradiction");return [decLo(k),decLo(margin)]}
const pairs=[
 pair(Q(3n,2n),Q(46n,100n),Q(3n,10n),Q(1n)),
 pair(Q(31n,50n),Q(111n,100n),Q(7n,10n),Q(81n,200n)),
 pair(Q(63n,100n),Q(116n,100n),Q(1n,2n),Q(81n,200n)),
 pair(Q(16n,25n),Q(6n,5n),Q(3n,10n),Q(81n,200n))
];
function weightSpline(A,U,tail){
 const x0lo=BKlo(A,Q(11n,25n),U),H=add(Q(1n,2n),mul(Q(3n,4n),A));
 const M=Number(H[0]*x0lo[1]/(H[1]*x0lo[0])),res=add(H,neg(mul(Q(BigInt(M)),x0lo))),kt=BKlo(A,tail,U,21);
 if(add(kt,neg(res))[0]<=0n)throw Error("tail");
 const c=Q(243n,50n),reward=add(mul(Q(BigInt(M)),expUpper(mul(c,Q(11n,25n)))),expUpper(mul(c,tail)));
 return [M,decLo(x0lo),decHi(res),decLo(kt),decHi(reward),cd(reward[0]*1000n,reward[1]).toString()]
}
const weights=[weightSpline(Q(309n,200n),Q(0n),Q(73n,125n)),weightSpline(Q(147n,100n),Q(3n,10n),Q(493n,1000n))];
const a=Q(6n),b=Q(7n,4n),u=Q(43n,25n),w=div(add(a,b),add(pow(add(a,b),2),pow(u,2)));
const d=add(mul(Q(2n),w),neg(div(Q(1n),a)));
const gaussian=add(div(mul(Q(100n),d),Q(1773n,1000n)),Q(-3n));
const density=[decLo(d),decLo(div(d,Q(3927n,1250n))),decLo(gaussian)];
if(gaussian[0]*10000n<=14717n*gaussian[1])throw Error('Gaussian margin');


if(JSON.stringify([pairs,weights,density])!==JSON.stringify([[["815686251347990417185350","6372502695980834370700"],["337980494738611572832462","8460989477223145664924"],["341596367902578776420807","8192735805157552841614"],["344690557467495394057918","6881114934990788115836"]],[[1,"865163659407639869421243","793586340592360130578757","794145296129566083261014","176371827128544715304704","177"],[1,"813635024598745453054868","788864975401254546945132","789615496863337068735703","208926614913240085944396","209"]],["79283486377799534228591","25236658510886024391581","1471713839695405201838234"]]))throw Error('receipt mismatch');console.log(JSON.stringify([pairs,weights,density]));
