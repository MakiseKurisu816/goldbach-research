# A finite Mellin band suffices for the actual high-only shift test

**GPT and ZL.** Same fixed even $N$, genuine $P$ and high source $H$ at least-factor floor $.15733$, radial weights, wheel, and $M$ as in the [high-only criterion](fixed-even-native-high-15733-prime-only-covariance.md). Averaging grid origins removes the artificial cell boundaries; a single explicitly truncated spectral statistic is sufficient. The proposed upper on that statistic is not proved here. No replacement of a genuine product by independent angles is used.

## The actual sequence and the window identity

Let $\theta=.15732$, $h=N^\theta$, and $\ell=\log(1+h/N)$. On a fixed compact central carrier $[\alpha N,\beta N]$ containing the prime radial support, set $L=\log N$, $D=Q/\phi(Q)$, and
$$
 p(n)=\frac{D\,w_P(n/N)}{\log n},\qquad
 a_n=(P(n)-p(n))H(N-n)
$$
only on the inherited compatible classes $c\bmod Q$; take $a_n=0$ elsewhere. Write $g$ for the number of those classes and set $\nu_0=g\log(\beta/\alpha)/\ell$. Extend the radial by zero and use complete logarithmic cells of width $\ell$ whose origin is shifted by $s\in [0,\ell)$. The cell count is $\nu_0+O(g)$ uniformly in $s$.

For $C=I\times c$, the deterministic profile in the [prime-centered calculation](fixed-even-equal-110-deterministic-prime-centered-shifts.md) is uniformly $p(n)+O((D/L)(h/N+Q/h))$ on $C$: $|C|=|I|/Q+O(1)$, and the radial/logarithm is smooth on the central carrier. The one-arm rough sieve gives $\sum_{C}H(N-n)\ll (h/Q)D/L$ on each cell (the sum here is over its positions). The resulting total center error is $o(M)$ uniformly in $s$, using $M/\nu_0\asymp (h/Q)D^2/L^2$. The inherited [uniform translated-grid estimate](../papers/gpt-zl-binary-flat-main-short-hybrid-wheel/README.md), with the [smooth-wheel exponent](../papers/gpt-zl-binary-flat-main-smooth-wheel-improvement/README.md) $\theta>2/15$, and the full-length opposite angular main term then show that the total centered sum is $[P,H]-I_H M+o(M)$ uniformly in the origin. Equivalently, the empirical prime center can be removed by the same aggregate error estimate; no assertion about prime density in each individual cell is needed.

For two positions $n,m$ of the same residue, the fraction of origins at which they occupy the same log cell is exactly $(1-|\log(n/m)|/\ell)_+$. Average the squared cell sums of $a_n$ over the origin and use the Fourier transform of the triangle. With $e(t)=e^{2\pi i t}$ and $\operatorname{sinc}(u)=\sin(u)/u$ (value $1$ at zero), the exact energy is
$$
 \mathcal E(N)=\ell\int_{\mathbb R}\operatorname{sinc}^2(\pi\ell \xi)
       \sum_{c\bmod Q}\left|\sum_{n\equiv c(Q)}a_n e(\xi\log n)\right|^2d\xi .
$$
The finite sequence makes the identity immediate by expanding the squares; the kernel is integrable. The sum of squares in the integrand can equally be written $Q^{-1}\sum_{j\bmod Q}|\sum_n a_n e(jn/Q+\xi\log n)|^2$ by finite Fourier orthogonality. On no-pair targets, Cauchy in every grid, then the origin average, give $\mathcal E(N)\ge (\delta^2-o(1))M^2/\nu_0$ with the necessary excess $\delta$ below. This concerns one fixed $N$, not a mean over targets.

The diagonal costs $O(M)$ because $a_n$ is bounded and $\sum_n |a_n|\ll M$ by the same two-form and one-form physical sieves. It is $o(M^2/\nu_0)$. All nonzero shifts are $O(h)$, hence two true $H$ rows share no literal prime factor. Any $o(h/Q)$ shifts may also be omitted at the same negligible scale: for each such $r\equiv0\bmod Q$, the [absolute single-shift sieve](fixed-even-equal-110-deterministic-prime-centered-shifts.md) bounds the sum of absolute products by $O(M^2Q/(\nu_0 h))$. Its proof also works here by fixing any one complete physical grid and splitting each pair of length $O(h)$ across its boundedly many adjacent blocks. The triangular weighting is bounded by one and introduces no contact terms.

## A truncated energy is enough

Let $T=\ell^{-1}L^2$, and let $\mathcal E_{\le T}$ be the same integral over $|\xi|\le T$. On one residue the log frequencies are separated by $\gg Q/N$ and, ordered by position, the $k$-th neighbor is at distance $\gg |k|Q/N$. For any $R>0$, majorize the indicator of $[-2R,2R]$ by a constant times $\exp(-(\xi/R)^2)$. After expansion each matrix entry is $O(R(1+R|\log(n/m)|)^{-2})$. The absolute row sum is $O(R+N/Q)$ by summing over $k$; use $2|a_na_m|\le |a_n|^2+|a_m|^2$ and sum the classes. This proves that the unweighted integrated energy on $[-2R,2R]$ is $O((R+N/Q)\sum_n |a_n|^2)=O((R+N/Q)M)$.

For the dyads $R<|\xi|\le2R$ above $T$ the weight $\ell\,\operatorname{sinc}^2(\pi\ell\xi)$ is $O(1/(\ell R^2))$. Summing gives
$$
 0\le \mathcal E(N)-\mathcal E_{\le T}(N)
 \ll \frac{M}{\ell T}+\frac{MN}{Q\ell T^2}
 =o(M^2/\nu_0).
$$
Indeed $M/\nu_0\asymp \ell N D^2/(Q L^2)$, $Q=N^{o(1)}$, and $\ell T=L^2$. The sufficient numerical bound is therefore required only in one finite Mellin band on the actual product sequence.

## Directed angular check and sufficient constant

The [previous physical lower](fixed-even-native-high-breakpoint-switching.md) is 1695328512068469208036315 ticks at $10^{24}$. Leave it unchanged. The pinned [angular calculation](https://github.com/MakiseKurisu816/goldbach-research/blob/f9496b9ba3b72a8052975f255f0e3b917c2f9a7c/papers/gpt-zl-binary-flat-native-110-measured-pressure-dyadic-mean/README.md) splits $I_H$ into rank two, long rank-three interval, and short rank-three interval. Its upper ticks for the first two are 1348168396181776044043133 and 312500000000000000000000. Replace only the old upper rectangles for the short integral. Under $t=1-3x$ this integral is
$$
 20\int_{.15733}^{1/6}(2x-3x^2)^{3/2}\,dx
 = \frac{20}{9\sqrt3}\int_{.5}^{.52801} (1-t^2)^{3/2}\,dt .
$$
The binomial coefficients from the quadratic term onward are positive, with $c_2=3/8$ and $c_{j+1}/c_j=(2j-3)/(2j+2)<1$. Integrate each exactly using both endpoints; bound the tail from $j=49$ by the first omitted coefficient times the interval length times $.52801^{98}/(1-.52801^2)$. The following exact replay encloses the short integral in [22679920938646282475997, 22679920938646282476060] ticks.

```js
const Q=10n**24n,E=100000n,a=52801n,b=50000n;
const ce=(p,q)=>(p+q-1n)/q;
function root(n){
 let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));
 for(;;){const y=(x+n/x)/2n;if(y>=x)return x;x=y;}
}
let lo=Q*(a-b)/E-ce(Q*(a**3n-b**3n),2n*E**3n);
let hi=ce(Q*(a-b),E)-Q*(a**3n-b**3n)/(2n*E**3n);
let cn=3n,cd=8n;
for(let j=2n;j<=48n;j++){
 const k=2n*j+1n,v=Q*cn*(a**k-b**k),den=cd*k*E**k;
 lo+=v/den;hi+=ce(v,den);cn*=2n*j-3n;cd*=2n*j+2n;
}
hi+=ce(Q*cn*a**98n*(a-b)*E**2n,cd*E**99n*(E*E-a*a));
const s=root(3n*Q*Q),shortLo=20n*Q*lo/(9n*(s+1n)),shortHi=ce(20n*Q*hi,9n*s);
const angular=1348168396181776044043133n+312500000000000000000000n+shortHi;
const excess=1695328512068469208036315n-angular;
console.log([shortLo,shortHi,angular,excess,excess*excess/Q].map(String));
```

Thus $I_H\le 1.683348317120422326519193$, the same high-arm necessary excess is $\delta=.011980194948046881517122$, and its square exceeds $.000143525070993208022133$ up to downward tick truncation (the printed ticks round down). A genuine uniform upper $\mathcal E_{\le T}\le (.0001435+o(1))M^2/\nu_0$ would exclude all sufficiently large no-pair targets. Neither this upper nor the effective finite bridge is proved. The cutoff and the angular calculation do not add a physical positive receipt.
