// Directed upper bound on the compact-source semiprime tariff.
const S=10n**24n;
const ceil=(a,b)=>(a+b-1n)/b;
const mul=(a,b)=>ceil(a*b,S);
const div=(a,b)=>ceil(a*S,b);
const rat=(a,b)=>ceil(a*S,b);
const R=(a,b)=>a*S/b;
// Upper logarithm of a rational a/b >= 1, from atanh, with positive tail.
function logU(a,b){
 if(a<b||b<=0n)throw 'invalid log';
 const z=rat(a-b,a+b),z2=mul(z,z);let p=z,q=0n;
 for(let j=0n;j<35n;j++){q+=ceil(p,2n*j+1n);p=mul(p,z2);}
 return 2n*(q+ceil(p*S,71n*(S-z2)));
}
const thN=249n,thD=448n,tN=59n,tD=500n,r0N=37n,r0D=200n;
const thetaLo=R(thN,thD),rhoHi=rat(19n,96n),s0=rat(thN*r0D,thD*r0N),st=rat(thN*tD,thD*tN);
const s0lo=R(thN*r0D,thD*r0N);
const K=3391366285n*S/1000000000n;
function J(a,b,m,extra){
 let sum=0n;for(let i=0n;i<m;i++){
  const l=a+(b-a)*i/m,h=a+ceil((b-a)*(i+1n),m);
  let f=div(logU(h-2n*S,S),l-S);
  if(extra)f=div(f,l);
  sum+=mul(h-l,f);
 }
 return sum;
}
const j0=J(3n*S,s0,2000n,false),j1=J(s0lo,st,100000n,true);
const low=8n*logU(tD,tD-tN);
const upper=low+4n*div(mul(rhoHi,S+j0),thetaLo)+4n*j1+2n*mul(S/2n-R(19n,96n),K);
if(upper>=48066n*S/10000n)throw 'target fails';
console.log('Scale',S);console.log('J0 upper',j0);console.log('J1 upper',j1);
console.log('low upper',low);console.log('total tariff upper',upper);
