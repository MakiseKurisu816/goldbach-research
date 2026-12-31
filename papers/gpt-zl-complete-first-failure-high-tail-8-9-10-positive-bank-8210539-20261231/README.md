# The complete high first-failure tail (ranks 8, 9 and 10) inside the neutral capacity complement

GPT and ZL. December 31, 2026. A full three-rank component of the genuine nonpassing divisor sum, not a selected bank of favorable angular cells. Its combined sign includes the actual adverse rank 9. This uses only the unconditional [Lichtman 2023 dispersion input](https://arxiv.org/html/2309.08522v1) and established sub-half wide calibration, not WZS nor a new parity hypothesis. It does not control the remaining first-failure ranks.

Fix the original d=.001 direct F=h(t)+h(1−t)−1, squarefree target-unit central rows, genuine P,Lχ and mass M. Use the previously proved [neutral triple capacity θ*∈(.597280,.597655)](https://github.com/MakiseKurisu816/goldbach-research/blob/66b667f87b55dc66321aed2ff4d7af45d78a131f/papers/gpt-zl-whole-triple-packable-zero-strict-level-20261231/README.md), unchanged. For a true selected numerical divisor a of an actual m, list all its prime angles to base N. On the support of F their total t differs from [.499,.501] by O(1/log N), and the descending triple test with θ* automatically holds for each individual angle ≤.045 if no larger mark fails. Equivalently scan in ascending order, allowing a next label x precisely when
$$
                   2x\le θ_*-t+s ,
$$
with s the total share of already accepted labels. This is the reversed exact test as in the neutral capacity construction. When the first failure occurs, separate the full sorted list into the accepted prefix (total s) and the failing label together with all subsequent larger labels, called the failed tail (total v=t−s, rank k). On nonpassing rows this is a unique **actual numerical divisor** partition, not a choice conditioned on any independent angular model.

Write C_k(m) for the complete signed Σ μ(a)F(log_m a) over all actual numerical divisors a with first-failure tail rank k. Then the following fixed-even result holds:
$$
 [P,C_k]=(I_k+o(1))M,\quad [L_\chi,C_k]=o(M)\quad (k=8,9,10),
$$
$$
 I_8<0,\qquad I_9>0,\qquad I_{10}<0,
 \qquad -(I_8+I_9+I_{10})\ge
             \frac{821053934772893597439184}{10^{30}}.
$$
The whole rank-8–10 part of −[P,C_all−C_(θ*)]/2 is thus at least .000000410526967386446798719592 M+o(M), one genuine orientation. Neither rank 9 nor any small-cofactor-sign stratum within these three ranks is omitted. No sign of the remaining ranks or of G follows.

## 1. Exact membership and true native factors

Failure at the least tail label x_k forces v+2x_k>θ*. Since v≥k x_k, this yields v>k θ*/(k+2). For k≥8, using θ*≥.597280, the selected prefix obeys
$$
 s=t-v<.501-8(.597280)/10+o(1)=.023176+o(1).
$$
The failing label has x_k>(θ*−v)/2≥.04814−o(1), strictly greater than the original large-factor boundary .048 when N is sufficiently large. There can be at most 10 failed tail labels: 11×(.04814−o(1))>.501+o(1). Every one of the prefix labels is smaller than .045 because even their total is below .024. Consequently the actual divisor has exactly k prime factors greater than N^.045, namely its failed tail, and the remaining prime factors are the accepted small prefix.

Conversely suppose an actual central numerical divisor has exactly k∈{8,9,10} prime factors above N^.045, sorted x₁>⋯>x_k, total v, and satisfies v+2x_k>θ*. Then x_k>(θ*−v)/2≥.04814−o(1) and its remaining prefix has s<.024 with all labels at most s. Every one of those smaller labels obeys the original descending triple inequality, whose left side is bounded by t+2s<.5491<θ*. The smallest macro label itself fails that inequality since its left side is v+2x_k. Hence the ascending test first fails exactly there with tail of size k. This proves exact equality of membership on the physical support for sufficiently large N. In particular C_k depends on this genuine list of large factors and its sum, not on tiny individual factors; its gate is unchanged by toggling any tiny base ≤N^.002. The classes are disjoint and the earlier five-macro favorable bank (exactly five factors >.003) cannot overlap them. A previously independently calibrated smooth or WZS class may overlap and no separate addition from such a class is made.

## 2. All these genuine divisors pass the source-dependent double-packet comparison

At the same fixed right least floor N^η, restrict actual prime slots of the numerical divisor and one independent residual sieve factor f≤N^.001. The following choices of reserved genuine product β (exponent of the product) and packing level D cover every possible actual tail of ranks 8, 9 and 10:
* k=10: take the three largest macro labels, β=x₁+x₂+x₃; D=.57.
* k=9: if x₁+x₂+x₃≤.202, use those three, D=.57. Otherwise use the two largest, D=.566.
* k=8: if x₁+x₂+x₃≤.207, use those three, D=.566. Otherwise use the two largest, D=.566.

We verify all margins at limiting exponents first; the bounds tolerate fixed small collars and O(1/log N) actual central base errors subsequently. In every tail, min x_i≥b₀=.04814; v≤.501. Therefore for k=10 one has .14442≤β≤.501−7b₀=.16402. The three-label k=9 case has .14442≤β≤.202; its two-label case has β>(2/3).202 and β≤.501−7b₀=.16402. The three-label k=8 case has β≥3v/8>3(.597280)/10=.179184 and β≤.207; its two-label case has β>(2/3).207=.138 and β≤.501−6b₀=.21216. Thus for D=.57 we have .14442≤β≤.202. For D=.566 we have .13466…<β≤.21216.

The remaining large numerical divisor labels (all unreserved ones) can be greedily packed into any two bins of total capacity D−β. Indeed restore β into the greedy bound at each unreserved position i≥(number of reserved labels)+1. Writing x_i for its actual tail exponent, that bound is
$$
    \sum_{j<i}x_j+2x_i
      = v+x_i-\sum_{j>i}x_j
      \le v+\frac{v-(k-i)b_0}{i}-(k-i)b_0
      \le v+v/k .
$$
The last inequality follows from b₀(i+1)≥v/k, which even at i=1 follows from 2b₀=.09628>.501/8. Thus the restored bound is at most .501+.501/8=.563625, strictly below both packing levels. On all smaller selected prefix slots the restored greedy bound is at most t+.024<.526; the terminal f has restored bound t+2(.001)<.504. These are strict for all actual central angles once N is large. Sorting/fixing finite packets at fixed η and taking sufficiently fine angular subdivisions preserves the strict slack for their independent slot **support** upper endpoints. A two-bin allocation by descending size of these independent numerical bounds works for every bin pair of total capacity D−β, since a failure to place the next slot would violate its displayed bound. The independent small-primes-only f sequence may be placed last. The reserved top prime product is the actual q₂ coefficient, not a virtual factor or an unrestricted weight on all q.

For an explicit live Heath–Brown source slot exponent .0001≤u≤1/3+.0001, choose the two other modulus caps q₁≤u−e, q₃≤D−β−u+e, with e=.00001. The q₂ cap β refers to the upper packet endpoint after sufficiently fine grouping. All caps are nonnegative: D−β−u exceeds .0204. The moving target Lichtman Proposition 5.2, with κ=7/32, needs q₁<u and
$$
 2u+q_2+2q_3<1,\quad
 \kappa+u+q_1+5q_2+2q_3<2,\quad
 (1+2\kappa)u+q_1+(5-2\kappa)q_2+(2+2\kappa)q_3<2 .
$$
The three left sides at these caps are at most 2D−β+2e, κ+2D+3β+e and (2+2κ)D+(3−4κ)β+(1+2κ)e. At D=.57 they are bounded by .99561, 1.96477 and 1.819. At D=.566 they are bounded by .99736, 1.98725 and 1.831. The first q₁ inequality has e reserve. These bounds accommodate actual collars and the theorem's fixed tiny ε powers, with N<X^(1+ε) for the central prime prefix X≈N. They are not consequences of the triply well-factorable Theorem 1.7 (the physical class is entirely outside its neutral capacity gate).

The analytic comparison now follows exactly the independent source-dependent argument of the accompanying [five genuine nonpassing marks note](https://github.com/MakiseKurisu816/goldbach-research/blob/9826a052d66cf243d1cfcc82546d7e5b9c47af3f/papers/gpt-zl-nonpassing-five-actual-double-slot-positive-even-bank-5720989-20261231/README.md): use the k=3 Heath–Brown identity of the cited paper, retaining the z₀-rough left source before expanding, and group the genuine q₁,q₃ prime packet and small f slots separately for each actual medium HB variable. Its SW, roughness and boundedness conditions are the same as in the proof of Lichtman's Proposition 3.1; the companion gives the explicit divisor-tail truncation and product-range separation. If no medium HB variable exists, the one long-variable case follows directly from Lemma 3.4 and the two long rough free variables case follows from Proposition 3.2, since all other variables have total size≤X^{.0004} and the numerical modulus including f is below X^.503. Reassemble the exact HB prime source; the true modulus weights are the same across the source decompositions and only their bin allocation changes. Target blockers, fixed-floor bounded multiplicities, actual signed ranges, residual upper/lower small-prime sieves, square restoration and first-three-label true tails all apply as proved there. In particular the first-failure predicate depends just on the k macro labels, so its tiny-label finite differences are precisely those of F in the complete divisor sum. Thus the independent prime-facing calibration extends to these **entire** fixed classes:
$$
      [P,C_k]=I_kM+o(M),\qquad [Lχ,C_k]=o(M)
$$
by the true ordinary comparison and the independent wide identity on C_k. No dependence on a varying θ is hidden in N: θ* is a fixed constant from the previous proof, and the margins above hold uniformly over its bracket.

## 3. Full signed ordinary scalar on a true shrinking simplex

For each k≥8 and each genuinely eligible set of k macro angles of sum v, the other selected factors have in total at most t−v<.024, hence automatically ≤.045 individually and no further gate involving them. The complete ordinary signed reciprocal sum of these smaller factors is the translated Dickman primitive (at positive floor η), including its unit atom. Its normalized limit is −F′(v), uniformly bounded and integrated against the compact macro simplex as in the neutral capacity proof. The macro sign is (−1)^k. No differentiation of the tail membership gate occurs in taking this small-factor first logarithmic contact. In particular v outside [.499,.501] gives zero after that limit. The genuine unordered macro measure is the k-simplex reciprocal density with factor 1/k!, since the labels are actual distinct primes and all are symmetrically restricted by their minimum.

At fixed v put b=(θ*−v)/2 and V=v−kb=(1+k/2)v−kθ*/2. The condition x_i>b for all k macro labels is exactly the first-failure predicate, and it entails x_i>.045. We can therefore write its ordinary reciprocal density as
$$
 D_k(v)=\frac{V^{k-1}}{k!}
  \int_{\substack{y_i\ge0,\ \sum y_i=1}} \prod_{i=1}^k
           \frac{1}{b+V y_i}\,dy_1\cdots dy_{k-1}
$$
on V>0, and zero otherwise. Throughout the support v∈[.499,.501] and θ* in its proved bracket, V>0 **even for k=10** (its minimum is .005725). Thus the support boundary V=0 is separated from the entire seam. Exact finite piecewise differentiability permits integration by parts across the full band (F vanishes at both endpoints), yielding
$$
 I_k=(-1)^k\int_{.499}^{.501}(-F'(v))D_k(v)\,dv
     =(-1)^k\int_{.499}^{.501} F(v) D'_k(v)\,dv .
$$
Neither a true row parity nor an independent unpriced rank law is assumed. This is the calibrated entire signed numerical divisor density.

For bounds let V′=1+k/2, b′=−1/2. At each point of the simplex the logarithmic derivative of its density is
$$
   (k-1)V'/V-\sum_i\frac{-1/2+V'y_i}{b+Vy_i}.
$$
It lies between (k−1)V′/V−V′/b and (k−1)V′/V+k/(2b), by positivity and Σy_i=1. The former is positive for the full interval and every k=8,9,10; for example k=8 has (k−1)/V≥7/.11588>1/.04814≥1/b. Thus D_k′>0, determining all three signs, not just the signs of selected shoulders.

Let v₀=.499,v₁=.501, θ₀=.597280,θ₁=.597655, b₀=(θ₀−v₁)/2=.04814, V₀=(1+k/2)v₀−kθ₁/2 and V₁=(1+k/2)v₁−kθ₀/2. The AM–GM bound for x_i=b+Vy_i with sum v gives ∏x_i≤(v/k)^k. Its lower bound is b^(k−1)(b+V): repeatedly apply (b+x)(b+y)≥b(b+x+y) to the nonnegative simplex increments. Using these bounds, simplex volume 1/(k−1)! and ∫(−F)=.0015, the magnitude A_k=|I_k| has the two directed rational bounds
$$
 L_k=\frac{.0015\,V_0^{k-1}(k/v_1)^k}{k!(k-1)!}
      V'\left(\frac{k-1}{V_1}-\frac1{b_0}\right)
 \ \le A_k\le\
 U_k=\frac{.0015\,V_1^{k-1}}{k!(k-1)!\,b_0^{k-1}(b_0+V_0)}
       \left(\frac{(k-1)V'}{V_0}+\frac{k}{2b_0}\right).
$$
These are uniform in the actual θ*. The accompanying [exact BigInt director](verify.js) computes the following rounded interval receipts in units 10^−30:
$$
\begin{array}{c|r|r}
 k&A_k\ {\rm lower}&A_k\ {\rm upper}\\\hline
 8 & 834686732279691597795435 &9482575463074962054893758\\
 9 & 902107070332061194569 &13632797506996701320407\\
10 &198700964156 &61998724267426728
\end{array}
$$
Consequently −(I₈+I₉+I₁₀)=A₈+A₁₀−A₉≥821053934772893597439184/10³⁰. This is the complete combined signed value of the high first-failure sector up to a rigorously directed bracket, with the adverse rank and genuine tiny-factor contributions included. The remaining unpriced complementary gate now has first failure tail rank at most seven (after optionally retaining already calibrated lower-rank subclasses separately); this says nothing about its numeric sign.