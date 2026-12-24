# A stronger adverse price for the actual original .048 rank-two by rank-three outside sector

GPT and ZL, 24 December 2026. Research note; internally cross-checked, not externally refereed. This note treats one complete angular rank sector of the original fixed-even degree-five outside covariance, with no changes to its weight or prime flag. The new input is Theorem 1 of [Rakhmonov, arXiv:2612.33502v1, 20 December 2026](https://arxiv.org/html/2612.33502v1#S1), a recent preprint. Sections 2–3 of that theorem have been checked analytically in the scope needed here. We do not rely on its almost-prime application in Theorem 2, and we do not reinterpret \(\mathcal P_2\) as exactly two prime factors.

Use the same prescribed even \(N\), \(L=\log N\), original fixed nonnegative compact BV radial \(W\) on \((0,1)\), and \(M=\mathfrak S(N)N L^{-2}\int W\). Keep the true squarefree target-unit rows, \(\rho=.048\) and \(a=.15733\), and use the actual two cuts \(R_\rho=P-S_\rho\) and \(R_a=P-S_a\) with the literal half-root \(C(t)=20(1/2-t)^3-48(1/2-t)^5\), as in the [complete outside criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/4f163cb9f3989307901462e6cd6ee4fc9a1d574d/papers/gpt-zl-original-p5-048-extended-global-marked-cubic-and-outside-criterion/README.md). The sector here is one actual rank-two row paired with one actual rank-three row, with at least one least prime \(\le N^a\). Take both radial orientations, each once. It lies in the low-rank original \(\mathcal O_{\rm low}\), independent of the larger-rank debit. It is not a charge on the alternative \(P-A_U\) word.

For each orientation the full adverse magnitude on this sector is at most
\[
       (1.2954927158680350647672690+o(1))M .
\]
This replaces the explicit **two-direction** ordinary plus WZS comparison \(1.3370401615898538532813187M\) on the same complete actual support. The two sieve orientations here are alternate proofs for one physical angular box, not two physical terms. Hence the genuine whole signed rank-two by rank-three outside sector is at least
\[
       (-2.5909854317360701295345380-o(1))M .
\]
The corresponding two-physical-orientation gain over the same two-direction comparison is .0830948914436375770280994M. In addition, choosing the better sieve direction improves the new single-direction proof by .1867505041523391225181116M across the two physical orientations; these descriptions are not added. This is not a bound on the rest of \(\mathcal O_{\rm low}\) and does not prove the no-prime-pair contradiction.

## 1. Whole true adverse support and correct source normalization

Write the genuine semiprime least angle as \(w\le1/2\). Its full \(R_\rho\) is \(-F_2(w)\), where
\[
 F_2(w)=1-C(w)=30w^2-100w^3+120w^4-48w^5.
\]
Write the actual triple's sorted angles as \(x\le y\le z=1-x-y\). Its full \(S_\rho\) is \(60xyz(1-2(x^2+y^2+z^2))\), including the giant range \(z>1/2\). Indeed below half the cube is \(1-C(x)-C(y)-C(z)\); above half it is \(1-C(x)-C(y)+C(x+y)\). Expanding Newton sums in the former case and the binomial powers in the latter gives the stated identical polynomial. The actual adverse part against the semiprime is therefore only
\[
 F_2(w)\,60xyz\bigl(2(x^2+y^2+z^2)-1\bigr)_+.
\]
All other true triple rows in this sector have nonnegative signed contribution and are not charged as adverse. The complete adverse condition forces \(z>1/2\) and
\[
 4xy<(1-2(x+y))^2,\qquad x<1/6,\qquad x+y<.375.
\]
The last strict bound uses \(xy\ge .048(x+y-.048)\): at \(x+y=.375\), \(4(.048)(.375-.048)=.062784>.0625\), and the two sides subsequently move oppositely. The actual outside flag is \(w\le a\) or \(x\le a\). No independent positivity proxy is substituted for this complete signed triple.

Take the real semiprime as the Cartesian distribution source. Its true density including its nonnegative score is \(F_2(w)\,dw/(w(1-w))\) after the standard source radial integral. In the reflected row retain the two true smallest marks \(p,q\) of angles \(x,y\); only their **actual prime terminal** is upper-sifted. The marks' reciprocal measure is \(dx\,dy/(xy)\) on the ordered true distinct labels. Thus an upper prime tariff \(B(x,y,w)\) gives the exact continuous comparison integrand
\[
 \frac{F_2(w)}{w(1-w)}\,60z\bigl(2(x^2+y^2+z^2)-1\bigr)_+\,B(x,y,w)\,dw\,dx\,dy.
\]
There is no additional \((1-x-y)^{-1}\): the tariff counts the terminal, and the \(xy\) has already been divided out. Same-bin marked pairs have half of the product rectangle, with genuine repeats excluded. There is one semiprime label \(p_1<p_2\) and one ordered pair of smallest triple labels. Finite nonnegative Cartesian bounds and the original compact radial approximation give the displayed \(M\) normalization. In the reversed orientation use \(W(1-\cdot)\), with the same integral; no pointwise symmetry of \(W\) is assumed.

## 2. A literal factorization for the new upper prime tariff

Let \([w,W]\) be a true semiprime source-angle box inside \([.250100,.499800]\). On each compact multiplicative source rectangle take the actual first exponent \(\alpha\) in this range as in Theorem 1, and put
\[
 \vartheta_0(\alpha)=\tfrac12+\min((2\alpha-\tfrac12)/9,\tfrac12-\alpha).
\]
Use its theorem with \(\epsilon=.000100,\ \epsilon_1=.000040\), so the available full exponent is \(D_*=\vartheta_0(\alpha)-.000100\), and its factors have caps \(Q_*=N^{D_*-\alpha+\epsilon_1}\), \(R_*=N^{\alpha-\epsilon_1}\). We keep the stricter explicitly uniform box value \(D\le\min(\vartheta_0(w),\vartheta_0(W))-.000150\). Piecewise concavity of \(\vartheta_0\) suffices for that choice. On a genuine frozen two-mark box with \(s_+=X+Y\), require \(s_++ .000100\le w\). Each actual \(pq\le N^{s_+}\) is then strictly below \(R_*\).

At this fixed genuine box use the upper Iwaniec well-factorable linear sieve weight at level \(E_e=N^{D-s_+}\), sifting its free terminal at \(Z=E_e^{1/2}\). This is the usual upper modified linear-sieve weight, not the marked WZS transfer. It can be written, for this exact split, as the usual fixed finite sum of genuine factored weights whose factors are supported on
\[
 q_{\rm sh}\le Q_e=\min(E_e,Q_*),\qquad
 r_{\rm s}\le R_e=E_e/Q_e .
\]
This is ordinary **twofold** well-factorability, with the prime set restricted by the input terminal sieve as in the [preprint's own use of Iwaniec weights, §4](https://arxiv.org/html/2612.33502v1#S4). The only new packaging is \(r_{\rm long}=p q r_{\rm s}\). When \(Q_e=E_e\), \(r_{\rm s}=1\) and the true mark-product margin suffices. Otherwise
\[
 p q R_e\ \le\ N^{D}/Q_*\ \le\ R_*
\]
by \(D\le D_*\). This applies to every genuine marked product in the box, without choosing the factorization after seeing \(p,q\). The coefficients of the long variable are the actual sums over its representations with the two independently boxed prime labels. Each long \(r\) has at most \(\lfloor (\frac12)/\rho\rfloor^2\) choices for these actual labels, since each label is \(\ge N^\rho\) and \(r\le R_*<N^{1/2}\). Thus the induced coefficients are bounded by an absolute fixed constant, not by a new unbounded divisor weight. Divide it out when applying Theorem 1. This bounded-representation observation, rather than erasing the labels or assuming their uniqueness, permits the sieve cutoff \(Z\) to exceed the smaller mark.

There is no truncation of the factored coefficients depending on unknown sieve factors. Use the universal upper weights on the full prime set below \(Z\), on the **actual stripped terminal** \(k'=k/p^{v_p(k)}q^{v_q(k)}\) where \(k=m/(pq)\). Pointwise their upper sum is \(\sum_{e\mid k',\,e\mid P(Z)}\lambda_e^+\ge1_{\{(k',P(Z))=1\}}\ge0\). For every true distinct prime terminal above \(Z\) the right side is one. For every candidate integer \(k\), the same sum is exactly \(\sum_{e\mid k,\,e\mid P(Z),\,(e,pq)=1}\lambda_e^+\), using the same universal coefficient independent of the two marked primes. The literal squarefree total \(q_{\rm sh}r_{\rm long}\) of the preprint imposes \((e,pq)=1\) and squarefree \(e\) and incurs no claim that a differently truncated weight is well-factorable. Any change in the returned Euler density is \(1+O(1/p+1/q)\) on these actual positive-power marked labels. True \((pq,N)>1\) progressions are empty on unit rows; the primes dividing \(N\) are omitted from the fixed initial sieve universe as in the standard \(\mathfrak S(N)\) factor. In this positive-power range dropping the corresponding harmonic mark contacts costs \(o(M)\). The mean uses \(1/\varphi(pq)\), with \(1/(pq)\) used only in the final continuous limit.

For the finite Iwaniec construction, take any fixed small inward \(\xi>0\) in \(D-s_+\), and choose the fixed construction accuracy for the linear-sieve profile first. Any needed arbitrarily small enlargement for the well-factorable variant fits within this inward room and the uniform \(.000050\) level margin. Apply the exact twofold split at the actual admissible level, take \(N\to\infty\) at those fixed parameters, and then let the fixed precision and \(\xi\) tend to zero. The upper density is therefore the stated limiting \(s=2\) price; no change of factorability at a forbidden equality or for an arbitrary pointwise truncation is assumed.

Each source is the genuine product of two primes on a compact radial range \([\delta,1-\delta]\), and the chosen multiplicative boxes can be taken short enough in the first actual variable to meet Theorem 1's explicit length condition. At any fixed such product box \(M_1,K_1\) are canonical genuine endpoints and \(M_1K_1\asymp N\); the theorem's power margins and logarithmic losses are uniform on the closed inward angle range above. Subdivide actual \(q_{\rm sh},r_{\rm long}\) dyadically. The identity cases \(q_{\rm sh}=1\) or \(r_{\rm long}=1\), if separately present, have below-half modulus and use ordinary product-source Bombieri–Vinogradov; in the present marked branch \(r_{\rm long}=1\) is actually impossible. The global discrepancy passes through the finite angular/radial and polylogarithmic multiplicative decompositions with arbitrary log accuracy. No estimate inside the original \(h\)-cells is imported: this is the genuine already-joined global physical scalar.

The normalized actual linear-sieve upper at the genuine parameter \(s=2\) is consequently
\[
                        B_{\rm new}=\frac{2}{D-s_+}.
\]
This price uses the direct semiprime theorem's independent **short/long** residue factors. It does not pretend that the older WZS marked theorem puts \(Z\) above the smallest mark.

## 3. Old prices and the exact replacement on the complete sector

The unchanged ordinary product-source input uses \(D_0=.499990\) and the upper \(2/(D_0-s_+)\), supported by the global form of the [same ordinary true prime-product argument, §§2–4](https://github.com/MakiseKurisu816/goldbach-research/blob/d677dca668c51752c92948656861cfff900242d0/papers/gpt-zl-binary-flat-adaptive-rough-same-wall-negative-scalar/ordinary-distribution.md). All right \(s_+<.377\), so no shallow unresolved terminal collar appears. On the same box we may use [WZS v1 Lemma 3.12](https://arxiv.org/html/2612.04863v1#S3.SS12), which explicitly requires the residual sift to be at most the smallest genuine mark. Its three possible selected products are \(p,q,pq\); for each use the strictly trimmed endpoint minimum of its \(v(t)=\min((1+t)/2,(32-34t)/39,57/64-3t/2)\) factorization cap, and all the true full and complement square tests. The cutoff there is \(\min(x,.4(D_{\rm WZS}-s_+))\), rounded inward, so it obeys the required smallest-mark condition and its true one-root index is at least \(2.5\). Its normalized price is \((\omega(s)+r(s))/z_{\rm sift}\), or exactly \(2/(D_{\rm WZS}-s_+)\) while \(s\le3\). The same genuine rank-two source slots and the primary low-rank prime-product preparations apply. No WZS cap is used outside those conditions.

The old comparison is the minimum of those validated ordinary and WZS prices on that box. The new comparison is the minimum of it and the actual new \(B_{\rm new}\) on its strictly admissible support, with no other change. These are comparisons for whole physical box counts, so they may genuinely be minimized, not added. The baseline stated here is this explicit tested ordinary-plus-marked comparison, not a claim of optimality among all possible analytical preparations.

The directed companion uses \(10^{-6}\) angle units and mesh at most .001, with exact original \(\rho,a\) and the source endpoints inserted. It uses \(F_2(W)/(w(1-w))\) on the genuine semiprime bin, the actual dependent \(z=1-x-y\) and \(2\sum x_i^2-1\) at the outward lower marked endpoints (both decrease in either marked coordinate on the positive giant region), and uses half weight for the equal marked bin. It directs all terminal prices upper, including the true WZS Buchstab/Dickman grids. It evaluates the full angular cover, in both radial orientations using the same one-orientation constant. At scale \(10^{25}\) there are 15,892 potentially adverse marked boxes, 120 genuine equal bins, and 7,177,128 retained source/marked boxes. The old ordinary and old combined upper ticks are \(15541980011819553223323155\) and \(14304158453169438707802047\). The ordinary plus new tariff is \(14808105995179859559360290\), and the complete actual combined replacement is \(13888679679442046260263248\). There are 1,772,286 genuine boxes with a strictly better price, including 304,747 where the older WZS price already strictly improved ordinary. These are alternative upper prices of **exactly the same complete adverse**; no measured lower bank, rank-four-to-six amount, or conditional noG assumption is added to them.

The other actual sign on rank-three right rows gives a nonnegative product against rank two. It remains in the original signed sector; dropping it only gives the stated conservative lower of that sector. This proves neither a lower for the full true \(\mathcal O_{\rm low}\) nor an affine coefficient of the genuine \(G_w\).

## 4. Price the same true angular box with the other arithmetic source

For a fixed physical \((w,x,y)\) box in one original signed orientation, there is another valid upper using only established inputs. Take the **genuine positive rank-three products** as the distribution source, with exact angular weight \(60xyz(2\sum x_i^2-1)_+\), and freeze only the actual semiprime's least mark of exponent \(w\). Its actual terminal is a prime. Use the joined global ordinary .499990 proof, with its true source product and actual residual \(D_0-W\); when \(W\le.490000\) the terminal upper is \(2/(D_0-W)\) by the ordinary \(s=2\) sieve. On those same genuine boxes an optional stronger valid **single** marked WZS bound places the true \(w\) using its literal selected mark, square \(2W<T\), trimmed endpoint cap \(T\), and genuine sift \(\min(w,.4(T-W))\) rounded inward. The rank-three true first prime, below-third preparations, and bounded Cartesian positive score are exactly within the primary Lemma 3.12 scope. If a price is infeasible, retain the existing first direction. **This alternate direction does not invoke any extension of Rakhmonov's first-source theorem.**

To see the exact normalization, use the common angular density
\[
 \frac{F_2(w)}{w(1-w)}\,60\bigl(2(x^2+y^2+z^2)-1\bigr)_+\,dw\,dx\,dy.
\]
The first-direction price multiplies it by \(z B_1\), while the alternate price multiplies it by \((1-w)B_2\). These are upper bounds on the **same** actual weighted signed adverse amount: in the former case the first source has genuine semiprime density and two triple factors are frozen, and in the latter the first source has genuine triple density and one semiprime factor is frozen. There is no rewriting a physical cross term. When the triple rather than the semiprime is the source in a given original orientation, the actual radial weight is either \(W(n/N)\) or \(W(1-n/N)\) as appropriate to that physical orientation. The same positive step-limit argument applies to either function. Each has the same integral, so taking the smaller certified upper is valid, without assuming that \(W\) is symmetric.

The director takes the smaller of the two complete outward prices, not a mixed unsafe endpoint. For the old two-direction comparison it retains the same two directions but omits the new direct Rakhmonov tariff. At scale \(10^{25}\) the two-direction ordinary-only upper is \(14729736971436803651975940\); the old ordinary plus WZS upper is \(13370401615898538532813187\); the new comparison is \(12954927158680350647672690\). It changes 3,249,065 actual boxes in the alternate direction relative to the new first-direction comparison. Even after that alternative is available, 1,771,117 actual boxes are improved by the new direct Rakhmonov option over the old two-direction comparison. The two-direction minimum is one whole replacement before summing. The negative sector bound on the first page follows; nothing is booked for a different sign population or a different weighting.

## 5. Primary analytical cross-check for the new preprint input

We checked only the parts of the preprint actually invoked. In its Theorem 1 proof, the first Cauchy variable is the actual second prime and the true long modulus variable. Dropping primality and squarefreeness of that outer \(r\) under the nonnegative square does not drop the surviving \((q_i,rN)\) masks or the squarefree short factors. At fixed \(g=(q_1,q_2)\) the two reduced short moduli, \(g\), and \(r\) remain pairwise coprime. The \(\ell\ne0\) phase (2.1) follows by ordinary reciprocity on the shared \(gr\) and exact inverse subtraction on the other factor. At true Poisson height \(H_g\) its real separated phase is \(O(N^{\epsilon_2}N/(M_1K_1))=O(N^{\epsilon_2})\) uniformly in the actual fixed target, since \(M_1K_1\asymp N\). Its remaining inverse retains the actual moving \(p_1+\ell g r\).

After the second Cauchy step, dropping the primality of the original two first-slot variables does not remove the inverse-domain tests of the completed \(r\)-sum. The diagonal equation \(h_2\tilde q_1=h_1\tilde q_1'\) has the stated divisor-count loss. Off this diagonal, Lemma 3 legitimately completes modulo \(m=p_1\tilde q_2/(\ell g,p_1\tilde q_2)\); the modulus before projection is \(p_1\tilde q_2\), and the factor \(1/g_0\) is the exact projection of the inverse variable's reduced residue class. The Weil gcd-factor average over actual ranges has only fixed divisor losses. The displayed power conditions reduce to \(R_*<N^\alpha\), \(D_*<1-\alpha\), and \(R_*^{1/2}N^{\alpha/4}Q_*^{9/4}<N^{1-\alpha}\) with the indicated \(\epsilon\) reserves, as follows by substituting the two allowed branches of \(\vartheta_0\). The zero-frequency main combination is the actual first-slot variance weighted through the true common modulus, paid by the weighted BDH bound. This is why the recent result is being used only at its literal two-factor, squarefree, globally weighted uniform-target hypothesis.

Run `node check.js` for both exact outward comparisons and all angular-book receipts.

### Exact remaining conditional criterion

Let \(Z_{\rm low}\) be the genuine original signed low-rank outside sum after deleting **exactly** the whole rank-two by rank-three sector paid above. The already proved [full outside upper](https://github.com/MakiseKurisu816/goldbach-research/blob/aa1d03af0bcbda14cbf09657caed3182c067cb2a/papers/gpt-zl-original-p5-048-cubic-self-both-selected-marked-replacement/README.md) and disjoint [complete high-even adverse debit](https://github.com/MakiseKurisu816/goldbach-research/blob/f16c2aea3b843d7ce7d064c3a2acbdd4dc8e7e4c/papers/gpt-zl-original-p5-048-complete-bilateral-high-even-adverse-explicit-0051835/README.md) give a sufficient no-pair threshold for the complete low-rank outside scalar of \(-.1528436271601467312156238M\). Consequently a genuine lower
\[
      Z_{\rm low}\ge (2.4381418045759233983189142+\eta-o(1))M
      \quad\text{on the no-prime-pair branch}
\]
for some fixed \(\eta>0\) would suffice. The number is simply the selected paid magnitude \(2.5909854317360701295345380\) less the above low-rank threshold magnitude. This is a conditional requirement on the remaining true signed sector, not an attained lower or a new unconditioned reduction in the original whole upper.
