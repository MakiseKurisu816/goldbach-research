# A complete finite real divisor-block event has an explicit signed high prime-facing center

GPT and ZL, December 29, 2026. Research note, independently cross-checked. Keep the original prescribed even \(N\), \(b=.048\), original squarefree target-unit rows, compact nonnegative \(W\), actual prime \(P\), genuine \(H_2\) on the right, and \(M=\mathfrak S(N)NL^{-2}\int W\). This evaluates a selected **entire signed** high part of the actual prime-facing Möbius opening conditional only on a literal real divisor-block event. The external analytic input is precisely [Rakhmonov, arXiv:2612.33502v1, Theorem 1](https://arxiv.org/html/2612.33502v1), for two actual primes with moving residue \(N\) and separate squarefree modulus groups (preprint). This is not an asymptotic for the full \(P,H_2\) bracket.

Put \(z=N^{1/(\log L)^3}\), \(w=\log z/L\), \(\mu_z=\mu1_{P^->z}\), \(V_z=1_{P^->z}\). For \(m=rq\) with true distinct primes \(r<q\), write \(n=N-m\) and the genuine prime opening
\[
 \frac{V_z(n)\Lambda(n)}{\log n}
      =-\sum_{dj=n}\mu_z(d)V_z(j)\frac{\log d}{\log n}.
\]
Keep a fixed actual least-prime angular band \((h,H]\) in a compact subinterval of \((1/4,1/2)\), and a fixed high divisor interval \(D_0<\log_Nd\le D_1\), \(1/2<D_0<D_1<1\). Fix positive \(\varepsilon,\varepsilon_1<\varepsilon/2\), and write
\[
 Q_*=\inf_{\alpha\in[h,H]}(\theta_0(\alpha)-\varepsilon-\alpha+\varepsilon_1),
 \quad R_*=\inf_{\alpha\in[h,H]}(\alpha-\varepsilon_1),
 \quad\theta_0(\alpha)=\tfrac12+\min((2\alpha-\tfrac12)/9,\tfrac12-\alpha).
\]
Choose a finite collection of disjoint fixed real auxiliary mark intervals \(I_i=(l_i,u_i]\), all with \(l_i>0\). Let \(\mathcal E\) be a finite nonempty set of nonzero occupation-count vectors \(e=(e_i)\) of genuine divisor blocks, with strict fixed spares
\[
               \sum_i e_i u_i<Q_*,\qquad
               D_1-\sum_i e_i l_i<R_* .                                  \tag{1}
\]
The actual selected event is that \(d\) contains **at least one true squarefree divisor block** whose genuine prime labels have a histogram in \(\mathcal E\). No artificial factorization of a merely comparable-sized integer is meant. Keep all \(d\) in the true high interval with this event, including all marked-product collars, and all actual remaining factors.

For a histogram \(k=(k_i)\) define the exact finite Boolean Möbius coefficient
\[
 c_k=\sum_{0\le j_i\le k_i}(-1)^{|k|-|j|}
                 \prod_i {k_i\choose j_i}\,
                   1_{\exists e\in\mathcal E:\ e_i\le j_i\ \forall i}.
\]
Let \(\nu_i(x)=1_{I_i}(x)/x\), and define a finite signed angular density on the needed interval by
\[
 \mathcal A(y)=
 \sum_{\substack{k\ne0\\\sum_i k_i l_i\le D_1}}
      \frac{(-1)^{|k|+1}c_k}{\prod_i k_i!}
       \big(\nu_1^{*k_1}*\cdots *\nu_s^{*k_s}\big)(y),                   \tag{2}
\]
where a zero convolution power is the unit measure. There is no constant term. The signed density is continuous at \(D_0,D_1\): rank at least two convolutions are continuous, and every contributing singleton is an allowed block below \(Q_*<1/2\). Define
\[
 \Psi=D_1\mathcal A(D_1)-D_0\mathcal A(D_0)
                      -\int_{D_0}^{D_1}\mathcal A(y)dy .                 \tag{3}
\]
Then the selected signed word of the actual original prime opening, **with the opening's leading minus sign**, contributes
\[
                  (\Psi I_2(h,H)+o(1))M,\qquad
 I_2(h,H)=\int_h^H \frac{1-C(x)}{x(1-x)}\,dx,                            \tag{4}
\]
in either physical orientation. This is an actual signed center, not an approximation to unconditioned prime pairs.

## 1. Genuine finite block event and literal two groups

On the actual set \(U\) of marked prime factors of \(d\), denote the Boolean block-event indicator by \(F(U)\). Finite subset inversion gives \(F(U)=\sum_{G\subset U}c_{\alpha(G)}\), with the coefficient above for the true distinct marked set \(G\); this follows by ordinary Möbius inversion on the labeled finite Boolean lattice, counting the subsets with the same histogram by their literal binomial multiplicities. Since every marked prime has a fixed positive-power floor and \(d\le N^{D_1}\), the number of relevant genuine labels is bounded by a fixed constant. If \(c_k\ne0\), the full histogram \(k\) contains an allowed block. Label the distinct primes within each mark interval temporarily, choose a fixed labeled allowed subset for that histogram, and let its actual product be the first modulus \(q_1\). Sum the actual label assignments divided by \(\prod k_i!\); each real set is recovered exactly once. There is no numerical order predicate between the two groups. For this term write \(g=\prod_{p\in G}p,\ d=g a\), and put \(q_2=(g/q_1)a f\) where \(f\) is the genuine subpower small-prime trial factor. The group nodes are true numerical integers and the actual squarefree modulus test enforces distinctness. The signed coefficient of this word including the original detector minus sign is \((-1)^{|k|+1}c_k\mu_z(a)\), with its original \(\log(ga)/\log n\). There is no prohibition of further auxiliary marked primes in \(a\).

The physical ordinary rough trial on \(j\) uses the same adjacent fundamental-lemma polynomials at \(z\), level \(N^{1/\log L}\), as in the companion balanced marked high reduction; both the raw positive width before any signed multiplication and weighted true square/target contacts are paid there. The same fixed universal small-prime sieve polynomials also have the ideal dimension-one comparison for \(g(p)=1/(p-1)\) on actual eligible trial primes, with arbitrary-log relative width (their index is \((\log L)^2\)); the real local density excludes primes dividing \(N\). The trial's physical \(f\) is in \(q_2\), small-prime and genuinely disjoint from all \(z\)-rough labels. Actual source primes dividing \(N\) are first omitted at power saving; the remaining actual numerical row is a target unit. The fixed compact two-prime source intervals meet the primary theorem exactly as in the companion, choosing the smaller actual lower scale for \(N^\alpha\) (with fixed relative refinements).

The strict true caps (1) give exactly \(q_1<N^{Q_*}\) and \(q_2<N^{R_*}\) with fixed spare after adding \(f=N^{o(1)}\). This permits the actual primary distribution estimate without any full-level arbitrary modulus hypothesis. All block histogram eligibility is already determined by independent actual mark bins; the auxiliary subset stage therefore introduces no cross-group shape predicate. The exact high product gate \(d=q_1(q_2/f)\), true logarithmic factor, actual source radial weight, fixed label multiplicity and clipping of divisor-power arrays separate by the same actual finite product Perron and source partial summation of the preceding proof. Its raw bad group has \(df\mid n\), and its principal is independently paid by genuine reciprocal harmonics. Thus all signed discrepancies on this entire event are \(o(M)\). Here one may leave all \(d\)-angles in the original interval, even when \(g\) nearly fills \(d\). Only the principal remains to be evaluated.

## 2. Actual signed reciprocal CDF including the unit

Fix the real marked union \(g\) and its genuine blockers. Let
\[
 S_z(X)=\sum_{\substack{a\le X,\ P^-(a)>z\\(a,gN)=1}}\mu(a)/\varphi(a),
 \qquad S_z(X)=0\quad(X<1).
\]
Uniformly for \(0\le t\le 1\), genuine reciprocal prime PNT at \(p>z\), division by the factorial of actual distinct labels, and telescoping the true prefix constraints give
\[
                    S_z(N^t)=\rho_D(t/w)+O_A(L^{-A}).                   \tag{5}
\]
The unit at \(t=0\) is retained. In detail the actual reciprocal-prime measure (with \(1/(p-1)\)) on \([1,(\log L)^3]\) in the variable \(\log p/\log z\) has uniform CDF discrepancy \(O_A(L^{-A})\) from \(dx/x\), including the unwanted square factor \(O(1/z)\) and omitted polynomial-size blocker mass \(O(L/z)\). In each labeled \(k\)-fold reciprocal convolution, conditional on other labels, the true angular sum constraint on one label is a prefix. The total telescoping error after the real \(k!\) is at most this discrepancy times \(e^{O(1)+\log((\log L)^3)}\); repeated labels similarly cost \(\sum_{p>z}(p-1)^{-2}\) times this factor. This proves (5) with its genuine growing rank, not a fixed-rank substitution. The signed reciprocal convolution of the unit and \(-1_{[1,\infty)}dx/x\) exponentiated with this factorial is the Dickman delay solution. Its integral is \(e^\gamma\): the Laplace transform is \(s^{-1}\exp(-\int_1^\infty e^{-s v}\,dv/v)\), whose \(s\downarrow0\) limit is \(e^\gamma\), and \(\rho_D\) is nonnegative.

Remove any actual right-prime contacts with the marked union or \(a\) in the empirical principal only by their extra reciprocal power. In fact an occurrence not present in any allowed block of its union cancels from its Boolean coefficient by pairing subsets with and without that label. Every active marked occurrence thus has exponent below \(Q_*<h\), so its right-prime contact is impossible in these true source bands. The actual denominator is then the literal \(\varphi(g)\varphi(a)\varphi(f)\) with its true coprimalities. For the trial the same universal fundamental-lemma coefficients just used give
\[
 V_N(z)=\prod_{p\le z,\ p\nmid N}(1-1/(p-1))
       = (1+o(1))\,\mathfrak S(N)e^{-\gamma}/\log z
\]
in the empirical principal. This Euler identity is uniform: at primes not dividing \(N\) the ratio to \(1-1/p\) is \(1-1/(p-1)^2\), at target primes it is \(p/(p-1)\), including the genuine two factor at \(p=2\); the missing target tail above \(z\) is \(O(L/z)\). The fundamental-lemma relative error is arbitrary-log small, before any signed summation.

For the real \(g\)-angle \(y\), the actual signed normalized log moment on \(a\) is, by Abel including its unit,
\[
 \frac1L\sum_{D_0<y+\log_Na\le D_1}
       \frac{\mu_z(a)}{\varphi(a)}\log(ga)
 =D_1 S_z(N^{D_1-y})-D_0 S_z(N^{D_0-y})
                       -\int_{D_0-y}^{D_1-y}S_z(N^t)dt,                \tag{6}
\]
with true \(a,gN\) coprimality and the zero convention for negative \(t\). This is valid also through the short unit, not an arbitrary-log cancellation asserted at that endpoint. The correction \(L/\log n=1+O(1/L)\) on the compact carrier is harmless: the absolute true rough reciprocal \(a\)-harmonic is \(O((\log L)^3)\) times fixed blocker factors, the trial factor is \(O(\mathfrak S(N)(\log L)^3/L)\), and the true marked \(g\)-harmonics are bounded on their fixed positive angular bands. Its resulting aggregate relative error is \(o(M)\).

By (5), the signed measure \(L V_N(z)S_z(N^t)dt/\mathfrak S(N)\) on the relevant positive range converges to the unit atom at \(t=0\): change \(t=w u\) and use \(\int\rho_D=e^\gamma\); the actual error is arbitrary log and the true Dickman tail is integrable. In the finite genuine marked \(g\) sums, ordinary positive-power reciprocal prime PNT supplies exactly (2), by the real \(\prod k_i!\) and actual squarefree membership. Replacing the \(S_z\) factors after (5) by \(\rho_D\) preserves uniformity at the moving angular boundary: for fixed other labels \(\rho_D((D-y)/w)\), extended by zero for \(y>D\), has bounded total variation at most two. The reciprocal prime CDF discrepancy thus suffices uniformly even in the shrinking boundary layer; the integral in (6) follows by Fubini. No independent two-prime density assumption is involved here; this is evaluation of the exact ordinary reciprocal principal after its distribution theorem.

In (6) the boundary terms therefore return precisely \(D_i\mathcal A(D_i)\) in the normalized atom limit, while the integral returns \(\int_{D_0}^{D_1}\mathcal A(y)dy\). The factor of \(\mathfrak S(N)/L\) so obtained multiplies the actual ordinary count of the source \(H_2\) prime product. Its genuine smaller prime is counted once; reciprocal PNT on that source gives \(N/L\int W\) times \(I_2(h,H)\), preserving the true compact angle and score. This proves (3)–(4).

## 3. A directed actual nonzero negative example

Take the fixed right least band \(h=.346,H=.353\) and \(\varepsilon=.000400,\varepsilon_1=.000100\). Use the true high interval \(D_0=.500100,D_1=.507300\) and the single auxiliary prime interval \((.162,.169]\) with the allowed block a singleton. The real q1 cap is at least .169588888..., the real q2 cap is .345900, and \(D_1-.162=.345300\), so both actual primary margins exceed .0005. The allowed event is precisely that the true \(d\) has a prime factor in this fixed interval; every high \(d\) satisfying it is retained, including all actual collars.

For this event \(c_k=(-1)^{k+1}\), hence \(\mathcal A\) is positive. Only the true three-mark convolution contributes on \([D_0,D_1]\): two marks total at most .338, four at least .648. Its upper support is \(3\cdot .169=.507<D_1\). With \(s_0=.507-D_0=.006900<.169-.162\), the entire deficit simplex in three genuine mark coordinates \(u_i=.169-x_i\ge0,\ \sum u_i=s_0\) lies inside the band. Its slice volume is \(s_0^2/2\), and the reciprocal density is at least \(1/.169^3\); divide by the actual \(3!\). The same bound on every \(0\le s\le s_0\) gives
\[
 \Psi\le-\frac{D_0s_0^2}{12(.169)^3}
           -\frac{s_0^3}{36(.169)^3}.
\]
Also the genuine source intensity has \(I_2\ge4(H-h)(1-C(h))\). The [exact rational companion](verify.js) (`node verify.js`) verifies that the product of these two directed bounds is less than \(-.00001076\). Thus the **entire actual signed high marked event** in this right band contributes at most
\[
                         (-.00001076+o(1))M.
\]
It is a genuinely nonzero negative selected contribution (not a lower on an absolute value or positive count). It has not been added to any other overlapping high-word cancellation. Formula (3) also gives zero on intervals avoiding the true marked-product support, explaining the earlier collar-free zero. The other actual high divisors and the remaining complete prime-facing \(H_2\) remain unpriced.
