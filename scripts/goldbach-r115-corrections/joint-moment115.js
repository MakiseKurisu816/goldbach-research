"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto"),O=process.env.OUT_DIR,j=+process.env.SHARD,limit=+(process.env.LIMIT||20),offset=+(process.env.ROW_OFFSET||0),window=+(process.env.ROW_WINDOW||800),S=10000n,T=10n**24n;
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

function fullPrice(q,g,v){
 const p=price(q,q.exact,g,v),[xl,xu]=bounds(q,g,v);
 let L=xl<0n?floor(xl*q.up*S**6n,q.d*q.pdMin):floor(xl*q.lo*q.den,q.d*q.pdMax);
 let U=xu<0n?ceil(xu*q.lo*q.den,q.d*q.pdMax):ceil(xu*q.up*S**6n,q.d*q.pdMin);
 L=max(L+q.layer,p[0]);U=min(U-q.layerU,p[1]);if(L>U)throw Error("full interval");return [L,U]
}
function split(E,lo,hi,g,v){
 let A=local.moments(E,g,v,6),H=local.moments(hi,g,v,6),L=local.moments(lo,g,v,6);
 if(!A?.exact||!H?.exact||!L?.exact)return null;
 let [jn,jd,vn,vd]=A.exact,[hn,hd,hv,hdv]=H.exact;
 let low=[jn*hd-hn*jd,jd*hd,vn*hdv-hv*vd,vd*hdv];
 if(low[2]<0n)throw Error("negative low volume");
 let highPrice=price(H,H.exact,g,v),lowPrice=price(L,low,g,v),full=fullPrice(A,g,v);
 return {fullMoment:A.exact,highMoment:H.exact,lowMoment:low,highPrice,lowPrice,fullPrice:full};
}
const strs=x=>x.map(String),sum=(arr,k)=>arr.reduce((a,x)=>a+x[k],0n),same=(x,y)=>x.every((v,i)=>v===y[i]);
function partitionAdd(x,y,z){
 for(let i of [0,2]) if(x[i]*y[i+1]*z[i+1]!==x[i+1]*(y[i]*z[i+1]+z[i]*y[i+1]))throw Error("moment partition")
}
function rep(q){return Object.fromEntries(Object.entries(q).map(([k,v])=>[k,strs(v)]))}
let rows=a.rows.slice().sort(sort).slice(offset,offset+window),selected=[],tot=[0n,0n],extra=[0n,0n],baseline=[0n,0n],sepSum=[0n,0n],newSum=[0n,0n],strict=0,strictExtra=0;
for(let n=0;n<rows.length;n++){
 if(selected.length>=limit)break;let row=rows[n],gg=gaps(row[0]);if(gg.length!==1||gg[0].E.length>6)continue;
 let{g,v,E}=gg[0];if(v-g<2)continue;let m=Math.floor((g+v)/2);
 let lo=[],hi=[],cut=Math.floor((E[0][0]+E.at(-1)[0])/2);
 for(let i=0;i<E.length;i+=2){let l=E[i][0],u=E[i+1][0];if(l<Math.min(u,cut))lo.push([l,-1],[Math.min(u,cut),1]);if(Math.max(l,cut)<u)hi.push([Math.max(l,cut),-1],[u,1]);}
 if(!lo.length||!hi.length||lo.length>6||hi.length>6)continue;
 let A=split(E,lo,hi,g,v),B=split(E,lo,hi,g,m),C=split(E,lo,hi,m,v);if(!A||!B||!C)continue;
 for(let k of ["fullMoment","highMoment","lowMoment"])partitionAdd(A[k],B[k],C[k]);
 let bL=A.fullPrice[0],bU=A.fullPrice[1],hl=BigInt(row[1])-BigInt(row[4]),hu=BigInt(row[2])-BigInt(row[3]),old=local.signed(hl,hu,bL,bU);
 let r=ref([row],1000,1112,true,score,vol,6);
 if(r.gaps!==1||r.exactUsed!==1||!same(old,r.newSix.map(BigInt)))throw Error("old exact chord replay mismatch");
 let mark=[A.highPrice[0]+A.lowPrice[0],A.highPrice[1]+A.lowPrice[1]],ms=[B.fullPrice[0]+C.fullPrice[0],B.fullPrice[1]+C.fullPrice[1]];
 let sep=[max(bL,max(mark[0],ms[0])),min(bU,min(mark[1],ms[1]))];if(sep[0]>sep[1])throw Error("separate interval");
 let joint=[B.highPrice[0]+B.lowPrice[0]+C.highPrice[0]+C.lowPrice[0],B.highPrice[1]+B.lowPrice[1]+C.highPrice[1]+C.lowPrice[1]];
 let inter=[max(sep[0],joint[0]),min(sep[1],joint[1])];if(inter[0]>inter[1])throw Error("joint interval");
 let sp=local.signed(hl,hu,sep[0],sep[1]),nn=local.signed(hl,hu,inter[0],inter[1]);
 let d=[nn[0]-old[0],old[1]-nn[1]],e=[nn[0]-sp[0],sp[1]-nn[1]];
 if(d.some(x=>x<0n)||e.some(x=>x<0n))throw Error("nonmonotone");
 strict+=d.some(x=>x>0n)?1:0;strictExtra+=e.some(x=>x>0n)?1:0;
 for(let i=0;i<2;i++){tot[i]+=d[i];extra[i]+=e[i];baseline[i]+=old[i];sepSum[i]+=sp[i];newSum[i]+=nn[i]}
 selected.push({hex:row[0],idx:offset+n,g,m,v,E,cut,lo,hi,whole:rep(A),left:rep(B),right:rep(C),markPrice:strs(mark),minPrice:strs(ms),separatePrice:strs(sep),jointPrice:strs(joint),intersect:strs(inter),baseline:strs(old),separateSigned:strs(sp),new:strs(nn),delta:strs(d),extra:strs(e)});
}
console.log(JSON.stringify({scope:[1000,1112,16],mode:"rank6-E<=6-minimum-x-complementary-ANY-joint",j,limit,sortedRowInterval:[offset,offset+window],rows:selected.length,strict,strictExtra,baseline:strs(baseline),separateSigned:strs(sepSum),new:strs(newSum),incrementalLowerIncrease:String(tot[0]),incrementalUpperDecrease:String(tot[1]),extraLowerIncrease:String(extra[0]),extraUpperDecrease:String(extra[1]),selected}));
