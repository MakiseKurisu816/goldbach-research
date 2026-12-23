
"use strict";
const T=10n**26n,E=1000000n,U=249825n,D=499640n,Cut=498000n,H=333334n;
const ce=(a,b)=>a>=0n?(a+b-1n)/b:-((-a)/b),fl=(a,b)=>-ce(-a,b);
const mn=(a,b)=>a<b?a:b;
function grid(b,e,step,g=[]){let out=[];while(b<e){let q=mn(b+step,e);for(const x of g)if(b<x&&x<q)q=x;out.push([b,q]);b=q;}return out;}
const z2=x=>5n*(E-2n*x)**3n*E**2n-3n*(E-2n*x)**5n;
const Cc=(x,q)=>q(T*z2(x),2n*E**5n);
const f2lo=[0n,0n],I2=[0n,0n],B2=[0n,0n],I3=[0n,0n],B3=[0n,0n];

const Xs=grid(200000n,H,100n,[U]),Ys=grid(200000n,400000n,100n,[U]);let cells=0;
const E0=334200n,E1=447700n,Q1=333700n,DD=548000n;
const VS=[[],[]],Ilo=[0n,0n],Iup=[0n,0n];
for(const [x,X] of grid(200000n,500000n,100n,[U,Cut,Q1,E0,E1])){
 const pos=x<U;
 const Hu=pos?T-Cc(X,fl)-fl(T*x,E):Cc(x,ce);
 const Hl=pos?T-Cc(x,ce)-ce(T*X,E):Cc(X,fl);
 const i=pos?0:1;
 const I=ce(Hu*(X-x)*E,x*(E-X)),L=fl(Hl*(X-x)*E,X*(E-x));
 I2[i]+=I;Ilo[i]+=L;Iup[i]+=I;
 if(X<=Cut){
  const B=ce(Hu*(X-x)*2n*E,x*(D-X));
  const Q=X<=Q1?ce(Hu*(X-x)*2n*E,x*(DD-X)):B;
  const e=x>=E0&&X<=E1;
  VS[i].push([e?0n:I,e?I:0n,B,Q]);
 }
}
for(const [x,X] of Xs){
 const pos=x<U,i=pos?0:1;
 let sup;
 if(pos){
  const top=E-x-U,lo=E-X-U;
  const s=E*E-2n*(x*x+U*U+lo*lo);
  sup=ce(T*60n*X*U*top*s,E**5n)+ce(T*top,E);
 }else{
  const z=E-2n*X,s=E*E-2n*(2n*X*X+(E-2n*x)**2n);
  sup=T-fl(T*60n*x*x*z*s,E**5n);
 }
 const B=ce(sup*(X-x)*2n*E,x*(D-X));
 const Q=X<=Q1?ce(sup*(X-x)*2n*E,x*(DD-X)):B;
 let el=0n,ne=0n;
 for(const [y,Y]of Ys){
  if(Y<=x)continue;
  if(x+2n*y>=E)break;
  const z=E-X-Y,Z=E-x-y;
  const Cu=ce(60n*T*(E*E-2n*(x*x+y*y+z*z)),E*E);
  const Cl=fl(60n*T*(E*E-2n*(X*X+Y*Y+Z*Z)),E*E);
  const A=pos?(y<U?Cu+ce(T*E*E,x*y):Cu-fl(T*E*E,Y*Z)):
                 ce(T*E**3n,x*y*z)-Cl;
  const L=pos?(y<U?Cl+fl(T*E*E,X*Y):Cl-ce(T*E*E,y*z)):
                 fl(T*E**3n,X*Y*Z)-Cu;
  if(A>0n){
    const I=ce(A*(X-x)*(Y-y),E*E);
    if(z>=E0&&Z<=E1)el+=I;else ne+=I;
  }
  if(L>0n&&X<=y&&X+2n*Y<=E)Ilo[i]+=fl(L*(X-x)*(Y-y),E*E);
  cells++;
 }
 I3[i]+=el+ne;Iup[i]+=el+ne;VS[i].push([ne,el,B,Q]);
}
const bound=(i,j,newer)=>{
 let s=0n;
 for(const [a,b,c,d0]of VS[i])for(const[e,f,g,h0]of VS[j]){
  const d=newer?d0:c,h=newer?h0:g;
  s+=ce(mn(c*e+d*f,g*a+h*b),T);
 }
 return s;
};
const tiny=56n*T/10n**8n;
const NN0=bound(0,0,false)+bound(1,1,false)+2n*tiny;
const NN=bound(0,0,true)+bound(1,1,true)+2n*tiny;
const NC0=2n*bound(0,1,false)+2n*tiny;
const NC=2n*bound(0,1,true)+3n*tiny;
const out=ce((21994462165367486205622221n*10n-99648n*T/100000n)*Iup[0],T)
        -fl((17716322952833621151382084n*10n-100352n*T/100000n)*Ilo[1],T)+876n*T/10n**8n;
const DL=7822275982587098491775482n*10n;
const z=[...Ilo,...Iup, ...I2,...I3,BigInt(cells),NN0,NN,NC0,NC,out,DL-NN,DL-out,DL-2n*out-NC].map(String);
if(z.join(',')!=='22634451455002292714192864,13429231599959274444705671,22711944400962584453714384,13499365980755345885506740,12385674685250744973438357,8488842827431297679411881,10326269715711839480276027,5010523153324048206094859,1336419,50610411699673481596780708,47605201921269528446419429,45046723292616558563196674,41724326336692066549981172,17007419918082376134264721,30617557904601456471335391,61215339907788608783490099,2483593653014166099244206')throw Error('cubic actual native coupling director');
console.log(JSON.stringify(z));
