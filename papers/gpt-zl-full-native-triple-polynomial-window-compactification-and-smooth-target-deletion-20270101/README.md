# Full native prime/triple polynomial rational-window compactification and smooth-target deletion

GPT and ZL, January 1, 2027.

This is a genuine extension of the fixed-positive-floor full-product spectral calculation to the **original native weighted rank-three minus prime receiver**. It controls the original receiver on complete smooth signed polynomial rational windows. It does not bound the remaining frequencies or prove a prime-pair lower. There is also a genuine deletion of these windows on a target-smooth subfamily, and a finite macro-target-prime localization on arbitrary targets. Neither result treats one sampled frequency in isolation.

## 1. Statement and normalization

Let \(N\) be even, \(L=\log N\), \(Q\) the least power of two at least \(N\). Use genuine squarefree target units throughout, with the native least-prime condition \(P^->z=\exp(\sqrt L)\). Let \(W\ge0\) be fixed smooth compactly central, of positive integral, and \(w\) fixed smooth compactly central, equal to one on the reflection of its support. Put
\[
 P(n)=1_{\{n\ {\rm prime}\}},\qquad
 T(m)=12\prod_{p\mid m}\frac{\log p}{\log m}
\]
on literal genuine squarefree rank-three rows only (zero elsewhere), with the preceding physical masks. Let \(A=WP,\ B=w(T-P)\), where radial weights are evaluated at \(n/N,m/N\) as usual, and \(M=\mathfrak S(N)N\int W/L^2\).

Fix the actual polynomial rational windows
\[
 D=N^{.405},\qquad J=N^{.01},\qquad H=N^{.015}
\]
at every reduced \(a/q,\ q\le D\), with true offset \(\xi=N(k/Q-a/q)\), and a fixed smooth cutoff \(0\le\psi(\xi/J)\le1\), \(\psi\in C_c^\infty((-1,1))\), \(\psi=1\) near zero. Use circular distance at the endpoints. Their supports are disjoint since \(D^2 J=o(N)\). Define \(\mathcal U_N(A,C)\) to be the signed contribution
\[
 \frac1Q\sum_{q\le D}\sum_{a\bmod q}^{*}\sum_{\text{actual offsets}}
       \psi(\xi/J)e(-Nk/Q)\widehat A(k/Q)\widehat C(k/Q).
\]
The full unweighted grid coefficient with \(C=B\) is exactly \([P,T]-G\), not a \(1+2\) statistic.

For \(0<\eta<.001\) fixed, let \(T_\eta\) be the actual same triple score restricted to primes \(>N^\eta\). We prove, with a constant independent of \(\eta\),
\[
 |\mathcal U_N(A,w(T-T_\eta))| \ll \eta M+o_\eta(M).                 \tag{1}
\]
No such bound for the absolute product of individual sampled frequencies is asserted. This ordered floor restoration is what permits a compact calculation for the original score.

Write \(N_D=\prod_{p\mid N,\ p\le D}p^{v_p(N)}\), with \(P^+(1)=1\). Then along any even target sequence such that \(P^+(N_D)=N^{o(1)}\) we obtain
\[
                        \boxed{\mathcal U_N(A,B)=o(M).}            \tag{2}
\]
More generally, for each prescribed error \(\varepsilon M\), the complete original signed window statistic, up to that error and \(o(M)\), is a finite compact zero-packet problem. The remaining pairs can be taken to involve a common **actual macro prime dividing \(N\)**, with identical valuations of their conductors there and conjugate local characters at every such macro prime. Only finitely many such prime factors of \(N\) are possible for the chosen error, although their values and the characters may vary with \(N\). The remaining sign is not evaluated.

## 2. True small labels left literal, macro labels only expanded

We use the established general fixed-power physical transfer [Round 36](https://github.com/MakiseKurisu816/goldbach-research/blob/dd20c68b8e369e935f103d5a8612670718dc5fc9/notes/fixed-even-general-fixed-power-polynomial-full-product-packet-contact-20270101.md), with modifications detailed here. In particular actual shifted-grid sampling, the short-offset multiplicative large sieve, and exact complete reduced-numerator coefficient apply at \(2(.405)+.015=.825<5/6\).

Set \(b=.001\), fixed independently of \(\eta\). On the tail \(T-T_\eta\), write the literal ordered rank-three representation with coefficient
\[
   \frac{2\log p_1\log p_2\log p_3}{(\log m)^3},\qquad m=p_1p_2p_3 .
\]
Partition into the finitely many choices of labels \(\le N^b\) (called small here) and \(>N^b\). At least one label is small and at least one of those small labels is \(\le N^\eta\). At most two labels are small, since the product is central. Retain every small label as an **actual distinct prime**, \(>z\), coprime to \(N\), including its exact cutoff at \(N^\eta\). For a fixed product \(u\) of these actual small labels, denote their number by \(s\in\{1,2\}\), the macro-label number by \(k=3-s\), and
\[
      h(u)=\prod_{\text{small labels }p}\frac{\log p}{p L},\qquad
      \sigma_u=1-\frac{\log u}{L}\ \ge .998.
\]
The small-label character multiplier is the literal value \(\chi(u)\), of absolute value at most one. Weighted prime harmonic sums, with repeated or target-dividing labels only deleted, give uniformly
\[
        \sum_{\text{small tuples with one }p\le N^\eta}h(u)
                    \ll \eta                                             \tag{3}
\]
in the \(N\)-first limit; indeed \(\sum_{p\le X}(\log p)/p\ll \log(2X)\), and \(\eta\) is fixed positive. The second possible small label costs a bounded fixed factor. The hard small cutoffs cause no angular differentiation, because these primes are never replaced by a spectral expansion.

Smooth the remaining macro floor walls at a fixed inverse log width \(L^{-C}\), keeping every macro label \(>N^{b/2}\). For the prior physical smoothing estimate fix the other labels, including any chosen small primes, and vary one genuine macro variable that crosses the wall. Relative wall thickness is \(O(L^{1-C})\); harmonic sums over the other labels cost at most \((\log L)^2\). The free macro variable still has size at least \(N^{b/2}\), so the total endpoint cost is \(N^{1-b/2+o(1)}\). Thus the squared physical array error is \(O(N L^{1-C}(\log L)^2+N^{1-b/2+o(1)})\). True full-grid Parseval and Cauchy against the prime source pay this once at \(o(M)\) for sufficiently large fixed \(C\). Equivalently the macro smooth walls can be averaged parallel translates, as in the companion all-gap-tail proof.

For the calculation within primitive transforms, drop only the **macro** repeat and target-unit flags (the small tuple remains literal, distinct and unit) and replace macro prime-log weights by \(\Lambda\). Crossing equality between macro and small labels does not occur on the original disjoint cutoffs; on the smoothing collars repeated actual labels are already negligible by the macro square divisor count. All new proper prime-power and repeated/target-prime support costs are \(O(N^{1-b/4+o(1)})\) in squared norm of the global integer array, because at least one affected macro label exceeds \(N^{b/2}\). Fixed label multiplicities and bounded log-normalization give the required divisor bound. In particular no such error is charged separately for every small product.

Use the literal hybrid estimate (3) of Round 36 on that single physical error array:
\[
 \sum_{r\le D}\sum_{\chi\bmod r}^{\rm prim}
  \int_{|\xi|\le J+2}\left|\sum E(m)\chi(m)e(\xi m/N)\right|^2d\xi
      \ll (N+D^2(J+2))\sum|E(m)|^2.
\]
The same estimate holds for one offset derivative by multiplying the error array by \(2\pi i m/N\). Here \(D^2J=o(N)\), hence the conversion error has a strict power saving in the collective \(N^2\) scale. This is precisely the predecessor's short-offset estimate; it is not a new pointwise prime progression theorem for the small primes.

## 3. Macro packet at the true reduced product scale

At a fixed actual small tuple, apply the smooth one-variable explicit formula to each of its \(k\le2\) macro labels only, using their actual scale and the other labels fixed. They are at positive power scales with the fixed macro lower bound. Height cutoff \(H>N^j=J\) permits arbitrary fixed-power truncation accuracy, as in Round 36; fixed-order derivatives cost fixed log powers. Choose accuracy at the outset paying the number of literal small tuples (at most \(N^{2b+o(1)}\)) as well.

Change variables in the macro integral to \(x=m/N\) and \(k-1\) independent absolute angles \(y_i=\log t_i/L\). Put \(y_k=\sigma_u-\sum_{i<k}y_i\); the actual last angle is \(y_k+\log x/L\). The adjusted \(y_i\) sum exactly \(\sigma_u\), and each is at least a fixed \(b/3\) for large \(N\). Since the literal \(\log p\) weights on macro labels have become \(\Lambda\), there are NO reciprocal macro-angle denominators: the Jacobian is \((N/u)L^{k-1}\), small log weights supply \(L^s\), and the actual denominator \((\log m)^3\) supplies \(L^3(1+\log x/L)^3\). Thus the zero tuple contribution, with its actual sign and small \(\chi(u)\), is exactly
\[
 \frac NL\,h(u)\,\chi(u)\!
 \int e(\xi x)x^{\rho_k-1}N^{\sigma_u(\rho_k-1)}
     \int a(x,\boldsymbol y)
          \exp\left(L\sum_{i<k}(\rho_i-\rho_k)y_i\right)
                 d\boldsymbol y\,dx .                             \tag{4}
\]
Here \(a\) includes the exact factor \(2(1+\log x/L)^{-3}\), \(w(x)\) and macro shape tests, with all fixed-order derivatives bounded by fixed log powers, on bounded central and angular supports. The internal integral is absent for \(k=1\). Any fixed partition multiplicity is kept. This formula uses the reduced product exponent \(\sigma_u\), not an invented full-scale explicit formula for the unexpanded small labels.

The good-energy pruning of Round 36 is still valid uniformly in \(u\): choose its spare exponent so that
\[
 (2-.004)(1-2b)=1.992008>(12/5+.01)(.825)=1.98825.
\]
With \(\delta_i=1-\Re\rho_i\), the convex estimate uses positive weights \(y_i/\sigma_u\) summing to one. For a tuple with some \(L\delta_i>A_0\log L\), split off \(N^{-.004\sum y_i\delta_i}\) from the squared exponential. This gives \(L^{-.004(b/3)A_0}\) extra saving, followed by Jensen for \(N^{-(2-.004)\sigma_u\delta_i}\). The angular-star Cauchy, unit-height count and radial Gram/Schur proof is exactly the predecessor's, and uniform at all the actual \(u\). The displayed strict density slack gives a bounded collective weighted zero sum over primitive characters, including the lower-half zeros (use the trivial count \(N^{.825}L\) there). Take \(A_0\) as large as needed after all fixed log powers, which depend on \(b\) but not on \(\eta\). The good tuple collective norm, including one offset derivative, is therefore
\[
           O_A(N^2 h(u)^2 L^{-A})
\]
for every required fixed \(A\), with the packet decomposition chosen accordingly. Minkowski in the joint \((r,\chi,\xi)\) norm and (3) allow summation over the actual small tuples at no conductor or small-product-count loss. Global physical conversion errors were already paid above. We retain only macro tuples all of whose zeros have \(L(1-\beta_\rho)\le A_0\log L\), plus the true principal transform.

Similarly the ordinary one-variable prime arm uses the predecessor's prime packet and good-energy removal, leaving its true principal pole and near-zero nonprincipal terms. At the retained near-one band the total number of primitive zeros (with multiplicity) and macro tuples is polylogarithmic even over all numerical \(q\), since inducing moduli are aggregated over primitive conductors. This count is only for the zero indices, not for the number of actual \(u\).

## 4. Absolute retained macro L1 bound, uniform in the tiny cutoff

We now use the fixed-power **signed** high-gap-tail method of the independent companion *Closing the unbounded-gap tail on the whole fixed-power rational packet*. Its density input is Pintz, Corollary 1 (2.10), [arXiv:1804.05552](https://arxiv.org/pdf/1804.05552). The near-one conductor and height powers tend to \(9/4,3/2\), giving \((9/4)(.405)+(3/2)(.015)=.93375<.95\). Therefore for integer \(0\le n\le A_0\log L+2\) the total indexed primitive zero count of gap at most \(n\) is
\[
                  \ll (1+n)^C e^{.95n}.
\]
For one primitive character, the count in any ordinate cell of length \(1/L\) and gap at most \(n\) is \(O(1+n)\), including multiplicity: at \(1+(1+n)/L+iv\), the positive real-part zero Poisson kernels sum to \(O(L)\) by the Euler bound for \(L'/L\) and the gamma term, while each indicated zero contributes \(\gg L/(1+n)\).

For a fixed \(u\) and a macro tuple, choose as anchor the zero of smallest gap, with integer bin \(n_0\), and let \(n_1\) be the maximum gap bin. With \(\sigma_u\ge.998\) and macro angles positive \(\ge b/3\), the real factor in the angular integral (4) is at most a fixed constant times
\[
                   e^{-.998n_0-(b/3)(n_1-n_0)}.
\]
Any one fixed angular derivative costs only a polynomial in \(1+n_1\) times this same bound. If \(k=2\), the one-dimensional angular domain, at fixed radial \(x\), is a bounded interval with affine walls; integrating by parts once against the imaginary angular phase yields an additional factor \(O((1+|L(\gamma_1-\gamma_0)|)^{-1})\). There is no derivative loss from the log-width mask: take it as an average of parallel interval translates and use the bounded interval/variation estimate uniformly in the translates, or use the same fixed-normal flag argument in dimension one. For \(k=1\) the angular integral is absent.

At any fixed anchor, summing the \(k=2\) denominator over actual leaf zeros of gap \(\le n_1+1\) costs only a polynomial in \(1+n_1\). Indeed each unit cell of \(L(\gamma_1-\gamma_0)\) contains \(O(1+n_1)\) zeros in this primitive character. Up to \(\exp(C'(1+n_1))\) sum reciprocal cell distances by the harmonic sum, and outside use the total indexed zero count and pick \(C'\) sufficiently large. These are actual sparse zero counts, not a hypothesis on their gaps. Now summing anchors across all primitive characters costs \(e^{.95 n_0}\) times a polynomial in \(1+n_0\). Thus the entire angular-integrated absolute sum is bounded by the convergent double series
\[
   \sum_{n_1\ge n_0\ge0}(1+n_1)^C e^{-(.998-.95)n_0-(b/3)(n_1-n_0)}<\infty.
\]
It has an exponential tail in \(n_1\) (the constant can be small depending on \(b\)). The \(k=1\) case is simpler. The ordinary one-prime source has the corresponding convergent single series \( (1+n)^C e^{-.05n}\).

Consequently, after angular integration, the sum over all retained indexed nonprincipal macro tuples and primitive characters of the absolute radial densities from (4), for each fixed \(u\), is bounded uniformly at each central radial coordinate by
\[
                             C \frac NL h(u).
\]
Summing (3), the whole tiny-label tail receiver has this absolute density budget \(O(\eta N/L)\). These constants do not depend on \(\eta\), and there is no need to estimate the distribution of the actual small prime labels in residue classes. The source nonprincipal zero-density budget is \(O(N/L)\) by the single series.

The true principal receiver is still a discrete measure. Its total mass is \(O(\eta N/L)\): retain the small labels and, if needed, one further macro label, then count a free macro prime on a fixed-factor central interval by the prime upper bound. The exact normalized score supplies one factor \(\log p/L\) per other label, giving the small harmonic factor (3) times bounded other-label harmonic factors. Alternatively sum the literal prime-log weights of the free macro label at scale \(N/(u\cdot\text{other label})\) and divide by the exact central \((\log m)^3\). Both calculations use the actual label scale and positivity; no independence of actual m and N-m is assumed.

## 5. Physical signed local corrections and completion of (1)

Apply the actual sampled primitive expansions and good-energy removal of Round 36 with the foregoing norms, using the true receiver against the prime good array and the formal receiver good array against the retained prime. The actual primitive transform weights and local Sobolev sampling are unchanged.

The numerical modulus at some rational center can contain a literal prime of the receiver. We must keep the actual signed nonunit correction. Use the exact local telescoping argument of Round 36 §5 for the true integer \(m\) and \(n=N-m\). After Poisson on each genuine shifted grid lattice and summing complete reduced numerators, it majorizes the difference between the real additive array and its formal primitive-character lift, summed over every inducing extension of a fixed retained primitive source conductor \(r\), by
\[
       L^C\tau(N-m)\left(\sum_{p\mid(m,r)}1+
                      \sum_{\substack{p\mid m\\p\nmid r}}\frac1{p-1}\right).
                                                                    \tag{5}
\]
This follows directly by bounding the factors at conductor primes by \(p/(p-1)\); off conductor the squarefree inducing factors are \(|c_p(N-m)|/(p-1)\), whose divisor sum is at most \(L^C\tau(N-m)\). A differing off-conductor local factor requires \(p\mid m,p\mid q\), and because \(m\) is a genuine N-unit, \(p\nmid N\) and local cost \(O(1/(p-1))\). All nonzero Poisson aliases remain negligible by the Schwartz cutoff and compact central supports, exactly as before.

For the native floor, unlike a fixed positive-power floor, one must NOT bound \(\tau(N-m)\) by \(N^{o(1)}\) and assume it is smaller than \(z=e^{\sqrt L}\). Instead average it over the real rows. For a fixed conductor prime \(p\ge z\), ordinary Cauchy and the standard divisor second moment give
\[
 \sum_{\substack{m\asymp N\\p\mid m}}\tau(N-m)
       \ll (N/p+1)^{1/2}(NL^C)^{1/2}\ll N L^C z^{-1/2}+N^{1/2}L^C.
\]
Sum over the at most \(L/\log2\) conductor primes. The second term in (5) is at most \(6/z\) on our actual rank-three rough rows, so summing against \(\tau(N-m)\) costs \(O(N L^C/z)\). The retained source has only polylogarithmically many primitive conductors, and each zero-mode kernel before its \(1/N\) factor is \(O(N L^C)\). Thus the entire physical nonunit correction is \(o(M)\), by the stretched-exponential gain from the actual native floor. This argument also handles the globally smooth macro array, with its actual native small labels, which was used against the retained prime. No nonunit rows were asserted to have a unit expansion.

For the retained formal pairs use the genuine complete reduced-numerator coefficient after aggregating numerical inducing extensions. As in the companion high-gap proof this has absolute value at most \(C\mathfrak S(N)\) per primitive pair, uniformly over the sharp modulus prefix. The precise local factors: at conductor primes dividing N the normalized two Gauss sums and complete unit sum cost at most \(p/(p-1)\); at non-target primes the primitive local product additive Gauss or principal Ramanujan sum costs at most one for \(p\ge5\), with \(p=3\) bounded; the squarefree coprime extension factors have absolute values \(1/(p-1)\) on target primes, \(1/(p-1)^2\) otherwise. The target prime sets from the conductor and extension are disjoint. Thus the Euler product bound is uniform even for a sharp partial sum, including cases with one inducing character principal.

At zero sampling frequency the radial kernel is \(J\widehat\psi(J(1-x-y))\), of uniformly bounded L1 norm in y for each x. Its normalization in the true Q-grid sum is \(1/N\). Multiplying the absolute integrated macro density budgets of §4 and the prime zero budget gives \(O(\eta\mathfrak S(N)N/L^2)\) for the full nonprincipal/nonprincipal contact. The same bound holds for mixed principal/nonprincipal contacts using the smooth principal prime pole or the actual finite measure of receiver principal mass. In the latter case the prime radial envelope supremum times the kernel's L1 norm suffices. Principal-principal also has this bound, since the aggregate absolute Ramanujan coefficient is \(O(\mathfrak S(N))\), and the true receiver has principal mass \(O(\eta N/L)\). These calculations do not approximate a polynomially large sum over small-label \(u\) by a sum of uncontrolled individual character errors: the good energies were summed via Minkowski and the retained density via the positive harmonic weight (3).

RT: all nonzero offsets/aliases, physical smoothing, actual macro conversion, primitive good-energy removal and the true nonunit correction have already been charged at \(o_\eta(M)\). This proves (1) at the stated original sampled windows. The same argument for prime-by-prime (with no small labels and the existing rank-one packet) gives \(\mathcal U_N(A,wP)=O(M)\) uniformly: the single-series source and receiver zero budgets, complete coefficient and principal handlers just used suffice.

## 6. From the uniform floor restoration to a compact whole-receiver problem

For any fixed \(\eta\), set \(\kappa_\eta=(1-3\eta)^2\) and define \(C_\eta=w(T_\eta-\kappa_\eta P)\). This is an actual bounded positive-power-floor receiver of ranks one and three. Its exact triple ordinary radial density at log radial size \(s_x=\log(Nx)/L\) is
\[
          \frac{N}{\log(Nx)}(1-3\eta/s_x)^2.
\]
This is the ordered simplex volume with T's three log factors exactly canceled by the three prime densities and fixed rank multiplicity. Hence \(C_\eta\) is weakly centered with \(O_\eta(N/L^2)\) ordinary leading error on the central support, as required by the fixed-power packet theorem. Its principal/principal contribution is \(o_\eta(M)\), and so are its mixed principal/nonprincipal components, by the verified general fixed-power transfer. These statements do not apply to the uncentered tail independently; that tail was upper-priced directly above.

Use the verified all-gap tail for this fixed-floor receiver, then the fixed-gap compact contact reduction [Round 37](https://github.com/MakiseKurisu816/goldbach-research/blob/dd20c68b8e369e935f103d5a8612670718dc5fc9/notes/fixed-even-half-step-fixed-gap-compact-conjugate-diagonal-sign-20270101.md). In particular the proofs there work with rank-three angular simplex walls and fixed smooth central score: finite positive floor, fixed wall normals, bounded real variations, and genuine entire literal tuple. By first fixing \(K\) large, then fixed \(U,H_0,H_1\) large, their complete signed statistic, to any prescribed fixed error, uses only tuples of indexed primitive zeros with
\[
 L(1-\beta_i)\le K,\quad |\gamma_i|\le H_0,\quad
 l/(l,N)\le U,\quad l=\mathrm{lcm}(r_1,r_2),
\]
and receiver heights differing by \(O(H_1/L)\). The product primitive character has conductor dividing \(l/(l,N)\), whenever the complete phase is nonzero. The number of retained indexed zeros is uniformly bounded by a constant depending on K. Every contributing \(l\) is \(\le D\) because a genuine common inducing numerical modulus \(q\le D\) exists. We use the compact cutoff only after the all-gap tail has been paid; no bound for all gaps by a fixed K is assumed.

Since
\[
 B=C_\eta+w(T-T_\eta)-(1-\kappa_\eta)wP,
\]
(1) and the just established prime-by-prime \(O(M)\) bound give an \(O(\eta M)+o_\eta(M)\) discrepancy in the **same original smooth signed windows**. Thus any preassigned error for B can first be met by choosing \(\eta>0\) small, and then choosing \(K,U,H_0,H_1\) for that fixed-floor score. None of the fixed floor or compactness constants are asserted uniform as \(\eta\downarrow0\) except the actual tail bound (1), which was proved precisely for this purpose.

## 7. Smooth target deletion, and the macro target prime structure

Let \(K_U=\mathrm{lcm}(1,\ldots,\lfloor U\rfloor)\). The compact deficit \(l/(l,N)\le U\) and \(l\le D\) imply
\[
                 r_1,r_2\mid l\mid q_*:=N_D K_U .
\]
This is an exact prime-power divisibility statement. We use Chang's zero-free estimate as recorded with its exact scope in Klurman, Mangerel and Teräväinen, [Lemma 12.3](https://doi.org/10.1112/plms.12546): if \(P^+(q)\le q^\kappa\) with \(C/\log\log(10q)<\kappa<.001\), the entire **product of L-functions modulo q** has zero-free width \(c\kappa^{-1}/\log q\), for \(|\gamma|\le q\), apart from at most one real simple zero of one real character modulo q. This is stronger than a per-character conclusion and the single exception may be retained. The usual fixed-height classical product zero-free region with at most one real simple zero also suffices when \(q\le N^\theta\) with \(\theta>0\) sufficiently small in terms of fixed K.

On the stated smooth target sequence, \(q_*\le K_U N\), \(P^+(q_*)=N^{o(1)}\). If \(q_*\) is small as just described, the classical fixed-height region (or a fixed modulus) already isolates at most one real simple gap-\(\le K\) zero. Otherwise \(q_*>N^\theta\), and \(P^+(q_*)\le q_*^\kappa\) for any sufficiently small fixed positive \(\kappa\) eventually. Choose it so the Chang width is strictly greater than \(K/L\); \(H_0\) is fixed and is less than \(q_*\) eventually. Thus among ALL primitive characters inducing to this common numerical modulus there is at most one gap-\(\le K\), fixed-height zero, necessarily real and simple, for large N. Imprimitive characters inducing a given primitive character to a fixed modulus are unique, and the additional finite Euler factors have no zeros in this near-one region. In particular all participating zero indices on both arms in the compact contact must now be that same sole real simple primitive zero \(\rho=\beta_\rho\), if it exists. No Landau--Page assertion that \(r\) is subpower is needed here.

For this possibly remaining coherent zero, the repeated triple-label power is exactly \(m^{\beta_\rho-1}\), independent of the integration angles. The prime-zero sign is minus and the triple repeated-zero sign is also minus (three prime labels). Therefore the two literal selected receiver densities in \(C_\eta\) cancel up to \(O_\eta(N/L^2)\), uniformly centrally: their common radial \((Nx)^{\beta_\rho-1}\) has bounded modulus and the difference of the exact angular intensity \((1-3\eta/s_x)^2\) and \(\kappa_\eta\) is \(O_\eta(1/L)\). The exact complete primitive arithmetic coefficient is \(O(\mathfrak S(N))\), and the source has normalized central \(N/L\) density. Hence the remaining coherent contact is \(o_\eta(M)\). With the preceding arbitrary compact error this proves \(\mathcal U_N(A,C_\eta)=o_\eta(M)\) along the smooth target sequence. Using (1) and then taking \(\eta\downarrow0\) proves (2).

For arbitrary \(N\), fix the desired error and its compact parameters. Choose a sufficiently small **fixed** \(a_0>0\), depending on K, and write
\[
       q_{\rm sm}=K_U\prod_{\substack{p\mid N\\p\le N^{a_0}}}p^{v_p(N)}.
\]
If \(\log q_{\rm sm}\le\theta L\) apply the classical small-conductor argument. Otherwise \(P^+(q_{\rm sm})\le N^{a_0}\) eventually and hence \(P^+(q_{\rm sm})\le q_{\rm sm}^{a_0/\theta}\). Choose \(a_0/\theta\) in the allowed sufficiently small fixed Chang range, again excluding all gap-\(\le K\) bounded-height zeros among induced characters except one real simple zero. Therefore all contacts with **both** conductors dividing \(q_{\rm sm}\) have the same coherent cancellation just proved for \(C_\eta\). For remaining compact contacts, at least one conductor contains a prime \(p>N^{a_0}\) dividing \(N\), by the bounded \(l/(l,N)\) condition. There are at most \(1/a_0\) such distinct target prime factors; they necessarily satisfy \(p\le D\).

Finally if any such \(p\) has different exponents in \(r_1\) and \(r_2\), the verified complete coefficient bound from Round 36 §6 gives
\[
 \ll L^C \frac{\sqrt{r_1r_2}}{l}\sqrt{\frac{(l,N)}{l}}
                   \ll L^C p^{-1/2}.
\]
There are only boundedly many fixed-gap zero tuples and bounded radial amplitudes after the \(N/L^2\) normalization, so those unequal-valuation contacts are \(o(M)\) uniformly. At a common macro prime, the product character is trivial locally because its primitive conductor divides \(l/(l,N)\le U\); the two genuine primitive local characters are conjugate. This yields the stated finite macro-target-prime structure for the remaining compact contact on arbitrary N, after transferring back to B at the prescribed error.

The unpriced portion includes mixed and clustered zero tuples on these shared macro conductor factors and, crucially, every frequency outside the original chosen polynomial rational windows. No conclusion of a complete minor bound, an odd-composite prime-facing positive lower, or binary Goldbach is drawn.
