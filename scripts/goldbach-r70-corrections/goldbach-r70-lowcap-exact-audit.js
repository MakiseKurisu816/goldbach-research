"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto"),O=process.env.OUT_DIR,j=+process.env.SHARD;
const a=JSON.parse(fs.readFileSync(path.join(O,"merged-s"+j+".json"))),audit=JSON.parse(fs.readFileSync("goldbach-r56-independent-audit.json")).shards[j];
if(a.j!==j||a.BASE!==1000||a.END!==1112||a.B!==16||JSON.stringify(a.hist)!==JSON.stringify(audit.hist))throw Error("actual shard");
const src=fs.readFileSync("goldbach-r55-shard-cap5-rank6-correction-worker.js","utf8"),{cap,corr,whole}=new Function(src.slice(src.indexOf("const cap="),src.indexOf("\nlet r;"))+"\nreturn {cap,corr,whole};")();
const abs=x=>x<0n?-x:x,max=(x,y)=>x>y?x:y;
function gaps(hex){let bits=BigInt("0x"+hex).toString(2),top=a.BASE+bits.length,E=[],out=[];for(let m of bits.matchAll(/1+|0+/g)){let v=top-m.index,g=v-m[0].length;if(m[0][0]==="1"){E.push([g,-1],[v,1]);continue;}v=Math.min(v,a.END);if(v>g&&E.length)out.push({g,v,E:E.slice()});}return out}
const groups=[[],[],[]],skip=new Set;let allgaps=0;
for(let row of a.rows){let [hex,el,eu,ol,ou]=row,hl=BigInt(el)-BigInt(ou),hu=BigInt(eu)-BigInt(ol),gg=gaps(hex);allgaps+=gg.length;if(!(hl>0n||hu<0n)||gg.length!==1)continue;let {g,v,E}=gg[0],idx=E.length<=4?0:E.length===6?1:E.length===8||E.length===10?2:-1;if(idx<0)continue;let rank=max(abs(hl),abs(hu))*BigInt(v-g)*BigInt(E.reduce((s,[x,c])=>s+x*c,0));groups[idx].push({hex,rank});}
if(allgaps!==audit.gaps)throw Error("native count");
for(let i=0;i<3;i++){groups[i].sort((a,b)=>a.rank>b.rank?-1:a.rank<b.rank?1:a.hex.localeCompare(b.hex));for(let r of groups[i].slice(0,[400,100,20][i]))skip.add(r.hex)}
let multi=JSON.parse(fs.readFileSync(path.join(O,"product5-multi-top30-r67-s"+j+".json")));if(multi.j!==j||multi.rows!==30)throw Error("multi prior");
for(let r of multi.selected)skip.add(r.hex);
const cp=[path.join(O,"cap5-s"+j+".json"),"r59-other/cap5-s"+j+".json"].find(f=>fs.existsSync(f));
let cpR=JSON.parse(fs.readFileSync(cp));if(cpR.j!==j||!cpR.caps.includes(3000)||cpR.caps.at(-1)!==3000||cpR.rows!==audit.hist.rows||cpR.gaps!==audit.gaps)throw Error("old cap scope");
const keys=[...skip].sort(),skipHash=crypto.createHash("sha256").update(keys.join("\n")+"\n").digest("hex");
let extra=corr;
extra=extra.replace("for(let [hex,el,eu,ol,ou]of todo){","for(let [hex,el,eu,ol,ou]of todo){if(SKIP.has(hex))continue;");
let cut1=extra.indexOf(" if(pN>prodQ&&neg)"),cut2=extra.indexOf(" delta=[dl,du]");
if(cut1<0||cut2<cut1)throw Error("source extraction");
extra=extra.slice(0,cut1)+`
 // Existing all-shard cap chain ends at cap=3000. Nested enlarged domains have monotone exact product minima.
 const pc3=productCap(G,E,3000n);
 if(pc3!==null){
   if(pc3>prev){let z=capScore(E,g,v,10000,3000),[,,P,D]=z;calls++;last=[P,D];if(P)prev=pc3;}
   for(let cap of CAPS){if(cap>=3000||cap+v>5000)throw Error("new cap scope");let pc=productCap(G,E,BigInt(cap));if(pc===null||pc<=prev)continue;
    let z=capScore(E,g,v,10000,cap),[,,P,D]=z;calls++;if(last&&P*last[1]>last[0]*D)throw Error("nested cap order");last=[P,D];if(!P)continue;
    du+=T*P*S**5n*(pc-prev)/(D*pc*prev);prev=pc;
   }
 }
`+extra.slice(cut2);
const f=new Function("rows","BASE","END","capCode","volumeCode","CAPS","limit","OFFSET","SKIP",extra);
const steps=(process.env.CAPS||"2900,2800,2700,2600,2500,2400,2300,2200,2100").split(",").map(Number);

const oldf=new Function("rows","BASE","END","capCode","volumeCode","CAPS","limit","OFFSET",corr);
let rr=a.rows.filter(z=>!skip.has(z[0])).sort((x,y)=>{let u=abs(BigInt(x[2])-BigInt(x[3])),v=abs(BigInt(y[2])-BigInt(y[3]));return u>v?-1:u<v?1:x[0].localeCompare(y[0])}).slice(0,32);
let sums=[0n,0n],comp=[0n,0n],strict=0;
for(let z of rr){let x=oldf([z],1000,1112,cap,whole,cpR.caps,0,0),y=oldf([z],1000,1112,cap,whole,[...cpR.caps,...steps],0,0),q=f([z],1000,1112,cap,whole,steps,0,0,new Set());for(let i=0;i<2;i++){let k=i?"upperDecrease":"lowerIncrease",d=BigInt(y[k])-BigInt(x[k]),e=BigInt(q[k]);if(d<e||e<0n||d-e>BigInt(q.gaps))throw Error("incremental cap mismatch "+z[0]+" "+k+" "+d+" "+e);sums[i]+=e;comp[i]+=d;}if(BigInt(q.lowerIncrease)||BigInt(q.upperDecrease))strict++;}
console.log(JSON.stringify({j,scope:"32 actual non-product rows, original full old+new cap chain minus old vs direct incremental",checked:rr.length,strict,incremental:sums.map(String),fullDifference:comp.map(String)}));
