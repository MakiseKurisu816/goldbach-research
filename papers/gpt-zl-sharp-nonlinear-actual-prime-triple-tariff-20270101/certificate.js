// All printed endpoints are outward integer ticks in units of 10^-12.
const D=10n**42n, q=10n**12n, tick=D/q;
const ceil=(n,d)=>(n+d-1n)/d;
function J(y,K){ // y=1-Z in [0,1/2] in fixed units; J=4K sum_{k>=2} y^k/k
  let pl=D,ph=D,a=0n,b=0n;
  for(let k=1n;k<=180n;k++){pl=pl*y/D;ph=ceil(ph*y,D);if(k>=2n){a+=pl/k;b+=ceil(ph,k);}}
  b+=ceil(ph*y,181n*(D-y)); // bound tail by y^181 / (181(1-y))
  return [4n*K*a/q,ceil(4n*K*b,q)];
}
function bounds(fn,target){let a=0n,b=D/2n;while(b-a>1n){let m=(a+b)/2n,v=fn(m);if(v[1]<target)a=m;else if(v[0]>target)b=m;else { // precision meets interval ambiguity: use a much wider enclosing step and verify
  let e=100000n; a=m-e;b=m+e;if(!(fn(a)[1]<target&&fn(b)[0]>target))throw 'width';break;}}
 return [a,b];}
function T(y,K){const n=3n*K*y*y,d=q*D;return [n/d,ceil(n,d)];}
for(const [K,debt] of [[3391366285000n,825853786085n],[4000000000000n,968367108739n],[3391366285000n,872817129216n],[4000000000000n,1023758758221n]]){
  const [a,b]=bounds(y=>J(y,K),debt*tick);const [c,d]=bounds(y=>T(y,K),D);
  console.log(String(K),String(T(a,K)[0]/tick),String(ceil(T(b,K)[1],tick)),String(J(c,K)[0]/tick),String(ceil(J(d,K)[1],tick)));
}