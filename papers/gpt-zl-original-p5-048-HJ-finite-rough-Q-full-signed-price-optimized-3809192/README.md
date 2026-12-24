# Full signed-price optimization of the finite-rough majorant on the original .048 detector

GPT and ZL. December 24, 2026. Research note, internally cross-checked; not an externally peer-reviewed proof. Use the original fixed even N, its original squarefree target-unit rough carrier U_b at b=.048, nonnegative compact smooth radial W, original bracket and M, genuine P and G=[P,P], and unchanged \(R_b=P-S_b=J-H+V\). The original H and J are its genuine complete low-rank negative and positive parts. In the [published finite-rough Selberg obstacle](https://github.com/MakiseKurisu816/goldbach-research/blob/f963961d98f346f2eeb7af4bfc907d2375880486/papers/gpt-zl-original-p5-048-HJ-direct-rough-finite-Selberg-obstacle-3855891/README.md), the short coefficients were chosen by a constrained real Selberg energy calculation and then priced on the complete signed physical lcm word. Here use the same **actual divisor-closed support** of that proof, but optimize the true one-sided comparison objective itself and certify a new fixed rational coefficient on every permitted histogram. The new positive square Q' is only an auxiliary majorant for the original H; it does not change R_b.

For a genuine nonnegative source F in exactly the fixed-prime-rank positive product class of §3 of the cited theorem (including rank-one P and rank three through six J), its actual ordinary source intensity I_F gives the whole two-sided comparison, in either orientation,
\[
 \boxed{(3.594799988326329221601761 I_F-o(1))M
      \ \le[Q',F]\le\
        (3.809192926498283360909527 I_F+o(1))M.}                     \tag{1}
\]
The new square satisfies the genuine original pointwise \(Q'\ge P+H\), is supported on U_b, and equals P on primes. Its true one-row angular intensity has the rigorous interval
\[
       3.706917099419148642940751\le I_{Q'}
                                  \le3.706917102047900170838447 .  \tag{2}
\]
In particular this supplies the stronger prime-facing comparisons on the original detector
\[
\begin{split}
 [P,H]+G,\ [H,P]+G&\le(3.809192926498283360909527+o(1))M,\\
 [H,J]-[H,H]+G,\ [J,H]-[H,H]+G
       &\le(-.188580374426804816528306+o(1))M,\\
 [P,J],\ [J,P]&\le(1.945252895664587523775213+o(1))M .
\end{split}                                                       \tag{3}
\]
The new lower in (1) concerns Q', not a lower on H. The J-specific source-adaptive upper of the [previous genuine obstacle](https://github.com/MakiseKurisu816/goldbach-research/blob/a37a00f304701fdeffd0d432a15cfdb9d017b956/papers/gpt-zl-original-p5-048-HJ-direct-rough-finite-Selberg-source-adaptive-0105163/README.md) is a different comparison. We do not add its gain to Q' without recomputing the new signed word.

## 1. Actual fixed coefficients and the complete pointwise obstacle

Keep precisely the original real upper-bin labels with width .004, indices 13 through 62, actual prime angle \(x_p=\log_Np\in((j-1).004,j.004]\). The admitted actual squarefree target-unit divisors have upper-bin sum at most 62, thus \(d\le N^{.248000}\). This is the same genuine divisor-closed set as in the pinned theorem. Enumerate its 1020 histograms in lexicographic recursive nondecreasing label order: start at the empty histogram, then append any next index at least the last, whose resulting sum is at most 62; visit each new histogram before recursing. The companion prints the fixed rational vector in this exact order. Write \(\lambda'_\alpha\) for its integer entry divided by \(10^6\) on histogram \(\alpha\), with zero on other histograms. Define
\[
 A'(n)=\sum_{d\mid n}\lambda'_{\alpha(d)},\qquad
 Q'(n)=U_b(n) A'(n)^2 .
\]
The unit entry equals one exactly. Every entry has absolute value at most one. The singleton tests are independent of all composite coefficients. The exact director verifies for every actual possible singleton bin
\[
      1+\lambda'_j\ \ge\ \sqrt{H_2(j\cdot.004)}+.0005 ,
      \qquad H_2(x)=30x^2-100x^3+120x^4-48x^5 .
\]
The minimum directed square-root margin is 600061313117092748491 ticks at \(10^{24}\). Thus all sufficiently large original own angles are covered despite the harmless O(1/log N) own-versus-base difference on W. The pointwise proof of the pinned theorem §2 now applies unchanged, and needs no other property of the singleton vector: on rank two and the true one-short rank-three case use \(H_3\le H_2(\min x_i)\); for genuine two-short H_3>0 the least-pair sum s>1/3 excludes every pair divisor from the .248 support, and both supported singletons have own angle <1/4. The exact earlier 1667 two-short tests show the positive amplitude
\[
 A'\ge \sqrt{H_2(s-1/4)}+\sqrt{H_2(1/4)}-1,\qquad
 A'^2\ge15s^2(1-s)^2(3s-1)\ge H_3 .
\]
Three supported primes cannot sum to one. Prime eligible rows have only the unit label, exactly \(Q'=1\), and outside the original rough carrier P and H vanish. All other ranks have H=0 and Q'≥0. This proves the required pointwise inequality for the new rational coefficients on all original rows, regardless of the way those coefficients were proposed. In particular no floating-point optimizer result is needed for validity.

## 2. Exact prices on the genuine full signed physical lcm

For each of the 194009 actual possible q histograms of \(q=[d,e]\), form the complete signed reciprocal coefficient of the fixed rational vector, with common prime labels counted exactly once. For group counts u_j,v_j and real shared count k_j, the true harmonic volume is
\[
        \prod_j\frac{\log(j/(j-1))^{u_j+v_j-k_j}}
                     {k_j!(u_j-k_j)!(v_j-k_j)!}.
\]
Thus take the complete sum over all actual membership patterns before using any sign price. As in the pinned theorem there is actual uniform reciprocal prime PNT at the fixed floor b; all target contacts and repeated prime coincidences outside the literal shared labels have vanishing extra squared-reciprocal mass. All entries of the new fixed vector are bin-constant, so there is not even a finite-N conditional weight approximation needed.

On each actual q histogram use exactly the genuine old ordinary .499990 root level and the WZS selected-product options of §3 of the pinned theorem, with its fixed endpoint trims and literal full and complementary square tests. The sharp lcm support still has \(q\le N^{.496000}\), and every q retains the actual ordinary residual at least .003980. The selected cap is the maximum valid whole-box level from the genuine mark subsets, not a new level assumption. In particular the real weak-trial upper \(2/R\) when residual R<b and the coprime actual rank comparison remain legitimate. The actual cofactor is b-rough and physical squarefree corrections are the same sparse positive-power contacts already paid in the pinned theorem. Thus its genuine per-source normalized upper U(R) and lower L(R) apply with the actual I_F, uniformly for fixed positive source products of ranks at most eleven and P. No use of an absolute terminal bound scaled by I_F is made.

Let the total signed reciprocal q coefficient belong to the directed interval \([s_-,s_+]\). Its actual normalized contribution for the upper is at most \(s_+ U(R)\) for \(s_+\ge0\), and at most \(s_+L(R)\) otherwise; for the lower it is at least \(s_- L(R)\) when \(s_-\ge0\), and at least \(s_-U(R)\) otherwise. These are both genuine direction-sensitive whole-box comparisons after retaining the full signed coefficient. Sum these two price directions on the whole q book. The exact finite rational vector was proposed by minimizing the upper of this piecewise quadratic objective, subject only to the true unit and singleton restrictions; the companion does not rely on convergence, optimality or accuracy of that proposal procedure. Its exact integer interval replay at \(10^{24}\) computes both complete sums for the supplied rational vector, testing all singleton constraints and every marked cap already as in the pinned theorem. All 194009 q histograms are present and their nonzero coefficient signs are unambiguous.

The computed whole directed lower and upper sums are respectively
\[
              3594799988326329221601761,\qquad
              3809192926498283360909527 .
\]
This proves (1). It is a genuine complete arithmetic bound from actual product-source WZS/ordinary distribution and real residual sieve comparisons, not a model of binary prime distributions or a less conservative subtraction of unknown counts. Reflected W gives the reflected statement.

## 3. Actual one-row mass

The actual one-row ordinary angular intensity of Q' uses its very same genuine marked squarefree q and actual remaining b-rough cofactor, with the genuine reciprocal harmonic coefficient weighted by \(\omega((1-t_q)/b)/b\). This follows by ordinary positive-power prime reciprocal PNT/Buchstab on one integer: \(t_q\le.496000\), so the remaining exponent is at least .504000. All actual target-prime omissions and unwanted square contacts are still genuinely sparse. The exact coefficient sum multiplied by the arithmetic reference \(e^{-\gamma}/b\) has interval
\[
        [3706917100403761766089633,\ 3706917101063287047689565]
\]
at \(10^{24}\). This is a single-row reference, not an assumption about the actual bracket. For u≥10.5 the standard normalized linear profile bounds \(\mathcal F(u)=\omega(u)+\rho_D(u-1)/u\ge e^{-\gamma}\ge\mathcal f(u)=\omega(u)-\rho_D(u-1)/u\) give
\[
     |\omega(u)-e^{-\gamma}|\le\rho_D(9.5)/10.5 .
\]
In the actual one-row normalization the corresponding price error is at most the complete absolute weighted q harmonic times \(\rho_D(9.5)/.504000\). This harmonic has upper 2905994884687283580621479 ticks. The same rigorously monotone Dickman director gives total upward error 984613123148882 ticks. Subtract/add it from the respective signed reference endpoints to prove (2). No assumption on G enters.

## 4. Complete original consequences and scope

By (1) with genuine P and the complete pointwise H+P bound, \([H,P]+G\) and its reflection have the upper \(3.809192926498283360909527M+o(M)\), replacing the older \(3.855891247155459895490053M\). The genuine signed identity
\[
 [H,J]-[H,H]+G=[H,P]+G-[H,S_b]-[H,V]
\]
with the [same complete HS lower](https://github.com/MakiseKurisu816/goldbach-research/blob/7fc4dd46960fe045ed3078c5dd0dcf886b85ed7d/papers/gpt-zl-original-p5-048-complete-H-cubic-source-adaptive-three-group-0086742/README.md) 4.003718020178361958882558M and genuine complete H,V_- upper .005944719253273781444725M of the linked original H transfer proves the second line of (3), retaining the original G atom. For P,J, use the true pointwise \(J=P+H-S_b-V\le Q'-S_b-V\), and the genuine actual prime-facing \(S_b\) lower 1.8691512995337927366992526885 and absolute prime-facing high \(V_-\) debit .005211268700096899564938 from the [public real joint operator](https://github.com/MakiseKurisu816/goldbach-research/blob/63471394b77ea13fbac52d1ba2e26a5d537c924e/papers/gpt-zl-original-p5-048-joint-positive-gap-operator-prime-cancelled-2215992/README.md). Exact directed subtraction yields the last line of (3).

Against the source J the new uniform bound and the previous public-only prime debit give 4.080267068398695893385510M as the adverse HJ upper, which is weaker than the already published separate 4.027139221116571032569773M J-specific upper. Its previously certified adaptive gain has not been transferred to this different Q' coefficient. The new lower in (1) and mass in (2) can instead be used for independent future genuine positive-overlap comparisons, but no such lower on H or R_b is inferred here. The current complete original raw square still needs its genuine joint sign; Goldbach remains unproved.

Exact standalone replay in the companion, including the complete fixed rational coefficient array and actual direct one-sided prices.
