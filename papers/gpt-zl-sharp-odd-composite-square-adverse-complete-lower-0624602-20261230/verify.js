"use strict";
const S=10n**24n,B=BigInt, MM=(...x)=>Math.max(...x), NN=(...x)=>Math.min(...x);
const up=(a,b)=>{if(a<0n||b<=0n)throw Error("up"); return (a+b-1n)/b};
const div=(a,b)=>up(S*B(a),B(b));
const mul=(a,b)=>up(a*b,S), Q=(as,bs)=>up(as*S,bs);
function logUpper(a,b){
  if(a<b)throw Error("log argument");
  const n=a-b,d=a+b; let pn=n,pd=d,s=0n;
  for(let i=0n;i<120n;i++){s+=up(2n*S*pn,pd*(2n*i+1n));pn*=n*n;pd*=d*d;}
  return s+up(2n*S*pn*d*d,pd*241n*(d*d-n*n));
}
const log0=logUpper(113n,36n), log1=logUpper(125n,36n);
const log2=logUpper(2n,1n), log15=logUpper(3n,2n);
if(3n*div(232,1000)<log2 || 5n*div(163,1000)<2n*log15 || logUpper(125n,71n)>div(71,125))throw Error("ordinary functions");
const ext=(num,den)=>mul(div(48,125),div(num,den)+mul(div(2,3),S+log0));
const e3=ext(250,113),e5=ext(125,113);
const n3corr=div(32*125,243*9); // 32/243 * 2/(3b), b=6/125
const nonG3=div(24,113);
// 8/3*(1/6-b)=356/1125; 4(g(1/5)-g(1/6))=38/225.
const n5corr=div(476,375)+mul(div(4,3),log1)-356n*S/1125n+div(38,225);
const K3=n3corr+nonG3+e3,K5=n5corr+e5;
let mass4=0n,mass5=0n;
const E=42000; 
for(let i=E/7;i<E/5;i++){
 const a=B(E)-5n*B(i),q=B(i);
 const top=(i<E/6? (2n*q*q-(2n*q-a)**2n) : a*a);
 const t=up(S*top,4n*q*q*B(E));
 if(i<E/6)mass4+=t;else mass5+=t;
}
const pos=mul(div(4*284*284,1000000),div(1,14))+
  mul(div(4*232*284,1000000),mass4)+mul(div(4*163*284,1000000),mass5);
const G=240,m=6*G, gSq=B(G)**2n;
function solve(mode,j){
  // T=(1/6)4^-j or (1/5)4^-j, respectively. Last band aggregates j>=1 exactly.
  const isC=mode==="C", F=j?4:1,nT=j?4:1,dT=(isC?6:5)*F*(j?3:1);
  const A=(isC?3:2.5)*F*m, top=(isC?6:1.5)*G;
  let count=0,acc=0n;
  for(let i=0;i<G;i++)for(let k=0;k<top;k++){
    const v0=6*k,v1=v0+6, Dp=A-v0,Dm=A-v1;
    let width,zz,yl,R;
    if(isC){
      const u0=6*i,u1=u0+6;
      yl=MM(u0,m/4,v0/3-u1,v0-u1-Dp);
      const yu=NN(m,v1-u0/2,Dp);
      if(yu<yl)continue;
      zz=MM(yl,(v0-u1)/2,v0-u1-yu);
      width=yu;R=MM(v0-u1,Math.floor(yl/2));
    }else{
      const h0=3*i,h1=h0+3;
      zz=MM(m/4,2*h0,v0-h1);
      const zh=NN(m,2*v1-h0,Dp);
      if(zh<zz)continue;
      yl=zz;width=h1;R=MM(v0-h1,Math.floor(zz/4));
    }
    const dl=MM(Dm,zz);
    const den1=NN(dl,3*zz),den2=NN(R,3*yl);
    if(!(den1>0&&den2>0&&Number.isInteger(den1)&&Number.isInteger(den2)))throw Error("outward denominator");
    acc+=up(S*B((isC?16:4)*nT*width*m),B(dT)*gSq*B(den1)*B(den2));count++;
  }
  return {mode,j,count,acc};
}
const all=[solve("C",0),solve("C",1),solve("H",0),solve("H",1)];
const high=all.reduce((s,x)=>s+x.acc,0n), K=K3+K5+high,loss=2n*mul(pos,K);
const vals={mass4,mass5,pos,n3corr,nonG3,e3,K3,n5corr,e5,K5,all,high,K,loss};
console.log(JSON.stringify(vals,(k,x)=>typeof x==="bigint"?String(x):x));

const ck=(a,b)=>{if(String(a)!==String(b))throw Error("receipt "+String(a)+" != "+String(b))};
for(const [x,c,t] of [[all[0],77970,"3307819225591795801273839"],[all[1],215129,"1124044043131608100899267"],[all[2],49964,"272378987759552674946862"],[all[3],49964,"71942386023519310257677"]]){ck(x.count,c);ck(x.acc,t);}
ck(mass4,"9768449973635371370774");ck(mass5,"2532418389263086372112");ck(pos,"26087988804326045144292");ck(K3,"3439766819310933246570186");ck(K5,"3755113370646907868476942");ck(high,"4776184642506475887377645");ck(K,"11971064832464317002424773");ck(loss,"624602010650380690498790");
ck(24n*S-4n*loss,"21501591957398477238004840");
console.log("All exact receipts passed.");
