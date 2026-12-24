'use strict';
// Angular units 10^-6; main term units 10^-24.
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
const vL=x=>{const a=vv(x);return Math.min(Number(a[0]/a[1]),Number(a[2]/a[3]),Number(a[4]/a[5]))};
const vU=x=>{const a=vv(x);return Math.min(Number(up(a[0],a[1])),Number(up(a[2],a[3])),Number(up(a[4],a[5])))};
const capL=(z,Z)=>Math.min(597400,vL(z)-25,vL(Z)-25);
const capU=(z,Z)=>Math.min(597400,Math.max(vU(z),vU(Z),z<=195313&&Z>=195312?597657:0)-25);
const cn=2n*BigInt(E)*Q/597600n, step=500,base=570900,cut=111150,Lp=141900,Up=213050;
let m=0n,tot=0n,n=0,trueRoot=0,chosen=0,hiD=0,by=[];
for(let x=60000;x<189500;x+=step){const X=x+step;let ct=0,sm=0n;
 for(let y=X;y<196000;y+=step){const Y=y+step;
  for(let z=Y;z<198000;z+=step){const Z=z+step;n++;
   const adaptiveLo= z>=cut?(Z<=Lp?Math.min(base,capL(z,Z)):capL(z,Z)):0;
   const adaptiveHi= Z<cut?0:(Z<=Lp?Math.min(base,capU(z,Z)):capU(z,Z));
   if(3*Z>=Math.max(base,adaptiveLo))continue; // first actual full acceptance
   const cubeLo=z+y+3*x;
   const oldReject=3*z>=base||cubeLo>=base||(Z<Lp&&x+y>Up);
   const adapReject=Z<cut||cubeLo>=adaptiveHi||3*z>=adaptiveHi;
   if(!oldReject||!adapReject)continue; trueRoot++;
   const totalHi=X+Y+Z,totalLo=x+y+z,arr=[z,y,x],out=[Z,Y,X];let D=D0;
   for(let I=1;I<8;I++){
    let s=0,S=0;
    for(let j=0;j<3;j++)if(I>>j&1){s+=arr[j];S+=out[j];}
    const d=Math.min(vL(s),vL(S))-51;if(d<=D)continue;
    let p=0,c=S,ok=true;
    for(let j=0;j<3;j++){
     if(p+2*out[j]>=d){ok=false;break;} p+=out[j];
     if(!(I>>j&1)){if(c+2*out[j]>=d){ok=false;break;}c+=out[j];}
    }
    if(ok)D=d;
   }
   const R=D-totalHi-10;if(R<=0)continue;
   const x0=BigInt(x),X0=BigInt(X),lg=LW.S*BigInt(E-totalHi)/X0;
   if(lg<LW.S)continue;
   const a=LW.vL[Number(lg)]*BigInt(E)/BigInt(E-totalLo);
   const p=up(2n*BigInt(E)*Q,BigInt(Math.min(R,3*x)));
   const g=cn*a/Q-p;if(g<=0n)continue;
   const dv=BigInt(step)**3n,den=BigInt(X)*BigInt(Y)*BigInt(Z);
   m+=a*dv/den;const inc=g*dv/den;tot+=inc;sm+=inc;chosen++;ct++;hiD=Math.max(hiD,D);
  }
 }
 if(ct)by.push([x,ct,String(sm)]);
}
const r=[n,trueRoot,chosen,hiD,m,tot].map(String);
if(JSON.stringify(r)!==JSON.stringify(["3463866","1417195","913246","597324","235068557563396691083777","241262920587925188205547"]))throw Error('directed triple receipt mismatch');
const s0=198100n,Krho=3391366285000000000000000n;
const Iu=LW.vL[Number(LW.S*BigInt(E)/s0)],IF=Iu-Q,F=cn*IF/Q-Krho;
const native=[cn,Iu,IF,F].map(String);
if(JSON.stringify(native)!==JSON.stringify(["3346720214190093708165997","2834152221359462549381547","1834152221359462549381547","2747028030125376671290317"]))throw Error('directed native receipt mismatch');
const result=F+tot;if(result!==2988290950713301859495864n)throw Error('complete disjoint directed receipt mismatch');
console.log(JSON.stringify({native, triple:r, result:String(result)}));
