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
const c=[56145948356687n*T/10n**14n,56145948356690n*T/10n**14n],c2=p2(c);
const h2=x=>2n*E**5n-(5n*(E-2n*x)**3n*E**2n-3n*(E-2n*x)**5n);
const g=(l,u,d)=>sub(sub(p2(oo(l,u,d)),p2(rr(l,u,d))),c2);
const w=(l,u,d)=>{const o=oo(l,u,d),r=rr(l,u,d);return int(mul(r,sum(o,r)),2n,1n);};




const rho=48000n,sigma=249825n,half=500000n,theta=499640n,kappa=999500n,step=100n;
const cn=y=>5n*(E-2n*y)**3n*E**2n-3n*(E-2n*y)**5n;
const cvv=(l,u)=>[fl(T*cn(u),2n*E**5n),ce(T*cn(l),2n*E**5n)];
const Dp=(l,u)=>[fl(T*60n*l*(E-u)*(E-2n*u)**2n,E**4n),ce(T*60n*u*(E-l)*(E-2n*l)**2n,E**4n)];
let cum=sub([T,T],cvv(rho,rho));
const x0=fl(sigma*J,rho),x1=ce(sigma*J,rho);
const tail=[fl(Sl[15*jn+1]-Sl[Number(x1)+1],J),ce(Su[15*jn]-Su[Number(x0)],J)+ce(16n*Ru[15*jn],15n)];
const delta=sub(int([Rl[Number(x1)],Ru[Number(x0)]],E-sigma,E),int(tail,rho,E));
const mean=sum([T,T],int(mul(c,delta),E,rho));
const deckA=[[0n,T]],deckC=[[0n,T]];
let driftC=int(sub(oo(theta,theta,rho),c),E,rho),widthC=ce(rr(theta,theta,rho)[1]*E,rho);
let tailIdeal=0n,tailP=0n,tailN=0n,totalU=0n,totalV=0n;
for(let x=rho;x<half;){
 let X=min(half,x+step);
 for(const E0 of [sigma,theta-rho,theta])if(x<E0&&E0<X)X=E0;
 const ss=[Rl[Number(ce(X*J,rho))],Ru[Number(fl(x*J,rho))]];
 cum=sum(cum,int(mul(ss,Dp(x,X)),X-x,E));
 const r0=rr(x,X,rho),o0=oo(x,X,rho);
 if(X<=sigma){
   const w=[fl((E-X)*T,E),ce((E-x)*T,E)],g=int(mul(o0,w),X-x,rho)[1];
   deckA.push([X,g]);totalU+=g;
 }
 const co=cvv(x,X),L=int(mul(o0,co),X-x,rho),N=int(mul(r0,co),X-x,rho);
 deckC.push([X,L[1]]);totalV+=L[1];
 if(X<=theta-rho){
  driftC=sub(driftC,int(mul(N,sub(oo(theta-X,theta-x,rho),c)),E,rho));
  widthC+=int(mul(L,rr(theta-X,theta-x,rho)),E,rho)[1];
 }else{
  const two=ce(2n*T*E*E,rho*rho);
  const lin=X<theta?ce(2n*T*E,theta-X):two;
  const tw=min(lin,two);
  const pos=int(mul(sub(o0,r0),co),X-x,2n*rho)[1],neg=int(mul(sum(o0,r0),co),X-x,2n*rho)[1];
  tailP+=ce(pos*tw,T);tailN+=ce(neg*tw,T);
  tailIdeal+=int(mul(N,c),E,rho)[1];
 }
 x=X;
}
const mc=int(mul(c,cum),E,rho);
function dh(bound){const i=Number(min(15n*DHR.J,fl(bound*DHR.J,rho)));return ce(DHR.Z[i]*T,DHR.T);}
let wide=0n,cnt=0n;
for(const[x,a]of deckA)for(const[y,b]of deckC){wide+=ce(a*b*dh(kappa-x-y),T*T);cnt++;}
wide=int(mul([wide,wide],c2),E*E,rho*rho)[1];
const rPa0=[9999159608850746094571850n,10035194212820027139494060n];
const ca=sum(mc,[driftC[0]-widthC-tailN,driftC[1]+widthC+tailP+tailIdeal]);
const aa0=mul(mean,mc);
const aa=[aa0[0]-wide,aa0[1]+wide];
const residue=sub(sub(ca,rPa0),aa);
const q=[mean,mc,driftC,widthC,tailP,tailN,tailIdeal,wide,ca,aa,residue,cnt,totalU,totalV].flat().map(String);
if(q.join(',')!=='10017170274211132327917375,10017183542936399697816292,19824293654918855777519354,19886491460887836029584584,-665823201989799441,668319332206061209,2018527575080779539568435,89445273832513753254936,89445273966097466010079,31868803945011,91663095475623258256945,17716320140048776782141399,21994464978152330332414175,19766669415252929266277124,20012326594350710496072042,-12331200667121960853424703,-7771364045951345028434799,9136460,21260846767087144520735878,17581463811370462088428148')throw Error('true cubic native-aligned affine replay');
text(q);
}

// Complete signed outside-native A-side subtraction and true dyadic / fixed-target scope checks.
{
 const Z=10n**30n,P=10n**5n;
 const c=(u,v)=>(u+v-1n)/v;
 const p=3n,q=13n,p2=p*p,q2=q*q;
 let x=p,y=q,l=0n,h=0n;
 for(let j=0n;j<40n;j++){
  l+=2n*Z*x/((2n*j+1n)*y);h+=c(2n*Z*x,(2n*j+1n)*y);
  x*=p2;y*=q2;
 }
 h+=c(2n*Z*x*q2,81n*y*(q2-p2));
 const IL=4868n*Z/10000n+2n*l, IU=4868n*Z/10000n+2n*h;
 const AHlo=IL*99648n/100000n,AHhi=c(IU*100352n,100000n);
 const ASlo=19766669415252929266277124n*P-10035194212820027139494060n*P-AHhi;
 const AShi=20012326594350710496072042n*P-9999159608850746094571850n*P-AHlo;
 const err=c(2n*Z,48000n);
 const meanlo=19824293654918855777519354n*P-Z-IU-err;
 const meanhi=19886491460887836029584584n*P-Z-IL+err;
 const need=17716320140048776782141399n*P-572423796375706062923698857617n-AHhi+8205395687777760762889055n*P;
 const ticks=[IL,IU,AHlo,AHhi,ASlo,AShi,meanlo,meanhi,need].map(String);
 if(ticks.join(',')!=='1426807258491471107301874062274,1426807258491471107301874062356,1421784896941581129004171465574,1431829620041361085599576659056,-458682099798070872921270259056,-420468198391584688854152265574,-444419559666252196216605329023,-438116445736020837676748995607,587918166365586605979769883327') throw Error('whole cubic signed nonnative subtraction replay');
 console.log(JSON.stringify(ticks));
}
