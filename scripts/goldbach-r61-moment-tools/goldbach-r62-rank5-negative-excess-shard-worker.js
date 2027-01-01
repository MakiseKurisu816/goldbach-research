"use strict";
const fs=require("fs"),path=require("path");
const O=process.env.OUT_DIR,j=Number(process.env.SHARD),S=10000n,H=S/2n,Q=10n**24n;
const a=JSON.parse(fs.readFileSync(path.join(O,"merged-s"+j+".json"),"utf8"));
if(a.BASE!==1000||a.END!==1112||a.B!==16||a.j!==j||a.hist.rows!==a.rows.length)throw Error("merged scope");
const expected=JSON.parse(fs.readFileSync(process.env.AUDIT_PATH,"utf8")).shards.find(p=>p.j===j);if(!expected||JSON.stringify(expected.hist)!==JSON.stringify(a.hist))throw Error("original actual shard hash mismatch");
const vol=new Function("E","g","v","S",fs.readFileSync(process.env.MOMENT_SOURCE,"utf8"));
let L=0n,U=0n,gaps=0,priced=0,uncertain=0,cache=new Map,maxE=0;
const min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y;
for(const [hex,el,eu,ol,ou] of a.rows){
 let hl=BigInt(el)-BigInt(ou),hu=BigInt(eu)-BigInt(ol),bits=BigInt("0x"+hex).toString(2),top=a.BASE+bits.length,E=[];
 for(const m of bits.matchAll(/1+|0+/g)){
  let v=top-m.index,g=v-m[0].length;if(m[0][0]==="1"){E.push([g,-1],[v,1]);continue;}
  v=Math.min(v,a.END);if(v<=g||!E.length)continue;
  gaps++;maxE=Math.max(maxE,E.length);
  if(!(hl>0n||hu<0n)){uncertain++;continue;}
  let key=g+","+v+":"+E.map(z=>z.join(",")).join(";");
  let delta=cache.get(key);
  if(delta===undefined){
   const [total,long,neg,pos,d,giant,M]=vol(E,g,v,Number(S));
   if(M<0n||M>15n*BigInt(v)*neg)throw Error("moment range");
   let V=BigInt(v),NL=0n;
   for(let i=0;i<E.length;i+=2){let w=max(3n*BigInt(E[i][0]),min(3n*BigInt(E[i+1][0]),H));NL=max(NL,w*(3n*H-w)**2n);}
   if(!NL)throw Error("conditional product bound");
   delta=Q*M*108n*S**5n/(15n*d*V*(H-V)**2n*NL);
   if(cache.size<25000)cache.set(key,delta);
  }
  if(delta){priced++;if(hl>0n)U+=hl*delta/Q;else L+=(-hu)*delta/Q;}
 }
}
if(gaps!==expected.gaps)throw Error("original gap count mismatch");
console.log(JSON.stringify({mode:"rank5-negative-excess",j,BASE:a.BASE,END:a.END,B:a.B,rows:a.rows.length,gaps,priced,uncertain,maxE,lowerIncrease:String(L),upperDecrease:String(U),hist:a.hist}));
