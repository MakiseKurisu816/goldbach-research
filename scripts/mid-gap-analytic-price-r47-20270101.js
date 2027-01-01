'use strict';
function gapPrice(P){
 const Q=10n**24n,T=10n**24n,S=10000n,s=10000,BASE=2000,TOP=2499,H=P.H;
 const floor=(n,d)=>n>=0n?n/d:-((-n+d-1n)/d),ceil=(n,d)=>-floor(-n,d),min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
 function mul(A,B,den=T){let p=[A[0]*B[0],A[0]*B[1],A[1]*B[0],A[1]*B[1]];return [floor(p.reduce(min),den),ceil(p.reduce(max),den)];}
 function plus(A,B){return [A[0]+B[0],A[1]+B[1]];}
 function rat(n,d){return [floor(T*n,d),ceil(T*n,d)];}
 const logs=new Map();
 function logR(n,d){if(n<d)throw Error('log ratio');if(n===d)return [0n,0n];let key=n+'/'+d;if(logs.has(key))return logs.get(key);let h=n-d,z=n+d,L=0n,U=0n,num=h,den=z;for(let p=1n;p<=31n;p+=2n){L+=2n*T*num/(p*den);U+=ceil(2n*T*num,p*den);num*=h*h;den*=z*z;}U+=ceil(2n*T*num*z*z,33n*den*(z*z-h*h));let r=[L,U];logs.set(key,r);return r;}
 function coeff1(B){return rat(S**3n-6n*B*B*S+4n*B**3n,B*S*S);}
 function coeff2(A,X){let B=S-A-X;return rat(S**3n+12n*A*X*B,B*S*S);}
 function starNum(A,X){let B=S-A-X;return 6n*(S*S-A*S-X*X-B*B)+2n*A*A;}
 function K1(a0,a1,x0,x1){
  let [a,b,x,y]=[a0,a1,x0,x1].map(BigInt);if(y<a)throw Error('not later');
  let BL=S-b-y,BU=S-a-x,Amin=S/2n-y,Amax=S/2n-x;
  let c1=[coeff1(BU)[0],coeff1(BL)[1]],c2=[coeff2(a,x)[0],coeff2(b,y)[1]];
  if(c1[0]>c1[1]||c2[0]>c2[1])throw Error('coeff order');
  let l1=[logR(Amin,b)[0],logR(Amax,a)[1]],l2=[logR(S-2n*b-y,S/2n-b)[0],logR(S-2n*a-x,S/2n-a)[1]];
  let pol=[floor(T*(S/2n-b-y)*(-S+10n*a+6n*x),S*S),ceil(T*(S/2n-a-x)*(-S+10n*b+6n*y),S*S)];
  let tri=plus(plus(mul(c1,l1),mul(c2,l2)),pol);
  let out=[max(0n,floor(tri[0]*S*S,b*y)),ceil(tri[1]*S*S,a*x)];
  let Cmin=starNum(a,x),Cmax=starNum(b,y),Dmin=x*(S-b-x),Dmax=y*(S-a-y);
  if(Cmin<0n||Cmax<Cmin||Dmin<=0n||Dmax<Dmin)throw Error('star coeff');
  let c3=[floor(T*Cmin,Dmax),ceil(T*Cmax,Dmin)],l3=[x>b?logR(S/2n-b,S/2n-x)[0]:0n, y>a?logR(S/2n-a,S/2n-y)[1]:0n];
  let star=plus(mul(c3,l3),[x>b?floor(6n*T*(x-b),x):0n,y>a?ceil(6n*T*(y-a),y):0n]);
  out=plus(out,star);if(out[0]<0n||out[1]<out[0])throw Error('K1 interval');return out;
 }
 const phi=x=>3n*S*x*x-2n*x**3n;
 function K2(a0,a1,x0,x1,y0,y1){let [a,b,x,y,u,v]=[a0,a1,x0,x1,y0,y1].map(BigInt),zL=S-b-y-v,zU=S-a-x-u;
 let nL=S**3n-2n*phi(zU)+12n*a*x*u,nU=S**3n-2n*phi(zL)+12n*b*y*v;
 if(zL<=S/4n||zU>S/2n||nU<nL||nL<0n)throw Error('K2 geometry');
 return [floor(T*S*nL,2n*b*y*v*zU),ceil(T*S*nU,2n*a*x*u*zL)];}
 let R3=[0n,0n],S1=[0n,0n],S2=[0n,0n],net=[0n,0n],CL=0n,CU=0n,kw=[0n,0n],n1=0,n2=0;
 for(let i=0;i<P.A;i++){let a0=BASE+i*H,a1=a0+H;
  for(let j=0;j<P.X;j++){let p=i*P.X+j,Hj=[BigInt(P.AL[p]),BigInt(P.AU[p])];if(!Hj[0]&&!Hj[1])continue;if(Hj[0]>Hj[1])throw Error('single signed interval');
   let x0=BASE+j*H,x1=Math.min(TOP,x0+H);if(x1<=a0)throw Error('order single');
   let k=K1(a0,a1,Math.max(x0,a0+1),x1),den=T*S*S;
   S1=plus(S1,mul(Hj,k,den));net=plus(net,mul(Hj,[6n*T-k[1],6n*T-k[0]],den));
   R3=plus(R3,[floor(6n*Hj[0],S*S),ceil(6n*Hj[1],S*S)]);
   CL+=Hj[0];CU+=Hj[1];kw[0]=max(kw[0],k[1]-k[0]);n1++;
  }
  for(let j=0;j<P.X;j++)for(let k=j;k<P.X;k++){let p=(i*P.X+j)*P.X+k,Hj=[BigInt(P.BL[p]),BigInt(P.BU[p])];if(!Hj[0]&&!Hj[1])continue;if(Hj[0]>Hj[1])throw Error('pair signed interval');
   let x0=BASE+j*H,x1=Math.min(TOP,x0+H),y0=BASE+k*H,y1=Math.min(TOP,y0+H);if(x1<=a0||y1<=a0)throw Error('order pair');let tariff=K2(a0,a1,Math.max(x0,a0+1),x1,Math.max(y0,a0+1),y1),d=T*S**3n,v=mul(Hj,tariff,d);
   S2=plus(S2,v);net=plus(net,v);kw[1]=max(kw[1],tariff[1]-tariff[0]);n2++;
  }
 }
 if(CL!==BigInt(P.sumL)||CU!==BigInt(P.sumU)||n1!==P.nn1||n2!==P.nn2)throw Error('projection mismatch');
 return {H,R3:R3.map(String),S1:S1.map(String),S2:S2.map(String),net:net.map(String),kw:kw.map(String),n1,n2,logs:logs.size};
}
return gapPrice(P);