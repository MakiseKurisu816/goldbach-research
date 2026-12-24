"use strict";
let aMass;
(function(console){
"use strict";
// Actual fixed angular strata; directed positive rational rectangles.
const E=1000000n,Q=10n**22n,A=157330n,B=48000n,H=100n;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ce=(a,b)=>(a+b-1n)/b;
function C(x){if(x>=E/2n)return [0n,0n];let t=E-2n*x,num=Q*(5n*E*E-3n*t*t)*t**3n,den=2n*E**5n;return [num/den,ce(num,den)];}
let GL=[[]],GU=[[]];
for(let r=1;r<=6;r++){
 let n=BigInt(r),m=Number(ce(E-n*A,H)),F=n*A;GL[r]=[];GU[r]=[];
 let l=0n,u=0n;
 for(let i=0;i<m;i++){
  let s=F+BigInt(i)*H,t=s+H;
  if(r==1){GL[r][i]=Q*E/t;GU[r][i]=ce(Q*E,s);}
  else{
   u+=GU[r-1][i]*H;
   GL[r][i]=l/t;GU[r][i]=ce(u,s);
   l+=GL[r-1][i]*H;
  }
 }
}
function bbox(r,l,u){
 let f=BigInt(r)*A, L=l<f?0n:null,U=0n;
 if(u<=f)return [0n,0n];  
 for(let i=Number((max(l,f)-f)/H),j=Number((u-1n-f)/H);i<=j;i++){
  const lo=GL[r][i],hi=GU[r][i];
  if(lo===undefined||hi===undefined)throw Error("bad lookup");L=L===null?lo:min(L,lo);U=max(U,hi);
 } return [L??0n,U];
}
function W(x,t){const a=C(t),b=C(t+x);return [max(0n,a[0]-b[1]),max(0n,a[1]-b[0])];}
let I=[],BS=[0n,0n],TS=[0n,0n];
for(let r=2;r<=6;r++){
 let out=[0n,0n],parts=[];
 for(let k=0;k<=min(r-2,3);k++){
  let L=0n,U=0n,lCount=0;
  for(let x=B;x<A;x+=H){let X=min(x+H,A); 
   if(k===0){
    const lo=W(x,0n)[0],hi=W(X,0n)[1], xy=bbox(r-1,E-X,E-x);
    L+=lo*xy[0]*(X-x)*E/X;U+=ce(hi*xy[1]*(X-x)*E,x);
   }else for(let t=BigInt(k)*A;t<E/2n;t+=H){
    let T=min(t+H,E/2n);
    const xy=bbox(r-1-k,E-X-T,E-x-t);if(xy[1]===0n)break;
    const bL=GL[k][Number((t-BigInt(k)*A)/H)],bU=GU[k][Number((t-BigInt(k)*A)/H)];
    const wL=W(x,T)[0],wU=W(X,t)[1];
    L+=wL*bL*xy[0]*(T-t)*(X-x)/X;
    U+=ce(wU*bU*xy[1]*(T-t)*(X-x),x);
    lCount++;
   }
  }
  if(k===0){L/=Q*E;U=ce(U,Q*E);}else{L/=Q**2n*E;U=ce(U,Q**2n*E);}
  parts.push([L,U].map(String));
  if(k%2){out[0]+=L;out[1]+=U;}else{out[0]-=U;out[1]-=L;}
 }
 I.push([r,out.map(String),parts]);BS[0]+=out[0];BS[1]+=out[1];
 if(r%2){TS[0]-=out[1];TS[1]-=out[0];}else{TS[0]+=out[0];TS[1]+=out[1];}
}
console.log(JSON.stringify({I,BS},(_,v)=>typeof v==="bigint"?String(v):v));
})({log:x=>aMass=JSON.parse(x)});
if(aMass.I[2][1][1]!=="1833346485184699361888"||aMass.I[3][1][1]!=="441231808559732567530"||aMass.I[4][1][1]!=="3536354343681159302")throw Error("bad angular source");
console.log(JSON.stringify(aMass));
let sa,mo;
(function(console){
"use strict";
const E=1000000n,Q=10n**22n,A=157330n,B=48000n,H=100n,eps=20n;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ce=(a,b)=>(a+b-1n)/b;
function root(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const qLog=10n**28n;
function lbLog(n,d){if(n<d)throw Error("lb arg");let z=qLog*(n-d)/(n+d),r=z*z/qLog,t=z,s=0n;for(let k=1n;k<=119n;k+=2n){s+=2n*t/k;t=t*r/qLog;}return s*Q/qLog;}
function ubLog(n,d){if(n<d||n>4n*d)throw Error("ub arg");let z=ce(qLog*(n-d),n+d),r=ce(z*z,qLog),t=z,s=0n;for(let k=1n;k<=119n;k+=2n){s+=ce(2n*t,k);t=ce(t*r,qLog);}s+=ce(2n*t*qLog,121n*(qLog-r));return ce(s*Q,qLog);}
const G=1000n,V0=2n*E,j2=Number(V0/G),j3=Number(3n*E/G),j5=Number(5n*E/G);
const nu3=[...Array(j5+1)].fill(0n),nu4=[...Array(j5+1)].fill(0n),rho3=[...Array(j5+1)].fill(0n);
for(let i=j2+1;i<=j5;i++){
 const y=BigInt(i)*G,w=y-G;
 nu3[i]=nu3[i-1]+ce(ubLog(y-E,E)*G,w);
}
for(let i=j3;i<=j5;i++){
 const y=BigInt(i)*G,w=y-G;
 rho3[i]=ce(nu3[i-Number(E/G)]*E,w);
}
for(let i=j3+1;i<=j5;i++)nu4[i]=nu4[i-1]+ce(rho3[i]*G,E);
const Uc=9881061285945840873746035n,Cscale=10n**25n, Iclo=4140973578460827661448179n*Q/Cscale;
const UpRough=13524n;
let il=0n,iu=0n, BankC=0n, BankJ=0n, rc=0,rj=0,peak=0n;
for(let x=B;x<A;x+=H){
 const X=min(x+H,A);
 const hlo=x*(2n*E-3n*x),wup=E-x-2n*A;
 const hup=X*(2n*E-3n*X),wlo=E-X-2n*A;
 if(wup*wup>hlo){const R=root(hlo*Q**2n)+1n,F=(wup**3n-3n*hlo*wup)*Q+2n*hlo*R;
   iu+=ce(10n*(X-x)*F,E**4n);}
 if(wlo*wlo>hup){const R=root(hup*Q**2n),F=max(0n,(wlo**3n-3n*hup*wlo)*Q+2n*hup*R);
   il+=10n*(X-x)*F/E**4n;}
}
const Jlo=il+1813226994985786174530n+435578494250063704207n+3364009087352765949n,
Jup=iu+1833346485184699361888n+441231808559732567530n+3536354343681159302n;
for(let x=B;x<A;x+=H){
 const X=min(x+H,A),da=E-x-2n*eps,db=E-X-2n*eps;
 let best=0n;
 if(x>=133000n)for(let z=177000n;z<=210000n;z+=250n){
   if(db<=4n*z||5n*z<=E-x)continue;
   const c=E-X-z,C=E-x-z,def=E**2n-2n*(X**2n+z**2n+C**2n);
   if(def<=0n)continue;
   const rw=60n*x*z*c*def*Q/E**5n;
   let tt=E-2n*x,cnum=(5n*E**2n-3n*tt**2n)*tt**3n;
   const Aw=Q-ce(Q*cnum,2n*E**5n),width=min(rw,Aw);
   const i=Number(ce((E-x)*E,z*G));
   const of=ce((nu3[i-Number(E/G)]+nu4[i-Number(E/G)])*E,E-X);
   const f=4n*E*lbLog(db-2n*z,2n*z)/da;
   const val=f*Iclo/Q-ce(Uc*of,Cscale);
   if(val>0n){let a=width*val*(X-x)/(Q*X);best=max(best,a);}
 }
 if(best>0n){BankC+=best;rc++;}
 for(let y=A;y<181000n;y+=H){
   const Y=y+H,S=X+Y,T=E-S,Tup=E-x-y;
   const d=E+y-2n*eps-2n*x-2n*y,f=E+y-2n*eps-2n*X-2n*Y;
   if(f<=4n*Y)break;
   if(S>=E/3n||T<=3n*Y||6n*y<=Tup)throw Error("bad rank range");
   const q3=60n*T*T*(E-3n*S)*Q/E**3n;
   const q41=120n*y*(6n*(T-Y)**2n+2n*y*y-E*E)*Q/E**3n;
   const q42=60n*T*(2n*T*T-E*E)*Q/E**3n;
   const q5=2880n*y*y*(T-2n*Y)*Q/E**3n;
   const q6=5760n*y**3n*(T-3n*Y)*Q/E**4n;
   const sc=min(min(min(q3,q41),q42),min(q5,q6)); if(sc<=0n)continue;
   let g=4n*E*lbLog(f-2n*Y,2n*Y)/d;
   let over=0n;if(Tup>5n*y)over=ce(Q*E*(Tup-5n*y)**4n,120n*24n*y**4n*(T-4n*y));
   let net=g*Jlo/Q-ce(UpRough*over,1000n);
   if(net>0n){BankJ+=sc*net*(X-x)*(Y-y)/(Q*E**2n);rj++;}
 }
}
const adverse=ce(2n*Uc*Jup,Cscale);
const final=BankC+BankJ-adverse;
const NativeJ=213329266150267851123n,jn=ce(Uc*NativeJ,Cscale);
console.log(JSON.stringify({il,iu,Jlo,Jup,BankC,BankJ,rc,rj,adverse,final,jn},(_,v)=>typeof v==="bigint"?String(v):v));
})({log:x=>sa=JSON.parse(x)});
(function(console){
"use strict";
const E=1000000n,Q=10n**22n,A=157330n,B=48000n,H=100n,eps=20n;
const min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,ce=(a,b)=>(a+b-1n)/b;
function root(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
const qLog=10n**28n;
function lbLog(n,d){if(n<d)throw Error("lb arg");let z=qLog*(n-d)/(n+d),r=z*z/qLog,t=z,s=0n;for(let k=1n;k<=119n;k+=2n){s+=2n*t/k;t=t*r/qLog;}return s*Q/qLog;}
function ubLog(n,d){if(n<d||n>4n*d)throw Error("ub arg");let z=ce(qLog*(n-d),n+d),r=ce(z*z,qLog),t=z,s=0n;for(let k=1n;k<=119n;k+=2n){s+=ce(2n*t,k);t=ce(t*r,qLog);}s+=ce(2n*t*qLog,121n*(qLog-r));return ce(s*Q,qLog);}
const G=1000n,V0=2n*E,j2=Number(V0/G),j3=Number(3n*E/G),j5=Number(5n*E/G);
const nu3=[...Array(j5+1)].fill(0n),nu4=[...Array(j5+1)].fill(0n),rho3=[...Array(j5+1)].fill(0n);
for(let i=j2+1;i<=j5;i++){
 const y=BigInt(i)*G,w=y-G;
 nu3[i]=nu3[i-1]+ce(ubLog(y-E,E)*G,w);
}
for(let i=j3;i<=j5;i++){
 const y=BigInt(i)*G,w=y-G;
 rho3[i]=ce(nu3[i-Number(E/G)]*E,w);
}
for(let i=j3+1;i<=j5;i++)nu4[i]=nu4[i-1]+ce(rho3[i]*G,E);
const Nlo=16833470902858875480169n,Jup=213329266150267851123n,Un=3578n,Ua=10192144790722824772285n;
let Bank=0n,boxes=0,first="",last="",I3p=0n;
for(let x=B;x<A;x+=H){
 const X=min(x+H,A),h=x*(2n*E-3n*x),w=E-x-2n*A;
 if(w*w>h){
   const R=root(h*Q**2n)+1n, F=(w**3n-3n*h*w)*Q+2n*h*R;
   if(F<0n)throw Error("signed rank3 positive integral");
   I3p+=ce(10n*(X-x)*F,E**4n);
 }
 if(x<134000n)continue;
 const z=ce(286600n*8n-5n*x,8n);
 const T=E-x-2n*eps,S=E-X-2n*eps; 
 if(S<=4n*z||z<=A||5n*z<=E-x)continue;
 const c=E-X-z,C=E-x-z,def=E**2n-2n*(X**2n+z**2n+C**2n);
 if(def<=0n)continue;
 const rw=60n*x*z*c*def*Q/E**5n;
 // Deficit lower is below A(x) on all selected actual bins.
 let tt=E-2n*x,cnum=(5n*E**2n-3n*tt**2n)*tt**3n;
 let Aw=Q-ce(Q*cnum,2n*E**5n),width=min(rw,Aw);
 const index=Number(ce((E-x)*E,z*G));
 const g3g4=ce((nu3[index-Number(E/G)]+nu4[index-Number(E/G)])*E,E-X);
 let rr=4n*E*lbLog(S-2n*z,2n*z)/T;
 let net=rr*Nlo/Q-ce(Un*g3g4,1000n);
 if(net<=0n)continue;
 Bank+=width*net*(X-x)/(Q*X);boxes++;if(!first)first=String(x);last=String(X);
}
const Vp=I3p+1833346485184699361888n+441231808559732567530n+3536354343681159302n;
const hi=ce(Un*Vp,1000n)+ce(Ua*Jup,Q),ans=Bank-hi;
const total=2n*ans-7029489037780999453528n;
console.log(JSON.stringify({I3p,Vp,Bank,boxes,first,last,hi,ans,total},(_,v)=>typeof v==="bigint"?String(v):v));
})({log:x=>mo=JSON.parse(x)});
const cv=(x,y)=>(x+y-1n)/y;
const neg=cv(3578n*BigInt(sa.Jup),1000n)+BigInt(sa.jn), ml=BigInt(mo.Bank)-neg;
const all=BigInt(sa.final)+2n*ml;
if(sa.final!=="-5571359155267528236827"||sa.BankC!=="1536339077063730077"||sa.BankJ!=="8307812027837205631"||mo.Bank!=="8952915517555883014"||ml!==-10306798847382980971090n||all!==-26184956850033490179007n)throw Error("wrong outward receipt");
console.log(JSON.stringify({sa,native:[String(neg),mo.Bank,String(ml)],K:String(all)}));
