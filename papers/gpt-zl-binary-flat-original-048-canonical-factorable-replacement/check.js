"use strict";
const text=x=>console.log(JSON.stringify(x));

function capLevel(w,W){
 const A=w-280n;
 const S=[998359n-2n*W,(1996749n-218750n-W-A)/5n,(16n*1996750n-1n-23n*W-16n*A)/73n,999899n-250n-W-A].reduce((a,b)=>a<b?a:b);
 const D=((A+S-30n)/1000n)*1000n;
 if(w<334000n||W>498000n||D<=499650n) return 0n;
 const s=D-A;
 if(s<15n || (A<374754n && (A<249840n||s<124928n)))throw Error('insufficient genuine crossed-product split');
 if(D+250n+W>999900n||2n*W+s>=998360n||218750n+W+A+5n*s>=1996750n||23n*W+16n*A+73n*s>=16n*1996750n)throw Error('wall');
 return D;
}
const HQBOOK=new Map();
function cb(b,value,w,W){const D=capLevel(w,W);if(!D)return;let M=HQBOOK.get(D);if(!M){M=new Map();HQBOOK.set(D,M);}M.set(b,(M.get(b)||0n)+value);}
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
   const H=src2(w,W),K=src3(w,W);for(const [B,L,V] of cuts)if(B<=S-15n&&L>0n){bookSlot(B,H);cb(B,H,w,W);}
   a2+=H;a3+=K;k2+=fl(H*A0,T);k3+=fl(K*A0,T);
   if(H&&A0)n++;if(K&&A0)m++;
   sumB+=Bnum;cells++;
 }
 H2+=a2;H3+=a3;C2+=k2;C3+=k3;units+=sumB;
 outs.push([w0,w1,D,H2,H3,k2,k3,n,m,sumB,bboxes,nmiss,smallest,largest].map(String));
}
}const E=1000000n,T=10n**25n,TH=499650n,U=249825n,R=48000n,J=20000n,jN=Number(J);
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
function canonical(r,step,inner,up,lc){
 let w1=0n,w2=0n,wJ=0n,m=0,n=0,Acount=0;
 function go(k,cap,S,Z,P,P1,V,last,rep,ord,jA,jCan){
  if(k===r-1){
    if((up?S:Z)>U)return;
    const q0=mx(R,U-(up?Z:S)),qtop=up?last+step:last;
    const q1=mn(qtop,up?C(U,BigInt(r-1)):D(U,BigInt(r-1)));
    for(let q=q0;q<q1;q+=inner){
       const Q=mn(q+inner,q1), t=up?mn(U,Z)+Q:Z+Q, w=up?mx(U,S+q):Z+Q;
       const C1=rate(lc-t,q,Q,up);
       if(C1>0n){
         if(up){const v=C(C1*V*(Q-q)*(E-w),P*q*ord*E);w1+=v;wJ+=v*mn(9n,(E-w)/100000n+jCan);}
         else {const v=D(C1*V*(Q-q)*(E-w),P1*Q*ord*E);w1+=v;wJ+=D(v*jA,T);}
         m++;
       }
       const atop=up?Q:q;
       for(let a=R;a<atop;a+=inner){
        const A=mn(a+inner,atop),f=rate(lc-t-A,q,Q,up);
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

const dlv=[...new Set([...Array.from({length:656},(_,i)=>capLevel(334000n+250n*BigInt(i),334250n+250n*BigInt(i))).filter(x=>x>0n),...HQBOOK.keys()])].sort((a,b)=>a<b?-1:a>b?1:0);
function lookBook(M,l,h){
 if(l<100000n||h>223000n)return 0n;
 let out=100n*T;
 for(let b=100n*(l/100n)+100n;b<h+100n;b+=100n)out=mn(out,M.get(b)||0n);
 return out;
}
const newBook=new Map();
function mBook(D,l,h){
 const map=HQBOOK.get(D);if(!map)return 0n;
 const k=D*E*E+E*l+h;
 if(!newBook.has(k))newBook.set(k,lookBook(map,l,h));return newBook.get(k);
}
const runs=new Map(dlv.map(D=>[D,[0n,0n,0n,0n]]));
function apply(x,X,y,Y,q,Q,Z,PQ,V,ord){
 const maxstride=Z+Q;
 const size=V*(Q-q)*(E-maxstride);
 const den=PQ*Q*ord*E;
 const b0=rate(TH-maxstride,q,Q,false)*size/den;
 for(const D of dlv){
  const c=rate(D-maxstride,q,Q,false)*size/den;
  if(c<b0)continue;
  const w=runs.get(D);
  w[0]+=c-b0;
  w[1]+=(c-b0)*mBook(D,x,X)/T;
  w[1]+=(c-b0)*mBook(D,y,Y)/T;
  w[2]+=c*mBook(D,q,Q)/T;
  if(c>b0)w[3]++;
 }
}
function solve3(){
 const step=1000n,micro=700n;
 for(let x=R;x+R<U;x+=step)for(let y=R;y<=x;y+=step){
  if(x+y>U)break;
  const X=x+step,Y=y+step;
  if(X+Y>U)break;
  const q0=mx(R,U-x-y),q1=mn(y,U/2n),ord=x===y?2n:1n;
  for(let q=q0;q<q1;q+=micro)apply(x,X,y,Y,q,mn(q+micro,q1),X+Y,X*Y,step*step,ord);
 }
}
const h2=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
function src2(w,W){return h2(w)*(W-w)*T/(E**4n*W*(E-W));}
function src3(w,W,rho0=200000n){
 const x=mx(rho0,E-2n*w),X=(E-W)/2n;
 if(X<=x)return 0n;
 const C=2n*W*E-3n*W*W,d0=E-w-2n*x,d1=E-w-2n*X;
 const d=6n*C*(X-x)-d0**3n+d1**3n;
 if(d<0n)throw Error('native H3 inner exact primitive');
 return 10n*T*(W-w)*d/E**4n;
}
solve3();
let u2=0n,u3=0n,m12=0n,m3=0n,s2=0n,s3=0n,c=0;
for(let w=334000n;w<498000n;w+=250n){
 const W=w+250n,D=capLevel(w,W);
 if(!D)continue;
 const a=src2(w,W),b=src3(w,W),V=runs.get(D)[0];
 u2+=a*V/T;u3+=b*V/T;s2+=a;s3+=b;c++;
}
for(const r of runs.values()){m12+=r[1];m3+=r[2];}

const ev=new Map();
function numEven(D){
 if(!ev.has(D)){
  const x=canonical(4,1500n,1000n,true,D);
  ev.set(D,[BigInt(x[2]),BigInt(x[6])]);
 }
 return ev.get(D);
}
const B0=numEven(499650n);
if(B0.join()!=='1148191267529498056734730,8305790570884662893432494')throw Error('previous complete even');
let e2=0n,e3=0n,j2=0n,j3=0n;
for(let w=334000n;w<498000n;w+=250n){
 const W=w+250n,D=capLevel(w,W);
 if(!D)continue;
 const d=D/10000n*10000n,A=w-280n,S=d-A;
 if(S<15n || A<333115n || (A<416390n&&S<83290n))throw Error('true even crossed-product assignment');
 const V=numEven(d);
 if(V[0]>B0[0]||V[1]>B0[1])throw Error('directed rates coherent, even');
 const u=B0[0]-V[0],v=B0[1]-V[1];
 e2+=src2(w,W)*u/T;e3+=src3(w,W)*u/T;
 if(w>=270000n && W<=403900n)j2+=src2(w,W)*v/T;
 if(w>=334500n&&W<=403900n){
  j3+=src3(w,W,280200n)*v/T;
 }
}
const even=e2+e3+j2+j3;
const boost=u2+u3+m12+m3+even;
const old=-8732017323051580562378620n,newtop=old-boost;
const goal=572423796375706062923698857617n-newtop*100000n;
const mean=1226768930274794575558013300000n-newtop*100000n;
const out=[dlv.length,c,s2,s3,u2,u3,m12,m3,ev.size,e2,e3,j2,j3,even,boost,newtop,goal,mean,mean-goal].map(String);
if(out.join(',')!=='97,655,6653696905376702927131283,1902469036578125000000000,661886975139686684649849,198585375824985847180091,463809753721647293753873,8050854886651422755620,11,28134850388111848177637,8392527726647692892491,99273316840168485578687,12228987130601447466572,148029682085529474115387,1480362641658500722454820,-10212379964710081284833440,1593661792846714191407042857617,2248006926745802704041357300000,654345133899088512634314442383')throw Error('canonical factorable signed replacement arithmetic');
text(out);
