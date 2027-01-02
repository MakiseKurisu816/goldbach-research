"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto"),O=process.env.OUT_DIR,j=+process.env.SHARD,limit=+(process.env.LIMIT||20),S=10000n,T=10n**24n;
const a=JSON.parse(fs.readFileSync(path.join(O,"merged-s"+j+".json"))),audit=JSON.parse(fs.readFileSync("goldbach-r56-independent-audit.json")).shards[j];if(a.j!==j||a.BASE!==1000||a.END!==1112||a.B!==16||JSON.stringify(a.hist)!==JSON.stringify(audit.hist))throw Error("actual shard");
const src=fs.readFileSync("goldbach-r59-rank6-correction-selected-offset-worker.js","utf8");const {chord,score,vol}=new Function(src.slice(src.indexOf("const cap="),src.indexOf("\nlet r;"))+"\nreturn {chord,score,vol};")();
const local=new Function("BASE","END","CUT","scoreCode","volumeCode",chord.slice(0,chord.indexOf("let Z="))+"\nreturn {moments,X6,conditionalXL,conditionalXU,longCorrection,signed};")(1000,1112,6,score,vol);
const ref=new Function("rows","BASE","END","WANT7","scoreCode","volumeCode","CUT",chord);
const floor=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d),ceil=(n,d)=>-floor(-n,d),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,abs=x=>x<0n?-x:x;
function gaps(hex){let bits=BigInt("0x"+hex).toString(2),top=1000+bits.length,E=[],out=[];for(let m of bits.matchAll(/1+|0+/g)){let v=top-m.index,g=v-m[0].length;if(m[0][0]==="1"){E.push([g,-1],[v,1]);continue;}v=Math.min(v,1112);if(v>g&&E.length)out.push({g,v,E:E.slice()});}return out}
const sort=(a,b)=>{let x=abs(BigInt(a[2])-BigInt(a[3])),y=abs(BigInt(b[2])-BigInt(b[3]));return x>y?-1:x<y?1:a[0]<b[0]?-1:1};
function bounds(q,g,v){let [xl,xu]=local.X6(g,v);xl=max(xl,local.conditionalXL(BigInt(g),q.q,q.xmax));xu=min(xu,local.conditionalXU(BigInt(g),BigInt(v),q.q,q.phiMin,q.phiDen)+local.longCorrection(BigInt(g)));if(xl>xu)throw Error("score");return [xl,xu]}
function price(q,[jn,jd,vn,vd],g,v){if(vn===0n){if(jn!==0n)throw Error("zero volume");return[0n,0n]}if(vn<0n)throw Error("volume");
 let [xl,xu]=bounds(q,g,v),jv=jn*T*vd,lv=xl*vn*jd,uv=xu*vn*jd;
 if(jv<lv||jv>uv)throw Error("layer J outside score");
 let ln=q.den,ld=q.pdMax,un=S**6n,ud=q.pdMin,d=un*ld-ln*ud;if(d<0n)throw Error("density");
 let bl=floor(ln*jn*T,ld*jd),bu=ceil(ln*jn*T,ld*jd);
 if(xl>=0n)return [bl,ceil(un*jn*T,ud*jd)];
 if(xu<=0n)return [floor(un*jn*T,ud*jd),bu];
 let PN=xu*(jv-lv),NN=(-xl)*(uv-jv),DD=(xu-xl)*jd*vd;
 return [bl-ceil(d*NN,ud*ld*DD),bu+ceil(d*PN,ud*ld*DD)]
}
let rows=a.rows.slice().sort(sort).slice(0,800);
const old=JSON.parse(fs.readFileSync(path.join(O,"marksplit6-top500-r79-s"+j+".json")));if(old.j!==j||old.limit!==500||old.rows!==old.selected.length)throw Error("prior receipt");let selected=old.selected.slice(),tot=[BigInt(old.incrementalLowerIncrease),BigInt(old.incrementalUpperDecrease)],baseline=old.baseline.map(BigInt),after=old.new.map(BigInt);
let last=rows.findIndex(r=>r[0]===selected.at(-1).hex);if(last<0)throw Error("prior last missing");rows=rows.slice(last+1);
for(const row of rows){if(selected.length>=limit)break;let gg=gaps(row[0]);if(gg.length!==1||gg[0].E.length>6)continue;let{g,v,E}=gg[0];
 let lo=[],hi=[],first=E[0][0],last=E.at(-1)[0],cut=Math.floor((first+last)/2);for(let i=0;i<E.length;i+=2){let l=E[i][0],u=E[i+1][0];if(l<Math.min(u,cut))lo.push([l,-1],[Math.min(u,cut),1]);if(Math.max(l,cut)<u)hi.push([Math.max(l,cut),-1],[u,1]);}
 if(!lo.length||!hi.length||lo.length>6||hi.length>6)continue;
 let all=local.moments(E,g,v,6),H=local.moments(hi,g,v,6),L=local.moments(lo,g,v,6);if(!all?.exact||!H?.exact||!L?.exact)continue;
 let [jn,jd,vn,vd]=all.exact,[hn,hd,hv,hdv]=H.exact;
 let lowExact=[jn*hd-hn*jd,jd*hd,vn*hdv-hv*vd,vd*hdv];if(lowExact[2]===0n)continue;
 let pH=price(H,H.exact,g,v),pL=price(L,lowExact,g,v),pA=price(all,all.exact,g,v),[xl,xu]=bounds(all,g,v);
 let bL=xl<0n?floor(xl*all.up*S**6n,all.d*all.pdMin):floor(xl*all.lo*all.den,all.d*all.pdMax);
 let bU=xu<0n?ceil(xu*all.lo*all.den,all.d*all.pdMax):ceil(xu*all.up*S**6n,all.d*all.pdMin);
 bL+=all.layer;bU-=all.layerU;
 bL=max(bL,pA[0]);bU=min(bU,pA[1]);if(bL>bU)throw Error("baseline interval");
 let hl=BigInt(row[1])-BigInt(row[4]),hu=BigInt(row[2])-BigInt(row[3]),old=local.signed(hl,hu,bL,bU);
 let r=ref([row],1000,1112,true,score,vol,6);if(r.gaps!==1||r.exactUsed!==1||old[0]!==BigInt(r.newSix[0])||old[1]!==BigInt(r.newSix[1]))throw Error("old exact chord replay mismatch");
 let mL=max(bL,pH[0]+pL[0]),mU=min(bU,pH[1]+pL[1]);if(mL>mU)throw Error("new interval");let nn=local.signed(hl,hu,mL,mU),d=[nn[0]-old[0],old[1]-nn[1]];if(d.some(x=>x<0n))throw Error("nonmonotone");
 tot[0]+=d[0];tot[1]+=d[1];baseline[0]+=old[0];baseline[1]+=old[1];after[0]+=nn[0];after[1]+=nn[1];
 selected.push({hex:row[0],g,v,E,cut,lo,hi,fullMoment:all.exact.map(String),highMoment:H.exact.map(String),lowMoment:lowExact.map(String),baseline:old.map(String),new:nn.map(String),incrementalLowerIncrease:String(d[0]),incrementalUpperDecrease:String(d[1])});
}
console.log(JSON.stringify({scope:[1000,1112,16],mode:"rank6-E<=6-nested-ANY-mark-split",j,limit,sortedRowInterval:[0,800],rows:selected.length,baseline:baseline.map(String),new:after.map(String),incrementalLowerIncrease:String(tot[0]),incrementalUpperDecrease:String(tot[1]),selected}));
