
const T=10n**25n,E=1000000n,J=20000n,jn=Number(J),rho=48000n,U=249825n;
const min=(...q)=>q.reduce((a,b)=>a<b?a:b),max=(...q)=>q.reduce((a,b)=>a>b?a:b),fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const Rl=[],Ru=[],Sl=[0n],Su=[0n],Bl=[],Bu=[];
const pad=ce(T,4n*J**3n);
for(let i=0;i<=13*jn;i++){const z=BigInt(i);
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

const a=157330n, b=200000n, D=499650n,STEP=100n;
const h=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
let V=0n,L=0n,m=0;
for(let q=a;q<b;q+=STEP){
 const Q=min(q+STEP,b);
 for(let x=rho;x<U;x+=STEP){
   const X=min(x+STEP,U);
   // Twice the actual exponent interval to avoid a half-microangle.
   const lod=fl(2n*(D-Q)-X,2n),hid=ce(2n*(D-q)-x,2n);
   const R=rr(lod,hid),O=oo(lod,hid);
   V+=ce(h(Q)*(Q-q)*(X-x)*(O[1]+R[1]),E**4n*q*(E-X)*rho);
   L+=fl(h(q)*(Q-q)*(X-x)*max(0n,O[0]-R[1]),E**4n*Q*(E-x)*rho);
   m++;
 }
}
if(V!==3344750888949456195207496n || L!==3306402483036504098444246n || m!==862113)throw Error('real giant receipt mismatch');
console.log([V,L,m].map(String));

const total=-511481902369402172192914557617n+V*100000n;
if(total!==-177006813474456552672164957617n)throw Error('one-marker combined mismatch');
console.log(String(total));
