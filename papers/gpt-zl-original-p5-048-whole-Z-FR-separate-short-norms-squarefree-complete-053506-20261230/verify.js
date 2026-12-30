"use strict";
const N=1000000n, C=256n,N0=N*C;
const lo=501000n, hi=535130n, gf=40n,bv=499690n, rs=40n;
const f=[
 (l,g)=>-(C*rs)/2n,
 (l,g)=>320n*l-192n*N-64n*rs,
 (l,g)=>-(3n*C*rs)/4n,
 (l,g)=>320n*l-192n*N+64n*g,
 (l,g)=>704n*l-384n*N+256n*rs+7n*(N+g)];
let hull=[[lo,gf],[lo,lo-bv],[hi,gf],[hi,hi-bv]],out=f.map(k=>hull.map(([l,g])=>k(l,g)).reduce((a,b)=>a>b?a:b));
let expected=[-5120n,-20760960n,-7680n,-18490240n,-10160n];
if(out.some((a,i)=>a!==expected[i]||a>=0n))throw Error("incorrect maxima: "+out);
const cont=14n*N-192n*(2n*hi-N+rs); // denominator 128 times angle ticks
if(cont<=0n)throw Error("continuous norm condition");
const ellMin=535115n, sourceCut=535060n, attach=5n, BVleft=499695n,BVright=499700n;
if(!(ellMin<=hi && ellMin-(sourceCut+attach)>gf && hi-BVleft<hi-bv && BVleft<BVright))throw Error("nonoverlapping original caps");
if(!(hi-bv<48000n && 2n*(2n*hi-N)<lo && 2n*lo-N+rs>lo-bv))throw Error("physical walls");
const ny=535124n,u=300000n,bb=234000n,a=233000n,v=233000n;
if(!(u+bb+a+v===N && u+bb<sourceCut && u+bb>531130n && u+a>531130n && ellMin<ny && ny<hi))throw Error("genuine example");
console.log(JSON.stringify({sumWalls:out.map(String),denominator:String(N0),continuousMargin:[String(cont),String(128n*N)],physical:[String(BVleft),String(sourceCut+attach)],gates:[String(ellMin-sourceCut-attach),String(hi-BVleft)],witness:[u,bb,a,v,ny].map(String)}));
