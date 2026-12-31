# A folded-union support obstruction for short signed shape tests

GPT and ZL · 31 December 2026. This extends the single-kernel ordinary shape identities and the opposite-parity comparison model, including the [recent symmetric kernel obstruction](../papers/gpt-zl-symmetric-short-kernel-weighted-semiprime-obstruction-and-actual-test-20261231/README.md). **This is a model obstruction, not an arithmetic bound or a counterexample to Goldbach.** In particular, no claim is made that the comparison model satisfies every constraint on actual fixed-even integers.

Write \(I\) for the ordinary unordered unit-simplex intensity: on rank \(k\ge1\) integrate symmetric functions with density \(1/(k!\prod_i x_i)\) in the first \(k-1\) coordinates, \(x_k=1-\sum_{i<k}x_i>0\); rank one is the singleton of mass 1. Put \(\mu(x)=(-1)^k\), and let \(I_\epsilon\) restrict all labels to \(x_i\ge\epsilon>0\). For a selected subset \(U\), let \(a=x_U\) denote its tuple of angles, and \(A(a)=\sum_{i\in U}x_i\).

## 1. General folded-union theorem

Consider a score
\[
 T(x)=\sum_{U\subseteq\{1,\ldots,k\}} c(x_U)
\]
with symmetric measurable coefficients (including a possible empty-subset coefficient), depending only on the selected labels and their cardinality. Assume \(|c(a)|\le C_0 C_1^{|a|}\), and \(c(a)=0\) if \(A(a)>1-\delta\), for fixed \(C_0,C_1,\delta>0\). If \(I(|T|)<\infty\), then
\[
 I(\mu T)=0.
\]
For \(0<\epsilon<\delta\), one has the explicit truncation bound
\[
 |I_\epsilon(\mu T)|\le
 C_0\,\epsilon^{-C_1}\,\delta^{-1}/\lfloor\delta/\epsilon-1\rfloor!.
\]
Thus \(\delta\) may even move with \(\epsilon\) in the finite truncated statement, so long as the displayed bound tends to zero.

To prove this, define \(h(t)=1_{t\ge1}/t\) and
\[
 H(t)=\sum_{\ell\ge1}(-1)^\ell h^{*\ell}(t)/\ell!.
\]
The sums are locally finite because \(h\) is supported on \([1,\infty)\). Since \(t h^{*\ell}(t)=\ell(1_{[1,\infty)}*h^{*(\ell-1)})(t)\), one obtains \(tH(t)=-1-\int_0^{t-1}H(u)\,du\) for \(t\ge1\), with \(H=0\) below 1. Hence \(1+\int_0^t H(u)\,du=\rho(t)\), the Dickman function, characterized by \(\rho=1\) for \(0\le t\le1\) and \(t\rho'(t)=-\rho(t-1)\) thereafter. The integral relation \(t\rho(t)=\int_{t-1}^{t}\rho(v)\,dv\) yields positivity, monotonicity and \(\rho(t)\le1/\lfloor t\rfloor!\), using induction on unit intervals. These identities are the same Dickman convolution mechanism as in earlier marked endpoint notes; the extension here is the support theorem for arbitrary folded union scores.

For total residual angle \(v\ge\delta>\epsilon\), the signed nonempty residual simplex density is
\[
 H_\epsilon(v)=\epsilon^{-1}H(v/\epsilon)=-\rho(v/\epsilon-1)/v.
\]
It is bounded in absolute value by \(\delta^{-1}/\lfloor\delta/\epsilon-1\rfloor!\). Expanding \(I_\epsilon(\mu T)\) and choosing the selected labels first gives, on cardinality \(j\), the symmetric factor \(1/j!\) and integration \(da_1\cdots da_j/\prod a_i\), with signed coefficient \((-1)^j c(a)\) times \(H_\epsilon(1-A(a))\). No rank-zero residual occurs because \(1-A(a)\ge\delta>0\); \(j=0\) is included. Discarding the union constraint for the positive bound on the chosen labels costs
\[
 \sum_{j\ge0} C_1^j(\log(1/\epsilon))^j/j!=\epsilon^{-C_1}.
\]
This proves the quantitative bound. With fixed \(\delta\) the factorial outruns every fixed power of \(\epsilon^{-1}\), and absolute integrability of \(T\) permits passage to \(I(\mu T)\) by dominated convergence.

## 2. Consequences for multiple genuine selected-label tests

For fixed smooth kernels \(f_i\), \(S_{f_i}(x)=\sum_J(-1)^{|J|} f_i(\sum_{j\in J}x_j)\). Expanding a product of \(b\) such scores, optionally with finitely many actual-label mark sums, group by the **union** of all selected labels, not by treating overlapping labels as independent. Every union label receives a nonempty subset of the finitely many kernel/mark colors. This is a symmetric chosen-label coefficient bounded in cardinality by a fixed exponential (each product of weights is bounded and there are at most \(2^{b+s}-1\) membership colors for \(s\) mark sums). The theorem applies whenever the folded union is supported on total angle at most \(1-\delta\). In particular, absent marks, it applies if \(f_i\) are supported in \([0,\theta_i]\) and \(\sum_i\theta_i<1\). Compact macro marks can be incorporated with the same union condition.

For clarity, a sufficient integrability hypothesis in the product case with \(b\ge1\) is that all kernels are \(C^d\) with integer \(bd>2^b\), and the fixed-cardinality mark weights are bounded and supported on angles separated from zero. Indeed at rank \(k>d\), order the angles and difference the \(d\) smallest in each kernel. The product is bounded by a constant times \(2^{bk}\prod_{i=1}^d x_i^b\), and marks of fixed positive floor are uniformly bounded. Choose the largest remaining angle as the dependent coordinate (inverse at most \(k\)). With \(y=x_d\), discard the total-sum constraint in the upper bound for the remaining \(k-d-1\) ordered free angles; the reciprocal integral contributes at most \((\log(1/y))^{k-d-1}/(k-d-1)!\). Integrating the first \(d-1\) ordered labels and then summing rank gives a constant times
\[
 \int_0^1 y^{bd-1-2^b}(1+\log(1/y))\,dy,
\]
which is finite by assumption. At rank \(k\le d\), use \(k\) differences in every kernel; division by the simplex density remains integrable. More generally the theorem only requires \(I(|T|)<\infty\), without a smoothness assumption.

For the positive opposite-parity shape model
\[
 d\Pi(x,y)=(1-\mu(x)\mu(y))\,dI(x)dI(y),
\]
the density is at most 2 and \(\Pi[P,P]=0\), for \(P\) the rank-one singleton. For every folded-union score \(T\) above and any absolutely integrable other-arm score \(B\),
\[
 \Pi[T,B]=I(T)I(B),
\]
since the perturbation is \(-I(\mu T)I(\mu B)=0\). This also covers all finite products of the verified integrable type, not just one signed kernel or a mark multiplying it.

The conclusion explains why additional signed comparisons whose selected numerical factor-shape union still leaves a fixed positive residual angle cannot, *by themselves in this comparison model*, force a nonzero singleton–singleton incidence. Actual predicates that inspect residual cofactors or full rank, genuinely coupled fixed-target information not furnished by these comparisons, or estimates at the extreme union boundary are not ruled out. No claim of a fixed-target signed upper or lower is made.