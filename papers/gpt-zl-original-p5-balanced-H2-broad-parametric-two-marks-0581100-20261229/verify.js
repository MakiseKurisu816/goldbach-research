// Exact integer finite certificate, broader source-band two-mark chart.
// Every exponent is in 1e-6 ticks. Integer arithmetic only for all gates.
function good(D,Q,t,w,Rcap,Qcap){
 if(![D,Q,t,w,Rcap,Qcap].every(Number.isSafeInteger)||
    Q<D+100-Rcap||t<48000||t+w>=Q-t||Q+2*w>Qcap||w<1)return false;
 const lo=D-Q-2*w,hi=D+100-Q;
 for(let i=0;i<=9;i++)for(let j=0;j<=9-i;j++){
  const gl=i*t+j*(Q-t),gh=gl+w*(i+j);
  if(!(gh<=lo-20 || gl>=hi+20))return false;
 }
 return true;
}
let cells=0,rows=[],sourceRows=[];
for(let a=401000;a<449000;a+=1000){
 if(a===437000)continue;
 const ah=a+1100,Rcap=a-250,
 Qcap=Math.min(1000000-2*ah,166666,Math.floor((82000000-100*ah)/242))-150;
 const end=Math.min(583000,Math.floor((Rcap+Qcap-300)/100)*100);
 let bp=0,bw=0;
 for(let D=543000;D<end;D+=100){
  cells++;let best=[0,0,0];const qlo=Math.max(96200,D+100-Rcap);
  for(let Q=qlo;Q<=Qcap-100&&best[0]<5000;Q+=500){
   for(let t=48000;t<=Math.floor(Q/2)-100&&best[0]<5000;t+=500){
    if(!good(D,Q,t,best[0]+1,Rcap,Qcap))continue;
    let lo=best[0]+1,hi=Math.min(5000,Math.floor((Qcap-Q)/2),Q-2*t-1);
    while(lo<hi){
     const m=Math.ceil((lo+hi)/2);
     if(good(D,Q,t,m,Rcap,Qcap))lo=m;else hi=m-1;
    }
    if(lo>best[0])best=[lo,Q,t];
   }
  }
  if(!best[0])for(let Q=Math.min(Qcap-300,Math.max(qlo,Qcap-100));Q>=qlo;Q-=50){
   for(let t=48000;t<=Math.floor(Q/2)-150;t+=50)
    if(good(D,Q,t,150,Rcap,Qcap)){best=[150,Q,t];break;}
   if(best[0])break;
  }
  if(!good(D,best[1],best[2],best[0],Rcap,Qcap))throw Error('Bad chart');
  rows.push([a,D,...best]);bp++;bw+=best[0];
 }
 sourceRows.push([a,Qcap,Rcap,end,bp,bw]);
}
let wsum=0n,w2=0n,area=0n,hash=2166136261,maxd=0,minw=5001,maxw=0,wide=0;
for(const [a,D,w,Q,t] of rows){
 wsum+=BigInt(w);w2+=BigInt(w)**2n;
 area+=BigInt(w)**2n*10n**18n/(BigInt(t+w)*BigInt(Q-t+w));
 maxd=Math.max(maxd,D+100);minw=Math.min(minw,w);maxw=Math.max(maxw,w);
 if(w>=1000)wide++;
 for(const v of [a,D,w,Q,t])for(let k=0;k<4;k++)
  hash=Math.imul(hash^((v>>>(8*k))&255),16777619)>>>0;
}
if(sourceRows.length!==47||cells!==11757||rows.length!==cells||
  wsum!==42885734n||w2!==182765743356n||area!==33329443425603956727n||
  maxd!==581100||minw!==150||maxw!==5000||wide!==10840||hash!==0x5ee6ccea)
  throw Error('Exact replay receipts differ');
console.log(JSON.stringify({sourceBands:sourceRows.length,cells,selected:rows.length,
 minWidth:minw,maxWidth:maxw,maxD:maxd,sumWidths:wsum.toString(),
 sumSquares:w2.toString(),widthAtLeast001:wide,angularLowerTicks:area.toString(),
 rowHash:hash.toString(16),sourceRows}));
