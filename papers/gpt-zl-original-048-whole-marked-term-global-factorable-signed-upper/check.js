"use strict";
const text=x=>console.log(JSON.stringify(x));
const mass=[new Map(),new Map(),new Map()];
const Dstep=1000n,Bsize=1000n;
const fc=(a,b)=>(a+b-1n)/b; const mn=(...a)=>a.reduce((x,y)=>x<y?x:y);
function gather(which,b,B,D,H,T){
 if(H<=0n)return;
 const L=(b/Bsize)*Bsize,U=L+Bsize,db=fc(D,Dstep)*Dstep;
 const key=Number(L)*1000000+Number(db); const M=mass[which];
 M.set(key,(M.get(key)||0n)+H*(B-b)/B);
}
function level3(w,W,B,D){
 if(W>333300n)return D;
 const A=w-670n,sg=250n;
 const S=mn(995450n-2n*W-2n*B-sg,
 (1990900n-218750n-W-A-2n*B-sg)/5n,
 (16n*(1990900n-A-sg)-23n*W-39n*B)/73n,
 1000000n-W-sg-A-B);
 const v=((A+B+S-30n)/1000n)*1000n;
 return S>0n&&v>D?v:D;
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

function pureLowerA(b,B,D){
 const lo=D-B,hi=D-b,r0=rr(lo,hi),o0=oo(lo,hi),s0=max(rho,U-B),s1=max(rho,U-b);
 let a=fl(b*max(0n,o0[0]-r0[1]),rho);
 for(let x=rho;x<U;){
  let X=min(U,x+250n);
  for(let z of [s0,s1])if(x<z&&X>z)X=z;
  const r=rr(x,X)[1],o=oo(x,X)[1],R=rr(lo-X,hi-x)[1],O=oo(lo-X,hi-x)[1];
  const C=X<=s0?B:x>=s1?E-x:max(B,E-x);
  a-=ce(C*(r*O+o*R)*(X-x),rho*rho*T);x=X;
 }
 return ce(max(0n,-a)*(B-b),b);
}
function allSrc2(w,W){return ce(T*h(W)*(W-w),E**4n*w*(E-w));}
function allSrc3(w,W){
 const x=max(280200n,E-2n*W),X=ce(E-w,2n),B=max(0n,E**2n-2n*w*w-(E-w)**2n);
 return ce(60n*T*B*max(0n,X-x)*(W-w),E**4n);
}
let upper2=0n,upper3=0n;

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
   const lower=fl((-Wj)*(B-b),B),upper=pureLowerA(b,B,D);
   cuts.push([B,lower,upper]);bboxes++;smallest=min(smallest,-Wj);largest=max(largest,-Wj);
 }
 let a2=0n,a3=0n,k2=0n,k3=0n,n=0,m=0,sumB=0;
 for(let w=w0;w<w1;w+=250n){
   const W=min(w+250n,w1),A=w-280n,S=D-A;
   if(D+250n+W>999900n ||A-U<15n ||2n*W+S>=998360n ||
      218750n+W+A+5n*S>=1996750n ||23n*W+16n*A+73n*S>=16n*1996750n)throw Error('wall');
   let A0=0n,A1=0n,Bnum=0;
   for(const [B,L,V] of cuts)if(B<=S-15n && L>0n){A0+=L;A1+=V;Bnum++;}
   const H=src2(w,W),K=src3(w,W);for(const [B,L] of cuts)if(B<=S-15n && L>0n){gather(0,B-BSTEP,B,D,H,T);gather(1,B-BSTEP,B,D,K,T);}upper2+=ce(allSrc2(w,W)*A1,T);upper3+=ce(allSrc3(w,W)*A1,T);
   a2+=H;a3+=K;k2+=fl(H*A0,T);k3+=fl(K*A0,T);
   if(H&&A0)n++;if(K&&A0)m++;
   sumB+=Bnum;cells++;
 }
 H2+=a2;H3+=a3;C2+=k2;C3+=k3;units+=sumB;
 outs.push([w0,w1,D,H2,H3,k2,k3,n,m,sumB,bboxes,nmiss,smallest,largest].map(String));
}
if([C2,C3,units,cells,upper2,upper3].map(String).join(',')!=='4578563489059469644678325,495083559617517324286484,284154,278,5910543321319424184332874,717007779583342483021928')throw Error('high exact');
text([H2,H3,C2,C3,units,cells,upper2,upper3].map(String));}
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

function pureLowerA(b,B,D){
 const lo=D-B,hi=D-b,r0=rr(lo,hi),o0=oo(lo,hi),s0=max(rho,U-B),s1=max(rho,U-b);
 let a=fl(b*max(0n,o0[0]-r0[1]),rho);
 for(let x=rho;x<U;){
  let X=min(U,x+250n);
  for(let z of [s0,s1])if(x<z&&X>z)X=z;
  const r=rr(x,X)[1],o=oo(x,X)[1],R=rr(lo-X,hi-x)[1],O=oo(lo-X,hi-x)[1];
  const C=X<=s0?B:x>=s1?E-x:max(B,E-x);
  a-=ce(C*(r*O+o*R)*(X-x),rho*rho*T);x=X;
 }
 return ce(max(0n,-a)*(B-b),b);
}
function allSrc2(w,W){return ce(T*h(W)*(W-w),E**4n*w*(E-w));}
function allSrc3(w,W){
 const x=max(280200n,E-2n*W),X=ce(E-w,2n),B=max(0n,E**2n-2n*w*w-(E-w)**2n);
 return ce(60n*T*B*max(0n,X-x)*(W-w),E**4n);
}
let upper2=0n,upper3=0n;

const lowCuts=[270000n,272500n,275000n,277500n,280200n,290000n,305000n,320000n,334500n];
const groups=lowCuts.slice(0,-1).map((a,i)=>[a,lowCuts[i+1],355000n+3n*a/5n-100n]);

let tagged=0n,taggedPos=0n,taggedNeg=0n,count=0,rows=0,better=0n,betterN=0; const cache3=new Map();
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
   const lower=fl((-Wj)*(B-b),B),upper=pureLowerA(b,B,D);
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
   const H=src2(w,W),K=0n;let best=0n;for(const [B,L,V] of cuts)if(B<=S-15n && L>0n){const D2=level3(w,W,B,D);gather(2,B-BSTEP,B,D2,H,T);let q=V;if(D2>D){betterN++;const id=Number(B)*1000000+Number(D2);if(!cache3.has(id))cache3.set(id,pureLowerA(B-BSTEP,B,D2));q=min(q,cache3.get(id));}best+=q;}better+=ce(allSrc2(w,W)*best,T);upper2+=ce(allSrc2(w,W)*A1,T);
   a2+=H;a3+=K;k2+=fl(H*A0,T);k3+=fl(K*A0,T);
   if(H&&A0)n++;if(K&&A0)m++;
   sumB+=Bnum;cells++;
 }
 H2+=a2;H3+=a3;C2+=k2;C3+=k3;units+=sumB;
 outs.push([w0,w1,D,H2,H3,k2,k3,n,m,sumB,bboxes,nmiss,smallest,largest].map(String));
}
if(C2!==3125991352081946028651925n||units!==294725||cells!==259||tagged!==-5757287018827765272321n||count!==30897)throw Error('exact tagged cut mismatch');
if(upper2!==9238470478051411169607532n)throw Error('low upper');
if(better!==8871625228896759356061219n||betterN!==138747||cache3.size!==31108)throw Error("previous optional right/low J upper and supported levels");
text({better:String(better),betterN,cacheSize:cache3.size});
text([C2,units,cells,tagged,taggedPos,taggedNeg,count,rows,upper2].map(String));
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

const vn=new Int32Array(600001);
for(let a=0;a<vn.length;a++){
 const x=BigInt(a);
 vn[a]=Number(min((E+x)/2n,(32n*E-34n*x)/39n,(57n*E-96n*x)/64n));
}
const profile=new Map();
function pr(t){
 if(profile.has(t))return profile.get(t);
 const x=BigInt(t);
 if(x<48000n)throw Error("marked residual s");
 const r=rr(x,x,48000n),o=oo(x,x,48000n);
 const row=[o[0]+r[0],o[1]+r[1],max(0n,o[0]-r[1]),max(0n,o[1]-r[0])];
 profile.set(t,row);return row;
}
const rows=[];const dm=new Map();let loads=[];
for(let which=0;which<3;which++){
 let ns=0,mt=0n;
 for(const [key,v] of mass[which]){
  const b=Math.floor(key/1000000),d=key%1000000;
  if(!dm.has(b))dm.set(b,[]);
  dm.get(b).push([which,d,v]);mt+=v;ns++;
 }
 loads.push([ns,String(mt)]);
}
const totals=Array.from({length:3},()=>Array(5).fill(0n)), elig=Array.from({length:3},()=>Array(5).fill(0));
let visited=0;
for(const [bb,ds] of dm){
 const B=bb+Number(Bsize);
 for(let k=0;k<=4;k++){
  let n=0;const step=k<3?1000:2000, xs=Array(k),us=Array(k);
  const wgt=BigInt(step)**BigInt(k);
  const N2=Array(k+1),X2=Array(k+1), d0=Math.min(...ds.map(a=>a[1]));
  function visit(z,sum,end){
   if(z===k){
    const X=sum+k*step;
    const bound=bb+sum;
    let h=0, i=0;
    for(;i<k&&xs[i]>=B;i++){N2[h]=xs[i];X2[h++]=us[i];}
    N2[h]=bb;X2[h++]=B;
    for(;i<k;i++){if(us[i]>bb)return;N2[h]=xs[i];X2[h++]=us[i];}
    let s0=0, SM=0;
    for(const v of X2){SM=Math.max(SM,s0+2*v);s0+=v;}
     let cap=0;n++;
    for(let mask=1;mask<(1<<(k+1));mask++){
      let L=0,U=0,V=0,OM=0;
      for(let j=0;j<=k;j++){
       const v=X2[j];
       if(mask>>j&1){L+=N2[j];U+=v;}
       else{OM=Math.max(OM,V+2*v);V+=v;}
      }
      const D=Math.min(vn[L],vn[U])-51;
      if(D>cap&&D>Math.max(SM,U+OM))cap=D;
    }
    const newS=cap-X-B;
    if(newS<=d0-bound || newS<=48000)return;
    const c=BigInt(X<=249825-B?bb:sum>249825-bb?1000000-X:Math.min(bb,1000000-X));
    const p=pr(newS);
    const den=BigInt(48000)*us.reduce((a,b)=>a*BigInt(b),1n);
    for(const [which,d,m] of ds){
      const oldS=d-bound;
      if(newS<=oldS || oldS<48000)continue;
      const a=pr(oldS);
      const g=k%2?a[0]-p[1]:p[2]-a[3];
      if(g>0n){
       totals[which][k]+=fl(m*c*wgt*g,den*T);
       elig[which][k]++;
      }
    }
    return;
   }
   const next=k-z-1;
   for(let y=48000;y<=end;y+=step){
    if(y+sum+next*48000+k*step>249825)break;
    xs[z]=y;us[z]=y+step;visit(z+1,sum+y,y-step);
   }
  }
  visit(0,0,249825);visited+=n;
 }
}
const gain=totals.flat().reduce((a,b)=>a+b,0n);
const previous=18129017435477365613878671n+5910543321319424184332874n+717007779583342483021928n+8871625228896759356061219n;
const ans=previous-gain;
const stratum=totals.map(x=>x.reduce((a,b)=>a+b,0n));
if(previous!==33628193765276891637294692n||visited!==1204818||gain!==1340714898027375963312049n||ans!==32287478867249515673982643n||stratum.map(String).join(",")!=="179155093761199689728440,16626711874162236113210,1144933092392014037470399")throw Error("same-admission global factorable replacement");
if(JSON.stringify(loads)!=='[[446,"2002511138870036406675901"],[446,"216768712202983342218678"],[3335,"1967505900229219251054556"]]')throw Error("same original marked source book");
if(ans*100000n-572423796375706062923698857617n!==2656324090349245504474565442383n)throw Error("conditional excess over sufficient threshold");
text({loads,visited,elig,totals:totals.map(x=>x.map(String)),gain:String(gain),ans:String(ans)});
}

{

const E=1000000n,Q=10n**24n,U=249825n,step=100n,sig=250n;
const min=(...a)=>a.reduce((x,y)=>x<y?x:y);
const F=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
const ce=(a,b)=>(a+b-1n)/b;
let a2=0n,a3=0n,A2=0n,A3=0n,count=0,largest=0n,lastMark=0n;
for(let u=280200n;u<404000n;u+=step){
 const u1=u+step,A=u-670n;
 let l=0n,L=0n;
 for(let b=48200n;b<95000n;b+=step){
  const B=b+step;
  const d=min(995450n-2n*u1-2n*B+A-sig,
    (1990900n-218750n-u1+4n*A-2n*B-sig)/5n,
    (16n*(1990900n-sig)-23n*u1+57n*A-39n*B)/73n,
    E-u1-B-sig)-30n;
  if(d<2n*U+100n)continue;
  let z=0n,w=d-2n*U;
  for(let j=1n;j<=15n;j+=2n)z+=2n*Q*w**j/(j*d**j);
  l+=2n*z*step/d;L+=ce(2n*Q*step,d);
  count++;if(d>largest)largest=d;if(B>lastMark)lastMark=B;
 }
 a2+=l*F(u)*step/(E**4n*u1*(E-u1));A2+=ce(L*F(u1)*step,E**4n*u*(E-u));
 if(3n*u<E){const WD=ce(E-3n*u,2n);const v=E**2n-2n*u*u-(E-u)**2n;A3+=ce(L*60n*v*step*WD,E**4n);}
 if(3n*u1<E){
  const y=(E-u1+1n)/2n,z=E-2n*u,W=(E-3n*u1)/2n;
  const v=E*E-2n*(u1*u1+y*y+z*z);
  if(v>0n)a3+=l*60n*v*step*W/E**4n;
 }
}
if(count!==280300||A2+A3!==49364250188785016368514n)throw Error('old-bank magnitude');
text([count,largest,lastMark,a2,a3,a2+a3,A2,A3,A2+A3].map(String));
}
{
const E=1000000n,T=10n**25n,K=3391366285n,B=33913662850000000000000000n,t=780000n;
const mx=(...x)=>x.reduce((a,b)=>a>b?a:b),mn=(...x)=>x.reduce((a,b)=>a<b?a:b),C=(a,b)=>(a+b-1n)/b;
const h=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
let d=0n;for(let x=200000n;x<500000n;x+=50n){let X=mn(x+50n,500000n);d+=C(T*mx(0n,h(X)-t*E**4n)*(X-x),E**4n*x*(E-x));}
const P=C(t*B,E)+C(K*d,10n**9n);
const I=16833483171204223265191340n,L2=1454035657681913343364574n,L3=1113825888417343386000000n,A=(I-L2-L3)*99648n/100000n,B1=493642501887850163685140n;
const JH=5910543321319424184332874n,J3=717007779583342483021928n,JL=9238470478051411169607532n;
const ans=[d,P,I-L2-L3,A,P-A+B1,JH+J3+JL,P-A+B1+JH+J3+JL].map(String);
if(ans.join(',')!=='1591725603763296391859420,31850781570574112503814186,14265621625104966535826766,14215406636984597053620655,18129017435477365613878671,15866021578954177836962334,33995039014431543450841005')throw Error('whole signed cap arithmetic');
text(ans);
}
