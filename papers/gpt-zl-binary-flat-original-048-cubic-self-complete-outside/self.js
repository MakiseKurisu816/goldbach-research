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
const deckA=[[0n,T]],deckC=[[0n,T,T,0n]];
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
 deckC.push([X,L[1],int(mul(sub(o0,r0),co),X-x,2n*rho)[1],int(mul(sum(o0,r0),co),X-x,2n*rho)[1]]);totalV+=L[1];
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

const unit=10000n,trim=E-unit;let sumUp=0n,sumDown=0n,cntCC=0n,nearTick=0n;
for(const[x,a,p,m] of deckC)for(const[y,b,q,n] of deckC){
 if(x+y>trim){nearTick+=ce(a*b,T);continue;}
 const i=Number(min(15n*DHR.J,fl((kappa-x-y)*DHR.J,rho)));
 if(i<=0)throw Error("true DHR index");
 const U=max(0n,DHR.F[i][1]-DHR.T), L=max(0n,DHR.T-DHR.G[i][0]);
 const c=p*q+m*n, d=p*n+m*q;
 sumUp+=ce(c*U+d*L,T*DHR.T);sumDown+=ce(c*L+d*U,T*DHR.T);
 cntCC++;
}
const ideal=p2(mc),mainUp=int(mul([sumUp,sumUp],c2),E*E,rho*rho)[1],mainDown=int(mul([sumDown,sumDown],c2),E*E,rho*rho)[1];
// Outward sums box x/y endpoints may cause switch at .9898; real g<=.0102 here.
const GG=102n, LL=10000n;
const rawTail=ce(800n*441n*64n*GG**6n*T,63n*LL**6n);
const idealTail=ce(25n*E**4n*GG**8n*T,8n*rho**4n*LL**8n);
const cc=[ideal[0]-mainDown-rawTail-idealTail,ideal[1]+mainUp+rawTail+idealTail];
const ca=sum(mc,[driftC[0]-widthC-tailN,driftC[1]+widthC+tailP+tailIdeal]);
const ss=sub(cc,int(ca,2n,1n));
const selfA=p2(mean);
const etaAA=2086160658977002797744n;
const trueAA=[selfA[0]-etaAA,selfA[1]+etaAA];
const mix=[19766669415252929266277124n,20012326594350710496072042n];
const dd=sub(sum(cc,trueAA),int(mix,2n,1n));
const out=[cntCC,nearTick,sumUp,sumDown,rawTail,idealTail,mainUp,mainDown,...ideal,...cc,...ca,...ss,...trueAA,...dd].map(String);
if(out.join(',')!=='20452378,55900783045,10858033909307772901481,10858033855550725615335,4036166110642176000,689741641505127,1485612560451285167828994,1485612553096164956552952,39300261891645600523528062,39547254262396481884121653,37814645301693583283293983,41032870859703619335631774,17716320140048776782141399,21994464978152330332414175,-6174284654611077381534367,5600230579606065771348976,10032283869594936200625583,10036482773946561107625256,7822275982587098491775482,11536014803144321910702782')throw Error('cubic full-square director');
text(out);
}
