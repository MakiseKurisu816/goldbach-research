"use strict";
const Q=10n**30n,E=10000n, loI=100, hiI=100000;
const ce=(a,b)=>(a+b-1n)/b;
function at(n,d) {
  if(n===0n)return [0n,0n];
  let lo=0n,hi=0n,num=n,den=d;
  for(let j=0n;j<=30n;j++){
    let dd=(2n*j+1n)*den;
    if(j%2n){lo-=ce(Q*num,dd);hi-=Q*num/dd;}
    else {lo+=Q*num/dd;hi+=ce(Q*num,dd);}
    num*=n*n; den*=d*d;
  }
  lo-=ce(Q*num,63n*den);
  return [lo,hi];
}
let a=at(1n,5n),b=at(1n,239n);
const PiL=16n*a[0]-4n*b[1],PiU=16n*a[1]-4n*b[0];
function bAt(x) {
  if(2n*x<=E){let [l,h]=at(x,E);return [PiL/2n-h,ce(PiU,2n)-l];}
  if(x>=2n*E)return at(E,x);
  let delta=E-x,d=E+x,[l,h]=at(delta<0n?-delta:delta,d);
  if(delta<0n)[l,h]=[-h,-l];
  return [PiL/4n+l,ce(PiU,4n)+h];
}
function expLow(v){let ret=Q,t=Q;for(let j=1n;j<=64n;j++){t=t*v/(Q*j);ret+=t;}return ret;}
if(expLow(30n*Q)<2n*10n**12n*Q) throw Error("tail exp certificate");
let htail=Q/10n**12n, integral=0n, blR=bAt(BigInt(hiI))[0], A0=0n;
const fac8=40320n;
function p8(t,up){const T=t*t/Q; if(!up)return T*T*T*T/(Q**3n*fac8);
  const X=ce(t*t,Q);return ce(X**4n,Q**3n*fac8);
}
for(let i=hiI-1;i>=loI;i--){
  let x=BigInt(i),xp=x+1n,e=expLow(PiL*x/E);
  let h=ce(2n*Q*Q*E*E,(E*E+x*x)*(e-Q));
  htail+=ce(h,E);
  let [bl,bu]=bAt(x), A=htail+bu;
  if(2n*A>=10n*Q)throw Error("smooth kernel bound");
  let upA=p8(2n*A,true),upB=p8(2n*bu,true),lowB=p8(2n*blR,false);
  let A2=ce(4n*A*A,Q),B2=ce(4n*bu*bu,Q),BL2=4n*blR*blR/Q;
  let sum=0n;
  for(let r=8n;r<=48n;r+=2n){
    sum+=upA+(r%4n===0n?upB:-lowB);
    let v=(r+1n)*(r+2n)*Q;
    upA=ce(upA*A2,v);upB=ce(upB*B2,v);lowB=lowB*BL2/v;
  }
  sum+=ce(52n*upA,25n);
  integral+=ce(sum*(E*E*xp*xp+xp**4n), E**5n);
  blR=bl;
  if(i===loI)A0=A;
}
if(100n*A0>=369n*Q)throw Error("lower-z kernel bound");
let mid=ce(15n*Q*integral,4n*PiL);
// exp(7.4)<1638 via 64 terms and geometric error bounded by twice the next term.
let term=Q,Eup=Q;
for(let j=1n;j<=64n;j++){term=ce(37n*term,5n*j);Eup+=term;}
Eup+=2n*ce(37n*term,5n*65n);
if(Eup>=1638n*Q)throw Error("small-tail exp certificate");
// 4/pi<1.274; small tail bracket <=821*(.01/z)^1.274.
if(1274n*PiL<=4000n*Q)throw Error("Euler tail power");
let I0=ce(821n*1000n*Q,1726n*100n**3n)+ce(821n*1000n*Q,3726n*100n**5n);
let low=ce(15n*Q*I0,4n*PiL);
let Iinf=ce(2n*256n*1001n*Q,1000n*fac8*5n*10n**5n)+ce(2n*256n*1001n*Q,1000n*fac8*3n*10n**3n);
let high=ce(15n*Q*Iinf,4n*PiL);
let cap=mid+low+high, tari=ce(3391366285n*cap,1000000000n);
console.log([PiL,PiU,A0,mid,low,high,cap,tari].map(String));
{
const Q=10n**24n,E=1000000n,K=3391366285n,G=209565291052466949415035n-86310088536206643016659n;
const ce=(a,b)=>(a+b-1n)/b;
function isqrt(n){if(n<=1n)return n;let x=1n<<BigInt((n.toString(2).length+1)>>1);for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
for(const t of [44000n,44400n,44415n]){
 let I2=ce(12n*Q*t**4n,E**4n)-24n*Q*t**3n/E**3n+ce(14n*Q*t*t,E*E)-2n*Q*t/E;
 for(let j=1n;j<=20n;j++)I2+=ce(2n*Q*t**j,j*E**j);
 I2+=ce(2n*Q*t**21n,21n*E**20n*(E-t));
 let I3=0n;
 for(let x=5n;x<=t;x+=5n){let z=2n*x*E-3n*x*x;I3+=ce(100n*z*(isqrt(z*Q*Q)+1n),E**4n);}
 const U=ce(K*(I2+I3),1000000000n);
 console.log([t,I2,I3,U,G-U].map(String));
}
}
