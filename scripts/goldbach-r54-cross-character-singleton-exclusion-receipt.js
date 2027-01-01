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

function pairFejer(T,b){let k=Klo(T,b,Q(0n));return [decLo(k),decLo(add(mul(Q(4n),k),neg(T)))]}
function pairSpline(A,b){let k=BKlo(A,b,Q(0n));return [decLo(k),decLo(add(mul(Q(4n),k),neg(mul(Q(3n,2n),A))))]}
const out=[pairFejer(Q(1n),Q(111n,100n)),pairFejer(Q(12n,5n),Q(11n,25n)),pairFejer(Q(12n,5n),Q(45n,100n)),pairSpline(Q(63n,100n),Q(23n,20n)),pairSpline(Q(16n,25n),Q(6n,5n)),pairSpline(Q(31n,50n),Q(11n,10n)),pairSpline(Q(3n,2n),Q(45n,100n)),pairSpline(Q(63n,100n),Q(5n,4n)),pairSpline(Q(31n,20n),Q(101n,200n))];
function triple(A,b){let k=BKlo(A,b,Q(0n)),v=add(mul(Q(3n),k),neg(mul(Q(3n,4n),A)));return [decLo(k),decLo(v)]}
const triples=[triple(Q(29n,10n),Q(11n,25n)),triple(Q(5n,2n),Q(101n,200n)),triple(Q(5n,2n),Q(81n,160n))];
if(JSON.stringify([out,triples])!==JSON.stringify([[["356755908083072065863208","427023632332288263452832"],["869155486410397590584153","1076621945641590362336614"],["863365269121691847586909","1053461076486767390347636"],["346639010747430082337539","441556042989720329350157"],["346231644915013160290041","424926579660052641160164"],["346883698886334683051262","457534795545338732205051"],["841560908026293819993308","1116243632105175279973234"],["338265048669709667873732","408060194678838671494929"],["833764627185020034940597","1010058508740080139762388"]],[["1303468820442842276429785","1735406461328526829289355"],["1128914267578750138467606","1511742802736250415402819"],["1127699029379342577328346","1508097088138027731985038"]]]))throw Error('receipt mismatch');console.log(JSON.stringify([out,triples]));
