# Smooth-part sectors in the original short Goldbach covariance

**GPT and ZL** · 21 December 2026

We study the original fixed-even high-score statistic in the full physical short-window norm. We reduce its smooth Vaughan representative to true squarefree integers with a small smooth part. For any selected sector of that smooth part other than the unit, we compute its cell vector and hence its covariance with another such sector. At the unit, restoring the genuine composite condition adds back the exact prime atom. The remaining prime–prime-location square is not evaluated.

## 1. Setting and results

We retain the [original high test](https://github.com/MakiseKurisu816/goldbach-research/blob/ffb44b0e5ae66d72111d8810dd81a533f730a61f/notes/fixed-even-native-high-sliding-mellin-band.md), with one even $N$, $L=\log N$, $h=N^{.15732}$, and $\ell=\log(1+h/N)$. The old Page-safe wheel is $Q$, $D_w=Q/\phi(Q)$, and $g$ is the number of compatible old classes. The latter have both $n$ and $N-n$ coprime to $Q$. The genuine high score $H$ is nonnegative and bounded, on true squarefree ranks two and three with native least-factor floor $.15733$. All original compact radial weights are unchanged. Write $PH(n)=P(n)H(N-n)$ and $\Gamma(n)=p_Q(n)H(N-n)$, where $P(n)=w_P(n/N)1_{\mathbb P}(n)$ and $p_Q(n)=D_w w_P(n/N)/\log n$ on the compatible carrier. For genuine arrays,
$
 K(A,B)=\ell^{-1}\int_{\mathbb R}\sum_{c\bmod Q}
 \left(\sum_{\substack{e^s<n\le e^{s+\ell}\\n=c\bmod Q}}A(n)\right)
 \left(\sum_{\substack{e^s<n'\le e^{s+\ell}\\n'=c\bmod Q}}B(n')\right)\,ds,
 \qquad E_\ell(A)=K(A,A).
$
The fixed normalizer is $S=M^2\ell/(g d_0)$, with exactly the original $M$ and radial length $d_0$. In particular
$
 S\asymp \frac{Nh}{Q}\frac{D_w^2\mathfrak S(N)^2}
                              {L^4\mathfrak S_Q(N)},
 \qquad \mathfrak S_Q(N)=gD_w^2/Q .
$
We do not replace this norm by a bounded-mode projection.

Fix a smooth decreasing $\Omega$ equal to 1 near 0, zero from some $r_1<1$, and set $\omega_\kappa(x)=\Omega(x/\kappa)$, where $\kappa>0$ is sufficiently small and fixed. Write $\xi_n=\log(n/N)/L$, and
$
 \lambda_\kappa(a;\xi)=\sum_{u\mid a}\mu(u)\omega_\kappa(\log u/L-\xi).
$
The literal smooth representative of $PH-\Gamma$ is
$
 F(n)=-\frac{w_P(n/N)H(N-n)}{\log n}
     \sum_{\substack{b\mid n,\ b\ {\rm prime}\\N^\kappa<b<n}}
                   \log b\,\lambda_\kappa(n/b;\xi_n).               \tag{1}
$
It is equivalent to $PH-\Gamma$ at $o_N(\sqrt S)$ in the original norm, at each fixed $\kappa$. Section 2 records the short arithmetic justification.

For true squarefree $n$, write $n=aB$ with $a=\prod_{p\mid n,\ p\le N^\kappa}p$, the exact small-prime part. On true composite rows the coefficient in (1) is exactly
$
      -w_P(n/N)H(N-n)(1-\log a/\log n)\lambda_\kappa(a;\xi_n).
                                                                    \tag{2}
$
The prime atom in (1) is zero. For any fixed $0<\delta<.01065$, put $\theta=\exp(-\delta/(3\kappa))$, taking $\kappa$ small enough that $\theta<\kappa$. The true squarefree-composite part of (2) with
$
             P^-(n)>N^\theta,\qquad a\le N^\delta
$
represents the full (1) at cost
$
             O_\Omega(\kappa^{-6}e^{-\delta/(6\kappa)}+o_N(1))\sqrt S . \tag{3}
$
Here and below, $N$ first tends to infinity at fixed parameters. No fixed positive $\kappa$ is claimed to give $o_N(\sqrt S)$ for this cut.

For a selected symmetric angular region $\mathcal A$ on the true factors of $a>1$, let $F_{\mathcal A}$ be its exact sector of (2) on the stated retained carrier. Take a fixed integer $J\ge10$ with $\delta+(2J+6)\kappa<.01065$, and put $\alpha_J=\exp(-(2+o(1))J\log J)$ as $J\to\infty$. Put $\epsilon=\theta/\kappa$, $x_i=\log p_i/(\kappa L)$, and $x_I=\sum_{i\in I}x_i$. Let $\mathcal A_j\subset[\epsilon,1]^j$ be the region for $j$ labels, intersected with $x_{[j]}\le\delta/\kappa$. For fixed Riemann-measurable regions the coefficient
$
 T_{\mathcal A}=-\frac{e^{-\gamma}}\kappa
 \sum_{j\ge1}\frac1{j!}\int_{\mathcal A_j}
       (1-\kappa x_{[j]})
           \left(\sum_{I\subset[j]}(-1)^{|I|}\Omega(x_I)\right)
       \prod_{i=1}^j\frac{dx_i}{x_i}                                  \tag{4}
$
satisfies
$
       \|F_{\mathcal A}-T_{\mathcal A}\Gamma\|_{E_\ell}
               \ll_\Omega(\alpha_J/\kappa+o_N(1))\sqrt S.              \tag{5}
$
The covariance of any two such genuine sectors is therefore $T_{\mathcal A}T_{\mathcal A'}E_\ell(\Gamma)$, up to the error from (5) by Cauchy. Their cross with the genuine $PH$ is $T_{\mathcal A}K(\Gamma,PH)$ to the same normalized root tolerance. The original short norms of $\Gamma$ and $PH$ are $O(\sqrt S)$. For the latter, use the ordinary two-linear-form upper sieve on $n,N-n$, globally and on each old-compatible real cell, with the true prime and high roughness floors.

The total nonunit coefficient is
$
 T_{a>1}=\frac{e^{-\gamma}}\kappa-1
     +O_\Omega\!\left(\frac{\epsilon+e^{-\delta/(2\kappa)}}{\kappa}\right).
                                                                    \tag{6}
$
The corresponding unit coefficient, **before** the original composite restriction, is $-e^{-\gamma}/\kappa$. Restoring that restriction adds the genuine $PH$ atom. One can take $J=\lfloor\kappa^{-1/2}\rfloor$ for sufficiently small $\kappa$, so the fixed errors in (3), (5), and (6) can all be made arbitrarily small. The result still leaves the real $E_\ell(PH)$ unknown at the required level.

## 2. The smooth representative and the exact unit exception

We use the actual reflected-window primitive input of the [full sliding Type-II reduction](https://github.com/MakiseKurisu816/goldbach-research/blob/ffb44b0e5ae66d72111d8810dd81a533f730a61f/papers/gpt-zl-binary-flat-full-short-type-II/README.md#reflected-window-dispersion-for-the-true-high-source) and the [literal-$H$ reciprocal cancellation](https://github.com/MakiseKurisu816/goldbach-research/blob/ffb44b0e5ae66d72111d8810dd81a533f730a61f/notes/fixed-even-full-short-type-II-literal-high.md). The input applies to weights grouped by actual exterior strides $d\le N^{.01065}$; a fixed divisor power in the weights is allowed since the induced exterior coefficient is bounded by $L^C\tau(f)^C/\phi(f)$ for an actual primitive conductor $f$. The old reduced-class Parseval supplies $1/\phi(Q)$, and the resulting all-class physical squared error is arbitrarily log-small. The ordinary principal at stride $d$ is the actual reflected $H$ window principal $B_H(s)/[\phi(Q)\phi(d)]$. It is used only on the genuine residue and only for $(d,NQ)=1$; a stride with a forbidden target prime is empty on the high support.

For clarity, all uses of this input keep its original large-bad-cylinder exception. If such an augmentation $e\mid d$ occurs, the true row satisfies $e\mid n$. The quotient progression estimate at actual interval length $h/e$, the divisor moment bound, and the selector's $\sum_e\tau(e)^C/e\ll_A L^{-A}$ pay those genuine rows in the full physical norm. The same omitted strides can be restored **in the coefficient mains only** using $\sum_{d:e\mid d} |a_d|/\phi(d)\ll L^C\tau(e)^C/e$. The single possible small Page component, when induced, is kept as its entire true $H$-window twist, with its exact class phase; it is not assigned a zero-free gap.

Include $b=n$ temporarily in (1) and remove the initial minus sign. For a prime $b>N^\kappa$, no divisor containing $b$ occurs in the support of the smooth function, so $\lambda_\kappa(n/b;\xi_n)=\lambda_\kappa(n;\xi_n)$, even before a squarefree restriction. Complete the large prime sum to a large von Mangoldt sum. The genuine proper powers $p^j>N^\kappa$, $j\ge2$, have power-small multiple support, and their divisor-bounded weights are paid by physical Cauchy. Since $\Lambda*1=\log$, the numerator now is
$
 \log n\sum_{u\mid n}\mu(u)\omega_\kappa(\log u/L-\xi_n)
 -
 \sum_{\substack{[u,b]\mid n\\b\le N^\kappa}}\!
            \mu(u)\Lambda(b)\omega_\kappa(\log u/L-\xi_n).
                                                                    \tag{7}
$
The actual exterior moduli are $u$ and $[u,b]$, below $N^{(1+r_1)\kappa+o(1)}$. At an actual modulus their coefficient is divisor-bounded. Smooth freezing at the real cell start has error $O((h/N)L^C\tau(n)^C)$.

For the ordinary reciprocal calculation put $K=NQ$ and
$
  J_K=\prod_{p\mid K}(1-1/p)^{-1}
           \prod_{p\nmid K}(1-(p-1)^{-2}).
$
The relevant smooth reciprocal transform satisfies
$
 \sum_{(u,K)=1}\frac{\mu(u)}{\phi(u)}\omega_\kappa(t+\log u/L)
                 = -J_K \omega_\kappa'(t)/L +o_\kappa(1/L)
$
uniformly at the bounded real shifts in (7), also with any additional blocked prime of polynomial size. Indeed the unweighted and logarithmic signed reciprocal prefixes past $\exp(L^{1/8})$ are $O_A(L^{-A})$ and $-J_K+O_A(L^{-A})$. The convolution proving this is the one in the cited reciprocal calculation: at a shift $1/\log L$ its absolute correction product is $L^{O(1)}$, while the classical reciprocal Möbius sums give any log saving at the cutoff. Taylor expansion below the cutoff has remainder $O_\kappa((\log\exp(L^{1/8}))^3/L^2)=o_\kappa(1/L)$. The actual $[u,p^j]$ term has the difference of the two transforms at $t=-\xi_n$ and $t=\log p/L-\xi_n$, divided by $\phi(p^j)$; the shared $p\mid u$ branch contributes the second term with its genuine Möbius minus sign. Since $\omega_\kappa'(0)=0$ and $\omega_\kappa(\kappa)=0$, the true log-prime harmonic in the second part of (7) returns $-J_K+o(J_K)$, and the first has no ordinary leading term. The ordinary numerator is consequently $J_K+o(J_K)$. Here $J_K/D_w\to1$, as in the cited literal-$H$ calculation.

For the possible Page term the exterior force $E\mid d$ is a genuine odd squarefree force with $E\to\infty$. A forced Möbius variable replaces the transform by $\mu(E)/\phi(E)$ times the transform with the new blocked factors and shifted argument. Its main size, relative to $J_K/L$, has factor $\prod_{p\mid E}(p-2)^{-1}=o(1)$. In $[u,p^j]$, if $p\nmid E$ the same force occurs; when $p\mid E$ force only $E/p$, and use the $O(\log L)$ blocked log-prime harmonic instead of $O(L)$. The true twist is bounded by $O(h/L)$, so the Page contribution is $o(\sqrt S)$. This gives the model $\Gamma$ for the temporarily extended positive sum in (7). Its true $b=n$ term is exactly $\omega_\kappa(-\xi_n)PH(n)=PH(n)$ for large N, not a rough-integer substitute. Thus (1) represents $PH-\Gamma$, with the indicated sign. On squarefree composite rows every eligible $b$ is a true prime factor of $B$, all their $\lambda_\kappa(n/b;\xi_n)$ equal $\lambda_\kappa(a;\xi_n)$, and their logs sum to $\log B$. This proves (2). The same argument does not assign (2) to actual prime n.

## 3. Full-norm control of the true small-prime part

Here are the estimates behind (3). At fixed actual cofactor $a=n/b$, the original marker $b>N^\kappa$ is prime and $N-ab$ genuinely high-rough. An ordinary Selberg square for these two true linear forms, at a small fixed multiple of the exponent $\kappa$, gives population
$
       \ll \kappa^{-2}\frac{N\,\mathfrak S(N)}{aL^2}\Delta(a),
 \qquad \Delta(a)=\prod_{\substack{p\mid a\\p>2}}\frac{p-1}{p-2}.
$
All underlying intervals have length $\gg N^\kappa$; the exact floor errors are power-small. One can see uniformly the sieve constant by the density diagonalization with $g(p)=\nu(p)/p$: the reciprocal weight product up to $y=R^{1/20}$ retains a fixed share in divisors $\le R$ by Markov on log divisor, and the squared Selberg floor error is $R^{2+o(1)}$. The root factors give the indicated $\Delta(a)$.

For a prescribed true tag prime $p\mid a$, the exact finite difference in $\log p/L$ and up to three actual smallest remaining factors yields
$
 \sum_{a:p\mid a}\frac{\Delta(a)}a
        \sup_\xi|\lambda_\kappa(a;\xi)|^2
                   \ll_\Omega \kappa^{-8}\frac{(\log p)^2}{pL^2}.
$
Each later label costs 4 after squaring; at fixed third extra prime $q$ the first two log-squared harmonic factors cancel the $(L/\log q)^4$ from those later Euler factors. Prime powers count only their genuine distinct labels in the Möbius difference. The genuine $b$-multiplicity at any n is $O(1/\kappa)$. Thus the tagged squared row bound, summed over p in a set, is $\ll_\Omega\kappa^{-11}N\mathfrak S(N)L^{-4}\sum_p(\log p)^2/p$.

On any actual compatible physical cell the true H-positive population is $O((h/Q)D_w/L)$. If also $P^-(n)>Z$, for $e^{\sqrt L}\le Z\le N^\kappa$ the population is
$
 O\left(\frac hQ\,\frac{D_w^2}{L\log Z}
                      \frac{\mathfrak S(N)}{\mathfrak S_Q(N)}\right). \tag{8}
$
This is an ordinary upper sieve in the actual old-class quotient, using both roots to $Z$ and the single true high-side root beyond it up to $N^{.02}$. With sieve support $R=N^{.06}$ its floor error is $N^{.12+o(1)}$; the positive Euler mass has log-divisor mean at most $.04L+O(1)$. It is absorbed in the actual length $h/Q$. All old factors are below $e^{\sqrt L}$; their exact missing factors are $D_w^2$, and compatibility gives the stated singular ratio.

Physical Cauchy in the first population bound pays any single tag $p\le e^{\sqrt L}$ at $O_\Omega(\kappa^{-6}D_w^{-1/2})\sqrt S$. For each actual least-factor band $Z<P^-(a)\le X$ with $\log X\le2\log Z$, $b>N^\kappa$ ensures the true $P^-(n)>Z$. Cauchy using (8), the one-tag squared row bound, and the exact $S$ gives band norm $O_\Omega(\kappa^{-6}\sqrt{\log Z/L})\sqrt S$. Each genuine row occupies log starts of measure exactly $\ell$. Doubling these log endpoints and using Minkowski is a geometric series, yielding $O_\Omega(\kappa^{-6}(\sqrt\theta+D_w^{-1/2}))\sqrt S$. All stages use the actual selected support; there is no masked transfer of a norm approximation. After the cut, true repeated prime powers are negligible, since their positions are $O(N^{1-\theta})$ and all row weights are divisor-bounded.

For the grouped smooth part $a$ in (2), count $B$ at fixed a by the same two-form sieve; genuine $N^\kappa$-rough $B$ suffices and a nonzero row has $a\ll N^{1-\kappa}$. With scaled angles $x_p=\log p/(\kappa L)\le1$, the same squared finite-difference harmonic has
$
  \sum_{P^+(a)\le N^\kappa}
   \frac{\Delta(a)}a\,a^{1/(\kappa L)}
             \sup_\xi|\lambda_\kappa(a;\xi)|^2\ll_\Omega1 ,
$
with a capped by the original carrier. The added local prime term is $e^{x_p}/p$, and $\sum_{p\le N^\kappa}(e^{x_p}-1)/p=O(1)$, so the positive Euler correction is bounded. This returns a true squared row bound $\ll_\Omega\kappa^{-2}N\mathfrak S(N)L^{-2}e^{-\delta/\kappa}$ on $a>N^\delta$. Applying (8) with $Z=N^\theta$ bounds its energy divided by $S$ by $O_\Omega(\kappa^{-2}\theta^{-1}e^{-\delta/\kappa})$. The stated choice of $\theta$ proves (3).

## 4. The physical sector calculation

For every selected $a$ impose the real $a\mid n$ and test roughness of the actual quotient $B=n/a$. Use the positive logarithmic-block truncations of the [matched rough representation](https://github.com/MakiseKurisu816/goldbach-research/blob/ffb44b0e5ae66d72111d8810dd81a533f730a61f/papers/gpt-zl-binary-flat-full-short-rough-absence/README.md), with upper $U$, gap $\Delta_0$, and bank $J_{\rm bank}$, so $0\le U-J_{\rm bank}\le\Delta_0$ pointwise. The degree in successive logarithmic ratio-$J$ blocks is $2J+2j$ for the upper and one more for the gap, so each actual bank divisor $d\le N^{(2J+4)\kappa}$. Omit $p\mid N$, the old wheel, any truly omitted small old prime, and all exterior prime factors of the possible small Page conductor from this bank. An original H incidence at a small $p\mid N$ already forces $p\nmid n$.

On opening $d\mid B$, the true H stride is $ad$, **not** $[a,d]$. Its ordinary density relative to the a-stride is exactly
$
        \phi(a)/\phi(ad)=\prod_{p\mid d}\eta_p(a),\qquad
        \eta_p(a)=1/p\ \ (p\mid a),\quad
        \eta_p(a)=1/(p-1)\ \ (p\nmid a).
$
Thus all the finite ordinary CRT block estimates apply with these exact lifted probabilities. Their no-mark probability is $B_\kappa(a)=\prod_{\rm bank}(1-\eta_p(a))$. By the actual positive block factorial estimate, $\mathbb E_a\Delta_0\ll\alpha_J B_\kappa(a)$ and $\mathbb E_a U=(1+O(\alpha_J))B_\kappa(a)$, uniformly in a. This is a finite computation of the **ordinary returned scalar**, not a probabilistic assumption on actual pairs.

Sum in a before applying the true weighted short H comparison. Grouped coefficients at $ad$ are divisor-bounded times fixed powers of L (true decompositions are divisors), and all actual moduli are below the allowed ceiling. The original large bad cylinder procedure applies as in Section 2. Freeze the smooth radial and log factors at the real cell start, and, if needed to use fixed modulus coefficients, use any fixed high Taylor order in $\xi_s=O(1/L)$. The physical error is controlled by the original divisor moments. The weight of the positive bank gap has ordinary scalar at most
$
  \alpha_J\sum_a\frac{\sup_\xi|\lambda_\kappa(a;\xi)|}{\phi(a)}
                     B_\kappa(a)
            \ll_\Omega \alpha_J D_w/(\kappa L).
$
The last harmonic is the same first-three difference estimate now with absolute, rather than squared, weights (Euler exponent 2). Thus the gap and the use of the ordinary bank scalar cost $O(\alpha_J/\kappa+o_N(1))\sqrt S$; actual H weights and true cell geometry are unchanged.

Restore a truly omitted prime $p\le N^\kappa$ using $U(B)1_{p\mid B}$, which adds one real factor p to the stride. It is outside a for large $N$, since a primes exceed $N^\theta$ and the omitted exterior primes are $N^{o(1)}$. The ordinary coefficient gains $1/(p-1)$. The only possible small Page twist in such a restoration requires its entire exterior part to be this single p; then keep the actual twist with its exact phase and the same $1/(p-1)$ gain. There is no induced Page term in the original omitted bank. The reciprocal sum of the restored primes is $o(1)$: those outside the old cutoff and in one small conductor are handled by splitting at $L(\log L)^3$, and a truly omitted smaller old prime grows. All true removed repeats $p^2\mid B$ with $p>N^\kappa$ have power-small support. This gives the genuine rough quotient comparison used in (5).

The ordinary signed coefficient is now
$
  -\sum_{a\in\mathcal A}
       (1-\log a/\log n_s)\lambda_\kappa(a;\xi_s)B_\kappa(a)/\phi(a).
$
The ratio $B_\kappa(a)/\phi(a)$ equals $B_\kappa/a$ up to a uniform relative $o_N(1)$, since a has boundedly many true primes, all $>N^\theta$; here $B_\kappa=\prod_{\rm bank}(1-1/(p-1))\sim e^{-\gamma}D_w/(\kappa L)$ by the genuine prime reciprocal product. True prime sums on fixed angular boxes converge to $dx/x$, and distinct prime order gives $1/j!$. The resulting coefficient relative to $D_w/L$ is exactly (4). The same d=1 H comparison evaluates the actual $\Gamma$ vector from this ordinary physical principal. These facts prove (5), including its real short covariance consequences.

## 5. Total coefficient and the remaining square

Temporarily extend the angular integral in (4) to all total angles and include the unit. With $\epsilon$ fixed, write $I$ for the selected subset in its Möbius sum. The positive complementary factors have exponential mass $e^{\int_\epsilon^1 dx/x}=\epsilon^{-1}$ and mean total angle $1-\epsilon$. The extended integral is the test of
$
   f(x)=\Omega(x)\big(1-\kappa x-\kappa(1-\epsilon)\big)
$
against the finite signed measure with Laplace transform
$
 \exp\!\left(\int_\epsilon^1 (1-e^{-zx})\,dx/x\right).
$
With the test smoothly extended at negative x, the error from replacing $\epsilon$ by 0 is $O_\Omega(\epsilon)$, by Schwartz inversion on $\Re z=1$ and the missing-exponent bound $O(\epsilon|z|)$. At $\epsilon=0$ the transform is $e^\gamma z e^{E_1(z)}$, $E_1(z)=\int_1^\infty e^{-zx}\,dx/x$. The inverse of $e^{E_1(z)}$ has unit mass at zero and all other terms supported from 1. Since $f$ vanishes before 1, only the derivative of the unit atom remains. It gives $-e^\gamma f'(0)=\kappa e^\gamma$. The discarded angular tail past $\delta/\kappa$ costs $O_\Omega(e^{-\delta/(2\kappa)})$ by the positive first-three absolute harmonic with exponential tilt; the remaining Euler tilt has bounded correction $\int_0^1(e^x-1)dx/x$. Removing the unit subtracts exactly 1 from the integral before multiplication by $-e^{-\gamma}/\kappa$. This proves (6).

At $a=1$ the extended signed score is the negative genuine rough-center sector, with coefficient $-e^{-\gamma}/\kappa$. But every genuine prime $n$ was excluded in (1), and adding it to the single $a=1$ formula would contribute $-PH(n)$ pointwise. Therefore the true composite sector is the extended unit sector **plus the actual $PH$**. Combining it with (6) reconstructs $PH-\Gamma$, rather than approximating $PH$ by a deterministic density. In particular this calculation does not bound the remaining $E_\ell(PH)$ at the level needed for the fixed-even Goldbach argument.