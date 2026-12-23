"use strict";
const text=x=>console.log(JSON.stringify(x));
const RIGHTBOOK=new Map();
const bookSlot=(b,h)=>RIGHTBOOK.set(b,(RIGHTBOOK.get(b)||0n)+h);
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
const groups=[[334500n,350000n,555600n],[350000n,370000n,564900n],[370000n,390000n,576900n],[390000n,403900n,588900n]];
let H2=0n,H3=0n,C2=0n,C3=0n,units=0, cells=0,outs=[];
for(const [w0,w1,D] of groups){
 const b0=100000n, b1=223000n, BSTEP=100n, XSTEP=450n, cuts=[];
 let nmiss=0, bboxes=0, smallest=10n*T, largest=0n;
 const rbase=new Map();
 function mat(L,V){const key=String(E*L+V);if(!rbase.has(key))rbase.set(key,[rr(L,V),oo(L,V)]);return rbase.get(key);}
 for(let b=b0;b<b1;b+=BSTEP){
   const B=b+BSTEP;
   if(B>D-w0+280n-15n)break;
   const l=D-B,v=D-b,ob=oo(l,v),rb=rr(l,v),s0=max(rho,U-B),s1=max(rho,U-b);
   let Wj=ce(B*(ob[1]+rb[1]),rho),Lo=fl(b*(ob[0]-rb[1]),rho);
   for(let x=rho;x<U;){
      let X=min(U,x+XSTEP);
      if(x<s0&&X>s0)X=s0;if(x<s1&&X>s1)X=s1;
      const [r,o]=mat(x,X),rT=rr(l-X,v-x),oT=oo(l-X,v-x);
      const upper=o[1]*rT[1]-r[0]*oT[0];
      const lower= -o[1]*rT[1]-r[1]*oT[1];
      const c0=X<=s0?b:x>=s1?E-X:b;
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
   if(D+250n+W>999900n ||A-U<15n ||2n*W+S>=998360n ||
      218750n+W+A+5n*S>=1996750n ||23n*W+16n*A+73n*S>=16n*1996750n)throw Error('wall');
   let A0=0n,A1=0n,Bnum=0;
   for(const [B,L,V] of cuts)if(B<=S-15n && L>0n){A0+=L;A1+=V;Bnum++;}
   const H=src2(w,W),K=src3(w,W);for(const [B,L,V] of cuts)if(B<=S-15n&&L>0n)bookSlot(B,H+K);
   a2+=H;a3+=K;k2+=fl(H*A0,T);k3+=fl(K*A0,T);
   if(H&&A0)n++;if(K&&A0)m++;
   sumB+=Bnum;cells++;
 }
 H2+=a2;H3+=a3;C2+=k2;C3+=k3;units+=sumB;
 outs.push([w0,w1,D,H2,H3,k2,k3,n,m,sumB,bboxes,nmiss,smallest,largest].map(String));
}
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
   const H=src2(w,W),K=0n;for(const [B,L,V] of cuts)if(B<=S-15n&&L>0n)bookSlot(B,H);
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


const SCALE=10n**25n,E=1000000n,RHO=48000n,U=249825n,J=20000n,jN=Number(J),CUT=50n;
const FL=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),CE=(a,b)=>-FL(-a,b);
const MIN=(...v)=>v.reduce((a,b)=>a<b?a:b),MAX=(...v)=>v.reduce((a,b)=>a>b?a:b);
const rl=[],ru=[],sl=[0n],su=[0n];
for(let i=0;i<=7*jN;i++){const z=BigInt(i);ru[i]=i<=jN?SCALE:CE(su[i]-su[i-jN],z);rl[i]=i<=jN?SCALE:MAX(0n,FL(sl[i]-sl[i-jN+1],z-1n));su[i+1]=su[i]+ru[i];sl[i+1]=sl[i]+rl[i];}
// Primary Buchstab limit: elementary rational check of exp(-gamma).
{
 const Q=10n**25n,n=8192n;
 let HL=0n,HU=0n,logL=0n,logU=0n;
 for(let k=1n;k<=n;k++){HL+=FL(Q,k);HU+=CE(Q,k);}
 for(let k=0n;k<28n;k++){
  const j=2n*k+1n;logL+=FL(2n*Q,j*3n**j);logU+=CE(2n*Q,j*3n**j);
 }
 logU+=1n;
 const gL=HL-13n*logU-CE(Q,2n*n),gU=HU-13n*logL-FL(Q,2n*n)+CE(Q,12n*n*n);
 if(!(0n<gL&&gU<Q))throw Error('gamma endpoints');
 const fact=j=>{let v=1n;for(let i=1n;i<=j;i++)v*=i;return v;};
 const add=(g,up)=>{
   let S=Q;
   for(let j=1n;j<=20n;j++){
      const num=g**j,den=Q**(j-1n)*fact(j);
      if(j%2n===0n)S+=(up?CE(num,den):FL(num,den));else S-=(up?FL(num,den):CE(num,den));
   }
   return up?S:S-CE(g**21n,Q**20n*fact(21n));
 };
 if(add(gU,false)*10000000n<=5614594n*Q||add(gL,true)*10000000n>=5614596n*Q)throw Error("exp-gamma enclosure");
}
const ol=561458n,ou=561461n;
function rr(x,X){return [FL(rl[Number(CE((X-RHO)*J,RHO))]*RHO,X),CE(ru[Number(FL((x-RHO)*J,RHO))]*RHO,x)];}
let Aupper=CE(SCALE*ou,RHO),Alower=FL(SCALE*ol,RHO);
for(let x=RHO;x<U;){
 const X=MIN(U,x+2n),[r,R]=rr(x,X);
 Aupper-=FL(r*(E-X)*ol*(X-x),RHO*RHO*E);
 Alower-=CE(R*(E-x)*ou*(X-x),RHO*RHO*E);
 x=X;
}
let L=0n,minPos=100n*SCALE,maxPos=0n,nb=0;
for(const [B,book] of RIGHTBOOK){
 if(book<=0n)continue;
 const b=B-100n,t0=MAX(RHO,U-B),t1=MAX(RHO,U-b);
 let v=-CE(SCALE*B*ou,E*RHO);
 for(let x=RHO;x<U;){
   let X=MIN(x+CUT,U);
   if(x<t0&&X>t0)X=t0;if(x<t1&&X>t1)X=t1;
   const low=x>=t1?E-X:b;
   const [r]=rr(x,X);
   v+=FL(r*low*ol*(X-x),RHO*RHO*E);
   x=X;
 }
 if(v<0n)throw Error("negative marked angular component; use upper right instead");
 L+=FL(v*book*(B-b),SCALE*B);minPos=MIN(minPos,v);maxPos=MAX(maxPos,v);nb++;
}
const F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
let bH2=0n,bH3=0n, bc=0;
for(let w=280200n;w<404000n;w+=100n){
 const W=w+100n,A=w-670n,sig=250n;
 let n=0n;
 for(let a=48200n;a<95000n;a+=100n){
  const B=a+100n;
  const d=MIN(995450n-2n*W-2n*B+A-sig,(1990900n-218750n-W+4n*A-2n*B-sig)/5n,(16n*(1990900n-sig)-23n*W+57n*A-39n*B)/73n,E-W-B-sig)-30n;
  if(d>=2n*U+100n){n++;bc++;}
 }
 const lo=FL(SCALE*n*100n*547000n,E*U);
 bH2+=FL(lo*F(w)*100n,E**4n*W*(E-W));
 if(3n*W<E){const y=CE(E-W,2n),z=E-2n*w,BW=FL(E-3n*W,2n),v=E*E-2n*(W*W+y*y+z*z);
 if(v>0n)bH3+=FL(lo*60n*v*100n*BW,E**4n);}
}
const IH=16833483171204223265191350n;
const lower=L+bH2+bH3-(MAX(0n,Aupper-SCALE)*IH+SCALE-1n)/SCALE;
const target=572423796375706062923698857617n;
if([Alower,Aupper,L,bH2+bH3,bc,lower,lower*100000n-target].join(',')!=='10012848365470997454295172,10021504689550401272589314,12031734929131217160517295,272154256581593708697450,280300,12267689302747945755580133,654345133899088512634314442383')throw Error("direct actual dyadic receipt");
console.log(JSON.stringify({Alower:String(Alower),Aupper:String(Aupper),L:String(L),bank:[bH2,bH3,bH2+bH3].map(String),bc,lower:String(lower),affine:String(lower*100000n-target),minPos:String(minPos),maxPos:String(maxPos),nb}));
