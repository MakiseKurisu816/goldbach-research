"use strict";
const text = x => console.log(JSON.stringify(x));
{

const E=1000000n,T=10n**25n,a=157330n,c=226610n,b=200000n,t=830000n,delta=170000n,K=3391366285n;
const B=37177559118036357163075130n;
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b,fac=n=>n<2n?1n:n*fac(n-1n);
const h=w=>30n*w*w*E**3n-100n*w**3n*E**2n+120n*w**4n*E-48n*w**5n;
const m=(x,ex)=> x<b || (x===b&&!ex) ? t*E**4n : x>c ? 0n : max(0n,E**5n-h(x)-delta*E**4n);
const mR=x=>m(x,false);
function logUpper(z){
 if(z<=a)return 0n;
 const u=z-a,v=z+a;
 let Q=0n;for(let j=1n;j<=19n;j+=2n)Q+=ce(2n*T*u**j,j*v**j);
 return Q+ce(2n*T*u**21n,21n*v**19n*(v*v-u*u));
}
let j2=0n,j3=0n;
for(let w=a;w<b;w+=50n){
 const W=min(b,w+50n),t0=E-W;
 j2+=ce(T*h(W)*(W-w),E**4n*w*(E-w));
 j3+=ce(logUpper(E-w-a)*h(W)*(W-w),E**4n*w*t0);
}

const h3=1111135889310791466500000n;
const lowThree=ce(100352n*(j3-h3),100000n);
text([j2,j3,h3,lowThree].map(String));
}
{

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

const a=157330n,b=200000n,D=499650n,V=291000n;let t=0n,iat=0n,m=0,n=0;
for(let x=U;x<V;x+=25n){
 const X=min(V,x+25n),rx=rr(x,X)[1],ox=oo(x,X)[1],rs=rr(D-X,D-x)[1],os=oo(D-X,D-x)[1];
 t+=ce((rx*os+ox*rs)*(E-x)*(X-x),rho*rho*T);m++;
}
for(let x=a;x<b;x+=100n){
 const X=min(b,x+100n);
 for(let y=x;y<=fl(E-x,2n);y+=100n){
  const Y=min(ce(E-x,2n),y+100n),z=max(y,E-X-Y);
  const F=max(0n,E*E-2n*(x*x+y*y+z*z));
  iat+=ce(60n*T*F*(X-x)*(Y-y),E**4n);n++;
 }
}
const prior=ce(t*iat,T),neg=985022304231427359994269n,med=27027665037734800353327n;
const Utotal=prior+neg+med, old=-278420296751593166341594457617n, unold=541543543324300133420078942383n;
const exact=[t,iat,prior,med,neg,Utotal,m,n,old+Utotal*100000n,unold+Utotal*100000n].map(String);
if(exact.join(',')!=='171758942198789478198252,1113825888417343386000000,19130955638818982159225,27027665037734800353327,985022304231427359994269,1031180924907981142506821,1647,991174,-175302204260795052090912357617,644661635815098247670761042383')throw Error('low-three receipt');
text(exact);

}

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

const yw=500n,vw=500n,upw=200n,Qstop=280175n;
function cost(w,D){
 let p=0n;
 for(let x=U;x<K0-w;){const X=min(x+upw,K0-w);
  const v=sum(mul(rr(x,X,rho),oo(D-X,D-x,rho)),mul(oo(x,X,rho),rr(D-X,D-x,rho)));
  p+=ce(max(0n,v[1])*(E-x)*(X-x),rho**2n);x=X;
 }
 return p;
}
const slot=(l,u)=>{
 if(l<334000n||u>498000n||l>u)return Th;
 const d=max(Th,min(997800n-u,355000n+fl(3n*l,5n)));
 return max(Th,2000n*fl(d,2000n));
};
let A2=[0n,0n],A3=[0n,0n],A3old=[0n,0n],c2m=0n,c3m=0n,sw=0n;
for(let w=200000n;w<Qstop;){
 let W=min(w+yw,Qstop);if(w<250000n&&W>250000n)W=250000n;
 const k=w<250000n?0:1;
 const C=cost(w,Th),H=ce(T*h2(W)*(W-w),2n*E**4n*w*(E-w));
 A2[k]+=ce(C*H,T);c2m++;
 const ck=new Map([[Th,C]]);
 for(let v=a;2n*v+w<E;){
  const V=min(ce(E-w,2n),v+vw,v<200000n?200000n:E),z=max(ce(E-W,2n)-1n,E-W-V),Z=E-w-v;
  const D=max(Th,slot(v,V),slot(z,Z),slot(w+v,W+V));
  if(!ck.has(D))ck.set(D,cost(w,D));
  const C1=min(C,ck.get(D)), m=ce(T*h2(W)*(W-w)*(V-v),2n*E**4n*w*v*z);
  A3[v<200000n?0:1]+=ce(C1*m,T);
  A3old[v<200000n?0:1]+=ce(C*m,T);c3m++;if(C1<C)sw++;
  v=V;
 }
 w=W;
}
if(A2[0]+A2[1]!==90170907381142575257886n || A3[0]!==1651495978476028243595n || A3[1]!==25355766307410690401368n)throw Error('disjoint medium exact receipt mismatch');
text([A2.map(String),A3.map(String),A3old.map(String),[c2m,c3m,sw].map(String),(A2[0]+A2[1]+A3[0]+A3[1]).toString()]);
}
{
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
const h=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
function src2(w,W){return fl(T*h(w)*(W-w),E**4n*W*(E-W));}
function src3(w,W){
 const x= max(280200n,E-2n*w),X=fl(E-W,2n),Y=E-w-x, Q=E*E-2n*(X*X+Y*Y+W*W);
 if(X<=x || Q<=0n) return 0n;
 return fl(60n*T*Q*(X-x)*(W-w),E**4n);
}
const lowCuts=[270000n,272500n,275000n,277500n,280200n,290000n,305000n,320000n,334500n];
const groups=lowCuts.slice(0,-1).map((a,i)=>[a,lowCuts[i+1],355000n+3n*a/5n-100n]);

let tagged=0n,taggedPos=0n,taggedNeg=0n,count=0,rows=0;
function taggedMed(w,W,b,B,D){
 const sl=max(U,530000n-W),sh=max(U,530000n-w), G=250n;
 if(sh<=U)return 0n;
 let g=0n;
 const l=D-B,v=D-b,pl=max(rho,U-B),ph=max(rho,sh-b),l0=U-b,l1=sl-B;
 for(let x=pl;x<ph;){
   let X=min(ph,x+G);
   if(x<l0&&X>l0)X=l0;if(x<l1&&X>l1)X=l1;
   const r=rr(x,X),o=oo(x,X),rt=rr(l-X,v-x),ot=oo(l-X,v-x);
   const z=o[1]*rt[1]-r[0]*ot[0];
   if(z>=0n)g+=ce(z*(E-x-b)*(X-x),rho*rho*T);
   else if(x>=l0&&X<=l1)g+=ce(z*(E-X-B)*(X-x),rho*rho*T);
   x=X;
 }
 for(let x=U;x<sh;){
   const X=min(sh,x+G);
   const r=rr(x,X),o=oo(x,X),rt=rr(l-X,v-x),ot=oo(l-X,v-x);
   const z=o[1]*rt[1]+r[1]*ot[1];
   g+=ce(z*(E-x)*(X-x),rho*rho*T);
   x=X;
 }
 return g>=0n?ce(g*(B-b),b):ce(g*(B-b),B);
}

let H2=0n,H3=0n,C2=0n,C3=0n,units=0, cells=0,outs=[];
for(const [w0,w1,D] of groups){
 const b0=100000n,b1=223000n,BSTEP=100n,XSTEP=400n,cuts=[];
 const sigl=max(U,530000n-w1),sigu=max(U,530000n-w0);
 let nmiss=0, bboxes=0, smallest=10n*T, largest=0n;
 const rbase=new Map();
 function mat(L,V){const key=String(E*L+V);if(!rbase.has(key))rbase.set(key,[rr(L,V),oo(L,V)]);return rbase.get(key);}
 for(let b=b0;b<b1;b+=BSTEP){
   const B=b+BSTEP;
   if(B>D-w0+280n-15n || B>D-sigu-rho-10n)break;
   const l=D-B,v=D-b,ob=oo(l,v),rb=rr(l,v),s0=max(rho,sigl-B),s1=max(rho,sigu-b);
   let Wj=ce(B*(ob[1]+rb[1]),rho),Lo=fl(b*(ob[0]-rb[1]),rho);
   for(let x=rho;x<sigu;){
      let X=min(sigu,x+XSTEP);
      if(x<s0&&X>s0)X=s0;if(x<s1&&X>s1)X=s1;if(x<sigl&&X>sigl)X=sigl;
      const [r,o]=mat(x,X),rT=rr(l-X,v-x),oT=oo(l-X,v-x);
      const upper=o[1]*rT[1]-r[0]*oT[0];
      const lower= -o[1]*rT[1]-r[1]*oT[1];
      const c0=X<=s0?b:X>sigl?0n:x>=s1?E-X:b;
      const c1=X<=s0?B:x>=s1?E-x:max(B,E-x);
      Wj+=ce(upper*(upper>=0n?c1:c0)*(X-x),rho*rho*T);
      Lo+=fl(lower*c1*(X-x),rho*rho*T);
      x=X;
   }
   if(Wj>=0n){nmiss++;cuts.push([B,0n,0n]);continue;}
   const lower=fl((-Wj)*(B-b),B),upper=ce((-Lo)*(B-b),b);
   cuts.push([B,lower,upper]);bboxes++;smallest=min(smallest,-Wj);largest=max(largest,-Wj);
 }
 let a2=0n,a3=0n,k2=0n,k3=0n,n=0,m=0,sumB=0;
 for(let w=w0;w<w1;w+=250n){
   const W=min(w+250n,w1),A=w-280n,S=D-A;
   if(D+250n+W>999900n ||A-sigu<15n ||2n*W+S>=998360n ||
      218750n+W+A+5n*S>=1996750n ||23n*W+16n*A+73n*S>=16n*1996750n)throw Error('wall');
   let A0=0n,A1=0n,Bnum=0;
   for(const [B,L,V] of cuts)if(B<=S-15n && L>0n){A0+=L;A1+=V;Bnum++;}
   if(w<280175n){
     const Q=min(W,280175n);
     let p=0n;
     for(const [B,L,V] of cuts)if(B<=S-15n&&L>0n){
       p+=taggedMed(w,Q,B-BSTEP,B,D);count++;
     }
     const thisBin=p>=0n?ce(ce(T*h(Q)*(Q-w),E**4n*w*(E-w))*p,T):ce(src2(w,Q)*p,T);
     tagged+=thisBin; if(thisBin>=0n)taggedPos+=thisBin;else taggedNeg+=thisBin;
     rows++;
   }
   const H=src2(w,W),K=0n;
   a2+=H;a3+=K;k2+=fl(H*A0,T);k3+=fl(K*A0,T);
   if(H&&A0)n++;if(K&&A0)m++;
   sumB+=Bnum;cells++;
 }
 H2+=a2;H3+=a3;C2+=k2;C3+=k3;units+=sumB;
 outs.push([w0,w1,D,H2,H3,k2,k3,n,m,sumB,bboxes,nmiss,smallest,largest].map(String));
}
if(C2!==3125991352081946028651925n||units!==294725||cells!==259||tagged!==-5757287018827765272321n||count!==30897)throw Error('exact tagged cut mismatch');
text([C2,units,cells,tagged,taggedPos,taggedNeg,count,rows].map(String));
}
const t=-278420296751593166341594457617n, bank2=6248140237759632054876n, low=985022304231427359994269n+1651495978476028243595n, high=90170907381142575257886n+25355766307410690401368n-5757287018827765272321n;
text([low,high,t+(low+19130955638818982159225n+high)*100000n,t+(bank2+low+high)*100000n].map(String));

{
 const SCALE=10n**30n, ANG=10n**25n;
 const AP=8205395687777760762889055n*(SCALE/ANG), POS=10n*AP/9n;
 const NO_G=(1848660611249558816589329n-1683348317120422326519135n)*1000000n;
 const PAID=-168151164039854314273627157617n;
 const LIMIT=NO_G-PAID, OFFSET=POS-LIMIT;
 const checks=[AP,POS,NO_G,LIMIT,OFFSET].map(String);
 if(checks.join(',')!=='820539568777776076288905500000,911710631975306751432117222222,165312294129136490070194000000,333463458168990804343821157617,578247173806315947088296064605')throw Error('positive/negative offset certificate');
 text(checks);
}
