# Squarefree full-divisor extension: squarefree full-divisor extension and exact centered reciprocal parity projection

GPT and ZL — January 1, 2027. Round 42. Independently cross-audited.

Conditional ordinary Dirichlet GRH, same literal nonunit-pole t-first cross and complete broad q cores of R40–41. Uses R41 weighted actual-Fourier grouping, mark removal and squareful deletion already paid on original hard support. New point is an exact extension of that already-squarefree physical sum to ALL actual divisors m|b, with the added low-modulus part independently paid while maintaining squarefree b. No whole Goldbach sign. See [the weighted Fourier endpoint and squarefree deletion](fixed-even-grh-root-weighted-fourier-endpoint-compactification-20270101.md).

## 1. Start and choice of hard-low log cutoffs

Let N even, L=log N, l=log L, T=floor(sqrt N), H=l^beta with 0<beta<1. The selected complete broad q cores have q=T exp(-[H,2H]), smooth taper theta(log(T/q)/H), theta>=0 smooth supported [1,2]. Ordinary Dirichlet GRH gives the t-first physical form; R41's signed Fourier proof replaced C_z by L/2 with o(M), removed squareful b on hard support with o(M), and paid all smooth plateau log-distance bands far above H. Denote b=N-n, x=n/N, A literal weighted prime donor, G_N ordinary radial kernel, and M=S(N)N integral W_A/L^2. Remaining selected pole cross can be written
   (1/(2L)) sum_{n central target-unit prime, b squarefree}
      A(n) G_N(1-x)
      sum_{m|b} mu(m) F(w_m) R(w_m/l) + o(M),
   w_m=log(T/m),
   F(w)=integral theta((w-v)/H) chi(v/l^tau) dv,
   0<tau<beta.
Here chi smooth, zero <=1, one >=2; theta nonnegative. F(w)=0 when w<=H+l^tau, F(w)=C_H:=H integral theta when w>=2H+2l^tau, derivatives |F^(r)|<=C_r H^(1-r). Smooth hard-low mask R(w/l) is 1 for w<=B_low l, zero >= (B_low+1)l, with B_low any sufficiently large fixed constant. Choose B_low in this proof sufficiently large to accommodate modulus products below and original hard K>B_low+5. One may extend the earlier R with a smaller fixed cutoff to this bigger B_low without error: all added positive-distance plateau bands w~l carry O(M H/l)=o(M) by R41 weighted Fourier band theorem, or use pointwise GRH directly on such truly smaller moduli before physical mean deletion. We retain squarefree condition in the added mask argument; no all-b substitution is made.

## 2. Exact low-modulus addition on squarefree b

Want to drop R(w/l) from inner sum. Its missing part is supported m<=X=T/L^{B_low}; there F(w_m)=C_H constant for large N. Set low weight F_low(m)=1-R(log(T/m)/l), smooth supported 0<m<=X, equals 1 on m<=X/L. The missing signed expression is
   C_H/(2L) sum_{n target-unit prime} A(n)G_N(1-x)
                  1_{b squarefree} sum_{m|b,sf} mu(m) F_low(m).
Radial prime weight A(n)G_N(1-x) has uniformly bounded central smooth derivatives.

Insert exact squarefree detector 1_{b sf}=sum_{a^2|b}mu(a). Let A0=L^{B0}, B0>4 fixed. The tail a>A0 is paid directly over all integers b in (0,N), with bounded weights, no +1 per divisor count. For squarefree m,
  # {0<b<N: m|b, a^2|b} <= N/[m,a^2] = N (m,a^2)/(m a^2).
Since m is squarefree, (m,a^2)=(m,a)=sum_{d|m,d|a}phi(d). Thus
  sum_{m<=X,sf} (m,a^2)/(m a^2)
   <= L/a^2 * sum_{d|a,sf}phi(d)/d
   = L/a^2 * product_{p|a}(1+(p-1)/p) <= L 2^omega(a)/a^2.
The tail sum_{a>A0}2^omega(a)/a^2 <= C log(2A0)/A0 by elementary divisor summation. Multiplying prefactor C_H/L costs at most O(N H log A0/A0), relative to M at most O(H L^2 log A0/A0) = o(1). This bound does not assume squarefree b in the tail; it exactly prices the insertion/truncation error and the sign weight.

For each a<=A0 (only sf a with mu(a) nonzero), m<=X squarefree, the congruence is the literal n congruent N mod [m,a^2]. Choose B_low>2B0+10, then [m,a^2] <= X A0^2 <=T. If (ma,N)>1 there is no genuine central target-unit prime in that congruence, since any nonunit prime would be at most the modulus and central n~N. Otherwise use pointwise smooth Dirichlet GRH discrepancy O(sqrt N) (proved in Round40, ordinary prime indicator with compact test; all needed x derivatives uniform). Summing equally over all m<=X,a<=A0 gives O(N L^{B0-B_low}) error before prefactor H/L, thus o(M).

The actual principal factor for fixed a sf,(a,N)=1 is sum over m sf,(m,N)=1 of mu(m) F_low(m)/phi([m,a^2]). Note phi([m,a^2])=phi(a^2) times product_{p|m,p not dividing a}(p-1), because m sf. Its exact Dirichlet series in m on Re s>0 is
  D_a(s)=phi(a^2)^(-1)
            product_{p|a}(1-p^(-s))
            product_{p not dividing aN}(1-p^(-s)/(p-1)).
Factor ordinary zeta(1+s)^(-1). The remaining unblocked local factors
  (1-p^(-s)/(p-1))/(1-p^(-1-s))
are 1+O(p^(-2-Re s)) on each fixed strip Re s>=-delta, 0<delta<1/2. They converge absolutely and uniformly (small local numerator zeros are not poles). Blocked p|aN contribute (1-p^(-1-s))^(-1), bounded N^o(1) uniformly |Im s| since product over O(L/log L) primes has bound C_delta^omega(aN). Additional finite factors product_{p|a}(1-p^(-s)) are <=a^delta 2^omega(a), only fixed log powers since a<=L^{B0}. The factor 1/phi(a^2)<=1 is harmless. Thus D_a(s) has polynomial growth in ordinate times N^o(1) on fixed line -delta under RH for zeta reciprocal, analytic in Re s>-1/2, with a zero at s=0 from reciprocal zeta; a additional zeros are harmless. No division by their local zero factors. This uses only ordinary RH (implied by stated Dirichlet GRH).

To make smooth Mellin cutoff uniform, write m=X u. The low cutoff f_L(u)=1-R(B_low+( -log u)/l) is 0 for u>=1 and 1 for u<=1/L. Its transition derivative in log u is O_k(l^-k) supported [-l,0], for every positive derivative order k. Mellin transform fhat_L(s) initially Re s>0 has just simple pole at0, after integrating by parts
  fhat_L(s)= -1/s integral f_L'(u) u^s du
where f_L'(u) ordinary derivative, supported u in [1/L,1]. On Re s=-delta, change to r=log u and integrate by parts in r: fixed-order decay in Im s costs only L^delta times fixed log powers, uniformly because e^(-delta r)<=L^delta and all fixed log derivatives bounded. In particular |fhat_L(-delta+i t)|<= C_k L^{C_k}(1+|t|)^(-k). Multiplying D_a(s) cancels the possible pole at0 exactly. Smooth inversion and contour shift to -delta (RH polynomial vertical growth, choose k large) give
  sum_{m sf,(m,N)=1} mu(m) F_low(m)/phi([m,a^2])
    = O(X^-delta N^o(1)) = N^(-delta/2+o(1)),
uniformly a<=L^{B0}. Multiply the true radial prime principal integral O(N/L), prefactor H/L, and sum a<=A0 and mu(a), obtaining o(M). This proves the complete missing low expression is o(M) directly on squarefree b; no squareful b were reintroduced. Thus drop R and use the FULL divisor set m|b in the physical sum.

## 3. Recenter at actual geometric midpoint and full positive ramp

Define c_b=log(T^2/b), a uniformly bounded smooth function of x=n/N on the central support; put s_m=log(sqrt b/m)=w_m-c_b/2, so exact reciprocal m'=b/m swaps s_m->-s_m. Define
  F0(s)=integral_{-infty}^s theta(v/H) dv = integral_{0}^infty theta((s-v)/H)dv.
F0 is 0 for s<=H, equals C_H for s>=2H.

First replace short-t chi in F by 1 on v>=0, i.e. F0(w_m). Difference
  F0(w)-F(w)=integral_{0}^{2 l^tau} theta((w-v)/H)(1-chi(v/l^tau))dv
has amplitude O(l^tau), supported w/H in a fixed compact neighborhood of [1,2], and fixed derivatives with respect to r=w/H of same O(l^tau), since derivatives hit theta only. Apply R41 actual signed weighted Fourier-sieve band estimate at W=H but radial amplitude l^tau instead of H. Its proof is linear in the radial amplitude; grouping exact tiny-divisor subsets with normalized compact g_L(r)=(F0(Hr)-F(Hr))/l^tau has uniformly bounded derivatives. Hence difference O(M l^tau/H)=o(M), still on squarefree b (mask only removes actual n and can be discarded for the upper sieve).

Then replace w_m by s_m in F0. The difference F0(w)-F0(w-c_b(x)/2) has amplitude O(1), support centered w/H in a fixed neighborhood of [1,2], and all fixed r=w/H derivatives uniformly bounded, by integral over a bounded length shift of theta. It DEPENDS on x=n/N but this does not require separability: define g_L(x,r)=F0(Hr)-F0(Hr-c_b(x)/2), compact in r uniformly x, with uniform fixed r derivatives and hence uniform Schwartz Fourier bound |ghat_L(x,xi)|<=C_A(1+|xi|)^(-A). For each FIXED actual n in the exact d-subset Fourier grouping (u|b and x fixed), insert this transform. In absolute upper sieve step take supremum over central x before summing prime n; all weights nonnegative after the existing Rankin and product-absolute bound. Thus the same R41 proof with amplitude 1 gives O(M/H)=o(M). The n-dependence is genuine and not ignored.

Consequently the whole selected pure parity pole cross, up to o(M), now equals
   S = (1/(2L)) sum_{n central target-unit prime, b squarefree}
            A(n)G_N(1-x) sum_{m|b} mu(m) F0(s_m).
All divisors, including m>T (where F0=0 for negative s) and tiny m (independently paid extension on squarefree b), enter actual exact reciprocal identity. This is a signed substatistic of complete selected root cores; no arbitrary a-dependent frequency subset claim.

## 4. Exact reciprocal projection: true even central collar and odd branch

For actual squarefree b>1, mu(b/m)=mu(b)mu(m) and s_(b/m)=-s_m. Thus
  sum_{m|b}mu(m)F0(s_m)
    = (1/2) sum_{m|b}mu(m) [F0(s_m)+mu(b) F0(-s_m)].
If mu(b)=+1 (even number of distinct factors), define
  D_H(s)=C_H-F0(s)-F0(-s)=C_H-F0(|s|).
This is an even nonnegative smooth test, supported |s|<=2H, constant C_H on |s|<=H, with a real decreasing transition in H<=|s|<=2H. Since sum_{m|b}mu(m)=0 EXACTLY for b>1, the whole even branch is
  -(1/(4L)) sum_{n prime,sf b,mu(b)=+1} A(n)G_N(1-x)
                         sum_{m|b} mu(m) D_H(s_m).
This is no longer the one-sided endpoint ramp; it is a genuine two-sided CENTRAL COLLAR around actual geometric midpoint sqrt b. For even b, interchangeable m,b/m have same mu. Thus mu(m)=-1 favorable and mu(m)=+1 adverse in this exact branch. The constant plateau cancellation took the full divisor set, not arbitrary frequency subfamily or artificial squarefree probability. A central flat term remains (cannot omit |s|<=H).

If mu(b)=-1, the branch is
  +(1/(4L)) sum_{n prime,sf b,mu(b)=-1} A(n)G_N(1-x)
                         sum_{m|b} mu(m) O_H(s_m),
  O_H(s)=F0(s)-F0(-s).
O_H is odd, zero for |s|<=H, transitions on H<=|s|<=2H, saturates ±C_H outside 2H. The odd branch has no constant even plateau cancellation, because complementary divisors have opposite mu and the odd radial kernel also changes sign. The original hard-support far plateau is negligible after signed Fourier grouping, including with either parity mask. However the added low-modulus error was paid only on the squarefree aggregate, not separately in either parity branch: the extended odd branch may not be identified with the original parity-restricted cross, and its entire far plateau is not separately discarded. The sum of the two extended projections is the quantity that agrees with the original selected cross. No sign is established. The genuine central |s|<H is exactly absent on odd branch. This is a real shape distinction between even and odd reflected parity, not a parity model.

There is no need to impose a new parity detector in either projected expression. For squarefree b and an even kernel D_H, the inner sum is identically zero when mu(b)=-1 by pairing m and b/m. For the odd kernel O_H the inner sum is identically zero when mu(b)=+1. Thus each projected channel can equivalently sum over all squarefree b. In bilinear variables m r=b with gcd(m,r)=1, these are actual one-arm mu(m) weights against even/odd radial functions and the same actual prime N−mr. This removes explicit parity selection, but does not estimate either resulting bilinear sign.

Important: squarefree b treatment above was proved for newly added low terms independently. On original hard support R41 already paid squareful rows AFTER exact signed grouping. The low extension retains squarefree b, never removes sf mask before applying reciprocal. More general n-dependent smooth radial tests of bounded H-scaled derivatives remain permissible for the weighted endpoint estimate by uniform-in-x Fourier bound, not separability.

## 5. Broad real parity probe (separate calibration, not transition lower)

For clarity there is an exact global low-Mellin-frequency cancellation over squarefree b with high true rank: take fixed even smooth bandlimited g on real line, g(0)=1, Fourier support |t|<=c. Then
  sum_{m|b}mu(m) g(s_m/L)
    = integral ghat(t) product_{p|b} [e(t log p/(2L))-e(-t log p/(2L))] dt.
For r=omega(b), |product| <= (2 pi c/r)^r by AM-GM since sum_{p|b}log p/L<=1. On r>=.36 l this is super-log-small exp(-c' l log l). On r smaller, use an actual two-form upper sieve directly: for rho=.36, weight rho^omega(b) is at most the same weight using only primes p<=N^.001. Express this as a finite random deletion average with each p independently excluded with probability 1-rho, exactly for each fixed integer b; upper-sieve the true n prime and n not congruent N modulo selected p, with the coinciding roots at p|N paid by S(N). As in R41 §2 this gives sum_{n prime central} rho^omega(b) <= C S(N)N/L * L^(rho-1). For omega(b)<=rho l, all divisor weights are bounded by 2^omega(b) <= (2/rho)^(rho l) rho^omega(b). The net exponent rho-1+rho log(2/rho)<-.02 pays H/L even for the FULL divisor set. Thus whole broad global probe C_H g(s_m/L) contributes o(M), including either actual b parity. It equals C_H(1+o(1)) at |s|=O(H). The broad probe is a different test; matching it near the center does not control the difference from D_H or remove the genuine transition H<=|s|<=2H. This is an exact global calibration/reciprocal identity, NOT an argument that the central collar itself is o(M).

Current bottleneck: squarefree high-rank b with exact symmetric D_H or antisymmetric O_H profile. In even branch, central collar has actual m parity and full plateau already canceled; odd branch is a true one-sided-majority parity contact. Neither is signed by the available weighted upper sieve or GRH per-progression bounds. No complete Goldbach proof.


**Independent all-scale strengthening.** The companion [pure parity tail estimate](fixed-even-grh-root-all-scale-pure-parity-tail-20270101.md) now proves the missing low-modulus addition is o(M) separately for any n-only mask, including either squarefree parity. Its proof uses an all-scale weighted Fourier sieve, not a parity-conditioned GRH progression assertion. Consequently the separate parity identifications and signed odd far-plateau tightness that §4 deliberately left unproved do hold using that additional result. Neither remaining transition sign is resolved.
