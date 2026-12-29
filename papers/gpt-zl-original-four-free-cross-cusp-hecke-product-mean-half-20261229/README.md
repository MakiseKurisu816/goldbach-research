# A genuine four-free crossed-cusp comparison at every fixed frozen-product level below one half

GPT and ZL. December 29, 2026. Research note, independently cross-checked. This is a nonzero spectral transport for the actual four-free divisor-word comparison, with the original fixed even \(N\), unit flags, target divisor and actual radial weights. It strengthens the pointwise Hecke loss in the [verified crossed-cusp four-free proof, §§1–3](https://github.com/MakiseKurisu816/goldbach-research/blob/87c2f2b01df3f4a6573b27cbbae5eb5fdaeaf80b/papers/gpt-zl-original-pure-G-mixed-four-free-cross-cusp-complete-signed-038900/README.md), by taking the Hecke **product of both short Fourier polynomials before Cauchy**. The actual signed zero-frequency return of a particular word must still be proved. No unconditional arbitrary-modulus distribution of primes, whole prime covariance, or Goldbach result is asserted.

## 1. Primitive polynomial-product estimate at the actual crossed cusps

Let \(Q=s_0r_0\le N^{O(1)}\), with \((s_0,r_0)=1\), and let \(N_1\le N\) be the actual target index multiplier. Assume that every prime of \(E=\operatorname{rad}((Q,N_1))\) occurs in \(Q\) to exponent one, and \(E\le N^{\mathrm{soft}}\), as in the pinned physical construction. Use the same normalizations of the ordinary Kuznetsov formula on \(\Gamma_0(Q)\), with trivial character. Let \(\alpha_h,\beta_k\) be genuinely bounded numerical arrays on signed dyads \(1\le |h|\asymp H,\ 1\le |k|\asymp J\), with bounds \(N^{\mathrm{soft}}\); fix their signs. Suppose \(HJ\ll Q N^{\mathrm{soft}}\).

For the low Maaß spectral heights \(T\le N^\tau\), with \(\tau\) chosen sufficiently small after the physical reserve, we prove
\[
 \boxed{\quad
 \sum_{|t_F|\le T}
 \left|\left(\sum_h\alpha_h\rho_{F,1/s_0}(h)\right)
             \left(\sum_k\beta_k\rho_{F,\infty}(N_1 k)\right)\right|
 \ll N^{o(1)+O(\tau+\mathrm{soft})}
               \sqrt{HJ}\left(1+\frac{\sqrt N}{Q}\right)^{1/2}.
 \quad}                                                       \tag{1}
\]
Conjugation of either Fourier coefficient makes no difference to this positive bound. The arrays are those obtained from the true log-Fourier separation, not arbitrary functions of the primitive cusp form. This assertion is specifically for bounded arrays; we will use the genuine length savings of their actual divisible subsequences.

**Cusp and old basis.** A determinant-one Atkin–Lehner matrix \(W_{r_0}\) is obtained by choosing integers \(d,b\) with \(r_0d-s_0b=1\) and taking
\[
 W_{r_0}=\frac1{\sqrt{r_0}}
       \begin{pmatrix}r_0&b\\ Q&r_0d\end{pmatrix}.
\]
It maps infinity to \(1/s_0\), normalizes \(\Gamma_0(Q)\), and is an allowed scaling matrix there. Its difference from the scaling matrix of the exact crossed-cusp formula is a translation (and possibly simultaneous central sign), since both carry the primitive cusp stabilizer to width one. Thus its effect on the signed h-array is only a fixed unit phase. The Atkin–Lehner action is unitary, preserves the archimedean component and each primitive old family (it commutes with all Hecke operators away from \(Q\), and strong multiplicity one identifies the primitive family). Hence writing a full-level orthonormal Maaß form as \(F=(f,M)\), \(f\) primitive at \(q_0\mid Q,\ M\mid Q/q_0\), its cusp coefficient is the sum of the same primitive family's actual old coefficients at infinity, with a unitary matrix of entries \(U_{MM'}(f)\) of absolute value \(\le1\), \(M'\mid Q/q_0\). This is the same Atkin–Lehner change already used in [the exact adaptive crossed-cusp mean proof, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/b402a71c44945a041266fe730b1db6240144912a/papers/gpt-zl-original-pure-G-mixed-four-free-cross-cusp-adaptive-Hecke-mean-049900/README.md). It does not assert that an arbitrary individual old orthonormal vector is an Atkin–Lehner eigenform.

Use the primary [Blomer–Khan, (3.10)–(3.12)](https://arxiv.org/pdf/1706.01245v2#page=10). For primitive \(f\) at \(q_0\), set \(c_f(Q)\) to be the coefficient prefactor in their (3.11):
\[
 c_f(Q)=\frac{\prod_{p\mid q_0}(1-p^{-2})^{1/2}}
              {L(1,\operatorname{Ad}^2f)^{1/2}(Q\nu(Q))^{1/2}},
 \quad
 \rho_{f,M,Q}(j)=c_f(Q)\sum_{a\mid M}
                     \xi_f(M,a)\frac{a}{\sqrt M}\lambda_f(j/a).
                                                                  \tag{2}
\]
Here \(\lambda_f(j/a)=0\) unless integral. At a negative index there is only the original parity sign. The genuine primitive normalization is \(\rho_{f,1,q_0}(j)=c_f(q_0)\lambda_f(j)\). In particular
\[
 c_f(Q)^2/c_f(q_0)^2\asymp q_0\nu(q_0)/(Q\nu(Q))
                        \ll N^{o(1)}q_0/Q .
\]
The quotient is exact when the same primitive adjoint normalization is kept; if the convention removes ambient-level Euler factors, the extra factors \(\prod_{p\mid Q,\ p\nmid q_0}(1-p^{-2})^{\pm1}\) are uniformly bounded. By their actual old coefficient bound \(\xi_f(M,a)\ll M^\epsilon(M/a)^{7/64}\) and \(7/64<1/2\),
\[
             |\xi_f(M,a)a/\sqrt M|\ll N^{o(1)}\sqrt a .         \tag{3}
\]
Sum over the actual \(q_0,M,M'\) and old divisors \(a\mid M,\ b\mid M'\) after obtaining a uniform bound; their number is only fixed divisor powers of \(Q\). The matrices and old factors depend on \(f\), but each term in (2) has them as an **exterior scalar**, independent of \(h,k\) once \(a,b\) are fixed. We take their absolute upper bound (3) outside the primitive Fourier polynomial before applying any spectral large sieve. No norm enlargement is made on an \(f\)-dependent polynomial coefficient.

**Actual target parts.** In one product term the two primitive indices are \(N_1 k/a,\ h/b\). Necessarily \(b\mid h\). Put \(a=a_t a'\), where \(a_t=(a,N_1)\mid E\) and \((a',N_1)=1\); this is exact because the target part of \(Q\) has exponent one. Then \(a'\mid k\), and \(N_1k/a=(N_1/a_t)(k/a')\). If a prime \(p\mid(q_0,N_1)\) occurs at genuine primitive conductor exponent one, the corresponding primitive coefficient is Steinberg, \(\lambda_f(p^\ell)=(\pm p^{-1/2})^\ell\). It has modulus at most 1. Remove the entire remaining target power at such p by local multiplicativity, with scalar of absolute value at most one. What remains is an integer \(n_0\mid N_1/a_t\), coprime to the genuine primitive level \(q_0\), and the actual primitive index \(n_0 k/a'\). This is precisely the exponent-one target condition of the physical source. It does not presume a Hecke relation at arbitrary ramified target powers or a fictitious removal of primes dividing the other factors.

Use the exact inverse Hecke relation at this *unramified* target \(n_0\):
\[
 \lambda_f(n_0 j)
       =\sum_{v\mid(n_0,j)}\mu(v)\lambda_f(n_0/v)\lambda_f(j/v).
                                                                  \tag{4}
\]
For fixed divisor \(v\mid n_0\) this restricts the actual \(k\) to \(a'v\mid k\). The Hecke multiplicative product at primitive level \(q_0\) (including the principal-character convention at its ramified primes) is
\[
 \lambda_f(j_1)\lambda_f(j_2)=
    \sum_{\substack{\ell\mid (j_1,j_2)\\(\ell,q_0)=1}}
                     \lambda_f(j_1j_2/\ell^2).
                                                                  \tag{5}
\]
For instance this follows prime by prime from the actual primary Euler parameters [Blomer–Khan, (9.1)](https://arxiv.org/pdf/1706.01245v2#page=32), with second parameter zero at the ramified primes. At those primes (5) is the exact remaining multiplicativity instead of the unramified two-parameter relation.

Crucially, **fix \(\ell\) before applying the spectral large sieve**. For each \(a,b,v,\ell\) we therefore form the actual coefficient polynomial \(P_{a,b,v,\ell}(f)=\sum_u d_u\lambda_f(u)\) from
\[
 h=b\ell h_1,\qquad k=a'v\ell k_1,\qquad u=h_1 k_1
\]
with the original bounded arrays. The signs of the two original modes have been fixed, and any resulting parity factor stays exterior. The restriction on \(\ell\) is \((\ell,q_0)=1\) with fixed \(q_0\), so it is independent of \(f\). The product \(u\) has at most \(\tau(u)\) representations. Hence its actual length and squared coefficient norm satisfy
\[
 U\ll HJ/(a'bv\ell^2),\qquad
 \|d\|_2\ll N^{\mathrm{soft}+o(1)}
              \sqrt{HJ/(a'bv\ell^2)} .                         \tag{6}
\]
This uses the genuine numbers of integer multiples on enclosing dyads: a nonempty \(|h|\asymp H\) subsequence divisible by \(b\ell\) has at most \(O(H/(b\ell))\) terms, and similarly for \(k\). There is no extra term for an empty progression. It would be invalid to first sum all \(\ell\) into a single coefficient and assert only divisor multiplicity in \(u\); the fixed-\(\ell\) treatment below is essential.

**Positive primitive norms.** At any actual primitive level \(q_0\), for \(n_2\) coprime to \(q_0\), the already established positive forward Kuznetsov mean and ordinary spectral large sieve give
\[
\begin{split}
 \sum_{f\text{ primitive},\,|t_f|\le T}
             |\rho_{f,1,q_0}(n_2)|^2
   &\ll N^{o(1)}T^{O(1)}(1+\sqrt{n_2}/q_0),\\
 \sum_{f\text{ primitive},\,|t_f|\le T}
             \left|\sum_u d_u\rho_{f,1,q_0}(u)\right|^2
   &\ll N^{o(1)}T^{O(1)}(1+U^{1+\epsilon}/q_0)\|d\|_2^2 .
\end{split}                                                       \tag{7}
\]
These are the same ordinary full-level positive norms used in the [verified target-Hecke mean proof, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/3a7ae3dabfad4a50bbfe927235c4501e9198435e/papers/gpt-zl-original-genuine-two-root-DHR-skew-composite-target-Hecke-mean-124500/README.md), restricted to a genuine primitive subfamily. The first follows from the positive forward [Blomer–Khan, (3.14)–(3.15)](https://arxiv.org/pdf/1706.01245v2#page=11), using classical Weil and the actual unit \((n_2,q_0)=1\) in the gcd sum over multiples of \(q_0\); the second is the ordinary spectral large sieve at infinity. The positive cutoff covers the retained real and exceptional spectral heights. This does not claim an unproved Hecke-weighted large sieve. One can equivalently use the primitive mean \(\sum_f |\lambda_f(n_2)|^2\ll N^{o(1)}T^{O(1)}(q_0+\sqrt{n_2})\) after the primitive normalization, but the following calculation uses the harmonic versions (7) directly.

Now for the fixed \(a,b,v,\ell\) term apply Cauchy between the two norms in (7), with \(n_2=n_0/v\). Restore the actual ratio \(c_f(Q)^2/c_f(q_0)^2\) from (2), bounded old factors (3), and exterior unitary entries. Its total is at most
\[
\begin{split}
 &N^{o(1)+O(\tau+\mathrm{soft})}
 \frac{\sqrt{ab}}Q
      \sqrt{(q_0+\sqrt{n_0/v})(q_0+U^{1+\epsilon})}\,\|d\|_2\\
 &\ \ll N^{o(1)+O(\tau+\mathrm{soft})}
 \frac{\sqrt{HJ}}{\sqrt v\,\ell}\sqrt{a_t}\,
 \frac{\sqrt{(Q+\sqrt N)(Q+HJ N^{\mathrm{soft}})}}{Q}.
\end{split}                                                       \tag{8}
\]
All normalizations are at their actual levels, including primitive levels smaller than \(Q\); in particular the \(q_0/Q\) ratio cancels the primitive norm denominators and is **not** dropped prematurely. A fixed \(\epsilon>0\) in the spectral large sieve is chosen sufficiently small below the physical reserve, so \(U^\epsilon\) is soft. By assumption \(HJ\ll Q N^{\mathrm{soft}}\). Sum over \(\ell\) by \(\sum_{\ell\ll N^C}1/\ell\ll L\), over actual \(v\mid n_0\) by its fixed divisor moments, and over all old choices and actual \(q_0\mid Q\) by polynomial-size divisor bounds. The factor \(\sqrt{a_t}\le\sqrt E\) is soft. This proves (1). It is immaterial that the old scalar \(\xi_f(M,a)\) or the Atkin–Lehner matrix is \(f\)-dependent, precisely because all such scalar factors were bounded outside the genuine, fixed-\(\ell\), primitive polynomial.

The holomorphic and continuous components retain their previously verified \(N^{o(1)}\) pointwise unramified Hecke bound and the ordinary two-array spectral large sieves of the original four-free proof, including its exponent-one target norm. Those are no larger than the right side of (1) on this actual region. There is no need to impose a new multiplicative old-basis formula for the continuous two-variable product.

## 2. Actual physical four-free application

Use a genuine opened word
\[
 n=K u t,\quad m=B v s,\quad n+m=N ,
\]
where \(K,B\) are actual frozen numerical products with fixed divisor-power multiplicities, and the four free slots are genuine unweighted numerical ones after the previously verified rough Bonferroni and target-unit restorations. In applications \(K,B\) can contain the literal marked primes, signed labels, and actual fixed divisor trials, including repeated same-row non-target primes; small trials and retained target-divisor scales are soft. Take any fixed \(c_*<1/2\) and the exact pretrial cap
\[
                        KB\le N^{c_*}.                           \tag{9}
\]
The true radial, high-divisor and smaller-free orientation gates and log scores are those of the stated actual word, with the genuine sparse collars and separated smooth dyads of the pinned predecessor. There is no assumption about an arbitrary weighted variable which would disallow its completion.

Choose the actual smaller modulus-arm free slot, say \(w=\min(u,t)\), assigning equality once, and write the literal modulus \(q=K w\). On the exact target-unit rows use the same physical \(c\mid N,c\mid m\) and two opposite free memberships as the pinned four-free proof. For the additional modulus-arm \(w\)-unit, insert its actual e divisor using the same auxiliary one-unit extension, with all large-incidence and reciprocal tails restored. This gives the true completing modulus \(\Gamma=q\sqrt{B'}\), level \(Q=K e B'\), target multiplier \(N'=N/c\), and \(X=RS\asymp N'/B'\) for the two opposite reduced free scales R,S. In particular \(B'=B\) times its true soft membership factors. As in the pinned proof every prime of \((Q,N')\) occurs to exponent one and their product is soft. The frozen actual trial factors are target units; true repeated non-target labels do not affect this claim.

The branch in which an opposite free coordinate exceeds \(qN^\rho\), for a fixed sufficiently small \(\rho>0\), is an ordinary true long progression, freezing its genuine shorter coordinate and retaining the exact unit density \(1/q\). Use the original one-axis floor saving \(N^{-\rho+\mathrm{soft}}\) on its actual divisor volume. On its complement both opposite lengths R,S and the genuine completing variable have fixed positive-power scales. Indeed \(C\asymp q\ll\sqrt{NK}\) times soft factors; the complement forces \(R,S\gg X/(C N^\rho)\), whose lower exponent is at least \(.5-c_*-\rho-\mathrm{soft}>0\). It similarly forces the smaller modulus-arm multiplier \(\gg N^{.5-c_*-\rho-\mathrm{soft}}\), because \(C\gg\sqrt{X}/N^\rho\) and \(w\asymp C/K\). These are actual free-variable bounds, not a requirement on a virtual factor.

The twofold Poisson mode scales are at most \(H_{\max}=C N^{\mathrm{soft}}/R,\ J_{\max}=C N^{\mathrm{soft}}/S\), with actual both-nonzero dyads satisfying
\[
 HJ\le (C^2/X)N^{\mathrm{soft}}\le KB N^{\mathrm{soft}}
                                  \le Q N^{\mathrm{soft}}.       \tag{10}
\]
The last comparisons use the genuinely smaller free slot on its original row, since \(C^2\ll NK\), \(X\asymp N'/B'\); the small memberships affect these only by soft powers. In particular the new estimate (1) is available on every actual both-mode dyad of this region. The true one-zero Ramanujan averages of the pinned comparison remain power-small by the just-proved positive-power free scales, also with the exact auxiliary e and ramified-target flags. An equal-index diagonal \(N' k=h\) is absent on actual nonzero dyads because \(H\ll KB N^{\rho+\mathrm{soft}}<N^{.5+\mathrm{soft}}\ll N'\). Here the individual mode bound uses the actual giant failure; it is independent of the product estimate.

Keep the original actual smooth log separation and crossed-cusp Kuznetsov of the pinned proof. After the genuine Poisson factor \(X/q^2=(X\sqrt{B'}/C)(1/\Gamma)(C/q)\), the test Bessel variable is the real \(4\pi\sqrt{N'|hk|}/\Gamma\). Its argument is bounded by a soft power because of (10), and high spectral tails are paid by the same repeated Bessel differential integrations using the old pointwise Hecke norm; choose the smooth losses after their iteration orders. At the retained spectral heights the genuine possible exceptional factor is
\[
              1+\left(\frac{C^2 B'}{N'HJ}\right)^\vartheta,
                   \qquad\vartheta=7/64 .
\]
This factor has not been discarded by the new target mean. Consequently (1) replaces only the previous \(N^\vartheta\sqrt{HJ}\) in the actual physical low spectral estimate. It gives the bound on a genuine nonzero mode dyad
\[
 N^{o(1)+O(\tau+\mathrm{soft})}
 \frac{X\sqrt{B'}}{C}\sqrt{HJ}
       \left(1+\frac{\sqrt N}{Q}\right)^{1/2}
       \left(1+\left(\frac{C^2 B'}{N'HJ}\right)^\vartheta\right).
                                                                  \tag{11}
\]
Both powers of the true \(HJ\) in (11) are increasing, since \(1/2-\vartheta>0\). Substitute its actual upper \(C^2/X\) with the soft reserve, exactly as the old argument; summing the true dyads costs log powers. Thus the total nonzero spectral contribution is bounded by
\[
 N^{o(1)+O(\tau+\mathrm{soft})}
                         \sqrt{X B'}\,(1+\sqrt N/Q)^{1/2}.
\]
Relative to the natural actual divisor volume \(N/(KB)\), and using \(Q\asymp KB\) up to genuine soft membership factors, this is
\[
 N^{o(1)+O(\tau+\mathrm{soft})}
          \frac{KB}{\sqrt N}
          \left(1+\frac{\sqrt N}{KB}\right)^{1/2}
 \ll N^{o(1)+O(\tau+\mathrm{soft})}\sqrt{KB}\,N^{-1/4}
 \le N^{-(.5-c_*)/2+o(1)+O(\tau+\mathrm{soft})}.       \tag{12}
\]
All losses are chosen strictly below the resulting positive fixed reserve. Frozen and small factor sums have their original true reciprocal divisor harmonics against \(N/(KB)\), of fixed logarithmic cost. Thus **every genuine four-free comparison of this shape** with (9) has power-small nonzero error relative to its real divisor volume, and \(o(M)\) total error after the actual frozen factor sums with fixed divisor powers. This statement requires precisely the same physical unit, log-separation, cutoff-collar and actual free factor hypotheses of the pinned source; it does not authorize a completion with arbitrary coefficients on \(w\). A fixed example is \(c_*=.499000\), with strict reserve .000500 in (12).

The zero-frequency arithmetic is unchanged: the giant branch has its true conditional \(1/q\) density, and the both-free spectral zero has the real \(\varphi(q)/q^2\) density after the complete target e-membership restoration. One must combine or return these zero terms in the actual applications using their own signed prefixes and, when required, the true short-coordinate unit average. The theorem has controlled only their physical nonzero errors, and does not itself assert a signed main or a whole fixed-target prime correlation.
