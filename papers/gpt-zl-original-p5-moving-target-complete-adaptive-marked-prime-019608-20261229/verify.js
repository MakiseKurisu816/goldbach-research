"use strict";
const T=10n**25n,E=1000000n,J=20000n,jn=Number(J);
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

const profile=new Map();
function pr(t){
 if(profile.has(t))return profile.get(t);
 const x=BigInt(t);
 if(x<48000n)throw Error("marked residual s");
 const r=rr(x,x,48000n),o=oo(x,x,48000n);
 const row=[o[0]+r[0],o[1]+r[1],max(0n,o[0]-r[1]),max(0n,o[1]-r[0])];
 profile.set(t,row);return row;
}

const Fupper=t=>ce(pr(t)[1]*E,48000n);
const Flower=t=>fl(pr(t)[0]*E,48000n);
const fupper=t=>t<=2*b?0n:ce(pr(t)[3]*E,48000n);
const flower=t=>t<=2*b?0n:fl(pr(t)[2]*E,48000n);
const b=48000, step=500, th=499990, gcap=524000, maxt=331500, max2=104000, ymax=451500;
const scaledWeights=new Map(), cMemo=new Map(), priceMemo=new Map();
function wm(l,k) {
  let key=5*l+k;if(scaledWeights.has(key))return scaledWeights.get(key);
  let f=1n; for(let i=2n;i<=BigInt(k);i++) f*=i;
  let a=BigInt(2*step),d=BigInt(2*l+step);
  let v=fl(T*a**BigInt(k),d**BigInt(k)*f);
  scaledWeights.set(key,v);return v;
}
function cs(l) {
  if(cMemo.has(l))return cMemo.get(l);
  let h=E-2n*BigInt(l);
  let v=fl(T*(5n*h**3n*E**2n-3n*h**5n),2n*E**5n);
  cMemo.set(l,v);return v;
}
function pg(l,h,cap) {
 const key=(l*5+(h-l)/step)*1000000+cap;
 if(priceMemo.has(key))return priceMemo.get(key);
 const fu=max(0n,Flower(th-l)-Fupper(cap-l));
 const fl=max(0n,min(flower(cap-l)-fupper(th-l),flower(cap-h)-fupper(th-h)));
 const a=[fl,fu];priceMemo.set(key,a);return a;
}
function newCap(second){
 if(second<52000)return gcap;
 return Math.max(gcap,Math.min(Math.floor((1000000+second)/2)-1900,
                 1269000-7*(second+step),549200));
}
const stat=Array.from({length:5},()=>[0n,0n,0,0]);
function count(angles,slo,cap){
 let k=angles.length, shi=slo+k*step;
 if(shi>ymax||k===2&&(shi>385500&&slo<412500))return;
 let v=T,a=0; 
 while(a<k){let h=a+1;while(h<k&&angles[h]===angles[a])h++;
  v=fl(v*wm(angles[a],h-a),T);a=h;
 }
 const [dL,dU]=pg(slo,shi,cap);
 let mw=fl(cs(shi)*v,T);
 stat[k][0]+=fl(mw*(k%2?dU:dL),T);stat[k][1]+=fl(mw*(k%2?dL:dU),T);
 stat[k][2]++;if(cap>gcap)stat[k][3]++;
}
for(let p=260500;p<maxt;p+=step){
 count([p],p,gcap);
 for(let q=b;q+step<=max2;q+=step){
  const D=newCap(q);
  if(p+step+2*(q+step)>D-60)continue;
  count([p,q],p+q,D);
  for(let r=b;r<=q;r+=step){
   let s=p+q+r;
   if(s+3*step>ymax||p+q+2*step+2*(r+step)>D-60)break;
   count([p,q,r],s,D);
   for(let v=b;v<=r;v+=step){
    if(s+v+4*step>ymax||s+3*step+2*(v+step)>D-60)break;
    count([p,q,r,v],s+v,D);
   }
  }
 }
}
const loG=stat.reduce((x,v)=>x+v[0],0n),upG=stat.reduce((x,v)=>x+v[1],0n);
const low=18748836965579424407191279n+loG, upper=20949199481833230648287842n-upG;
const rawLo=39018629097581629250366440n-2n*upper, rawHi=40324426002186398372824672n-2n*low;
const vals={stat:stat.map(a=>a.map(String)),gains:[loG,upG].map(String),ps:[low,upper].map(String),raw:[rawLo,rawHi].map(String)};
const expected='{"stat":[["0","0","0","0"],["41573355100814038868202","42393465763144300568103","142","0"],["121535086790694476177631","127830468292777403298941","11889","10753"],["32961091331684359570262","25109308290363927453811","482039","476927"],["13625517680272250483","279204358004300984644","541696","532036"]],"gains":["196083158740873146866578","195612446704289932305499"],"ps":["18944920124320297554057857","20753587035128940715982343"],"raw":["-2488544972676252181598246","2434585753545803264708958"]}';
if(JSON.stringify(vals)!==expected) throw Error("actual adaptive p5 prime receipts");
console.log(JSON.stringify(vals));