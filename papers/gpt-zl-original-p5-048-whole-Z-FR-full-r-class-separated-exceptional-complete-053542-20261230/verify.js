"use strict";
const L=1000000n,D=256n*L,lo=501000n,hi=535485n,ga=40n,qm=499690n,eta=40n;
const f=[(l,g)=>-128n*eta,(l,g)=>320n*l-192n*L-64n*eta,(l,g)=>-192n*eta-64n*g,
(l,g)=>320n*l-192n*L+64n*g,(l,g)=>704n*l-384n*L+256n*eta+7n*L];
const C=[[lo,ga],[lo,lo-qm],[hi,ga],[hi,hi-qm]], out=f.map(k=>C.map(([l,g])=>k(l,g)).reduce((a,b)=>a>b?a:b));
const expected=[-5120n,-20647360n,-10240n,-18353920n,-8320n];
if(out.some((x,i)=>x!==expected[i]||x>=0n))throw Error("bad wall "+out);
const cont=14n*L-192n*(2n*hi-L+eta);
const bandLo=535475n,cap=535420n,extra=5n,q0=499695n;
if(!(cont>0n&&bandLo<hi&&bandLo-cap-extra>ga&&hi-q0<hi-qm&&q0<499700n&&hi-qm<48000n))throw Error("bad contour");
if(!(9n*7n<64n&&4n*7n<64n&&2n*(2n*hi-L)<lo&&2n*hi-L+eta+(hi-qm)<lo))throw Error("bad norm/R wall");
console.log(JSON.stringify({out:out.map(String),denominator:String(D),cont:[String(cont),String(128n*L)],physical:[q0,cap+extra].map(String),gates:[bandLo-cap-extra,hi-q0].map(String)}));
