"use strict";
const fs=require("fs"),mf=new Function(fs.readFileSync("goldbach-r61-rank5-moment-engine-source.js","utf8"))();
const files=process.argv.slice(2),out=[];
for(let f of files){const q=JSON.parse(fs.readFileSync(f));if(!q.selected.length)continue;
 for(let z of [q.selected[0],q.selected.at(-1)]){for(let [k,E] of [["full",z.E],["high",z.high]])for(let t=0;t<2;t++){
 const a=mf(E,z.g,z.v,10000,t),b=z.moments[k][t];for(let field of ["T","L1","L2","giant","pos","neg"])if(a[field]*BigInt(b.den)!==BigInt(b[field])*a.den)throw Error("direct mismatch");
 out.push({path:f,hex:z.hex,layer:k,order:t});}}
}console.log(JSON.stringify({count:out.length,rows:out,passed:true}))
