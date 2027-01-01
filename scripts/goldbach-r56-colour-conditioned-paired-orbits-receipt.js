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

const sub=(x,y)=>add(x,neg(y));function lo(x){return x[0]*S/x[1]}function hi(x){return cd(x[0]*S,x[1]);}
function isqrt(x){let a=0n,b=1n;while(b*b<=x)b*=2n;while(b-a>1n){let c=(a+b)/2n;if(c*c<=x)a=c;else b=c;}return a;}
function sqrtHi(x){const a=cd(x[0]*S*S,x[1]);const z=isqrt(a);return Q(z*z===a?z:z+1n,S);}
const c=Q(80n,29n), C=sub(c,Q(1n)), d=sub(c,Q(2n));
function gains(b){
 const l=expLowerPoly(b,15),h=expUpper(b);
 const av=sub(C,pow(l,2)); // upper avg energy
 const dif=mul(d,l); // lower half-difference
 const gainLo=div(sub(av,sqrtHi(sub(pow(av,2),pow(dif,2)))),Q(2n));
 const pairEhi=sub(av,gainLo);
 const withDominantHi=sub(C,gainLo);
 const crude=div(pow(dif,2),mul(Q(4n),av));
 return [lo(l),hi(h),lo(gainLo),hi(pairEhi),hi(withDominantHi),lo(crude)].map(x=>x.toString())
}
const out=[gains(Q(11n,10n)),gains(Q(111n,100n)),gains(Q(5n,4n))];if(JSON.stringify(out)!==JSON.stringify([["332871083697873327258066","332871083698079553288847","9732064015248436505838","1638085467277727387317826","1748888625639923977287265","9674586128165528726735"],["329558961074950841340970","329558961075189066019465","9525396168488734107133","1640486184661882715883540","1749095293486683679685970","9470406753128995713273"],["286504796858608809034308","286504796860190100324886","7074190677003816889529","1669461500355175896814010","1751546498978168596903574","7044340925517883766809"]]))throw Error("receipt mismatch");console.log(JSON.stringify(out));
