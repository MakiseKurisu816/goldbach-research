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
// Lower floor of the literal numeric switched-allowance constant used in 715c24a1.
const normSw=fl(3391366285n*561462n*E*T,10n**15n*48000n);
const AbsDown=fl(2n*T*E**2n,48000n**2n);
function weakDown(x){return x<=0?10n**100n:fl(2n*T*E,BigInt(x));}
function weakUp(x){if(x<=0)throw Error("negative residual");return ce(2n*T*E,BigInt(x));}
function pg(l,h,cap,old,term,sw) {
 const key=[l,h,cap,old,+term,+sw].join(":"); 
 if(priceMemo.has(key))return priceMemo.get(key);
 let fu,fl;
 if(term){
   const c=sw?min(AbsDown,normSw):AbsDown;
   function gp(y){return min(c,weakDown(old-y))-weakUp(cap-y);}
   fu=max(0n,min(gp(l),gp(h))); 
   // Old lower activation is not uniformly empty at the terminal seam.
   fl=max(0n,min(flower(cap-l)-fupper(old-l),flower(cap-h)-fupper(old-h)));
 }else{
   fu=max(0n,Flower(old-l)-Fupper(cap-l));
   fl=max(0n,min(flower(cap-l)-fupper(old-l),flower(cap-h)-fupper(old-h)));
 }
 const a=[fl,fu];priceMemo.set(key,a);return a;
}
function newCap(second){
 if(second<52000)return gcap;
 return Math.max(gcap,Math.min(Math.floor((1000000+second)/2)-1900,
                 1269000-7*(second+step),549200));
}
const A=()=>Array.from({length:7},()=>[0n,0n,0]);
const stat=A(),tail=A();
function count(angles,slo,cap){
 let k=angles.length, shi=slo+k*step,p=angles[0],term=slo>=452000, sw=p+step>299000;
 if(!term&&(shi>451500||(k!==1&&p>=260500))||shi>499500||k===2&&(shi>385500&&slo<412500))return;
 let old=Math.floor((57*1000000-96*p+63)/64);if(old<=2*p||old<th)old=th;
 if(k===1&&p>=260500)old=524000;
 if(!term&&cap<=old)return;
 let v=T,a=0; 
 while(a<k){let h=a+1;while(h<k&&angles[h]===angles[a])h++;
  v=fl(v*wm(angles[a],h-a),T);a=h;
 }
 const [dL,dU]=pg(slo,shi,cap,old,term,sw);
 let mw=fl(cs(shi)*v,T),out=term?tail:stat;
 out[k][0]+=fl(mw*(k%2?dU:dL),T);out[k][1]+=fl(mw*(k%2?dL:dU),T);
 if(dL+dU>0n)out[k][2]++;
}
function rec(as,s,D){
 count(as,s,D);
 if(as.length>=6)return;
 let h=as[as.length-1];
 for(let x=b;x<=h;x+=step){
  if(s+x+(as.length+1)*step>499500||s+as.length*step+2*(x+step)>D-60)break;
  as.push(x);rec(as,s+x,D);as.pop();
 }
}
for(let p=228000;p<maxt;p+=step){
 count([p],p,533000);
 for(let q=b;q+step<=max2;q+=step){
  const D=newCap(q);
  if(p+step+2*(q+step)>D-60)continue;
  rec([p,q],p+q,D);
 }
}
const loG=[stat,tail].flat().reduce((x,v)=>x+v[0],0n),upG=[stat,tail].flat().reduce((x,v)=>x+v[1],0n);
const low=18944920124320297554057857n+loG, upper=20753587035128940715982343n-upG;
const rawLo=39018629097581629250366440n-2n*upper, rawHi=40324426002186398372824672n-2n*low;
const vals={stat:stat.map(a=>a.map(String)),tail:tail.map(a=>a.map(String)),gains:[loG,upG].map(String),ps:[low,upper].map(String),raw:[rawLo,rawHi].map(String)};
const expected='{"stat":[["0","0","0"],["7942403258752887486055","7888037392626053010432","186"],["15915529865438048108811","15761847590477607496875","5315"],["13914950565451127929076","14267140304413216774750","332498"],["198650650471613983492","445419168203490028033","2460255"],["4394679288607298","0","11780"],["0","0","0"]],"tail":[["0","0","0"],["0","0","0"],["0","0","0"],["2280848046168712237926","0","173270"],["0","765866671601044238383","8769912"],["1378434221001086474","0","5890888"],["0","0","0"]],"gains":["40253765215182679439132","39128311127321411548473"],"ps":["18985173889535480233496989","20714458724001619304433870"],"raw":["-2410288350421609358501300","2354078223115437905830694"]}';
if(JSON.stringify(vals)!==expected)throw Error("supplemental original p5 moving-target receipt");
console.log(JSON.stringify(vals));