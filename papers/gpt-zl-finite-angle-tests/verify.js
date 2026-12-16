// GPT and ZL. Node.js, no dependencies. Arithmetic only, for Sections 1-5 of the sharp test.
// Rationals are pairs of BigInts, with positive denominator.
"use strict";
const gcd=(a,b)=>{if(a<0n)a=-a;while(b!==0n)[a,b]=[b,a%b];return a};
const R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<=0n)throw Error("denominator");
 const g=gcd(n,d);return [n/g,d/g]};
const add=([a,b],[c,d])=>R(a*d+b*c,b*d);
const sub=([a,b],[c,d])=>R(a*d-b*c,b*d);
const mul=([a,b],[c,d])=>R(a*c,b*d);
const div=([a,b],[c,d])=>R(a*d,b*c);
const pow=([a,b],k)=>R(a**BigInt(k),b**BigInt(k));
const sum=(...v)=>v.reduce(add,R(0));
const prod=(...v)=>v.reduce(mul,R(1));
const lt=([a,b],[c,d])=>a*d<c*b;
function check(x,name){if(!x)throw Error(name)}
function logInterval(x,n){
 const t=div(sub(x,R(1)),add(x,R(1)));
 check(lt(R(0),t)&&lt(t,R(1)),"log argument");
 let s=R(0);
 for(let k=1;k<=n;k+=2)s=add(s,mul(R(2,k),pow(t,k)));
 return [s,add(s,div(mul(R(2,n+2),pow(t,n+2)),sub(R(1),pow(t,2))))];
}
function printBounds(name,[l,u]){
 const p=10n**14n;
 check(lt(R(0),l)&&lt(l,u),name);
 console.log(name+" bounds / 10^14: "+[l[0]*p/l[1],(u[0]*p+u[1]-1n)/u[1]].join(" "));
}
const fact=k=>k<2?1n:BigInt(k)*fact(k-1);
const inv=x=>div(R(1),x), ten=k=>R(1n,10n**BigInt(k));
function expI(x,n){
 check(lt(R(0),x)&&lt(x,R(n+2)),"exp argument");
 let S=R(1),t=R(1);
 for(let k=1;k<=n;k++){t=mul(t,div(x,R(k)));S=add(S,t)}
 let E=div(mul(t,div(x,R(n+1))),sub(R(1),div(x,R(n+2))));
 return [S,add(S,E)];
}
const xi=R(998,1000),a=R(115,1000),b=R(291,1000),c=div(R(985,1000),b);
const kap=R(55,100000000),eta=R(3,100000000),v=R(1,2),u=R(4998,10000);
const tau=sub(v,kap);
check(lt(sum(tau,mul(R(18),eta),ten(9)),v),"sieve level");
check(lt(u,sub(tau,mul(R(6000),eta))),"6000 collar");
// Euler: H_n - log n is above gamma by a number in (0,1/(2n)) by the convex trapezoid bound for 1/t.
const Harm=n=>{let x=R(0);for(let k=1;k<=n;k++)x=add(x,R(1,k));return x};
const LH=logInterval(R(2),31),H=Harm(1024);
check(lt(R(577,1000),sub(sub(H,mul(R(10),LH[1])),R(1,2048)))&&
   lt(sub(H,mul(R(10),LH[0])),R(578,1000)),"Euler");
// Dickman exponential moment.
const rterm=j=>R(4n**BigInt(j),BigInt(j)*fact(j));
let rsum=R(0);
for(let j=1;j<=30;j++)rsum=add(rsum,rterm(j));
check(lt(add(rsum,div(rterm(31),sub(R(1),R(4,32)))),R(17668,1000)),"Dickman series");
check(lt(add(R(4n*10n**21n),R(1)),expI(R(49754,1000),150)[0]),"rho(17)");
check(lt(div(prod(xi,R(2),ten(21),R(55,100)),mul(R(18),pow(eta,2))),mul(R(8),ten(8))),"sieve loss");
// Coefficients and derivatives on [u,v].
const cm=sub(R(4),c),dm=sub(R(6),c),d=t=>sub(R(1476,1000),mul(dm,t));
check(lt(R(-55,1000),sub(R(253,1000),mul(cm,v))),"rank three");
check(lt(R(0),sub(R(253,1000),mul(cm,R(385,1000)))),"triple in rank four");
check(lt(R(0),d(v))&&lt(d(u),R(17,100)),"rank four");
const r=t=>sub(t,b),y=t=>sub(t,a);
const A=t=>logInterval(div(mul(r(t),y(t)),mul(a,b)),47);
const B=t=>logInterval(div(b,r(t)),47);
const Al=R(875,1000),Ah=R(878,1000),Bl=R(3309,10000),Bh=R(332,1000);
check(lt(Al,A(u)[0])&&lt(A(v)[1],Ah)&&lt(Bl,B(v)[0])&&lt(B(u)[1],Bh),"C2 logs");
const e=R(15,1000),f=R(970,1000);
function der(t,s,Az,Bz) {
 return sum(div(mul(R(-1),mul(e,Az)),pow(s,2)),prod(e,add(inv(r(t)),inv(y(t))),inv(t)),
            div(c,y(t)),div(mul(f,Bz),pow(t,2)),div(sub(div(f,t),c),r(s)));
}
const C2=[der(v,u,Ah,Bl),der(u,v,Al,Bh)];
check(lt(R(332,100),C2[0])&&lt(C2[1],R(335,100)),"C2 derivative");
printBounds("C2 derivative",C2);
const h=t=>sum(R(1),R(-2955,1000),mul(c,t),R(276,1000));
check(lt(R(0),h(u))&&lt(h(v),R(14,1000)),"C3 triangle");
check(lt(div(mul(pow(R(14,1000),2),c),prod(R(16),pow(a,2),R(26,100))),R(13,1000)),"C3 derivative");
check(lt(sum(div(dm,d(v)),inv(a)),div(R(3),sub(v,mul(R(4),a))))&&
      lt(div(R(3),sub(u,mul(R(4),a))),R(76)),"C4 log derivative");
check(lt(div(mul(R(17,100),pow(R(4,100),3)),mul(R(144),pow(a,4))),R(44,100000)),"C4");
check(lt(sub(inv(pow(u,2)),R(332,100)),R(7,10))&&
      lt(sum(R(335,100),R(13,1000),mul(R(76),R(44,100000))),R(4)),"C derivative");
// Truncations.
const K=R(4001,1000);
check(lt(div(R(2),R(49995,100000)),K)&&lt(inv(mul(tau,sub(R(1),tau))),K),"rank-two sieve");
check(lt(inv(mul(R(7),eta)),expI(R(153769,10000),75)[0])&&
      lt(sum(R(153769,10000),R(-577,1000),mul(R(7),eta)),R(148,10)),"B");
check(lt(expI(R(7),50)[1],R(1097)),"exp(7)");
const w=R(296,10);
const high=div(prod(K,xi,R(11,10),R(1097),pow(w,100)),mul(R(fact(100)),sub(R(1),div(w,R(101)))));
check(lt(high,ten(7)),"high ranks");
printBounds("High ranks",[high,ten(7)]);
check(lt(sum(mul(R(7,10),eta),mul(R(8),ten(8)),ten(15)),mul(R(102),ten(9))),"small factors");
const U=sum(R(34454821,10000000),mul(R(7,10),add(kap,eta)),mul(R(8),ten(8)),ten(15),prod(pow(K,2),xi,kap),ten(7));
const U0=R(34454916,10000000), L0=R(325006209,100000000), goal=R(19543,100000);
check(lt(U,U0),"upper");
printBounds("Sharp upper",[U,U0]);
check(sub(add(L0,goal),U0).join()===R(49,100000000).join(),"margin");
check(lt(prod(R(4*100+2*100*99),R(3n**100n+1n),ten(80)),ten(26))&&
      lt(div(prod(R(2),ten(26),K,xi),eta),ten(16)),"finite cells");
console.log("All sharp arithmetic checks passed.");
