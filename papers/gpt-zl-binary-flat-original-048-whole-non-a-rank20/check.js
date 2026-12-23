// GPT and ZL. Exact BigInt arithmetic; no external dependencies.
const text=(...x)=>console.log(...x);
console.log('Baseline physical finite-rank receipt');
{
const T=10n**25n,E=1000000n,J=20000n,jn=Number(J),rho=48000n,U=249825n;
const min=(...q)=>q.reduce((a,b)=>a<b?a:b),max=(...q)=>q.reduce((a,b)=>a>b?a:b),fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[];
const pad=ce(T,4n*J**3n);
for(let i=0;i<=18*jn;i++){const z=BigInt(i);
 Ru[i]=i<=jn?T:ce(Su[i]-Su[i-jn],z);
 Rl[i]=i<=jn?T:max(0n,fl(Sl[i]-Sl[i-jn+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 Bu[i]=i<=2*jn?T:Bu[i-1]+ce(Bu[i-jn-1],2n*(z-J-1n))+ce(Bu[i-jn],2n*(z-J))+pad;
 Bl[i]=i<=2*jn?T:Bl[i-1]+fl(Bl[i-jn-1],2n*(z-J-1n))+fl(Bl[i-jn],2n*(z-J))-pad;
}
function rr(l,u){
 if(l<rho || u<l)throw Error('R range');
 return [fl(Rl[Number(ce((u-rho)*J,rho))]*rho,u),ce(Ru[Number(fl((l-rho)*J,rho))]*rho,l)];
}
function oo(l,u){
 if(l<rho || u<l)throw Error('O range');
 return [fl(Bl[Number(fl(l*J,rho))]*rho,u),ce(Bu[Number(ce(u*J,rho))]*rho,l)];
}
const h=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;

const a=157330n,a0=157320n,b=200000n,am0=48000n,Theta=499650n,K=999500n,W=330000n,U0=249825n,cut=530000n;
const ceq=T,cl=56145948356687n*T/10n**14n,cu=56145948356690n*T/10n**14n,cu2=ce(cu*cu,T);
const delta=ce((E-W)*Ru[Number(fl(W*J,rho))],E);
let massU=T;const rough=[];
for(let t=rho;t<W;t+=250n){const tt=min(W,t+250n);const z=ce((E-t)*(tt-t)*oo(t,tt)[1],E*rho);massU+=z;rough.push([t,tt,z]);}
function other(lo,den){
  if(lo<2n*den)return 0n;
  const k=Number(fl(lo*J,den));
  const lowerO=fl(Bl[k]*den,lo);
  const upR=ce(Ru[Number(fl((lo-den)*J,den))]*den,lo);
  // f=O-R is monotone; using downward enclosure at exact ratio lo/den.
  return max(0n,lowerO-upR);
}

const Pfull=157330n;
function omegaRight(p,P,q,Q) {
  const L=fl(((E-P-Q)*rho),P), W=ce(((E-p-q)*rho),p);
  return oo(L,W)[1];
}
function cBase(am) {
 let total=0n,B=0n,n=0;
 for(let p=am0;p<am;p+=200n) {
  const P=min(am,p+200n);
  for(let q=a;q<b;q+=500n) {
   const Q=min(b,q+500n), M=omegaRight(p,P,q,Q);
   const v=max(0n,ce(M*100352n,100000n)-other(Theta-P-Q,P));
   total+=ce(v*E*h(Q)*(Q-q)*(P-p),E**5n*q*p*p);
   if(p<107000n)for(let k=rho;k<U0;k+=1800n){
      const X=min(k+1800n,U0),lo=other(fl(2n*(Theta-P-Q)-X,2n),P);
      B+=fl(lo*E*h(q)*(Q-q)*(P-p)*(X-k),E**5n*Q*P*P*(E-k));
   }
   n++;
  }
 }
 return [total,B,n];
}
function cUnit(am) {
 let C=0n,N=0;
 for(let q=b;q<cut-U0;q+=250n){
  const Q=min(cut-U0,q+250n);
  let mass=0n,M=0n;
  for(let p=am0;p<am;p+=200n){
    const P=min(am,p+200n);
    mass+=ce(omegaRight(p,P,q,Q)*E*(P-p),p*p);
  }
  for(let x=U0;x<cut-q;x+=750n) {
   const X=min(cut-q,x+750n);
   const [r,R]=rr(x,X), O=oo(x,X)[1],rT=rr(Theta-X,Theta-x)[1],oT=oo(Theta-X,Theta-x)[1];
   const v=ce(R*oT+O*rT,T);
   M+=ce(v*(E-x)*(X-x),rho*rho);
   N++;
  }
  C+=ce(mass*M*h(Q)*(Q-q),T*E**5n*q);
 }
 return [C,N];
}
let Amax=0n;
for(let i=Number(357n*J/100n);i<=Number(457n*J/100n)+1;i++)Amax=max(Amax,ce(3600n*Bu[i+1]*J,3600n*BigInt(i)));
const ogeom=T*565n/1000n;
if(Amax>ogeom|| (E-Pfull-280175n)*100n <357n*Pfull)throw Error("omega global");
function cNonUnit(am) {
 let Pm=[0n,0n,0n,0n],N=0;
 const tick=(v,p,P,q,Q,x,X,n=1n,d=1n)=>ce(v*ogeom*h(Q)*(P-p)*(Q-q)*(X-x)*(E-x)*n,E**4n*q*p*p*rho*rho*T*d);
 for(let p=am0;p<am;p+=300n){
   const P=min(am,p+300n),Whi=cut-a0-p;
   for(let x=U0;x<Whi;x+=1000n) {
      const X=min(x+1000n,Whi),O=oo(x,X)[1],R=rr(x,X),rt=rr(Theta-X,Theta-x),ot=oo(Theta-X,Theta-x);
      const j1=max(0n,ce(O*rt[1]-R[0]*ot[0],T)), j2=ce(O*rt[1]+R[1]*ot[1],T);
      for(let q=a;q<cut-x-p;q+=500n){
        const Q=min(cut-x-p,q+500n),remain=cut-x-q;
        if(remain<p)continue;
        Pm[0]+=tick(j1,p,P,q,Q,x,X,E-q-p,E-q);
        Pm[1]+=tick(j1,p,P,q,Q,x,X,remain-p,p);
        if(remain>=2n*p){
          Pm[2]+=tick(j2,p,P,q,Q,x,X,remain-2n*p,p);
          Pm[3]+=tick(j2,p,P,q,Q,x,X,(remain-2n*p)**2n,4n*p*p);
        }
        N++;
      }
   }
 }
 return [Pm,Pm.reduce((a,b)=>a+b,0n),N];
}
text(Amax.toString());
const am=157330n, [B,Giant,N]=cBase(am),[C,r]=cUnit(am),[d,D,s]=cNonUnit(am);
const gross=B+C+D,Net=gross-Giant;
const receipt=[am,B,C,...d,D,Giant,gross,Net,N,r,s].map(String);
if(receipt.join(',')!=='157330,3294148466890704612613710,582144997737281029473875,112159706025746383935104,30560420015689437949127,348225874164212770824,19466902870246399954,143087818818470281055009,955147506882303609408719,4019381283446455923142594,3064233776564152313733875,47042,17334,482925')throw Error('whole non-a exact receipt mismatch');
const q46=741931376238136700579389n, old=-489605948682651155537357457617n, oldUn=330357891393242144224315942383n;
const final=[old+100000n*Net,old+100000n*(Net+q46),oldUn+100000n*Net,oldUn+100000n*(Net+q46)].map(String);
text(receipt);text(final);
}
console.log('True global complementary B_Y - B_a replacement');
{
const T=10n**25n,E=1000000n,J=20000n,jn=Number(J),rho=48000n,U=249825n;
const min=(...q)=>q.reduce((a,b)=>a<b?a:b),max=(...q)=>q.reduce((a,b)=>a>b?a:b),fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[];
const pad=ce(T,4n*J**3n);
for(let i=0;i<=18*jn;i++){const z=BigInt(i);
 Ru[i]=i<=jn?T:ce(Su[i]-Su[i-jn],z);
 Rl[i]=i<=jn?T:max(0n,fl(Sl[i]-Sl[i-jn+1],z-1n));
 Su[i+1]=Su[i]+Ru[i];Sl[i+1]=Sl[i]+Rl[i];
 Bu[i]=i<=2*jn?T:Bu[i-1]+ce(Bu[i-jn-1],2n*(z-J-1n))+ce(Bu[i-jn],2n*(z-J))+pad;
 Bl[i]=i<=2*jn?T:Bl[i-1]+fl(Bl[i-jn-1],2n*(z-J-1n))+fl(Bl[i-jn],2n*(z-J))-pad;
}
function rr(l,u){
 if(l<rho || u<l)throw Error('R range');
 return [fl(Rl[Number(ce((u-rho)*J,rho))]*rho,u),ce(Ru[Number(fl((l-rho)*J,rho))]*rho,l)];
}
function oo(l,u){
 if(l<rho || u<l)throw Error('O range');
 return [fl(Bl[Number(fl(l*J,rho))]*rho,u),ce(Bu[Number(ce(u*J,rho))]*rho,l)];
}
const h=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;

const a=157330n,a0=157320n,b=200000n,am0=48000n,Theta=499650n,K=999500n,W=330000n,U0=249825n,cut=530000n;
const ceq=T,cl=56145948356687n*T/10n**14n,cu=56145948356690n*T/10n**14n,cu2=ce(cu*cu,T);
const delta=ce((E-W)*Ru[Number(fl(W*J,rho))],E);
let massU=T;const rough=[];
for(let t=rho;t<W;t+=250n){const tt=min(W,t+250n);const z=ce((E-t)*(tt-t)*oo(t,tt)[1],E*rho);massU+=z;rough.push([t,tt,z]);}
function other(lo,den){
  if(lo<2n*den)return 0n;
  const k=Number(fl(lo*J,den));
  const lowerO=fl(Bl[k]*den,lo);
  const upR=ce(Ru[Number(fl((lo-den)*J,den))]*den,lo);
  // f=O-R is monotone; using downward enclosure at exact ratio lo/den.
  return max(0n,lowerO-upR);
}


const D=499650n;let U0n=0n,L0n=0n,Ly=0n,Ua=0n,Aprice=0n,C=0n;
const cc=cu;
for(let y=a;y<b;y+=25n) {
 const Y=min(b,y+25n);
 const newT=min(598000n,fl(E+y,2n),fl(32n*E-34n*Y,39n),fl(57n*E-96n*Y,64n))-10n;
 if(newT<=2n*Y || newT-Y<=2n*a || newT-y>=3n*a)throw Error('WZS upper actual branch');
 const flo=other(D-Y,rho);
 const Zlo=fl((E-Y)*rho,a),Zhi=ce((E-y)*rho,a);
 const aB=oo(Zlo,Zhi)[0], yB=oo(E-Y,E-y)[1];
 const IY=ce(E*yB,rho),IA=fl(E*aB,a),Lprime=fl(E*flo,rho);
 const UPrough=ce(2n*E*T,newT-Y);
 const c0=max(0n,ce((IY-IA)*100352n,100000n)-Lprime+UPrough);
 C+=ce(c0*h(Y)*(Y-y),E**5n*y);
 Aprice+=ce(ce((IY-IA)*100352n,100000n)*h(Y)*(Y-y),E**5n*y);
 Ly+=fl(Lprime*h(y)*(Y-y),E**5n*Y);
 Ua+=ce(UPrough*h(Y)*(Y-y),E**5n*y);
}
const rows=[Aprice,Ly,Ua,C].map(String);if(rows.join(',')!=='9735674957088019195281903,13955147801966793842278404,5823818193664573755543761,1599839833398995490258076')throw Error('WZS complement receipt mismatch');text(rows);
const otherCost=582144997737281029473875n+143087818818470281055009n, giant=955147506882303609408719n,q46=741931376238136700579389n;
const netZ=C+otherCost-giant, old=-489605948682651155537357457617n;
text([C+otherCost,netZ,old+100000n*netZ,old+100000n*(netZ+q46),330357891393242144224315942383n+100000n*(netZ+q46)].map(String));
}
