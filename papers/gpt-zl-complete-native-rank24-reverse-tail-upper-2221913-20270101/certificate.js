// Directed whole actual rank2 x rank4 debit using the 4.806514 source bill.
const S=10n**24n,ceil=(a,b)=>(a+b-1n)/b;
const U=(a,b)=>ceil(a*S,b),D=(a,b)=>a*S/b;
const mul=(a,b)=>ceil(a*b,S),mdl=(a,b)=>a*b/S;
const div=(a,b)=>ceil(a*S,b);
function lg(a,b,up){
 if(a<b||b<=0n)throw 'log';
 if(a===b)return 0n;
 const z=up?U(a-b,a+b):D(a-b,a+b), z2=up?mul(z,z):mdl(z,z);
 let p=z,v=0n;
 for(let j=0n;j<45n;j++){v+=up?ceil(p,2n*j+1n):p/(2n*j+1n);p=up?mul(p,z2):mdl(p,z2);}
 return 2n*(v+(up?ceil(p*S,91n*(S-z2)):0n));
}
function J(a,b,n){
 let q=0n;for(let i=0n;i<n;i++){
 let l=a+(b-a)*i/n,h=a+ceil((b-a)*(i+1n),n);
 q+=mul(h-l,div(lg(h-2n*S,S,true),l-S));
 }
 return q;
}
const tlo=D(249n,448n),shi=U(249n*19n,448n*3n);
const cross=2n*div(S+J(3n*S,shi,20000n),tlo); // C(3/19)
if(cross>=D(19n,5n))throw 'rough envelope fails';
const cLow=U(14n,25n); // 2/(25/7)
const c1=mul(cLow,S+J(3n*S,U(25n,7n),20000n));
const ln2=lg(2n,1n,true);
const A2=16n*mul(ln2,lg(50n,43n,true)); // -ln(1-.14)
const A1=4n*mul(c1,ln2);
const A0=U(12n,5n)+4n*(mul(U(3n,5n),lg(300n,133n,true))+U(7n,20n)); // (3/19)/(.07)=300/133, (19/5)(.25−3/19)=7/20.
const C4=A0+A1+A2;if(C4>=U(9069n,1000n))throw 'D4 tariff fails';
function atanInv(q,up){
 let z=0n;for(let j=0n;j<(up?41n:40n);j++){
  const d=(2n*j+1n)*q**(2n*j+1n);
  z+=(j%2n===0n?(up?ceil(S,d):S/d):-(up?S/d:ceil(S,d)));
 }return z;
}
const pi=U(314159265359n,100000000000n);
if(16n*atanInv(5n,true)-4n*atanInv(239n,false)>=pi)throw 'Machin receipt';
let zeta3lo=0n;for(let j=1n;j<=10000n;j++)zeta3lo+=S/(j*j*j);
const D4=ceil(mul(mul(pi,pi),ln2),3n)-3n*zeta3lo/2n;
if(D4>=U(477278n,1000000n))throw 'd4 bound fails';
const K0=U(3391366285n,1000000000n), C2=U(4806514n,1000000n);
const s=D(4557n,10000n),l=S/2n-s;
const old=mul(C2,D4);
const I=ln2-mdl(s,lg(10000n,4557n,false))-mdl(S-s,lg(10000n,5443n,false));
const whole=mul(C2-2n*mdl(l,K0),D4)+2n*mul(C4,I);
if(whole>=U(2222n,1000n))throw 'target fails';
console.log('Scale',S);console.log('C(3/19) upper',cross);console.log('c1 upper',c1);console.log('A2,A1,A0 upper',A2,A1,A0);console.log('C4 upper',C4);console.log('d4 upper',D4);console.log('old 4.806514 d4',old);console.log('entropy tail upper',I);console.log('whole upper',whole);
