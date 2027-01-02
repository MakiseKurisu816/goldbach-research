"use strict";
const fs=require("fs"),path=require("path"),S=10000n,H=S/2n,Q=10n**24n;
const O=process.env.OUT_DIR,j=+process.env.SHARD,limit=+(process.env.LIMIT||50),p=path.join(O,"merged-s"+j+".json");
const a=JSON.parse(fs.readFileSync(p)),audit=JSON.parse(fs.readFileSync("goldbach-r56-independent-audit.json")).shards[j];
if(a.j!==j||a.BASE!==1000||a.END!==1112||a.B!==16||JSON.stringify(a.hist)!==JSON.stringify(audit.hist))throw Error("actual shard");
const c=JSON.parse(fs.readFileSync("goldbach-r54-refined-gap1000-shard-sources.json")).C;
const src=fs.readFileSync("goldbach-r55-shard-cap5-rank6-correction-worker.js","utf8"),start=src.indexOf("const cap="),end=src.indexOf("\nlet r;");
const {cap,corr,whole}=new Function(src.slice(start,end)+"\nreturn {cap,corr,whole};")();
const capf=new Function("rows","BASE","END","capCode","volumeCode","CAPS","limit","OFFSET",corr);
const old=new Function("rows","BASE","END","volumeCode",c.price5),oldvol=new Function("E","g","v","S",c.volume5);
const excess=new Function("E","g","v","S",fs.readFileSync("goldbach-r62-rank5-negative-excess-moment-source.js","utf8"));
const m0=new Function(fs.readFileSync("goldbach-r61-rank5-moment-engine-source.js","utf8"))();
const mf=new Function(fs.readFileSync("goldbach-r61-rank5-moment-fast-source.js","utf8"))();
const capsReceipt=[path.join(O,"cap5-s"+j+".json"),"r59-other/cap5-s"+j+".json"].find(f=>fs.existsSync(f));
if(!capsReceipt)throw Error("need completed cap baseline");const cr=JSON.parse(fs.readFileSync(capsReceipt));
if(cr.j!==j||cr.gaps!==audit.gaps||cr.rows!==a.hist.rows)throw Error("cap scope");
const negReceipt=path.join(O,"negexcess-r64-s"+j+".json");if(!fs.existsSync(negReceipt))throw Error("need neg baseline");
const min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y,abs=x=>x<0n?-x:x;
const floor=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d),ceil=(n,d)=>-floor(-n,d);
function gaps(hex){let bits=BigInt("0x"+hex).toString(2),top=a.BASE+bits.length,E=[],out=[];for(let m of bits.matchAll(/1+|0+/g)){let v=top-m.index,g=v-m[0].length;if(m[0][0]==="1"){E.push([g,-1],[v,1]);continue;}v=Math.min(v,a.END);if(v>g&&E.length)out.push({g,v,E:E.slice()});}return out}
const candidates=[];for(let row of a.rows){let [hex,el,eu,ol,ou]=row,hl=BigInt(el)-BigInt(ou),hu=BigInt(eu)-BigInt(ol);if(!(hl>0n||hu<0n))continue;let gg=gaps(hex);if(gg.length!==1||(gg[0].E.length!==8&&gg[0].E.length!==10))continue;let {g,v,E}=gg[0],h=max(abs(hl),abs(hu));let rank=h*BigInt(v-g)*BigInt(E.reduce((s,[x,c])=>s+x*c,0));candidates.push({row,g,v,E,rank,hl,hu})}
candidates.sort((a,b)=>a.rank>b.rank?-1:a.rank<b.rank?1:a.row[0].localeCompare(b.row[0]));
let incr=[0n,0n],selected=[],cache=new Map(),before=[0n,0n],after=[0n,0n];
let prior=JSON.parse(fs.readFileSync(process.env.PRIOR));
const prefix=prior.limit;
if(limit<=prefix||prior.rows!==prefix||prior.j!==j||prior.candidates!==candidates.length||JSON.stringify(prior.caps)!==JSON.stringify(cr.caps))throw Error("prior replay scope");
for(let i=0;i<prefix;i++){let x=prior.selected[i],z=candidates[i];if(x.hex!==z.row[0]||x.g!==z.g||x.v!==z.v||JSON.stringify(x.E)!==JSON.stringify(z.E))throw Error("E6-top20 row");selected.push(x);before[0]+=BigInt(x.baseline[0]);before[1]+=BigInt(x.baseline[1]);after[0]+=BigInt(x.replaced[0]);after[1]+=BigInt(x.replaced[1]);incr[0]+=BigInt(x.lowerIncrease);incr[1]+=BigInt(x.upperDecrease);}
if(before[0].toString()!==prior.baseline[0]||before[1].toString()!==prior.baseline[1]||after[0].toString()!==prior.new[0]||after[1].toString()!==prior.new[1]||incr[0].toString()!==prior.lowerIncrease||incr[1].toString()!==prior.upperDecrease)throw Error("E6-top20 totals");
for(let item of candidates.slice(prefix,limit)){
 let {row,g,v,E,hl,hu}=item,G=BigInt(g),V=BigInt(v),q=BigInt(E.at(-2)[0]),prodQ=G**3n*q*(S-3n*G-q),prodCap=G**3n*(H-G)*(H-2n*G),pm=null,PL=0n,NL=0n,C=H-G,A=H-2n*G;
 const clamp=(x,l,u)=>max(l,min(x,u)),addMin=x=>{if(x<=0n)throw Error("product bound");pm=pm===null?x:min(pm,x)};
 for(let i=0;i<E.length;i+=2){let l=BigInt(E[i][0]),u=BigInt(E[i+1][0]);let t=clamp(S-V,4n*l,4n*u);PL=max(PL,t*(4n*(S-V)-t)**3n);let w=clamp(H,3n*l,3n*u);NL=max(NL,w*(3n*H-w)**2n);if(l<=A){let z=min(u,A);addMin(G*G*l*C*(C-l));addMin(G*G*z*C*(C-z));}if(u>=A){let z=max(l,A);addMin(G**3n*z*(S-3n*G-z));}}
 let prodP=max(max(prodQ,prodCap),pm),oldr=old([row],1000,1112,c.volume5);if(oldr.count!==1)throw Error("row gap");
 let [L,U]=oldr.net.map(BigInt),capped=capf([row],1000,1112,cap,whole,cr.caps,0,0);if(capped.gaps!==1)throw Error("cap single gap");
 let [t,long,neg,pos,d,giant,M]=excess(E,g,v,10000);
 let delta=Q*M*108n*S**5n/(15n*d*V*(H-V)**2n*NL);
 L+=BigInt(capped.lowerIncrease)+(hu<0n?(-hu)*delta/Q:0n);U-=BigInt(capped.upperDecrease)+(hl>0n?hl*delta/Q:0n);
 if(L>U)throw Error("baseline crossing");
 const key=g+","+v+":"+JSON.stringify(E);let mm=cache.get(key);if(!mm){mm=mf(E,g,v,10000,1);cache.set(key,mm)}
 // On selected same physical gap the native signed score is pos-neg. exact sign-specific product moments.
 function bound(I,J,ln,ld,un,ud){
  if(!I){if(J)throw Error("zero measure moment");return [0n,0n]}
  if(!J||J*d*ld<I*mm.den*ln||J*d*ud>I*mm.den*un)throw Error("moment outside product limits");
  const lo=floor(Q*I*I*mm.den,d*d*J);
  const up=ceil(Q*((ln*ud+un*ld)*I*mm.den-J*d*ld*ud),d*mm.den*ln*un);
  if(lo>up)throw Error("weighted bounds");return [lo,up]
 }
 let [pL,pU]=bound(pos,mm.pos,prodP,S**5n,V*PL,6912n*S**5n);
 let [nL,nU]=bound(neg,mm.neg,prodQ,S**5n,V*(H-V)*NL,108n*S**5n);
 let lo=pL-nU,up=pU-nL,zz=[hl*lo,hl*up,hu*lo,hu*up],mL=floor(zz.reduce(min),Q),mU=ceil(zz.reduce(max),Q),newL=max(mL,L),newU=min(mU,U);
 if(newL>newU)throw Error("intersection empty "+row[0]);
 let dl=newL-L,du=U-newU;before[0]+=L;before[1]+=U;after[0]+=newL;after[1]+=newU;incr[0]+=dl;incr[1]+=du;
 selected.push({hex:row[0],g,v,E,baseline:[String(L),String(U)],moment:[String(mL),String(mU)],replaced:[String(newL),String(newU)],lowerIncrease:String(dl),upperDecrease:String(du)});
 if(process.env.CHECKPOINT==="1" && (selected.length-prefix)%5===0) {
  let o=receipt(),f=path.join(O,"product5-E8E10-top"+selected.length+"-r85-s"+j+".json");
  fs.writeFileSync(f+".checkpoint",JSON.stringify(o)+"\n");fs.renameSync(f+".checkpoint",f);
 }
}
function receipt(){return {mode:"rank5-product-E8E10-selected",j,scope:[1000,1112,16],limit:selected.length,candidates:candidates.length,rows:selected.length,baseline:before.map(String),new:after.map(String),lowerIncrease:String(incr[0]),upperDecrease:String(incr[1]),caps:cr.caps,selected}}
console.log(JSON.stringify(receipt()));
