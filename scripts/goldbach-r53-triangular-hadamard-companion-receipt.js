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
let impossible=[
 imposs(Q(1n,2n),Q(411n,100n),Q(167n,100n),4,Q(2n,5n)),
 imposs(Q(9n,25n),Q(601n,100n),Q(167n,100n),4,Q(2n,5n))
];
function weight(X,U){
 let lam=Q(11n,25n),k=Klo(X,lam,U),ex=expUpper(mul(Q(243n,50n),lam));
 let bound=div(mul(div(add(Q(1n),X),Q(2n)),ex),k);
 return [decLo(k),decHi(bound),cd(bound[0]*1000n,bound[1]).toString()]
}
let weights=[weight(Q(12n,5n),Q(0n)),weight(Q(19n,10n),Q(1n,2n)),weight(Q(33n,20n),Q(7n,10n)),weight(Q(34n,25n),Q(1n))];
let pairLower=mul(Q(2n),mul(expLowerPoly(Q(7n,16n),3),cosLowerPoly(Q(43n,100n),1)));
let pairMargin=add(pairLower,Q(-1n));
const C4=61931520n;
let bTail=mul(Q(103n*C4,100n*71n*70n*70n),expUpper(Q(35n,4n)));
let uTail=Q(1001n*C4,1000n*100000n**2n);
let Tail=mul(Q(6n,5n),bTail[0]*uTail[1]>uTail[0]*bTail[1]?bTail:uTail);
let inner=add(pairMargin,neg(Tail));
if(inner[0]*10n<=inner[1])throw Error("companion margin too small");
let companions=[decLo(pairLower),decLo(pairMargin),decHi(bTail),decHi(uTail),decHi(Tail),decLo(inner)];

if(JSON.stringify([impossible,weights,companions])!==JSON.stringify([[["135539679770973084269389","92158719083892337077559"],["96705861699636302698075","6823446798545210792302"]],[["869155486410397590584153","230492142770627198394191","231"],["689786406089398250382428","247718277125836308065393","248"],["599325984626741127515854","260529826714234242064050","261"],["492822260277806487821466","282160600520820252966823","283"]],["1169371675618489583333333","169371675618489583333333","29054795314572900392006","6199345152000000000000","34865754377487480470407","134505921241002102862926"]]))throw Error('receipt mismatch');
console.log('impossible',JSON.stringify(impossible));console.log('weights',JSON.stringify(weights));console.log('companions',JSON.stringify(companions));
