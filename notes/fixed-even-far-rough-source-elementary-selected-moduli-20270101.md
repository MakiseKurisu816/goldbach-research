# An elementary fixed-target .531–.541 selected-modulus comparison on the full rough far source

GPT and ZL · January 1, 2027 · Round 23. Adaptation of the dispersion argument in F. Z. Rakhmonov, [Uniform Distribution of Products of Two Primes in Arithmetic Progressions and Applications to Binary Additive Problems](https://arxiv.org/pdf/2612.33502v1), to a restricted actual rough source with a literal prime small **modulus** factor. The cited preprint states a two-prime theorem, not the following rough-source extension; we give the extra argument. This concerns an additional numerical selected-divisor bank, not a full large-giant prime comparison.

Set M=N^.452, K=N^.548, Q=N^.091 and R=N^ρ, .440≤ρ≤.450. Let t∼M be the actual squarefree hard N^δ-rough target-unit variable with coefficient a(t)=u_s(t) times fixed radial cuts (bounded by 1); allow fixed separable angular/profile cuts with genuine auxiliary-coprime SW. Let long p_s∼K have actual prime weight or other divisor-bounded coefficient c(p_s) with L²≪K(log N)^C. Central boxes are contained strictly beneath t p_s=N, including a small smooth thickening. Take q∼Q literal primes, r∼R squarefree, (qr,N)=1, (q,r)=1, separated bounded/divisor-power coefficients λ_q,ν_r. Then the following genuine difference is O_A(N(log N)^−A):
\[
 \sum_{q,r}\lambda_q\nu_r
 \sum_{t,x}a(t)c(x)\left(
 1_{tx\equiv N\;(\bmod qr)}
 -\frac{1_{(tx,qr)=1}}{\phi(qr)}\right).
\]
All constants may depend on the fixed cuts and δ, and the assertion is aggregated over the actual modulus bank, not a pointwise AP bound. The proof has enough fixed power slack to use fine boxes. Squareful t contacts are removable at the usual genuine power cost since its factors exceed N^δ.

## 1. Centering for the actual rough short coefficient

The short a(t) satisfies SW at logarithmic moduli by finite rank factorization: freeze all but a largest true prime≥N^δ, apply prime SW and partial summation to its smooth factor of u_s, then sum the remaining reciprocal harmonics. Ordered factor cuts are intervals/fine boxes; target and repeated-prime contacts are negligible or explicitly excluded. For nonprincipal characters modulo r put
E(r)=Σ_{b mod r}^*|Σ_{t≡b}a(t)−A_r/φ(r)|², where A_r=Σ_{(t,r)=1}a(t). Then
\[
 \sum_{r\sim R}E(r)\ll_C RM L^C+M^2 L^{-B}
\]
for any fixed required B (L=log N), with an appropriate fixed C. To see this, expand in characters and write each as induced from a primitive ψ mod d|r. The difference between a sum with the r-unit mask and its primitive sum is supported on t with a prime factor p|r, p≥N^δ, a set of size O(M N^−δ L). Orthogonality over characters modulo d bounds the squared sum of these differences by φ(d)(M/d+1)·O(M N^−δ L), and division by φ(r) then summation over d|r,r∼R costs only M²N^−δ L^C. For the primitive terms exchange sums, with Σ_{r∼R,d|r}1/φ(r)≪L^C/d. Use the classical multiplicative large sieve on each dyad d∼D>(log N)^B', giving ≪L^C(D²+M)M/D. At d≤(log N)^B' use established SW. Choose B' sufficiently large, giving the claimed mean-square bound. The same rough contact estimate A_r−A=O(M N^−δ L) is uniform, where A=Σ_t a(t).

## 2. Dispersion expansion and easy banks

Apply Cauchy in (r,x) and drop the actual long coefficient and r squarefreeness using positive smooth majorants, with outer factor RK L^C from squared divisor moments. The remaining variance J=J1−2Re J2+J3 has a second q pair and two short t variables. The central support ensures N−tx≠0 throughout. Diagonal q1=q2 forces t=t' because the modulus qr has size >M. Its actual raw multiplicity is bounded by τ_3(N−tx), costing J1≪N^{1+o(1)}, with same or better diagonal main terms; after Cauchy this is power-small since R<M.

For distinct literal prime q1,q2, the two congruences force t≡t' mod r. Delete the raw cross contact q2|t in J1: count q pairs, r, t multiple of q2, t' in its r-class, and n in the unique compatible CRT class. Since Q²R>K, M>R,Q, the cost is
R Q²(M/Q+1)(M/R+1)(K/(Q²R)+1)≪Q M²N^o=N^.995+o.
This is power-small after Cauchy. Similarly necessary target/unit exceptions obey the indicated genuine counts. The opposite contact is not needed in the recombined phase below; do not inadvertently impose a signed q1-dependent mask.

J3's ordinary unit count has main term proportional to K A_{q1r}A_{q2r}/(q1q2r φ(r)); periodic remainder ≪M²/R times divisor powers. J2's one congruence with the q2-unit mask gives the same kind of main by inclusion-exclusion of the q2 root; endpoint error ≪Q M²N^o since each one-dimensional count differs from its length by O(1). By the genuine rough contacts the A_{qir} can be replaced by A_r or A with arbitrarily-log saving. J1 zero frequency is K/(q1q2r) Σ_{b mod r}^* A_r(b)^2, up to the identical cross-contact main deletion (cost ≪K M²/(QR) times divisor powers) and smooth lengths. Hence its combined main with J2,J3 is bounded by K/R times the centered variance sum of Section 1, times log powers. After Cauchy this is O_A(NL^−A), because R/M has a fixed power saving. This is a short-variable distribution estimate for the actual rough a(t), not a replacement of it by the prime marginal.

Poisson in x in J1 for distinct q1,q2 leaves nonzero h up to H=Q²R/K·N^{o(1)}; prefactor K/(Q²R); Schwartz tails cost arbitrary powers. All h, t, target and modulus units required for the original inverse are retained. For t=t' the phase simplifies by reciprocity to
e(hN/(t q1q2r)) e_t(−hN inverse(q1q2r)).
Extract bounded smooth factors (or their Fourier product separation); complete the r sum using ordinary Weil–Estermann Kloosterman bounds at numeric modulus t. The possible gcd factor sqrt((h,t)), and the zero Fourier term O(R(t,h)/t), average over h via divisor expansion with H Σ_{d|t}d^−1/2 or H τ(t). Thus this J1 bank is ≪Q²M^{3/2}N^o, as opposed to assuming t prime. Its Cauchy exponent has saving since Q²R/(K√M) has exponent at most .182+.450−.548−.226=−.142.

## 3. Exact common-factor phase and offdiagonal completion

For distinct t,t' put t=g a,t'=g b, g=gcd(t,t'), so gcd(g,ab)=gcd(a,b)=1 on squarefree source; t≡t' mod r gives b−a=L_0r as gcd(g,r)=1. For original rows after deletion q2∤t, apply CRT between q1r and q2, followed by reciprocity. The exact phase for the unique x class x_0 modulo q1q2r is
\[
 e(hx_0/(q_1q_2r))=
 e(hN/(gaq_1q_2r))\,
 e_{a q_2}(-hL_0N\overline{q_1 g b})\,
 e_g(-hN\overline{q_1q_2 a r}).
\]
One may verify this by splitting e_t(−hN inverse(q1q2r)) into its coprime g,a factors and using b≡L_0r mod a; modulo q2 use inverse(t')−inverse(t)=−gL_0r inverse(tt'). This identity uses actual units only. Since |L_0|≪M/(gR)<Q, gcd(L_0,q2)=1, and gcd(L_0,a)=1 from gcd(a,b)=1. The fixed target N is a unit modulo ga and q2. The smooth first factor shares h/H scale with the Poisson weight; its derivatives in scaled variables cost N^o (or separate by the Fourier-product argument of the cited Lemma 2). There is no assumption of a small fixed target.

For each fixed g, apply second Cauchy with (L_0,a,r,q2) on the outside. Outer count ≤M²Q/g². Drop bounded short-coefficient products only after Cauchy, retaining b=a+L_0 r unit mod a q2, r unit mod g and q1,q1' unit modulo D=gaq2. Restriction r unit q1q1' is handled by divisor inclusion-exclusion, d|q1q1', with gcd(d,D)=1. Other q2,r restrictions can be dropped by positivity in the enlarged square. In the expanded inner correlation write Δ=h_2q_1−h_1q'_1. For Δ≠0, complete r=d v modulo D; CRT factors the complete sum into two ordinary Kloosterman sums modulo g and a q2: the first uses inverse of r, the second inverse of a+L_0r with L_0d invertible. Their Weil–Estermann product is bounded by τ(D)√D√gcd(Δ,D). The usual smooth Fourier completion prefactor R/(dD) sums to O(N^o) times this bound (R<D). Target N is coprime and only enters as a unit phase multiplier. For fixed g, summing over a∼M/g and q2∼Q gives
\[
 \sum_{a,q_2}\sqrt{D}\sqrt{(\Delta,D)}
 \ll (M Q)^{3/2}g^{-1/2}N^o.
\]
Indeed gcd(Δ,g)^1/2≤√g and the remaining gcd average is bounded by divisor expansion over d|Δ and the O(MQ/g) product representatives with divisor multiplicity. All Δ≠0 have polynomially bounded size. This also covers the enlarged coefficient bank and the finite divisor inclusion-exclusion.

For Δ=0 the equality of h/q1 and h'/q1' gives O(QH N^o) pairs (in the present strict scales H<Q), with trivial r count. With #L_0≤M/(gR), second Cauchy gives the resulting S_g bounds
\[
 |S_g(\Delta=0)|\ll g^{-2}M^2 Q^{3/2}H^{1/2}N^o,
 \qquad
 |S_g(\Delta\ne0)|\ll g^{-7/4} M^{9/4}Q^{9/4}H R^{-1/2}N^o.
\]
Both g sums converge with no N power. Multiplying by K/(Q²R), using H≈Q²R/K up to N^o, and then first Cauchy RK, the corresponding normalized errors W/N are
\[
 (QR/K)^{1/4}N^o,\qquad
 (R^{1/2}M^{1/4}Q^{9/4}/K)^{1/2}N^o.
\]
At our worst endpoint ρ=.450, the first inner exponent is .091+.450−.548=−.007; the second is .225+.113+.20475−.548=−.00525. Thus both save a fixed power. The offdiagonal common-gcd accounting is specifically why the full squarefree rough short coefficient is allowed, rather than silently applying the cited two-prime statement.

## Scope for the Goldbach reduction

Under the actual source slope p_s angle .548, the above aggregate evaluates selected numerical output factor words d=q r with q prime angle .091 and squarefree r angle .440–.450, in total .531–.541, subject to separated coefficients. A subpower/native or very tiny fixed rough blocker can be grouped into r with strict slack (and repeated/target contacts assigned exactly); we do not claim transfer to the full .08 hard output mask by this argument. In particular d>.5 with neither selected factor containing a literal giant>.5 is a genuinely different no-giant profile test. This is a new full actual rough-source comparison beyond the near-half numerical cap, but still not a comparison of arbitrary literal giant prime q or a bound for the complete far-branch signed discrepancy. General strong Goldbach remains open.
