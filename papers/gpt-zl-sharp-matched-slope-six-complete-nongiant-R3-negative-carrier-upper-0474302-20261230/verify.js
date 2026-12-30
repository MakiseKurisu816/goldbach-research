"use strict";
const Q=10n**30n, ceil=(a,b)=>(a+b-1n)/b;
function squareRoot(n){
  if(n===0n)return 0n;
  let a=1n<<(BigInt(n.toString(2).length)+1n)/2n;
  for(;;){const b=(a+n/a)/2n;if(b>=a)return a;a=b;}
}
function atanInv(q, terms){
  let lo=0n, hi=0n;
  for(let j=0;j<terms;j++){
    const k=BigInt(2*j+1), d=k*q**k;
    if(j%2===0){lo+=Q/d;hi+=ceil(Q,d);}
    else {lo-=ceil(Q,d);hi-=Q/d;}
  }
  const k=BigInt(2*terms+1), r=ceil(Q,k*q**k);
  if(terms%2===0)hi+=r;else lo-=r;
  return [lo,hi];
}
function logUpper(v,w){
  const n=v-w,d=v+w,n2=n*n,d2=d*d;
  if(n<0n||n>=d)throw Error("log range");
  let x=n,y=d,z=0n;
  for(let k=1n;k<=119n;k+=2n){z+=ceil(2n*Q*x,k*y);x*=n2;y*=d2;}
  return z+ceil(2n*Q*x*d2,121n*y*(d2-n2));
}
const s=squareRoot(2n*Q*Q);
if(s*s>2n*Q*Q||(s+1n)**2n<=2n*Q*Q)throw Error("root");
const xl=(3n*Q-s-1n)/7n, xu=ceil(3n*Q-s,7n);
const piU=16n*atanInv(5n,45)[1]-4n*atanInv(239n,30)[0];
const iU=ceil(piU*piU,3n*Q)-29n*Q/9n;
const kU=ceil(4n*Q,9n)-28n*xl**3n/(3n*Q*Q)+ceil(5n*xu*xu,Q)+xu+ceil(logUpper(3n*(Q-2n*xl),Q),2n);
const hi=(39215545509305544458882n+2222319293326606763602n)*1000000n;
const k4=358145320364n*1000000000000000000n;
const gross=ceil((6n*Q+k4)*iU,Q)+ceil(kU*hi,Q);
const expected=[67645911474230650722608111867n,1066655651844037425361575011296n,474302468173713716765369128957n];
const out=[iU,kU,gross];
for(let i=0;i<out.length;i++)if(out[i]!==expected[i])throw Error("receipt "+i);
console.log(out.map(String).join("\n"));
