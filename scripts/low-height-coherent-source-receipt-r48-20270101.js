"use strict";
const S=10n**24n,N=1000n;
const cd=(n,d)=>(n+d-1n)/d;
const sqrt=(n)=>{let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m;}return n===0n?0n:h;};
function expHi(n,d){if(n<0n)throw Error("negative exponent");let z=S,p=1n,q=1n;for(let k=1n;k<=30n;k++){p*=n;q*=d*k;z+=S*p/q;}return cd(S*S,z);}
function cap(qn,qd,theta){return [8n*qn*1000n,4n*qn*1000n-theta*qd];}
function tauHi(ps){let r=S;for(let p of ps){let z=cd(sqrt(p*S*S),p-2n);if(z>S)z=S;r=cd(r*z,S);}return r;}
function rec([ps,theta,mode,Tn,kappa]){
 let tt=theta+1n,sum=0n;let [n,d]=cap(1n,1n,tt),P=sqrt(cd((n-d)*S*S,d));
 for(let i=0n;i<N;i++){let [a,b]=cap(2n*N-i-1n,2n*N,tt);sum+=sqrt(cd((a-b)*S*S,b));}
 let I=cd(sum,N),tau=tauHi(ps),R=P+cd(tau*I,S);
 let cnum=125000n-64n*Tn*Tn,cden=125000n;
 let En=expHi(44n*(200000n-(mode===1?972n:486n)*theta),10000n*theta);
 let num=En*cden,den=cnum;
 if(mode===1){num*=255n*(129600n+625n*Tn*Tn);den*=1000n*129600n;}
 if(mode===2){num*=2n*kappa*kappa;den*=10000n;}
 let E=cd(num,den),v=cd(R*sqrt(E*S),2n*S);
 return [ps.map(String).join(","),theta.toString(),mode,Tn.toString(),kappa.toString(),R.toString(),v.toString(),cd(v,10n**18n).toString()];
}
let cases=[
[[],122n,0,5n,0n],[[],108n,1,5n,0n],[[],109n,1,5n,0n],
[[17n],139n,0,5n,0n],[[17n],121n,1,5n,0n],
[[101n],146n,0,5n,0n],[[101n],127n,1,5n,0n],
[[],250n,2,5n,10n],[[],300n,2,6n,7n],[[],405n,2,7n,5n],
];
let out=cases.map(rec);const expected=[
["","122",0,"5","0","2074873180635204474433286","82565512434847247523148","82566"],["","108",1,"5","0","2066196278776667473001324","80218533625739235641401","80219"],["","109",1,"5","0","2066814689991651889063767","83298509987441035658821","83299"],
["17","139",0,"5","0","1324205433070581452124103","81907813713583482978875","81908"],["17","121",1,"5","0","1317747794716233757191322","79255729864417203630202","79256"],
["101","146",0,"5","0","1144283442890567542914245","82378905937123125537407","82379"],["101","127",1,"5","0","1138656830713574594720902","81320790076499000113209","81321"],
["","250",2,"5","10","2156211631475163382603395","76906524446059837835014","76907"],["","300",2,"6","7","2189034140124813081678789","73495001177715908208182","73496"],["","405",2,"7","5","2260079666634700501924937","79545863897175680308027","79546"]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("receipt mismatch");for(let r of out)console.log(r.join("\t"));