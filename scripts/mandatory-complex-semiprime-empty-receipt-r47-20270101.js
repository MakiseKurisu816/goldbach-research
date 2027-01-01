"use strict";
const S=10n**24n,N=1000n;
const cd=(n,d)=>(n+d-1n)/d;
const sqrt=(n)=>{let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m;}return n===0n?0n:h;};
function expHi(n,d){if(n<0n)throw Error("negative exponent");let z=S,p=1n,q=1n;for(let k=1n;k<=30n;k++){p*=n;q*=d*k;z+=S*p/q;}return cd(S*S,z);}
function cap(qn,qd,theta){return [8n*qn*1000n,4n*qn*1000n-theta*qd];}
function tauHi(ps){let r=S;for(let p of ps){let z=cd(sqrt(p*S*S),p-2n);if(z>S)z=S;r=cd(r*z,S);}return r;}
function rec([ps,theta,noJ]){
 let tt=theta+1n,sum=0n;
 let [n,d]=cap(1n,1n,tt),P=sqrt(cd((n-d)*S*S,d));
 for(let i=0n;i<N;i++){let [a,b]=cap(2n*N-i-1n,2n*N,tt);sum+=sqrt(cd((a-b)*S*S,b));}
 let I=cd(sum,N),tau=tauHi(ps),R=P+cd(tau*I,S);
 let E=expHi(44n*(200000n-(noJ?972n:486n)*theta),10000n*theta);if(noJ)E=cd(E*255n,1000n);
 let v=cd(R*sqrt(E*S),2n*S);
 return [ps.map(String).join(","),theta.toString(),noJ?1:0,tau.toString(),R.toString(),v.toString(),cd(v,10n**18n).toString()];
}
let out=[[[],120n,0],[[],121n,0],[[],122n,0],[[],109n,1],[[],110n,1]].map(rec);
let expected=[["","120",0,"1000000000000000000000000","2073631089238687221060242","77203334700508493267539","77204"],["","121",0,"1000000000000000000000000","2074252028889967920918193","79602466834409843214576","79603"],["","122",0,"1000000000000000000000000","2074873180635204474433286","82035391304183253333941","82036"],["","109",1,"1000000000000000000000000","2066814689991651889063767","78184671273109214880920","78185"],["","110",1,"1000000000000000000000000","2067433310738185438867269","81131404900428146533949","81132"]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error('receipt mismatch');for(let r of out)console.log(r.join('\t'));
