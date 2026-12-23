// Exact arithmetic replay for the fixed-even native product-wall calibration.
// Authors: GPT and ZL. Node.js with BigInt; no external packages.
const text = (...x) => console.log(...x);
const receipts = {};

console.log("Self-contained crude angular mass enclosure");
{
const E=1000000n,T=10n**25n,a=157330n,up=(v,d)=>(v+d-1n)/d,min=(x,y)=>x<y?x:y,max=(x,y)=>x>y?x:y;
function F(x){return 30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;}
let l2=0n,h2=0n,l3=0n,h3=0n;
for(let x=a;x<500000n;x+=20n){const X=min(x+20n,500000n),d=X-x;l2+=T*F(x)*d/(E**4n*X*(E-X));h2+=up(T*F(X)*d,E**4n*x*(E-x));}
for(let x=a;3n*x<E;x+=100n){
 const X=min(x+100n,up(E,3n));
 for(let y=x;2n*y+x<E;y+=100n){
  const Y=min(y+100n,up(E-x,2n)),z=E-X-Y,Z=E-x-y;
  const I=max(0n,E**2n-2n*(x*x+y*y+z*z));
  h3+=up(60n*T*I*(X-x)*(Y-y),E**4n);
  if(y<X||z<Y)continue;
  const J=max(0n,E**2n-2n*(X*X+Y*Y+Z*Z));
  l3+=60n*T*J*(X-x)*(Y-y)/E**4n;
 }
}
console.log([l2,h2,l3,h3,l2+l3,h2+h3].map(String));
}

console.log("Midpoint left-minus-center bracket, 10^30 ticks");
{
const T=10n**30n,E=1000000n,J=10000n,Jn=Number(J),Theta=499650n,ce=(a,b)=>(a+b-1n)/b;
const d=[],P=[0n],B=[];
for(let i=0;i<=13*Jn;i++){
 let k=BigInt(i);
 d[i]=i<=Jn?T:ce(P[i]-P[i-Jn],k);
 P[i+1]=P[i]+d[i];
 B[i]=i<=2*Jn?T:B[i-1]+ce(B[i-Jn],k-J-1n);
}
for(const rho of [48000n]){
 const den=2n*rho*J,t=2n*Theta*J,lo0=Theta*J,hi0=2n*(Theta-rho)*J,step=2n*rho;
 let A=ce(d[Number((t-den)*J/den)]*den,t),integral=0n,debit=0n,n=0;
 for(let v=lo0;v<hi0;){
  let k=(v/step+1n)*step,w=k<hi0?k:hi0;
  let rr=d[Number((v-den)*J/den)],bb=B[Number(ce((t-v)*J,den))];
  const piece=ce((w-v)*den*rr*bb,v*(t-w)*T);integral+=piece;debit+=ce(piece*(2n*rho*w-Theta*den),den);
  v=w;n++;
 }
 const total=ce(1685n*(2n*E-Theta)*(A+integral),1000n*rho);
 const lower=ce(1685n*(Theta*A+debit),1000n*rho);receipts.midpoint=total; text([rho.toString(),n,A.toString(),integral.toString(),total.toString(),lower.toString()]);
}
}

console.log("Two DHR width nodes, 10^29 ticks");
{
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
for(const s of [114500n,97800n]){
 const i=Number(s*J/10000n);
 text([s.toString(),F[i].map(String),G[i].map(String),Z[i].toString()]);
}
}

console.log("Whole right-low bracket, 10^25 ticks");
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

for(const [rho,eps] of [[48000n,621n]]){
 const xd=2n*rho*J,xend=Th*J,step=50n*2n*rho;
 const i=Number(fl(xend*J,xd)),j=Number(ce(xend*J,xd));
 const tail=[fl(Sl[15*jn+1]-Sl[j+1],J),ce(Su[15*jn]-Su[i],J)+ce(16n*Ru[15*jn],15n)];
 const S=sub(int([Rl[j],Ru[i]],2n*E-Th,2n*E),int(tail,rho,E));
 const drift=int(mul(c2,S),E**2n,rho**2n);
 let total=[0n,0n],unsigned=T;
 for(let z=xd;z<xend;){
   const w0=min((z/step+1n)*step,xend);
   const U=ce((E*xd-rho*z)*T,E*xd);
   unsigned+=int(mul([U,U],oo(z,w0,xd)),w0-z,xd)[1];z=w0;
 }
 const Deb=ce(ce(unsigned*c2[1],T)*E**2n*eps,rho**2n*1000000000n);
 for(let y=a;y<end;){
   const Y=min(y+100n,end),sp=[Th-Y,Th-y,rho];
   const mid=sub(int(sub(oo(...sp),c),E,rho),drift);
   const width=ce(rr(...sp)[1]*E,rho)+Deb;
   const signed=[mid[0]-width,mid[1]+width];
   const h=[fl(T*E*h2(y),2n*E**5n*Y),ce(T*E*h2(Y),2n*E**5n*y)];
   total=sum(total,int(mul(signed,h),Y-y,E));y=Y;
 }
 receipts.lowRight=total[1]; text([rho.toString(),eps.toString(),unsigned.toString(),Deb.toString(),total.map(String)]);
}
}

console.log("True retained product-wall bracket, 10^25 ticks");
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

const cases=[[48000n,530000n,4110n]];
const k=(a,b)=>[fl(T*E*h2(a),2n*E**5n*b),ce(T*E*h2(b),2n*E**5n*a)];
const Z=249825n,ymin=200000n;
for(const [rho,cap,eps] of cases){
 let m=[0n,0n],W=0n,count=0,least=10n*T;
 for(let y=ymin;y<cap-Z;){
   const Y=min(y+100n,cap-Z);
   let P=k(y,Y),Unsigned=P[1];
   for(let alpha=a;alpha<Y-rho;){
     let A=min(alpha+100n,Y-rho);
     if(alpha<y-rho&&A>y-rho&&y-rho>alpha)A=y-rho;
     const l=max(rho,y-A),u=Y-alpha;
     const qhi=ce((E-alpha-l)*T,E-alpha),qlo=fl((E-A-u)*T,E-A);
     const pref=k(alpha,A),dw=A-alpha;
     const RR=rr(l,u,rho),OO=oo(l,u,rho);
     const rdebit=int(mul(mul(pref,[qlo,qhi]),RR),dw,rho);
     P[0]-=rdebit[1];if(A<=y-rho)P[1]-=rdebit[0];
     Unsigned+=int(mul(mul(pref,[qlo,qhi]),OO),dw,rho)[1];
     alpha=A;
   }
   if(P[0]<=0n)throw Error("right signed angular density not certified");
   least=min(least,P[0]);
   let Ls=[0n,0n],Lu=0n;
   for(let x=Z;x<cap-y;){
     let X=min(x+100n,cap-y);
     if(x<cap-Y&&X>cap-Y&&cap-Y>x)X=cap-Y;
     const step=X-x,q=[fl((E-X)*T,E),ce((E-x)*T,E)];
     const ds=int(mul(q,rr(x,X,rho)),step,rho);
     if(X<=cap-Y)Ls[0]+=ds[0];Ls[1]+=ds[1];
     Lu+=int(mul(q,oo(x,X,rho)),step,rho)[1];
     x=X;
   }
   m=sum(m,int(mul(P,Ls),Y-y,E));
   W+=int(mul([Unsigned,Unsigned],[Lu,Lu]),Y-y,E)[1];
   y=Y;count++;
 }
 m=int(mul(m,c2),E**2n,rho**2n);
 const width=ce(ce(W*c2[1],T)*E**2n*eps,rho**2n*100000000n);
 receipts.wall=-m[0]+width; text([rho.toString(),cap.toString(),eps.toString(),count,least.toString(),m.map(String),width.toString(),[-m[1]-width,-m[0]+width].map(String)]);
}
}

console.log("Improved AH debit, 10^25 ticks");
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


const rho=48000n,ucap=249825n,WSTEP=1000n,XSTEP=1500n;
const formR=[[1n,0n,0n],[0n,1n,2n],[1n,5n,2n],[16n,73n,39n]];
let G2=0n,G3=0n,selected=0n,add3=0n;
function caps(w,W,D,x,ix){
 const L=[w-670n,995120n-2n*W,1990570n-218750n-W,16n*1990570n-23n*W];
 const [i,j]=[0,1,2].filter(k=>k!==ix);
 let l=15n,u=D-x-15n;
 for(let k=0;k<4;k++){
  const row=formR[k],m=row[i]-row[j],a=L[k]-row[ix]*x-row[j]*(D-x);
  if(m===0n){if(a<0n)return null;}
  else if(m>0n)u=min(u,fl(a,m));
  else l=max(l,ce(-a,-m));
 }
 if(l>u)return null;
 const eff=(l+u)/2n,A=[];
 A[ix]=x;A[i]=eff;A[j]=D-x-eff;
 for(let k=0;k<4;k++)if(A.reduce((s,v,j)=>s+v*formR[k][j],0n)>L[k])throw Error("wall");
 return A;
}
function choose(w,W,x,X,D){
 if(D+250n+W>999900n)return false;
 if(w>=334000n&&W<=498000n){
  const A=w-280n,S=D-A;
  if(A-X>=15n&&S>=15n&&2n*W+S<998360n
   &&218750n+W+A+5n*S<1996750n&&23n*W+16n*A+73n*S<16n*1996750n)
   return true;
 }
 if(3n*W>E)return false;
 return [2,0,1].some(ix=>caps(w,W,D,x,ix)&&caps(w,W,D,X,ix));
}
const lv=[];
for(let D=501000n;D<=590000n;D+=3000n)lv.push(D);
const ugrid=[];
for(let x=rho;x<ucap;x+=XSTEP)ugrid.push([x,min(ucap,x+XSTEP)]);
const wgrid=[];
for(let w=a;w<500000n;w+=WSTEP)wgrid.push([w,min(500000n,w+WSTEP)]);
function source2(w,W){return fl(T*h2(w)*(W-w),2n*E**4n*W*(E-W));}
const windex=(l,u)=>[Number(fl(l-a,WSTEP)),Number(ce(u-a,WSTEP)-1n)];
let h3=[];
for(let x=a;3n*x<E;x+=1000n){
 const X=min(x+1000n,E/3n);
 for(let y=X;2n*y+X<E;y+=1000n){
  const Y=min(y+1000n,fl(E-X,2n)),z=E-X-Y,Z=E-x-y;
  if(z<Y||Y<=y)continue;
  const N=E*E-2n*(X*X+Y*Y+Z*Z);
  if(N<=0n)continue;
  const m=fl(60n*T*N*(X-x)*(Y-y),E**4n);
  const k=[[x,X],[y,Y],[z,Z]].filter(([l,u])=>l>=a&&u<=500000n).map(([l,u])=>windex(l,u));
  h3.push([m,k]);
 }
}
const source2grid=wgrid.map(([w,W])=>source2(w,W));
let positive=0;
for(const [x,X] of ugrid){
 const oldR=rr(Th-X,Th-x,rho), oldO=oo(Th-X,Th-x,rho), rx=rr(x,X,rho), ox=oo(x,X,rho);
 const gains=[0n];
 for(const D of lv){
  const newR=rr(D-X,D-x,rho),newO=oo(D-X,D-x,rho);
  const debit=sub(mul(ox,[max(0n,oldR[0]-newR[1]),max(0n,oldR[1]-newR[0])]),mul(rx,sub(oldO,newO)));
  gains.push(debit[0]>0n?fl(debit[0]*(E-X)*(X-x),rho**2n):0n);
 }
 const ds=[];
 for(let j=0;j<wgrid.length;j++){
  const [w,W]=wgrid[j];let best=0;
  for(let i=lv.length-1;i>=0;i--){
   if (!gains[i+1]||!choose(w,W,x,X,lv[i]))continue;
   if(gains[i+1]>gains[best])best=i+1;
  }
  ds.push(best);
  if(best){G2+=fl(gains[best]*source2grid[j],T);selected++;}
 }
 for(const [m,li] of h3){
  let best=0n;
  for(const [l,u] of li){
   let cand=10n*T;
   for(let j=l;j<=u;j++)cand=min(cand,gains[ds[j]??0]);
   best=max(best,cand);
  }
  if(best){G3+=fl(best*m,T);add3++;}
 }
}
receipts.ah=G2+G3; text([G2,G3,G2+G3,selected,add3,BigInt(h3.length)].map(String));
}

console.log("Whole real one-small-prime selected bank, 10^24 ticks");
{
const E=1000000n,Q=10n**24n,U=249825n,step=100n,sig=250n;
const min=(...a)=>a.reduce((x,y)=>x<y?x:y);
const F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
let a2=0n,a3=0n,count=0,largest=0n,lastMark=0n;
for(let u=280200n;u<404000n;u+=step){
 const u1=u+step,A=u-670n;
 let l=0n;
 for(let b=48200n;b<95000n;b+=step){
  const B=b+step;
  const d=min(995450n-2n*u1-2n*B+A-sig,
    (1990900n-218750n-u1+4n*A-2n*B-sig)/5n,
    (16n*(1990900n-sig)-23n*u1+57n*A-39n*B)/73n,
    E-u1-B-sig)-30n;
  if(d<2n*U+100n)continue;
  let z=0n,w=d-2n*U;
  for(let j=1n;j<=15n;j+=2n)z+=2n*Q*w**j/(j*d**j);
  l+=2n*z*step/d;
  count++;if(d>largest)largest=d;if(B>lastMark)lastMark=B;
 }
 a2+=l*F(u)*step/(E**4n*u1*(E-u1));
 if(3n*u1<E){
  const y=(E-u1+1n)/2n,z=E-2n*u,W=(E-3n*u1)/2n;
  const v=E*E-2n*(u1*u1+y*y+z*z);
  if(v>0n)a3+=l*60n*v*step*W/E**4n;
 }
}
receipts.first=a2+a3; console.log([count,largest,lastMark,a2,a3,a2+a3].map(String));
}

console.log("Additional actual signed high-u band, 10^25 ticks");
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


const rho=48000n,ucap=291000n,WSTEP=1000n,XSTEP=1500n;
const formR=[[1n,0n,0n],[0n,1n,2n],[1n,5n,2n],[16n,73n,39n]];
let G2=0n,G3=0n,selected=0n,add3=0n;
function caps(w,W,D,x,ix){
 const L=[w-670n,995120n-2n*W,1990570n-218750n-W,16n*1990570n-23n*W];
 const [i,j]=[0,1,2].filter(k=>k!==ix);
 let l=15n,u=D-x-15n;
 for(let k=0;k<4;k++){
  const row=formR[k],m=row[i]-row[j],a=L[k]-row[ix]*x-row[j]*(D-x);
  if(m===0n){if(a<0n)return null;}
  else if(m>0n)u=min(u,fl(a,m));
  else l=max(l,ce(-a,-m));
 }
 if(l>u)return null;
 const eff=(l+u)/2n,A=[];
 A[ix]=x;A[i]=eff;A[j]=D-x-eff;
 for(let k=0;k<4;k++)if(A.reduce((s,v,j)=>s+v*formR[k][j],0n)>L[k])throw Error("wall");
 return A;
}
function choose(w,W,x,X,D){
 if(D+250n+W>999900n)return false;
 if(w>=334000n&&W<=498000n){
  const A=w-280n,S=D-A;
  if(A-X>=15n&&S>=15n&&2n*W+S<998360n
   &&218750n+W+A+5n*S<1996750n&&23n*W+16n*A+73n*S<16n*1996750n)
   return true;
 }
 if(3n*W>E)return false;
 return [2,0,1].some(ix=>caps(w,W,D,x,ix)&&caps(w,W,D,X,ix));
}
const lv=[];
for(let D=501000n;D<=590000n;D+=3000n)lv.push(D);
const ugrid=[];
for(let x=249825n;x<ucap;x+=XSTEP)ugrid.push([x,min(ucap,x+XSTEP)]);
const wgrid=[];
for(let w=a;w<500000n;w+=WSTEP)wgrid.push([w,min(500000n,w+WSTEP)]);
function source2(w,W){return fl(T*h2(w)*(W-w),2n*E**4n*W*(E-W));}
const windex=(l,u)=>[Number(fl(l-a,WSTEP)),Number(ce(u-a,WSTEP)-1n)];
let h3=[];
for(let x=a;3n*x<E&&x<280200n;x+=1000n){
 const X=min(x+1000n,E/3n,280200n);
 for(let y=X;2n*y+X<E;y+=1000n){
  const Y=min(y+1000n,fl(E-X,2n)),z=E-X-Y,Z=E-x-y;
  if(z<Y||Y<=y)continue;
  const N=E*E-2n*(X*X+Y*Y+Z*Z);
  if(N<=0n)continue;
  const m=fl(60n*T*N*(X-x)*(Y-y),E**4n);
  const k=[[x,X],[y,Y],[z,Z]].filter(([l,u])=>l>=a&&u<=500000n).map(([l,u])=>windex(l,u));
  h3.push([m,k]);
 }
}
const source2grid=wgrid.map(([w,W])=>w>=404000n?source2(w,W):0n);
let positive=0;
for(const [x,X] of ugrid){
 const oldR=rr(Th-X,Th-x,rho), oldO=oo(Th-X,Th-x,rho), rx=rr(x,X,rho), ox=oo(x,X,rho);
 const gains=[0n];
 for(const D of lv){
  const newR=rr(D-X,D-x,rho),newO=oo(D-X,D-x,rho);
  const debit=sub(mul(rx,newO),mul(ox,newR));
  if(D<=2n*X){gains.push(0n);continue;}
  gains.push(debit[0]>0n?fl(debit[0]*(E-X)*(X-x),rho**2n):0n);
 }
 const ds=[];
 for(let j=0;j<wgrid.length;j++){
  const [w,W]=wgrid[j];let best=0;
  for(let i=lv.length-1;i>=0;i--){
   if (!gains[i+1]||!choose(w,W,x,X,lv[i]))continue;
   if(gains[i+1]>gains[best])best=i+1;
  }
  ds.push(best);
  if(best&&source2grid[j]){G2+=fl(gains[best]*source2grid[j],T);selected++;}
 }
 for(const [m,li] of h3){
  let best=0n;
  for(const [l,u] of li){
   let cand=10n*T;
   for(let j=l;j<=u;j++)cand=min(cand,gains[ds[j]??0]);
   best=max(best,cand);
  }
  if(best){G3+=fl(best*m,T);add3++;}
 }
}
receipts.second=G2+G3; text([G2,G3,G2+G3,selected,add3,BigInt(h3.length)].map(String));
}

console.log("Final same-ledger scalar upper, 10^30 ticks");
{
const prior=receipts.midpoint+(receipts.lowRight+receipts.wall)*100000n, ah=receipts.ah*100000n;
const first=receipts.first*1000000n,second=receipts.second*100000n;
const rem=prior-ah, result=rem-first-second;
if(rem!==-734405101864187826975057617n || result!==-4117197501703475296433657617n) throw Error("tick mismatch");
console.log([rem,result].map(String));
}
