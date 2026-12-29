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
 let MC=int(oo(E,E,rho),E,rho),TC=sub(int(rr(E,E,rho),E,rho),[T,T]);
 for(let x=rho;x<half;){
  const X=min(half,x+step);
  MC=sub(MC,int(mul(mul(cvv(x,X),rr(x,X,rho)),oo(E-X,E-x,rho)),(X-x)*E,rho*rho));
  TC=sum(TC,int(mul(mul(cvv(x,X),oo(x,X,rho)),rr(E-X,E-x,rho)),(X-x)*E,rho*rho));
  x=X;
 }
 const MR=sub([T,T],MC);
 D.push({rho:String(rho),MC:MC.map(String),MR:MR.map(String),sq:p2(MR),B:MR,TC});
}
const out=[...D.map(a=>({rho:a.rho,TC:a.TC.map(String)})),sub(D[0].sq,D[1].sq).map(String),sub(mul(D[0].B,D[0].TC),mul(D[1].B,D[1].TC)).map(String),sub(p2(D[0].TC),p2(D[1].TC)).map(String)];
const receipt=JSON.stringify(out);
const want='[{"rho":"48000","TC":["-9999999999999831188183342","-9999999999999830331474136"]},{"rho":"157330","TC":["-9968094518485758417039507","-9968058678664270584035715"]},["-17990676176160645451201406","-17887712925655563021715817"],["-6745697355058545738231387","-6695230879893781233552332"],["63709167053078267731902","63780617870253975975093"]]';
if(receipt!==want)throw Error("actual p5 Page-profile coefficients");
const A=D[0].MC.map(BigInt), hs=sum([T,T],D[0].TC.map(BigInt));
const PS=sub(A,hs), SS=sub(p2(A),p2(hs)), R2=sub(D[0].sq,p2(D[0].TC));
const ans={S:A.map(String),hS:hs.map(String),PS:PS.map(String),SS:SS.map(String),R2:R2.map(String)};
const expected='{"S":["19831478577960421935757243","19879243181893949612475949"],"hS":["168811816658","169668525864"],"PS":["19831478577960252267231379","19879243181893780800659291"],"SS":["39328754258810311901762366","39518430948487708223773935"],"R2":["-334202897110194346118804","-240055415299851664126235"]}';
if(JSON.stringify(ans)!==expected)throw Error("Updated same-S_b parity witness");
text(ans);
}
