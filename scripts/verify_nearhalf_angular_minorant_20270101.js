// Exact integer verification of the Round 21 selected-divisor angular minorant.
// Run with Node.js. No external packages or floating point LP solver required.
"use strict";
function assert(x, m) { if (!x) throw new Error(m); }
const lo = [80,140,200,260,320,380,440,476];
const hi = [140,200,260,320,380,440,476,524];
// Coefficients divided by 10000. A..H denote successive half-open bins.
const coeff = {
 A:6428,B:5657,C:2785,D:-1565,E:-3001,F:-3307,G:-3307,H:-3129,
 AA:-6245,AB:-5486,AC:-3215,AD:-1436,AE:-301,
 BB:-5315,BC:-3043,BD:-1136,CC:-2443,AAA:1522,AAB:1830
};
const terms=Object.entries(coeff).map(([name,c])=>{
 const j=Array(8).fill(0);
 for(const ch of name) j[ch.charCodeAt(0)-65]++;
 assert(j.reduce((s,v,i)=>s+v*hi[i],0)<=524,"Selected cap");
 return {name,c,j};
});
function choose(n,k){ if(k>n)return 0; let v=1; for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return v; }
let countNo=0,countGiant=0,maxNo=-Infinity,maxGiant=-Infinity;
function visit(i,L,H,k){
 if(i===8){
  const P=terms.reduce((s,t)=>s+t.c*t.j.reduce((z,j,i)=>z*choose(k[i],j),1),0);
  // All prime factors at or below .524: total normalized angle equals 1.
  if(H>=1000){countNo++;maxNo=Math.max(maxNo,P);assert(P<=0,"No giant inequality");}
  // Unique giant normalized angle >.524: residual angle at most .476.
  if(L>0&&L<=476){
   countGiant++;const diff=P-10*Math.max(524,1000-H);
   maxGiant=Math.max(maxGiant,diff);assert(diff<=0,"Giant inequality");
  }
  return;
 }
 for(let j=0;j<=Math.floor((1000-L)/lo[i]);j++)
  visit(i+1,L+j*lo[i],H+j*hi[i],[...k,j]);
}
visit(0,0,0,[]);
assert(countNo===353&&countGiant===33&&maxNo===-2&&maxGiant===-1,"Enumeration summary");
console.log({countNo,countGiant,maxNo,maxGiant});

// Directed bounds for Buchstab function on unit cells j/1000..(j+1)/1000.
const ceil=(a,b)=>(a+b-1n)/b;
const scale=1000000000n,B=1000n;
let l=Array(12501).fill(0n),u=Array(12501).fill(0n);
let pL=Array(12502).fill(0n),pU=Array(12502).fill(0n);
let min=10n**20n,max=0n;
for(let j=1000;j<=12500;j++){
 const J=BigInt(j);
 if(j<2000){l[j]=B*scale/(J+1n);u[j]=ceil(B*scale,J);}
 else {
  l[j]=(B*scale+pL[j-1000])/(J+1n);
  u[j]=ceil(B*scale+pU[j-999],J);
 }
 pL[j+1]=pL[j]+l[j];pU[j+1]=pU[j]+u[j];
 if(j>=5950){if(l[j]<min)min=l[j];if(u[j]>max)max=u[j];}
}
assert(min===561178850n&&max===561740573n,"Buchstab enclosure");
console.log("Buchstab enclosure:",min.toString(),max.toString(),"/ 10^9");

// Exact positive rational atanh series for log(hi/lo), with tail.
const C=10n**19n;
function logBounds(a,b) {
 const n=BigInt(b-a),d=BigInt(b+a);
 let lo=0n,hi=0n;
 for(let k=0;k<12;k++){
  const j=BigInt(2*k+1),num=2n*C*n**j,den=j*d**j;
  lo+=num/den;hi+=ceil(num,den);
 }
 const j=25n;
 hi+=ceil(2n*C*n**j*d**2n,j*d**j*(d*d-n*n));
 return [lo,hi];
}
const logs=lo.map((a,i)=>logBounds(a,hi[i]));
let lower=0n,upper=0n,absUpper=0n;
for(const {name,c,j} of terms){
 let hLo=C,hHi=C,fact=1n;
 for(let i=0;i<8;i++)for(let a=1;a<=j[i];a++){
  hLo=hLo*logs[i][0]/C;
  hHi=ceil(hHi*logs[i][1],C);
  fact*=BigInt(a);
 }
 hLo/=fact;hHi=ceil(hHi,fact);
 const b=BigInt(Math.abs(c));
 if(c>=0){lower+=b*hLo;upper+=b*hHi;}
 else {lower-=b*hHi;upper-=b*hLo;}
 absUpper+=b*hHi;
}
// lower is positive here; integer floor is safe.
const sh=lower/10000n,shUpper=ceil(upper,10000n),ah=ceil(absUpper,10000n);
assert(sh>0n,"Harmonic lower");
console.log("Harmonic enclosure:",sh.toString(),shUpper.toString(),"/ 10^19");
console.log("Absolute harmonic upper:",ah.toString(),"/ 10^19");

// Use omega in [0.561459-0.000282,0.561459+0.000282], divide by Y=.08.
const num=(561459n*sh-282n*ah)*100n;
const den=1000000n*C*8n;
assert(num*10000n>7497n*den,"Angular minorant principal > .7497");
// Subtract the already paid high-q coefficient log(81/80)
// and low .5239..524 band upper coefficient .0001/.08.
const hiTail=logBounds(80,81)[1]; // scale C
const subNum=hiTail*800n+C; // denominator 800*C
const netNum=num*(800n*C)-subNum*den;
const netDen=den*(800n*C);
assert(netNum*1000n>736n*netDen,"Net middle principal > .736");
console.log("Verified principal > .7497; after endpoint subtraction > .736.");
console.log("Conservative actual lower after arbitrarily small comparison errors: .735 prime-principal units.");
