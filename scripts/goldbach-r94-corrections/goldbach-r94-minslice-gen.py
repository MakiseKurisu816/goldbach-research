import re,json,pathlib
src=pathlib.Path('goldbach-r59-rank6-correction-selected-offset-worker.js').read_text()
def extract(name):return json.loads(re.search(r'\b'+name+r'=("(?:(?:\\.)|[^"\\])*")',src).group(1))
score,vol,chord=map(extract,['score','vol','chord'])
# Reuse the original exact score/volume, moments, score bounds, long-correction and directed signed price.
core=chord[:chord.index('let Z=')]
helper=r"""
function price(g,v,E) {
 let q=moments(E,g,v,6);
 if(!q||!q.up) {
  if(q&&q.exact&& (q.exact[0]||q.exact[2]))throw Error('unexpected nonempty volume');
  return [0n,0n,0n,1n,0n,1n];
 }
 const {lo,up,d,pdMin,pdMax,den}=q,k=6n;
 let [xl,xu]=X6(g,v);
 xl=max(xl,conditionalXL(BigInt(g),q.q,q.xmax));
 xu=min(xu,conditionalXU(BigInt(g),BigInt(v),q.q,q.phiMin,q.phiDen)+longCorrection(BigInt(g)));
 if(xl>xu)throw Error('score bounds');
 let L=xl<0n?floor(xl*up*S**k,d*pdMin):floor(xl*lo*den,d*pdMax),U=xu<0n?ceil(xu*lo*den,d*pdMax):ceil(xu*up*S**k,d*pdMin);
 L+=q.layer;U-=q.layerU;
 if(L>U||!q.exact)throw Error('base interval');
 const [jn,jd,vn,vd]=q.exact;
 let jv=jn*T*vd,lv=xl*vn*jd,uv=xu*vn*jd;
 if(jv<lv||jv>uv)throw Error('J bounds');
 let ln=den,ld=pdMax,un=S**6n,ud=pdMin,delta=un*ld-ln*ud;
 if(delta<0n)throw Error('density bounds');
 let l=L,u=U,bl=floor(ln*jn*T,ld*jd),bu=ceil(ln*jn*T,ld*jd);
 if(xl>=0n){l=max(l,bl);u=min(u,ceil(un*jn*T,ud*jd));}
 else if(xu<=0n){l=max(l,floor(un*jn*T,ud*jd));u=min(u,bu);}
 else {
  let PN=xu*(jv-lv),NN=(-xl)*(uv-jv),DD=(xu-xl)*jd*vd;
  l=max(l,bl-ceil(delta*NN,ud*ld*DD));u=min(u,bu+ceil(delta*PN,ud*ld*DD));
 }
 if(l>u)throw Error('chord crossing');
 return [l,u,jn,jd,vn,vd];
}
let total=[0n,0n],n=0,strict=0,receipts=[];
const toStr=a=>a.map(String);
for(let idx=0;idx<rows.length;idx++){
 let [hex,el,eu,ol,ou]=rows[idx],hl=BigInt(el)-BigInt(ou),hu=BigInt(eu)-BigInt(ol);
 let bits=BigInt('0x'+hex).toString(2),E=[];
 for(let b of bits.matchAll(/1+|0+/g)){
  let tip=BASE+bits.length-b.index,g=tip-b[0].length,v=Math.min(tip,END);
  if(b[0][0]==='1'){E.push([g,-1],[tip,1]);continue;}
  if(!E.length||E.length>CUT||v-g<2)continue;
  let m=(g+v)>>1,p=price(g,v,E),a=price(g,m,E),b2=price(m,v,E);
  for(let i of [2,4]){
   if(p[i]*a[i+1]*b2[i+1]!==p[i+1]*(a[i]*b2[i+1]+b2[i]*a[i+1]))throw Error('exact partition failure '+hex+':'+g);
  }
  let l=max(p[0],a[0]+b2[0]),u=min(p[1],a[1]+b2[1]);
  if(l>u)throw Error('intersection empty');
  let old=signed(hl,hu,p[0],p[1]),fresh=signed(hl,hu,l,u);
  let dl=fresh[0]-old[0],du=old[1]-fresh[1];
  if(dl<0n||du<0n)throw Error('nonmonotone signed price');
  total[0]+=dl;total[1]+=du;n++;if(dl||du)strict++;
  receipts.push({idx:3200+idx,hex,g,m,v,E:E.map(x=>x.slice()),oldPrice:toStr(p),slices:[toStr(a),toStr(b2)],intersect:toStr([l,u]),oldSigned:toStr(old),newSigned:toStr(fresh),delta:toStr([dl,du])});
 }
}
return {n,strict,total:toStr(total),receipts};
"""
script="'use strict';const fs=require('fs'),crypto=require('crypto');\n"
script+="const score="+json.dumps(score)+",vol="+json.dumps(vol)+",body="+json.dumps(core+helper)+";\n"
script+="const j=Number(process.argv[2]||0),p='shards1000/merged-s'+j+'.json',data=fs.readFileSync(p),x=JSON.parse(data),rows=x.rows.slice().sort((a,b)=>{let x=BigInt(a[2])-BigInt(a[3]),y=BigInt(b[2])-BigInt(b[3]);if(x<0n)x=-x;if(y<0n)y=-y;return x>y?-1:x<y?1:a[0]<b[0]?-1:1}).slice(3200,3300);if(x.BASE!==1000||x.END!==1112||x.j!==j||x.B!==16||rows.length!==100)throw Error('scope');const r=new Function('rows','BASE','END','WANT7','scoreCode','volumeCode','CUT',body)(rows,1000,1112,true,score,vol,6);console.log(JSON.stringify({scope:[1000,1112,16],j,sorted_row_interval:[3200,3300],input_sha256:crypto.createHash('sha256').update(data).digest('hex'),...r}));\n"
pathlib.Path('goldbach-r94-minslice-worker.js').write_text(script)
