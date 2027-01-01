"use strict";
// GPT and ZL, uniform ordered-ratio cube upper for the full negative rank-seven source.
const N=13,K=6,S=N**6,Q=10n**19n;
const lo=new Int32Array(7), hi=new Int32Array(7), ts=new Uint8Array(6);lo[6]=hi[6]=S;let carried=0n,positive=0;
for(let idx=0;idx<S;idx++){
 let v=idx; for(let i=0;i<6;i++){ts[i]=v%N;v=Math.floor(v/N);}
 let A=S,B=S;
 for(let i=5;i>=0;i--){lo[i]=lo[i+1]/N*ts[i];hi[i]=hi[i+1]/N*(ts[i]+1);A+=lo[i];B+=hi[i];}
 // y_i extrema are integers at common scale S; for i>=0 the parent is a multiple of N.
 if(B<=2*S)continue;
 let q=0;
 for(let b=0;b<8;b++){
  let mn=0,mx=0,par=0;for(let i=3;i<6;i++){if((b>>(i-3))&1){mn-=hi[i];mx-=lo[i];par^=1;}else{mn+=lo[i];mx+=hi[i];}}
  const z0=K*(-S+lo[1]+lo[2]+mn),z1=K*(-S+hi[1]+hi[2]+mx);
  const h0=K*(S+lo[1]+lo[2]-mx),h1=K*(S+hi[1]+hi[2]-mn);
  let t=0;
  if(!par){for(let l=0;l<K;l++){let c=K-2*l,d=2*(l+1)-K;
    const Z=z1+c*(c>=0?hi[0]:lo[0]),H=h1+d*(d>=0?hi[0]:lo[0]);t+=Math.max(0,Math.min(2*K*hi[1],Z,H));}
   q+=t;
  }else{for(let l=0;l<K;l++){let c=K-2*(l+1),d=2*l-K;
    const Z=z0+c*(c>=0?lo[0]:hi[0]),H=h0+d*(d>=0?lo[0]:hi[0]);t+=Math.max(0,Math.min(2*K*lo[1],Z,H));}
    q-=t;
  }
 }
 if(q>0){positive++;const den=BigInt(A)**2n*BigInt(K*K);carried+=(8n*Q*BigInt(q)+den-1n)/den;}
}
console.log("grid",N,"inner cells",K,"positive upper cells",positive,"b7 integral upper ticks per 1e19",String(carried));
{const paid=[143449688780n,29432375449n,11598221608n,7938921137n],before=(paid[0]+paid[1]+paid[2])*10n**7n+carried,tail=paid[3]*10n**7n,den=Q*10n**9n;const up=(a,b)=>(a+b-1n)/b;const w=4n*den+3391366285n*before+4000000000n*tail,cl=4n*Q+4n*(before+tail);if(carried!==496725702106286797n||positive!==1421861||up(w*10n**12n,den)!==4825853786085n||up(cl*10n**12n,Q)!==4968367108739n)throw Error("full receipt");console.log("complete physical upper ticks (WZS and classical)",String(up(w*10n**12n,den)),String(up(cl*10n**12n,Q)));}

{// All printed endpoints are outward integer ticks in units of 10^-12.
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
for(const [K,debt] of [[3391366285000n,825853786085n],[4000000000000n,968367108739n]]){
  const [a,b]=bounds(y=>J(y,K),debt*tick);const [c,d]=bounds(y=>T(y,K),D);
  console.log(String(K),String(T(a,K)[0]/tick),String(ceil(T(b,K)[1],tick)),String(J(c,K)[0]/tick),String(ceil(J(d,K)[1],tick)));
}
}