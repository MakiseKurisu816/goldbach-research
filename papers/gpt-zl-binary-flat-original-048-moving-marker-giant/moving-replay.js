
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
   const H=src2(w,W),K=0n;
   a2+=H;a3+=K;k2+=fl(H*A0,T);k3+=fl(K*A0,T);
   if(H&&A0)n++;if(K&&A0)m++;
   sumB+=Bnum;cells++;
 }
 H2+=a2;H3+=a3;C2+=k2;C3+=k3;units+=sumB;
 outs.push([w0,w1,D,H2,H3,k2,k3,n,m,sumB,bboxes,nmiss,smallest,largest].map(String));
}
if(C2!==3125991352081946028651925n || C3!==0n || units!==294725 || cells!==259)throw Error('directed marker receipt mismatch');
console.log({outs,H2:String(H2),C2:String(C2),units,cells});

const old=5073647048676986968964809n, v=-4117197501703475296433657617n, p=3344750888949456195207496n;
const final=old+C2;
const receipts=[final,v-final*100000n,v+(p-final)*100000n].map(String);
if(receipts.join(',')!=='8199638400758932997616734,-824081037577596775058107057617,-489605948682651155537357457617')throw Error('combined receipt mismatch');
console.log(receipts);
