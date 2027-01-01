"use strict";
// Persistent disjoint coarse first-bin prefix chunks for even24/even6. Output format compatible with R54 shard driver.
// Generate: SOURCE_PATH=partitionable-even-directors.json OUT_DIR=... FAMILY=even6 PLO=0 PHI=20 SHARDS=16 MODE=generate node --expose-gc driver.js
// Merge: same OUT_DIR,FAMILY,SHARDS, PREFIX_EDGES=0,20,...,4500 MODE=merge node driver.js.
const fs=require("fs"),path=require("path"),O=process.env.OUT_DIR,F=process.env.FAMILY,B=Number(process.env.SHARDS||16),BASE=1000,END=1112,P=2n**127n-1n;
if(!O||!["even24","even6"].includes(F)||!Number.isInteger(B)||B<1||B>256)throw Error("scope");fs.mkdirSync(O,{recursive:true});
let J=x=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v),fn=s=>path.join(O,s+".json"),put=(s,v)=>{let p=fn(s);fs.writeFileSync(p+".tmp",J(v));fs.renameSync(p+".tmp",p)},get=s=>JSON.parse(fs.readFileSync(fn(s),"utf8")),eq=(a,b)=>J(a)===J(b),gc=()=>{if(global.gc)global.gc()};
function shard(m){let h=2166136261;for(let i=0;i<m.length;i++)h=Math.imul(h^m.charCodeAt(i),16777619);return(h>>>0)%B;}
function chk(rows){let abs=0n,sum=[0n,0n,0n,0n],hash=[0n,0n,0n,0n];for(let[m,...v]of rows){let w=v.map(BigInt),l=w[0]-w[3],u=w[1]-w[2];abs+=l<0n&&-l>u?-l:u;let x=BigInt("0x"+m)%P;for(let j=0;j<4;j++){sum[j]+=w[j];hash[j]=(hash[j]+x*w[j])%P;}}return {rows:rows.length,abs:String(abs),sum:sum.map(String),hash:hash.map(String)};}
function plus(hs){let rows=0,abs=0n,sum=[0n,0n,0n,0n],hash=[0n,0n,0n,0n];for(let h of hs){rows+=h.rows;abs+=BigInt(h.abs);for(let j=0;j<4;j++){sum[j]+=BigInt(h.sum[j]);hash[j]=(hash[j]+BigInt(h.hash[j]))%P;}}return {rows,abs:String(abs),sum:sum.map(String),hash:hash.map(String)};}
function base(l,u){return F+"-p"+l+"-"+u;}
function generate(){
 let lo=Number(process.env.PLO),hi=Number(process.env.PHI),path0=process.env.SOURCE_PATH;if(!path0||!Number.isInteger(lo)||!Number.isInteger(hi)||lo<0||hi>4500||lo>=hi)throw Error("prefix");
 let D=JSON.parse(fs.readFileSync(path0,"utf8")),q=new Function("KSET","PLO","PHI",D[F])(F==="even24"?[2,4]:[6],lo,hi),rows=q.masks,receipt={oldCounts:q.oldCounts,stat:q.stat,fineAll:q.fineAll,gapCounts:q.gapCounts,Ntotal:q.Ntotal,Xtotal:q.Xtotal},h=chk(rows);q=null;gc();
 let parts=[],buckets=Array.from({length:B},()=>[]);for(let r of rows)buckets[shard(r[0])].push(r);
 for(let j=0;j<B;j++){let R=buckets[j],p=chk(R);parts.push(p);put(base(lo,hi)+"-s"+j,{BASE,END,B,f:F,j,prefix:[lo,hi],h:p,rows:R});buckets[j]=null}
 if(!eq(plus(parts),h))throw Error("prefix conservation");put(base(lo,hi)+"-manifest",{BASE,END,B,f:F,prefix:[lo,hi],receipt,h,parts});console.log("prefix",J({prefix:[lo,hi],receipt,h}));gc();
}
function sumsObj(list,key){let t={};for(let p of list)for(let[k,v]of Object.entries(p.receipt[key]))t[k]=(t[k]||0)+v;return t;}
function merge(){
 let edges=(process.env.PREFIX_EDGES||"").split(",").map(Number);if(edges.length<2||edges[0]!==0||edges.at(-1)!==4500||edges.some((x,i)=>!Number.isInteger(x)||i&&x<=edges[i-1]))throw Error("prefix cover");
 let mf=[];for(let i=0;i+1<edges.length;i++){let p=get(base(edges[i],edges[i+1])+"-manifest");if(p.BASE!==BASE||p.END!==END||p.B!==B||p.f!==F||p.prefix.join("/")!==edges[i]+"/"+edges[i+1])throw Error("prefix manifest");mf.push(p)}
 let old={},N=[0n,0n],X=[0n,0n];for(let p of mf){for(let[k,v]of Object.entries(p.receipt.oldCounts)){let w=old[k]??[0,0];w[0]+=v[0];w[1]+=v[1];old[k]=w;}for(let k=0;k<2;k++){N[k]+=BigInt(p.receipt.Ntotal[k]);X[k]+=BigInt(p.receipt.Xtotal[k]);}}
 let ex=F==="even24"?{"2distinct":[434,209],"2repeat":[6,0],"4micro":[39257,22739],"4low":[33484,19813],"4repeat":[15033,10130],"4distinct":[86829,64173]}:{"6micro":[159239,89581],"6low":[80502,51366],"6repeat":[5557,3449],"6distinct":[1540,1316]},v=F==="even24"?["137617425600309198903153387","104494704938927961816373957"]:["472094758025568864392856253","214037561835088532788853790"];
 let norm=o=>Object.entries(o).sort((a,b)=>a[0].localeCompare(b[0]));if(!eq(norm(old),norm(ex))||String(N[0])!==v[0]||String(X[0])!==v[1])throw Error("full old geometry assertions");
 let receipt={oldCounts:old,fineAll:sumsObj(mf,"fineAll"),gapCounts:sumsObj(mf,"gapCounts"),Ntotal:N.map(String),Xtotal:X.map(String),prefixes:edges},parts=[];
 for(let j=0;j<B;j++){let M=new Map(),ph=[];for(let p of mf){let R=get(base(...p.prefix)+"-s"+j);if(R.f!==F||R.j!==j||R.B!==B||R.BASE!==BASE||R.END!==END||R.prefix.join("/")!==p.prefix.join("/")||!eq(R.h,p.parts[j])||!eq(chk(R.rows),p.parts[j]))throw Error("prefix shard");
  ph.push(R.h);for(let[m,...w]of R.rows){if(shard(m)!==j)throw Error("hash");let t=M.get(m)??[0n,0n,0n,0n];for(let k=0;k<4;k++)t[k]+=BigInt(w[k]);M.set(m,t)}R=null;gc();}
 let rows=[...M].map(([m,w])=>[m,...w.map(String)]);M.clear();let h=chk(rows),a=plus(ph);if(!eq(h.sum,a.sum)||!eq(h.hash,a.hash))throw Error("prefix merge conservation");parts.push(h);put(F+"-s"+j,{BASE,END,B,f:F,j,h,rows});rows=null;gc();}
 let h=plus(parts),oldH=plus(mf.map(p=>p.h));if(!eq(h.sum,oldH.sum)||!eq(h.hash,oldH.hash))throw Error("family merge conservation");put(F+"-manifest",{BASE,END,B,f:F,receipt,h,parts});console.log("family",J({receipt,h}));
}
if(process.env.MODE==="generate")generate();else if(process.env.MODE==="merge")merge();else throw Error("mode");

