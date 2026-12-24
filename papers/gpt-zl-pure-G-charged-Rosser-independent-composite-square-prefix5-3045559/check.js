'use strict';
// True prefix-five witness for the exact same charged-adaptive Rosser comparator.
'use strict';
// Run in Node.js. Unit angular ticks: 10^-6; main-term integer ticks: 10^-24.
const E=1000000,b=249980,eta=5,Q=10n**24n,D0=499640;
const up=(a,b)=>(a+b-1n)/b;
const LW=(()=>{const Q=10n**24n,S=20000n,N=Number(15n*S);
const min=(...v)=>v.reduce((a,b)=>a<b?a:b),max=(...v)=>v.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b;
const vL=Array(N+1).fill(Q),vU=Array(N+1).fill(Q),rL=Array(N+1).fill(Q),rU=Array(N+1).fill(Q);
for(let i=Number(S+1n);i<=N;i++){const k=BigInt(i),j=k-S;rL[i]=max(0n,rL[i-1]-ce(rU[i-1-Number(S)],k-1n));rU[i]=rU[i-1]-rL[i-Number(S)]/k;
 if(i>Number(2n*S)){vL[i]=vL[i-1]+vL[i-1-Number(S)]/j;vU[i]=vU[i-1]+ce(vU[i-Number(S)],j-1n);}}
function fLow(n,d){const s=S*n/d;if(s<=2n*S)return 0n;if(s>15n*S)throw Error('delay overflow');return max(0n,S*(vL[Number(s)]-rU[Number(s-S)])/s);}
function FUp(n,d){const s=S*n/d;if(s<=S)throw Error('bad upper level');if(s<=3n*S)return ce(2n*Q*d,n);
if(s>15n*S)throw Error('delay overflow');return ce(S*(vU[Number(s)]+rU[Number(s-S)]),s);}

return {vU,vL,S};})();

const vv=x=>{let a=BigInt(x);return [BigInt(E)+a,2n,32n*BigInt(E)-34n*a,39n,57n*BigInt(E)-96n*a,64n]};
const cL=new Map(),cU=new Map();
const vL=x=>{if(!cL.has(x)){const a=vv(x);cL.set(x,Math.min(Number(a[0]/a[1]),Number(a[2]/a[3]),Number(a[4]/a[5])));}return cL.get(x);};
const vU=x=>{if(!cU.has(x)){const a=vv(x);cU.set(x,Math.min(Number(up(a[0],a[1])),Number(up(a[2],a[3])),Number(up(a[4],a[5]))));}return cU.get(x);};
const capL=(z,Z)=>Math.min(597400,vL(z)-25,vL(Z)-25);
const capU=(z,Z)=>Math.min(597400,Math.max(vU(z),vU(Z),z<=195313&&Z>=195312?597657:0)-25);

const cn=2n*BigInt(E)*Q/597600n, step=2000,base=570900,cut=111150,Lp=141900,Up=213050;
let m=0n,tot=0n,n=0,trueRoot=0,chosen=0,hiD=0,largeDelay=0;
const arr=[],out=[];
function work(top){
 const z=arr[0],Z=out[0];
 if(top===3){
  const ad=z>=cut?(z<Lp?Math.min(base,capL(z,Z)):capL(z,Z)):0;
  const good1=3*Z<base&&Z+out[1]+3*out[2]<base&&(z>=Lp||out[1]+out[2]<=Up);
  const good2=3*Z<ad&&Z+out[1]+3*out[2]<ad;
  if(!(good1||good2))return;
 }
 if(top<5){
  const max=top?arr[top-1]:198000;
  const min=10000+(4-top)*step;
  for(let x=min;x+step<=max;x+=step){
   arr[top]=x;out[top]=x+step;work(top+1);
  }
  return;
 }
 n++;
 const x=arr[4],X=out[4],adaptiveHi= Z<cut?0:(Z<=Lp?Math.min(base,capU(z,Z)):capU(z,Z));
 const totalHi=out.reduce((a,b)=>a+b,0),totalLo=arr.reduce((a,b)=>a+b,0),cubeLo=totalLo+2*x;
 if(cubeLo<base||cubeLo<adaptiveHi) return;
 trueRoot++;
 let D=D0;
 for(let I=1;I<32;I++){
  let s=0,S=0;
  for(let j=0;j<5;j++)if(I>>j&1){s+=arr[j];S+=out[j];}
  const d=Math.min(vL(s),vL(S))-51;if(d<=D)continue;
  let p=0,c=S,ok=true;
  for(let j=0;j<5;j++){
   if(p+2*out[j]>=d){ok=false;break;} p+=out[j];
   if(!(I>>j&1)){if(c+2*out[j]>=d){ok=false;break;}c+=out[j];}
  }
  if(ok)D=d;
 }
 const R=D-totalHi-10;if(R<=0) return;
 const lo=BigInt(x),hi=BigInt(X),lg=LW.S*BigInt(E-totalHi)/hi;
 if(lg<2n*LW.S) return;
 const a=lg<=15n*LW.S?LW.vL[Number(lg)]*BigInt(E)/BigInt(E-totalLo):Q*BigInt(E)/(2n*hi);
 const p=up(2n*BigInt(E)*Q,BigInt(Math.min(R,3*x)));
 const g=cn*a/Q-p;if(g<=0n)return;
 const dv=BigInt(step)**5n,den=out.reduce((p,q)=>p*BigInt(q),1n);
 m+=a*dv/den;tot+=g*dv/den;chosen++;hiD=Math.max(hiD,D);if(lg>15n*LW.S)largeDelay++;
}
work(0);
const r=[n,trueRoot,chosen,hiD,largeDelay,m,tot].map(String);if(JSON.stringify(r)!==JSON.stringify(["21246069","1936680","1311675","596574","0","58486396900740961139552","57267984349440424216189"]))throw Error('exact prefix-five receipt mismatch');const final=2988290950713301859495864n+tot;if(final!==3045558935062742283712053n)throw Error('total');console.log(JSON.stringify({r,final:String(final)}));
