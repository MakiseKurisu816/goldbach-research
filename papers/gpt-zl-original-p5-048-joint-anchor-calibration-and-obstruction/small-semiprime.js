"use strict";
const E=1000000n,P=10n**28n,a=157330n,D=499640n,T=499300n,b=48000n;
const ce=(n,d)=>(n+d-1n)/d, lo=(n,d)=>n/d, mn=(x,y)=>x<y?x:y, mx=(x,y)=>x>y?x:y;
const logMemo=new Map();
function L(p,q){
 if(p===q)return [0n,0n];
 if(p<q)throw Error("L sgn");
 const key=[p,q].join("/"); if(logMemo.has(key))return logMemo.get(key);
 const z0=lo(P*(p-q),p+q),z1=ce(P*(p-q),p+q); if(z1*2n>=P)throw Error("log argument > 3");
 const z20=z0*z0/P,z21=ce(z1*z1,P);let t0=z0,t1=z1,l=0n,h=0n;
 for(let j=0n;j<56n;j++){const d=2n*j+1n;l+=t0/d;h+=ce(t1,d);t0=t0*z20/P;t1=ce(t1*z21,P);}
 h+=ce(t1*P,113n*(P-z21));const out=[2n*l,2n*h];logMemo.set(key,out);return out;
}
function C(t) {const y=E-2n*t,d=2n*E**5n,n=P*y**3n*(5n*E*E-3n*y*y);return [lo(n,d),ce(n,d)];}
function F2du(t){const n=30n*t*t*E**3n-100n*t**3n*E*E+120n*t**4n*E-48n*t**5n;return [lo(P*n,E**5n),ce(P*n,E**5n)];}
const dirs=[[0n,0n,D,0n],[275000n,315000n,520000n,274500n],[315000n,350000n,544000n,314500n],[350000n,380000n,565000n,349500n],[380000n,420000n,577500n,379500n],[420000n,450000n,547700n,419500n],[450000n,478000n,519700n,449500n]];
function bins(l,h,extra=[]){
 const out=[];for(let x=l;x<h;){let y=mn(x+100n,h); for(const e of extra)if(x<e&&e<y)y=e;out.push([x,y]);x=y;}return out;
}

// Small actual rank2 source: true frozen divisor in R, only two trial factors in Q1,S.
function ulev(W){
 if(W<=70000n)return [526000n,315000n,211000n];
 if(W<=80000n)return [517000n,308000n,209000n];
 if(W<=92000n)return [509000n,295000n,214000n];
 if(W<=100000n)return [504500n,286000n,218500n];
 return [D,0n,0n];
}
function dlev(w,W,x,X){
 const cap1=995450n-W-2n*X+x-960n;
 const cap2=(1990900n-218750n+3n*w-2n*X+5n*x-2950n)/5n;
 const cap3=(16n*1990900n+34n*w-39n*X+73n*x-42650n)/73n;
 const cap4=999900n-W-270n;
 const h=mn(mn(cap1,cap2),mn(cap3,cap4))-60n;
 if(h<=D||h<=X+W-560n)return D;
 // Recheck actual vertices, not only the solved bounds.
 for(const q of [w,W]){
  const Q=q+20n,A=q-670n,R=X,U=h-x-A,sig=250n;
  if(U<=0n||2n*Q+2n*R+U+sig>=995450n||
     218750n+Q+A+2n*R+5n*U+sig>=1990900n||
     23n*Q+16n*A+39n*R+73n*U+16n*sig>=16n*1990900n||
     h+(X-x)+Q+sig>=999900n)throw Error("small d physical");
 }
 return h;
}
let bigG=0n,bigU=0n,I=0n,records=[];
const lowerOrd=11880026348714316760498823100n;  // exact separate ordinary script
for(let w=b;w<a;){
 let W=mn(w+5000n,a);for(const q of [70000n,80000n,92000n,100000n])if(w<q&&q<W)W=q;
 const [H,R,S]=ulev(W);
 if(R&&(R+S!==H||2n*(W+20n)+2n*R+S+250n>=995450n||
       218750n+W+20n+2n*R+5n*S+250n>=1990900n||
       23n*(W+20n)+39n*R+73n*S+16n*250n>=16n*1990900n))throw Error("small unit");
 const f=lo(2n*E*L(H-a,a)[0],H);let nu=0n,ng=0n,N=0n,maxD=D;
 for(const [x,y] of bins(a,T,[2n*a,3n*a])){
   const l=dlev(w,W,x,y);if(l>D){N++;maxD=mx(l,maxD);}
   const hi=C(x)[1];
   nu+=ce(2n*E*(y-x)*hi,x*(l-y));
   if(x>=3n*a)ng+=ce(2n*E*(y-x)*hi*(y-3n*a)**2n,12n*a**3n*(l-y));
 }
 const l=f-nu-ng;const gain=mx(0n,l-lowerOrd);
 let harm=0n;
 for(const [x,y] of bins(w,W))harm+=lo(E*(y-x)*F2du(x)[0],y*(E-y));
 const credit=lo(harm*gain,P);bigG+=credit;I+=harm;
 records.push([w,W,H,N,maxD,l,harm,credit]);
 w=W;
}
console.log(JSON.stringify({scale:P,records,total:bigG,covered:I},(_k,v)=>typeof v==='bigint'?String(v):v));
