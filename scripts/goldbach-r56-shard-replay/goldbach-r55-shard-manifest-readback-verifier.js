"use strict";
// Independent read-only verifier of persisted family shard manifest and every disk row.
const fs=require("fs"),path=require("path"),O=process.argv[2],F=process.argv[3],M=JSON.parse(fs.readFileSync(path.join(O,F+"-manifest.json"),"utf8")),B=M.B,P=2n**127n-1n;
const J=x=>JSON.stringify(x),sum=[0n,0n,0n,0n],hash=[0n,0n,0n,0n];let rows=0,abs=0n,bytes=0,counts=[];
function shard(hex){let h=2166136261;for(let i=0;i<hex.length;i++)h=Math.imul(h^hex.charCodeAt(i),16777619);return(h>>>0)%B;}
for(let j=0;j<B;j++){
 let file=path.join(O,F+"-s"+j+".json");bytes+=fs.statSync(file).size;let r=JSON.parse(fs.readFileSync(file,"utf8"));if(r.BASE!==M.BASE||r.END!==M.END||r.B!==B||r.f!==F||r.j!==j)throw Error("scope");
 let seen=new Set(),n=0,a=0n,s=[0n,0n,0n,0n],h=[0n,0n,0n,0n];
 for(let[m,...v]of r.rows){if(seen.has(m)||shard(m)!==j)throw Error("mask key");seen.add(m);let w=v.map(BigInt),l=w[0]-w[3],u=w[1]-w[2];if(w[0]<0n||w[2]<0n||w[1]<w[0]||w[3]<w[2])throw Error("weight");a+=l<0n&&-l>u?-l:u;let x=BigInt("0x"+m)%P;for(let k=0;k<4;k++){s[k]+=w[k];h[k]=(h[k]+x*w[k])%P;}n++;}
 let hh={rows:n,abs:String(a),sum:s.map(String),hash:h.map(String)};if(J(hh)!==J(r.h)||J(hh)!==J(M.parts[j]))throw Error("disk shard receipt");
 rows+=n;abs+=a;counts.push(n);for(let k=0;k<4;k++){sum[k]+=s[k];hash[k]=(hash[k]+h[k])%P;}
}
let H={rows,abs:String(abs),sum:sum.map(String),hash:hash.map(String)};if(J(H)!==J(M.h))throw Error("manifest conservation");
console.log(J({BASE:M.BASE,END:M.END,B,family:F,receipt:M.receipt,h:H,counts,bytes}));

