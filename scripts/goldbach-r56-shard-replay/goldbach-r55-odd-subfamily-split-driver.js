"use strict";
const fs=require("fs"),path=require("path"),O=process.env.OUT_DIR,B=Number(process.env.SHARDS||16),BASE=1000,END=1112,TAGS=["three","five","sevenA","sevenB","nineA","nineB"],MOD=2n**127n-1n,MODE=process.env.MODE||"generate";
if(!O||!Number.isInteger(B)||B<1||B>256)throw Error("scope");fs.mkdirSync(O,{recursive:true});
const J=x=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v),fn=s=>path.join(O,s+".json"),put=(s,v)=>{let p=fn(s);fs.writeFileSync(p+".tmp",J(v));fs.renameSync(p+".tmp",p)},get=s=>JSON.parse(fs.readFileSync(fn(s),"utf8")),eq=(a,b)=>J(a)===J(b);
function shard(hex){let h=2166136261;for(let i=0;i<hex.length;i++)h=Math.imul(h^hex.charCodeAt(i),16777619);return (h>>>0)%B;}
function chk(rows){let abs=0n,sum=[0n,0n,0n,0n],hash=[0n,0n,0n,0n];for(let[m,...w0]of rows){let w=w0.map(BigInt),l=w[0]-w[3],u=w[1]-w[2];abs+=l<0n&&-l>u?-l:u;let x=BigInt("0x"+m)%MOD;for(let j=0;j<4;j++){sum[j]+=w[j];hash[j]=(hash[j]+x*w[j])%MOD;}}return {rows:rows.length,abs:String(abs),sum:sum.map(String),hash:hash.map(String)};}
function histJoin(hs){let rows=0,abs=0n,sum=[0n,0n,0n,0n],hash=[0n,0n,0n,0n];for(let h of hs){rows+=h.rows;abs+=BigInt(h.abs);for(let j=0;j<4;j++){sum[j]+=BigInt(h.sum[j]);hash[j]=(hash[j]+BigInt(h.hash[j]))%MOD;}}return {rows,abs:String(abs),sum:sum.map(String),hash:hash.map(String)};}
if(MODE==="generate"){
 let tag=process.env.TAG;if(!TAGS.includes(tag))throw Error("tag");let source=fs.readFileSync(process.env.SPLIT_SOURCE,"utf8"),r=new Function("TAG",source)(tag),f="odd-"+tag,rows=r.masks,h=chk(rows),receipt={counts:r.counts,skipped:r.skipped,hcounts:r.hcounts},buckets=Array.from({length:B},()=>[]),parts=[];
 for(let row of rows)buckets[shard(row[0])].push(row);r=null;rows=null;if(global.gc)global.gc();
 for(let j=0;j<B;j++){let p=buckets[j],hist=chk(p);parts.push(hist);put(f+"-s"+j,{BASE,END,B,f,j,h:hist,rows:p});buckets[j]=null;}
 if(!eq(h,histJoin(parts)))throw Error("subfamily conservation");put(f+"-manifest",{BASE,END,B,f,receipt,h,parts});console.log("generated",tag,J({receipt,h}));
}else if(MODE==="combine"){
 let manifests=TAGS.map(tag=>get("odd-"+tag+"-manifest")),receipt={counts:{},skipped:{},hcounts:{}},parts=[];
 for(let i=0;i<TAGS.length;i++){let m=manifests[i];if(m.BASE!==BASE||m.END!==END||m.B!==B||m.f!=="odd-"+TAGS[i])throw Error("manifest scope");Object.assign(receipt.counts,m.receipt.counts);Object.assign(receipt.skipped,m.receipt.skipped);Object.assign(receipt.hcounts,m.receipt.hcounts);}
 if(Object.keys(receipt.skipped).length)throw Error("odd skips");
 for(let j=0;j<B;j++){
  let M=new Map,hh=[];for(let i=0;i<TAGS.length;i++){let f="odd-"+TAGS[i],q=get(f+"-s"+j);if(q.BASE!==BASE||q.END!==END||q.B!==B||q.f!==f||q.j!==j||!eq(q.h,manifests[i].parts[j])||!eq(q.h,chk(q.rows)))throw Error("subfamily shard");hh.push(q.h);for(let[m,...w]of q.rows){if(shard(m)!==j)throw Error("hash");let a=M.get(m)||[0n,0n,0n,0n];for(let t=0;t<4;t++)a[t]+=BigInt(w[t]);M.set(m,a);}}
  let rows=[...M].map(([m,w])=>[m,...w.map(String)]),h=chk(rows),sum=histJoin(hh);if(!eq(h.sum,sum.sum)||!eq(h.hash,sum.hash))throw Error("odd merged conservation");parts.push(h);put("odd-s"+j,{BASE,END,B,f:"odd",j,h,rows});M.clear();if(global.gc)global.gc();
 }
 let h=histJoin(parts),all=histJoin(manifests.map(x=>x.h));if(!eq(h.sum,all.sum)||!eq(h.hash,all.hash))throw Error("odd global conservation");put("odd-manifest",{BASE,END,B,f:"odd",receipt,h,parts});console.log("combined odd",J({receipt,h}));
}else throw Error("mode");

