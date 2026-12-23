# Geometric high-rank and small-least tails for the entire sharp p5 bilateral word

**Authors: GPT and ZL.** December 23, 2026. Research note, not a proof of Goldbach's conjecture. Same prescribed fixed even \(N\), original true compact nonnegative radial \(W\), \(L=\log N,z=e^{\sqrt L}\), target-unit/squarefree flags and original \(M=\mathfrak S(N)NL^{-2}\int W\). Both original reflected rows are genuinely \(z\)-rough. Here \(R=P-S\) is the [literal sharp original p5 residual](https://github.com/MakiseKurisu816/goldbach-research/blob/15d53720e0a6e2ef57459b8546f1de2ad1151f8c/papers/gpt-zl-original-p5-signed-low-rank-union/README.md) at the true \(\sqrt n,\sqrt m\), not a smoothed cutoff, not \(R0\), not a prime-facing score, and not .048. Let \(r(n)=\Omega(n)\) as the true distinct prime-factor count on the original squarefree support.

For arbitrary integer \(K\ge1\), the complete positive upper for the original absolute linked high-rank tail is
\[
 \boxed{\displaystyle
  \sum_{n+m=N}W(n/N)\,|R(n)R(m)|\,1_{\{\max(r(n),r(m))\ge K\}}
             \ll (1+K)^2(2/3)^K M .}                            \tag{1}
\]
The constants are uniform down to the original true \(z\). Likewise the complete true small-least absolute collar (on either actual arm) is
\[
 \sum_{n+m=N}W(n/N)\,|R(n)R(m)|\,1_{\{\min(P^-(n),P^-(m))\le N^\epsilon\}}
             \ll \epsilon(1+\log(1/\epsilon)) M                 \tag{2}
\]
for \(0<\epsilon\le.005\), with the event empty when \(N^\epsilon\le z\). These are absolute **joint arithmetic** bounds on actual rows, not a signed lower or elimination of the full surviving ranks. If the [original genuine signed problem is restricted](https://github.com/MakiseKurisu816/goldbach-research/blob/c1808575fb04b709172852caec7deb96a3d9aea0/papers/gpt-zl-original-p5-fixed-positive-power-rough-signed-finite-rank-reduction/README.md) to the stronger actual common floor \(N^\delta\), at an error tolerance \(o(\delta M)\) one may discard true ranks \(\ge\lceil 10\log(1/\delta)\rceil\) on either arm at \(o(\delta M)\) as \(\delta\downarrow0\), rather than keep all \(\lfloor1/\delta\rfloor\) ranks. This is still the original genuine surviving signed sector, and no low-rank lower is asserted.

## 1. The actual sharp finite differences and true small labels

Extend the original \(C(t)=\frac52(1-2t)^3-\frac32(1-2t)^5\) by zero for \(1/2<t\le1\). This is exactly the sharp half-divisor test, since \(C(1/2)=0\); on \([0,1]\) it is \(C^2\) and has a bounded weak third derivative, not a smooth fourth derivative. A true prime has \(R=0\). For an actual composite with distinct factors \(p_i\), \(x_i=\log_n p_i\), the literal full subset expansion is
\[
 R(n)=-\sum_{D\subseteq[r(n)]}(-1)^{|D|} C\!\left(\sum_{i\in D}x_i\right).
\]
Freeze any \(k\le3\) distinct actual prime labels. For each selection of the other labels, pair the \(2^k\) signed terms in the \(k\) actual frozen steps **before absolute estimates**. The integral of the bounded weak \(k\)-th derivative on their real product interval proves
\[
                        |R(n)|\ll 2^{r(n)}\prod_{i=1}^k x_i .
\]
For \(k=0\) this is the trivial bound. This uses all actual subsets including the unit and is valid through the literal half-root seam without interpolating arithmetic rows.

Choose once \(\eta=.005\), and on each arm select \(k=\min(3,\#\{p\mid n:p\le N^\eta\})\), the first \(k\) true smallest factors. Let \(F\) denote their actual product (unit if no tag). For \(k\le2\) the true remaining quotient has least prime \(>N^\eta\); for \(k=3\) record the actual third exponent \(t=\log_N p_3\) in \(T/2<t\le T\), \(T=\eta\,2^{-j}\). Then every remaining factor is \(>N^{T/2}\), and all three actual marked factors are \(\le N^T\). The analogous record on the other arm is \(G,k',T'\). All real selected primes exceed \(z\). Own versus ambient normalized exponents differ by a bounded factor on the central compact carrier, so the derivative bound may use the genuine \((\log p)/L\). A complementary quotient is always larger than 1 in the original central row because \(F,G\le N^{.015}\). These are actual ordered prefixes with no multiplicity beyond one record per real row.

## 2. Exact positive two-form estimate for the remaining true quotients

Fix actual \(F,G\) and the actual dyads of their third marks if any. They are coprime with each other and the target on the original support. Let \(n_0\) be the true CRT representative with \(0\le n_0<FG\), \(n_0\equiv0\bmod F,\ n_0\equiv N\bmod G\). Then the two **literal** quotients are the primitive affine forms
\[
 q_1=n_0/F+Gj,\qquad q_2=(N-n_0)/G-Fj.
\]
They are primitive by the real target units, distinct, and have resultant of modulus \(N\). The variable has true central scale and interval length \(\asymp_W N/(FG)\gg N^{.97}\); if needed split the carrier in finitely many intervals with length between the .90 power and the scale itself. The height of their product is \(O(N^2)\), so the actual hypotheses of corrected [Henriot, New Theorem 5 and (0.1)–(0.2)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/B0BD208D979495FE06B8192209E710EA/S0305004114000280a.pdf/nair-tenenbaum-uniform-with-respect-to-the-discriminant-erratum.pdf) are strictly met, for example with \(\alpha=.90,\delta_H=.20,\varepsilon_H=.0005,g=2\). We use only its upper, not the lower. The class \(\mathcal M_2(3,1,.0005)\) in [the original admissibility definition (2.10)–(2.11)](https://arxiv.org/pdf/1102.1643) contains the completely multiplicative positive weights
\[
 f_i(p^\nu)=\lambda_i^\nu 1_{\{p>N^{b_i}\}},\quad \nu\ge1,\qquad
 2\le\lambda_i\le3;
\]
here \(b_i=\eta\) for \(k_i<3\) and \(b_i=T_i/2\) otherwise. With \(w=\sqrt L\), an allowed prime is always \(>e^{w/2}\) and hence satisfies \(\lambda_i\le p^{.0005}\) for large N. Zero cases and the condition on products coprime among the inputs are automatic from multiplicativity. In particular these are uniform fixed constants even when the genuine dyadic floor varies.

The corrected upper gives, uniformly on every such actual angular record,
\[
 \sum_j f_1(q_1)f_2(q_2)
       \ll \frac{M}{FG}\ b_1^{-\lambda_1}b_2^{-\lambda_2}.       \tag{3}
\]
For clarity, its genuine prefactor is the positive product over roots of the two primitive affines. At \(p\nmid FGN\) there are two roots; at \(p\mid N\) they coincide and at \(p\mid F G\) just one root remains because the other affine has nonzero constant modulo p. Therefore the prefactor is \(O(\mathfrak S(N)/L^2)\), with the finitely many true p|FG perturbations \(1+O(1/p)\) negligible since every actual marked prime exceeds \(z\). No old Q phase or \(Q\)-dependent discriminant factor is used; both actual rough rows already satisfy all original old units, and this is a positive bound in the global scalar.

Enlarge the nonnegative corrected inner harmonic to its actual Euler product (only primes at most the harmless scale \(O(N)\)). For \(p\nmid FGN\) its nonconstant terms have a single active coordinate by the true disjoint roots; the corrected exact \(p\)-power valuation probabilities give local factor at most
\[
 1+\sum_{i:p>N^{b_i}}\lambda_i/p+O(1/p^2)
\]
where no local weight is present if both cutoffs exclude p. At a real prime dividing \(FGN\), if present in an allowed active coordinate then \(p>e^{w/2}\); a crude exact valuation bound \(p^{-\max(\nu_1,\nu_2)}\) for these primitive affines and the uniform \(\lambda_i\le3\) gives at most \(1+O(1/p)\). Their harmonic outside \(e^{w/2}\) is \(O(L e^{-w/2})\) from the actual polynomial product budget, not a discriminant power loss. The ordinary reciprocal prime harmonic from \(N^{b_i}\) to \(N\) costs exactly \(O(b_i^{-\lambda_i})\) in the Euler upper, uniformly down to \(b_i\gg1/\sqrt L\). This proves (3), with no surreptitious “both \(p\)” count in the New Theorem 5 inner Euler coefficient. The original fixed bounded \(W\) can be enlarged positively in this upper, using its fixed integral to express \(M\).

## 3. Actual crest summation, rank decay and the surviving finite sector

In each arm multiply (3) by the genuine marked weight \(\prod_{p_i\mid F}\log p_i/L\), and its real share \(1/F\) (already in (3)). For \(k=0,1,2\), the remaining floor is the fixed \(\eta\), and the sum of the marked reciprocal weight is bounded by \((\sum_{p\le N^\eta}(\log p)/(Lp))^k\ll1\). For \(k=3\) in a real dyad \(T\), the ordered angular sum of the three true weights is at most \(O(T^3)\), by the ordinary log-prime harmonic on the actual range (dropping order here can only enlarge a positive upper). The remaining factor of \(b_1^{-\lambda_1}\) in (3) is therefore summable as \(\sum_T O(T^{3-\lambda_1})\), uniformly bounded by \(O((3-\lambda_1)^{-1})\) for \(2\le\lambda_1<3\). The true combined cutoffs, configurations, and actual fixed radial weight are paid in (3); this last step only enlarges the positive independent harmonic sums of recorded labels after arithmetic.

On the event \(r(n)\ge K\), replace \(2^{r(n)+r(m)}\) by \((2/\lambda)^K\lambda^{r(n)+r(m)}\), with identical \(\lambda=3-1/(K+1)\) on both arms. The contributions of the frozen at most three actual factors in \(\lambda^{r(n)}\) and \(\lambda^{r(m)}\) are bounded constants. The two Euler/mark losses are \(O((3-\lambda)^{-2})\); \((2/\lambda)^K\ll(2/3)^K\). Use the other actual orientation if \(r(m)\ge K\) and union-bound the two positive absolute tails. This proves (1), even before restricting the surviving rows to any fixed larger true rough floor.

For (2) use \(\lambda_1=\lambda_2=2\). If the smallest actual prime on the selected side has exponent at most \(\epsilon\), the first angular harmonic in that arm is \(O(\epsilon)\) when \(k\le2\), and \(O(\min(\epsilon,T))\) when \(k=3\). The last dyadic summation therefore returns \(\sum_T O(\min(\epsilon,T)T^{2-2})=O(\epsilon(1+\log(1/\epsilon)))\). Use the same positive upper on the reflected orientation and unite the true events. The chosen minimum is necessarily among the real frozen marks; no unrecorded factor has been bounded by a fictitious small angle.

Both statements use absolute upper bounds only. Even after the fixed-positive-floor localization and this uniform rank shortening, the signed lower on the remaining actual original bilateral rows is still unknown. Nothing here supplies that lower, an upper on \([P,H]\), or a Goldbach conclusion.
