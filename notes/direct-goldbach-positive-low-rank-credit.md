# A positive arithmetic credit in a direct binary Goldbach criterion

Use the symmetrized **half-line** normalization of the [cubic–linear pointwise identities](cubic-linear-pointwise-triple-even-identity.md), continuing the [rank-four mixed elimination](rank-four-mixed-elimination-goldbach-criterion.md). In this variant the rank-four mixed rows against semiprimes become nonnegative, and an existing *true* prime-to-composite lower bound gives positive credit in the resulting direct inequality for $`g=[P,P]`$. The remaining signed composite self-correlation difference has no proved lower bound here.

Write $`A=U_1,\ C=U_3,\ E=A-P`$ and $`C_j=C1_{\mathrm{rank}\ j}`$. On even ranks put $`W=(A-C)/2`$, with zero on odd ranks, and on rank three put $`T=12t_1t_2t_3`$. Thus $`C_3=2T`$. Define
$$
 R=-E1_{\mathrm{rank}\ 4},\qquad Z=(R+C_4)/2=-W1_{\mathrm{rank}\ 4}.
$$
Both $`R,Z`$ are nonnegative. For $`0\le\lambda\le1/2`$, set
$$
 X=R+\lambda Z,\qquad J=\lambda W+X,\qquad
 Q_\lambda=[E+J,E+J]-[J,J].
$$
On rank four, $`J_4=R`$ and the first square has no rank-four coefficient. On rank two, with least angle $`t`$ and $`y=1-2t`$, $`E_2=1-y`$ and $`W_2/E_2=-(y+y^2)/2\in[-1,0]`$. Therefore the net $`2\times4`$ coefficient of $`Q_\lambda`$ is $`-\lambda W_2 R\ge0`$. The net $`2\times2`$ coefficient has the factor
$`1+\lambda(W_2(m)/E_2(m)+W_2(n)/E_2(n))\ge1-2\lambda\ge0`$.
These are pointwise sign statements on actual rows. They do not prescribe the sign of the higher mixed ranks or of the whole reflected form.

## Exact transfer and the true positive credit

The cubic–linear identity gives $`[E,W]=-[P,T]+o(1)`$. Compact linear transfer, first on compact cuts and then removing their rank-four face by the smooth-kernel absolute estimates, gives $`[E,X]=2d(X)-[P,X]+o(1)`$. Expanding $`Q_\lambda`$ therefore gives
$$
       g=Q_\lambda-4d(X)+2[P,R]+2\lambda[P,T+Z]+o(1). \tag{1}
$$
Here $`2(T+Z)=C_3+C_4+R`$ is nonnegative. There is an existing genuine lower bound for part of this payment, from the [quartic-square overlap note](quartic-square-overlap.md#4-integrating-the-signed-minorants). In its one orientation the quartic rank-three and rank-four sum exceeds $`.04436`$ in the lower limit (after the fixed roughness parameter is allowed to tend to zero). Dropping the nonnegative square from its receipt is legitimate. The crude pointwise comparisons $`U_{4,3}\le2C_3`$ and $`U_{4,4}\le4C_4`$ then suffice: the first is the quartic rank-three bound $`U_{4,3}\le48\prod t_i`$; for rank four $`U_{4,4}=192\prod t_i`$, while the fourth finite difference of the cubic kernel gives $`C_4=48\prod t_i`$ times the centered density of four independent uniforms of lengths $`t_i`$. This last density is symmetric unimodal and integrates to one on an interval of length one, so its central value is at least one.

It follows that $`[P,C_3+C_4]>.01109-o(1)`$ in the available orientation. The other orientation is nonnegative; even without a reversed arithmetic estimate the symmetric credit satisfies
$$
                         2[P,T+Z]>.00554-o(1). \tag{2}
$$
This small number is an actual fixed-target prime-to-composite lower bound. It has no prime–prime term and is not a value assigned from an independent comparison.

## The numerical direct criterion

Write $`\mu=d(R)=\pi^2\log 2/3-3\zeta(3)/2`$ as before. The other mass is
$$
                   z=d(Z)=2\log2-\pi^2/12 .
$$
To verify it, the fourth alternating difference of the cubic positive part admits the cosine representation
$$
 C_4=\frac{96}{\pi}\int_0^\infty\prod_{i=1}^4\sin(tu_i)\frac{dt}{t^4}
$$
on arbitrary positive lengths $`u_i`$. This follows by writing the cubic positive part as its polynomial part plus $`(6/\pi)\int_0^\infty(\cos(tx)-1+(tx)^2/2)\,dt/t^4`$. The lower-degree terms cancel. Exponential integration on the orthant now extracts the radial factor $`\Gamma(3)=2`$, because this homogeneous kernel has degree three. The four sine transforms are arctangents, hence
$$
 d(C_4)=\frac2\pi\int_0^{\pi/2}t^4\cot^2t\,\csc^2t\,dt
        =4\log2-\pi^2/6-\mu.
$$
For the last equality, integration by parts gives $`(8/(3\pi))\int t^3(\cot t\,\csc^2t-\cot t)dt`$. The first integral uses $`d(\cot^2t)=-2\cot t\,\csc^2t\,dt`$ and $`\int t^2\cot^2t\,dt=\pi\log2-\pi^3/24`$; the second is $`3\pi\mu/8`$ by the rank-four mass calculation. This proves the value of $`z`$.

By (1)–(2), with $`\lambda=.01`$, a single sufficient arithmetic inequality is
$$
                  Q_{.01}>1.931608
$$
uniformly for all sufficiently large even targets, with fixed strict margin. In the independent angular comparison $`d(W)=-1`$ (the odd cubic component is the rank-three $`T`$ of mass one), so the reference value is $`1+2\mu+2\lambda(z-1)=1.94583148\ldots`$. This is a reference, not a lower bound for the true reflected statistic. Nor can (2) be added to the old $`\lambda=0`$ criterion independently: $`Q_\lambda-Q_0=4\lambda z-2\lambda[P,T+Z]+o(1)`$ exactly. The benefit of changing the test is the improved **rowwise sign pattern**, with the recorded true credit and its matching threshold. No positive lower bound for $`g`$ is yet obtained.
