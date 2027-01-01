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

function linked(A,b0,b,U,m,theta){
 let k0=BKlo(A,b0,Q(0n)),k=BKlo(A,b,U),margin=add(add(k0,mul(Q(BigInt(m)),k)),neg(add(mul(Q(3n,4n),A),div(theta,Q(2n)))));
 if(margin[0]<=0n)throw Error("nonpositive margin");
 return [decLo(k0),decLo(k),decLo(margin)];
}
const linkedOut=[
 linked(Q(63n,100n),Q(5n,4n),Q(5n,4n),Q(0n),1,Q(81n,200n)),
 linked(Q(63n,100n),Q(111n,100n),Q(7n,5n),Q(0n),1,Q(81n,200n)),
 linked(Q(64n,100n),Q(111n,100n),Q(13n,10n),Q(2n,5n),1,Q(81n,200n)),
 linked(Q(68n,100n),Q(5n,4n),Q(2n),Q(1n),2,Q(81n,100n)),
 linked(Q(7n,10n),Q(5n,4n),Q(7n,4n),Q(1n),2,Q(81n,100n)),
 linked(Q(84n,100n),Q(5n,4n),Q(3n,2n),Q(7n,10n),2,Q(81n,100n)),
 linked(Q(77n,100n),Q(5n,4n),Q(27n,10n),Q(0n),3,Q(243n,200n)),
 linked(Q(79n,100n),Q(5n,4n),Q(12n,5n),Q(7n,10n),3,Q(243n,200n)),
 linked(Q(31n,20n),Q(101n,200n),Q(101n,200n),Q(0n),1,Q(1n))
];
function semi(b){
 const Ehi=expUpper(b),Elo=expLowerPoly(b,15),Ehalfhi=expUpper(div(b,Q(2n)));
 const Llo=add(div(mul(Q(2n),add(Q(1n),neg(Ehi))),b),Q(-1n));
 const Hhi=add(Q(1n),neg(div(mul(Q(2n),pow(add(Q(1n),neg(Ehalfhi)),2)),b)));
 const advlo=div(mul(Elo,add(Elo,Llo)),Q(2n));
 const tarifflo=div(mul(Q(2n),add(Q(1n),neg(pow(Ehi,2)))),add(add(Q(2n),neg(pow(Elo,2))),mul(Ehi,Hhi)));
 return [decLo(Elo),decHi(Ehi),decLo(Llo),decHi(Hhi),decLo(advlo),decLo(tarifflo)]
}
const semiOut=[semi(Q(27n,25n)),semi(Q(11n,10n)),semi(Q(111n,100n)),semi(Q(5n,4n))];


function tripleMixed(A,b,U){let k0=BKlo(A,b,Q(0n)),k=BKlo(A,b,U),v=add(add(k0,mul(Q(2n),k)),neg(add(mul(Q(3n,4n),A),Q(3n,2n))));if(v[0]<=0n)throw Error("no contradiction");return [decLo(k0),decLo(k),decLo(v)]}
const mixedOut=[tripleMixed(Q(23n,10n),Q(45n,100n),Q(3n,10n)),tripleMixed(Q(5n,2n),Q(48n,100n),Q(2n,10n)),tripleMixed(Q(5n,2n),Q(1n,2n),Q(1n,10n)),tripleMixed(Q(5n,2n),Q(81n,160n),Q(1n,20n))];

if(JSON.stringify([linkedOut,semiOut,mixedOut])!==JSON.stringify([[["338265048669709667873732","338265048669709667873732","1530097339419335747464"],["350082580254030810245350","326303718533093089297233","1386298787123899542583"],["354091697217990301727949","335224673935105128220233","6816371153095429948182"],["356488590285976021885277","284276213332662709580011","10041016951301441045300"],["363517817183773537121293","304888659708432721821412","43295136600638980764118"],["408894519528159415933865","366887654847945674422842","107669829224050764779551"],["387013565641406765209867","268817709670361844683084","8466694652492299259121"],["393424153277732002845622","284263181793864717386548","46213698659326155005269"],["833764627185020034940597","833764627185020034940597","5029254370040069881194"]],[["339595525644785221015007","339595525644939151215111","222971248805668238490536","677594405746370701407774","95522579739896535534293","836657867703486428367699"],["332871083697873327258066","332871083698079553288847","212961666003491721293005","674597340114352431545261","90845969455441713725027","841345012040422906524237"],["329558961074950841340970","329558961075189066019465","208001871936596277442406","673127137509338706590801","88578994820935303087480","843630452481433239451560"],["286504796858608809034308","286504796860190100324886","141592325023695839480183","654428896284464613741376","61325939470322394651438","871957595884083464829306"]],[["1125701185868864930947210","1069148709807683827315425","38998605484232585578060"],["1153684001782737751647662","1124826926893865950289800","28337855570469652227262"],["1133797085926015725256729","1126775200305795371314311","12347486537606467885352"],["1127699029379342577328346","1125959433727439574568442","4617896834221726465230"]]]))throw Error('receipt mismatch');console.log(JSON.stringify([linkedOut,semiOut,mixedOut]));
