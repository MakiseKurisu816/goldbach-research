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

const stat=Array.from({length:7},()=>[0n,0n,0]), det=[0,0];
function capNew(as,slo) {
 const n=as.length,t=slo+n*step, X=as.map(x=>x+step);
 let best=0;
 for(const [TC,BT,border,rhi] of [[529900,530050,435500,96010],[533000,533150,429900,104260]]){
  if(t>border)continue;
  let ps=X[0], pass=true;
  for(let j=1;j<n;j++){if(ps+2*X[j]+60>=TC){pass=false;break;}ps+=X[j];}
  if(!pass)continue;
  const Y=t+50;
  for(let q of X){
   const h=q+rhi+50;
   if(t-q>331500||2*Y+h>=999950||218750+2*Y+5*h>=1999950||39*Y+73*h>=16*1999950)continue;
   if(TC>best) best=TC;
   break;
  }
 }
 return best;
}
function count(as,slo){
 let k=as.length, shi=slo+k*step,p=as[0],q=as[1];
 if(shi>435500||k===2&&(shi>385500&&slo<412500))return;
 let old=Math.floor((57*1000000-96*p+63)/64);if(old<=2*p||old<th)old=th;
 if(q<104000){
    let a=524000;
    if(q+step>52000)a=Math.max(a,Math.min(Math.floor((1000000+q+step+1)/2)-1900,1269000-7*q,549200));
    old=Math.max(old,a);
 }
 let cap=capNew(as,slo);
 if(cap<=old)return;
 let v=T,a=0; 
 while(a<k){let h=a+1;while(h<k&&as[h]===as[a])h++;
  v=fl(v*wm(as[a],h-a),T);a=h;
 }
 const [dL,dU]=pg(slo,shi,cap,old,false,false);
 let mw=fl(cs(shi)*v,T);
 stat[k][0]+=fl(mw*(k%2?dU:dL),T);stat[k][1]+=fl(mw*(k%2?dL:dU),T);
 if(dL+dU>0n){stat[k][2]++;det[cap===529900?0:1]++;}
}
function rec(as,s){
 if(as.length>1)count(as,s);
 if(as.length>=5)return;
 let h=as[as.length-1];
 for(let x=b;x<=h;x+=step){
  if(s+x+(as.length+1)*step>435500||s+as.length*step+2*(x+step)>533000-60)break;
  as.push(x);rec(as,s+x);as.pop();
 }
}
for(let p=228000;p<maxt;p+=step)rec([p],p);
const loG=stat.reduce((x,v)=>x+v[0],0n),upG=stat.reduce((x,v)=>x+v[1],0n);
const low=18985173889535480233496989n+loG, upper=20714458724001619304433870n-upG;
const rawLo=39363959696912784320567080n-2n*upper, rawHi=39483131275597738928914190n-2n*low;
const vals={stat:stat.map(a=>a.map(String)),det,gains:[loG,upG].map(String),ps:[low,upper].map(String),raw:[rawLo,rawHi].map(String)};
console.log(JSON.stringify(vals));

const exact={"stat":[["0","0","0"],["0","0","0"],["12575913178313513828028","13121699546756768247746","8691"],["749247138186404027675","700403969339898618252","70950"],["0","0","0"],["0","0","0"],["0","0","0"]],"det":[795,78846],"gains":["13325160316499917855703","13822103516096666865998"],"ps":["18998499049851980151352692","20700636620485522637567872"],"raw":["-2037313544058260954568664","1486133175893778626208806"]};if(JSON.stringify(vals)!==JSON.stringify(exact))throw Error("directed natural-prefix original cubic arithmetic");
