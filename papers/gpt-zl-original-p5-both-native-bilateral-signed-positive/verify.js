"use strict";
const Q=10n**24n,E=2000000n,a=314660n,side=2000n,Dn=56240n,Dd=100000n;
const ce=(n,d)=>(n+d-1n)/d, max=(...z)=>z.reduce((a,b)=>a>b?a:b), min=(...z)=>z.reduce((a,b)=>a<b?a:b), pos=x=>max(0n,x), abs=x=>x<0n?-x:x;
const denC=2n*E**5n,E2=E*E,Kp=3578n;
let r4=0n,boxes=0;
function score4ticks(c){
 let rn=0n,G=[0n,0n,0n];
 for(let s=0;s<16;s++){
   let p=0n,count=0;for(let j=0;j<4;j++)if((s>>j)&1){count++;p+=c[j];}
   let Y=E-2n*p;if(Y<=0n) continue;let sg=count%2?1n:-1n,Y2=Y*Y;
   rn+=sg*Y*Y2*(5n*E2-3n*Y2);
   let g=-sg*30n*E*Y2*(E2-Y2);
   for(let j=0;j<3;j++)G[j]+=BigInt(((s>>j)&1)-(s>>3))*g;
 }
 const variation=G.reduce((a,b)=>a+abs(b),0n);
 return ce(Q*pos(rn*2n*E + variation*side + 204n*side**2n*(denC/E)),denC*2n*E);
}
for(let x=a;4n*x<E;x+=side)for(let y=x;x+3n*y<E;y+=side)for(let z=y;x+y+2n*z<E;z+=side){
 const t=E-x-y-2n*z, V=pos(t)**3n-2n*pos(t-side)**3n+2n*pos(t-3n*side)**3n-pos(t-4n*side)**3n;
 const u=max(z,E-x-y-z-3n*side), X=x+side/2n,Y=y+side/2n,Z=z+side/2n;
 if(V<0n)throw "volume";
 r4+=ce(E*V*score4ticks([X,Y,Z,E-X-Y-Z]),12n*x*y*z*u);boxes++;
}
let r3=0n;
for(let s=2n*a;s<668000n;s+=200n){
 const T=min(668000n,s+200n),u=max(0n,2n*(a*a+(s-a)**2n+(E-s)**2n)-E2);
 r3+=ce(30n*Q*u*((T-2n*a)**2n-(s-2n*a)**2n),2n*E**4n);
}
const r5=ce(Q*(E-5n*a)**4n,E**4n);
const r6=ce(64n*Q*(E-6n*a)**5n*E,86400n*a**5n*(E-5n*a));
const positive=r3+r4+r5+r6, adverse=ce(2n*Kp*positive,1000n);
function loLog(n,d){let z=0n;for(let k=1n;k<=59n;k+=2n)z+=2n*Q*n**k/(k*d**k);return z;}
function hiLog(n,d){let z=0n;for(let k=1n;k<=59n;k+=2n)z+=ce(2n*Q*n**k,k*d**k);return z+ce(2n*Q*n**61n,61n*d**59n*(d*d-n*n));}
const root=2n*Dd*loLog(7n*Dn-2n*Dd,7n*Dn)/Dn;
const W=10n**40n,E0=1000000n,a0=157330n,e=E0-3n*a0;
function iroot(n){if(n<2n)return n;let z=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let w=(z+n/z)/2n;if(w>=z)return z;z=w;}}
const Prim=x=>12n*x**4n-24n*E0*x**3n+14n*E0**2n*x*x-2n*E0**3n*x;
let I2=(Prim(E0/2n)-Prim(a0))*W/E0**4n-1n;
for(let j=1n;j<=139n;j+=2n)I2+=4n*W*(E0-2n*a0)**j/(j*(3n*E0-2n*a0)**j);
let as=0n,bin=1n;
for(let j=0n;j<70n;j++){let k=2n*j+1n;as+=W*bin*e**k/(4n**j*k*E0**k);bin=bin*(2n*j+2n)*(2n*j+1n)/((j+1n)**2n);}
function atan(q,stop,upper){let v=0n;for(let j=0n;j<=stop;j++){let k=2n*j+1n,d=k*q**k;v+=j%2n===0n?(upper?(W+d-1n)/d:W/d):-(upper?W/d:(W+d-1n)/d);}return v;}
const piHi=16n*atan(5n,38n,true)-4n*atan(239n,19n,false);
const rr=iroot((E0*E0-e*e)*W*W/(E0*E0)),rt=iroot(3n*W*W)+1n;
const Z=e*rr*(5n*E0*E0-2n*e*e)/E0**3n+3n*as-(piHi+1n)/2n;
const I3=5n*Z*W/(18n*rt), Ih=(I2+I3)*10n**24n/W;
if(Ih<1683347090285887548016949n)throw "I_H lower";
const IH=1683347090285887548016949n,PH=3248121000000000000000000n;
function B(t,upper){let n=60n*Q*t*t*(E-2n*t)*(-E2+8n*E*t-12n*t*t);return (upper?ce(n,E**5n):n/E**5n);}
function V(t){let s=0n;for(let k=4n;k<=5n;k++)if(k*t<E){
 let fac=k===4n?144n:2880n;
 s+=ce(Q*E*(E-k*t)**(k-1n),fac*t**(k-1n)*(E-(k-1n)*t));
}return s;}
let lower=0n,steps=0;
for(let t=333334n;t<395400n;t+=200n){let T=min(395400n,t+200n);
 const L=root-4n*hiLog(7n*T-E,5n*T+E)-75n*Q/100000n;
 const C=L*IH/Q-PH-ce(Kp*V(T),1000n);
 if(C<=0n) throw "layer";
 lower+=pos(B(T,false)-B(t,true))*C/Q;steps++;
}
const gamma=83n*(B(395400n,false)-B(333334n,true))/100n;
if(gamma<132481309683031223264003n)throw "affine coefficient";
const bRaw=t=>60n*t*t*(E-2n*t)*(-E2+8n*E*t-12n*t*t);
const gammaExact=83n*Q*(bRaw(395400n)-bRaw(333334n))/(100n*E**5n);
console.log([boxes,r3,r4,r5,r6,positive,adverse,steps,lower,lower-adverse,gammaExact].map(String));