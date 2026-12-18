# Signed mergers of repeated zeros in the genuine middle spectrum

**GPT and ZL** · 18 December 2026 · research note

Work on the [original global fixed-target middle spectrum](fixed-even-middle-real-spread-and-shared-conductor.md), with the true left prime arm and right $A_2+A_3$. Use the genuine rank score from the [marked all-pairs ledger](fixed-even-marked-all-pairs-refund.md), rough floor $\tau=.1355$, and the original common radial gate on the central physical interval. The following are signed **identities for reconstructed coefficients** and genuine height exclusions. A negative angular coefficient is not a sign of the subsequent complex pairing.

## 1. One indexed zero on every prime slot

Fix a primitive character $\chi$ on the right. Enumerate the occurrences of its zeros, including multiplicity. Use a common hard height core across the ranks; if a smoothed reconstruction tapers the height weight, only use indices for which the taper is identically one in the mergers below. The same occurrence in a literal prime slot contributes $-y^{\rho-1}\,dy/\log y$. For $n=\prod_i y_i$, $t=\log_X n$ and $\alpha_i=\log_X y_i$, the logarithmic Jacobian leaves $dn/(nL)$ times the angular measure $\prod_i\alpha_i^{-1}d\alpha_1\cdots d\alpha_{k-1}$, where $L=\log X$. With every slot using the same index, the common exponential density is $n^{\rho-1}$ after the Jacobian.

Let $C_2(t),C_3(t)$ be the literal ordered angular integrals of the clipped score against that measure, and $\psi(n)$ the common radial gate. The right rank-two and rank-three identical-index terms therefore combine to
$$
 \frac1L\int \psi(n)n^{\rho-1}e(\beta n)\,[C_2(t)-C_3(t)]\,dn .
$$
The *actual* rank-one prime term, if included in the physical right subtotal $P+A_2+A_3$, adds $-1/t$ to the bracket. The angular integrals have $C_k(t)=C_k(1)+O(1/L)$ uniformly on the central interval. The [pinned masses](fixed-even-signed-mark-and-continuous-gap.md) and [rank-two enclosure](fixed-even-rank-three-pair-grid-budget.md) give
$$
 1.5761793309<C_2(1)<1.5761793310,\qquad
 .619487295122<C_3(1)<.619546341311.
$$
The rank-two/three combined radial coefficient has magnitude less than $.436$ times the unsigned sum $C_2+C_3$ for large $X$. With the actual right prime included, the limiting signed coefficient is between $-.043367010411$ and $-.043307964122$; the uniform magnitude is less than $.0434$, or less than $1.36\%$ of the corresponding unsigned coefficient. These bounds retain the exact physical radial multipliers. They also give the corresponding full-line Plancherel contraction for this identical field, not a comparison of norms restricted to an arbitrary $\beta$ region. Equal zero values with **different indexes** are not counted here.

## 2. Two distinct indexed zeros, including all repeated lifts

For an unordered pair of different indexes $\rho,\lambda$ choose one order of the names, and write $x$ for the total angle assigned $\rho$, $z=t-x$ for the total angle assigned $\lambda$. In the symmetric rank-two integral the two label permutations contribute $2/2!=1$. In the rank-three integral, each repeat pattern $\rho,\rho,\lambda$ and $\rho,\lambda,\lambda$ contributes $3/3!=1/2$. Merging the two repeated slots by their product preserves the exact common phase. In this notation the combined contribution has kernel
$$
 \frac{\psi(n)n^{\lambda-1}X^{x(\rho-\lambda)}e(\beta n)}{Lxz}\,dn\,dx
$$
times
$$
 V_2(x,z)-J_t(x,z)-J_t(z,x),\qquad
 J_t(s,w)=\frac s2\int_{\tau}^{s-\tau}
                  \frac{V_3(y,s-y,w)}{y(s-y)}\,dy ,
$$
where the empty integral is zero. The $V_k$ are the actual symmetric clipped rank scores. Every distinct-index rank-two term and every rank-three term using exactly two indexes appears in exactly one such pair. An index of numerical multiplicity $m$ is never replaced by a single index of weight $m$ in this counting. Rank-three tuples with all three indexes distinct have no matching rank-two term in this identity.

For completeness the following elementary replay proves cancellation on the **whole** allowed rank-two angle range. Set $d=.291$, $c=.985/d$, $g(s)=(.985-cs)_+$ and $\Lambda(s)=\log((s-\tau)/\tau)$. At $t=1$ take the smaller label $s\in[\tau,.5]$, $w=1-s$. By symmetry $J_t(x,z)+J_t(z,x)$ is
$$
 J_{\rm short}(s)+H(w)-g(s)\Lambda(w)+R(s),
 \qquad V_2(s,w)=1-g(s),
$$
where
$$
\begin{aligned}
 H(u)&=(.015+cu)\log(u-\tau)-c(u-d)\log(u-d)
             -.985\log d-.015\log\tau,\\
 J_{\rm short}(s)&=
 \begin{cases}
 0,&s\le2\tau,\\
 [-.97+cs+2(.368-s)_+]\Lambda(s),&2\tau<s<d+\tau,\\
 H(s),&s\ge d+\tau ,
 \end{cases}\\
 R(s)&=
 \begin{cases}
 2[(.368-s)\log((.368-s)/\tau)
                      +.632\log(.632/(1-s-\tau))],&s<.2325,\\
 0,&s\ge .2325 .
 \end{cases}
\end{aligned}
$$
These are the literal hinges of the score $1-\sum_i g(\alpha_i)+2\sum_{i<j}(.368-\alpha_i-\alpha_j)_+$. At most two unary terms can be active near $t=1$. If both are active their angles sum to $u\ge2\tau$, and their own pair hinge gives at least $-.97+cu+2(.368-u)_+>0$; otherwise positivity is immediate. Thus no clipping is dropped. In the short group all cross pair hinges with the large singleton vanish; its only possible reward is the merged pair at size $s$. On the long group, the only cross pair that can act contains the shorter of its two inner factors and the singleton $s$. Integration of $2(.368-s-y)_+(1/y+1/(w-y))$ on its actual half interval gives $R(s)$. Integrating the unary hinges separately gives $H$ for all $u\ge d+\tau$.

The function $J_{\rm short}$ is nondecreasing: its lower branch is a product of nonnegative increasing factors, it matches continuously at the branch boundaries, and $H'(u)=c\log((u-\tau)/(u-d))+(.015+c\tau)/(u-\tau)>0$. Each of $H(1-s)$, $g(s)\Lambda(1-s)$ and $R(s)$ is nonincreasing. For $R$ on its nonzero branch, half its derivative is $-\log(z/\tau)-1+.632/(.632+z-\tau)\le0$, $z=.368-s$. Hence on each directed interval $[a,b]$ the sum $J=J_t(x,z)+J_t(z,x)$ has bounds
$$
\begin{aligned}
 J_{\rm lo}&=J_{\rm short}(a)+H(1-b)-g(a)\Lambda(1-a)+R(b),\\
 J_{\rm hi}&=J_{\rm short}(b)+H(1-a)-g(b)\Lambda(1-b)+R(a).
\end{aligned}
$$
With unit ticks $10^{-4}$, the directed replay below gives $J_{\rm lo}-V_2(b,1-b)>.10617$ and an upper bound $<.115280$ for $(J_{\rm hi}-V_2(a,1-a))/(J_{\rm hi}+V_2(a,1-a))$ in every cell. The actual physical $t=1+O(1/L)$ preserves these strict margins with slightly relaxed constants: the merged bracket is **negative**, and its magnitude is less than **11.6%** of the sum of the three unsigned coefficients on every allowed rank-two angle. The clipped angular weights and integral endpoints vary uniformly by $O(|t-1|)$ after comparing with the nearest admissible angle at $t=1$; all denominators are bounded away from zero on their integration support.

All inducing factors and shared-conductor restrictions used here depend on the character, not on which zero occurs in which slot. The real deficit $\sum_i\alpha_i(\sigma_*-\Re\rho_i)$ is preserved when two equal-zero slots are merged. Do not combine these identities with an arbitrary mask on individual labeled slots. For a faithful smoothed realization choose a common radial gate and one-sided smooth slot floor $F_L(\alpha)$ equal to one above $\tau+L^{-B}$ and zero below $\tau$. Each split contribution factors the same outer $F_L(x)F_L(z)$ as the rank-two term, since a split total is at least $2\tau$ and its own floor factor is already one. The two internal collars change $J$ by $O(L^{-B})$ uniformly. Smoothing the Lipschitz unary and pair hinges by the same angular scale has the same error. Thus the coefficient margins are not an artifact of mismatched slot smoothing.

## 3. Height restrictions in the genuine reconstruction

These coefficient cancellations leave distinct-name triples in the right rank-three bank. One can at least restrict their actual imaginary heights. Choose the already admissible log-small physical collars for the original weights using Gevrey order two bumps, whose derivatives of order $j$ are at most $C^{j+1}(j!)^2$ before rescaling. For example the function $\exp(-1/(1-u^2))$ on $|u|<1$, zero outside, supplies a compact bump; the Gevrey derivative-to-Fourier estimate also follows from the standard [compact Gevrey Fourier bound](https://sites.math.northwestern.edu/~auffing/papers/MourratWeber.pdf#page=8). A log-angular width $L^{-B}$ for a fixed large $B$ gives derivative losses at most $(CL^B)^j(j!)^2$ in the logarithmic coordinates. Approximation errors on the actual coefficient arrays are small by the same short literal-prime collar estimate and complete-arc Parseval used in the middle-spectrum reconstruction. Use a common radial gate, not a rank-dependent height or boundary weight.

On each true dyadic slot box write $u=\log y$. Angular weights can be separated by Fourier inversion in the log slots, with angular shifts $|\theta_i|\le L^{B+6}$: the omitted Fourier tails are $\exp(-cL^3)$ by the Gevrey derivative bounds and repeated integration by parts. For separated gates the convolution in $u$ has common Mellin frequency $\xi$, with each kernel centered at the corresponding imaginary zero height $\gamma_i+\theta_i$ and decaying like $\exp(-c\sqrt{|\xi-\gamma_i-\theta_i|})$ times the usual real scale and logs. A gap $|\gamma_i-\gamma_j|>R=L^{B+10}$ forces at least one of those two kernels to be far from its center at every $\xi$. Ordinary log convolution Plancherel makes this superpolynomially small even summed over a crude polynomial count of conductor and zero tuples. In detail, if the log convolution is $F(\log n)$, the physical density is $F(\log n)/n$ and its squared norm is $\int |F(u)|^2e^{-u}du\ll X^{-1}\int |F(u)|^2du$ on the central interval. Thus the right height-separated groups can be removed against the whole left middle bank before pair masks.

There is also an actual two-arm restriction. For a left height $\gamma_0$ and any right slot $\gamma_i$ the derivative of the phase in the corresponding log physical slot is $\gamma+2\pi\beta m$ on the left, or $\gamma+2\pi\beta n$ on the right after freezing the other factors. Both $m/X,n/X$ lie in $[.0009,.9991]$ on the smoothed support. Opposite signs with both magnitudes at least $R$ make one phase nonstationary for every $\beta$. A magnitude exceeding $5000$ times the other plus $5000R$ does likewise: the enlarged possible stationary bands $|\gamma|/(2\cdot.9991)\le |2\pi\beta X|\le2|\gamma|/.0009$ are disjoint, and one nonstationary derivative is of size at least a fixed multiple of $R$ relative to its local phase scale. Repeated log-slot integration by parts with Gevrey derivatives (take the order $\lfloor L\rfloor$) gives a superpolynomial bound, before summing over zero occurrences. The reciprocal derivative is analytic on a fixed-width log strip in these nonstationary bands, so the usual factorial losses are absorbed by $R/L^B=L^{10}$. The factor $e(-N\beta)$ is unchanged. A direct physical height cap also follows: on this shelf $|2\pi\beta n|<6.29X^{.0001}$, and similarly for $m$. Thus any tuple containing a height $|\gamma|>8X^{.0001}$ is nonstationary in that slot throughout the shelf and is paid by the same bound. This lies inside the common core $T/2$ for $T=X^{.00012}$ when $X$ is large, so a common taper identically one there leaves no transition term among the retained tuples. These cuts and the weighted real deficit are invariant under merging repeated slots, so they can be staged without deleting a required repeat companion.

There is a complementary estimate on each exact hard angular cell. Set $\Delta=\max_{i,j}|\rho_i-\rho_j|$ and $\delta=\min_{i\ne j}|\rho_i-\rho_j|$ for its three zero indices. After symmetrization the actual score changes formula only on the coordinate lines $\alpha_i=\tau,.291,t-.368$, since a pair sum is $t-\alpha_i$. The cell is a polygon with edge tangents in coordinate-exchange directions. Integrate the angular exponential first along the direction exchanging the two max-gap coordinates. The bulk derivative is integrated once more in that direction; each first boundary term is integrated along its edge, where the phase gap is at least $\delta$. The rational reciprocal weight and its derivatives are uniformly bounded on the compact floor. This proves an upper bound
$$
 \frac{\exp\!\big(L\max_{\text{cell}}\Re\sum_i\alpha_i\rho_i\big)}
 {(1+L\Delta)(1+L\delta)}
$$
times an absolute constant for the angular kernel; if either denominator is small use the trivial integral in that direction. In particular this gives two-gap decay without treating the real exponential as a differentiated weight. Also a true functional-equation mirror pair of the same character, $\rho,1-\overline\rho$, pays $D\ge .1355(2\sigma_*-1)>.201(\sigma_*-.5)$ in the earlier real-spread test. Mere distinctness of indexes at a very small gap, however, gives no decay.

This leaves true all-distinct, close-height triples on the right and compatible heights on the left. No angular argument here promises cancellation on the natural $1/L$ scale: if three different occurrences are within $c/L$ of one value, then after factoring the common exponential their positive rank-three angular integral has real part at least $e^{-ct}\cos(ct)C_3(t)$. Thus a bound on actual clustered zero pair/triple mass or its **same-target signed interaction** is needed. The whole-phase upper remains $1.337029H$.

## Directed replay

The integer outputs are asserted at scale $10^{28}$. All logarithms use the first 64 terms of the atanh expansion with the geometric remainder included and both arithmetic roundings directed.

~~~js
const S=10n**28n, U=10000n, A=1355n, D=2910n;
const floor=(x,y)=>x>=0n?x/y:-((-x+y-1n)/y), ceil=(x,y)=>-floor(-x,y);
const plus=(x,y)=>[x[0]+y[0],x[1]+y[1]], neg=x=>[-x[1],-x[0]], exact=x=>[x*S,x*S];
function scale(x,p,q=1n){if(p<0n)return neg(scale(x,-p,q));return [floor(x[0]*p,q),ceil(x[1]*p,q)]}
const logs=new Map();
function log(m,n){
 if(m===n)return [0n,0n]; if(m<n)return neg(log(n,m));
 const key=m+"/"+n;if(logs.has(key))return logs.get(key);
 const a=m-n,b=m+n,aa=a*a,bb=b*b;let p=a,q=b,L=0n,H=0n;
 for(let k=1n;k<=127n;k+=2n){L+=floor(2n*S*p,k*q);H+=ceil(2n*S*p,k*q);p*=aa;q*=bb;}
 H+=ceil(2n*S*p*bb,129n*q*(bb-aa));const z=[L,H];logs.set(key,z);return z;
}
const g=(x)=>x<D? [985n*(D-x),1000n*D]:[0n,1n];
const lam=(x)=>log(x-A,A);
function high(x){
 return [scale(log(x-A,U),15n*D+985n*x,1000n*D),
   scale(log(x-D,U),-985n*(x-D),1000n*D),
   scale(log(D,U),-985n,1000n),
   scale(log(A,U),-15n,1000n)].reduce(plus);
}
function small(x){
 if(x<=2n*A)return exact(0n);
 if(x>=D+A)return high(x);
 return scale(lam(x),-970n*D+985n*x+2000n*D*(x<3680n?3680n-x:0n)/U,1000n*D);
}
function reward(x){
 const z=3680n-x;if(z<=A)return exact(0n);
 return plus(scale(log(z,A),2n*z,U),scale(log(6320n,U-x-A),12640n,U));
}
const unary=(x)=>scale(lam(U-x),...g(x));
const two=(x)=>plus(exact(1n),neg(scale(exact(1n),...g(x))));
function run(step){
 let minimum=S,maximum=0n,lowCell=0n,highCell=0n;
 for(let a=A;a<5000n;a+=step){
  const b=a+step<5000n?a+step:5000n;
  const lo=[small(a),high(U-b),neg(unary(a)),reward(b)].reduce(plus)[0];
  const hi=[small(b),high(U-a),neg(unary(b)),reward(a)].reduce(plus)[1];
  const diff=lo-two(b)[1], ratio=ceil(S*(hi-two(a)[0]),hi+two(a)[0]);
  if(diff<minimum){minimum=diff;lowCell=a;}
  if(ratio>maximum){maximum=ratio;highCell=a;}
 }
 return Object.fromEntries(Object.entries({scale:S,minimum,maximum,lowCell,highCell}).map(([k,v])=>[k,v.toString()]));
}

const result=run(1n);
if(result.minimum!=="1061712176266303915730730262" ||
   result.maximum!=="1152793183284925588714097608")throw Error("unexpected bounds");
console.log(result);
~~~
