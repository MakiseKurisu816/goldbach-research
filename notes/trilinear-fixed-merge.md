# A merged trilinear test at a fixed large shift

This is a separate estimate, not an invocation of the conclusion of [TPR](trilinear-pair-retention.md). The first part redoes the reduction at the given shift. The last part merges the two spectral indices but uses the congruence of the two short factors differently in the two terms of the large sieve.

## 1. Statement

Let \(N\) be a large even integer. Write \(\mathcal L=\log N\), \(UV=X,\ N/\mathcal L^{12}\le X\le 10N,\ KL\asymp U\). All factors are on positive dyads of the indicated scales; in particular **L denotes a factor length**, not a logarithm. Let
\[
 u=\log_X U,\qquad l_*=\log_X L,\qquad k_*=\log_X K.
\]
Fix \(0<\lambda<10^{-4},\ 0<\epsilon<\lambda/10^5\), and assume
\[
 \begin{split}
 |\log_X Q-.5|&\le\epsilon,\qquad .5+\lambda\le u\le .60,\qquad
                  .18\le l_*\le .31,\\
 2u-1+\lambda&\le\min(k_*,l_*),\\
 \frac32(u+l_*)+(.25-l_*)_+&\le\frac54-\lambda.                 \tag{1}
 \end{split}
\]
Put \(\alpha_i=\sum_{kl=i}\eta_k\lambda_l\), with the dyad supports on k and l and an additional dyad on i (or a bounded union of such dyads, each satisfying the stated condition). Assume \(\eta,\lambda_l\) are supported on integers coprime to **N**, with least prime factor \(>X^\sigma\) for some fixed \(\sigma>0\), and bounded by a constant depending on \(\sigma\). Assume \(\alpha\) satisfies the Siegel--Walfisz condition of [Lichtman (2.2)](https://arxiv.org/pdf/2309.08522#page=9) at its own scale. Let \(\beta_v\) be bounded by any fixed power of the divisor function. For every fixed C and J we have
\[
 \sum_{\substack{q\sim Q\\(q,N)=1}}\tau(q)^C
 \left|\sum_{i,v}\alpha_i\beta_v
   \left(1_{iv\equiv N\bmod q}-\frac{1_{(iv,q)=1}}{\varphi(q)}\right)\right|
              \ll X\mathcal L^{-J}.                                 \tag{2}
\]
Constants may depend on all the fixed parameters. Examples include \(k_*=.28,\ l_*=.27,\ u=.55\), failing the old \(k_*+4l_*<1.28125\). At \(l_*\ge .25\) the last inequality in (1) asks for slack in \(u+l_*<5/6\). This does **not** cover the equal pair .28,.28.

## 2. Dispersion without varying the shift

In particular \(\alpha_i=O_\sigma(1)\) since i has boundedly many divisors. Write
\[
 D_q(v)=\sum_{\substack{i\sim U\\(i,q)=1}}\alpha_i
       \left(1_{v\equiv N\bar i\bmod q}
                    -1_{(v,q)=1}/\varphi(q)\right).
\]
Choose a smooth nonnegative dyadic majorant \(\psi(v/V)\) of the indicated interval. Cauchy costs at most \((QV)^{1/2}\mathcal L^{O(1)}\) times the square root of
\(\sum_{q\sim Q,(q,N)=1}\sum_v\psi(v/V)|D_q(v)|^2\). Its target bound is \(U^2 V/Q\) times an arbitrary negative logarithmic power.

On expanding, the two genuine progression conditions coincide precisely for \(i\equiv j\bmod q\). The constant modes give, apart from the factor \(\widehat\psi(0)\),
\[
 \sum_{q}\frac V{q\varphi(q)}
       \sum_{\substack{\chi\bmod q\\\chi\ne\chi_0}}
                  \left|\sum_i\alpha_i\chi(i)\right|^2.               \tag{3}
\]
The use of \(\sum_{(v,q)=1}\psi(v/V)=V\widehat\psi(0)\varphi(q)/q+O(\tau(q))\)
costs \(O(U^2\mathcal L^{O(1)}/Q)\). To see that (3) is acceptable remove \(V/Q\), and write \(q=d r\) with r the conductor. For \(1<r\le\mathcal L^A\) use Siegel--Walfisz with \((i,d)=1\), summing the character by classes, with an arbitrary power to absorb the fixed r range and the divisor powers of d against \(1/\varphi(d)\). For \(r\sim R>\mathcal L^A/2\) hold d fixed and apply the multiplicative large sieve to \(\alpha_i1_{(i,d)=1}\), extending the primitive sum to the dyad. Since \(\varphi(dr)\ge\varphi(d)\varphi(r)\) this gives \(O((U^2/R+UR)\mathcal L^{O(1)})\) after the d sum. Choose A sufficiently large and use \(Q\le U X^{-\lambda+\epsilon}\).

For the other modes write
\[
               F\asymp U/Q,\qquad H\asymp Q\mathcal L^5/V .
\]
If using only a smooth majorant, choose one with Fourier decay \(\ll\exp(-c\sqrt{|x|})\), by convolving an enlarged interval with a fixed Gevrey-2 bump of integral one. The truncation at H then has negligible cost. Each progression produces \((V/q)\widehat\psi(h V/q)e(hN\bar i/q)\). The two mixed terms, with the extra \(1/\varphi(q)\), are bounded after division by V exactly as in [TL §2](trilinear-variable-lift.md): reciprocity, the divisor expansions of \(q/\varphi(q)\) and \((q,Nj)=1\), completion and Weil modulo i give, relative to \(U^2/Q\), \(O(X^{o(1)}H\sqrt U/Q)\). Indeed the inverse frequency has gcd \((Nh,i)\), and its square root sums to \(O(UX^{o(1)})\) over i. The phase \(hN/(iq)\) and its scaled derivatives cost at most log powers since \(N/X\) is bounded by a log power. Here a sharp endpoint on q just cuts a partial sum.

The near pairs and common factors in the genuine diagonal of residue classes must be handled **before** taking absolute values in h. Drop from its nonconstant modes the ordered pairs with
\[
          |i-j|<U/\mathcal L^{B_0}\quad\text{or}\quad(i,j)>1 .
\]
Bound by the original count plus its constant mode, using \(|\alpha_i\alpha_j|\ll_\sigma1\). For each i and eligible q the number of such \(j\equiv i\bmod q\) is
\[
        O_\sigma\big(1+U/(Q\mathcal L^{B_0})+U/(Q X^\sigma)\big):
\]
in the common-factor case use a prime of i, necessarily a unit modulo q. On the actual count \(iv=N\) is impossible since i is a nontrivial integer coprime to N. Summing the number of q per \(i,v\) costs at most
\(\sum_{i,v}\tau(|iv-N|)\ll X\mathcal L^{O(1)}\)
by Cauchy on the product, the squared divisor moment and \(N\ll X\mathcal L^{12}\). The constant mode costs \(O(X)\) before the j count. This is sufficient with \(B_0\) large. All of this retained the original N and both unit tests.

## 3. The square and the genuine congruence

Divide the remaining dispersion expression by V, so the reference size is \(U^2/Q\). Set \(f=|i-j|/q\), hence \(F/\mathcal L^{O(1)}\le f\le F\) by choosing the constant in F. As in TL §2 the phase after reciprocity is
\[
               e(\pm Nh f\bar j/i)e(Nh/(iq)).
\]
Expand \((q,N)=1\) as \(\sum_{b\mid(q,N)}\mu(b)\); \(b>HX^{2\epsilon}\) costs \(O(X^{-2\epsilon+o(1)})\) relatively by the original count \(O(Q/b)\) of multiples of b and \(O(U^2/Q)\) pairs per q. There are \(X^{o(1)}\) divisors b. Fix one of the remaining b, and put \(B_f=fb\). Open only \(j=kl\). We have \(kl\equiv i\bmod B_f\); the original restrictions \((i,j)=1\) ensure the units at \(B_f\) and at q. The q interval and the cuts on j, the difference and its sign give intervals in l at fixed f,i,k. Use TL §§2–3's partial summation and finite Fourier separation in l: the slow phase and scaled weights have at worst log-power costs on their support, since \(fQ\gg U/\mathcal L^{O(1)}\). This leaves common l and h cuts, Fourier phases absorbed in \(\lambda'_l\), and coefficients on \(f,i,k\) bounded by \(X^{o(1)}\). The resulting Cauchy bound is
\[
             \frac{X^{o(1)}}Q(FUK)^{1/2}\mathcal W^{1/2};
                 \qquad\text{reference for }\mathcal W:\ U^2L/F .     \tag{4}
\]
Here \(\mathcal W\) sums over f,i,k as in TL §3 the squares
\[
 \left|\sum_{\substack{l\sim L\\kl\equiv i\bmod B_f\\(l,i)=1}}
      \lambda'_l \sum_{1\le h\le H'}e(\pm N h f\,\overline{kl}/i)\right|^2,
       \qquad H'\le H .
\]
In particular the l variables inside the square remain odd and coprime to N. With \(w=i\bar k\bmod B_f\) write \(k=B_f t+i\bar w_{B_f}\); the t sum has \((t,i)=1\). Only after this substitution and while the whole square is nonnegative use smooth dyadic majorants on i,k and remove \((i,B_f)=1\), as in TL. On expanding put
\[
      z=l_1l_2,\quad n=h_1l_2-h_2l_1,\quad l_1\equiv l_2\equiv w\bmod B_f .
\]
Now \(FH=X^{2u-1+o(1)}\), \(B_f\le FH X^{2\epsilon}\), so both \(K,L\) exceed \(B_f\) with a power margin, and \(H^2\ll K X^{-\lambda+3\epsilon}\). Thus n zero and the zero frequency in t have respective relative costs \(X^{o(1)}FH/L\) and \(X^{o(1)}H^2/K\) in (4), by TL §3. Explicitly, at n zero the number of quadruples is \(O(LH X^{o(1)})\) by product factorization. At n nonzero, the zero-frequency Ramanujan bound sums to \(O(U X^{o(1)})\) over i for each nonzero \((N/b)n\), and there are \(O(L^2/B_f)\) pairs per f.

For the other frequencies the exact sum is TL (5) with \(a=N\). In particular it contains
\[
 \frac K{B_f i}\sum_{m\ne0}
    \widehat{\psi'}(mK/(B_f i))\,e(m\bar w_{B_f}/B_f)
                      S_K(m\bar z,\pm(N/b)n;i),\quad(i,z)=1.        \tag{5}
\]
Here \(\psi'\) is the second smooth majorant and \(S_K\) a classical Kloosterman sum. The phase depending on w is a coefficient, **not** treated as a slowly varying function.

## 4. A two-term spectral price

Use the same sign conventions, Kuznetsov pair of cusps \(\infty,0\) at odd level z, and scaled test separation as TL §5, with its inputs [H4 §§3–4](hecke-fourth-lift.md) and [Drappeau, Lemmas 4.3 and 4.5](https://arxiv.org/pdf/1504.05549#page=10). Write
\[
 |m|\asymp M\ll X^\epsilon B_f L,\quad |n|\asymp D'\ll HL,\quad
 \rho_M=M/(B_f L),\quad \rho_D=D'/(HL).
\]
The tail in m is negligible by smoothness. Both lengths are smaller than z by (1). Fix the ordered pair \(l_1,l_2\) and f. Denote by \(b_n\) the count of its h pairs restricted to the n dyad, and by \(b^{(e)}\) its restriction to \(e=(|n|,z^\infty)\). The m coefficients are bounded and may depend on the ordered pair and f. Below the symbol b without an index continues to denote the fixed divisor of N. The trace factor is \(K\sqrt z/B_f\asymp U/B_f\). The scale in the exceptional transform has
\[
 Z_{\rm tr}^2\asymp\frac{U^2z}{(N/b)MD'}
        \asymp\frac{U^2}{N fH\rho_M\rho_D}
          \ll\frac{X^{o(1)}}{\rho_M\rho_D}.
\]
Also \(Z_{\rm tr}^{-1}\ll X^{2\epsilon}\). This uses the fixed N comparable to X up to logarithms and the lower cutoff on f, not a supremum over smaller shifts.

We claim the contribution for this pair, f and dyad is bounded by
\[
 X^{20\epsilon+o(1)}\frac{U}{B_f}\sqrt M
      \{1+(\rho_M\rho_D)^{-7/64}\}
 \left(1+\frac{\sqrt N}{z}\right)^{1/2}
 \left(\sum_e\sqrt e\,\|b^{(e)}\|_2+
                         \sqrt{\frac{MD'}z}\,\|b\|_2\right).          \tag{6}
\]
Here \(\|b\|_2\) is the norm of the entire sequence \(b_n\). For the Maass spectrum apply the merging identity of [OSM §2](one-smooth-merged.md) at multiplier \(A=N/b\), with the large-sieve length left explicit as in [ADL (5)](all-difference-lift.md). Indeed \((A,z)=1\) because we retained the support of both l's. Write \(|n|=e n_0\). Suppressing the fixed signs, the identity is
\[
 c_{\pi,\infty}(m)\overline{c_{\pi,0}(A n)}
 =\sum_{d\mid(A,n_0)}\mu(d)
   \sum_{h\mid(m,n_0/d)}
 c_{\pi,\infty}\left(\frac{m n_0}{d h^2}\right)
             \overline{c_{\pi,0}(A e/d)} .                           \tag{7}
\]
There is no unit condition on m. For each e, after summing over d and h the first sequence has total norm cost \(X^{o(1)}\sqrt M\|b^{(e)}\|_2\) by product divisor multiplicity and Cauchy on h. Its length is \(O(MD'/(e d h^2))\); the ordinary large sieve through height T costs at most \(X^{o(1)}T(1+\sqrt{MD'/(ez)})\) for \(T\ge2\). The second singleton costs at most
\(X^{o(1)}T\sqrt e(1+\sqrt N/z)^{1/2}\) by OSM and [ADL (3)](all-difference-lift.md), using Fricke invariance of the whole spectral square. In particular the length term cancels the factor \(\sqrt e\) exactly. There are \(X^{o(1)}\) possible e by the polynomial-range smooth-divisor estimate of [OST §3](one-smooth-trilinear.md), so summing their unweighted norms costs \(X^{o(1)}\|b\|_2\).

The holomorphic and continuous spectra may use the two original legs as in H4 §4 since \(M,D'\ll z\) and the unramified multiplier has exponent zero there. Use the same singleton convention at 1 via indices 2 and 4 at odd level. The scaled derivatives and the Fourier separations are those of TL §5: at low heights \(T\le X^{3\epsilon}\) the two norm factors cost at most \(X^{6\epsilon+o(1)}\); higher regular dyads use the transform decay \(O(T^{-5/2}+Z_{\rm tr}^{-1}T^{-3})\) and rapid holomorphic decay. The exceptional factor \(1+Z_{\rm tr}^{7/32}\) is bounded by \(X^{o(1)}(1+(\rho_M\rho_D)^{-7/64})\). This proves (6).

## 5. Recovering the two terms separately

For the first term of (6) one may **discard** the congruence on the l pair. The bound of OSM (3) is exactly
\[
        \sum_{l_1,l_2}\sum_e\sqrt e\,\|b^{(e)}\|_2
                    \ll X^{o(1)} L^2 H\sqrt{\rho_D}.                 \tag{8}
\]
To see the applicability, fix \(g=(l_1,l_2)\), \(w'=h_1l_2/g\), \(v=n/g\ne0\). Every prime of z dividing v divides \(gw'\), so \(e\le g(|v|,(gw')^\infty)\). For each \(w'\ll HL/g\) the sum of this upper bound over \(0<|v|\ll D'/g\) is \(O(X^{o(1)}D')\), and \(w',w'-v\) have only \(X^{o(1)}\) factorizations. Multiplicity at fixed n and pair is \(O(1+Hg/L)\). Cauchy in the gcd group, with \(O(L^2/g^2)\) pairs, proves (8) by summing \(g^{-3/2}(1+Hg/L)^{1/2}\).

For the second term we **retain** the congruence. We need only
\[
  \sum_{\substack{l_1\equiv l_2\bmod B_f\\(l_1l_2,B_f)=1}}\|b\|_2
     \ll X^{o(1)}H\left(\frac{L^2}{B_f}+L\sqrt H\right).              \tag{9}
\]
For distinct l's, g is coprime to \(B_f\) and \(g\ll L/B_f\). Dividing through by g leaves \(O((L/g)^2/B_f)\) pairs, each of norm \(O(H(1+Hg/L)^{1/2})\) by the same multiplicity bound and the at most \(H^2\) choices. Sum the gcd groups and add the equal pairs separately. This is the unweighted form of TPR §1. No saving in \(\rho_D\) is asserted in (9).

Let \(C_z=X^{(.25-l_*)_+}\), so \((1+\sqrt N/z)^{1/2}\ll C_z X^{o(1)}\). Ignore the common factor \(C_z X^{25\epsilon+o(1)}\) in the following costs, which permits the short-dyad factors and the number of dyads. Substitution of (8) in (6) and summation over f cost at most
\[
       U L^{5/2}H\sum_{f\le F} B_f^{-1/2}
                      \ll U L^{5/2}H\sqrt F .
\]
Here the two factors \(\sqrt{\rho_M\rho_D}\) together absorb the exceptional transform. In the second term use
\(\sqrt{MD'/z}\ll\sqrt{B_f H\rho_M\rho_D}\),
so the dyadic gains again absorb it without any gain from (9). The cost from (9) is at most
\[
   U L^{5/2}H^{3/2}\sum_{f\le F}B_f^{-1}
             + U L^{3/2} H^2 F
         \ll X^{o(1)} U L^{5/2}H^{3/2},
\]
since \(F\sqrt H\ll L\). This treats the equal pair term after summing f and does not require \(B_f\sqrt H\ll L\) for individual f,b. As F and H both have exponent \(u-.5+O(\epsilon)+o(1)\), the resulting relative exponent against (4), including all dyads and fixed-divisor choices, is at most
\[
               \tfrac32(u+l_*)-\tfrac54+(.25-l_*)_+
                             +40\epsilon+o(1).
\]
It is strictly negative by (1). Together with the previous steps this proves (2). The fixed-shift restriction and coprimality of the two opened factors are essential to the proof given here. This is a progression estimate, not a lower bound for any signed prime correlation.
