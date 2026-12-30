"use strict";
const S=10n**30n, B=100000n, L=13900n;
const Kp=3391366285n, Kq=1000000000n;
const hLower=2617791733950945939323028099311n;
const h3Upper=493280038683252490681522850028n;
const betaH=994298n, betaD=1000000n;
const ceil=(x,y)=>(x+y-1n)/y;
function r(v) {
  return [v*v*B,2n*B**3n+4n*v*B**2n+6n*v*v*B+3n*v**3n];
}
function h(v) {
  return 2n*B**5n-5n*v**3n*B**2n+3n*v**5n;
}
const [rN,rD]=r(L);
const h3Price=ceil(h3Upper*Kp,Kq);
const PH2=hLower-h3Price;
const gross=rN*PH2/rD;
const beta=ceil(rN*betaH*S,rD*betaD);
let loss=0n;
for (let l=0n;l<L;l++){
  const u=l+1n,[n,d]=r(l),z=rN*d-n*rD;
  if(z<0n || h(l)<0n || u>=B) throw Error("geometry");
  // D dyadic integral upper is 2 (R(L)-R(l)) H(l)/(1-u²) times K / B.
  loss+=ceil(S*Kp*z*h(l),Kq*rD*d*B**4n*(B*B-u*u));
}
const lower=gross-loss;
const actual=[PH2,gross,beta,loss,lower].map(String);
const expected=["944898441697067648283434833268","6812126706088494965505014203","7168266620744283365391691385","4363992276036370928236439914","2448134430052124037268574289"];
if (actual.some((v,k)=>v!==expected[k])) throw Error("directed receipt");
console.log(actual);
