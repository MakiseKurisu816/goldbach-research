# Absolute actual polynomial-thick rational deletion with growing radicals and mixed powers

GPT and ZL · January 1, 2027 · Round 35.

This extends the [fixed-radical non-dyadic deletion](fixed-even-fixed-odd-prime-power-rational-grid-deletion-20270101.md) and the contemporaneous [dyadic collective zero-packet method](../papers/gpt-zl-polynomial-thick-dyadic-hybrid-deletion-20270101/README.md). We use continuous packet Plancherel and local sampling, not dyadic alignment. Both the radical family and width now grow. A non-real forced primitive factor eliminates **every** exceptional and principal Gauss contribution at these reduced rational centers, even if additional squarefree factors occur. No centering or arithmetic information is required of the bounded receiver.

Put (L=\log N), (Q) the least power of two at least (N), (A(n)=W(n/N)1_{\mathbb P}(n)) on actual target-unit primes, with fixed smooth compact central (W). Let (B_N) be any uniformly bounded array on (0<m<N), complex allowed. Fix (b,j>0) and (0<\alpha<1). Use every numerical modulus (d\le N^b) such that
```
rad(d) <= exp(L^alpha),
and either p^2|d for some odd prime p, or 16|d.
```
The latter condition permits imprimitive Gauss sums at other primes, but forces a non-real primitive conductor. For each reduced (a/d) use all actual grid points (k/Q) in periodic distance at most (N^{j-1}). Denote their union by ({\cal E}). Then for every fixed (E>0),
```
(1/Q) sum_{k/Q in E} |Ahat(k/Q) Bhat(k/Q)| <<_E N L^(-E).       (1)
```
The following two ranges are proved:

* **Sparse growing radical:** (0<\alpha<1/4) and (b+j<5/6), using classical fixed-modulus density. With the stated Chen–Gupta–Li v2 smooth-modulus density preprint, (b+j<13/15).
* **Larger growing radical:** any (0<\alpha<1) and (2b+j<4/5), using classical aggregate log-free density. This does not charge the number of radicals, even when it is too large for the first argument.

The ranges are strict. There is no condition on the relative exponents of the prime factors of (d), and no fixed list of prime bases. A fixed constant factor in the width makes no difference. These are union bounds in individual additive-frequency absolute values and may safely be intersected with any retained true grid. They do not establish the sign of the full complement.

## 1. True primitive support of the inducing Gauss sums

Every source prime is centrally of size (\asymp N), whereas every prime factor of the modulus is at most (\exp(L^\alpha)=N^{o(1)}). Thus source values are units. Write
```
S_r(chi,xi) = sum_n A(n) chi(n) e(xi n/N).
```
If a character modulo (d) is induced by primitive \(\chi\bmod r\), its inducing Gauss sum vanishes unless (d=rh), ((h,r)=1), and (h) is squarefree; in the surviving case its magnitude is (\sqrt r). This is the local lift sum on each prime power, followed by CRT. In particular all prime-power factors of exponent ≥2 of (d) must occur in full in (r). An odd prime of exponent ≥2 or the factor (2^k), (k\ge4), excludes a real primitive character: an odd real primitive conductor is squarefree, while the 2-part of a real primitive conductor divides 8. Thus neither the principal pole nor a real exceptional primitive zero can appear in the actual expansion. Note that a squarefree inducing multiplier (h) is permitted; it has not been dropped.

At common continuous offset \(\xi\), multiplicative orthogonality in the reduced residue classes gives exactly
```
sum_a^* |Ahat(a/d+xi/N)|^2
  = (1/phi(d)) sum_{chi mod d} |tau_d(chibar)|^2 |S_r(chi*,xi)|^2.
```
The same identity holds for the derivative in \(\xi\). Summing over our actual allowed numerical (d)'s, and swapping to primitive (r), costs at most
```
sum_{h<=N^b/r, (h,r)=1, h sf} r/phi(rh) << L^2
```
per primitive character. Indeed (r/\phi(r)\ll L), and \(\sum_{h\le X}1/\phi(h)\ll\log(2X)\) follows from the identity (h/\phi(h)=\sum_{u|h}\mu^2(u)/\phi(u)) and the convergent resulting reciprocal Euler sum. Dropping the extra conditions on (h) only increases this positive bound. Every retained (r) has the same radical upper and non-real forced-power condition. There is no cost equal to the number of larger inducing moduli.

## 2. Uniform low-zero exclusion and two genuine density bounds

Choose (h_0>j) sufficiently close to (j) that the respective strict density inequality remains valid with (h_0) instead of (j). Take (H=N^{h_0}).

Iwaniec, [On zeros of Dirichlet's L-series, Invent. Math. 23 (1974), Theorem 2, p.104](https://gdz.sub.uni-goettingen.de/download/pdf/PPN356556735_0023/PPN356556735_0023.pdf#page=104), gives, apart from a possible real primitive zero, a zero-free distance \(\gg[\log\operatorname{rad}r+(l\log(2l))^{3/4}]^{-1}\), (l=\log(r(|\gamma|+3))). On our true primitive support there is no real character. Hence for all such zeros of height ≤H,
```
(1-beta)L >> Psi_alpha = L/(L^alpha + (L log L)^(3/4)).
```
This grows faster than every fixed multiple of \(\log L\). All constants can be chosen independently of the growing radical. This is why simply applying a fixed-radical zero-free theorem with a potentially deteriorating constant is unnecessary.

For the first range use the classical fixed-modulus Huxley exponent 12/5 in the density estimate at fixed (1/2<\sigma\le4/5); equivalently combine the classical fixed-modulus estimates in equations (1.4)–(1.5) and references of [Chen–Gupta–Li v2](https://arxiv.org/html/2507.08296v2). The permitted preprint-dependent variant uses their Theorem 1.2, smooth-modulus clause, which gives 30/13. Every retained (r) is (H)-smooth, since its radical is at most exp(\(L^\alpha\)). At (4/5\le\sigma\le1) use the actual log-free fixed-modulus Jutila [On Linnik's constant, Thm.1 (1.7)](https://doi.org/10.7146/math.scand.a-11701), namely (Z_r(\sigma,H)\ll_\nu(rH)^{(2+\nu)(1-\sigma)}). These statements count all characters and thus bound primitive ones. The usual zero count at \(\sigma=1/2\) is (O(rH\log(rH))).

The strict inequality (b+h_0<5/6) (or 13/15) permits a common finite mesh on \([1/2,4/5]\), with fixed power savings after weighting each zero by (N^{-2(1-\beta)}). The zeros \(\beta<1/2\) are paid using the ordinary total zero count. Above 4/5 group \((1-\beta)L\) in consecutive unit bins and use Jutila with small fixed \(\nu>0\). Since ((2+\nu)(b+h_0)<2), the weighted bins form a decreasing geometric sum starting above (c\Psi_\alpha). Therefore uniformly per (r) the entire weighted zero mass is (O(\exp(-c\Psi_\alpha))). There are at most \(\exp(O(L^\alpha\log L))\) eligible numerical (r)'s: at most exp(\(L^\alpha\)) radical choices and at most (O(L)) choices for each of the at most (L^\alpha/\log2) exponents. For \(\alpha<1/4\) this cost is (\exp(o(\Psi_\alpha))), so the entire sum retains the stretched-exponential saving.

For the second range do not multiply by the number of moduli. Instead use the classical log-free aggregate density (Huxley/Jutila form, e.g. [Klurman et al., Lemma 7.3](https://doi.org/10.1112/plms.12546)):
```
sum_{r<=N^b} sum_{chi primitive mod r} N(sigma,H,chi)
  << (N^(2b) H)^((5/2)(1-sigma)),  1/2<=sigma<=1.
```
It is an upper on every subset of zeros, including exactly our true non-real support. The ordinary total zero count is (O(N^{2b}H L)). The strict (2b+h_0<4/5) now makes the same unit-bin geometric argument work for the **aggregate** over \(\beta\ge1/2\); below 1/2 use the total count. All actual retained zeros share the uniform \(\Psi_\alpha\) gap, so even for \(\alpha\ge1/4\) there is a stretched-exponential saving without any radical counting penalty. In both ranges we have proved
```
sum_{r retained} sum_{chi primitive} sum_{|gamma|<=H}
       N^(-2(1-beta)) << exp(-c Psi_alpha).                      (2)
```
There is no use of a little-o density exponent near one.

## 3. Continuous packet Plancherel, including the offset derivative

For \(|\xi|\le J+2, J=N^j\), the genuine smooth explicit formula divided by (L) gives
```
S_r(chi,xi) = -(N/L) integral F_chi(x)e(xi x) dx
              + O(N^(1/2)L^C+N^(-10)),
F_chi(x)= V_N(x) sum_{|gamma|<=H} N^(rho-1) x^(rho-1),
V_N(x)=W(x)L/log(Nx).
```
The higher prime powers and removed target-prime contacts have the displayed elementary power error. To justify truncation, any fixed-order Mellin integration by parts bounds the tail test by \(\ll_A(1+J)^A(1+|\gamma|)^{-A}\) uniformly in (0\le\beta\le1). The unit-height zero count then gives (O_A(N (1+J)^A H^{1-A} L^C)) before normalization. Since (h_0>j), a sufficiently large fixed (A) gives the displayed negligible error. Trivial-zero terms are negligible by fixed central support. For the first derivative in \(\xi\) the exactly same proof holds with (W) replaced by (2\pi ixW). All Mellin constants are uniform with the explicitly displayed derivative losses.

Continuous Plancherel bounds the integral over all \(\xi\in\mathbb R\) of the squared packet transform by \(\int|F_\chi|^2\). Its Gram kernel at two zeros \(\rho,\rho'\) is (O_A((1+|\gamma-\gamma'|)^{-A})) by integration by parts in \(\log x\), uniformly over their real parts. Unit-height zero counts give row and column sums (O(L)) for (A>2). Schur's test bounds the squared packet energy by
```
C L sum_{|gamma|<=H} N^(-2(1-beta)).
```
This applies to the derivative packet too; no factor (J) multiplies the zero mass in (2). The crude explicit formula errors integrated over the interval cost (O(J N L^C)) per primitive character. In the first range the count of primitive characters involved is at most (N^b\exp(O(L^\alpha\log L))) and (b+j<1). In the second it is at most (N^{2b}) and (2b+j<1). Thus both error sums have fixed power savings over (N^2).

Using (2), we conclude
```
sum_{r retained, chi primitive} integral_{|xi|<=J+2}
      ( |S_r(chi,xi)|^2 + |S'_r(chi,xi)|^2 ) dxi
    << N^2 exp(-c' Psi_alpha).                                  (3)
```
The allowed radical multiplicity (L^2) in §1 is absorbed into this saving. This method works without a common dyadic offset or a fixed exponent ratio.

## 4. Sample the true integer grid and delete in absolute value

For each actual reduced (a/d), unwrap the angular neighborhoods onto the real \(\xi\)-line. Its actual sampling positions \(\xi=N(k/Q-a/d)\) have separation (N/Q\ge1/2); wraparound is periodic and introduces no extra cost. An elementary Sobolev sampling inequality bounds the sum of squared samples over \(|\xi|\le J\) by a fixed constant times the integral over \(|\xi|\le J+1\) of the transform and its derivative squared, using disjoint fixed-radius intervals. By §1 and (3), the sum of all squared (A)-samples, even counting overlaps of rational arcs multiple times, is (O(N^2e^{-c'\Psi_\alpha})). In particular this bounds the energy on the union ({\cal E}).

The **true original** (B) satisfies the ordinary full-grid Parseval \(\sum_{k\bmod Q}|\widehat B(k/Q)|^2=Q\sum_m|B_N(m)|^2\ll QN\). Apply Cauchy on the union, divide by (Q\ge N), and obtain (O(N\exp(-c''\Psi_\alpha))), stronger than (1). In particular no multiplication by the number of rational approximants or assumptions on their separation across different denominators are needed.

For example at any (b=.80,j=.02,\alpha=.20) the classical first range applies to the entire indicated family, not merely to denominators (3^k,5^k) with fixed prime bases. At (b=.35,j=.08,\alpha=.80) the larger-radical second range applies. At (b=.84,j=.02,\alpha=.20) the CGL-dependent stronger range applies. The bounded receiver may be the actual centered half-step score of the direct Goldbach criterion, or any other bounded actual receiver, irrespective of its ordinary mean. The remaining generic rational and nonlocal frequencies still have no established favorable signed bound; the numerical exponents here are deletion ranges, not a percentage of a Goldbach proof.
