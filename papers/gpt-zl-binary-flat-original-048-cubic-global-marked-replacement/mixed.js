"use strict";
const text=x=>console.log(JSON.stringify(x));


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




const rho=48000n,sigma=249825n,half=500000n,theta=499990n,kappa=999500n,step=20n;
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
 for(const E0 of [sigma,theta-rho,theta,498000n])if(x<E0&&E0<X)X=E0;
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
  const tw=X<=498000n?ce(2n*T*E,theta-X):0n;
  const pos=int(mul(sub(o0,r0),co),X-x,2n*rho)[1],neg=int(mul(sum(o0,r0),co),X-x,2n*rho)[1];
  tailP+=ce(pos*tw,T);tailN+=ce(neg*tw,T);
  tailIdeal+=int(mul(N,c),E,rho)[1];
 }
 x=X;
}
const mc=int(mul(c,cum),E,rho);

const bounds=sum(mc,[driftC[0]-widthC-tailN,driftC[1]+widthC+tailP+tailIdeal]);

const U=[bounds[0]+652259480652851668579838n,bounds[1]-649902997654640790961045n];
const T0=10n*T;
const Ilo=13429231599959274444705671n,Iup=22711944400962584453714384n;
const mix=ce((U[1]*10n-99648n*T0/100000n)*Iup,T0)-fl((U[0]*10n-100352n*T0/100000n)*Ilo,T0)+876n*T0/10n**8n;
const full=7822275982587098491775482n*10n-2n*mix-41724326336692066549981172n;
const out=[...mc,...bounds,...U,mix,full].map(String);
if(out.join(",")!=="19848617368114517527246937,19862111709703828748715021,17767782975672560352797804,21942946104572717878582587,18420042456325412021377642,21293043106918077087621542,14469319632974564723617569,7559794223229788920538510")throw Error("whole signed native mixed beyond-BV replay");
text(out);
}
