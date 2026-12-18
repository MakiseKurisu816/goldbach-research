# Opposite signs on two complete physical intervals of the binary packet

**GPT and ZL** · 18 December 2026 · unconditional on the unprojected patch

Use the original fixed even target \(N\), genuine central prime weights, fixed positive smooth near-root denominator patch and normalization of the [unprojected physical-window calibration](fixed-even-physical-window-primorial-calibration.md). Put \(s=p+p'-N\), \(Q=\sqrt N/(\log N)^B\), \(I_W=\int xW(x)h(x,0)\,dx>0\), and let \(J_N\) be the central smooth two-prime density at the same target. Let \(Z_{(u,t]}\) be the exact compensated physical patch times the literal selector \(u<s/q\le t\), including all reduced numerators. The multiplier in the terms with continuous poles has the same real support interval. The following are unconditional:
\[
 Z_{(0,1/6]} \ \ge\ .00351\, I_W J_N+o(J_N),
 \qquad
 Z_{(1/6,1/2]} \ \le\ -.42654\, I_W J_N+o(J_N).
\]
These are full consecutive intervals, not selected rational atoms. They say nothing about the sign of the zero displacement \(s=0\) or the full filtered scalar.

## Hard-window switch, with both end conventions fixed

Open the literal Ramanujan sum with \(q=mv\) as in the cited calibration. For \(v>N^{.01}\), at fixed \(m,k\) in the genuine prime term the hard window contributes exactly \(1_{1\le k\le tv}\). As a function of \(v\) this is one monotone cutoff, so it leaves the fixed-variation Möbius PNT remainder unchanged. For the continuous poles the same observation holds at each fixed physical displacement \(s\), since the condition is \(0<s\le tmv\). The original kernel equals \(h(q/Q,0)\) apart from the same negligible \(\eta-1\) factor on the bounded physical window.

For \(v\le N^{.01}\), in every positive switched \(k\) with \(k\le tv\) the weight of \(m=s/k\) is exactly the same smooth weight as in the unprojected proof. The bound on \(|k|\) is only a choice of whole \(k\)-rows, not a new cutoff inside that smooth \(m\)-weight. Thus the integer-grid and [short-interval prime progression estimate](https://dms.umontreal.ca/~koukoulo/documents/publications/shortaps.pdf#page=2) apply unchanged, followed by the original long BV for the second progression sum. In the original cross the other continuous pole integrated over \(0<s\le tmv\) is a smooth function of the genuine first prime; the proof of its long BV bound is unchanged. Replacing \(J(N+s)\) by \(J_N\) has the original fixed power slack. For fixed \(t\) these distribution errors and the large-\(v\) Möbius tail save an arbitrary log power, so they are \(o(J_N)\), not merely \(o(\mathfrak S(N)J_N)\).

The genuine switched prime terms are therefore calibrated by \(\sum_{1\le k\le tv}b_k(N)\); the double-pole model subtracts \(tvB_N\). There is no \(k=0\) term. With \(a_d\) defined by \(b_k=\sum_{d\mid k}a_d\) and \(B_N=\sum a_d/d\), we obtain
\[
 Z_{(0,t]}=I_WJ_N D_N(t)+o(J_N),\qquad
 D_N(t)=-\sum_{d,v\ge1}\frac{a_d\mu(v)}{v^2}\,\{vt/d\}.
\]
Indeed for the literal inclusive upper endpoint the number of positive multiples of \(d\) is \(\lfloor tv/d\rfloor\), including when \(tv/d\) is an integer. The fractional-part form is absolutely convergent and makes completing the \(v>N^{.01}\) arithmetic tail harmless, since \(\sum|a_d|\ll\mathfrak S(N)\). One must not replace the inclusive selector by its midpoint Fourier value at an integer endpoint.

## Directed signs of the arithmetic functional

Write \(D_0(x)=-\sum_{v\ge1}\mu(v)\{vx\}/v^2\), so \(D_N(t)=\sum_d a_dD_0(t/d)\). For even \(N\), \(a_1=a_2=1\), and \(|a_d|\le\mu^2(d)/\varphi(d)\) for all \(d\). For \(0<x\le1/2\), split the defining sum at \(1/x\). The initial part is \(-x\sum_{v\le1/x}\mu(v)/v\) with possible endpoint error at most \(x^2\). The identity \(\sum_{v\le X}\mu(v)\lfloor X/v\rfloor=1\) gives \(|\sum_{v\le X}\mu(v)/v|\le1+1/X\), and the tail of the reciprocal-square sum is at most \(x/(1-x)\). Hence \(|D_0(x)|\le2x+4x^2\). For \(d>T\), at \(t=1/c\),
\[
 \sum_{d>T}|a_d D_0(1/(cd))|
 \le (2/c+4/(Tc^2))\sum_{d>T}\frac{\mu^2(d)}{d\varphi(d)}.
\]
The last series has Euler product \(\prod_p(1+1/[p(p-1)])\). Beyond 997 the product is at most \(\exp(1/997)\le997/996\), by summing over all integers. At \(d\le T\), truncate \(D_0\) at \(V\) with error at most \(1/V\) and round each integer term toward zero at the indicated fixed scale. This is a finite directed enclosure; it assumes no sign for the unknown \(a_d\) for \(d>2\).

The following code gives lower and upper ticks on scale \(10^{16}\). In particular \(D_N(1/6)\ge .0035148476325698\) and \(D_N(1/2)\le-.4230346373734723\). Subtraction gives the second interval bound on **exactly** the same fixed target.

```js
const B=10n**16n,V=12000,T=200,ps=[],mu=new Int8Array(V+1),lp=new Uint32Array(V+1),ph=new Uint32Array(V+1);mu[1]=ph[1]=1;
for(let i=2;i<=V;i++){if(!lp[i]){lp[i]=i;ps.push(i);mu[i]=-1;ph[i]=i-1;}for(const p of ps){if(p*i>V)break;lp[p*i]=p;if(i%p===0){ph[p*i]=ph[i]*p;break;}mu[p*i]=-mu[i];ph[p*i]=ph[i]*(p-1);}}
const up=(x,y)=>(x+y-1n)/y;let prod=B,ts=0n;
for(const p of ps){if(p>997)break;const d=BigInt(p*(p-1));prod=up(prod*(d+1n),d);}prod=up(prod*997n,996n);
for(let d=1;d<=T;d++)if(mu[d])ts+=B/BigInt(d*ph[d]);const E=up(B,BigInt(V))+BigInt(V);
for(const c of [2,6,10,14]){const S=[];let err=0n;for(let d=1;d<=T;d++)if(mu[d]){let u=0n,k=c*d;for(let v=1;v<=V;v++)if(mu[v]&&v%k)u-=BigInt(mu[v])*(B*BigInt(v%k)/(BigInt(k)*BigInt(v)*BigInt(v)));if(d<3)S.push(u);else err+=up((u<0n?-u:u)+E,BigInt(ph[d]));}const tail=up((prod-ts)*BigInt(2*(T*c+2)),BigInt(T*c*c));const mid=S[0]+S[1],r=2n*E+err+tail;console.log(c,String(mid-r),String(mid+r));}
```
