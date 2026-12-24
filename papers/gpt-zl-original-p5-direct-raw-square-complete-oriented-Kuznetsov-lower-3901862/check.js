"use strict";
const text=x=>console.log(JSON.stringify(x));
const DHR=(()=>{
const T=10n**29n,P=10n**20n,J=20000n,jn=Number(J),ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
const A0=[535772744559446184226n,535772744559446184228n],
B0=[426645028414864191640n,426645028414864191642n];
const cL=56145948356688516982n,cU=56145948356688516983n,ceg=10n**20n;
const sl=[],su=[],al=[],au=[],F=[],G=[],aF=[],aG=[],Z=[];
const padS=ce(T,3n*J**3n),padA=ce(T,8n*J**2n),padF=ce(2000n*T,12n*J**3n);
function initbr(a,l,u){
 const i=Number(a[0]*J/P);
 if(a[1]*J/P!==BigInt(i))throw Error("gate");
 const lin=(t,x,q,d)=>q((P-x)*t[i]+x*t[i+1],d);
 const v=lin(l,a[1]*J-BigInt(i)*P,(a,b)=>a/b,P)-padA,
       w=lin(u,a[0]*J-BigInt(i)*P,ce,P)+padA;
 return [T*T/w,ce(T*T,v)];
}
for(let i=0;i<=6*jn;i++){
 const z=BigInt(i);
 if(i<=2*jn){al[i]=T*cL*cL/(8n*ceg*ceg);au[i]=ce(T*cU*cU,8n*ceg*ceg);}
 else{
 al[i]=al[i-1]-ce(J**2n*su[i-2*jn-1],(z-1n)**3n)-ce(J**2n*su[i-2*jn],z**3n)-padS;
 au[i]=au[i-1]-J**2n*sl[i-2*jn-1]/(z-1n)**3n-J**2n*sl[i-2*jn]/z**3n+padS;
 }
 sl[i]=al[i]*z*z/(J*J);su[i]=ce(au[i]*z*z,J*J);
}
const agate=initbr(A0,al,au);
const cross=(z,gate)=> (z-1n)*P<(gate[1]+P)*J&&z*P>(gate[0]+P)*J;
function step(z,old,prev,cur,inc,gate){
 if(cross(z,gate)){
  const l=inc?prev[0]:cur[0],u=inc?cur[1]:prev[1];
  return [old[0]+2n*(z-1n)*l/(J*J),old[1]+ce(2n*z*u,J*J)];
 }
 return [old[0]+((z-1n)*prev[0]+z*cur[0])/(J*J)-padF,
         old[1]+ce((z-1n)*prev[1]+z*cur[1],J*J)+padF];
}
for(let i=0;i<=15*jn;i++){
 const z=BigInt(i);
 if(z*P<=A0[0]*J)aF[i]=[T*T/au[i],ce(T*T,al[i])];
 else if((z-1n)*P<=A0[1]*J){
  aF[i]=[agate[0]+2n*(z-1n)*(z*P-A0[1]*J)*G[i-jn-1][0]/(J*J*P),
         agate[1]+ce(2n*z*(z*P-A0[0]*J)*G[i-jn][1],J*J*P)];
 }else aF[i]=step(z,aF[i-1],G[i-jn-1],G[i-jn],true,B0);
 F[i]=i?[aF[i][0]*J*J/(z*z),ce(aF[i][1]*J*J,z*z)]:[0n,0n];
 if(z*P<=B0[0]*J)aG[i]=[0n,0n];
 else if((z-1n)*P<=B0[1]*J){
  aG[i]=[2n*(z-1n)*(z*P-B0[1]*J)*F[i-jn][0]/(J*J*P),
         ce(2n*z*(z*P-B0[0]*J)*F[i-jn-1][1],J*J*P)];
 }else aG[i]=step(z,aG[i-1],F[i-jn-1],F[i-jn],false,A0);
 G[i]=i?[aG[i][0]*J*J/(z*z),ce(aG[i][1]*J*J,z*z)]:[0n,0n];
 if(i>=5*jn)Z[i]=max(F[i][1]-T,T-G[i][0]);
}

return {T,J,Z,F,G};})();

{

const T=10n**25n,E=1000000n,J=20000n,jn=Number(J),Th=499650n,K=999000n,a=157330n,end=200000n;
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
const rho=48000n,cL=56145948356688516982n*T/10n**20n,cU=ce(56145948356688516983n*T,10n**20n);
const Cn=x=>5n*(E-2n*x)**3n*E**2n-3n*(E-2n*x)**5n;
const r2L=fl(cL*cL*E*E,rho*rho*T);
const H2f=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
let H2=0n,H3=0n;
for(let x=48000n;x<500000n;x+=100n){
 const X=min(x+100n,500000n);
 H2+=ce(T*H2f(X)*(X-x),E**4n*x*(E-x));
}
for(let x=48000n;3n*x<E;x+=100n){
 const X=min(x+100n,ce(E,3n)), end=ce(E-x,2n);
 for(let y=x;y<end;y+=100n){
  const Y=min(y+100n,end), z=E-X-Y;
  const pol=max(0n,E*E-2n*(x*x+y*y+z*z));
  H3+=ce(T*60n*pol*(X-x)*(Y-y),E**4n);
 }
}
const I8=136947647825281363506758n;
const I10=13573775866799668861440n;
const Ivery=43333758480039475200n+23240112403537920n+934665093120n+49152000n+196608000n;
const Ip=T+H2+H3+I8+I10+Ivery;
const dMeanLo=19848617368114517527246937n-5n*T/100000n;
const In=max(0n,Ip-dMeanLo);
if(Ip>315n*T/100n || In>117n*T/100n || Ivery>434n*T/100000000n)throw Error("genuine full source score angular caps");
text({genuine:[H2,H3,Ip,In,Ivery].map(String)});
// Exact positive/negative frozen u/d angular lower, including the true unit atom.
const book=[[0n,T,0n]];
for(let y=48000n;y<500000n;y+=200n){
 const Y=min(y+200n,500000n), C=fl(T*Cn(Y),2n*E**5n);
 const r=rr(y,Y,rho),o=oo(y,Y,rho);
 book.push([y,fl(C*max(0n,o[0]-r[1])*(Y-y),2n*T*rho),fl(C*max(0n,o[0]+r[0])*(Y-y),2n*T*rho)]);
}
const dx=500,old=new Map(),old0=new Map();
for(let x=200000;x<=452000;x+=dx){
 let up=0n,dn=0n;
 for(const [y,a,b] of book){
  const i=Number(ce((999500n-BigInt(x)-y)*DHR.J,rho));
  if(i>15*Number(DHR.J))continue;
  if(i<=0)throw Error("uncovered old exact DHR index");
  const u=max(0n,DHR.F[i][0]-DHR.T),l=max(0n,DHR.T-DHR.G[i][1]);
  up+=fl(a*u+b*l,DHR.T);dn+=fl(a*l+b*u,DHR.T);
 }
 old.set(x,[fl(up*r2L,T),fl(dn*r2L,T)]);
}
const gCorr=75n*T/100000n;
const wide=new Map();
const addWide=(a,A,p,ch,L,S,vol,Y,us)=>{
 if(vol<=0n)return;
 const c=fl(T*Cn(BigInt(Y)),2n*E**5n);
 const m=fl(c*vol,us.reduce((a,b)=>a*BigInt(b),1n));
 if(m<=0n)return;
 const key=[a,A,p,ch?1:0,L,S].join(':');
 wide.set(key,(wide.get(key)||0n)+m);
};
const sumK=[];const tape=new Map(),bucketGain=new Map();
let gain=0n;
for(let k=1;k<=10;k++){
 const K=BigInt(k),step=k===1?250:k<=3?1000:k===4?2000:3000,sp=BigInt(step)**K;
 const xs=Array(k),us=Array(k);let count=0,selected=0,sg=0n,actual=0;
 function visit(j,ss,end){
  if(j===k){
   const Y=ss+k*step;
   let chosen=false; actual++;
   if(k<=7&&xs[0]<=299000&&ss>=200000&&Y<=451600){
   let A=0,full=0;
   for(const z of us){full=Math.max(full,A+2*z);A+=z;}
   let cap=499990;
   if(full<598000)for(let mask=1;mask<(1<<k);mask++){
    let L=0,U=0,om=0,rest=0;
    for(let a=0;a<k;a++)if(mask>>a&1){L+=xs[a];U+=us[a];}
    else{om=Math.max(om,rest+2*us[a]);rest+=us[a];}
    const d=Math.min(vn[L],vn[U])-51;
    if(d>cap&&d>Math.max(full,U+om))cap=d;
   }
   count++;
   if(cap-Y>Number(rho)){
   const p=pr(cap-Y), b=old.get(Math.floor(ss/dx)*dx)[1-k%2];
   const up=k%2?Ip:In,low=k%2?In:Ip;
   const q=ce(E*(max(0n,p[1]-cL)*up+max(0n,cU-p[2])*low),rho*T)+gCorr;
   const g=b-q;
   if(g>0n){ chosen=true;
   const C=fl(T*Cn(BigInt(Y)),2n*E**5n);
   const recip=us.reduce((a,b)=>a*BigInt(b),1n);
   const paid=fl(sp*C*g,recip*T);sg+=paid;selected++;
   const dtop=Math.ceil(Y/500)*500, Chu=ce(T*Cn(BigInt(ss)),2n*E**5n), mi=ce(sp*Chu,xs.reduce((a,b)=>a*BigInt(b),1n));
   tape.set(dtop,(tape.get(dtop)||0n)+mi);bucketGain.set(dtop,(bucketGain.get(dtop)||0n)+paid);
   }
   }
   }
   const aL=Math.floor(ss/500)*500,aU=Math.ceil(Y/500)*500,p=k%2;
   const caps=[618900,619900,643900],ll=[95360,94010,90610],uu=[96090,105990,112490],sizes=[1094900,1093400,1090100];
   const dA=Math.min(90150,aL-250,Math.floor(3*(1000000-Y-us[0]-800)/13));
   const dR=Math.min(60000,aL-260,1000000-2*aU-700);
   const D=Math.max(dA,dR);
   const oldBase=D>=1000?1000000+(D>=90150?90150:Math.floor(D/1000)*1000):999500;
   let kz=0,ks=0;
   for(let h=0;h<k;h++){
     const lo=xs[h],hi=us[h];
     const q=Math.min(lo-250,Math.floor((50000000-206*hi-16384)/50),
                Math.floor((50000000-142*hi-6400-16384)/178),155250);
     if(q>=1000)kz=Math.max(kz,q>=155250?155250:Math.floor(q/1000)*1000);
     const qs=Math.min(lo-250,Math.floor((50000000-206*hi-16384)/50),195250);
     if(qs>=1000)ks=Math.max(ks,qs>=195250?195250:Math.floor(qs/1000)*1000);
   }
   const base=Math.max(oldBase,kz?1000000+kz:999500), small=ks?1000000+ks:999500;
   let done=0n;
   for(let r=0;r<3;r++){
     if(Y+us[0]>caps[r])continue;
     let rem=1n;
     for(let i=0;i<k;i++)rem*=BigInt(step-Math.max(0,Math.min(us[i],uu[r])-Math.max(xs[i],ll[r])));
     const have=sp-rem;
     if(have<done)throw Error('nested real marks');
     addWide(aL,aU,p,chosen,Math.max(base,sizes[r]),small,have-done,Y,us);
     done=have;
   }
   addWide(aL,aU,p,chosen,base,small,sp-done,Y,us);
   return;
  }
  const left=k-j-1;
  for(let t=48000;t<=end;t+=step){
   if(t+ss+48000*left+k*step>500000)break;
   xs[j]=t;us[j]=t+step;visit(j+1,ss+t,t-step);
  }
 }
 visit(0,0,500000);
 sumK.push([k,step,count,selected,String(sg),actual]);gain+=sg;
}
const bins=[...tape.keys()].sort((a,b)=>a-b);
const tT=ce(cU*cU*E*E,rho*rho*T), mat=[];
for(let i=0;i<bins.length;i++){
 const x=bins[i],a=tape.get(x),row=[];
 for(let j=0;j<bins.length;j++){
  const y=bins[j],b=tape.get(y);
  const k=Number(min(15n*DHR.J,fl((999500n-BigInt(x+y))*DHR.J,rho)));
  if(k<=0)throw Error("full T-T overlap reserve");
  const w=max(0n,DHR.F[k][1]-DHR.G[k][0]);
  row.push(ce(ce(a*b*w,T*DHR.T)*tT,T));
 }
 mat.push(row);
}
const over=(A,B)=>A.reduce((s,i)=>s+B.reduce((t,j)=>t+mat[i][j],0n),0n);
const collect=A=>A.reduce((s,i)=>s+bucketGain.get(bins[i]),0n);
const bi=A=>bins.map((x,i)=>[i,bucketGain.get(x)-A.reduce((s,j)=>s+mat[i][j],0n)]).filter(x=>x[1]>0n).map(x=>x[0]);
const full=bins.map((_,i)=>i), trace=[];
const same=over(full,full);
let Aset=full,Bset=bi(Aset),best=collect(Aset)+collect(Bset)-over(Aset,Bset);
for(let i=0;i<100;i++){
 const A=bi(Bset),B=bi(A),g=collect(A)+collect(B)-over(A,B);
 if(g<=best)break;
 trace.push([i,A.length,B.length,String(g)]);Aset=A;Bset=B;best=g;
}
const taken=max(gain,best),previous=37814645301693583283293983n,next=previous+taken;
const PHi=21040749799663454127159649n;
const AA=collect(Aset),BB=collect(Bset),AB=over(Aset,Bset);


const want=[306,227,227,"397463328897624360416022","313829910089904124263776","313829910089904124263776","161045222352821913074653","466614597826986335452899","38281259899520569618746882","-3800239699806338635572416"].map(String);
if([bins.length,Aset.length,Bset.length,gain,AA,BB,AB,taken,next,next-2n*PHi].map(String).join(",")!==want.join(","))throw Error("new whole half-root self lower with exact true overlap");
text({sumK,gain:String(gain),bins:tape.size,allOverlap:String(same),trace,
 countA:Aset.length,countB:Bset.length,
 A:String(AA),B:String(BB),AB:String(AB),taken:String(taken),next:String(next),R:String(next-2n*PHi)});

const ids=new Map(bins.map((x,i)=>[x,i]));
const wl=[...wide.entries()].map(([key,w])=>{const [a,A,p,i,L,S]=key.split(":").map(Number);return [a,A,p,i?ids.get(A):-1,L,S,w];});
const marksHolder=new Map();
const Dlevels=new Set();
for(const [a,A,p,i,L,S,w]of wl){
 const key=[a,A,p,i].join(':');
 const o=marksHolder.get(key)||{a,A,p,i,m:[],hi:0};
 const t=Math.max(L,S,1000000+Math.floor((a-250)/1000)*1000);
 for(const v of [L,S,t])if(v>999500)Dlevels.add(v);
 o.m.push([L,S,t,w]);o.hi=Math.max(o.hi,t);marksHolder.set(key,o);
}
const Dlev=[...Dlevels].sort((a,b)=>a-b), did=new Map(Dlev.map((x,i)=>[x,i]));
const groups=[...marksHolder.values()];
for(const g of groups){
 const mats=Array.from({length:4},()=>Dlev.map(()=>0n));
 for(const [L,S,t,w] of g.m)for(const [j,z] of [L,S,t,Math.max(L,S)].entries())if(z>999500)mats[j][did.get(z)]+=w;
 for(let j=Dlev.length-2;j>=0;j--)for(const b of mats)b[j]+=b[j+1];
 g.mats=mats;g.ihi=g.hi>999500?did.get(g.hi):-1;
}
const marked=bins.map(()=>0n), trans=mat.map(r=>r.map(()=>0n));
const sA=new Set(Aset),sB=new Set(Bset);
let allLower=0n,oldGain=0n,oldS=0n,pairs=0,pairsPlus=0,levelTests=0;
function push(a,b,low,up){
 allLower+=low;
 if(a>=0)marked[a]+=low;
 if(a>=0&&b>=0)trans[a][b]+=low+up;
 if(sA.has(a)&&sB.has(b)){oldGain+=up;oldS+=up;}
 else if(!sA.has(a)&&!sB.has(b))oldGain+=low;
 pairs++;if(low>0n||up>0n)pairsPlus++;
}
for(let ia=0;ia<groups.length;ia++){
 const a=groups[ia];
 for(let ib=ia;ib<groups.length;ib++){
  const b=groups[ib],hi=Math.min(a.ihi,b.ihi),h=a.A+b.A;
  if(h>989000||hi<0)continue;
  const lo=a.a+b.a,so=Math.ceil((999500-lo)*20000/48000);
  if(so>15*jn)continue;if(so<=0)throw Error("ordinary collar");
  const [LA,SA,TA,UA]=a.mats,[LB,SB,TB,UB]=b.mats;
  let f0=0n,F0=0n,wl=0n,wu=0n;
  for(let j=0;j<=hi;j++){
   const d=Dlev[j];
   const sn=Math.min(15*jn,Math.floor((d-h)*20000/48000));
   if(sn<=0)throw Error("active cap collar");
   const F=max(0n,DHR.F[so][0]-DHR.F[sn][1]),f=max(0n,DHR.G[sn][0]-DHR.G[so][1]);
   if(f<=f0&&F<=F0)continue;
   const an=TA[j],bn=TB[j];if(an===0n||bn===0n)continue;
   const vol=an*bn-(an-LA[j])*(bn-SB[j])-(an-SA[j])*(bn-LB[j])+(an-UA[j])*(bn-UB[j]);
   if(vol<0n)throw Error("genuine orientation mass");
   if(vol===0n)continue;
   if(f>f0){ wl+=vol*(f-f0);f0=f; }
   if(F>F0){ wu+=vol*(F-F0);F0=F; }
   levelTests++;
  }
  const [fl0,fu0]=[fl(fl(wl,T*DHR.T)*r2L,T),fl(fl(wu,T*DHR.T)*r2L,T)];
  if(!fl0&&!fu0)continue;
  if(a.p===b.p){push(a.i,b.i,fl0,fu0);if(ia!==ib)push(b.i,a.i,fl0,fu0);}
  else {push(a.i,b.i,fu0,fl0);if(ia!==ib)push(b.i,a.i,fu0,fl0);}
 }
}
const atom=bins.map((x,i)=>bucketGain.get(x)-marked[i]);
const cost=mat.map((r,i)=>r.map((m,j)=>m-trans[i][j]));
const gsum=A=>A.reduce((s,i)=>s+atom[i],0n);
const fee=(A,B)=>A.reduce((s,i)=>s+B.reduce((t,j)=>t+cost[i][j],0n),0n);
const bestOther=A=>full.filter(i=>atom[i]>A.reduce((s,j)=>s+cost[i][j],0n));
const dir=(A,B)=>allLower+gsum(A)+gsum(B)-fee(A,B);
const fixed=dir(Aset,Bset);
if(fixed!==taken+oldGain)throw Error("same old support paired reverse inclusion");
let KA=Aset,KB=Bset, KG=fixed;
const logs=[];
for(const initial of [Aset,Bset,full,[],full.filter(i=>atom[i]>0n)]){
 let A=initial,B=bestOther(A),g=dir(A,B);
 for(let k=0;k<100;k++){
  const u=bestOther(B),v=bestOther(u),t=dir(u,v);
  if(t<=g)break;A=u;B=v;g=t;
 }
 if(g>KG){KA=A;KB=B;KG=g;}
 logs.push([initial.length,A.length,B.length,String(g)]);
}
const highP=21027932822949955869186212n, PLo=18691512995337927366992526n, SoldUp=40472305601242274880268675n;
const complete=previous+KG,raw=complete-2n*highP,threshold=SoldUp-2n*PLo;
const current={rows:wl.length,groups:groups.length,levels:Dlev.length,pairs,pairsPlus,levelTests,allLower:String(allLower),oldGain:String(oldGain),oldSel:String(oldS),
 fixed:String(fixed),newSelected:[KA.length,KB.length],logs,
 totalGainFromBase:String(KG),gainFromOld:String(KG-taken),complete:String(complete),
 rawR:String(raw),threshold:String(threshold),currentGap:String(threshold-raw)};
const exact={"rows":212235,"groups":2220,"levels":504,"pairs":4220782,"pairsPlus":4220782,"levelTests":279978898,"allLower":"1195519115053428474766036","oldGain":"646684557916941653686687","oldSel":"54869559157873702746612","fixed":"1113299155743927989139586","newSelected":[104,104],"logs":[[227,104,104,"1203983795888045967072457"],[227,104,104,"1203983795888045967072457"],[306,104,104,"1203983795888045967072457"],[0,104,104,"1203983795888045967072457"],[109,104,104,"1203983795888045967072457"]],"totalGainFromBase":"1203983795888045967072457","gainFromOld":"737369198061059631619558","complete":"39018629097581629250366440","rawR":"-3037236548318282488005984","threshold":"3089279610566420146283623","currentGap":"6126516158884702634289607"};
if(JSON.stringify(current)!==JSON.stringify(exact))throw Error("exact complete oriented two-root lower");
text(current);
}
