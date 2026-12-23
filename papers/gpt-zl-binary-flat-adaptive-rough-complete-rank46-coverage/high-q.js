// Authors GPT and ZL. Both exact high-q angular options.
const text=(...x)=>console.log(...x);
console.log('Baseline positive envelope');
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


const rho=48000n,U=249825n,K0=530000n,lom=200000n,md=250000n,wh=50n,xh=50n;
const f=j=>j>1n?j*f(j-1n):1n;
function boundR(w,W,r,D){
 let p=0n;
 for(let x=U;x<K0-w;){
   const X=min(x+xh,K0-w);
   const v=sum(mul(rr(x,X,rho),oo(D-X,D-x,rho)),mul(oo(x,X,rho),rr(D-X,D-x,rho)));
   p+=ce(max(0n,v[1])*(E-x)*(X-x),rho**2n);
   x=X;
 }
 return p;
}
let combined=0n,oldCombined=0n;
for(let r=4n;r<=6n;r++){
 let acc=[0n,0n],old=[0n,0n],n=0n,n2=0n,loD=1000000n,hiD=0n;
 const qmax=min(K0-U,E-(r-1n)*a);
 for(let w=lom;w<qmax;){
  let W=min(qmax,w+wh);if(w<md&&W>md)W=md;
  const k=w<md?0:1;
  const w1=w+a,w2=ce(E+(r-2n)*W,r-1n);
  let D=Th;
  if(w1>=334000n&&w2<=498000n){
    D=max(Th,min(997800n-w2,355000n+fl(3n*w1,5n)));
  }
  const d0=boundR(w,W,r,Th),de=D>Th?min(d0,boundR(w,W,r,D)):d0;
  const m=ce(T*h2(W)*(W-w)*(E-w-(r-1n)*a)**(r-2n),2n*E**5n*w*f(r-1n)*f(r-2n)*a**(r-2n)*max(a,E-W-(r-2n)*a));
  // m is score density times angular width: h2/(2E^5), width ratio (W-w)/w,
  // simplex mass ratio ((E-w-(r-1)a)/a)^(r-2) * E/(E-W-(r-2)a).
  const mm=m*E; // directed scale; integer before multiply is outward.
  acc[k]+=ce(de*mm,T);old[k]+=ce(d0*mm,T);
  n++;if(D>Th){n2++;loD=min(loD,D);hiD=max(hiD,D);}
  w=W;
 }
 const so=acc[0]+acc[1],oo0=old[0]+old[1];combined+=so;oldCombined+=oo0;
 text([r.toString(),acc.map(String),so.toString(),oo0.toString(),[n,n2,loD,hiD].map(String)]);
}
text([combined,oldCombined].map(String));

}
console.log('Refined actual rank-four envelope');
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


const rho=48000n,U=249825n,K0=530000n,lom=200000n,md=250000n,wh=50n,xh=50n;
const f=j=>j>1n?j*f(j-1n):1n;
function boundR(w,W,r,D){
 let p=0n;
 for(let x=U;x<K0-w;){
   const X=min(x+xh,K0-w);
   const v=sum(mul(rr(x,X,rho),oo(D-X,D-x,rho)),mul(oo(x,X,rho),rr(D-X,D-x,rho)));
   p+=ce(max(0n,v[1])*(E-x)*(X-x),rho**2n);
   x=X;
 }
 return p;
}

const memoLog=new Map();
function logUpper(z){
 if(z<=a)return 0n;
 if(memoLog.has(z))return memoLog.get(z);
 const u=z-a,v=z+a;
 let Q=0n;for(let j=1n;j<=17n;j+=2n)Q+=ce(2n*T*u**j,j*v**j);
 Q+=ce(2n*T*u**19n,19n*v**17n*(v*v-u*u));
 memoLog.set(z,Q);return Q;
}
function rank4Angular(w,W){
 let F=0n;
 for(let x=a;x<E-w-2n*a;){
   const X=min(E-w-2n*a,x+1000n);
   const l=logUpper(E-w-x-a), den=max(2n*a,E-W-X);
   F+=ce(l*(X-x)*E,3n*x*den);
   x=X;
 }
 return ce(F*h2(W)*(W-w),2n*E**5n*w);
}
let combined=0n,oldCombined=0n;
for(let r=4n;r<=6n;r++){
 let acc=[0n,0n],old=[0n,0n],n=0n,n2=0n,loD=1000000n,hiD=0n;
 const qmax=min(K0-U,E-(r-1n)*a);
 for(let w=lom;w<qmax;){
  let W=min(qmax,w+wh);if(w<md&&W>md)W=md;
  const k=w<md?0:1;
  const w1=w+a,w2=ce(E+(r-2n)*W,r-1n);
  let D=Th;
  if(w1>=334000n&&w2<=498000n){
    D=max(Th,min(997800n-w2,355000n+fl(3n*w1,5n)));
  }
  const d0=boundR(w,W,r,Th),de=D>Th?min(d0,boundR(w,W,r,D)):d0;
  const m=ce(T*h2(W)*(W-w)*(E-w-(r-1n)*a)**(r-2n),2n*E**5n*w*f(r-1n)*f(r-2n)*a**(r-2n)*max(a,E-W-(r-2n)*a));
  // m is score density times angular width: h2/(2E^5), width ratio (W-w)/w,
  // simplex mass ratio ((E-w-(r-1)a)/a)^(r-2) * E/(E-W-(r-2)a).
  const mm=r===4n?min(m*E,rank4Angular(w,W)):m*E;
  acc[k]+=ce(de*mm,T);old[k]+=ce(d0*mm,T);
  n++;if(D>Th){n2++;loD=min(loD,D);hiD=max(hiD,D);}
  w=W;
 }
 const so=acc[0]+acc[1],oo0=old[0]+old[1];combined+=so;oldCombined+=oo0;
 text([r.toString(),acc.map(String),so.toString(),oo0.toString(),[n,n2,loD,hiD].map(String)]);
}
text([combined,oldCombined].map(String));

}
