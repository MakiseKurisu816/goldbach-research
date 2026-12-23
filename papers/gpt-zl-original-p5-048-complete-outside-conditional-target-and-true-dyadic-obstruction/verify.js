"use strict";
const text=x=>console.log(JSON.stringify(x));


{

const T=10n**25n,E=1000000n,J=20000n,jn=Number(J);
const min=(...q)=>q.reduce((a,b)=>a<b?a:b),max=(...q)=>q.reduce((a,b)=>a>b?a:b);
function fl(a,b){return a>=0n?a/b:-((-a+b-1n)/b);}
function ce(a,b){return -fl(-a,b);}
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[],Ol=[],Ou=[];
const pad=ce(T,4n*J**3n),cv=ce(3n*T,8n*J**2n);
for(let i=0;i<=21*jn;i++){const z=BigInt(i);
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
const half=500000n,step=20n;
const cn=y=>5n*(E-2n*y)**3n*E**2n-3n*(E-2n*y)**5n;
const cvv=(l,u)=>[fl(T*cn(u),2n*E**5n),ce(T*cn(l),2n*E**5n)];
const D=[];
for(const rho of [48000n,157330n]){
 let MC=int(oo(E,E,rho),E,rho);
 for(let x=rho;x<half;){
  const X=min(half,x+step);
  MC=sub(MC,int(mul(mul(cvv(x,X),rr(x,X,rho)),oo(E-X,E-x,rho)),(X-x)*E,rho*rho));
  x=X;
 }
 const MR=sub([T,T],MC);
 D.push({rho:String(rho),MC:MC.map(String),MR:MR.map(String),sq:p2(MR)});
}
const upperC=41032870859703619335631774n;
const lowerP=18420038555657849838849619n;
const nativeLower=526317708206270468454850n*10n;
const kappa=nativeLower-(upperC-2n*lowerP);
const o=sub(D[0].sq,D[1].sq),lambdaMin=-o[1]-kappa;
const out=[...D.flatMap(a=>[a.rho,...a.MC,...a.MR,...a.sq.map(String)]),upperC-2n*lowerP,kappa,...o,lambdaMin].map(String);
const wanted=["48000","19831478577960421935757243","19879243181893949612475949","-9879243181893949612475949","-9831478577960421935757243","9665797102889468030247881","9759944584699808998822037","157330","26627584764587841974240228","26630235500151557830148283","-16630235500151557830148283","-16627584764587841974240228","27647657510355372020537854","27656473279050113481449287","4192793748387919657932536","1070383333674785026615964","-17990676176160645451201406","-17887712925655563021715817","16817329591980777995099853"];
if(out.join(",")!==wanted.join(","))throw Error("literal original .048 two-cut threshold and true dyadic replay");
text(out);
}