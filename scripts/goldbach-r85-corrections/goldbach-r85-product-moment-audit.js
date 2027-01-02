"use strict";
const fs=require('fs'),c=JSON.parse(fs.readFileSync('goldbach-r54-refined-gap1000-shard-sources.json')).C,old=new Function('E','g','v','S',c.volume5),a=new Function(fs.readFileSync('goldbach-r61-rank5-moment-engine-source.js','utf8'))(),b=new Function(fs.readFileSync('goldbach-r61-rank5-moment-fast-source.js','utf8'))();
let n=0,r=[],ri=0;const lane=+(process.env.LANE||0),lanes=+(process.env.LANES||1);
let audit=JSON.parse(fs.readFileSync('goldbach-r85-product-audit.json'));
for(let rs of Object.values(audit.new))for(let rec of rs){
 if((ri++)%lanes!==lane)continue;
 let p=rec.path, q=rec.receipt, j=q.j,prefix=q.rows-rec.newly_priced;
 for(let ix of [prefix,q.rows-1]){let x=q.selected[ix];if(!x)throw Error('missing row '+j+' '+ix);let {E,g,v}=x,z=old(E,g,v,10000),i=a(E,g,v,10000,0),m=a(E,g,v,10000,1),f=b(E,g,v,10000,1);if(i.pos*z[4]!==z[3]*i.den||i.neg*z[4]!==z[2]*i.den||i.T*z[4]!==z[0]*i.den||i.giant*z[4]!==z[5]*i.den||!['T','pos','neg','giant','L1','L2'].every(k=>m[k]*f.den===f[k]*m.den))throw Error('actual moment mismatch '+j+' '+ix);n++;r.push({path:p,j,index:ix,hex:x.hex,g,v,E});}
}
console.log(JSON.stringify({scope:'first and last newly selected rows per finished shard; native k0 and direct/fast k1 cross product',count:n,all:true,rows:r}));
