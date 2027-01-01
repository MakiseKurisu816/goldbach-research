"use strict";
const fs=require("fs");
const src=JSON.parse(fs.readFileSync(process.argv[2],"utf8")).C.volume5;
const patched=fs.readFileSync(process.argv[3],"utf8");
const F=new Function("E","g","v","S",patched);const G=new Function("E","g","v","S",src);
let seed=42;let rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
function brute(E,g,v){let M=0n,H=5000;const p=(x,n)=>BigInt(Math.max(x,0))**BigInt(n);for(let r=1;r<=3;r++){let k=3-r,h=k+1,b=r===3?1n:3n;const rec=(i,s,e)=>{if(i===r){let C=H-s;const diff=(n,q)=>p(C-q*g,n)-p(C-q*v,n);let A=k?144n/BigInt(k)*diff(5,k):720n*BigInt(v-g)*p(C,4),B=144n/BigInt(h)*diff(5,h),J=720n/BigInt(h*h)*BigInt(C)*diff(4,h)-576n/BigInt(h*h)*diff(5,h);M-=b*e*(A-B-J);return}for(const [x,c] of E)rec(i+1,s+x,e*BigInt(c));};rec(0,0,1n);}return M}
let ntest=0;for(let i=0;i<1000;i++){let g=1000+Math.floor(rnd()*100),v=g+1+Math.floor(rnd()*(1112-g));let n=2+2*Math.floor(rnd()*8),ep=[...new Set(Array.from({length:n},()=>v+Math.floor(rnd()*(2499-v))))].sort((a,b)=>a-b);if(ep.length%2)ep.pop();if(!ep.length)continue;let E=ep.map((x,j)=>[x,j%2?1:-1]);let a=F(E,g,v,10000),b=G(E,g,v,10000);if(String(a[6])!==String(brute(E,g,v))||a.slice(0,6).map(String).join()!=b.map(String).join())throw Error("test mismatch");ntest++}
console.log(JSON.stringify({tested:ntest,sample:F([[1200,-1],[1500,1]],1000,1050,10000).map(String)}))
