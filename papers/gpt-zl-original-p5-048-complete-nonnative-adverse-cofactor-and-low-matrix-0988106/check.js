"use strict";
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


{

const b=48000n,h=100n,eps=51n;function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
const v=x=>min((E+x)/2n,(32n*E-34n*x)/39n,(57n*E-96n*x)/64n);
const F2=x=>30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;
function flw(s,d,low){
 if(s<=2n*d)return 0n;
 if(s>15n*d)return low?0n:ce(2n*T,3n);
 const o=oo(s,s,d),r=rr(s,s,d);
 return low?max(0n,o[0]-r[1]):max(0n,o[1]-r[0]);
}
let G=0n,A=0n,small=0n,big=0n,nb=0,nn=0;
for(let x=b;x<a;x+=h){
 const X=min(x+h,a),D=min(v(x),v(X))-eps;
 const Tfloor=(E-X-isqrt(2n*X*E-3n*X*X)-1n)/2n-10n;if(Tfloor<=a||D-X<=Tfloor||D-x>3n*Tfloor)throw Error('root linear index');
 G+=ce(2n*T*E*F2(X)*(X-x),x*(D-X)*E**5n);
 for(let y=10000n;y<min(Tfloor,200000n);y+=h){
  const Y=min(y+h,Tfloor),ma=max(X,Y),mi=min(X,Y);
  let cap=D;
  for(let [l,u,cond] of [[x,X,X+2n*Y],[y,Y,Y+2n*X],[x+y,X+Y,0n]]){
   const c=min(v(l),v(u))-eps;
   if(c>max(2n*ma,ma+2n*mi,cond))cap=max(cap,c);
  }
  if(cap<=D||cap-X-Y<=2n*Y)continue;
  const gain=max(0n,flw(cap-X-Y,Y,true)-flw(D-x-y,y,false));
  if(!gain)continue;
  let val=fl(F2(x)*gain*(X-x)*(Y-y),X*Y*Y*E**4n);
  A+=val;if(Y<=x)small+=val;else big+=val;nn++;
 }nb++;
}
const out=[nb,nn,G,A,small,big,G-A].join(",");if(out!=="1094,1008555,10259566639940841419306700,378505353995000545560665,17270893700242317901857,361234460294758227658808,9881061285945840873746035")throw Error(out);console.log(out);

}
{

function isqrt(n){if(n<0n)throw Error("sqrt");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
const b=48000n,h=20n;
function f2(x){return 30n*x*x*E**3n-100n*x**3n*E**2n+120n*x**4n*E-48n*x**5n;}
let C2L=0n,C2U=0n,C3L=0n,C3U=0n;
for(let x=b;x<a;x+=h){
 const X=min(x+h,a);
 C2L+=fl(T*f2(x)*(X-x),E**4n*X*(E-X));C2U+=ce(T*f2(X)*(X-x),E**4n*x*(E-x));
 const L=2n*x*E-3n*x*x,U=2n*X*E-3n*X*X;
 const q=10n**18n;
 const l=isqrt(L*q*q),u=isqrt(U*q*q)+1n;
 C3L+=fl(T*20n*(X-x)*L*l,E**4n*q);
 C3U+=ce(T*20n*(X-x)*U*u,E**4n*q);
}
const CL=C2L+C3L,CU=C2U+C3U;
const BL=-9852783322927378n*10n**9n,BU=-9842173994382605n*10n**9n;
const AL=-16629086247099692n*10n**9n,AU=-16628734112050492n*10n**9n;
const DL=CL+BL-AU,DU=CU+BU-AL;
const BJu=21332926615026785112258n*10n;
const CK=9881061285945840873746035n;
const negCB=2n*ce(CK*BJu,T),negCD=2n*ce(CK*DU,T);
const out=[C2L,C2U,C3L,C3U,CL,CU,DL,DU,negCB,negCD,negCB+negCD,negCB+negCD-1528400000000000000000000n].join(",");if(out!=="2560156121493146168173911,2561443714091429262784279,1580817456967681493274268,1581182562478287098659858,4140973578460827661448179,4142626276569716361444137,10916924367583941661448179,10929538529286803361444137,421583910583329639119728,21599088006997855125671022,22020671917581184764790750,20492271917581184764790750")throw Error(out);console.log(out);

}
