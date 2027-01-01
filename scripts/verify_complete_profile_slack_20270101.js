// R25: exact complete-profile negative-slack correction to R23 hinge minorants.
// Run with Node from any directory. Uses only the earlier exact coefficients.
"use strict";
const fs=require("fs"),path=require("path");
const z=fs.readFileSync(path.join(__dirname,"verify_crossing_hinge_minorants_20270101.js"),"utf8");
const data=JSON.parse(z.slice(z.indexOf("const data=")+11,z.indexOf(";\nfunction verify")));
const S=10n**18n;
function run(r){
 const E=r.edges,p=Object.fromEntries(r.plain),w={},h={};
 for(let[a,i,c]of r.weighted){w[a]??={};w[a][i]=c}
 for(let[a,b,c]of r.cross)h[a]=b+c;
 const bin=(a,b)=>{for(let i=0;i<E.length-1;i++)if(a>=E[i]&&b<=E[i+1])return i;return -1};
 function cert(corners,lo,hi,mult,vol){
  let K=lo.length,ids=lo.map((a,i)=>bin(a,hi[i]));if(ids.some(i=>i<0))return null;
  let terms=[],M=K%2?0:-1;
  for(let mask=1;mask<1<<K;mask++){
   let ix=[];for(let i=0;i<K;i++)if(mask>>i&1)ix.push(i);
   let vals=corners.map(v=>ix.reduce((s,i)=>s+v[i],0)),mn=Math.min(...vals),mx=Math.max(...vals),sg=ix.length%2?-1:1;
   if(K%2){if(mx<500)M+=sg;else if(mn<500&&sg<0)M-=1}
   let word=ix.map(i=>String.fromCharCode(65+ids[i])).sort().join("");
   if(!(word in p)&&!(word in w)&&!(word in h))continue;
   let hc=0;if(word in h){if(mn<525&&mx>525)return null;hc=h[word]*ix.reduce((s,i)=>s+E[ids[i]+1]-E[ids[i]],0)}
   terms.push({ix,word,hc})
  }
  let bound=-Infinity;
  for(let v of corners){
   let z=r.rankc*(2**(K-1)-1)+r.mobc*M;
   for(let{ix,word,hc}of terms){z+=p[word]??0;let ww=w[word]??{};for(let i of ix)z+=(ww[ids[i]]??0)*(v[i]-E[ids[i]]);z+=hc*Math.max(0,525-ix.reduce((s,i)=>s+v[i],0))}
   bound=Math.max(bound,z)
  }
  if(bound>=0)return null;
  const den=hi.reduce((a,b)=>a*BigInt(b),BigInt(mult));
  return S*1000n*BigInt(vol)*BigInt(-bound)/(den*1000000000n)
 }
 let R=[0n,0n,0n,0n],N=[0,0,0,0];
 function add(k,c){if(c!==null){R[k]+=c;N[k]++}}
 // Rank2 band: shorter [.4916,.4989], longer [.5011,.5084].
 // Use positive centered contributions only for an upper; all arithmetic rational.
 let d2x10=10*(r.rankc-r.mobc+(p.N??0)+(p.O??0))+229*Math.max(0,w.N?.[13]??0)+84*Math.max(0,w.O?.[14]??0);
 const safe=r.paidranks?1002200000:771700000;
 if(!(d2x10<=-10*safe))throw Error("rank2 bound");
 R[0]=S*BigInt(safe)*292n/(1000000000n*10000n);N[0]=1;
 // Rank3: unique calibrated factor x; the other two are sorted.
 for(let[A,B]of [[492,498],[502,508]])for(let x=A;x<B;x++)for(let y=80;y<251;y++){
  let lo=[x,y,998-x-y],hi=[x+1,y+1,1000-x-y];if(y+1>lo[2]||lo[2]<80)continue;
  let C=[];for(let a of[x,x+1])for(let b of[y,y+1])C.push([a,b,1000-a-b]);add(1,cert(C,lo,hi,1,1))
 }
 // Rank4: pair/pair, shorter grouping A in [492,498]. Possible other pairings upper multiplicity.
 const elig=(l,h)=>(l<=498&&h>=492)||(l<=508&&h>=502);
 for(let A=492;A<498;A+=2)for(let a=80;a<250;a+=2)for(let c=80;c<255;c+=2){
  let lo=[a,A-a-2,c,996-A-c],hi=[a+2,A+2-a,c+2,1000-A-c];if(hi[0]>lo[1]||hi[2]>lo[3]||lo.some(x=>x<80))continue;
  let C=[];for(let x of[A,A+2])for(let y of[a,a+2])for(let z of[c,c+2])C.push([y,x-y,z,1000-x-z]);
  let mult=1+Number(elig(a+c,a+c+4))+Number(elig(996+a-A-c,1002+a-A-c));add(2,cert(C,lo,hi,mult,8))
 }
 // Rank5: pair/triple, only shorter pair eligible. Multiplicity upper by all pair sums.
 for(let A=492;A<498;A+=2)for(let a=80;a<250;a+=4)for(let c=80;c<170;c+=4)for(let d=c+4;d<211;d+=4){
  let lo=[a,A-a-4,c,d,990-A-c-d],hi=[a+4,A+2-a,c+4,d+4,1000-A-c-d];if(hi[0]>lo[1]||hi[2]>lo[3]||hi[3]>lo[4]||lo.some(x=>x<80))continue;
  let C=[];for(let x of[A,A+2])for(let y of[a,a+4])for(let z of[c,c+4])for(let t of[d,d+4])C.push([y,x-y,z,t,1000-x-z-t]);
  let mult=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let V=C.map(v=>v[i]+v[j]);if(Math.min(...V)<=498&&Math.max(...V)>=492)mult++}
  if(!mult)throw Error("multiplicity");add(3,cert(C,lo,hi,mult,128))
 }
 const expected=r.paidranks?[1967479931823012n,8389350339271411n,11764513060699274n]:[1792731801847524n,4277775425650058n,6339407048322260n];
 for(let j=1;j<4;j++)if(R[j]!==expected[j-1])throw Error("directed sum mismatch at rank "+(j+2));
 const total=R.reduce((a,b)=>a+b,0n);console.log({counts:N,numerators:R.map(String),total:String(total),scale:String(S)});
}
for(let r of data)run(r)
