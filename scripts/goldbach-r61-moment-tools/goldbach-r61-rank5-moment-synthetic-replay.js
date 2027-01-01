// Run with Node, in directory with rank5-moment-engine-source.js, rank5-moment-fast-source.js,
// and published goldbach-r54-refined-gap1000-shard-sources.json.
// Because source files are function bodies, use new Function().
"use strict";
const fs=require("fs"),a=new Function(fs.readFileSync(process.argv[2]||"rank5-moment-engine-source.js","utf8"))(),
 b=new Function(fs.readFileSync(process.argv[3]||"rank5-moment-fast-source.js","utf8"))(),
 old=new Function("E","g","v","S",JSON.parse(fs.readFileSync(process.argv[4]||"goldbach-r54-refined-gap1000-shard-sources.json","utf8")).C.volume5);
const keys=["T","pos","neg","L1","L2","giant"];
let rng=444444444,rand=n=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng%n};
let tests=0,weighted=0,bench=[];
for(let i=0;i<24;i++){
 let g=1000+rand(90),v=g+1+rand(1112-g),p=v+rand(30),E=[];for(let j=0;j<1+rand(4)&&p+4<2499;j++){let u=Math.min(2498,p+1+rand(200));E.push([p,-1],[u,1]);p=u+1+rand(100)}
 if(!E.length)continue;let q=a(E,g,v,10000,0),z=old(E,g,v,10000);
 if(!(q.T*z[4]===z[0]*q.den&&q.pos*z[4]===z[3]*q.den&&q.neg*z[4]===z[2]*q.den&&q.giant*z[4]===z[5]*q.den))throw Error("old mismatch "+i);tests++;
 let m=a(E,g,v,10000,1);
 for(let key of ["T","pos","neg","giant"]){if(m[key]*q.den*10000n**5n>q[key]*m.den*2000n**5n||m[key]*q.den*10000n**5n<q[key]*m.den*BigInt(g)**5n)throw Error("product bounds "+i+" "+key)}
 weighted++;
}
for(let k=0;k<=1;k++){let q=a([[2000,-1],[10001,1]],0,2000,10000,k);let F=k===0?2880n:43545600n;if(q.T*F!==q.den)throw Error("full-simplex moment "+k)}
for(let n of [1,2,4,8]){
 let E=[];for(let i=0;i<n;i++)E.push([1150+Math.floor(1200*i/n),-1],[1150+Math.floor(1200*i/n)+Math.floor(450/n),1]);
 for(let k=0;k<=1;k++){let ts=Date.now(),q=b(E,1000,1112,10000,k),fastMs=Date.now()-ts;ts=Date.now();let z=a(E,1000,1112,10000,k),slowMs=Date.now()-ts;let match=keys.every(key=>q[key]*z.den===z[key]*q.den);if(!match)throw Error("prefix mismatch");bench.push({n,k,fastMs,slowMs,match})}
}
console.log(JSON.stringify({tests,weighted,fullSimplex:2,bench}));