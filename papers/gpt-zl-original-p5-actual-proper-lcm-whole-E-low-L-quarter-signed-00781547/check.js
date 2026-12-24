"use strict";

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

const E=1000000n,S=10n**26n,j=10000,H=2000,hs=H/100, B=480,capLo=500000,capHi=600000, lLo=150000,lHi=250000;
const ce=(a,b)=>(a+b-1n)/b, max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b;
const V=(a,k)=>a>0n?a**BigInt(k):0n;
function cover(band){
 const F=Array(j+1).fill(0n),G=Array(j+2).fill(0n);
 for(let i=B;i<j;i++){
   let lo=band?band[0]:j+10,hi=band?band[1]:j+11;
   let J0=i<lo||i>=hi?BigInt(j)*S:0n;
   const U=(l,u)=>G[Math.max(0,u)]-G[Math.max(0,l)];
   const a=U(i-lo,i+1-B)+U(0,i+1-hi);
   F[i]=ce(J0+a,BigInt(i));G[i+1]=G[i]+F[i];
 }
 return F;
}
const BD=[null,...[[480,2309],[598,2281],[698,2257],[798,2232],[898,2208],[998,2184],[1098,2145],[1198,2020],[1298,1895],[1398,1769],[1498,1644]]];const M=BD.length,K=M+1;
const rho=BD.map(cover);
const FE=Array.from({length:K},()=>new Map());
const TR=10n**29n,Jr=20000;
const RH=[],CH=[0n];
for(let i=0;i<=11*Jr;i++){
 RH[i]=i<=Jr?TR:ce(CH[i]-CH[i-Jr],BigInt(i));
 CH[i+1]=CH[i]+RH[i];
}
function maximum(a,l,r){let v=0n;for(let i=l;i<r;i++)v=max(v,a[i]);return v;}
const pI=new Map();
for(let x=48000;x<=500000;x+=H){
 const u=x/100;let ri=rho.map(f=>maximum(f,u,u+hs));
 ri.push(ce(RH[Math.floor((x-48000)*Jr/48000)]*E*S,TR*BigInt(x)));
 pI.set(x,ri);
}
const bc=[[1n,1n],[1n,2n,1n],[1n,3n,3n,1n]],fact=[1n,1n,2n,6n];
function boxVol(t0,m){
 let v=0n;
 for(let k=0;k<=m;k++){
  let w=(V(BigInt(capHi-t0-k*H),m)-V(BigInt(capLo-t0-k*H),m))*bc[m-1][k];
  v+=k&1?-w:w;
 }
 return v;
}
let boxes=0,actualVol={z0:0n,z1:0n};
function addE(x,y,z){
 const m=z?3:2,t0=x+y+z,top=Math.min(capHi,t0+m*H),vol=boxVol(t0,m);
 if(!vol)return;
 if(z)actualVol.z1+=vol;else actualVol.z0+=vol;
 boxes++;
 const u=BigInt(1000000-2*(x+z)),v=BigInt(1000000-2*(y+z)),fu=u*u*v*v*v*vol;
 const X=pI.get(x),Y=pI.get(y),Z=z?pI.get(z):Array(K).fill(S);
 const D=E**BigInt(5+m)*fact[m]*(S*S);
 // Norm: each of X,Y,Z is a density in S ticks, with Z=S in the unit case.
 for(let k=0;k<K;k++){
  const ls=k===M?rho.length:k;
  const zval=k===M?Z[0]:Z[k];
  const out=ce(fu*X[ls]*Y[ls]*zval,D);
  if(out)FE[k].set(top,(FE[k].get(top)||0n)+out);
 }
}
for(let z=0;z<452000;z=z?z+H:48000){
 for(let x=48000;x+z<500000;x+=H){
  let start=Math.max(48000,capLo-x-z-(z?3:2)*H+H);
  for(let y=start;y+z<500000&&x+y+z<capHi;y+=H)addE(x,y,z);
 }
}
const LD=[];
const RD=[null];
for(let k=1;k<=7;k++){
 const M=Array(j+1).fill(0n),C=Array(j+2).fill(0n),P=k>1?RD[k-1][1]:null;
 for(let i=k*B;i<j;i++){
  M[i]=k===1?ce(BigInt(j)*S,BigInt(i)):ce(P[i+1-B],BigInt(i));
  C[i+1]=C[i]+M[i];
 }
 RD.push([M,C]);
}
function gnum(y,v){return v**5n-y*y*v**3n-y**3n*v*v+y**5n;}
function cnum(x){const y=E-2n*x;return 5n*y**3n*E*E-3n*y**5n;}
function scoreK(lo,hi,k){
 const j=BigInt(k),den=j*E,z1=den-2n*lo,z2=den-2n*hi;
 const D=den**5n, c=cnum(hi);
 const K=ce((D-j*gnum(z1,den)+96n*j*(j-1n)*hi**4n*z2)*S,D);
 const C= c*S/(2n*E**5n);
 return max(0n,min(S,K)-C);
}
let LAbs=0n;
for(let l=lLo;l<lHi;l+=H){
 const u=Math.min(l+H,lHi),lo=BigInt(l),hi=BigInt(u),len=hi-lo;
 let a=0n;
 for(let k=1;k<=7;k++) {
  const dens=maximum(RD[k][0],l/100,u/100);
  a+=ce(len*dens*scoreK(lo,hi,k),E*S);
 }
 LAbs+=a;LD.push([l,u,a]);
}
const ZUp=s=>{
 const i=Number(BigInt(s)*DHR.J/48000n);
 if(i<=0)throw Error('illegal DHR range');
 return max(DHR.F[i][1]-DHR.T,DHR.T-DHR.G[i][0]);
};
const caps=[999500,1047700,1059500,1069500,1079500,1089500,1099500,1109500,1119500,1129500,1139500,1149500];
const eu=ce(S*56145948356688516983n,10n**20n);
const B0=ce(eu*eu*E*E,S*48000n**2n);
let Main=0n,Err=0n,BaseErr=0n,Mass=0n;
const Etotal=FE.map(t=>[...t.values()].reduce((a,b)=>a+b,0n));
const bins=[...FE[0].keys()].sort((a,b)=>a-b);
for(const [l,u,la] of LD)for(const t of bins) {
 let last=ZUp(caps[M-1]-t-u);
 let norm=last*(FE[0].get(t)||0n);
 for(let i=M-1;i>0;i--){
  const z=ZUp(caps[i-1]-t-u);
  if(z<last)throw Error('nonmonotone outward DHR table');
  norm+=(z-last)*(FE[i].get(t)||0n);last=z;
 }
 const eu=FE[0].get(t)||0n,es=FE[M].get(t)||0n;
 Main+=ce(ce(la*es,S)*B0,S);
 Err+=ce(ce(la*norm,S*DHR.T)*B0,S);
 BaseErr+=ce(ce(la*eu*last,S*DHR.T)*B0,S);
 Mass+=ce(ce(la*eu,S)*B0,S);
}
const tick=(v)=>v.toString();
const rec={boxes, bins:bins.length,low:LD.length,
 actualVol:Object.fromEntries(Object.entries(actualVol).map(([k,v])=>[k,tick(v)])),
 B0:tick(B0), E:Etotal.map(tick),LAbs:tick(LAbs),Main:tick(Main),Err:tick(Err),total:tick(Main+Err),BaseErr:tick(BaseErr),Mass:tick(Mass)
};


const capFinal=952000;
const QT={all:[0n,0n],tail:[0n,0n]};
let edge=0;
function addTail(x,y,z){
 const m=z?3:2,t0=x+y+z,top=Math.min(capFinal,t0+m*H);
 if(top<=capLo || t0>=top)return;
 const u=BigInt(1000000-2*(x+z)),v=BigInt(1000000-2*(y+z));
 const X=pI.get(x),Y=pI.get(y),Z=z?pI.get(z):Array(K).fill(S);
 const D=E**BigInt(5+m)*fact[m]*S**3n;
 const wl=Math.max(48000,1000000-top),wu=1000000-t0;
 const Wdensity=maximum(rho[0],Math.floor(wl/100),Math.ceil(wu/100));
 function apply(law,lo){
  let vol=0n;
  for(let k=0;k<=m;k++){
    let v=(V(BigInt(capFinal-t0-k*H),m)-V(BigInt(lo-t0-k*H),m))*bc[m-1][k];
    vol+=k&1?-v:v;
  }
  if(!vol)return;
  let f=u*u*v*v*v*vol*Z[0]*Wdensity;
  law[0]+=ce(f*X[0]*Y[0],D);law[1]+=ce(f*X[M]*Y[M],D);
 }
 apply(QT.all,capLo);
 if(top>capHi)apply(QT.tail,capHi);
 edge++;
}
for(let z=0;z<452000;z=z?z+H:48000)for(let x=48000;x+z<500000;x+=H){
 const start=Math.max(48000,capLo-x-z-(z?3:2)*H+H);
 for(let y=start;y+z<500000&&x+y+z<capFinal;y+=H)addTail(x,y,z);
}
function signedGap(upper){
 const residual=499500-upper;
 const i=Math.floor((residual-48000)*Jr/48000);
 return ce(2n*RH[i]*E*S,TR*BigInt(residual));
}
function oneRoot(l,u,hs){
 let La=0n,ErrL=0n,box=0;
 for(let xl=l;xl<u;xl+=H){
  const xu=Math.min(u,xl+H),lo=BigInt(xl),hi=BigInt(xu);
  let a=0n;
  for(let k=1;k<=6;k++){
   const dens=maximum(RD[k][0],xl/100,xu/100);
   a+=ce((hi-lo)*dens*scoreK(lo,hi,k),E*S);
  }
  La+=a;ErrL+=ce(a*signedGap(xu),S);box++;
 }
 const Eu=ce(eu*E,48000n);
 const main=ce(ce(hs[1]*La,S)*Eu,S),err=ce(hs[0]*ErrL,S);
 return {La:tick(La),ErrL:tick(ErrL),box, main:tick(main),err:tick(err),sum:tick(main+err)};
}
const tail=oneRoot(lLo,lHi,QT.tail), short=oneRoot(48000,lLo,QT.all);
const newer={core:rec,edge,qt:{all:QT.all.map(tick),tail:QT.tail.map(tick)},tail,short,full:tick(Main+Err+BigInt(tail.sum)+BigInt(short.sum))};
const expected={"core":{"boxes":946004,"bins":50,"low":50,"actualVol":{"z0":"85392000000","z1":"43379560000000000"},"B0":"13682150680867769013350555189","E":["9517753775510209794360535","208717306266140737456656","301493658776178903060427","444096838109896623385317","649926763688833755126202","951462624118708342975399","1351479649009110000344147","1897416456417921840243752","2858418146175094943631592","4163679069126848670492950","5811773621686059948463497","7895531977961179309496094","5824787738009190706284"],"LAbs":"21137595982701665142464947","Main":"168457389146040519859194","Err":"7561387833139660945159967","total":"7729845222285701465019161","BaseErr":"113661576915114395107709425","Mass":"275260837591536275640176771"},"edge":1874228,"qt":{"all":["137828610727101416717533669","68246123346828354804651"],"tail":["26382684739826293653050661","42124960926609333998"]},"tail":{"La":"21137595982701665142464947","ErrL":"108058921108261634336287","box":50,"main":"104153120972210430412","err":"28508844489250275876905","sum":"28612997610222486307317"},"short":{"La":"7126751822137986109777930","ErrL":"90667349487700947709","box":51,"main":"56891424304621239647034","err":"124965548181983919810","sum":"57016389852803223566844"},"full":"7815474609748727174893322"};
if(JSON.stringify(newer)!==JSON.stringify(expected))throw Error("exact whole E-low-L quarter signed replay");
console.log(JSON.stringify(newer));