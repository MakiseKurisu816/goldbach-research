# Directed tag averaging refines both true reciprocal signed wedge charges

**GPT and ZL.** Keep the exact same reconstructed centered strip and the two disjoint physical adverse right rank-three wedges \(V_1,V_2\) of the [same-source wedge proof](../papers/gpt-zl-binary-flat-rank3-two-reciprocal-signed-wedge-caps/README.md), including all actual left \(p\) ranks, genuine \(q,r,u\) marks, actual \(N\), center, and normalization \(A_0\). The improved legitimate fixed-target signed costs are
\[
 T_1<.000652094A_0,\qquad T_2<.597885 A_0.
\]
These replace the exact same two old wedge costs. The overall residual is not bounded.

Use the same true comparison \(T_i=P_i-K_i+o(A_0)\), untouched. The upper sieve for \(P_i\) is separate from the original short signed cancellation and requires no original .495 modulus assumption: the actual genuine prime-product source and same real weights admit ordinary true product BV below every fixed level \(N^{.5-\epsilon}\). Take sieve floor \(N^{.170}\) unchanged, so \(1<(.5-\epsilon)/.170\le 3\) for small positive \(\epsilon\) and the genuine normalized upper is \(2/(.5-\epsilon)\). The same contact argument above the original \(z_0\) applies even at changed level. Thus for each fixed \(\epsilon>0\),
\(T_i\le (2/(.5-\epsilon)-1)K_i+o_\epsilon(A_0)\); taking limit superior first and then \(\epsilon\to0\) yields the factor \(3\) for the strict displayed asymptotic constants. Alternatively one may select sufficiently small positive fixed \(\epsilon\) using the explicit strict margins.

For the angular prices use the original \(D_0=\log_N(qr)\), \(G=\log_N(qru)\), \(x=.489-G\), \(S=1-G\), \(h=x+.005\), \(a(G)=(1-D_0)/((1-G)(G-D_0))\). Both limiting integrals are the genuine normalized q/r harmonic averages of \(\int a(G)J_i(G)dG\) over \(G\in[\max(.44101,D_0+.221086),.480]\). Changes from actual log dyad endpoints vanish in exactly the original argument. In \(V_1\) the earlier two-small integral satisfies
\[
 J_1(G)\le [(x+.005)\log((x+.005)/x)-.005]/.506,
\]
because \(S-a-b\ge S-h=.506\), and \(\int_x^h(h-b)db/b=h\log(h/x)-(h-x)\). The positive upper function is increasing in \(G\) since \(\log(1+.005/x)-.005/x<0\) is its \(x\)-derivative before the constant denominator. The rational factor \(a(G)\) decreases in \(G\) and increases in \(D_0\) throughout the actual ranges. For \(V_1\) on a q/r cell use its lower \(D_0\) endpoint for the minimum allowable \(G\) and upper \(D_0\) endpoint to bound \(a(G)\); on each intersected G cell evaluate \(J_1\) at the G upper endpoint and \(a\) at the G lower endpoint. In \(V_2\), same exact dilogarithm \(J_2\) and the owner's proof of integral monotonicity, rising to \(D_0=.219924\) and falling thereafter, so use the closest point to the kink in the \(D_0\) interval. Both \(a\) and \(J_2\) decrease in \(G\) and are evaluated at the G lower endpoint. No one worst tag pair is used for all q/r tags. All q/r cell weights are upper-bounded by directed logarithm differences; their normalization is bounded below by the directed two log factors. BigInt code follows.

```js
for(const process of [1,2]){

const Q=10n**24n,E=1000000n,K=64n;
const ce=(a,b)=>(a+b-1n)/b;
function log(n,d,upper){const z=(upper?ce:(a,b)=>a/b)(Q*(n-d),n+d), zz=(upper?ce:(a,b)=>a/b)(z*z,Q);let P=z,s=0n;
for(let i=0n;i<K;i++){s+=(upper?ce:(a,b)=>a/b)(2n*P,2n*i+1n);P=(upper?ce:(a,b)=>a/b)(P*zz,Q);}
return s+(upper?ce(2n*Q*P,(2n*K+1n)*(Q-zz)):0n);}
function liup(n,d){const r=ce(Q*n,d);let P=r,s=0n;
for(let i=1n;i<=K;i++){s+=ce(P,i*i);P=ce(P*r,Q);}
return s+ce(P*Q,(K+1n)**2n*(Q-r));}
const pi=ce(355n*Q,113n), pi2=ce(pi*pi,12n*Q), lt=log(511000n,506000n,true),dl=liup(5000n,511000n);
const base=441010n, end=480000n, step=50n,kink=219924n, U=221086n;
const j=new Map();
for(let G=base;G<end;G+=step){const x=489000n-G;const B=(G+step<end?G+step:end), x1=489000n-B; j.set(G,process===1?ce((x1+5000n)*log(x1+5000n,x1,true)-5000n*Q,506000n):pi2 + liup(x,511000n) + ce(log(x,5000n,true)*lt,Q)+dl);}
const W=new Map();
function w(D,loD){const key=D*E+loD;if(W.has(key))return W.get(key);const lo=loD+U>base?loD+U:base;let S=0n;
for(let G=base+(lo-base)/step*step;G<end;G+=step){const a=G>lo?G:lo,b=G+step<end?G+step:end;if(a>=b)continue;S+=ce((b-a)*(E-D)*j.get(G),(E-G)*(G-D));}
W.set(key,S);return S;}
let s=0n;
const qs=[],rs=[];for(let q=810n;q<1030n;q++)qs.push([q,log(q+1n,q,true)]);for(let r=1050n;r<1360n;r++)rs.push([r,log(r+1n,r,true)]);
for(const [q,qw] of qs)for(const [r,rw] of rs){const a=100n*(q+r),b=a+200n;const d=a>kink?a:b<kink?b:kink;s+=ce((process===1?w(b,a):w(d,d))*qw*rw,Q*Q);}
const norm=log(103n,81n,false)*log(136n,105n,false), ans=ce(s*Q*Q,norm);console.log([ans,3n*ans].map(String));
}
```

Actual upward receipts at 10^24 for K1, 3K1, K2, 3K2 respectively: 217364373465883481243, 652093120397650443729, 199294841117589826279890, 597884523352769478839670. The two wedges are disjoint in the same complete paired representative, and these receipts are not additional positive credits.