"use strict";
const print=x=>console.log(JSON.stringify(x));

const T=10n**24n,E=1000000n,J=20000n,jn=Number(J),Th=499650n,K=999000n,a=157330n,end=200000n;
const min=(...q)=>q.reduce((a,b)=>a<b?a:b),max=(...q)=>q.reduce((a,b)=>a>b?a:b);
function fl(a,b){return a>=0n?a/b:-((-a+b-1n)/b);}
function ce(a,b){return -fl(-a,b);}
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[],Ol=[],Ou=[];
const pad=ce(T,4n*J**3n),cv=ce(3n*T,8n*J**2n);
for(let i=0;i<=15*jn;i++){const z=BigInt(i);
 Ru[i]=i<=jn?T:ce(Su[i]-Su[i-jn],z);
 Rl[i]=i<=jn?T:max(0n,fl(Sl[i]-Sl[i-jn+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 Bu[i]=i<=2*jn?T:Bu[i-1]+ce(Bu[i-jn-1],2n*(z-J-1n))+ce(Bu[i-jn],2n*(z-J))+pad;
 Bl[i]=i<=2*jn?T:Bl[i-1]+fl(Bl[i-jn-1],2n*(z-J-1n))+fl(Bl[i-jn],2n*(z-J))-pad;
 if(i>=jn){Ol[i]=fl(J*Bl[i],z);Ou[i]=ce(J*Bu[i],z);}
}
function rr(L,U,d){return [fl(Rl[Number(ce((U-d)*J,d))]*d,U),ce(Ru[Number(fl((L-d)*J,d))]*d,L)];}
function oo(L,U,d){
 let x=Number(fl(L*J,d)),y=Number(ce(U*J,d)),l=Ol[x],u=Ou[x];
 for(let i=x+1;i<=y;i++){if(Ol[i]<l)l=Ol[i];if(Ou[i]>u)u=Ou[i];}
 return [l-cv,u+cv];
}
const mul=(a,b)=>{const p=a.flatMap(x=>b.map(y=>x*y));return [fl(min(...p),T),ce(max(...p),T)];};
const sum=(a,b)=>[a[0]+b[0],a[1]+b[1]], sub=(a,b)=>[a[0]-b[1],a[1]-b[0]];
const p2=a=>mul(a,a);
const int=(a,n,d)=>[fl(a[0]*n,d),ce(a[1]*n,d)];

const vn=new Int32Array(600001);
for(let a=0;a<vn.length;a++){
 const x=BigInt(a);
 vn[a]=Number(min((E+x)/2n,(32n*E-34n*x)/39n,(57n*E-96n*x)/64n));
}
const profile=new Map();
function pr(t){
 if(profile.has(t))return profile.get(t);
 const x=BigInt(t);
 if(x<48000n)throw Error("marked residual s");
 const r=rr(x,x,48000n),o=oo(x,x,48000n);
 const row=[o[0]+r[0],o[1]+r[1],max(0n,o[0]-r[1]),max(0n,o[1]-r[0])];
 profile.set(t,row);return row;
}

const N0=1000000,B=48000,oldOrd=499990;
const hlist=[];for(let h=B;h<500000;h+=10000)hlist.push([h,Math.min(h+10000,500000)]);
// All mark/placement arithmetic uses exactly representable nonnegative integers.
// A rounded LP candidate is used only if the literal integer walls pass.
const W=[[1,0,0],[0,1,2],[1,5,2],[16,73,39],[1,1,1]];
const P=[[0,1],[0,2],[1,2]].map(([i,j])=>{
 const vx=W.map(r=>r[i]),vy=W.map(r=>r[j]),vs=[];
 for(let r=0;r<W.length;r++)for(let s=r+1;s<W.length;s++){
  const det=vx[r]*vy[s]-vx[s]*vy[r];if(det)vs.push([r,s,det]);
 }return {i,j,vx,vy,vs};
});
function oldCapUpper(x,st){
 let acc=0,full=0,old=oldOrd;
 for(let v of x){full=Math.max(full,acc+2*(v-st));acc+=v-st}
 for(let m=1;m<(1<<x.length);m++){
  let hi=0,lo=0,c=0,comp=0;
  for(let j=0;j<x.length;j++){
   let u=x[j],l=u-st;if(m>>j&1){hi+=u;lo+=l}
   else{comp=Math.max(comp,c+2*l);c+=l}
  }
  // ceil rather than floor is an outward upper of every old selected cap.
  let D=Math.min(Math.ceil((N0+hi)/2),Math.ceil((32*N0-34*lo)/39),Math.ceil((57*N0-96*lo)/64))-51;
  if(D>old&&D>full&&D>lo+comp)old=D;
 }
 return old;
}
function assignments(x){
 let A=[],seen=new Set();function go(i,a,c,d){
  if(i===x.length){let key=a+":"+c+":"+d;if(!seen.has(key)){seen.add(key);A.push([a,c,d])}return}
  let v=x[i];go(i+1,a+v,c,d);go(i+1,a,c+v,d);go(i+1,a,c,d+v)
 }go(0,0,0,0);return A;
}
let capCalls=0,winning=0,wallMax=[0,0,0],minFirst=Infinity,maxTotal=0,maxE=0;
function cap(A,h,H,tot,oldResidual){
 // An outward upper cap on all possible placements eliminates early failures.

 let best=oldResidual+10,bestW=null;
 for(const a of A){
  let [aa,cc,dd]=a;
  let C=[h-1000-aa,998000-2*H-cc-2*dd,
      1996000-218750-H-aa-5*cc-2*dd,16*1996000-23*H-16*aa-73*cc-39*dd,
      599000-tot];
  if(C.some(c=>c<0))continue;capCalls++;
  for(const {i,j,vx,vy,vs} of P){
   let x0=Infinity,y0=Infinity;
   for(let r=0;r<W.length;r++){
    if(vx[r])x0=Math.min(x0,Math.floor(C[r]/vx[r]));
    if(vy[r])y0=Math.min(y0,Math.floor(C[r]/vy[r]));
   }
   if(x0+y0<=best)continue;
   function accept(x,y){
    if(x<0||y<0||!Number.isSafeInteger(x)||!Number.isSafeInteger(y)||x+y<=best)return;
    for(let r=0;r<W.length;r++)if(vx[r]*x+vy[r]*y>C[r])return;
    let q=[aa,cc,dd];q[i]+=x;q[j]+=y;
    if(q[0]>h-1000||2*H+q[1]+2*q[2]>998000||
    218750+H+q[0]+5*q[1]+2*q[2]>1996000||
    23*H+16*q[0]+73*q[1]+39*q[2]>16*1996000||q.reduce((a,b)=>a+b,0)>599000)throw Error("actual wall");
    best=x+y;bestW=q;
   }
   accept(x0,0);accept(0,y0);
   for(let [r,s,det] of vs){
    let x=Math.floor((C[r]*vy[s]-C[s]*vy[r])/det),y=Math.floor((vx[r]*C[s]-vx[s]*C[r])/det);
    accept(x,y)
   }
  }
 }
 if(bestW){
  winning++;
  minFirst=Math.min(minFirst,h-bestW[0]);wallMax[0]=Math.max(wallMax[0],2*H+bestW[1]+2*bestW[2]);
  wallMax[1]=Math.max(wallMax[1],218750+H+bestW[0]+5*bestW[1]+2*bestW[2]);
  wallMax[2]=Math.max(wallMax[2],23*H+16*bestW[0]+73*bestW[1]+39*bestW[2]);
  maxTotal=Math.max(maxTotal,bestW.reduce((a,b)=>a+b,0));maxE=Math.max(maxE,best-10);
 }
 return best-10;
}
function Cfloor(x){let R=E-2n*BigInt(x);return fl(T*(5n*R**3n*E**2n-3n*R**5n),2n*E**5n)}
function Cceil(x){let R=E-2n*BigInt(x);return ce(T*(5n*R**3n*E**2n-3n*R**5n),2n*E**5n)}
const rates=hlist.map(()=>0n),byRank=[],counts=[];
for(let k=0;k<=4;k++){
 let step=[1,1000,3000,6000,10000][k],gains=hlist.map(()=>0n),n=0,nWin=0;
 const lo=[],up=[];
 function go(j,sum,last){
  if(j===k){
   let su=sum+k*step;n++;
   let old=oldCapUpper(up,step),oldResidual=old-sum;
   const A=assignments(up),oldP=pr(oldResidual),C=Cfloor(su);
   const V=BigInt(step)**BigInt(k)*E,den=T*BigInt(B)*up.reduce((a,b)=>a*BigInt(b),1n);
   for(let i=0;i<hlist.length;i++){
    let [h,H]=hlist[i],Enew=cap(A,h,H,su,oldResidual);
    if(Enew<=oldResidual||Enew<B)continue;
    const p=pr(Enew),diff=k%2?oldP[0]-p[1]:p[2]-oldP[3];
    if(diff<=0n)continue;
    const g=fl(C*diff*V,den);gains[i]+=g;nWin++;
   }
   return;
  }
  for(let x=B;x<=last;x+=step){
   if(sum+x+(k-j-1)*B+k*step>451990)break;
   lo[j]=x;up[j]=x+step;go(j+1,sum+x,x-step);
  }
 }
 go(0,0,451990);
 const rankGain=gains.reduce((a,b)=>a>b?a:b);for(let i=0;i<rates.length;i++)rates[i]+=gains[i];
 byRank.push(gains.map(String));counts.push([k,step,n,nWin,String(rankGain)]);
 print({k,step,n,nWin,rankGain:String(rankGain)});
}
const sMass=hlist.map(()=>[0n,0n]),sN=[0,0];let h2=0n,h3=0n,calc2=0n,calc3=0n;
function bestH(intervals){
 let idx=-1;for(let [l,u]of intervals)for(let i=0;i<hlist.length;i++){
  if(l>=hlist[i][0]&&u<=hlist[i][1]&&(idx<0||rates[i]>rates[idx]))idx=i
 }return idx;
}
const ss=250;
for(let x=B;x+ss<=500000;x+=ss){
 let X=x+ss,score=T-Cceil(x),mass=fl(score*BigInt(ss)*E,BigInt(X)*BigInt(N0-X));
 let idx=bestH([[x,X]]);
 if(idx>=0&&rates[idx]>0n&&mass>0n){sMass[idx][0]+=mass;sN[0]++;h2+=mass;calc2+=fl(mass*rates[idx],T)}
}
for(let x=B;x+ss<=N0/3;x+=ss){
 let X=x+ss;
 for(let y=X;2*(y+ss)+X<=N0;y+=ss){
  let Y=y+ss,z=N0-X-Y,Z=N0-x-y;
  const val=BigInt(N0*N0-2*(X*X+Y*Y+Z*Z));if(val<=0n)continue;
  let mass=fl(T*60n*val*BigInt(ss)**2n,E**4n);
  let idx=bestH([[x,X],[y,Y],[z,Z],[x+y,X+Y],[N0-Y,N0-y],[N0-X,N0-x]]);
  if(idx>=0&&rates[idx]>0n&&mass>0n){sMass[idx][1]+=mass;sN[1]++;h3+=mass;calc3+=fl(mass*rates[idx],T)}
 }
}
const gain=calc2+calc3,baseline=3916975171658806299627839n,oldCouple=325195740723827275741401n;
const output={counts,capCalls,winning,wallMax,minFirst,maxTotal,maxE,
 hlist,rates:rates.map(String),sourceMass:sMass.map(a=>a.map(String)),sN,h2:String(h2),h3:String(h3),
 calc2:String(calc2),calc3:String(calc3),gain:String(gain),newHS:String(baseline+gain),newCouple:String(oldCouple-gain)};
const summary={counts,capCalls,winning,wallMax,minFirst,maxTotal,maxE,sN,h2:String(h2),h3:String(h3),calc2:String(calc2),calc3:String(calc3),gain:String(gain),newHS:String(baseline+gain),newCouple:String(oldCouple-gain)};
if(JSON.stringify(summary)!=="{\"counts\":[[0,1,1,0,\"0\"],[1,1000,403,5105,\"32929142342426291295972\"],[2,3000,3422,58295,\"46115556689134973536769\"],[3,6000,3164,22319,\"3630731029304870536846\"],[4,10000,295,0,\"0\"]],\"capCalls\":1939677,\"winning\":92334,\"wallMax\":[998000,1996000,29854528],\"minFirst\":1000,\"maxTotal\":586780,\"maxE\":585440,\"sN\":[1720,726676],\"h2\":\"1514691373529096761768163\",\"h3\":\"490397869128750000000000\",\"calc2\":\"58253341126686319504484\",\"calc3\":\"28489507392869339750235\",\"gain\":\"86742848519555659254719\",\"newHS\":\"4003718020178361958882558\",\"newCouple\":\"238452892204271616486682\"}")throw Error("whole genuine source-adaptive H,S_b exact replay");
print(output);
