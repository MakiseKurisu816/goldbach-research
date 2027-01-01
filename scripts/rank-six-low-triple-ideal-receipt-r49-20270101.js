"use strict";
const pairs=[[123,456],[124,356],[134,256],[125,346],[135,246],[234,156],[235,146],[145,236],[245,136],[345,126]];
const le=(a,b)=>String(a).split('').every((x,i)=>+x<=+String(b)[i]);
const out=[];
for(let bits=0;bits<32;bits++){
 const L=pairs.map((p,i)=>p[i<5?0:(bits>>(i-5))&1]), H=pairs.map((p,i)=>p[i<5?1:1-((bits>>(i-5))&1)]);
 if(H.some(h=>L.some(l=>le(h,l))))continue;
 out.push(L.filter(l=>!L.some(v=>v!==l&&le(l,v))).sort((a,b)=>a-b));
}
const got=out.map(a=>a.join(',')).sort(),exp=['236','156','146,234','136,145,235','126,245','345'].sort();
if(JSON.stringify(got)!==JSON.stringify(exp))throw Error(JSON.stringify(got));
console.log(JSON.stringify(got));
