"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto"),D="shards1000",A=JSON.parse(fs.readFileSync("goldbach-r56-independent-audit.json"));
const file=p=>JSON.parse(fs.readFileSync(p)),sha=p=>crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex"),abs=x=>x<0n?-x:x,max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
const delta=r=>[BigInt(r.lowerIncrease),BigInt(r.upperDecrease)],eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function gaps(hex){let bits=BigInt("0x"+hex).toString(2),top=1000+bits.length,E=[],out=[];for(let m of bits.matchAll(/1+|0+/g)){let v=top-m.index,g=v-m[0].length;if(m[0][0]==="1"){E.push([g,-1],[v,1]);continue;}v=Math.min(v,1112);if(v>g&&E.length)out.push({g,v,E:E.slice()});}return out}
const out={scope:[1000,1112,16],scale:String(10n**24n),E6:[],E8E10:[],lowcap:[]};
function saveReceipt(p,r){return {path:p,sha256:sha(p),receipt:r}}
for(let j=0;j<16;j++){
 let e6=path.join(D,"product5-E6-top100-r70-s"+j+".json"),e8=path.join(D,"product5-E8E10-top20-r70-s"+j+".json"),low=path.join(D,"lowcap5-r70-s"+j+".json");if(![e6,e8,low].some(fs.existsSync))continue;
 const a=file(path.join(D,"merged-s"+j+".json"));if(!eq(a.hist,A.shards[j].hist)||a.hist.rows!==a.rows.length)throw Error("actual hist");
 let groups=[[],[],[]],skip=new Set,ngaps=0;let gc=new Map;
 for(let row of a.rows){let [hex,el,eu,ol,ou]=row,hl=BigInt(el)-BigInt(ou),hu=BigInt(eu)-BigInt(ol),gg=gaps(hex);ngaps+=gg.length;gc.set(hex,gg.length);if(!(hl>0n||hu<0n)||gg.length!==1)continue;let {g,v,E}=gg[0],idx=E.length<=4?0:E.length===6?1:E.length===8||E.length===10?2:-1;if(idx<0)continue;let rank=max(abs(hl),abs(hu))*BigInt(v-g)*BigInt(E.reduce((s,[x,c])=>s+x*c,0));groups[idx].push({hex,g,v,E,rank});}
 if(ngaps!==A.shards[j].gaps)throw Error("gaps");
 // Original rank key is integer weight, tie hex lexicographic (hex lower-case and same locale ordering).
 for(let k=0;k<3;k++){groups[k].sort((x,y)=>x.rank>y.rank?-1:x.rank<y.rank?1:x.hex.localeCompare(y.hex));for(let r of groups[k].slice(0,[400,100,20][k]))skip.add(r.hex)}
 let multi=file(path.join(D,"product5-multi-top30-r67-s"+j+".json"));for(let r of multi.selected)skip.add(r.hex);
 const cp=[path.join(D,"cap5-s"+j+".json"),"r59-other/cap5-s"+j+".json"].find(fs.existsSync),caps=file(cp);
 const check=(p,k,lim)=>{let r=file(p);if(r.j!==j||r.limit!==lim||r.rows!==Math.min(groups[k].length,lim)||r.rows!==r.selected.length||r.candidates!==groups[k].length||!eq(r.caps,caps.caps))throw Error("product scope "+p);let t=[0n,0n],bl=0n,bu=0n,nl=0n,nu=0n;for(let i=0;i<r.rows;i++){let x=r.selected[i],z=groups[k][i];if(x.hex!==z.hex||x.g!==z.g||x.v!==z.v||!eq(x.E,z.E)||!skip.has(x.hex))throw Error("rank choice");let [l,u]=x.baseline.map(BigInt),[mL,mU]=x.moment.map(BigInt),[L,U]=x.replaced.map(BigInt);if(L!==max(l,mL)||U!==min(u,mU)||L>U||BigInt(x.lowerIncrease)!==L-l||BigInt(x.upperDecrease)!==u-U)throw Error("interval");bl+=l;bu+=u;nl+=L;nu+=U;t[0]+=L-l;t[1]+=u-U;}if(!eq([bl,bu].map(String),r.baseline)||!eq([nl,nu].map(String),r.new)||t.some((x,i)=>x!==delta(r)[i]))throw Error("totals");return r;};
 if(fs.existsSync(e6)){let r=check(e6,1,100),oldp=path.join(D,"product5-E6-top20-r67-s"+j+".json"),b=file(oldp);if(!eq(r.selected.slice(0,b.rows),b.selected))throw Error("old E6 prefix");let t=delta(r).map((x,i)=>x-delta(b)[i]);if(t.some(x=>x<0n))throw Error("new E6 delta");out.E6.push({...saveReceipt(e6,r),old_path:oldp,old_sha256:sha(oldp),incremental:t.map(String)})}
 if(fs.existsSync(e8)){let r=check(e8,2,20);out.E8E10.push(saveReceipt(e8,r))}
 if(fs.existsSync(low)){let r=file(low),keys=[...skip].sort(),h=crypto.createHash("sha256").update(keys.join("\n")+"\n").digest("hex"),skipGaps=keys.reduce((s,x)=>s+gc.get(x),0);if(r.j!==j||!eq(r.hist,a.hist)||r.capSha256!==sha(cp)||!eq(r.oldCaps,caps.caps)||r.skipHash!==h||r.skipRows!==keys.length||r.skipGaps!==skipGaps||r.gaps+skipGaps!==ngaps||delta(r).some(x=>x<0n))throw Error("low cap scope");out.lowcap.push(saveReceipt(low,r))}
}
for(let k of ["E6","E8E10","lowcap"]){let t=[0n,0n];for(let r of out[k]){let d=k==="E6"?r.incremental.map(BigInt):delta(r.receipt);t[0]+=d[0];t[1]+=d[1]}out[k+"Total"]=t.map(String)}
console.log(JSON.stringify(out));
