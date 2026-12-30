// Directed exponent checks, ticks 10^-6. theta=7/32.
const D=1000000n, theta=7n;
const chk=(v,m)=>{if(!v)throw Error(m)};
const w=(x,y)=>[547n*D-696n*x-334n*y,364n*D-401n*x-295n*y];
const long=w(523080n,522760n),tail=w(539050n,501020n);
chk(long.every(x=>x>0n)&&tail.every(x=>x>0n),'true moving two-free walls');
const eps=5n,u=48200n,s=522750n,v=193100n, q2lo=145000n;
// first margin; second when crossing or not; third/fourth numerator scaled by 32
const low=[100n-eps,D-8n*eps-(2n*s+2n*u-q2lo),
 D-8n*eps-(2n*280000n+145000n+2n),
 32n*(2n*D-15n*eps-u-3n*v-2n*s)-7n*D,
 32n*(2n*D-15n*eps)-46n*u-68n*v-78n*s];
chk(low.every(x=>x>0n),'low-h Rosser walls');
const a0=280000n,a1=476990n,c=1n,q1=a0-30n,q2=522800n-a0;
const high=[30n-eps,D-8n*eps-a1-522800n-2n*c,
 32n*(2n*D-15n*eps-a0-q1-5n*q2-2n*c)-7n*D,
 32n*(2n*D-15n*eps)-46n*a0-32n*q1-146n*q2-78n*c];
// add a tiny first-wall reserve loss chosen inside fixed mesh later
chk(high.every(x=>x>0n),'high-h two-bin walls');
const d=.00001; // printed analytic delta below; exact integer ticks:
const dd=10n,eps2=2n, TT=538920n,lo=78100n,hi=233100n;
const med=[dd-eps2, D-8n*eps2-(2n*TT-lo+2n*dd),
 32n*(2n*D-15n*eps2-2n*TT-3n*hi-2n*dd)-7n*D,
 32n*(2n*D-15n*eps2)-78n*TT-68n*hi-78n*dd];
const mb=D-8n*eps2-(TT+333334n+dd+2n);
chk(med.every(x=>x>0n)&&mb>0n,'fixed-rank prefix and two-bin walls');
const rec={long:long.map(String),tail:tail.map(String),low:low.map(String),high:high.map(String),med:med.map(String),mb:String(mb)};
console.log(rec);
