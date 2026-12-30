"use strict";
const S=10n**30n,v=s=>{const [a,b=""]=s.split(".");return BigInt(a)*S+BigInt(b.padEnd(30,"0"));};
const c=(a,b)=>(a+b-1n)/b, mu=(a,b)=>c(a*b,S);
let h=0n;
for(let j=0n;j<=31n;j++)h+=c(2n*S,(2n*j+1n)*3n**(2n*j+1n));
h+=c(18n*S,8n*65n*3n**65n);
if(h!==693147180559945309417232121475n)throw Error("log 2");
const q=v("3.809192926498283360909527"),ss=v("1.7767739075004998170269781");
const k2=v("11.992933362851450077485056453399"),kh=v("5.137606714737466416309306132937"),nv=v("0.001301840794428403588543");
const kj=v("0.790623311366969591985532"),e=v("0.026427321647023681741607")+v("0.006373953611615861372612");
const ij=v("1.111229173761679735399338"),ps=v("1.9002512744844835050118956"),pv=v("0.005211268700096899564938");
const ph=v("3.543043050116494635483095011552"),bp=-v("6.295549371726727598628868778899");
const d2=mu(q-ss,S/2n+h)+mu(k2,nv),dn=kj/2n-mu(kh,e),pj0=q-ps+pv,pj1=ph-ps+pv;
const j0=ij-pj0-d2+dn,j1=ij-pj1-d2+dn,z0=bp-2n*j0,z1=bp-2n*j1;
const check=[
[d2,2440587912130236795654777884422n],[dn,226791603662746353867897984231n],
[pj0,1914152920713896755462569400000n],[pj1,1648003044332108030036137411552n],
[j0,-3016720055419707461850111300191n],[j1,-2750570179037918736423679311743n],
[z0,-262109260887312674928646178517n],[z1,-794409013650890125781510155413n]];
for(let i=0;i<check.length;i++)if(check[i][0]!==check[i][1])throw Error("receipt "+i);
const ga=v("0.0657545");if(2n*ga!==v("0.131509"))throw Error("affine atom counted twice");
console.log(JSON.stringify({scale:String(S),D2:String(d2),D34:String(dn),J0:String(j0),J1:String(j1),Z0:String(z0),Z1:String(z1),coefficient:String(2n*ga)}));
