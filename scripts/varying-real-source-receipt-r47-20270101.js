"use strict";
const S=10n**24n,N=1000n;
const cd=(n,d)=>(n+d-1n)/d;
const sqrt=(n)=>{let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m;}return n===0n?0n:h;};
function expHi(n,d){if(n<0n)throw Error("negative exponent");let z=S,p=1n,q=1n;for(let k=1n;k<=30n;k++){p*=n;q*=d*k;z+=S*p/q;}return cd(S*S,z);}
function cap(qn,qd,theta){return [8n*qn*1000n,4n*qn*1000n-theta*qd];}
function tauHi(ps){let r=S;for(let p of ps){let z=cd(sqrt(p*S*S),p-2n);if(z>S)z=S;r=cd(r*z,S);}return r;}

function rec([ps,Pmin,theta,noJ]){
 let tt=theta+1n,sum=0n,k=Pmin-2n;
 let [n,d]=cap(1n,1n,tt),CP=cd((n-d)*S,d);
 for(let i=0n;i<N;i++){let [a,b]=cap(2n*N-i-1n,2n*N,tt);sum+=sqrt(cd((a-b)*S*S,b));}
 let I=cd(sum,N),tau=tauHi(ps);
 let E0=expHi(44n*(200000n-972n*theta),10000n*theta);
 let A=noJ?cd(E0*255n,1000n):expHi(44n*(200000n-486n*theta),10000n*theta);
 let Gram=cd((k*k-1n)*A+E0,k*k);
 let Atilde=cd(2n*k*k*A,2n*k*k-2n-k);
 let term1=sqrt(CP*Gram);
 let term2=cd(tau*I*sqrt(Atilde*S),S*S);
 let v=cd(term1+term2,2n);
 return [ps.map(String).join(","),Pmin.toString(),theta.toString(),noJ?1:0,v.toString(),cd(v,10n**18n).toString()];
}
let out=[[[],17n,121n,0],[[],17n,122n,0],[[],17n,110n,1],[[17n],17n,138n,0],[[17n],17n,139n,0],[[17n],17n,124n,1],[[101n],17n,145n,0],[[101n],17n,129n,1]].map(rec);let expected=[["","17","121",0,"81033641465413835342579","81034"],["","17","122",0,"83510313441734278472301","83511"],["","17","110",1,"82185416645375519005865","82186"],["17","17","138",0,"80877711337144993743523","80878"],["17","17","139",0,"82776827158897789047071","82777"],["17","17","124",1,"82053006629127021385289","82054"],["101","17","145",0,"81489904356793128909264","81490"],["101","17","129",1,"81201100951104322112322","81202"]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("receipt mismatch");for(let r of out)console.log(r.join("\t"));