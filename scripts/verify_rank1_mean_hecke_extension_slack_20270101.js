// Round 27 exact disjoint mean-Hecke rank-one high-giant slack, common R25 coefficient files.
// Run: node scripts/verify_rank1_mean_hecke_extension_slack_20270101.js
const assert=require('node:assert/strict');
const r=require('./combined_bank_prime_upper_20270101.json');
const mid=require('./combined_bank_middle_minorant_20270101.json');
const S=10n**18n,H=10000;
function run(r){
 const P=Object.fromEntries(r.plain);
 const W=new Map(r.weighted.map(([j,i,c])=>[j+"_"+i,c]));
 let total=0n,min=Infinity;
 for(let a=1280;a<1470;a++){
  const i=r.edges.findIndex((l,j)=>j<r.edges.length-1&&a>=10*l&&a+1<=10*r.edges[j+1]);
  if(i<0)throw Error("cell crosses coefficient bin");
  const j=String.fromCharCode(65+i);
  const base=10*((r.direction==="prime-upper"?-r.scale:0)+r.rankc-r.mobc+(P[j]||0));
  const slope=W.get(j+"_"+i)||0;
  // Actual complete output profile n=q m consists of one literal residual prime.
  // All full near-half group features vanish; q is outside numeric word bins.
  let U=-Infinity;
  for(const x of [a,a+1]){
   let D=base+slope*(x-10*r.edges[i]);
   if(r.direction!=="prime-upper")D-=1000*(H-x);
   U=Math.max(U,D);
  }
  if(U>0)throw Error("positive excess");
  const slack=-U;
  min=Math.min(min,slack);
  total+=S*BigInt(H)*BigInt(slack)/(BigInt(a+1)*BigInt(H-a)*10000000n);
 }
 return {total:String(total),min};
}
let a=run(r),b=run(mid);
assert.deepEqual(a,b);assert.equal(a.total,"29737445574916032");assert.equal(a.min,1573410);
const previous=131111430685040172n,total=previous+BigInt(a.total);
assert.equal(total,160848876259956204n);
console.log(JSON.stringify({cells:190,addition:a,total:total.toString(),denominator:String(S)}));
