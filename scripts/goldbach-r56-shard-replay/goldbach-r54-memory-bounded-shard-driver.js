"use strict";
// Memory-bounded actual fine-U replay. Node: SOURCE_PATH=... OUT_DIR=... SHARDS=16 MODE=generate node --expose-gc driver.js
// Then MODE=price SHARD=0..SHARDS-1 (separate processes), finally MODE=combine.
// Optional FAMILY=even24/even6/even8/odd to generate one family; all families required before combine.
// PROJECT_OUT defaults to 1: exact global R34 merge. With PROJECT_OUT=0, sum conservative per-shard R34.
const fs=require("fs"),path=require("path");
const A=JSON.parse(fs.readFileSync(process.env.SOURCE_PATH,"utf8")),D=A.D,C=A.C,BASE=A.BASE,END=A.END,H=10;
const O=process.env.OUT_DIR,B=Number(process.env.SHARDS||16),MODE=process.env.MODE||"generate",FAMS=["even24","even6","even8","odd"],MOD=2n**127n-1n;
if(!O||!Number.isInteger(B)||B<1||B>256)throw Error("output/shards");fs.mkdirSync(O,{recursive:true});
const J=(x)=>JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v);
const fn=(s)=>path.join(O,s+".json"),put=(s,v)=>{let p=fn(s);fs.writeFileSync(p+".tmp",J(v));fs.renameSync(p+".tmp",p);},get=s=>JSON.parse(fs.readFileSync(fn(s),"utf8"));
function shard(hex){let h=2166136261;for(let i=0;i<hex.length;i++)h=Math.imul(h^hex.charCodeAt(i),16777619);return (h>>>0)%B;}
function chk(rows){let abs=0n,sum=[0n,0n,0n,0n],hash=[0n,0n,0n,0n];for(let [m,...w0]of rows){let w=w0.map(BigInt),l=w[0]-w[3],u=w[1]-w[2];abs+=l<0n&&-l>u?-l:u;let x=BigInt("0x"+m)%MOD;for(let j=0;j<4;j++){sum[j]+=w[j];hash[j]=(hash[j]+x*w[j])%MOD;}}return {rows:rows.length,abs:String(abs),sum:sum.map(String),hash:hash.map(String)};}
function histJoin(hs){let rows=0,abs=0n,sum=[0n,0n,0n,0n],hash=[0n,0n,0n,0n];for(let h of hs){rows+=h.rows;abs+=BigInt(h.abs);for(let j=0;j<4;j++){sum[j]+=BigInt(h.sum[j]);hash[j]=(hash[j]+BigInt(h.hash[j]))%MOD;}}return {rows,abs:String(abs),sum:sum.map(String),hash:hash.map(String)};}
function eq(a,b){return J(a)===J(b);}
function gc(){if(global.gc)global.gc();}
function gen(f){
 let x=f==="even24"?new Function("KSET",D[f])([2,4]):f==="even6"?new Function("KSET",D[f])([6]):new Function(D[f])();
 let rows=x.masks,receipt=f==="even24"||f==="even6"?{fineAll:x.fineAll,gapCounts:x.gapCounts,oldCounts:x.oldCounts}:f==="even8"?{outA:x.outA,outB:x.outB,gapCount:x.gapCount}:{counts:x.counts,skipped:x.skipped,hcounts:x.hcounts};
 if(f==="odd"&&Object.keys(x.skipped).length)throw Error("odd skips");x=null;gc();
 let buckets=Array.from({length:B},()=>[]);for(let r of rows)buckets[shard(r[0])].push(r);let h0=chk(rows),parts=[];
 for(let j=0;j<B;j++){let r=buckets[j],h=chk(r);parts.push(h);put(f+"-s"+j,{BASE,END,B,f,j,h,rows:r});buckets[j]=null;}
 let total=histJoin(parts);if(!eq(h0,total))throw Error("family shard conservation");
 put(f+"-manifest",{BASE,END,B,f,receipt,h:h0,parts});console.log("generated",f,J({receipt,h:h0}));rows=null;buckets=null;gc();
}
function price(j){
 if(!Number.isInteger(j)||j<0||j>=B)throw Error("shard index");
 let M=new Map(),parts=[];
 for(let f of FAMS){let mf=get(f+"-manifest"),r=get(f+"-s"+j);if(mf.BASE!==BASE||mf.END!==END||mf.B!==B||r.BASE!==BASE||r.END!==END||r.B!==B||r.f!==f||r.j!==j||!eq(r.h,mf.parts[j])||!eq(r.h,chk(r.rows)))throw Error("family shard receipt");
  parts.push(r.h);for(let [m,...w]of r.rows){if(shard(m)!==j)throw Error("wrong shard");let a=M.get(m);if(!a)M.set(m,a=[0n,0n,0n,0n]);for(let k=0;k<4;k++)a[k]+=BigInt(w[k]);}
  r=null;gc();
 }
 let rows=[...M].map(([m,w])=>[m,...w.map(String)]);M.clear();gc();let hist=chk(rows),tot=histJoin(parts);if(!eq(hist.sum,tot.sum)||!eq(hist.hash,tot.hash))throw Error("merged parity conservation");
 if(process.env.MERGED_OUT==="1")put("merged-s"+j,{BASE,END,B,j,hist,rows});
 let P=new Function("rows","BASE","END","H",C.project)(rows,BASE,END,H),p0={...P,AL:undefined,AU:undefined,BL:undefined,BU:undefined};
 let r34=null,projectOut=process.env.PROJECT_OUT!=="0";
 if(projectOut){put("P-s"+j,P);}else r34=new Function("P",C.rank34)(P);P=null;gc();
 let r5=new Function("rows","BASE","END","volumeCode",C.price5)(rows,BASE,END,C.volume5),z=new Function("rows","BASE","END","WANT7",C.price6789)(rows,BASE,END,true);
 if(r5.count!==p0.gapCount||z.gaps!==p0.gapCount)throw Error("shard same gap count");
 put("price-s"+j,{BASE,END,B,j,hist,p0,projectOut,r34,r5,z});console.log("priced",j,J({hist,p0,r34,r5,z}));rows=null;gc();
}
function pairSum(arr){let L=0n,U=0n;for(let a of arr){L+=BigInt(a[0]);U+=BigInt(a[1]);}return [String(L),String(U)];}
function combine(){
 let ps=[],fh=FAMS.map(f=>get(f+"-manifest").h),globalFam=histJoin(fh),PP=null;
 for(let j=0;j<B;j++){let q=get("price-s"+j);if(q.BASE!==BASE||q.END!==END||q.B!==B||q.j!==j)throw Error("price scope");ps.push(q);
  if(q.projectOut){let P=get("P-s"+j);if(P.H!==H)throw Error("H");if(!PP){PP={H,A:P.A,X:P.X,AL:P.AL.map(BigInt),AU:P.AU.map(BigInt),BL:P.BL.map(BigInt),BU:P.BU.map(BigInt),sumL:BigInt(P.sumL),sumU:BigInt(P.sumU),checkBL:BigInt(P.checkBL),checkBU:BigInt(P.checkBU),rsL:P.rsL.map(BigInt),rsU:P.rsU.map(BigInt),gapCount:P.gapCount,maxRuns:P.maxRuns};}
   else{if(P.A!==PP.A||P.X!==PP.X)throw Error("dimension");for(let f of ["AL","AU","BL","BU"])for(let i=0;i<PP[f].length;i++)PP[f][i]+=BigInt(P[f][i]);
    for(let f of ["sumL","sumU","checkBL","checkBU"])PP[f]+=BigInt(P[f]);for(let f of ["rsL","rsU"])for(let i=0;i<2;i++)PP[f][i]+=BigInt(P[f][i]);PP.gapCount+=P.gapCount;PP.maxRuns=Math.max(PP.maxRuns,P.maxRuns);
   }P=null;gc();
  }
 }
 if(ps.some(x=>x.projectOut!==ps[0].projectOut))throw Error("mixed projection mode");
 let gh=histJoin(ps.map(x=>x.hist));if(!eq(gh.sum,globalFam.sum)||!eq(gh.hash,globalFam.hash))throw Error("global histogram conservation");
 let r34;
 if(PP){let L=0n,U=0n,PL=0n,PU=0n;PP.nn1=0;PP.nn2=0;for(let i=0;i<PP.AL.length;i++){let l=PP.AL[i],u=PP.AU[i];if(l>u)throw Error("single");L+=l;U+=u;if(l||u)PP.nn1++;}for(let i=0;i<PP.BL.length;i++){let l=PP.BL[i],u=PP.BU[i];if(l>u)throw Error("pair");PL+=l;PU+=u;if(l||u)PP.nn2++;}if(L!==PP.sumL||U!==PP.sumU||PL!==PP.checkBL||PU!==PP.checkBU)throw Error("merged contact sum");
  r34=new Function("P",C.rank34)(PP);PP=null;gc();
 }else r34={net:pairSum(ps.map(q=>q.r34.net)),note:"conservative sum of disjoint mask shard intervals"};
 let r5=pairSum(ps.map(q=>q.r5.net)),six=pairSum(ps.map(q=>q.z.six)),seven=pairSum(ps.map(q=>q.z.seven)),eight=pairSum(ps.map(q=>q.z.eight)),nine=pairSum(ps.map(q=>q.z.nine)),net=pairSum([r34.net,r5,six,seven,eight,nine]),base=process.env.BASE_INTERVAL?JSON.parse(process.env.BASE_INTERVAL):A.base,selected=pairSum([base,net]);
 let out={BASE,END,B,hist:gh,gaps:ps.reduce((s,q)=>s+q.p0.gapCount,0),r34,r5,six,seven,eight,nine,net,base,selected,exactMergedR34:!!ps[0].projectOut};
 put("complete",out);console.log("complete",J(out));
}
if(MODE==="generate"){let f=process.env.FAMILY;if(f&&!FAMS.includes(f))throw Error("family");for(let z of f?[f]:FAMS)gen(z);}
else if(MODE==="price")price(Number(process.env.SHARD));
else if(MODE==="combine")combine();else throw Error("mode");

