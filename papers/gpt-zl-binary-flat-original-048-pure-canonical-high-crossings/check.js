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
   const H=src2(w,W),K=src3(w,W);for(const [B,L,V] of cuts)if(B<=S-15n&&L>0n)bookSlot(B,H);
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

if(RIGHTBOOK.size!==1230||RIGHTBOOK.get(170000n)!==5371664298698948597601771n)throw Error("literal original marker book");

const E=1000000n,T=10n**25n,TH=499650n,U=249825n,R=48000n,J=20000n,jN=Number(J);
const mn=(...x)=>x.reduce((a,b)=>a<b?a:b),mx=(...x)=>x.reduce((a,b)=>a>b?a:b);
const D=(a,b)=>a/b,C=(a,b)=>(a+b-1n)/b;
const dl=[],du=[],SL=[0n],SU=[0n],ol=[],ou=[];
const pad=C(T,4n*J**3n);
for(let i=0;i<=8*jN;i++){
 const k=BigInt(i);
 du[i]=i<=jN?T:C(SU[i]-SU[i-jN],k);
 dl[i]=i<=jN?T:mx(0n,D(SL[i]-SL[i-jN+1],k-1n));
 SU[i+1]=SU[i]+du[i];SL[i+1]=SL[i]+dl[i];
 ou[i]=i<=2*jN?T:ou[i-1]+C(ou[i-jN-1],2n*(k-J-1n))+C(ou[i-jN],2n*(k-J))+pad;
 ol[i]=i<=2*jN?T:ol[i-1]+D(ol[i-jN-1],2n*(k-J-1n))+D(ol[i-jN],2n*(k-J))-pad;
}
function rate(B,q,Q,up){
 if(!up&&B<=2n*Q)return 0n;
 if(up&&B<Q)throw Error("actual upper s below 1");
 const lo=D(J*B,Q),hi=C(J*B,Q);
 if(up)return C((ou[Number(hi)]+du[Number(lo-J)])*E*Q,B*q);
 return D(mx(0n,ol[Number(lo)]-du[Number(lo-J)])*E,B);
}
const BOOK=RIGHTBOOK;
function book(l,h){
 if(l<100000n||h>223000n)return 0n;
 let out=100n*T;
 for(let b=100n*(l/100n)+100n;b<h+100n;b+=100n)out=mn(out,BOOK.get(b)||0n);
 return out;
}
const FAC=n=>n<2n?1n:n*FAC(n-1n);
function canonical(r,step,inner,up){
 let w1=0n,w2=0n,wJ=0n,m=0,n=0,Acount=0;
 function go(k,cap,S,Z,P,P1,V,last,rep,ord,jA,jCan){
  if(k===r-1){
    if((up?S:Z)>U)return;
    const q0=mx(R,U-(up?Z:S)),qtop=up?last+step:last;
    const q1=mn(qtop,up?C(U,BigInt(r-1)):D(U,BigInt(r-1)));
    for(let q=q0;q<q1;q+=inner){
       const Q=mn(q+inner,q1), t=up?mn(U,Z)+Q:Z+Q, w=up?mx(U,S+q):Z+Q;
       const C1=rate(TH-t,q,Q,up);
       if(C1>0n){
         if(up){const v=C(C1*V*(Q-q)*(E-w),P*q*ord*E);w1+=v;wJ+=v*mn(9n,(E-w)/100000n+jCan);}
         else {const v=D(C1*V*(Q-q)*(E-w),P1*Q*ord*E);w1+=v;wJ+=D(v*jA,T);}
         m++;
       }
       const atop=up?Q:q;
       for(let a=R;a<atop;a+=inner){
        const A=mn(a+inner,atop),f=rate(TH-t-A,q,Q,up);
        if(f<=0n)continue;
        if(up){const v=C(f*V*(Q-q)*(A-a),P*q*ord*E);w2+=v;wJ+=v*mn(9n,(E-w-a)/100000n+jCan);}
        else {const v=D(f*V*(Q-q)*(A-a),P1*Q*ord*E);w2+=v;wJ+=D(v*jA,T);}
        Acount++;
       }
    }
    n++;return;
  }
  for(let x=R;x<=cap;x+=step){
   if(S+x+BigInt(r-k-2)*R>U)break;
   const X=x+step,c=k>0&&last===x?rep+1n:1n;
   go(k+1,x,S+x,Z+X,P*x,P1*X,V*(X-x),x,c,ord*c,jA+(up?0n:book(x,X)),jCan+(X>=100000n?1n:0n));
  }
 }
 go(0,U,0n,0n,1n,1n,1n,0n,1n,1n,0n,0n);
 return [w1,w2,w1+w2,m,n,Acount,wJ].map(String);
}
const rows=[];
for(const [r,st,i,up] of [[3,1000n,700n,false],[4,1500n,1000n,true],[5,2000n,1000n,false]]){const a=canonical(r,st,i,up);rows.push(a);text([r,...a]);}
if(rows.map(a=>[a[2],a[6]].join(',')).join(';')!=='7455930709462510071683806,4570370237885569394591908;1148191267529498056734730,8305790570884662893432494;2860722120617553838997,0')throw Error('high crossing arithmetic');
const e=U-5n*R,q=D(U,5n),B1=C(T*e**5n*(q-R),FAC(5n)**2n*R**7n);
const B2=C(B1*(q-R),E);
text([B1,B2,B1+B2].map(String));

{
const iH=14265621625104966535826766n,B4=BigInt(rows[1][2]),B6=B1+B2,L3=BigInt(rows[0][2]),L5=BigInt(rows[2][2]),extraNeg=BigInt(rows[0][6]),extraPos=BigInt(rows[1][6]);
const IRight=5828242706447933609680373n;
const un=(B4+B6-L3-L5)*iH/T;
const ev=C((extraPos+7n*B6)*IRight,T);
const weighted=un+ev-extraNeg;
const goal=572423796375706062923698857617n-weighted*100000n;
const mean=814614182701512189699558144800n-weighted*100000n;
const a=[un,ev,weighted,goal,mean,mean-goal].map(String);
if(a.join(',')!=='-9002463416771136576695314,4840816331605125408908602,-8732017323051580562378620,1445625528680864119161560857617,1687815915006670245937420144800,242190386325806126775859287183')throw Error('whole weighted inequality');
text(a);
}