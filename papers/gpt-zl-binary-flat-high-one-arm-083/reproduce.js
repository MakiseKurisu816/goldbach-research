"use strict";
const stages = {};
stages.rough3=()=>{
const E=1000000n,Q=10n**24n,A=157330n,D=598000n,H=10000n,step=500n,S=300000n,sN=Number(S);
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b;
const L=10*sN,vl=Array(L+1).fill(Q),vu=Array(L+1).fill(Q),rl=Array(L+1).fill(Q),ru=Array(L+1).fill(Q);
for(let i=sN+1;i<=L;i++){const k=BigInt(i),j=k-S;rl[i]=max(0n,rl[i-1]-ce(ru[i-1-sN],k-1n));ru[i]=ru[i-1]-rl[i-sN]/k;if(i>2*sN){vl[i]=vl[i-1]+vl[i-1-sN]/j;vu[i]=vu[i-1]+ce(vu[i-sN],j-1n);}}
const v=t=>min((E+t)/2n,(32n*E-34n*t)/39n,(57n*E-96n*t)/64n);
const vv=(a,b)=>min(v(a),v(b));
function w(X,Y,Z){const u=min((66n*E-34n*Z)/107n,(153n*E-96n*Z)/256n,E-2n*Y);
return 2n*u>E+X ?u:0n;}
function cap(x,X,y,Y,z,Z){const c=vv(x+z,X+Z),d=vv(y+z,Y+Z);return min(D,max(vv(x,X),vv(y,Y),vv(x+y,X+Y),vv(x+y+z,X+Y+Z),w(X,Y,Z),w(X,Z,Y),c>X+2n*Y+Z?c:0n,d>2n*X+Y+Z?d:0n))}
const uF=(n,d)=>{if(n<=2n*d)return 0n; const i=ce(S*n,d);if(i>=10n*S)return ce(vu[L]+ru[L-sN],10n);return ce(S*(vu[Number(i)]-rl[Number(i-S)]),i)};
const lF=(n,d)=>{if(n<=2n*d)return 0n; const i=min(10n*S,S*n/d);return max(0n,S*(vl[Number(i)]-ru[Number(i-S)])/i)};
const dGap=(n,d)=>{if(n<=2n*d)return Q;const i=S*n/d;if(i>=10n*S){const j=n-10n*d;return ce(100n*d*d*Q,5n*362880n*n*n)}return ce(2n*S*ru[Number(i-S)],i)};
let integral=0n,raw=0n,ct=0;
for(let x=H;x<A;x+=step){const X=min(A,x+step);for(let y=H;y<=x;y+=step){const Y=min(X,y+step);for(let z=H;z<=y;z+=step){const Z=min(Y,z+step);const T=cap(x,X,y,Y,z,Z),P=x+y+z,PP=X+Y+Z;
const delta=(T-PP>2n*Z?uF(D-PP,Z):uF(D-P,z))-lF(T-PP,Z);
const alt=dGap(T-PP,Z), val= min(max(delta,0n),alt);
integral+=ce(val*E*(X-x)*(Y-y)*(Z-z),x*y*z*z);ct++;}}}
const tail=75000000000000000000n;
const base=ce(E*(vu[Number(ce(S*D,A))]+ru[Number(S*D/A-S)]),D);
return [base,integral,tail,base+integral+tail,ct].map(String);
};
stages.rough4=()=>{
const E=1000000n,Q=10n**24n,A=157330n,D=598000n,H=10000n,step=1000n,S=300000n,sN=Number(S);
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b;
const L=10*sN,vl=Array(L+1).fill(Q),vu=Array(L+1).fill(Q),rl=Array(L+1).fill(Q),ru=Array(L+1).fill(Q);
for(let i=sN+1;i<=L;i++){const k=BigInt(i),j=k-S;rl[i]=max(0n,rl[i-1]-ce(ru[i-1-sN],k-1n));ru[i]=ru[i-1]-rl[i-sN]/k;if(i>2*sN){vl[i]=vl[i-1]+vl[i-1-sN]/j;vu[i]=vu[i-1]+ce(vu[i-sN],j-1n);}}
const v=t=>min((E+t)/2n,(32n*E-34n*t)/39n,(57n*E-96n*t)/64n);
const vv=(a,b)=>min(v(a),v(b));
function w(X,Y,Z){const u=min((66n*E-34n*Z)/107n,(153n*E-96n*Z)/256n,E-2n*Y);
return 2n*u>E+X ?u:0n;}
function cap(x,X,y,Y,z,Z){const c=vv(x+z,X+Z),d=vv(y+z,Y+Z);return min(D,max(vv(x,X),vv(y,Y),vv(x+y,X+Y),vv(x+y+z,X+Y+Z),w(X,Y,Z),w(X,Z,Y),c>X+2n*Y+Z?c:0n,d>2n*X+Y+Z?d:0n))}
const uF=(n,d)=>{if(n<=2n*d)return 0n; const i=ce(S*n,d);if(i>=10n*S)return ce(vu[L]+ru[L-sN],10n);return ce(S*(vu[Number(i)]-rl[Number(i-S)]),i)};
const lF=(n,d)=>{if(n<=2n*d)return 0n; const i=min(10n*S,S*n/d);return max(0n,S*(vl[Number(i)]-ru[Number(i-S)])/i)};
const dGap=(n,d)=>{if(n<=2n*d)return Q;const i=S*n/d;if(i>=10n*S){const j=n-10n*d;return ce(100n*d*d*Q,5n*362880n*n*n)}return ce(2n*S*ru[Number(i-S)],i)};

const upv=(l,h)=>min(ce(E+h,2n),ce(32n*E-34n*l,39n),ce(57n*E-96n*l,64n));
function wup(x,y,z){const u=min(ce(66n*E-34n*z,107n),ce(153n*E-96n*z,256n),E-2n*y);return 2n*u>=E+x?u:0n}
function capup(x,X,y,Y,z,Z){const c=upv(x+z,X+Z),d=upv(y+z,Y+Z);return min(D,max(upv(x,X),upv(y,Y),upv(x+y,X+Y),upv(x+y+z,X+Y+Z),wup(x,y,z),wup(x,z,y),c>=x+2n*y+z?c:0n,d>=2n*x+y+z?d:0n))}
function Fu(n,d){if(n<=d)return 2n*Q;const i=min(10n*S,S*n/d);return ce(S*(vu[Number(i)]+ru[Number(i-S)]),i);}
function Fl(n,d){const i=ce(S*n,d);if(i>=10n*S)return (vl[L]-ru[L-sN])/10n;return S*(vl[Number(i)]+rl[Number(i-S)])/i;}
function newcap(coords,upper,old){let ans=0n;for(let mask=8;mask<16;mask++){let a=0n,b=0n,c=0n,m=0n;for(let i=0;i<4;i++)if(mask>>i&1){a+=coords[i];b+=upper[i];}else{m=max(m,c+2n*upper[i]);c+=upper[i];}const u=min(D,vv(a,b));if(u>old&&u>b+m)ans=max(ans,u);}return ans;}

const ss=2000n,h0=10000n;let coarse=0n,gain=0n,ct=0,all=0,ref=0;
function bd(x,X,y,Y,z,Z,t,T){
  const Tp=cap(x,X,y,Y,z,Z);if(Tp<=X+Y+3n*Z)return 0n;
  const old=capup(x,X,y,Y,z,Z);
  const uu=newcap([x,y,z,t],[X,Y,Z,T],old);if(!uu)return 0n;
  const ds=Fl(old-x-y-z-t,t)-Fu(uu-X-Y-Z-T,T);
  return max(0n,ds)*E*(X-x)*(Y-y)*(Z-z)*(T-t)/(X*Y*Z*T*T);
}
for(let x=h0;x<A;x+=ss){const X=min(A,x+ss);
 for(let y=h0;y<x;y+=ss){const Y=y+ss;
  for(let z=h0;z<y;z+=ss){const Z=z+ss;const Tp=cap(x,X,y,Y,z,Z);if(Tp<=X+Y+3n*Z)continue;
   const old=capup(x,X,y,Y,z,Z);
   for(let t=h0;t<z;t+=ss){const T=t+ss;const uu=newcap([x,y,z,t],[X,Y,Z,T],old);if(!uu)continue;
    const ds=Fl(old-x-y-z-t,t)-Fu(uu-X-Y-Z-T,T);all++;
    const base=max(0n,ds)*E*(X-x)*(Y-y)*(Z-z)*(T-t)/(X*Y*Z*T*T);coarse+=base;
    const xx=(x+X)/2n,yy=(y+Y)/2n,zz=(z+Z)/2n,tt=(t+T)/2n;
    const d0=capup(xx,xx,yy,yy,zz,zz),d1=newcap([xx,yy,zz,tt],[xx,yy,zz,tt],d0),P=xx+yy+zz+tt;
    let g=0n;
    if(t>=30000n && d1>d0 && Fl(d0-P,tt)>Fu(d1-P,tt)){
     ref++;
     for(const [l0,h0] of [[x,xx],[xx,X]])for(const [l1,h1] of [[y,yy],[yy,Y]])for(const [l2,h2] of [[z,zz],[zz,Z]])for(const [l3,h3] of [[t,tt],[tt,T]])if(h0>l0&&h1>l1&&h2>l2&&h3>l3)g+=bd(l0,h0,l1,h1,l2,h2,l3,h3);
    }
    gain+=max(base,g);
   }
  }
 }
}
return [gain,coarse,ref,all].map(String);
};
stages.coupon=()=>{
const E=1000000n,Q=10n**24n,A=157330n,D=598000n,H=10000n,step=750n,S=300000n,sN=Number(S);
const min=(...x)=>x.reduce((a,b)=>a<b?a:b),max=(...x)=>x.reduce((a,b)=>a>b?a:b),ce=(a,b)=>(a+b-1n)/b;
const L=10*sN,vl=Array(L+1).fill(Q),vu=Array(L+1).fill(Q),rl=Array(L+1).fill(Q),ru=Array(L+1).fill(Q);
for(let i=sN+1;i<=L;i++){const k=BigInt(i),j=k-S;rl[i]=max(0n,rl[i-1]-ce(ru[i-1-sN],k-1n));ru[i]=ru[i-1]-rl[i-sN]/k;if(i>2*sN){vl[i]=vl[i-1]+vl[i-1-sN]/j;vu[i]=vu[i-1]+ce(vu[i-sN],j-1n);}}
const v=t=>min((E+t)/2n,(32n*E-34n*t)/39n,(57n*E-96n*t)/64n);
const vv=(a,b)=>min(v(a),v(b));
function w(X,Y,Z){const u=min((66n*E-34n*Z)/107n,(153n*E-96n*Z)/256n,E-2n*Y);
return 2n*u>E+X ?u:0n;}
function cap(x,X,y,Y,z,Z){if(128n*X>25n*E)return min(D,vv(x,X));const c=vv(x+z,X+Z),d=vv(y+z,Y+Z);return min(D,max(vv(x,X),vv(y,Y),vv(x+y,X+Y),vv(x+y+z,X+Y+Z),w(X,Y,Z),w(X,Z,Y),c>X+2n*Y+Z?c:0n,d>2n*X+Y+Z?d:0n))}
const uF=(n,d)=>{if(n<=2n*d)return 0n; const i=ce(S*n,d);if(i>=10n*S)return ce(vu[L]+ru[L-sN],10n);return ce(S*(vu[Number(i)]-rl[Number(i-S)]),i)};
const lF=(n,d)=>{if(n<=2n*d)return 0n; const i=min(10n*S,S*n/d);return max(0n,S*(vl[Number(i)]-ru[Number(i-S)])/i)};
const dGap=(n,d)=>{if(n<=2n*d)return Q;const i=S*n/d;if(i>=10n*S){const j=n-10n*d;return ce(100n*d*d*Q,5n*362880n*n*n)}return ce(2n*S*ru[Number(i-S)],i)};

const upv=(l,h)=>min(ce(E+h,2n),ce(32n*E-34n*l,39n),ce(57n*E-96n*l,64n));
function wup(x,y,z){const u=min(ce(66n*E-34n*z,107n),ce(153n*E-96n*z,256n),E-2n*y);return 2n*u>=E+x?u:0n}
function capup(x,X,y,Y,z,Z){const c=upv(x+z,X+Z),d=upv(y+z,Y+Z);return min(D,max(upv(x,X),upv(y,Y),upv(x+y,X+Y),upv(x+y+z,X+Y+Z),wup(x,y,z),wup(x,z,y),c>=x+2n*y+z?c:0n,d>=2n*x+y+z?d:0n))}
function Fu(n,d){if(n<=d)return 2n*Q;const i=min(10n*S,S*n/d);return ce(S*(vu[Number(i)]+ru[Number(i-S)]),i);}
function Fl(n,d){const i=ce(S*n,d);if(i>=10n*S)return (vl[L]-ru[L-sN])/10n;return S*(vl[Number(i)]+rl[Number(i-S)])/i;}
function newcap(coords,upper,old){let ans=0n;for(let mask=8;mask<16;mask++){let a=0n,b=0n,c=0n,m=0n;for(let i=0;i<4;i++)if(mask>>i&1){a+=coords[i];b+=upper[i];}else{m=max(m,c+2n*upper[i]);c+=upper[i];}const u=min(D,vv(a,b));if(u>old&&u>b+m)ans=max(ans,u);}return ans;}

const ss4=2500n;
const cmax=226610n,delta=17n*E**5n/50n,F=2n*E**5n,outer=500n,fine=5n,tail=100000000000000000000n;
const C=x=>{const v=E-2n*x;return 5n*v**3n*E**2n-3n*v**5n};
let out=0n,bare=0n,old=0n,cnt=0,act=0;
for(let x=A;x<cmax;x+=outer){const X=min(cmax,x+outer);let loss=0n,newrate=0n;
 if(128n*X<=25n*E){
  for(let y=H;y<A;y+=step){const Y=min(A,y+step);for(let z=H;z<=y;z+=step){const Z=min(Y,z+step);const T=cap(x,X,y,Y,z,Z),P=x+y+z,PP=X+Y+Z;
   const delta=(T-PP>2n*Z?uF(D-PP,Z):uF(D-P,z))-lF(T-PP,Z);
   const alt=dGap(T-PP,Z), val=min(max(delta,0n),alt);
   loss+=ce(val*E*(Y-y)*(Z-z),y*z*z);cnt++;
  }}
  
let gain=0n;
for(let y=H;y<A;y+=ss4){const Y=min(A,y+ss4);
for(let z=H;z<y;z+=ss4){const Z=z+ss4; if(cap(x,X,y,Y,z,Z)<=X+Y+3n*Z)continue;
const old=capup(x,X,y,Y,z,Z);
for(let t=H;t<z;t+=ss4){const T=t+ss4, uu=newcap([x,y,z,t],[X,Y,Z,T],old);if(!uu)continue;
 const ds=Fl(old-x-y-z-t,t)-Fu(uu-X-Y-Z-T,T);
 if(ds>0n)gain+=ds*E*(Y-y)*(Z-z)*(T-t)/(Y*Z*T*T);
}}}
newrate=max(0n,E*lF(D-X,A)/A-loss-tail+gain);
 }
 for(let t=x;t<X;t+=fine){const T=min(X,t+fine), vnew=max(499000n,vv(t,T)-10n),vold=max(499000n,min((E+t)/2n,(57n*E-96n*T)/64n,1447840n-4n*T)-100n);
 let zz=0n,d=vold-T;if(d>2n*A+20n){
  const i=Number(S*d/A);
  let ll=0n;for(let j=1n;j<=17n;j+=2n)ll+=Q*(d-2n*A)**j/(j*d**j);zz=max(4n*E*ll/d,E*lF(d,A)/A);
 }
 const amount= max(0n,C(T)-delta)*(T-t);
 const r0=max(zz,E*lF(vnew-T,A)/A),r1=max(r0,newrate);
 old+=zz*amount/(T*F);bare+=r0*amount/(T*F);out+=r1*amount/(T*F);
 if(r1>r0)act++;
 }
}
return [old,bare,out,cnt,act].map(String);
};
stages.defects=()=>{
const Q=10n**24n,E=1000000n,E5=E**5n,ee=1000000,a=157330,c=226610,delta=170000n,t=E-delta;
const ce=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b,f=x=>{const y=E-2n*x;return y**3n*(5n*E**2n-3n*y*y)};
const T=10n**12n,Ts=1e12,Dt=170000000000,ts=830000000000;
const B=3717755911803635716307513n,K=3402903247877900071018662n;
const cc=(x)=>f(x)*Q/(2n*E5);
const bnew=x=>x<c?Math.max(0,Number(ce(cc(BigInt(x))+1n,T))-Dt):0;
const bc=new Map(); function bs(x){if(!bc.has(x))bc.set(x,bnew(x));return bc.get(x)}
if(2n*cc(BigInt(a))+2n>Q+delta*Q/E || cc(2n*BigInt(a))+1n>=delta*Q/E)throw Error('r3 or #tags test');
let L=0n, A2=0n,A4=0n,A5=0n,stat=[0,0,0],nr=0;
for(let x=BigInt(a);x<BigInt(c);x+=5n){const X=min(BigInt(c),x+5n),
 D=max(499000n,min((E+x)/2n,min(890625n-ce(3n*X,2n),1447840n-4n*X))-100n),d=D-X;
 if(d<=2n*BigInt(a)+20n)continue;if(d>=4n*BigInt(a))throw Error('rate');
 const v=d-2n*BigInt(a);let log=0n;
 for(let j=1n;j<=23n;j+=2n)log+=2n*Q*v**j/(j*d**j);
 const rate=2n*E*log/d,b=max(0n,cc(X)-delta*Q/E);
 L+=rate*b*(X-x)/(Q*X);nr++;
}
for(let x=BigInt(a);x<E/2n;x+=5n){
 const X=min(E/2n,x+5n), p=max(0n,delta*Q/E-cc(X));
 A2+=ce(p*E*(X-x),x*(E-X));
}

const h=500,hb=BigInt(h);
const facts=[1n,1n,2n,6n,24n,120n];
const repeats=(...xs)=>{let r=1n,k=1;for(let i=1;i<xs.length;i++){if(xs[i]===xs[i-1])k++;else{r*=facts[k];k=1;}}return r*facts[k];};
const volumes=new Map();
function boxvol(z,lengths){
 if(z<=0)return 0n;
 const m=lengths.length,U=lengths.map((x,i)=>x*(i===m-1?2:1));
 if(z>=U.reduce((a,b)=>a+b,0))return 2n*facts[m]*lengths.reduce((a,b)=>a*BigInt(b),1n);
 const key=[z,...lengths].join(",");
 if(volumes.has(key))return volumes.get(key);
 let s=0n,mask=1<<m;
 for(let j=0;j<mask;j++){
  let v=z,k=0;for(let i=0;i<m;i++)if((j>>i)&1){v-=U[i];k++;}
  if(v>0)s+=(k&1?-1n:1n)*BigInt(v)**BigInt(m);
 }
 volumes.set(key,s);return s;
}
const volFac=E*T,Censure=100n;
if(f(BigInt(c))*Q/(2n*E5)-delta*Q/E<10000000000000000000000n)throw Error('too little mark slack');
if(15n*(E-2n*BigInt(c))**2n*(E**2n-(E-2n*BigInt(c))**2n)<3n*E**4n)throw Error('derivative bound');
for(let x=a;x<c&&4*x<ee;x+=h)for(let y=x;y<c&&x+3*y<ee;y+=h)for(let z=y;z<c&&x+y+2*z<ee;z+=h){
 const w=Math.max(z,ee-x-y-z-3*h),p=bs(x)+bs(y)+bs(z)-ts; if(w<c)throw Error('r4 very small last');
 if(p<=0)continue;
 const lens=[Math.min(h,c-x),Math.min(h,c-y),Math.min(h,c-z)];
 const v=boxvol(ee-x-y-2*z,lens), slack=ee-x-y-z-w;
 if(!v)continue;
 const prod=BigInt(x)*BigInt(y)*BigInt(z)*BigInt(w);A4+=ce(volFac*v*BigInt(p)*BigInt(w),prod*BigInt(w+slack)*repeats(x,y,z)*2n*facts[3]);stat[0]++;
}
for(let x=a;5*x<ee;x+=h)for(let y=x;y<c&&x+4*y<ee;y+=h)for(let z=y;z<c&&x+y+3*z<ee;z+=h)for(let w=z;x+y+z+2*w<ee;w+=h){
 const v=Math.max(w,ee-x-y-z-w-4*h),slack=ee-x-y-z-w-v;let p=bs(x)+bs(y)+bs(z)+bs(w)+bs(v)-ts;
 let free=(w>=c?h:0)+(v>=c?4*h:0);
 p-=3000000*Math.max(slack-free,0);
 if(p<=0)continue;
 const V=boxvol(ee-x-y-z-2*w,[h,h,h,h]);if(!V)continue;
 const prod=BigInt(x)*BigInt(y)*BigInt(z)*BigInt(w)*BigInt(v);A5+=ce(volFac*V*BigInt(p)*BigInt(v),prod*BigInt(v+slack)*repeats(x,y,z,w)*2n*facts[4]);
 stat[1]++;
}
const aB=157330n, e=E-6n*aB;
const fac=n=>n<2n?1n:n*fac(n-1n);
const bin=(n,k)=>k>n?0n:fac(n)/(fac(k)*fac(n-k));
const y=E-2n*aB, den=2n*E**5n*fac(10n);
let av=0n;
for(let j=0n;j<=5n;j++){
 const coeff=(j<=3n?5n*E**2n*bin(3n,j)*y**(3n-j)*(-2n*e)**j:0n)
            -3n*bin(5n,j)*y**(5n-j)*(-2n*e)**j;
 av+=coeff*fac(5n)*fac(j)*(fac(10n)/fac(5n+j));
}
const A6=ce(Q*e**5n*(6n*av*E-den*(E+5n*delta)),
            fac(6n)*fac(5n)*aB**5n*(aB+e)*den);
return [A2,A4,A5,A6,stat[0],stat[1]].map(String);
};
stages.angular=()=>{

const Q=10n**24n,S=10n**48n,E=1000000n,a=157330n,e=E-3n*a;
const ce=(u,v)=>(u+v-1n)/v;
function isqrt(n){if(n<2n)return n;let z=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let w=(z+n/z)/2n;if(w>=z)return z;z=w;}}
const poly=x=>12n*x**4n-24n*E*x**3n+14n*E**2n*x*x-2n*E**3n*x;
let i2=(poly(E/2n)-poly(a))*S/E**4n;
for(let j=1n;j<=139n;j+=2n)i2+=4n*S*(E-2n*a)**j/(j*(3n*E-2n*a)**j);
let aSin=0n,bin=1n;for(let j=0n;j<70n;j++){
 let k=2n*j+1n;aSin+=S*bin*e**k/(4n**j*k*E**k);
 bin=bin*(2n*j+2n)*(2n*j+1n)/((j+1n)**2n);
}
const arc=(t,j,Eup)=>{let v=0n;for(let k=0n;k<=j;k++){
 let q=2n*k+1n,d=q*t**q;if(k%2n===0n)v+=(Eup?ce(S,d):S/d);else v-=(Eup?S/d:ce(S,d));
}return v;};
let pi=16n*arc(5n,40n,true)-4n*arc(239n,19n,false);
let rad=isqrt((E*E-e*e)*S*S/(E*E)),u=isqrt(3n*S*S)+1n;
let z=e*rad*(5n*E*E-2n*e*e)/E**3n+3n*aSin-ce(pi,2n);
if(z<=0n)throw Error("positive radial numerator required");
let i3=5n*z*S/(18n*u);
return [i2,i3,i2+i3,(i2+i3)*Q/S].map(String);

};
const expected={
 rough3:["3689659392589348749953101","33953626643953390701079","75000000000000000000","3723688019233302140654180","4322340"],
 rough4:["5932107429666424346667","2141342820113020262454","146804","358079"],
 coupon:["221069941293220063311607","221691783628795346764246","222475183760803375933288","1462725","4286"],
 defects:["111231668119332855093171","1306366657732256356798","943177284855548437193","437856221826437627","256725","12260177"],
 angular:["1348168396181776044043120660904875298261685959704","335179920938646282476014011321457009806994151001","1683348317120422326519134672226332308068680110705","1683348317120422326519134"]
};
function combine(data){
 const q=10n**24n,ce=(u,v)=>(u+v-1n)/v;
 const B=BigInt(data.rough3[3])-BigInt(data.rough4[0]);
 const L=BigInt(data.coupon[2]),K=3391366285000000000000000n;
 const A=data.defects.slice(0,4).reduce((s,x)=>s+BigInt(x),0n);
 const upper=ce(83n*B,100n)-L+ce(K*A,q),meanLower=BigInt(data.angular[3]);
 return {scale:String(q),B:String(B),L:String(L),K:String(K),A:String(A),
 highUpper:String(upper),meanLower:String(meanLower),centeredUpper:String(upper-meanLower)};
}
function check(k,x){if(JSON.stringify(expected[k])!==JSON.stringify(x))throw Error("Directed result changed at "+k);}
const mode=process.argv[2]||"combine";
if(mode==="combine")console.log(JSON.stringify(combine(expected),null,2));
else if(mode==="all"){const data={};for(const k of Object.keys(stages)){data[k]=stages[k]();check(k,data[k]);console.log(k,JSON.stringify(data[k]));}console.log(JSON.stringify(combine(data),null,2));}
else if(stages[mode]){const x=stages[mode]();check(mode,x);console.log(JSON.stringify(x));}
else throw Error("Use rough3, rough4, coupon, defects, angular, combine, or all.");
