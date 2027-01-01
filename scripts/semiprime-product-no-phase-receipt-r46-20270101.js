"use strict";
const S=10n**24n,N=1000n;
const cd=(n,d)=>(n+d-1n)/d;
const sqrt=(n)=>{let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m;}return n===0n?0n:h;};
const check=(v)=>{if(!v)throw Error("assert");};
const max=(...a)=>a.reduce((x,y)=>x>y?x:y);
function cap(tNum,tDen,theta){return [6n*tNum*1000n,3n*tNum*1000n-theta*tDen];}
function lom(n,d,order10){if(order10)return cd(n*S*10000n*100000n,d*31415n*98355n);
 check(n>=2n*d && n<5n*d/2n);
 let r=3n*d-n,L3=sqrt(cd((n*n+r*r-n*r)*S*S,9n*d*d));
 r=4n*d-n;let L4=sqrt(cd((n*n+r*r)*S*S,16n*d*d));
 r=5n*d-2n*n;let L5=sqrt(cd((1619n**2n*n*n+1000000n*r*r)*S*S,25n*1000000n*d*d));
 return max(L3,L4,L5,cd(n*S,3n*d));
}
function rec(theta,order10){let sum=0n,nUse=0;for(let i=0n;i<N;i++){
 let [qnum,qden]=cap(2n*N-i-1n,2n*N,theta);
 let a=sqrt(cd((qnum-qden)*S*S,qden));
 let L=lom(qnum,qden,order10);if(L>S)L=S;
 let val=a;
 if(3n*i*1000n>theta*2n*N){let [pnum,pden]=cap(i,2n*N,theta);let b=sqrt(cd((pnum-pden)*S*S,pden));let z=cd(L*b,S);if(z<val){val=z;nUse++;}}
 sum+=val;}
 let avg=cd(sum,N),tariff=cd(avg*avg,8n*S);
 return [theta.toString(),order10?10:3,avg.toString(),tariff.toString(),cd(tariff,10n**18n).toString(),nUse];}
check(5n*1000000n<2238n**2n); // sqrt5<2.238 gives 2cos(pi/5)<1.619.
let out=[[50n,0],[60n,0],[61n,0],[80n,1],[88n,1]].map(([t,k])=>rec(t,k));const expected=[["50",3,"797035981360321242705213","79408294447876293929902","79409",904],["60",3,"810201321002655158239136","82053272569305933303204","82054",886],["61",3,"811479024378597168080425","82312275875804987128684","82313",884],["80",10,"800705544429647587020895","80141171110047293246538","80142",869],["88",10,"812758342690995092984223","82572015451726627085683","82573",856]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("receipt mismatch");for(let r of out)console.log(r.join("\t"));