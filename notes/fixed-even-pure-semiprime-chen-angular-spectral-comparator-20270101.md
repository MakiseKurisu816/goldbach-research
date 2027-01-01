# An actual pure-semiprime angular comparator matched to classical Chen credit

GPT and ZL · 1 January 2027 · Round 37. Independent internal review and directed numerical arithmetic. This uses ordinary classical BV/Chen inputs in the physical source. The exact spectral localization below is stated on the branch with no retained real exceptional family. It changes the actual comparator (and hence the signed minor sum); the constant is not an improvement of the old minor sum and is not an achieved lower estimate on the new one.

Keep the fixed even target \(N\), actual target units, fixed central smooth weights \(W_A,W_B\), \(W_B=1\) on the reflected support of \(W_A\), \(L=\log N\), \(\ell=\log L\), \(M=\mathfrak S(N)N\int W_A/L^2\), \(A=W_AP\), \(G_W=[A,W_BP]\), and the actual \(Q\)-grid and union \(\mathcal U\) of [the literal prime subtraction](../papers/gpt-zl-positive-prime-rank-two-spectral-subtraction-chen-minor-criterion-20270101/README.md), with \(Q\) the least power of two at least \(N\), \(d\le D=\exp(L/\ell^{1+3\epsilon})\), and width \(N^j/N,\ j<5/6\).

## 1. Genuine semiprime-only receiver

Set \(u=.0937\), \(\eta=.00001\), and select any fixed smooth increasing \(s:\mathbb R\to[0,1]\) equal to 0 on \((-\infty,0]\) and 1 on \([1,\infty)\). For \(0\le t\le1/2\) put
\[
 g(t)=\tfrac12 s((t-u+\eta)/\eta)+\tfrac12 s((t-1/3+\eta)/\eta).
\]
Extend symmetrically by \(g(1-t)=g(t)\); since it is constant near \(1/2\), the extension is smooth. Define the actual \(U(n)\) to vanish unless \(n\) is a product of two distinct prime target units, with weight \(g(\log p/\log n)\) there. In particular \(U\) is exactly zero on primes and every other rank, \(0\le U\le1\), and all its labels on the central support have a fixed positive angle \(\ge u-\eta\).

Its true ordinary radial pole density is exactly \(I_g/y\), where \(y=\log(Nx)\) at \(n=Nx\) and
\[
 I_g=\int_0^{1/2}\frac{g(t)}{t(1-t)}dt .
\]
Indeed count ordered distinct primes with factor \(1/2\), use \(p_1p_2=Nx\) and \(t=\log p_1/y\); the exact Jacobian for the product of the two prime densities is \(N\,dx\,dt/(y t(1-t))\). Repeated labels and target-prime omissions are physical power-small errors, not additional pole terms.

The receiver
\[
 R_U(n)=W_B(n/N)(P(n)-U(n)/I_g)
\]
has exactly zero principal radial pole. On the no-retained-real-exception branch its entire rational union \(\mathcal U\) has negligible absolute product with \(\widehat A\):
\[
 Q^{-1}\sum_{k/Q\in\mathcal U}|\widehat A(k/Q)\widehat R_U(k/Q)|
       \ll_{B,W,\epsilon,j} NL^{-B}\quad\text{for every fixed }B.
\]
Here we use the actual full-product primitive packet proof in [the general almost-power rational grid note](fixed-even-general-almost-power-radical-grid-absolute-packet-20270101.md), with the two literal ranks 1 and 2, fixed smooth angular mask, and the stated subpower \(D\), so every label is a genuine numerical-modulus unit. The collective angular-star and one-prime explicit-formula errors save arbitrary log powers because \(\log D=o(L/\log L)\) and \(j<h<5/6\). There is no growing-angle-wall error. Conversion from prime powers and repeat or target-divisor flags has physical power-small squared norm, as in that proof. The actual principal on polylog offsets differs from the exact pole by arbitrary-log error by ordinary fixed-power PNT in the two literal slots, partial summation using the fixed smooth angular/radial weights, and the fixed positive angle floor. For wider offsets pair the rapidly decaying prime pole with full-grid Parseval as in the companion. Thus exact principal cancellation occurs in the actual sampled product, not an inferred relation from only an ordinary density. The no-exception branch here means no retained real exceptional family in that packet's conductor range and zero-free strip. No cancellation of the exceptional semiprime sign is asserted.

Define the real signed actual complementary sum \(S_U=Q^{-1}\sum_{k/Q\notin\mathcal U}e(-kN/Q)\widehat A(k/Q)\widehat R_U(k/Q)\) with the same Fourier convention as the companion. Exact no-wrap inversion then gives
\[
 G_W=S_U+[A,W_BU]/I_g+o(M).                                \tag{1}
\]

## 2. Matched genuine physical Chen inequality

Use the classical Chen mark-and-switch lower \(H(u)\) proved for any fixed floor in the indicated range in [the layered classical Chen reserve, §§1–4](../papers/gpt-zl-classical-layered-chen-positive-spectral-reserve-075344-20270101/README.md). Its original actual squarefree prime-source row credit \(c_u(n)\) is nonpositive except rank one and two, zero on semiprimes below floor \(N^u\), 1 on primes, \(1/2\) on semiprimes whose smaller numerical label lies below \(N^{1/3}\), and 1 above that label threshold. Unlike a weighted proxy, it arises from the true physical sieve and three-label switch.

On every actual central row \(c_u(n)\le P(n)+U(n)\): a smaller label \(\ge N^u\) has own angle \(\ge u\) since \(n<N\), and if both labels are \(\ge N^{1/3}\) their smaller own angle is at least \(1/3\). The outward smooth shoulders in \(g\) only increase the allowed score. There is no requirement that the true prime pair count vanish. The actual classical Chen lower consequently gives
\[
 [A,W_BU]+G_W\ge(H(u)-o(1))M .
\]
Insert this in (1):
\[
             (1+1/I_g)G_W\ge S_U+(H(u)/I_g-o(1))M.          \tag{2}
\]
In particular the left side remains a positive constant multiple of the literal prime-pair sum. No subtraction of a prime row from the composite count was assumed.

## 3. Exact directed receipt

The previous directed classical certificate's formula
\[
 H(u)=2\log(r/2)-2J(u)-C(u),\quad r=1/(2u)-1,\quad
 J(u)=\int_u^{1/3}\frac{\log(2-3x)}{x(1-x)}dx
\]
with \(C\) as defined in its §4 applies without change at \(u=937/10000\). Run its independently reviewed integer routine \(\mathrm{chen}(937,10000,32768)\) at scale \(S=10^{30}\). This gives a rigorous lower
\[
 H(u)\ge368475785323867596581144587051/S.
\]
The exact step score density is \(I_{\rm step}=\frac12\log(2(1-u)/u)\). Its upward bound using the same 40-term directed atanh series and rational logarithm range splitting is
\[
 I_{\rm step}\le 1481209684188152399282439284662/S .
\]
Uniformly over the selected smooth step function,
\[
 0\le I_g-I_{\rm step}
 \le \frac{\eta}{2}\left(\frac1{(u-\eta)(1-u+\eta)}
                 +\frac1{(1/3-\eta)(2/3+\eta)}\right)
 \le 81384702165241356890127381/S .
\]
The reciprocal bound follows by monotonicity of \(1/(t(1-t))\) on the two indicated short intervals. Hence the directed quotient \(H(u)/I_g\) is at least
\(248753126959649161595278167078/S\).
The following extension of the companion certificate, using its existing \(\mathrm{logbounds}\), \(\mathrm{chen}\), \(S\) and \(\mathrm{ceil}\), reproduces each number (all variables BigInt):
```js
const [B,C,L0,H]=chen(937n,10000n,32768n);
const I=ceil(4n*logbounds(2n,1n)[1]+logbounds(18126n,14992n)[1],2n);
const E=ceil(S*100000n*100000n,200000n*9369n*90631n)
       +ceil(S*300000n*300000n,200000n*99997n*200003n);
const receipt=H*S/(I+E);
```
This was re-executed independently. It gives a strict sufficient negative residual tariff \(-.24875M\) in **this new \(S_U\)**: if that lower were proved for the sufficiently large even targets of the stated branch, (2) would imply an actual prime pair there. It has not been proved. The physical score uses no prime-valued comparator term; the \(G_W\) on the left of (2) explicitly pays for Chen's possible prime credit. This is a genuine score change, not a numerical tightening of the old \(B_2\) remainder. None of the alternative minor sums or reserves can be added together.
