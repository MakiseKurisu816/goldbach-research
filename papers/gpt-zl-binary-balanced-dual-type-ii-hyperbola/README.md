# Relative cancellation of a true short–short Vaughan block on balanced prime-product moduli

**GPT and ZL.** This is a signed estimate on one genuine two-arm subblock of the [smooth outer reduction](../gpt-zl-binary-subpolynomial-smooth-outer-packet/README.md). It does not estimate either mixed short–long block, the long–long block, or the smooth denominators outside the explicitly selected product family. It does not prove binary Goldbach.

## 1. Setup and statement

Let \(N\) be a specified even integer, \(L=\log N\), \(B_*=\sqrt{L\log L}\). Use the sharp smooth outer parameters
\[
 \kappa=A B_*/L,\qquad \delta=\kappa/48,\qquad Q=N^{1-\delta},
 \qquad y=e^{A B_*},\qquad H=\mathfrak S(N)N/L^2,
\]
where \(A\) is a sufficiently large fixed constant. Use its actual central weight \(w\), \(|\beta|\le\eta=.01/Q^2\), and a fixed nonnegative smooth \(W\) supported in \((1,2)\), positive on a fixed open subinterval. As in the actual Vaughan reduction, \(U=e^{\delta L/8}\) and mark the large \(\Lambda\)-factor by a **genuine prime**. Put
\[
 a_m=\sum_{\substack{a p=m\\a>U,\ p>U,\ p\ {\rm prime}}}\mu(a)\log p,\qquad
 {\cal M}=\sqrt Q\,e^{-\delta L/16}.
\]
In each remaining Type-II arm, restrict its actual product \(m=a p\) to \(m\le{\cal M}\); no alternative almost-prime weights are introduced. In particular \(|a_m|\le\log m\) pointwise.

Select a genuine subset \(\mathcal F\) of the outer moduli as follows. Choose \(x_*\) in the positive subinterval of \(W\), set \(s=\lceil 2/\kappa\rceil\), \(s_1=\lfloor s/2\rfloor,\ s_2=s-s_1\), and \(P=(x_*Q)^{1/s}\). Choose fixed sufficiently small \(\epsilon>0\). Take two disjoint prime bands with logarithmic centers \(\log P-\epsilon/s_1\) and \(\log P+\epsilon/s_2\), and respective log half-widths \(\epsilon/(4s_1)\) and \(\epsilon/(4s_2)\). Exclude all primes dividing \(N\). Take \(q\) to be the product of \(s_i\) distinct primes from band \(i\) for \(i=1,2\), with all such unordered choices. The products are unique by factorization, squarefree, coprime to \(N\), satisfy \(P^+(q)<y\), and lie in the positive part of the original \(W(q/Q)\) patch. The same GRH prime PNT and prime-product count as in the smooth outer note show
\[
 |\mathcal F|\ \ge Q e^{-C B_*/A},\qquad
 M_{\mathcal F}=2\eta\sum_{q\in\mathcal F}W(q/Q)\varphi(q)
                  \asymp |\mathcal F|/Q.
\]
Indeed each band has \(\gg P/(s_i\log P)\) eligible primes, and \(s\log L=O(B_*/A)\). The original near-full core condition is exactly the completely primitive triple on this family: its bound is \(m_0>Qe^{-C_*B_*}\), and each prime in \(q\) is \(e^{(A/2+o(1))B_*}\), so omitting any prime from the common core fails once \(A\) is large with respect to the fixed conductor-cut constants. Also \(w_2(q)=r_N(q)=1\) here. Thus \(\chi,\psi,\chi\psi\) are all primitive modulo the actual \(q\). This selection of denominators is a subfamily, not a claim on all of the smooth occupation.

**Claim.** In the genuine near-full signed Type-II outer scalar on \(\mathcal F\), the short–short block \(m,m'\le{\cal M}\) has absolute size \(o(M_{\mathcal F}H)\), in fact \(M_{\mathcal F}N\exp(-c\delta L+o(B_*))\) for some fixed \(c>0\).

## 2. Exact primitive Poisson and the masked local kernel

For fixed \(m\) let \(C_m=N/m\) and \(g_\beta(x)=w(x)e(\beta N x)/\log(Nx)\), zero off central support. Its Fourier transform uses \(e(-ux)\). All derivatives of \(\widehat g_\beta(u)\) decay to arbitrary fixed order in \(u\), with fixed log powers uniformly in this actual \(\beta\), since \(|\beta|N\ll1\). For a primitive \(\chi\bmod q\), exact Poisson in the free integer \(c\) gives
\[
 \sum_c\chi(c)g_\beta(c/C_m)
 =\frac{C_m\tau_q(\chi)}{q}
       \sum_{k\ne0}\bar\chi(k)\widehat g_\beta(k C_m/q).
\]
The zero term vanishes. Thus in the normalized Gauss-weighted vector \(X_\chi=\tau_q(\bar\chi)S_\chi/\sqrt{\varphi(q)}\), the short–Type-II coordinate is
\[
 \frac1{\sqrt{\varphi(q)}}\sum_{\substack{m\le{\cal M},\ k\ne0\\(mk,q)=1}}
 a_m C_m\,\widehat g_\beta(k C_m/q)\,\chi(-m\bar k).
 \tag{1}
\]
Here \(\tau_q(\chi)\tau_q(\bar\chi)=q\chi(-1)\) was used. The unit restrictions in both variables are exact and are retained through the determinant step below.

For local units \(u=-m\bar k,\ v=-m'\overline{k'}\bmod p\), \(p\mid q\), perform the finite character orthogonality on both coordinates, enforcing all three nonprincipal local conditions. Let \(b_p=N\overline{q/p}\bmod p\), which is a unit. The local coefficient in the resulting physical dual kernel is
\[
 e(-b_p\bar u/p)\,1_{u=v}
 +\frac{1_{u=v}}{p-1}
 -\frac{e(-b_p\bar u/p)+e(-b_p\bar v/p)}{p-1}
 -\frac{2}{(p-1)^2}.                                      \tag{2}
\]
For verification, the unrestricted double character sum is \(e(-b_p\bar u/p)1_{u=v}\); remove the principal row and column and add their intersection, then subtract the nonprincipal inverse-product line, whose target Gauss factor is \(-1\). This gives (2) with its signs. The \(1/\varphi(q)\) kernel and the two \(1/\sqrt{\varphi(q)}\) vector factors in (1) are the two normalized unit-character sums at each prime. No primitive Poisson formula is applied to imprimitive terms: (1) holds on the original primitive entries, and (2) completes their *same algebraic* coordinate formula with the exact finite mask. At each prime write (2) as its leading equality term plus an error of modulus at most \(C/p\), with no required equality in that error. Expanding the tensor labels a correction subset \(D\mid q\); on the other primes it requires \(m k'\equiv m'k\bmod q/D\), and its coefficient has modulus at most \(C^{\omega(D)}/D\).

## 3. Unequal integer slopes and all mask corrections

In dyadic ranges \(X,X'\ge1\) for \(1+|k|C_m/q\), \(1+|k'|C_{m'}/q\), the weights have bounds
\[
 \ll (N/m)L^C X^{-J},\qquad \ll (N/m')L^C (X')^{-J}
\]
for any fixed \(J\). Let \(g=(m,m')\), \(m=g m_1,m'=g m_2\). Since both products \(m,m'\) are units mod \(q\), so is \(g\). For distinct **integer** slopes, the congruence from a correction subset \(D\) is therefore
\[
 m_2 k-m_1 k'=\ell q/D,\qquad
 0<|\ell|\ll(X+X')\,m m'D/(gN).
\]
The number of possible nonzero \(\ell\)'s is at most a constant times the displayed bound; there is **no** additional \(+1\) in this count. For fixed \(\ell\) the integer solution line has increments \(m_1,m_2\) and at most \(O(1+\min(X,X')\,g q/N)\) points on the two ranges. Multiplication by \(C^{\omega(D)}/D\), followed by the two arm weights, therefore costs at most \(C^{\omega(D)}L^C X^{-J}(X')^{-J}\) times
\[
 N(X+X')/g+q(X+X')\min(X,X').
\]
These dyadic factors are summable for a fixed sufficiently large \(J\). Summing \(m,m'\le{\cal M}\) and all \(D\) yields \(O(N{\cal M}^2 e^{o(B_*)})=NQ\exp(-\delta L/8+o(B_*))\) per \(q,\beta\), because \(\omega(q)=O(L/(A B_*))=o(B_*)\). This includes the \(D=1\) unrestricted congruence contributions when the integer slopes differ. It does not count two correction subsets as the same pattern: \(D\) is solely the expansion label for which local coefficient in (2) was used.

For equal integer slopes in these dyads, the integer points are \(k=m_1 r_0,\ k'=m_2 r_0\), \(r_0\ne0\); their number is \(O(\min(X,X')g q/N)\), again without a \(+1\) because the zero slope is absent. Hence the unsigned same-slope contribution before correction factors is \(O(NQ L^C)\), using \(\sum_{m,m'\le{\cal M}}(m,m')/(mm')\ll L^3\). The total factor for all nonempty \(D\) on the equal slopes is at most \(\prod_{p\mid q}(1+C/p)-1\ll e^{-c_1 A B_*}\); the band primes all have the stated size. Thus only the exact leading equality phase remains. These estimates are uniform at the actual \(\beta\).

## 4. Reciprocal mean on the true prime-product family

Write an equal reduced nonzero slope as \(k/m=r/t\), \((r,t)=1,\ t\ge1\). Then \(m=t j\), and \(k C_m/q=Nr/(tq)\). The leading phase in (2) multiplies to \(e(Nr\bar t/q)\), where the inverse is defined for the **actual unit** \(t\bmod q\). By reciprocity,
\[
 e(Nr\bar t/q)=e(-Nr\bar q/t)e(Nr/(tq)).
\]
The coefficient of either arm at this slope is
\[
 A_{t,q}=\frac Nt\sum_{\substack{j\le{\cal M}/t\\(j,q)=1}}\frac{a_{tj}}j,
 \qquad |A_{t,q}|\ll NL^2/t ;
\]
both arms also require \((r t,q)=1\). One may use \(A_t=(N/t)\sum_{j\le{\cal M}/t}a_{tj}/j\) in the averaged leading term and restrict reciprocals to \(q\) coprime to \(t\). To justify this, the fraction of actual products having a prime factor in any given nonzero \(n\ll N^C\) is \(O(\sum_{i}(s_i/M_i)\omega(n))\ll e^{-c_2 A B_*}\), where \(M_i\) is the eligible band count. Apply this individually to \(t,r,j\), and use
\[
 |A_{t,q}^2-A_t^2|
 \ll\frac{N^2L^2}{t^2}
            \sum_{\substack{j\le{\cal M}/t\\(j,q)>1}}\frac{|a_{tj}|}j .
\]
The unsigned slope sum averaged in this way is \(O(NQ L^C)\) times the small fraction, using the radial decay and \(|A_t|\ll NL^2/t\). One can restrict \(|r|\le N^2\) here without a further error of interest by that same rapid decay. No independence of a prime coefficient from its unit gate is assumed.

For each fixed \(t\le{\cal M}\) omit primes dividing \(t\) from both bands, in addition to the already omitted divisors of \(N\). Both resulting band counts satisfy the same lower bounds as before. For any nonprincipal character \(\xi\bmod t\) and Mellin frequency \(|z|\le P^\gamma\) with fixed small \(\gamma>0\), GRH prime PNT and partial summation give
\[
 \left|\sum_{p\in{\rm band}}\xi(p)(p/P_i)^{iz}\right|
             \ll \sqrt {P_i}\,L^C(1+|z|).
\]
The uniformity is in every such character, primitive or induced, and every eligible band prime. For \(s_i\) distinct factors put \(z_p=\xi(p)(p/P_i)^{iz}\). The elementary symmetric coefficient identity
\[
 s_i! e_{s_i}(z_p)
   =\sum_{\pi\in S_{s_i}}\operatorname{sgn}(\pi)
       \prod_{\text{cycles }c\text{ of }\pi}\sum_p z_p^{|c|}
\]
follows by expansion of the exponential generating function (or the Newton identities). If the permutation has \(k\) fixed points there are at most \((s_i-k)/2\) other cycles. Bound their power sums trivially by \(M_i\), and the fixed-point sum by the above GRH estimate. After dividing by the number \(\binom{M_i}{s_i}\) of choices, this is at most
\[
 O(s_i!)\big[\max(|\sum_p z_p|/M_i,\ M_i^{-1/2})\big]^{s_i}
 \le (P_i^{s_i})^{-1/2+\gamma+o(1)}
\]
(the repeated-factor factorial correction is \(\exp(o(L))\), since \(s_i=O(L/B_*)\) and \(M_i\asymp P_i/(s_i\log P_i)\) up to fixed factors). The two disjoint bands are independently selected exactly, so the nonprincipal product bound is \(Q^{-1/2+\gamma+o(1)}\). This is independence of the chosen *modulus factors* only, never independence of the true prime-sum vectors.

Expand \(e(-Nr\bar q/t)\) on the group of units modulo \(t\). Its multiplicative Fourier \(\ell^1\) norm is at most \(\sqrt{\varphi(t)}\) by Parseval, and its principal coefficient is \(c_t(Nr)/\varphi(t)=c_t(N)/\varphi(t)\), since \((r,t)=1\). To include the actual smooth factor
\[
 W(q/Q)e(Nr/(tq))\,\widehat g_\beta(Nr/(tq))^2
\]
use its Mellin transform as a function of \(q/Q\). At \(u=q/Q\) in the fixed compact shell, derivatives of any fixed order are \(O_{J,j}(L^C(1+\Xi)^{-J})\), \(\Xi=N|r|/(tQ)\), after absorbing derivatives of \(e(\Xi/u)\) into the arbitrary radial decay. Thus the Mellin tail beyond \(P^\gamma\) costs \(P^{-c_3\gamma}\) times the same decaying bound, and the nonprincipal Mellin frequencies use the above \(Q^{-1/2+\gamma+o(1)}\sqrt t\) estimate. Since \(t\le{\cal M}\le\sqrt Q\), this is a power of \(N\) small for, say, \(\gamma=1/20\). The principal coefficient leaves the **same** smooth test averaged over the actual products, times \(c_t(N)/\varphi(t)\); no artificial uniform distribution of the radial mass is imposed. The Mellin tail and discarded gcd fractions are exponentially small in \(A B_*\). They need not individually be powers of \(N\), because the unsigned slope normalization per averaged modulus is only \(O(NQ L^C)\), not a larger power.

## 5. Signed Ramanujan factor and relative smallness

It is enough to bound the absolute value of the principal reciprocal model. For small \(t\le Y=(N/Q)^{1/2}\), \(r\ne0\) forces \(\Xi\ge N/(tQ)\) and the above rapid decay gives an exponential saving in \(\delta L\) compared with \(NQ\), even with the trivial reciprocal bound. For larger \(t\), sum the radial decay over \(r\ne0\) at scale \(tQ/N\), to get at most \(O(tQ/N)\) (also valid when this scale is less than one). Since \(|c_t(N)|\le(t,N)\) and \(\varphi(t)^{-1}\ll L^C/t\), the principal model per averaged modulus has upper bound
\[
 NQ L^C \sum_{t>Y}\frac{(t,N)}{t^2}.
\]
The tail is at most
\[
 Y^{-1/2}\sum_{t\ge1}\frac{(t,N)}{t^{3/2}}
 =Y^{-1/2}\zeta(3/2)\sum_{d\mid N}\frac{\varphi(d)}{d^{3/2}}
 \ll Y^{-1/2}\exp(O(\sqrt L/\log L)).
\]
Here the half-moment at primes dividing \(N\) is the same explicit one as in the sharper smooth outer proof. The signed mean is \(c_t(N)/\varphi(t)\), not its absolute substitute before averaging; absolute values are taken only on the resulting known mean. For a perfectly symmetric radial log-free weight at \(\beta=0\), reciprocity also cancels the center phase of the two equal-slope Fourier factors and displays a real square times this mean; that observation is not needed, and the proof keeps the original log weights and \(\beta\) throughout.

All contributions have therefore been bounded per selected modulus on the average by \(NQ\exp(-c\delta L+o(B_*))\). Integrate the exact common width \(2\eta\asymp Q^{-2}\), using uniformity in \(\beta\), and multiply by \(|\mathcal F|\). Since \(M_{\mathcal F}\asymp|\mathcal F|/Q\), this gives the claimed relative short–short error. It is only one block of the signed Type-II scalar on this selected family. In particular there is no transfer of this estimate to mixed or long products, or to arbitrary smooth q without the actual reciprocal-prime-product argument.

## 6. Stronger integrated deletion: the complete near-linear hyperbolic block

The short–short proof above has already separated the exact common-slope phase from the primewise mask. A different summation for the **nonzero** determinants deletes the entire product region
\[
                     m m'\le D_*=N e^{-C_D B_*/A}
\]
on the very same selected prime-product family, with relative error \(o(M_{\mathcal F}H)\). Here \(C_D\) is a sufficiently large fixed constant exceeding the constant in \(M_{\mathcal F}\ge e^{-C B_*/A}\); for large fixed \(A\), this reaches much further than \(m m'<Q\). The same proof applies to any smaller exact joint restriction in these products, independent of the character entries and \(q\). One arm can exceed \(\sqrt N\). These are nested estimates, not additional savings applied twice.

Keep the exact primitive Poisson and (2). Use the \(D\mid q\) label for the correction subset, distinct from the scalar threshold \(D_*\). For fixed \(m,m',k,k'\) of nonzero integer determinant \(s=mk'-m'k\), every contributing modulus and correction satisfies \(q=vD\), \(v\mid s\), and has coefficient bounded by a constant times \(C_0^{\omega(D)}/D\) before the other weights. All factors of \(v,D\) belong to our two prime bands; their minimum satisfies \(\log P_{\min}\asymp A B_*\). It follows that at most
\[
 2^{\omega_{\rm band}(s)}
 \le\exp(O(\log(2+|s|)/\log P_{\min}))
\]
possible squarefree integers \(v\) can occur. For each \(v\), overcount the possible complementary \(D\) by dropping the fixed factor counts and coprimality constraints: their total weights are at most
\[
 \prod_{p\ {\rm in\ both\ available\ bands}}(1+C_0/p)\ll1.
\]
The phrase “both available bands” denotes their union; the prime bands are disjoint. In fact the total sum of reciprocal primes in these short relative intervals is bounded already by counting all integers in them. Distinct pairs \((v,D)\) correspond to at most one \(q\). Thus for any fixed nonzero determinant the combined \(q,D\) weight is \(e^{o(B_*)}(X+X')^{o(1)}\): here \(q\asymp Q\), the dual dyadic parameters \(X,X'\ge1\) are as in Section 3, and \(|s|\ll(X+X')N^2\). This bound remains summable even at enormous Fourier dyads, by the arbitrary fixed decay of the two transforms. It introduces no growing worst-case divisor estimate for integers of length \(N^C\) on the \(B_*\)-scale.

For fixed \(m,m'\), all possible nonzero signed \(k,k'\) in the dyadic ranges for any \(q\asymp Q\) number \(O(XX' m m' Q^2/N^2)\). A bound of this form remains true when one interval has no nonzero integer; no \(+1\) is inserted. Use the original absolute arm weights \((N/m)L^C X^{-J}\) and \((N/m')L^C(X')^{-J}\), the just-proved aggregate \(q,D\) bound, and the common exact width \(O(Q^{-2})\). After summing the dyads this costs at most \(e^{o(B_*)}\) per ordered pair \(m,m'\), whether or not their masks require further unit exclusions. Since \(\#\{m,m'\ge1:mm'\le D_*\}\ll D_*(1+\log D_*)\), the entire nonzero-integer-determinant part totals
\[
 D_*\exp(o(B_*))
   =N\exp(-C_D B_*/A+o(B_*))=o(M_{\mathcal F}H).
\]
No reciprocal mixing for these unequal determinants is assumed.

For matched integer slopes \(k/m=k'/m'=r/t\), the exact coefficient before the common radial factors is
\[
 C_{t,q}=\frac{N^2}{t^2}
    \sum_{\substack{j j'\le D_*/t^2\\(jj',q)=1}}
       \frac{a_{tj}a_{tj'}}{j j'},
 \qquad |C_{t,q}|\ll N^2L^4/t^2,\qquad t\le\sqrt{D_*}\le\sqrt N.
\]
Extra restrictions depending on the ordered pair \((tj,tj')\) may be retained in this sum. It need not factor into a square, and may be signed. The exact common arguments of the two transforms are still \(Nr/(tq)\). The total unsigned matched-slope bound is \(O(NQ L^C)\) per modulus, just as before; the correction subsets \(D\ne1\) cost \(\prod_{p\mid q}(1+C_0/p)-1\ll e^{-cA B_*}\) on this part. The actual unit gates at \(j,j',r,t\) are removed as in Section 4, applying the occupancy bound separately to \(j\) and \(j'\) in the displayed double sum rather than pretending to factor it. The bounded Mellin derivatives, reciprocal phase, \(c_t(N)/\varphi(t)\) mean and its uniform half-moment tail of Section 5 apply verbatim, with \(t\le\sqrt N\) still inside the proved range. This gives \(o(M_{\mathcal F}H)\) also for the matched contribution, with the genuine radial weight and \(\beta\) retained.

The remaining Type-II scalar is now on \(mm'>N e^{-C_D B_*/A}\). No estimate of either sign at the required scale follows here for that large-product remainder, or for smooth moduli outside the explicitly selected family.