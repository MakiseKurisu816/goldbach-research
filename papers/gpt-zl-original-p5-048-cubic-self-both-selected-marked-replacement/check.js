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
const sumK=[];const tape=new Map(),bucketGain=new Map();
let gain=0n;
for(let k=1;k<=7;k++){
 const K=BigInt(k),step=k===1?250:k<=3?1000:k===4?2000:3000,sp=BigInt(step)**K;
 const xs=Array(k),us=Array(k);let count=0,selected=0,sg=0n;
 function visit(j,ss,end){
  if(j===k){
   if(ss<200000)return;
   const Y=ss+k*step;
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
   if(cap-Y<=Number(rho))return;
   const p=pr(cap-Y), b=old.get(Math.floor(ss/dx)*dx)[k%2];
   const up=k%2?In:Ip,low=k%2?Ip:In;
   const q=ce(E*(max(0n,p[1]-cL)*up+max(0n,cU-p[2])*low),rho*T)+gCorr;
   const g=b-q;
   if(g<=0n)return;
   const C=fl(T*Cn(BigInt(Y)),2n*E**5n);
   const recip=us.reduce((a,b)=>a*BigInt(b),1n);
   const paid=fl(sp*C*g,recip*T);sg+=paid;selected++;
   const dtop=Math.ceil(Y/500)*500, Chu=ce(T*Cn(BigInt(ss)),2n*E**5n), mi=ce(sp*Chu,xs.reduce((a,b)=>a*BigInt(b),1n));
   tape.set(dtop,(tape.get(dtop)||0n)+mi);bucketGain.set(dtop,(bucketGain.get(dtop)||0n)+paid);
   return;
  }
  const left=k-j-1;
  for(let t=48000;t<=end;t+=step){
   if(t+ss+48000*left+k*step>451600)break;
   xs[j]=t;us[j]=t+step;visit(j+1,ss+t,t-step);
  }
 }
 visit(0,0,299000);
 sumK.push([k,step,count,selected,String(sg)]);gain+=sg;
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
const taken=max(gain,best),previous=41032870859703619335631774n,next=previous-taken;
const PLo=18674988866319437723970052n,RCore=5263177082062704684548500n;
const AA=collect(Aset),BB=collect(Bset),AB=over(Aset,Bset);

const want=[306,231,224,"397332805406902056083498","323922813485408125098034","308534124176001759015024","165949927504415284148920","466507010156994599964138","40566363849546624735667636","-2046790965154955396820968"].map(String);
if([bins.length,Aset.length,Bset.length,gain,AA,BB,AB,taken,next,next-2n*PLo-RCore].map(String).join(",")!==want.join(","))throw Error("new whole half-root self upper with exact true overlap");

text({sumK,gain:String(gain),bins:tape.size,allOverlap:String(same),trace,
 countA:Aset.length,countB:Bset.length,
 A:String(AA),B:String(BB),AB:String(AB),taken:String(taken),next:String(next),O:String(next-2n*PLo-RCore)});
const necessary=17887712925655563021715817n+(next-2n*PLo-RCore);
const fallback=next-2n*18420038555657849838849619n-RCore;
if(necessary!==15840921960500607624894849n||fallback!==-1536890343831779626580102n)throw Error("verified true dyadic-affine necessity and older real prime lower");
text({necessary:String(necessary),fallback:String(fallback)});
}

{
// Independently replay the outward true high-even source angular mass ticks.

const T=10n**25n,E=1000n,R=48n;
const C=(a,b)=>(a+b-1n)/b;
function fact(x){let p=1n;for(let i=2n;i<=x;i++)p*=i;return p;}
function euler(n){
 let a=[1n];
 for(let j=2;j<=n;j++){
  let b=Array(j).fill(0n);
  for(let k=0;k<j;k++){b[k]=BigInt(k+1)*(a[k]||0n)+BigInt(j-k)*(a[k-1]||0n);}
  a=b;
 }
 return a;
}
function angular(r,m){
 const K=Number(E)-r*Number(R);
 const arr=Array.from({length:K+1},(_,i)=>C(E*T,R+BigInt(i)));
 let z=Array(K+1).fill(0n);z[0]=T;
 for(let i=0;i<r;i++){
  const y=Array(K+1).fill(0n);
  if(i<m){let sm=0n;for(let j=0;j<=K;j++){sm+=z[j];y[j]=sm;}}
  else for(let j=0;j<=K;j++){
   let t=0n;for(let u=0;u<=j;u++)t+=z[u]*arr[j-u];y[j]=C(t,T);
  }
  z=y;
 }
 const A=euler(r-1);
 let integral=0n;
 for(let j=1;j<r;j++){if(j<=K)integral+=A[j-1]*z[K-j];}
 return C(integral,E**BigInt(r-1)*fact(BigInt(r-1))*fact(BigInt(r)));
}
const caps=[];let total=0n;
for(let r=8;r<=20;r+=2){
 const a=angular(r,3),b=angular(r,4);
 const U=2n**BigInt(r-4)*(120n*a+2880n*b);
 const P=C(2000000n*U,499640n);
 const A=C(100352n*U,100000n);
 if(r>=10)total+=P+A;
 caps.push([r,a.toString(),b.toString(),U.toString(),P.toString(),A.toString()]);
}
function power(r,k) {
 const K=Number(E)-r*Number(R);
 const base=Array.from({length:K+1},(_,i)=>C(E*T,R+BigInt(i)));
 const pow=Array.from({length:K+1},(_,i)=>C(T*(R+BigInt(i)+1n)**BigInt(k-1),E**BigInt(k-1)));
 let z=pow;
 for(let i=1;i<r;i++){
  const y=Array(K+1).fill(0n);
  for(let j=0;j<=K;j++){let t=0n;for(let u=0;u<=j;u++)t+=z[u]*base[j-u];y[j]=C(t,T);}
  z=y;
 }
 const A=euler(r-1);let integral=0n;
 for(let j=1;j<r;j++){if(j<=K)integral+=A[j-1]*z[K-j];}
 return C(BigInt(r)*integral,E**BigInt(r-1)*fact(BigInt(r-1))*fact(BigInt(r)));
}

const I8=angular(8,0),I8m3=power(8,3),I8m5=power(8,5);
const I8neg=C(1317n*I8m3+960n*I8m5,100n);
const I8abs=C(1514n*I8,1000n);
const P8=C(2000000n*I8neg,499640n),A8=C(100352n*I8abs,100000n);
const paid=P8+A8+total;
const z=[I8,I8m3,I8m5,I8neg,I8abs,P8,A8,total,paid].map(String);
if(z.join(',')!=='90454192751176594125996,3575448385352320832068,319850760720878064108,50159222538010494773773,136947647825281363506758,200781452798056579832572,137429703545626353906302,68172842238811236973459,406383998582494170712333')throw Error('nonnative whole higher-rank exact energy tail');

const highAbs=caps.filter(x=>x[0]>=12).reduce((s,x)=>s+BigInt(x[3]),0n);
if(I8abs!==136947647825281363506758n||caps.find(x=>x[0]===10)[3]!=="13573775866799668861440"||highAbs!==43356999527353866240n)throw Error("exact full positive source high-rank tails");
console.log(JSON.stringify({I8abs:String(I8abs),rank10:caps.find(x=>x[0]===10)[3],r12plus:String(highAbs)}));


}
