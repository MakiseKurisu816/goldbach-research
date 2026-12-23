"use strict";
// Exact integer enclosure of the complete signed dense selected model.
const Q=10n**18n, G=32768n, R=32768n, E=1000000n, dd=2500n;
const ND=Number(ceil(46n*G,10n)), nr=32*Number(R), xmin=157340n,xmax=198000n,dx=20n;
function ceil(x,y){return x<0n?x/y:(x+y-1n)/y;}
function floor(x,y){return x<0n?-ceil(-x,y):x/y;}
const mn=(a,b)=>a<b?a:b,mx=(a,b)=>a>b?a:b;
let el=Q,eh=Q,f=1n,pw=1n;
for(let j=1n;j<=12n;j++){f*=j;pw*=G;el+=Q/(f*pw);eh+=ceil(Q,f*pw);}
eh+=ceil(Q*14n*G,f*13n*pw*G*(14n*G-1n));
const expLo=[Q],expHi=[Q];
for(let i=1;i<=ND+1;i++){expLo.push(expLo[i-1]*el/Q);expHi.push(ceil(expHi[i-1]*eh,Q));}
const L=new Array(nr+1),U=new Array(nr+1),rn=Number(R);
for(let i=0;i<=rn;i++)L[i]=U[i]=Q;
let sl=(R-1n)*Q,su=R*Q;
for(let i=rn+1;i<=nr;i++){
 const d=BigInt(i);
 L[i]=sl/(d-1n);U[i]=mn(U[i-1],ceil(su,d));
 sl+=L[i]-L[i-rn+1];su+=U[i]-U[i-rn];
}
const kl=[],ku=[];let first=-1;
for(let j=0;j<=ND;j++){
 const e0=expLo[j],e1=expHi[j+1];
 if(e1<2n*Q){kl.push(0n);ku.push(0n);continue;}
 if(first<0)first=j;
 if(e0<2n*Q){kl.push(0n);ku.push(2n*Q);continue;}
 const rl=Number(R*(e0-2n*Q)/Q), ru=Number(ceil(R*(e1-2n*Q),Q));
 kl.push(ru>nr?0n:L[ru]*e1/(e1-Q));ku.push(rl>nr?1n:ceil(U[rl]*e0,e0-Q));
}
if(first*7<=ND)throw Error("more than six convolutions");
const F=125, mask=(1n<<BigInt(4*F*(ND+1)))-1n;
function pack(ks){return BigInt("0x"+ks.slice().reverse().map(q=>q.toString(16).padStart(F,"0")).join(""));}
const klo=pack(kl),kuo=pack(ku);
function bin(t,upper){
 let lo=0,hi=ND;
 while(lo<hi){
  const mid=Math.ceil((lo+hi)/2),v=(upper?expLo[mid]:expHi[mid])*dd;
  if(v<=(dd+t)*Q)lo=mid;else hi=mid-1;
 }
 return lo;
}
const i0=bin(192500n,false)-2,i1=bin(243160n,true)+2,CL=[],CU=[];
for(let j=i0;j<=i1;j++){CL[j]=0n;CU[j]=0n;}
let a=1n,b=1n;
function unpack(s,j){
 const e=s.length-F*j;if(e<=0)return 0n;
 return BigInt("0x"+s.slice(Math.max(0,e-F),e));
}
for(let r=1;r<=6;r++){
 a=(a*klo)&mask;b=(b*kuo)&mask;
 const al=a.toString(16),bu=b.toString(16),den=(G*Q)**BigInt(r-1);
 for(let j=i0;j<=i1;j++){
  let v=unpack(al,j),w=unpack(bu,j);
  for(let i=1;i<r;i++){v=mn(v,unpack(al,j-i));w=mx(w,unpack(bu,j-i));}
  CL[j]+=v/den;CU[j]+=ceil(w,den);
 }
}
function avail(ta,tb){
 const j0=bin(ta,false),j1=bin(tb,true);
 let l=CL[j0],u=CU[j0];
 for(let j=j0+1;j<=j1;j++){l=mn(l,CL[j]);u=mx(u,CU[j]);}
 return [l,u];
}
function F2(x){let y=E-2n*x;return 2n*E**5n-5n*E**2n*y**3n+3n*y**5n;}
let lo=0n,hi=0n,n=0,dlo=0n,dhi=0n;
for(let x=xmin;x<xmax;x+=dx){
 const X=mn(xmax,x+dx);
 const y=mx(x,385000n-x),Y=mx(X,385000n-X);
 const g=(x<=192500n&&X>=192500n)?192500n:mn(y,Y),K=mx(y,Y);
 const [ul,uu]=avail(400500n-X,400500n-x),[bl,bu]=avail(g,K);
 const l=ul-bu,u=uu-bl, Lw=Q*F2(x)/(2n*E**3n*X*(E-X)),Uw=ceil(Q*F2(X),2n*E**3n*x*(E-x));
 lo+=floor(18n*(X-x)*l*(l<0n?Uw:Lw),E*Q);
 hi+=ceil(18n*(X-x)*u*(u<0n?Lw:Uw),E*Q);
 dlo=mn(dlo,l);dhi=mx(dhi,u);n++;
}
console.log([first,ND,i0,i1,n,lo,hi,dlo,dhi].map(String).join(" "));
