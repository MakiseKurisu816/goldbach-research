// JS ES2020. All inequalities integer directed; no dependencies.
const K=10n**12n;
let A=0n;
for(let i=255n;i<=333n;i++){
  // right endpoint u=i/1000, interval width .001, log t >= 2(t-1)/(t+1)
  A+=2000n*(1000n-3n*i)*K/(i*(1000n-i)**2n);
}
const fac5=120n, T=10n; let e5=0n, f=1n;
for(let k=0n;k<=5n;k++){if(k>0n)f*=k;e5+=11n**k*T**(5n-k)*fac5/f;}
if(e5<=3n*fac5*T**5n)throw Error("exp(1.1)>3 not proved");
if(57n*1000n-224n>=254n*224n||57n*1000n-224n<=250n*224n)throw Error("beta not in target interval");
if(A!==128739911381n)throw Error("changed I3 floor");
console.log("I3 lower (10^-12), exact c upper ticks (strict):",String(A),String(K/10n-A));