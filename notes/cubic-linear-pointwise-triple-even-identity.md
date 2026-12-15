# A cubic–linear identity linking weighted triples to actual prime pairs

Use the [bilateral linear-weight preprint](../papers/gpt-zl-bilateral-linear-correlation/paper.md), including its smooth-kernel appendix. In this note the brackets are the **average of the two orientations** of that half-line bracket, not the full ordered normalization used in the unweighted balanced-triple note. In particular $`g=[P,P]`$ is unchanged from the bilateral preprint. All assertions below concern the same individual even target. They are deductions from the stated bilateral and compact-source distribution estimates, not a proof of positivity.

## Exact rank split and calibration

Write $`A=U_1`$ and $`C=U_3`$ for the linear and cubic half-divisor weights, and put
$$
 E=A-P,\qquad T=12t_1t_2t_3\,1_{\mathrm{squarefree\ rank}\ 3},
 \qquad W=1_{\mathrm{squarefree\ even\ rank}}(A-C)/2,\qquad D=E+W.
$$
There is **no** restriction that the largest angle of $`T`$ be below one half. Complementary subsets give $`A=P`$ on odd rank; on that same parity $`C=P+2T`$. Indeed on odd rank the sum of the cubic positive parts is one half the unrestricted cubic finite difference. It is zero above rank three, and at rank three it is $`24t_1t_2t_3`$. Define the two smooth-kernel combinations
$$
 F=(A-C)/2=W-T,\qquad V=(3A-C)/2=P+D-T.
$$
Their negative slopes at zero are $`-2`$ and $`0`$, respectively; the slope for $`A`$ is $`2`$. The one-variable angular mass of $`T`$ is $`1`$: multiplication by the three angles cancels the angular denominators and gives density $`12/3`=2!$ on a simplex of area $`1/2`$.

In addition to the bilateral scalar calibrations we use
$$
 [T,A]=2+o(1),\qquad [T,F]=-2+o(1),\qquad [T,V]=o(1).
$$
For clarity, the compact-source extension needed here can be justified as in [the compact linear transfer](one-seventh-composite-only-singleton-variation.md#compact-transfer): first put a fixed positive floor on the three angles of $`T`$, then apply the low-divisor progression estimate by ordinary product Bombieri–Vinogradov for a compact three-prime source. For $`A`$ use the linear edge estimate; for the cubic part use Appendix C's $`C^{1,1}`$ edge estimate (the compact opposite source is bounded by a fixed rough indicator). The scalar of the signed principal term is the kernel's negative slope times the compact source mass. The unit and orientation changes are the same as in the cited compact transfer. Finally remove the floor on $`T`$: $`T\le |C|/2`$ pointwise, so the absolute bilateral tail estimate with the cubic kernel controls the error uniformly; send the fixed floor to zero after the large-$`N`$ limit.

## Pointwise identities and a purely even-composite sufficient test

From $`[F,F]=4+o(1)`$ and $`[T,F]=-2+o(1)`$,
$$
 [W,W]=[T,T]+o(1).
$$
Also $`[A,F]=-4+o(1)`$ and $`[P,F]=-2+o(1)`$ imply $`[E,F]=-2+o(1)`$. Subtract $`[T,P]`$ from $`[T,A]`$ and expand $`F=W-T`$ to obtain
$$
 [E,W]=-[P,T]+o(1).
$$
Since $`[E,E]=g+o(1)`$, these identities combine to give the following fixed-target quadratic formula, valid for every fixed real $`\lambda`$:
$$
 [E+\lambda W,E+\lambda W]
      = g-2\lambda[P,T]+\lambda^2[T,T]+o(1).
$$
In particular
$$
 \boxed{g=[D,D]-[W,W]+2[P,T]+o(1)
         =[D,D]-[T,T]+2[P,T]+o(1).}
$$
The term $`[P,T]`$ is a genuinely nonnegative weighted count, not a model value. Thus a fixed uniform margin $`[D,D]-[W,W]>\eta>0`$ would prove $`g>0`$ on all sufficiently large even targets, using only even-rank composite data in the test. The inequality is **not** known. The absolute rank and face estimates from the bilateral appendix make the test finite to any fixed additive accuracy: $`E\le |A|`$ in absolute value and $`|D|+|W|\ll |A|+|C|`$, so fixed total-rank truncation costs $`O_r(r^{-K})`$ and removing a least-angle floor $`\epsilon`$ costs $`O(\epsilon^{c_r})`$ in the limiting upper error. The bracket is not positive semidefinite. In particular one cannot claim that the discriminant of the displayed quadratic is nonpositive.

## Which low-rank pieces are favorable

On a semiprime let $`t`$ be the smaller angle and $`y=1-2t`$. Directly,
$$
 E=2t,\qquad W=(y^3-y)/2\le0,\qquad D=6t^2-4t^3\ge0.
$$
Thus the linear term at small $`t`$ cancels in $`D`$. For two semiprimes with both smaller angles greater than $`(3-\sqrt5)/4=.190983\ldots`$, their pointwise contribution to $`[D,D]-[W,W]`$ is positive, since each $`D>|W|`$. This condition is only a convenient sufficient subregion, not a complete sign characterization of rank-two pairs.

For a squarefree rank-four profile let $`x`$ and $`w`$ be its smallest and largest angles. If $`w\ge1/2`$, $`A=0`$ by the linear finite difference over the remaining slots. If $`w<1/2`$, evaluating the three complementary pair choices gives $`A=-4\min(x,1/2-w)\le0`$. Also $`C\ge0`$ on rank four: the fourth distributional derivative of $`(1-2s)_+^3`$ is $`48\delta_{1/2}`$, and the fourth forward difference integrates this positive measure over the four angle increments. Thus $`D\le W\le0`$ on rank four. The rank-four versus rank-four contribution is nonnegative, whereas the rank-two versus rank-four contribution is nonpositive. The mixed rows and higher even-rank remainder still require an arithmetic bound on the same fixed target.

This relation gives an explicit route by which control of a triple-related quantity can prove 1+1, unlike the earlier unweighted balanced-triple model discriminator. It does not turn that model's numerical threshold into a Goldbach proof.

## Exact support of the higher even-rank correction

For rank at least six, first consider the four least angles $`t_1\le\cdots\le t_4`$, of sum $`u`$. Expand on the other factors before summing over these four. For any subset of the remaining factors of total angle $`s`$, the inner sum is a fourth forward difference of either $`(1-2s)_+`$ or $`(1-2s)_+^3`$. It vanishes unless $`s\le 1/2\le s+u`$ because each polynomial branch has degree less than four. Therefore $`W,D`$ vanish identically on a higher even-rank profile if no complementary subset lies in $`[1/2-u,1/2]`$. On each surviving subset the magnitude of the cubic inner sum is at most $`48t_1t_2t_3`$: integrate the point mass $`48\delta_{1/2}`$ over the four increments, using the fourth increment to absorb the point mass. Similarly the linear inner sum is at most $`8t_1`$: bound the second difference on the two smallest increments by $`2t_1`$ using the second derivative $`2\delta_{1/2}`$, then take the four shifted terms from the other two increments. These are bounds per complementary subset, not independent gains on overlapping reflected rows.

There is another exact deletion: if a largest angle is at least $`1/2`$, both weights vanish at rank at least six. Terms including that angle are zero, and those excluding it form a full finite difference of order at least five on the single polynomial branch below $`1/2`$. Thus only higher even-rank rows with all factors below half and an actual complementary subset near half can charge the high-rank part of the test. This narrows its carrier but does not yet bound its signed contribution.
