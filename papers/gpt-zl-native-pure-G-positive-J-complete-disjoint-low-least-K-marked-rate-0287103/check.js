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

const chib=249980,eta=5,uq=249990,un=125010;
function v(s){return Math.min(Math.floor((N+s)/2),Math.floor((32*N-34*s)/39),Math.floor((57*N-96*s)/64))}
const N=1000000;
function cap(lo,up){
 const k=lo.length;let D=499640,full=0,a=0;
 for(let x of up){full=Math.max(full,a+2*x);a+=x}
 for(let mask=1;mask<(1<<k);mask++){
  let l=0,h=0,comp=0,c=0;
  for(let i=0;i<k;i++){if(mask>>i&1){l+=lo[i];h+=up[i]}else{comp=Math.max(comp,c+2*up[i]);c+=up[i]}}
  let d=Math.min(v(l),v(h))-51;if(d>Math.max(D,full,h+comp))D=d;
 }return D
}
let res=[],total=0n;
for(let k=0;k<3;k++){
 let I=0n,P=0n,net=0n,n=0,used=0,maxD=0,minE=Infinity,Vs=0n;
 const xstep=k===2?1000:500,ystep=k===2?2000:500;
 function cell(lo,up,u,score_num,volume){
  n++; if(score_num<=0)return;
  const Tlo=lo.reduce((a,b)=>a+b,0),Thi=up.reduce((a,b)=>a+b,0),D=cap(lo,up),R=D-Thi-10;
  if(R<=0)return;
  const o=oo(BigInt(N-Thi),BigInt(N-Tlo),BigInt(u));
  const IW=fl(o[0]*E,BigInt(u)),PU=ce(2n*E*T,BigInt(Math.min(R,3*u)));
  const diff=fl(IW*100000n,24999n)-PU;
  if(diff<=0n)return;
  const C=fl(T*BigInt(score_num)**2n,BigInt(chib)**2n),den=up.reduce((a,b)=>a*BigInt(b),1n)*T;
  const gain=fl(C*diff*volume,den);
  if(gain<=0n)return;
  net+=gain;I+=fl(C*IW*volume,den);P+=ce(C*PU*volume,den);Vs+=fl(C*T*volume,den);
  used++;maxD=Math.max(maxD,D);minE=Math.min(minE,R);
 }
 for(let x=5000;x+xstep<=80000;x+=xstep){
  let X=x+xstep;
  if(k===0){cell([x],[X],uq,x,BigInt(xstep));continue}
  if(k===1){
   for(let y=Math.ceil((chib+eta-x)/ystep)*ystep;y+ystep<=chib-eta;y+=ystep){
    let Y=y+ystep;
    cell([y,x],[Y,X],uq,x+y-chib,BigInt(xstep*ystep))
   }
  }else{
   for(let y=un;y+ystep<chib-eta;y+=ystep){
    let Y=y+ystep,wy=Math.max(0,Math.min(x,chib-eta-Y));
    for(let z=Y;z+ystep<chib-eta;z+=ystep){
     let Z=z+ystep,wz=Math.max(0,Math.min(x,chib-eta-Z));
     if(wy+wz<=X)continue;
     cell([z,y,x],[Z,Y,X],un,wy+wz-X,BigInt(xstep*ystep*ystep))
    }
   }
  }
 }
 res.push([k,n,used,maxD,minE,String(I),String(P),String(net),String(Vs)]);total+=net;
}
const result={res,total:String(total),scaledLayer:String(99n*5085775890003953048841759n/100n+total)};
if(JSON.stringify(res)!=="[[0,150,150,539699,459689,\"112509313548430408697937\",\"212132870895643534692473\",\"237922385508334259211337\",\"50118924879103423272993\"],[1,12525,11573,597324,220564,\"6265881342375404062715\",\"21821756236837676608504\",\"3242771713781964451277\",\"2764558555961526879815\"],[2,128111,81115,596454,112029,\"25977353171314841965202\",\"57975667769109189206120\",\"45937901458919299955662\",\"5783902003950706840095\"]]"||result.total!=="287103058681035523618276"||result.scaledLayer!=="5322021189784949041971617")throw Error("genuine composite-only low-K replay");
print(result)
