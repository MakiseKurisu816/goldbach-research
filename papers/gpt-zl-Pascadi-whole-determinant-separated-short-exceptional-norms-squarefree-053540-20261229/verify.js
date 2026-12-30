"use strict";
const D=128000000n, u=D/1000000n, th=D*7n/64n, eps=20n*u;
function run(tick,sf){
 const x=BigInt(tick)*u,y=x,l=2n*x-D+eps,a=x+y-D;
 const old=[-eps,x+3n*y/2n-3n*D/2n-eps/2n,3n*(y-x-eps)/2n,x+3n*y/2n-3n*D/2n];
 const s=4n*x+3n*y/2n-3n*D+th/2n+2n*eps+(sf?0n:(a+eps)/4n);
 const all=old.concat([s]);
 if(!(th-3n*l/2n>0n && 2n*a<y && a<l && all.every(v=>v<0n))) throw new Error("strict reserve");
 return all;
}
const a=run(535450,true),b=run(532450,false);
const wantA=[-2560n,-20657280n,-3840n,-20656000n,-38080n],wantB=[-2560n,-21617280n,-3840n,-21616000n,-72640n];
if(a.some((v,i)=>v!==wantA[i])||b.some((v,i)=>v!==wantB[i]))throw new Error("receipt");
if(-D+8n*th!==-D/8n||-D+3n*th>=0n||D/2n-2n*th<=0n)throw new Error("old power");
console.log("squarefree",a.map(String).join(","),"general",b.map(String).join(","),"denominator",String(D));