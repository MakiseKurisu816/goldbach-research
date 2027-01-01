#!/usr/bin/env node
"use strict";
// Exact positive domination and partition-Mobius angular checks; no fitting.
const assert=require("node:assert/strict");
const fact=n=>{let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f};
const choose=(n,k)=>fact(n)/(fact(k)*fact(n-k));
const stirling=(n,j)=>{let c=Array.from({length:n+1},()=>Array(n+1).fill(0n));c[0][0]=1n;for(let i=1;i<=n;i++)for(let k=1;k<=i;k++)c[i][k]=c[i-1][k-1]+BigInt(i-1)*c[i-1][k];return c[n][j]};
const pos=x=>x>0n?x:0n;
const fmt=(n,d)=>n.toString()+"/"+d.toString();
function volumeNumerator(k,a,b){
 let n=0n;for(let i=0;i<=k;i++) n+=(i%2?-1n:1n)*choose(k,i)*pos(BigInt(1000-k*a-i*(b-a)))**BigInt(k-1);
 return n;
}
function verifyAngles(k,a,b,cap){
 // milliangle coordinates; cap at most 1-b, used strictly.
 assert.equal(cap,1000-b);
 for(let j=1;j<k;j++){
   let lo=Math.max(j*a,1000-(k-j)*b),hi=Math.min(j*b,1000-(k-j)*a);
   assert(lo<=hi);
   assert(10*hi<4865 || 10*lo>5135);
   assert(10*hi<5251 || lo>533);
   assert(10*lo>818 && hi<918);
 }
}
// k=3, t=9/2. Rank 3 ratio <=6t/27=1.
// Rank 2 singleton projection <=3t*w, w=1/5; ratio <=3t*w/4=27/40.
verifyAngles(3,202,402,598);
let v3=volumeNumerator(3,202,402);
assert.equal(v3,42328n);
assert(6n*9n<=2n*27n);
assert(3n*9n<=2n*5n*4n);
let p3=9n*v3, d3=2n*1000n**2n; // 2*t*V=9*v_num/(2*1000^2)
assert(p3<d3);
assert.equal(p3*1000000n,d3*190476n);
assert.equal((p3*p3)*1000000000000n,(d3*d3)*36281106576n);
assert.equal(9n*p3*p3*1000000000000n,d3*d3*326529959184n);
console.log("k3 prime shift",fmt(p3*p3,d3*d3),"Walsh shift",fmt(9n*p3*p3,d3*d3));
// k=11, t=5000, w=4/1000. All rank-wise ratios checked with integers.
verifyAngles(11,89,93,907);
let v11=volumeNumerator(11,89,93);
assert.equal(v11,1514068354580n);
let max={n:0n,d:1n,j:0};
for(let j=1;j<=11;j++){
 let n=5000n*fact(j)*stirling(11,j)*4n**BigInt(11-j);
 let d=1000n**BigInt(11-j)*BigInt(j)**BigInt(j);
 assert(n<=d);
 if(n*max.d>max.n*d)max={n,d,j};
}
assert.equal(max.j,11);
assert.equal(max.n,199584000000n);
assert.equal(max.d,285311670611n);
let p11=5000n*v11,d11=1000n**10n;
assert(p11<d11);
console.log("k11 max ratio",fmt(max.n,max.d),"prime shift",fmt(p11*p11,d11*d11),"Walsh shift",fmt(121n*p11*p11,d11*d11));
