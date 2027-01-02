"use strict";
const fs=require("fs"),path=require("path"),crypto=require("crypto"),O=process.env.OUT_DIR,j=+process.env.SHARD,limit=+(process.env.LIMIT||20),offset=+(process.env.OFFSET||0),S=10000n,T=10n**24n;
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

const oldFile=path.join(O,"marksplit6-o800-n800-r85-s"+j+".json"),oldBytes=fs.readFileSync(oldFile),old=JSON.parse(oldBytes);
let rows=a.rows.slice().sort(sort).slice(800,1600),lookup=new Map(rows.map((r,i)=>[r[0],[r,i+800]])),selected=[],tot=[0n,0n],baseline=[0n,0n],after=[0n,0n];
function clip(E,left,right){let z=[];for(let i=0;i<E.length;i+=2){let l=Math.max(left,E[i][0]),u=Math.min(right,E[i+1][0]);if(l<u)z.push([l,-1],[u,1]);}return z}
function sub(A,B){return[A[0]*B[1]-B[0]*A[1],A[1]*B[1],A[2]*B[3]-B[2]*A[3],A[3]*B[3]]}
function eq(A,B){return A[0]*B[1]===A[1]*B[0]&&A[2]*B[3]===A[3]*B[2]}
for(const prev of old.selected.slice(offset,offset+limit)){
 let [row,idx]=lookup.get(prev.hex)||[];if(!row)throw Error("prior row absent");let gg=gaps(prev.hex);if(gg.length!==1||JSON.stringify(gg[0].E)!==JSON.stringify(prev.E)||gg[0].g!==prev.g||gg[0].v!==prev.v)throw Error("geometry");
 let {g,v,E}=gg[0],first=E[0][0],last=E.at(-1)[0];
 let cuts=[first,Math.floor((2*first+last)/3),Math.floor((first+2*last)/3),last];
 let pieces=[];for(let i=0;i<3;i++){let Z=clip(E,cuts[i],cuts[i+1]);if(Z.length)pieces.push({left:cuts[i],right:cuts[i+1],Z});}
 if(pieces.length<3)continue;
 let all=local.moments(E,g,v,6);if(!all?.exact||!eq(all.exact,prev.fullMoment.map(BigInt)))throw Error("prior moment");
 let rem=all.exact,priced=[],l=0n,u=0n,valid=true;
 for(let i=0;i<pieces.length;i++){let z=pieces[i],q=local.moments(z.Z,g,v,6);if(!q?.exact){valid=false;break}
 let tail=clip(E,z.right,last),t=tail.length?local.moments(tail,g,v,6):null;if(tail.length&&!t?.exact){valid=false;break}
 let next=t?t.exact:[0n,1n,0n,1n],cur=sub(rem,next);if(cur[2]<0n||cur[2]===0n&&cur[0]!==0n)throw Error("bad layer");
 let p=price(q,cur,g,v);l+=p[0];u+=p[1];priced.push({left:z.left,right:z.right,E:z.Z,remaining:rem.map(String),tail:next.map(String),moment:cur.map(String),price:p.map(String)});rem=next;
 }
 if(!valid)continue;
 let hl=BigInt(row[1])-BigInt(row[4]),hu=BigInt(row[2])-BigInt(row[3]),pnew=local.signed(hl,hu,l,u);
 let L=BigInt(prev.new[0]),U=BigInt(prev.new[1]),nL=max(L,pnew[0]),nU=min(U,pnew[1]);if(nL>nU)throw Error("intersection");
 let d=[nL-L,U-nU];tot[0]+=d[0];tot[1]+=d[1];baseline[0]+=L;baseline[1]+=U;after[0]+=nL;after[1]+=nU;
 selected.push({hex:prev.hex,sortedRowIndex:idx,g,v,E,cuts,layers:priced,old:prev.new,new:[String(nL),String(nU)],rawCandidate:pnew.map(String),incrementalLowerIncrease:String(d[0]),incrementalUpperDecrease:String(d[1])});
}
console.log(JSON.stringify({scope:[1000,1112,16],mode:"rank6-E<=6-three-nested-ANY",j,limit,offset,sortedRowInterval:[800,1600],old_path:oldFile.split("/").slice(-2).join("/"),old_sha256:crypto.createHash("sha256").update(oldBytes).digest("hex"),rows:selected.length,baseline:baseline.map(String),new:after.map(String),incrementalLowerIncrease:String(tot[0]),incrementalUpperDecrease:String(tot[1]),selected}));
