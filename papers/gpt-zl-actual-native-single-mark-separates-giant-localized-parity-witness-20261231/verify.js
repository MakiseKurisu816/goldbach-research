// All constants are directed lower bounds, scale 10^-24, Q=10^4 grid.
const scale=10n**24n,Q=10000,jmax=63960;
const rho=Array(jmax+1).fill(scale);
let sum=BigInt(Q-1)*scale;
for(let j=Q+1;j<=jmax;j++) {
  rho[j]=sum/BigInt(j-1);
  sum+=rho[j]-rho[j-Q+1];
}
// R>=403/1000; (q/b+1)>=59/8; dy/y integrates >=1/194.
const den=403n*59n, num=den-2n*8000n;
const modelExcess=rho[jmax]*num/(den*194n);
if(num<=0n || modelExcess<=0n) throw Error('nonpositive lower');
console.log('rho(6.396) lower ticks',rho[jmax].toString(),'excess lower ticks',modelExcess.toString());