"use strict";
const S=10n**24n,N=1000n;
const cd=(n,d)=>(n+d-1n)/d;
const sqrt=(n)=>{let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m;}return n===0n?0n:h;};
function cap(tNum,tDen,theta){return [6n*tNum*1000n,3n*tNum*1000n-theta*tDen];}
function rec(theta){let sum=0n,nUse=0;for(let i=0n;i<N;i++){
 let [qnum,qden]=cap(2n*N-i-1n,2n*N,theta);
 let a=sqrt(cd(4785n*qnum*S*S,10000n*qden));
 // L_q <= F_q / (3.1415*.98355), cap at 1.
 let L=cd(qnum*S*10000n*100000n,qden*31415n*98355n);if(L>S)L=S;
 let val=a;
 if(3n*i*1000n>theta*2n*N){let [pnum,pden]=cap(i,2n*N,theta);let b=sqrt(cd(4785n*pnum*S*S,10000n*pden));let z=cd(L*b,S);if(z<val){val=z;nUse++;}}
 sum+=val;
 }
 let avg=cd(sum,N);let tariff=cd(avg*avg*96n*96n,8n*S*95n*95n);
 return [theta.toString(),avg.toString(),tariff.toString(),cd(tariff,10n**18n).toString(),nUse];}
let out=[101n,121n,139n].map(rec);const expected=[["101","764039897282786778280643","74513908395031009348486","74514",880],["121","785663933673072369236311","78791415491323216581399","78792",856],["139","804596041165030025536343","82634432959127021884464","82635",834]];
if(JSON.stringify(out)!==JSON.stringify(expected))throw Error("receipt mismatch");for(let r of out)console.log(r.join("\t"));
