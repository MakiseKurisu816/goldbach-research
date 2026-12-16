// GPT and ZL. Node.js, no dependencies. Arithmetic only, for Sections 4 and 10.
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
const xi=R(998,1000),a=R(115,1000),b=R(291,1000),g=R(985,1000);
const c=div(g,b),half=R(1,2),r=sub(half,b),twice=x=>mul(R(2),x);
const y=sub(half,a),z=sub(half,r),L1=logInterval(div(mul(r,y),mul(a,z)),65);
const L2=logInterval(div(y,z),65),L3=logInterval(div(z,r),65);
const C2=[0,1].map(i=>sum(mul(R(3,100),L1[i]),mul(c,L2[i]),
                         mul(twice(sub(mul(c,half),R(97,100))),L3[i])));
check(lt(R(14520547428n,10n**10n),C2[0])&&lt(C2[1],R(14520547429n,10n**10n)),"C2");
const h=sum(R(1),mul(R(-3),g),mul(half,c),twice(sub(R(368,1000),twice(a))));
const d=sum(R(1),mul(R(-4),g),mul(half,c),twice(sub(R(6*368,1000),R(3,2))));
const t=sub(half,twice(a)),e=mul(h,half);
const C3=[div(pow(h,3),prod(R(48),pow(add(a,e),2),t)),
          div(pow(h,3),prod(R(48),pow(a,2),sub(t,e)))];
const B4abs=[div(pow(R(4,100),3),mul(R(144),pow(R(1,8),4))),
             div(pow(R(4,100),3),prod(R(144),pow(a,3),R(155,1000)))];
const Cstar=[0,1].map(i=>mul(xi,sum(R(2),C2[i],C3[i],mul(d,B4abs[i]))));
printBounds("C*",Cstar);
check(lt(R(34454692,10000000),Cstar[0])&&lt(Cstar[1],R(34454821,10000000)),"C*");
const B2abs=logInterval(div(y,a),199).map(twice);
check(lt(R(2416622,1000000),B2abs[0])&&lt(B2abs[1],R(2416623,1000000)),"b2");
// Section 10. G is the number of ticks per unit angle.
const G=20000n,A=115n*G/1000n,B=132n*G/1000n,S=10n**14n;
let lo=0n,hi=0n;
const m=t=>t>B?t-B:0n;
function f(i,j,k){let z=15281n*G-116400n*(m(i)+m(j)+m(k));return 58200n*G+(z>0n?z:0n)}
for(let i=A;i<G/2n-2n*A;i++)for(let j=A;j<G/2n-A-i;j++){
 let k=G/2n-i-j;
 hi+=1n+S*f(i,j,k-2n)/(349200n*i*j*(k-2n));
 if(k-2n>=A)lo+=S*f(i+1n,j+1n,k)/(349200n*(i+1n)*(j+1n)*k)
}
check(lo===48379690020631n&&hi===48487805863562n,"b3");
console.log("b3 bounds / 10^14: "+[lo,hi].join(" "));
const B3=[R(lo,S),R(hi,S)];
const net=[0,1].map(i=>mul(xi,sub(add(R(2),B3[i]),add(B2abs[1-i],B4abs[1-i]))));
printBounds("packet sum",net);
check(lt(R(6515,100000),net[0])&&lt(net[1],R(6631,100000)),"packet sum");
check(lt(sub(Cstar[1],R(19543,100000)),R(325006209,100000000)),"strict margin");
check(add(R(651,10000),R(13033,100000)).join()===R(19543,100000).join(),"split");
console.log("All arithmetic checks passed.");
