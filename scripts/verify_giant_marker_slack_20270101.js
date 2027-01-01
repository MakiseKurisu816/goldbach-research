// R25 exact giant-side slack on one literal small residual marker.
// Uses the published combined-bank coefficient data.
"use strict";
const fs=require("fs"),path=require("path"),S=10n**18n;
for(const name of ["combined_bank_middle_minorant_20270101.json","combined_bank_prime_upper_20270101.json"]){
 const r=JSON.parse(fs.readFileSync(path.join(__dirname,name),"utf8"));
 const E=r.edges.map(x=>10*x),p=Object.fromEntries(r.plain),w={},full={};
 for(let[a,i,v]of r.weighted){w[a]??={};w[a][i]=v}
 for(let[a,K,v]of r.full){full[a]??={};full[a][K]=v}
 if(r.cross?.length)throw Error("unexpected crossing terms");
 const bin=(a,b)=>{for(let i=0;i<E.length-1;i++)if(a>=E[i]&&b<=E[i+1])return i;return-1};
 let slack1=0n,slack2=0n,mass2=0n,nb=0,max=-Infinity;
 // Angles in units of 1/10000; scores in units of 1/10^7.
 // Rank one giant residual: one prime in [.0801,.0818].
 for(let a=801;a<818;a++){
  let i=bin(a,a+1),A=String.fromCharCode(65+i),bound=-Infinity;
  for(let X of[a,a+1]){
   let D=10*(r.rankc-r.mobc+(r.direction==="prime-upper"?-r.scale:0)+(p[A]??0)+(full[A]?.[2]??0))+(w[A]?.[i]??0)*(X-E[i]);
   if(r.direction!=="prime-upper")D-=1000*(10000-X);
   bound=Math.max(bound,D);
  }
  if(bound>0)throw Error("positive rank1 difference");
  slack1+=S*10000n*BigInt(-bound)/(BigInt((a+1)*(10000-a))*10000000n);
 }
 // Rank two giant residual: unique marker p in the same band; other factor in [.082,.393].
 for(let a=801;a<818;a++)for(let b=820;b<3930;b+=10){
  let lo=[a,b],hi=[a+1,b+10];if(hi[0]+hi[1]>4750)continue;
  let ids=lo.map((v,i)=>bin(v,hi[i]));if(ids.some(i=>i<0))continue;
  let bound=-Infinity;
  for(let X of[a,a+1])for(let Y of[b,b+10]){
   let v=[X,Y],D=10*(r.rankc*3-r.mobc+(r.direction==="prime-upper"?-r.scale:0));
   for(let q=1;q<4;q++){
    let ix=[];for(let i=0;i<2;i++)if(q>>i&1)ix.push(i);
    let word=ix.map(i=>String.fromCharCode(65+ids[i])).sort().join("");
    D+=10*((p[word]??0)+(full[word]?.[3]??0));let ww=w[word]??{};
    for(let i of ix)D+=(ww[ids[i]]??0)*(v[i]-E[ids[i]]);
   }
   if(r.direction!=="prime-upper")D-=1000*(10000-X-Y);
   bound=Math.max(bound,D);
  }
  if(bound>0)throw Error("positive rank2 difference");
  const den=BigInt(hi[0])*BigInt(hi[1])*BigInt(10000-lo[0]-lo[1]);
  slack2+=S*10000n*10n*BigInt(-bound)/(den*10000000n);
  mass2+=S*10000n*10n/den;nb++;max=Math.max(max,bound);
 }
 if(slack1!==1811267389134794n||slack2!==1076084891283203n||nb!==5287||max!==-11)throw Error("directed certificate mismatch");
 console.log({name,rank1:String(slack1),rank2:String(slack2),total:String(slack1+slack2),rank2Mass:String(mass2),scale:String(S),nb,max});
}
