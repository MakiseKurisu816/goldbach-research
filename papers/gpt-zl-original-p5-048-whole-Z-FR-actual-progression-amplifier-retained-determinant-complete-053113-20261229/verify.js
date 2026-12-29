"use strict";
const D=8192000000n,U=D/1000000n;
function walls(lg,gg){
 const l=BigInt(lg)*U,g=BigInt(gg)*U,a=2n*l-D-g,L=2n*l-D+40n*U,R=2n*l-D;
 if (!(a>0n && l>2n*a && L>a && L>g && g<48000n*U && g>0n)) throw Error("physical reserve");
 const b1=-l/2n+2n*L-a,b2=D/8n-l/2n-a;
 const z=[-a-L,-(l+L)/2n,-(3n*L+a)/2n,-(l+a)/2n,
 b1+L/4n,b1+(a+2n*L)/4n,b1+L/4n+(3n*L+2n*l-D)*7n/128n,b1+(a+2n*L)/4n+g*7n/128n,
 b2+L,b2+3n*L/4n+(a+L)/4n,b2+L+(L+2n*l-D)*7n/128n,b2+3n*L/4n+(a+L)/4n+g*7n/128n];
 return z.map((v,i)=>R+v/2n+([6,7,10,11].includes(i)?-g*7n/256n:0n)+(i>=8?g/16n:0n)
       -(i===0||i>=4?g/2n:0n)-(i===2?g/4n:0n));
}
const corners=[[501000,40],[501000,1310],[531200,40],[531200,31510]];
const truth=[-163840,-704593920,-245760,-639979520,-256860160,-129064960,-200931840,-129064960,-48419840,-675840,-27513920,-675840];
const all=corners.map(x=>walls(...x));
const m=all[0].map((_,i)=>all.reduce((b,row)=>b>row[i]?b:row[i],all[0][i]));
for(let i=0;i<m.length;i++)if(m[i]>=0n||m[i]!==BigInt(truth[i]))throw Error("wall "+i);
console.log(m.map(String).join(","),"/",String(D));
