"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto"),S=10000n,H=S/2n,Q=10n**24n;
const mode=process.env.MODE||"short";const O=process.env.OUT_DIR,j=+process.env.SHARD,limit=+(process.env.LIMIT||30),p=path.join(O,"merged-s"+j+".json");
const a=JSON.parse(fs.readFileSync(p)),audit=JSON.parse(fs.readFileSync("goldbach-r56-independent-audit.json")).shards[j];
if(j===0||a.j!==j||a.BASE!==1000||a.END!==1112||a.B!==16||JSON.stringify(a.hist)!==JSON.stringify(audit.hist))throw Error("actual shard");
const m0=new Function(fs.readFileSync("goldbach-r61-rank5-moment-engine-source.js","utf8"))();
const mf=new Function(fs.readFileSync("goldbach-r61-rank5-moment-fast-source.js","utf8"))();
const min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y,abs=x=>x<0n?-x:x;
const floor=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d),ceil=(n,d)=>-floor(-n,d);
function gaps(hex){let bits=BigInt("0x"+hex).toString(2),top=a.BASE+bits.length,E=[],out=[];for(let m of bits.matchAll(/1+|0+/g)){let v=top-m.index,g=v-m[0].length;if(m[0][0]==="1"){E.push([g,-1],[v,1]);continue;}v=Math.min(v,a.END);if(v>g&&E.length)out.push({g,v,E:E.slice()});}return out}
function caps(E,g,v){
 let G=BigInt(g),V=BigInt(v),q=BigInt(Math.min(...E.filter(x=>x[1]===-1).map(x=>x[0]))),prodQ=G**3n*q*(S-3n*G-q),prodCap=G**3n*(H-G)*(H-2n*G),pm=null,PL=0n,NL=0n,C=H-G,A=H-2n*G;
 const clamp=(x,l,u)=>max(l,min(x,u)),addMin=x=>{if(x<=0n)throw Error("product bound");pm=pm===null?x:min(pm,x)};
 for(let i=0;i<E.length;i+=2){let l=BigInt(E[i][0]),u=BigInt(E[i+1][0]);let t=clamp(S-V,4n*l,4n*u);PL=max(PL,t*(4n*(S-V)-t)**3n);let w=clamp(H,3n*l,3n*u);NL=max(NL,w*(3n*H-w)**2n);if(l<=A){let z=min(u,A);addMin(G*G*l*C*(C-l));addMin(G*G*z*C*(C-z));}if(u>=A){let z=max(l,A);addMin(G**3n*z*(S-3n*G-z));}}
 return {pos:[max(max(prodQ,prodCap),pm),S**5n,V*PL,6912n*S**5n],neg:[prodQ,S**5n,V*(H-V)*NL,108n*S**5n]};
}
function bound(I,d,J,e,lims){
 let [ln,ld,un,ud]=lims;
 if(!I){if(J)throw Error("zero measure");return [0n,0n]}
 if(I<0n||J<=0n||J*d*ld<I*e*ln||J*d*ud>I*e*un)throw Error("moment outside product limits");
 return [floor(Q*I*I*e,d*d*J),ceil(Q*((ln*ud+un*ld)*I*e-J*d*ld*ud),d*e*ln*un)];
}
const fields=["T","L1","L2","giant","pos","neg"];
function calc(E,g,v){return [mf(E,g,v,10000,0),mf(E,g,v,10000,1)]}
function diff(a,b){return a.map((x,i)=>{let y=b[i];if(x.den!==y.den)throw Error("den");let z={den:x.den};for(let k of fields){z[k]=x[k]-y[k];if(z[k]<0n)throw Error("negative difference")}return z})}
function native(mm,cap){let [pL,pU]=bound(mm[0].pos,mm[0].den,mm[1].pos,mm[1].den,cap.pos),[nL,nU]=bound(mm[0].neg,mm[0].den,mm[1].neg,mm[1].den,cap.neg);return[pL-nU,pU-nL]}
function signed([l,u],hl,hu){let z=[hl*l,hl*u,hu*l,hu*u];return[floor(z.reduce(min),Q),ceil(z.reduce(max),Q)]}
function split(E){if(E.length>=4)return[E.slice(0,2),E.slice(2)];let l=E[0][0],u=E[1][0],t=Math.floor((l+u)/2);if(t<=l||t>=u)return null;return[[[t,-1],[u,1]],[[l,-1],[t,1]]]}
const oldpath=process.env.PRIOR,prior=JSON.parse(fs.readFileSync(oldpath));
if(prior.j!==j||prior.scope.join(",")!=="1000,1112,16")throw Error("prior");
const rs=new Map(a.rows.map(r=>[r[0],r]));
const already=new Set([91,94].flatMap(n=>JSON.parse(fs.readFileSync("goldbach-r"+n+"-rank5-split-audit.json")).new.rank5_split.filter(a=>a.receipt.j===j).flatMap(a=>a.receipt.selected.map(x=>x.hex))));
const selected=[],skipped=[],seen=new Set();let dl=0n,du=0n;
function sf(o){return JSON.parse(JSON.stringify(o,(_k,v)=>typeof v==="bigint"?String(v):v))}
const hash=f=>crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
function receipt(){return sf({mode:"rank5-"+mode+"-split-ANY",j,scope:[1000,1112,16],prior_path:oldpath,prior_sha256:hash(oldpath),input_sha256:hash(p),rows:selected.length,lowerIncrease:dl,upperDecrease:du,selected,skipped})}
function checkpoint(){const f=path.join(O,"r97-rank5-split-"+mode+"-s"+j+".json");fs.writeFileSync(f+".tmp",JSON.stringify(receipt())+"\n");fs.renameSync(f+".tmp",f)}
for(let z of prior.selected){
 if(selected.length>=limit)break;
 let {hex,g,v,E}=z,r=rs.get(hex);if(!r||seen.has(hex))throw Error("prior support");
 seen.add(hex);if(already.has(hex))continue;let gg=gaps(hex);
 if(gg.length!==1||gg[0].g!==g||gg[0].v!==v||JSON.stringify(gg[0].E)!==JSON.stringify(E)||(mode==="short"?E.length>4:mode==="E6"?E.length!==6:![8,10].includes(E.length)))throw Error("actual gap");
 let hl=BigInt(r[1])-BigInt(r[4]),hu=BigInt(r[2])-BigInt(r[3]);if(!(hl>0n||hu<0n))throw Error("sign");
 let sp=split(E);if(!sp)continue;let[high,low]=sp;
 let full=calc(E,g,v),hf=calc(high,g,v),lf=diff(full,hf),orig=signed(native(full,caps(E,g,v)),hl,hu);
 if(orig.map(String).join(",")!==z.moment.join(",")){skipped.push({hex,why:"old moment formula differs",old:z.moment,replay:orig.map(String)});continue}
 let hh=native(hf,caps(high,g,v)),ll=native(lf,caps(low,g,v)),nn=signed([hh[0]+ll[0],hh[1]+ll[1]],hl,hu);
 let [L,U]=z.replaced.map(BigInt),l=max(L,nn[0]),u=min(U,nn[1]);if(l>u)throw Error("intersection");
 dl+=l-L;du+=U-u;
 selected.push(sf({hex,g,v,E,high,low,baseline:[L,U],fullMoment:orig,splitMoment:nn,replaced:[l,u],lowerIncrease:l-L,upperDecrease:U-u,moments:{full,high:hf,low:lf},bounds:{full:caps(E,g,v),high:caps(high,g,v),low:caps(low,g,v)}}));
 if(selected.length%2===0)checkpoint();
}
checkpoint();
