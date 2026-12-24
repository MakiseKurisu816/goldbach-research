# A new finite rough Selberg obstacle for the complete original negative low-rank part

GPT and ZL. 24 December 2026. Research note, internally cross-checked; not an externally peer-reviewed proof. We keep the prescribed fixed even integer N, the original sharp b=.048 degree-five score, actual squarefree target units and rough rows, the same compact nonnegative smooth radial W, the original bracket and M, and genuine P and G=[P,P]. Write
\[
 R_b=P-S_b=J-H+V,\qquad
 H=(R_b1_{\Omega\le6})_-,\quad J=(R_b1_{\Omega\le6})_+.
\]
The H and J in this note are exactly the full original adverse and favorable low-rank parts, not new detectors.

We prove a new actual positive majorant Q on the original rough carrier, and in the genuine original prime-product source class used below obtain
\[
 \boxed{\ [Q,F],\ [F,Q]\le (K I_F+o(1))M,\qquad
 K=3.855891247155459895490053 .\ }                                   \tag{1}
\]
The pointwise inequality is \(P+H\le Q\). In particular F may be the actual prime P (where I_P=1), or the actual whole J on ranks three through six. The complete actual consequences include
\[
\begin{split}
 [H,J],\ [J,H]&\le(4.132302389733880506829661+o(1))M,\\
 [P,H]+G,\ [H,P]+G&\le(K+o(1))M,\\
 [H,J]-[H,H]+G,\ [J,H]-[H,H]+G
     &\le(-.141882053769628281947780+o(1))M.                         \tag{2}
\end{split}
\]
The older genuine [short concave obstacle](https://github.com/MakiseKurisu816/goldbach-research/blob/ca049cb71e4bcf32a29dbceee17938e1ff052ca9/papers/gpt-zl-original-p5-048-HJ-short-concave-obstacle-majorant-4385914/README.md) has a separate same-score nonnegative auxiliary gap \(D=J_\chi-H\). We also give an independently positive lower on that actual whole gap against J, namely
\[
             [D,J],\ [J,D]\ge(.246046218110752488268127-o(1))M.       \tag{3}
\]
The new Q itself is nonnegative on original rows and used only as a majorant in this comparison; it does not replace the user's R_b. These are actual mixed and prime-facing uppers and one whole gap lower, not a complete lower on the original raw square.

## 1. The genuine finite divisor support and its exact optimized weights

Let \(U_b(n)\) be the original squarefree target-unit \(N^b\)-rough flag. Write true base angle \(x_p=\log_N p\). Partition every admitted actual prime into the fixed intervals
\[
             ((j-1)\Delta,j\Delta],\qquad
 \Delta=.004,\quad 13\le j\le62,
\]
and denote its integer upper-bin index by j. Here \(12\Delta=b\). A squarefree divisor d is in our support if all its prime factors belong to these intervals and are units modulo N, and the sum of their actual upper-bin indices is at most 62. The unit is included. This is a genuine divisor-closed support \(\mathcal D_N\), using actual primes, with \(d\le N^{.248000}\). A histogram \(\nu=(\nu_j)\) of a divisor's actual bin labels is admissible exactly when \(\sum j\nu_j\le62\). There are 1020 such histograms, including the unit. Nothing depends on a hypothetical distribution of prime-pair angles.

Use \(g(p)=1/p\), \(h(p)=g(p)/(1-g(p))=1/(p-1)\), multiplicatively on squarefree integers. Put \(\mathcal G_N=\sum_{r\in\mathcal D_N}h(r)\). Fix the rational numbers \(c_j\) specified by the integer tilt array in the companion, divided by \(10^6\). Let \(n_j(r)\) be the actual count of r's prime factors in bin j, and set
\[
 C_N=\frac1{\mathcal G_N}\sum_{r\in\mathcal D_N}
                      h(r)\sum_j c_j n_j(r),\qquad
 w_N(r)=1+C_N-\sum_j c_j n_j(r).
\]
These real auxiliary weights need not be nonnegative. They satisfy \(\sum h(r)w_N(r)=\mathcal G_N\) exactly. Define the actual Selberg weights
\[
 \lambda_d=\frac{\mu(d)}{g(d)\mathcal G_N}
       \sum_{\substack{r\in\mathcal D_N\\d\mid r}}h(r)w_N(r)
       \quad(d\in\mathcal D_N),\qquad \lambda_d=0\quad\hbox{otherwise}.
                                                                    \tag{4}
\]
In particular \(\lambda_1=1\). Our nonnegative majorant candidate is
\[
       A(n)=\sum_{d\mid n}\lambda_d,\qquad Q(n)=U_b(n)A(n)^2 .
\]
This is the genuine finite rough Selberg square. We optimize its one-root model with explicit singleton constraints, rather than choose a smooth profile of only the divisor's total angle.

To verify all limiting numerical weights, define
\[
 \ell_j=\log(j/(j-1)),\quad
 p_\nu=\prod_j\frac{\ell_j^{\nu_j}}{\nu_j!},\quad
 {\cal G}=\sum_\nu p_\nu,\quad
 \mathbb E f={\cal G}^{-1}\sum_\nu p_\nu f(\nu),
\]
where the sums are over exactly the 1020 admissible histograms. These are genuine ordinary reciprocal angular integrals of actual single-integer prime products. By actual prime reciprocal PNT at the fixed positive floor b, the histogram harmonic tends to \(p_\nu\). The rare contacts of distinct labelled primes and actual primes dividing N cost \(o(1)\), since each is \(>N^b\) and \(\sum_{p>N^b}1/p^2=o(1)\). This also applies uniformly with any one of the bounded-size literal d labels already frozen. Thus \(\mathcal G_N\to{\cal G}\), \(C_N\to C_0=\mathbb E\sum c_j\nu_j\), and on each genuine d histogram \(\alpha\),
\[
 \lambda_d=\lambda_\alpha+o(1),\qquad
 \lambda_\alpha=(-1)^{|\alpha|}
  \frac{\mathbb E\!\left[(1+C_0-\sum c_j\nu_j)
                           \prod_j(\nu_j)_{\alpha_j}\right]}
       {\prod_j\ell_j^{\alpha_j}} .                                 \tag{5}
\]
Here \((k)_r=k(k-1)\cdots(k-r+1)\), and the unit gives precisely one. Formula (5) follows from the exact conditional reciprocal harmonic in (4) by removing the actual frozen d labels, all other shared-prime contacts being genuinely sparse; equivalently the fixed histogram factorial factors count the marked d choices. No average over the numerical p inside a bin is substituted for an angle-dependent coefficient: the support and w depend only on the actual bin counts, so the convergence in (5) is uniform throughout each bin. The local factor \(h(p)/g(p)=1+O(N^{-b})\) for a frozen p is harmless uniformly.

For singleton j specifically put \(m_j=\mathbb E\nu_j\), \(\Sigma_{jk}=\mathbb E(\nu_j\nu_k)-m_jm_k\). Then
\[
        1+\lambda_j=1-\frac{m_j-\sum_k c_k\Sigma_{jk}}{\ell_j}.       \tag{6}
\]
The frozen rational tilt is just one admissible choice. Its exact constraint tests are made before the subsequent arithmetic; they do not require accepting a numerical optimizer. At scale \(10^{24}\), the lower bound for \({\cal G}\) is 3442894504620579807381683 ticks, its upper is 3442894504620579807385365, and every directed singleton constraint
\[
 \sum_k c_k\Sigma_{jk}\ge
   m_j-\ell_j(1-\sqrt{H_2(j\Delta)}-.0005)
\]
is verified. The minimum outward slack is 203181307870623680 ticks. Here
\[
 H_2(x)=1-C(x)=30x^2-100x^3+120x^4-48x^5,\qquad
 C(x)=\tfrac12(5(1-2x)^3-3(1-2x)^5).
\]
The independent exact evaluation of (5) itself has minimum lower bound for \(1+\lambda_j-\sqrt{H_2(j\Delta)}\) equal to 510057132674214822015 ticks. Thus the finite, true numerical coefficients in (4) give the required genuine strict obstacle, uniformly for sufficiently large N. In applying it to the own-angle \(\log_n p\) of the original H, the difference from the base angle is \(O_W(1/\log N)\) on the actual compact support, absorbed by the displayed strict singleton margin.

## 2. The true original H is majorized pointwise

On each eligible actual prime, \(U_b=1\) and \(A=1\), so Q equals P there. Outside \(U_b\), both the original P and H vanish on the compact carrier. On every other row Q is nonnegative. It therefore only remains to check the original negative rank-two and rank-three rows.

On a genuine semiprime with least own angle \(x\), either its actual least prime is admitted, in which case \(A=1+\lambda_p\ge\sqrt{H_2(x)}\) by (6) and the strict constraint, or neither prime is admitted and \(A=1\). Since the genuine magnitude is \(H_2(x)\le1\) this proves the majorant on rank two.

The true original rank-three negative magnitude, for actual ordered angles \(x\le y\le z\) with sum one, is
\[
                  H_3=60xyz(1-2(x^2+y^2+z^2))_+ .
\]
The exact rank formula and comparison \(H_3\le H_2(x)\) follow from the [original concave obstacle note, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/ca049cb71e4bcf32a29dbceee17938e1ff052ca9/papers/gpt-zl-original-p5-048-HJ-short-concave-obstacle-majorant-4385914/README.md): at fixed x the balanced y,z maximize the original positive expression, and subtracting that maximum from H_2(x) gives \(5x^3-3x^5\ge0\). When \(H_3>0\) the actual least-pair sum \(s=x+y\) is strictly above \(1/3\), since \(x^2+y^2+z^2\ge s^2/2+(1-s)^2\). Hence every actual pair divisor exceeds the short .248 support even after the vanishing own-versus-base difference. Three supported singletons cannot sum to one. If there are zero or one supported singleton, the same rank-two comparison therefore suffices.

If there are two supported singletons, their own angles are both less than \(1/4\) for all sufficiently large N, and \(1/3<s<1/2\). We must verify the genuinely signed amplitude not merely use a squared one-variable obstacle. Put \(u(t)=\sqrt{H_2(t)}\). On \([0,1/4]\) this function is increasing and concave: \(u(t)=t\sqrt{p(t)}\) with \(p=30-100t+120t^2-48t^3>0\), and
\[
 u''(t)=\frac{2p'(t)+tp''(t)}{2\sqrt{p(t)}}-
                 \frac{t(p'(t))^2}{4p(t)^{3/2}}\le0,
\]
because \(2p'+tp''=-200+720t-576t^2<0\) there. Thus at the genuine supported pair, \(u(x)+u(y)\ge u(s-1/4)+u(1/4)\); balancing x,y instead maximizes the negative original score, giving \(H_3\le15s^2(1-s)^2(3s-1)\). The companion directly verifies, on the complete \(s\in[1/3,1/2]\), the strict inequality
\[
   (u(s-1/4)+u(1/4)-1)^2\ge15s^2(1-s)^2(3s-1),
\]
with positive inner amplitude. The left amplitude is increasing and the polynomial on the right is increasing over this interval. Exact directed .000100 intervals, including the harmless enclosing first and final short intervals, use a lower integer square root at the left and the exact polynomial upper at the right. Their 1667 tests have minimum margin 40719705168451388205046 ticks. Since \(A=1+\lambda_p+\lambda_q\) on the true two-supported-singleton case, its actual value is at least this positive lower amplitude. This proves \(H_3\le A^2\). We have established the full pointwise \(P+H\le Q\) on the original rows, with no assumption about paired angles.

## 3. Genuine arithmetic on the full signed lcm book

Take an actual nonnegative bounded-angular-score prime source, or any of the fixed-rank (at most eleven) genuine prime-product sources with positive-power prime slots from the [original complete global marked cubic comparison](https://github.com/MakiseKurisu816/goldbach-research/blob/4f163cb9f3989307901462e6cd6ee4fc9a1d574d/papers/gpt-zl-original-p5-048-extended-global-marked-cubic-and-outside-criterion/README.md) and [its genuine complete source-adaptive transfer](https://github.com/MakiseKurisu816/goldbach-research/blob/7fc4dd46960fe045ed3078c5dd0dcf886b85ed7d/papers/gpt-zl-original-p5-048-complete-H-cubic-source-adaptive-three-group-0086742/README.md). Write I_F for its true ordinary one-row angular intensity on the given W normalization. This includes the genuine P and J here. Product-source arithmetic uses real independent prime/cofactor coefficient slots, prime or grouped SW and the actual global fixed-moving-target primary theorem, not an arbitrary coefficient row with a specified marginal.

Open the two actual divisor labels of \(A^2\). Their physical common primes occur only once in \(q=[d,e]\); \(q\) is squarefree, all its actual labels exceed \(N^b\), and \(q\le N^{.496000}\). On each true q histogram the limiting signed coefficient
\[
                 a(q)=\sum_{[d,e]=q}\lambda_{\alpha(d)}\lambda_{\alpha(e)}
\]
depends only on that histogram. The coefficient replacement from (5) has \(o(1)\) error uniformly in each finite histogram. Its absolute positive price is bounded on the actual q mark boxes by the same genuine below-half ordinary and selected upper sieve described below, with a strict positive residual fallback at least .003980, so the total physical error is \(o(M)\). Actual target-unit flags, repeated labels and genuine squarefree cofactor conditions are as in those pinned source transfers; positive-power square contacts independently cost a fixed power. No unscaled terminal absolute fallback is needed as our whole actual lcm stays strictly below .5.

For every genuine q box use the valid ordinary level .499990 from the same actual product-source BV theorem. Also select any real nonempty subset of the q prime labels, and use the primary [Wang–Zhu–Song v1 §3.2 (3.9)–(3.10), Lemma 3.12](https://arxiv.org/pdf/2612.04863v1) at the admitted level
\[
 v(s)=\min((1+s)/2,\ (32-34s)/39,\ (57-96s)/64).
\]
Exactly the real full and complementary square tests of the above pinned global selected proof are checked: the director takes both endpoints of the chosen actual subset exponent s, subtracts .000051, and requires the result to exceed every outward full square and every outward selected-complement square (the latter includes the selected product). This chooses a single actual allowed marked product for a whole fixed q box, not an inferred arbitrary factorization. All explicit q labels exceed b and the real cofactor trial primes are below b; continuation of the original full and complementary Rosser squares is the genuine residual test in the cited primary. The fixed .000010 final level reserve covers the true radial/endpoint collars and the construction's fixed soft margins. In the actual primary coefficients, the prime or actual grouped SW block is independent of the q label masks; fixed ranks, finite positive angle boxes and the original compact radial support are unchanged. Rank-one and rank-two source use the same HB and no-medium completions as in the cited whole marked proof; the present J has genuine fixed ranks three to six.

Let R be the greatest certified residual level after the sum of actual q upper endpoints, using the ordinary or a genuinely selected mark option. The true ordinary fallback gives \(R\ge .003980\), including every q box. The actual residual rough comparison is
\[
 U(R)=\mathcal F(R/b)/b,\qquad L(R)=\mathcal f(R/b)/b
\]
on \(R\ge b\), with zero lower at \(R\le2b\), where the normalized dimension-one profiles are \(\mathcal F(u)=\omega(u)+\rho_D(u-1)/u,\ \mathcal f(u)=\omega(u)-\rho_D(u-1)/u\). For \(0<R<b\) use the true weaker upper trial \(N^{R/3}\), giving \(U(R)=2/R\) and lower zero on actual b-rough counts. This weaker trial remains below every explicit marked prime. All comparisons carry the true genuine I_F and normalized reciprocal prime-mark volume. There is no source-relative claim from an absolute two-root count.

Write \(v_b=e^{-\gamma}/b\), solely as an algebraic reference. If the signed weighted reciprocal q coefficient is \(a\), its actual contribution is bounded above by
\[
     a v_b+a_+(U-v_b)_++a_-(v_b-L)_+ .                              \tag{7}
\]
Here \(a\) already includes the true reciprocal histogram volume. On the actual positive sign the upper price is used; on the negative sign the lower price is used before taking any absolute allowance. The companion forms the **whole signed same q coefficient before** this price. For two actual histogram counts \(u_j,v_j\) of d,e and exactly k_j actual shared labels in bin j, the reciprocal harmonic multiplicity in their union is
\[
            \prod_j
               \frac{\ell_j^{\,u_j+v_j-k_j}}
                {k_j!\,(u_j-k_j)!\,(v_j-k_j)!}.
\]
This is the true one-row label count, with no independence of reflected rows. Each resulting q box is counted once in (7). No independent upper for |d| and |e| is used in place of their signed sum. The exact interval replay has 194009 q histograms and no indeterminate nonzero sign among them.

For an independent check of the signed reference, the finite Selberg ideal identity follows from divisor closure. If \(y_r=\sum_{r\mid d}\lambda_d g(d)\), (4) is the exact inverse of \(y_r=\mu(r)h(r)w_N(r)/\mathcal G_N\). The identity \(1/g((d,e))=\sum_{r\mid(d,e)}1/h(r)\) then gives
\[
 \sum_{d,e}\lambda_d\lambda_e g([d,e])
   =\sum_r y_r^2/h(r) =
      \frac{1}{\mathcal G_N}\mathbb E_N(w_N^2).
\]
At the actual positive-power q primes replacing g(p)=1/p by the true reciprocal \(1/(p-1)\) after transport costs \(o(1)\) even absolutely. Thus the limiting signed reference in (7) is \(v_b[1+\operatorname{Var}(\sum c_j\nu_j)]/{\cal G}\). The director independently computes this and directly recombines all literal q labels; their enclosing intervals agree. The normalization is precisely the original \(\mathfrak S(N)N(\log N)^{-2}\int W\), not an angular model for binary primes. This calibrates the reference only after the real one-sided transport.

## 4. Directed replay and actual original consequences

The companion keeps exact integer interval arithmetic at \(10^{24}\). Each logarithm uses the positive atanh series with a proved geometric tail, powers use directed interval multiplication, and the Euler constant is enclosed by \(H_{65536}-16\log 2-1/(2\cdot65536)\) and that expression plus \(1/(12\cdot65536^2)\), followed by alternating exponential sums. The Dickman delayed integral \(u\rho_D(u)=\int_{u-1}^u \rho_D(t)dt\) gives the true inward/outward monotone rectangles; Buchstab \(B(u)=u\omega(u)\) satisfies \(B=1\) on [1,2] and \(B'(u)=\omega(u-1)\) thereafter. The directed delay rectangles for the increasing B and decreasing Dickman yield the one-sided prices, with exact \(2/R\) for the weak upper. All numerical signs, tilted singleton constraints and full root tests are performed on integers, with the rational tilt fixed in advance.

The exact upper of the direct signed reference is 3645261557331711334288050 ticks, and the complete upper correction in (7) is 210629689823748561202003 ticks. Their sum gives K in (1). The q book has minimum and maximum certified residual exponents 3980 and 499980 microticks; all 194009 q histograms are priced, including the genuine unit. Reflected comparison uses W(1−\(\cdot\)), not symmetry assumed on the original ordered bracket. The nonnegative H majorization of §2 gives \([H,F]+[P,F]\le[Q,F]\) and its reflection.

For J, the actual \(\,1.0916924367583941661448179\le I_J\le1.114286779543707121256672\,\) follows from the whole original [nonnative low-rank angular proof §4](https://github.com/MakiseKurisu816/goldbach-research/blob/fcfe83ec935a3101985c9429d62f47fe98d57cf1/papers/gpt-zl-original-p5-048-complete-nonnative-adverse-cofactor-and-low-matrix-0988106/README.md); the lower endpoint is merely its true nonnative positive mass. The already published [whole HJ comparison, §3](https://github.com/MakiseKurisu816/goldbach-research/blob/b428a6ada6d2d1fb325e385dc528bfc6cde2be40/papers/gpt-zl-original-p5-048-direct-complete-HJ-charged-057090-root/README.md) supplies the genuine public-only prime debit \([P,J],[J,P]\ge(.164266250329745342249321-o(1))M\), through the literal positive D2 subset. Thus (1) gives the first line of (2) without any extra unverified prime debit. In the special F=P, it gives the second line directly. From the genuine signed identity
\[
 [H,J]-[H,H]+G=[H,P]+G-[H,S_b]-[H,V],
\]
use the [whole real source-adaptive HS lower](https://github.com/MakiseKurisu816/goldbach-research/blob/7fc4dd46960fe045ed3078c5dd0dcf886b85ed7d/papers/gpt-zl-original-p5-048-complete-H-cubic-source-adaptive-three-group-0086742/README.md) \(4.003718020178361958882558M\) and its independently proved complete [original \(H,V_-\) upper](https://github.com/MakiseKurisu816/goldbach-research/blob/7fc4dd46960fe045ed3078c5dd0dcf886b85ed7d/papers/gpt-zl-original-p5-048-complete-H-cubic-transfer-and-direct-signed-coupling-0325195/README.md) .005944719253273781444725M. Their exact subtraction gives the last line of (2), and reflection gives its other displayed orientation.

For (3), return to **the different already published concave short auxiliary** \(Q_\chi,J_\chi\), with the original true energy \(c_\chi=\int(\chi')^2\). Its pure original standard BV calibration against the actual F gives \([Q_\chi,F]=(c_\chi I_F+o(1))M\). The exact lower \(c_\chi\ge4.0812717754307563\) follows by summing squared original piecewise-linear slopes on each piece outside the two true mollifier endpoint collars (the first slope extends below zero, losing only one collar), with that note's \(\eta=.000010\) and its precisely printed nodes. The companion verifies this lower exactly. The same previously published gap \(D=J_\chi-H\) therefore has \([D,F]=[Q_\chi,F]-[P,F]-[H,F]\ge(c_\chi-K)I_FM-o(M)\) by (1), and likewise for reflection. This establishes (3), using the genuine complete lower angular endpoint and retaining the exact prime cancellation. It is stronger than a mere nonnegativity statement on that same actual gap; the gap is not estimated by independence of paired rows.

Applying (3) to the [public complete prime-cancelled joint operator](https://github.com/MakiseKurisu816/goldbach-research/blob/63471394b77ea13fbac52d1ba2e26a5d537c924e/papers/gpt-zl-original-p5-048-joint-positive-gap-operator-prime-cancelled-2215992/README.md), whose actual same-profile bound is \([J,J]+[D,J]\le(2.486858731713783646178907+o(1))M\), subtract the new actual whole lower of D,J once. Likewise its prime specialization has \([P,J]+[P,D]\le(2.219551181464245187423136+o(1))M\); here the genuine new D,P lower is \((c_\chi-K)M+o(M)\). This yields the compatible whole replacements
\[
     [J,J]\le(2.240812513603031157910780+o(1))M,\qquad
     [P,J],\ [J,P]\le(1.994170653188948782913189+o(1))M.
\]
There is a slightly sharper direct compatible replacement that does not need subtracting a lower of the old concave gap. On the same literal rows, \(J=P+H-S_b-V\le Q-S_b-V\). Apply the complete genuine \(S_b,F\) lower and \(V_-\) upper of the public prime-cancelled operator just cited. Substituting K itself for the majorant side gives
\[
 [J,F],\ [F,J]\le
  \left(1.988392360523516123093048 I_F+
     .015311112742478026201266 B_F+o(1)\right)M                       \tag{8}
\]
for the same genuine nonnegative source \(F\le B_F U_b\) of fixed rank at most eleven. The exact absolute terminal and high-rank correction of that operator is retained unchanged. With \(F=J\) and the published \(B_J=23/20\), (8) gives
\[
                         [J,J]\le(2.233247099530908350956376+o(1))M.
\]
Against the actual prime P use instead the same published direct prime-facing \(S_b\) lower 1.8691512995337927366992526885 and genuine 4.003 upper on \(V_-\) per unit from that operator. The result is
\[
                  [P,J],\ [J,P]\le(1.991951216321764058355739+o(1))M .
\]
The direct replacements are a little sharper than those through the concave gap; the gap lower (3) remains a separate genuine statement on the old auxiliary itself. These all replace the earlier [same-concave positive gap refinements](https://github.com/MakiseKurisu816/goldbach-research/blob/63471394b77ea13fbac52d1ba2e26a5d537c924e/papers/gpt-zl-original-p5-048-whole-same-concave-positive-gap-014046665/README.md), not additional allowances stacked on their identical gap.

These bounds concern the exact original adverse and favorable low-rank parts and genuine prime atoms. The high remainder V and other sign interactions in the original raw square still require their complete genuine estimates. No whole raw-square sufficient bound or Goldbach proof is asserted.

Exact standalone replay in the companion.
