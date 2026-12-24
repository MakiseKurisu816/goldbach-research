# A smooth composite-only residual after genuine four-free calibration, with geometric actual-rank tails

GPT and ZL. 24 December 2026. Research note, internally cross-checked; not an externally peer-reviewed proof. Keep the prescribed fixed even \(N\), compact nonnegative smooth radial \(W\) with positive integral, target units, \(G=[P,P]\) and \(M=\mathfrak S(N)N L^{-2}\int W\), \(L=\log N\). This is a pure-Goldbach identity with a different smooth high-divisor profile, not a claimed replacement or numerical improvement of the original .048 \(p_5\) detector. Its entire remaining coefficient is genuinely composite-only and has a uniform actual finite-rank truncation for fixed profile and selection parameters, even **after** the new signed arithmetic selections. There is no sign estimate for the complete residual.

## 1. Exact smooth pure-G word and its literal two-colour factorization

Choose a fixed \(C^\infty\) increasing step \(\chi_h(u)\) equal to zero for \(u\le D_-=.499000\), one for \(u\ge D_+=.499500\), \(0\le\chi_h\le1\). Put
\[
 \Phi(u)=(1-u)(1-\chi_h(u)),\qquad
 \Psi(u)=(1-u)\chi_h(u)\quad(0\le u\le1).
\]
Define numerical divisor words with the original literal target flags,
\[
 T(n)=1_{(n,N)=1}\sum_{f\mid n}\mu(f)\Phi(\log_n f),\qquad
 V(n)=1_{(n,N)=1}\sum_{f\mid n}\mu(f)\Psi(\log_n f).
\]
Their sum is \(\Lambda(n)/\log n\) on true target units for \(n>1\). Thus \(V=P-T\) apart from actual prime-power rows, whose cost in every fixed divisor-bounded shifted word is \(N^{1/2+o(1)}\). Notice \(\Psi(0)=\Psi(1)=0\): \(V\) is exactly zero on true primes.

The ordinary below-half-root calibration \([T,T]=[P,T]=[T,P]=M+o(M)\) follows verbatim by the blocked reciprocal log moment, ordinary prime BV and actual CRT, as in the [verified smooth pure-G criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md). The only profile inputs there are the fixed \(C^2\) regularity, support \(D_+<1/2\), \(\Phi(0)=1,\Phi'(0)=-1\). All hold here. The true CRT floor has exponent \(2D_+<1\). Hence
\[
                         G=M+[V,V]+o(M).                              \tag{1}
\]

Let \(\chi_a\) be fixed \(C^\infty\), decreasing, equals one for \(u\le .024000\) and zero for \(u\ge .048000\), \(0\le\chi_a\le1\). Use the numerical \(L\)-scale split
\[
 A(a)=\mu(a)\chi_a(\log a/L),\qquad B(a)=\mu(a)(1-\chi_a(\log a/L)).
\]
This is deliberately **smooth but flat near zero**, not an exponential with a derivative at zero. The exact all-integer convolution \(\mu=2A-A*1*A+B*1*B\) applies to arbitrary such A. On the high \(\Psi(\log_n f)\) support, \(f>n^{.499}\), so \(A(f)=0\) on the fixed compact radial carrier for large N. Thus \(V=V_s+V_b\) exactly, where \(V_s\) has coefficient \(-A*1*A\), and \(V_b\) has \(B*1*B\), each with the high score \(\Psi\). Write every actual convolution tuple as
\[
 n=Kdt,\quad K=a_1a_2,\quad f=Kt,
\]
or on the other arm \(m=Brs,\ B=b_1b_2,\ f'=Br\). Each word has **exactly two signed Möbius slots and two unsigned numerical slots** (including its genuine complementary divisor). The short profile vanishes unless each signed slot is \(\le N^{.048}\); the big profile vanishes unless each exceeds \(N^{.024}\). No squarefree condition on n or coprimality among its own numerical labels has been imposed. Since \(\Psi\) vanishes at 0 and 1, both exact component words individually vanish on every true prime, not just their sum.

The proof of the [complete short-Möbius square](https://github.com/MakiseKurisu816/goldbach-research/blob/9a9553cb2015cbc6f070b5a04a506d4afb0fe72e/papers/gpt-zl-original-pure-G-complete-short-Mobius-square-and-large-free-complement/README.md) gives
\[
                              [V_s,V_s]=o(M).                         \tag{2}
\]
The complete true short-left modulus satisfies \(q=d a_1a_2\le N^{1-D_-+.096+o(1)}=N^{.597+o(1)}\), strictly below the opposite actual two-free level \(X^{2/3}\ge N^{.602666\ldots-o(1)}\), including all small-target reserves. The genuine high score \(\Psi(\log_n(n/d))\) at fixed real n and actual d is independent of \(a_1\). The actual two-free Poisson and target membership, including the one-tiny-variable direct progression density, therefore apply unchanged. Return the complete \(a_1\) prefix as in the pinned proof, with the real profile \(\chi_a\). Its variation is confined to a fixed positive-power interval \([N^{.024},N^{.048}]\), so Abel and the verified blocked reciprocal Möbius log estimates give arbitrary-log cancellation: first the constant whole prefix to \(N^{.024}\), then its smooth positive-power continuation. There is no partial short-\(\mu\) prefix at a subpower endpoint. All absolute harmonic sums have the same fixed log cost. This proves (2); the same proof gives \([T,V_s]=[V_s,T]=o(M)\) if desired (after changing the real right large free coordinate to radial m, the true \(f'=m/s\) test does not clip the complete flat \(b_1\) prefix). We do not need this latter identity in (1).

## 2. Smooth actual arithmetic selectors

We next remove a full union of actual mixed and big–big arithmetic terms by the four-free methods already proved for the sharp profile. There is one important technical distinction: to retain true small-prime finite differences on the **residual coefficient itself**, use fixed smooth *angular* weights, not sharp physical selectors and not a numerical dyadic partition with derivatives growing like powers of L.

Take a fixed finite \(C^\infty\) partition of unity on \([0,1]\) in each of the four true free log angles \(\log_N d,\log_N t,\log_N r,\log_N s\), with support intervals of width at most \(\omega_0\). Extend smoothly on fixed neighborhoods as needed. All weights are genuine scalar functions of the actual factors. At each product cell choose its nominal smaller left/right free label by its interval center, with a fixed deterministic tie preference; the chosen exponent differs from the actual smaller by at most \(O(\omega_0)\). Let \(d_L^+,d_R^+\) be the two corresponding outward upper exponent endpoints and \(t_L^-,t_R^-\) the lower endpoints of the two larger nominal cells. These are fixed real chart parameters. Write \(\kappa=\log_N K,\ \beta=\log_N B\).

Choose sufficiently small fixed positive \(\rho,\eta,\omega_0,\delta_s\) below all arithmetic power margins, especially the .001625 spectral reserve. Let \(H_s(x)\) be a fixed \(C^\infty\) nondecreasing step, 0 for \(x\le0\), 1 for \(x\ge\delta_s\). Form the actual real weights
\[
\begin{array}{ll}
 g_L=H_s(t_R^- -\kappa-d_L^+-\rho),&
 g_R=H_s(t_L^- -\beta-d_R^+-\rho),\\
 p_L=H_s(\tfrac23(1-\beta)-\eta-\kappa-d_L^+),&
 p_R=H_s(\tfrac23(1-\kappa)-\eta-\beta-d_R^+),\\
 s_0=H_s(.389-\kappa-\beta). &
\end{array}                                                               \tag{3}
\]
They are all smooth with bounded fixed derivatives of every order on the entire allocation cube. On each original free-label angular cell keep the genuine priority weights: each event's H weight multiplied by the complements \((1-H)\) of all preceding options. In the **mixed** word \(V_b,V_s\) use only \(g_L,p_L,s_0\), in that priority, with the big side physically left; to handle \(V_s,V_b\) reflect the entire comparison (including W). This always returns a big signed prefix. In **big–big** use all five \(g_L,g_R,p_L,p_R,s_0\) in the ordered sequence shown. The remaining real weight is their product of complements, on that same product of angular partition weights. All sums are actual partition integrals over the complete assigned numerical factor tuples, not independence of reflected rows. A smooth transition credits only its actual weight once and leaves its precise complement. In particular in the big–big both \(KB\le N^{.389-\delta_s}\) profile (3) equals one, so the complete residual has no support there.

These are direct smooth versions of the actual giant/pointwise/crossed-cusp comparisons in the preceding companions ([mixed proof](https://github.com/MakiseKurisu816/goldbach-research/blob/87c2f2b01df3f4a6573b27cbbae5eb5fdaeaf80b/papers/gpt-zl-original-pure-G-mixed-four-free-cross-cusp-complete-signed-038900/README.md) and [big–big proof](../gpt-zl-original-pure-G-big-big-complete-bidirectional-four-free-signed-union/README.md)). For clarity, each nonzero g option puts the actual larger opposite free factor above the selected modulus \(q\) by a fixed power, so a genuine one-dimensional progression with the correct true shorter-unit blocker suffices. Each nonzero p option has the strict ordinary two-free reserve \(q\le N^{-\eta}(N/B)^{2/3}\), or reflection, including the true frozen target factors by choosing their small reserves later. In the one-tiny right factor option, \(q\ge K>N^{.048}\) on a big-left term, forcing actual product \(X>N^{.072-o(1)}\); choose the tiny-factor threshold for this branch \(<N^{.005}\), so the true long factor still exceeds q by a fixed power. With neither preceding g extreme automatically present, its complementary factor nonzero implies the actual larger opposite free exponent is at most the chosen q exponent plus \(O(\rho+\delta_s+\omega_0)\). The fixed nominal smaller-left orientation differs by a soft power at most \(N^{O(\omega_0)}\). On the s option \(KB<N^{.389}\); the previous genuine relative mode bounds and positive right free lengths hold with precisely these soft enlargements. For big–big in particular the smaller right factor is \(\gg N^{.111-O(\rho+\delta_s+\omega_0)}\), just as in the big-B transfer. The actual crossed-cusp normalization and squarefree-exponent-one small ramified target part at level \(KeB'\) are entirely unchanged. The resulting nonzero bound still has strict relative power by \(KB N^{7/64-1/2}\). Numeric dyads can subsequently be used in these estimates; their extra partitions are summed within the analysis and do not enter the actual selected coefficient or residual formula.

The original \(\Psi\) and the signed-slot profiles already are smooth, with bounded fixed log derivatives. Thus there is no sharply clipped f, orientation or giant-failure collar in the actual weights (3). The arithmetic proof uses the same strict outward analytic margins, ordinary real Fourier separation and actual c/e membership as above. On all paid terms with a big side left, return its entire true signed variable \(a_1\) after freezing the real opposite free volume and the actual complementary left labels. Its actual support is entirely \(a_1\ge N^{.024}\), even during transition. The real fixed-part score \(\Psi\), \(B(a_1)/\mu(a_1)=1-\chi_a(\log a_1/L)\), and every factor of (3) have uniformly bounded variation in \(\log a_1/L\): the other free left value becomes \(n/(K v)\) and its angle is affine in \(\log a_1/L\) at fixed n,v. The resulting true positive-power interval with smooth weight returns arbitrary-log small by the genuine reciprocal estimate with its exact local \(\varphi(q)/q^2\) or true one-axis \(1/q\) factor. This is not a claim that a smooth but non-flat weight on a complete short prefix beginning at 1 has zero first log moments. On a mixed comparison we only use the big side for every such return. On big–big either larger-left or reflected choice still has that genuine positive-power support. All fixed real weights and exterior harmonic multiplicities cost logarithms in the already verified transport. Thus every priority term in (3) is genuinely \(o(M)\) in the appropriate original bracket.

Let \(\mathcal R(n,m)\) be the exact expanded coefficient of the remaining mixed, reflected mixed and big–big words with these original smooth complement weights, including their literal convolution signs and original \(\Psi\) weights; the short–short square has already been removed in (2). Both arms include their actual target flags. By exact addition of the smooth partition and the arithmetic just proved,
\[
            \boxed{G=M+\sum_n W(n/N)\mathcal R(n,N-n)+o(M).}           \tag{4}
\]
This is a purely composite-only coefficient (indeed zero if either actual row is prime), regardless of the sign of its values. There is no low-rank angular approximation substituted in (4).

## 3. Colour-balanced actual finite differences in the complete residual

Here is the extra property for which smooth angular selectors are essential. At fixed actual \(n,m\), freeze their values and hence the denominators \(\log n/L,\log m/L\asymp1\). In any one smooth residual coefficient just constructed, let \(F({\bf u},{\bf v})\) denote its whole ordinary smooth weight as a function of the four normalized log slot angles on each arm, **including every** original profile, actual angular partition, and smooth complement weight. \(F\) has bounded derivatives of each fixed order independently of n,m,N. All constants here may depend on the fixed profile and selection parameters. Extend locally past the actual compact allocation cube if needed. The sign from each Möbius slot is separate from \(F\); a fixed overall mixed/unsigned sign does not matter.

For a true prime base \(p^\nu\parallel n\) (or m), its actual numerical allocations to the four slots are nonnegative exponent vectors \({\bf e}\) with sum \(\nu\), the two signed entries restricted to 0 or 1 by the genuine \(\mu\) factor. Their signs are \((-1)^{e_1+e_2}\). All these literal allocations occur in the full word: those violating any short/big support or selection simply have zero **smooth profile weight**. Their constant coefficient sum is exactly
\[
 [z^\nu]\frac{(1-z)^2}{(1-z)^2}=0 \qquad(\nu\ge1).
\]
Thus the actual allocation operator for a prime is an exact finite difference,
\[
 \sum_{{\bf e}}(-1)^{e_1+e_2}
    \left(F({\bf u}+{\bf e}\log p/L,{\bf v})-F({\bf u},{\bf v})\right)
\]
on the corresponding arm. This uses its **complete valuation**, even for a nonsquarefree integer, and not a single chosen prime factor occurrence. The shift has norm at most \(\nu\log p/L\), and the number of all such actual allocations is at most \(d_4(p^\nu)\). Operators for distinct prime bases commute. Applying the first-order difference integral successively, for any fixed sets of real distinct selected primes \(S_n,S_m\) on the two arms, gives the actual pointwise upper
\[
 |\mathcal R(n,m)|\ll_{j_1,j_2}
 d_4(n)d_4(m)\!
       \prod_{p\in S_n}\frac{\nu_p(n)\log p}{L}\!
       \prod_{p\in S_m}\frac{\nu_p(m)\log p}{L},
 \qquad |S_n|=j_1,\ |S_m|=j_2.                                     \tag{5}
\]
The fixed number of residual cells and terms is absorbed in the constant. The bound is valid with fewer selected labels or with all chosen bases at once; no power of L from a numerical dyad derivative appears, because those arithmetic dyads were never part of the residual profile. A sharp selector, an assigned label whose alternatives are physically removed before the difference, or a shrinking angular weight would in general invalidate (5). The proof here uses the literal all-slot sum with smooth zeros, and does not infer a finite difference for arbitrary terms that are only factorable in an arithmetic estimate.

We spell out the uniform physical summation, adapted from the verified [pure-G finite-rank tail](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md) but using seven actual prime bases rather than three, to match the larger \(d_4\) growth. Fix \(z_0=N^{.0005}\). On each actual arm freeze the seven smallest distinct prime bases if there are at least seven below \(z_0\), with their complete actual valuations; otherwise freeze all at most six below \(z_0\). These are unique physical records, not independent marked choices. Let their full products be \(F_0,G_0\). If either exceeds \(N^{.020}\), its radical is \(\le N^{.0035}\); the actual row contains a square with root \(>N^{.00825}\). Counting true multiples of all such squares and the fixed divisor weights gives power-small \(o(M)\). Retain \(F_0,G_0\le N^{.020}\). On the real target units, \((F_0G_0,N)=1,(F_0,G_0)=1\), and the exact primitive affine forms for the actual remaining variables are \(u=u_0+G_0 j,\ v=v_0-F_0 j\), with resultant \(\pm N\) on a compact interval of length \(\asymp N/(F_0G_0)\ge N^{.960}\). Their leading coefficients and actual squarefree resultant budget meet the hypotheses of the [corrected Henriot New Theorem 5 and (0.1)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B0BD208D979495FE06B8192209E710EA/S0305004114000280a.pdf/nair-tenenbaum-uniform-with-respect-to-the-discriminant-erratum.pdf), with the same fixed positive interval and coefficient reserves as in that previous pure-G proof.

On each actual unfrozen arm use the true multiplicative majorant
\[
       1_{(w,N)=1,\ P^-(w)>Z_i}\ \lambda^{\omega(w)}d_4(w),
       \qquad 1\le\lambda\le5/4 ,
\]
where \(Z_i\) is its actual seventh base or the fixed \(z_0\) in the at-most-six branch. For estimates one may neglect the possible already-frozen prime equal to the floor or put the nonstrict boundary there, since its true local factor changes the bounded comparison only. Its prime-power weight is uniformly bounded by a fixed polynomial in the exponent and satisfies Henriot's common exponential and arbitrarily small-power growth conditions. The good-prime local Euler exponent is \(4\lambda\); higher valuations cost a bounded Euler factor. At primes of the true target N both positive roots are banned by the explicit unit flags; their single coalesced-root local factor gives exactly the singular-series replacement. At primes of \(F_0G_0\), one form is a unit constant and the other has a single true root; the bounded number of at most fourteen distinct frozen primes costs only a fixed factor (prime 2 is a target prime). Thus the identical corrected Euler computation gives the actual remaining weighted count
\[
   \ll \frac{N\mathfrak S(N)}{F_0G_0 L^2}
              \prod_{i=1,2}(\log Z_i/L)^{-4\lambda}.                  \tag{6}
\]
The true target-prime unit masks are retained, not replaced by a divergent discriminant power.

In (5) the factor for one frozen valuation is \(d_4(p^\nu)\nu\log p/L\) (up to the fixed overall constant). Its actual reciprocal sum over all \(\nu\ge1\) is \(O(\log p/(Lp))\), uniformly in p, by a convergent geometric sum of a fixed polynomial in \(\nu\). If the actual seventh base has angle \(\asymp t\), the seven weighted reciprocal harmonics therefore cost \(O(t^7)\), even down to the true bounded primes: \(\sum_{p\le N^t}\log p/(L p)\ll t\) on each nonempty range. Combining with (6) gives the summable dyads \(t^{7-4\lambda}\). The at-most-six branch has fixed \(z_0\) and bounded cost. If either actual distinct rank exceeds K_0, choose \(\lambda=5/4\) on that arm and extract \((4/5)^{K_0-7}\) from the true unfrozen prime count. If instead either least actual prime is \(<N^\epsilon\), choose \(\lambda=1\): the first weighted harmonic costs \(O(\min(\epsilon,t))\), and the dyadic sum for that arm is \(O(\epsilon)\), since the other six factors give \(t^6\) and \((6)\) costs \(t^{-4}\). For \(t\le\epsilon\) it is even \(O(\epsilon^3)\). The smaller fixed branch is bounded in the same direction. Both tails are genuine union upper estimates with the original signed residual first placed in its pointwise absolute bound. The constants depend only on the fixed same smooth profiles, not on \(K_0,\epsilon,N\). After both actual least floors are \(\ge N^\epsilon\), every nonsquarefree actual row has a true square divisor with root \(\ge N^\epsilon\), and the remaining actual nonsquarefree cost is \(N^{1-\epsilon+o(1)}=o_\epsilon(M)\).

Consequently if \(\mathcal R_{K_0,\epsilon}\) is precisely the same actual residual \(\mathcal R\) retained only on genuine squarefree rows of both distinct ranks at most \(K_0\) and both least prime factors at least \(N^\epsilon\), then
\[
 \boxed{\quad
 G=M+\sum_n W(n/N)\mathcal R_{K_0,\epsilon}(n,N-n)
       +O\big((4/5)^{K_0}+\epsilon\big)M
       +o_{K_0,\epsilon}(M).
 \quad}                                                               \tag{7}
\]
The retained coefficient is an explicitly finite sum over assignments of the actual prime labels to four named numerical slots on each side. It includes the true leftover smooth angular selectors after the verified arithmetic payments; no conditional independence of these actual rank rows is assumed. In particular this is **not** the unpriced raw sharp big–big term with a truncation imposed without proof: its tail has just been paid for the precise selected residual itself.

A genuine same-target signed lower on that finite composite-only residual strictly above \(-M\), with margin dominating the two displayed fixed truncation allowances, would prove Goldbach. It is still open. No uniform passage in the fixed profile parameters or derivative constants (including \(\xi\downarrow0\) or a shrinking angular grid) is made in this statement.
