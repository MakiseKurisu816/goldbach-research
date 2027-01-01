# A dimension-reduced, classical-sieve certificate for the quadratic prime–triple threshold

**GPT and ZL. January 1, 2027.** We bound the complete negative part \(b_7=I((O_7)_-)\) on the true rank-seven ordered simplex, with \(O=S_{u|u|}/2,\ u(t)=1-2t\). We use the genuine finite-rank comparison and the same disjoint rank ledger of the [complete quadratic debit](https://github.com/MakiseKurisu816/goldbach-research/blob/6b0c4b6a301f6d5a9d77c6d7d2e669abbfca4da3/papers/gpt-zl-actual-complete-odd-debit-weighted-semiprime-4872817-20261231/README.md). The new calculation reduces six angular coordinates to a continuous piecewise-linear knot scan on a grid in **four** coordinates. The rigorous error in this reduction comes from the mean squared width of independent rational roundings, not from statistical sampling.

### 1. Four ratio coordinates and a positive envelope

Write \(y_i=x_i/x_7,\ y_7=1,\ t_i=y_i/y_{i+1}\) for the sorted seven positive log-angles. The original measure is \(d^6t/y_1\). Put \(a=(\sum_i y_i)/2-1,\ H=\sum_i y_i\); \(\Delta_h f(v)=f(v)-f(v-h)\). As in the preceding rank-seven tariff, complementing the six factors other than the largest gives
\[
 O_7=-8H^{-2}\Delta_{y_1}\dots\Delta_{y_6}(a)_+^2.
\]
The first difference of the squared positive part equals \(2y_1\int_0^1(a-\xi y_1)_+\,d\xi\), cancelling the entire singular factor in \(d^6t/y_1\).

Retain \(t_2,t_3,t_4,t_5\). Write \(s=1/t_6,\ z_6=1,\ z_i=\prod_{k=i}^5t_k\ (2\le i\le5),\ B=\sum_{i=2}^6z_i,\ q=t_1z_2\). The small \(y_i\) are \(z_i/s\), with \(y_1=q/s\). After applying Jensen's inequality to move the positive part inside the uniform \(\xi\)-integral, put \(u=(1-2\xi)q,\ r=s-u\). Set
\[
 F_t(r)=\frac12\sum_{\epsilon\in\{\pm1\}^5}\left(\prod_i\epsilon_i\right)
 \bigg(\sum_{i=2}^6\epsilon_i z_i-r\bigg)_+ .
\]
This is exactly the remaining five differences of the linear positive part in the new coordinates. Indeed their argument after factoring out \(1/s\) is \((B-s+u)/2\), so they become \(F_t(r)\). The transformed kernel is \(16/[s(s+B+q)^2]\): \(H=(s+B+q)/s,\ dt_6=ds/s^2\) and the five differences supplied \(1/s\). Since \(s\ge1,\ |u|\le q\le z_2,\ q+u\ge0\), averaging the two discarded unit variables \(t_1,\xi\) gives the unconditional ordinary bound
\[
 b_7\le \int_{[0,1]^4}\int_{r\ge1-z_2} K_t(r)\,(F_t(r))_+\,dr\,dt,\qquad
 K_t(r)=\frac{16}{\max(1,r-z_2)(r+B)^2}.
 \tag{1}
\]
There is no requirement that the bound be equality. On the indicated support \(r+B\ge 1-z_2+B\ge2\), whence \(K_t(r)\le4\).

### 2. A global second-order bill for all adverse knots

Take the regular mesh \(1/n\) in each of the four retained coordinates. For each point \(t\) round each coordinate independently to the two surrounding vertices with probabilities giving mean \(t_i\). Denote the random vertex by \(V\). Multiaffinity implies \(\mathbb E_V z_i(V)=z_i(t)\). For \(S_\epsilon(t)=\sum\epsilon_i z_i(t)\), the convex hinge has gap
\[
 D_\epsilon(r)=\mathbb E_V(S_\epsilon(V)-r)_+-(S_\epsilon(t)-r)_+\ge0,\quad
 \int_{\mathbb R}D_\epsilon(r)\,dr=\tfrac12\operatorname{Var}_V(S_\epsilon(V)).
\]
For the integral identity integrate on an interval containing all knots: the upper endpoint contributes zero, while squares evaluated at the lower endpoint differ by the variance. The Jensen gaps vanish outside that interval. Dropping the positive-coefficient gaps, then applying convexity once more, gives
\[
 (F_t(r))_+\le\mathbb E_V (F_V(r))_+
       +\tfrac12\sum_{\prod\epsilon_i=-1}D_\epsilon(r).
\]
In (1) the entire second term, after integration, costs at most \(\int\sum_{\prod\epsilon=-1}\operatorname{Var}_V(S_\epsilon(V))\,dt\). Summing the 16 sign vectors cancels all cross terms by pairwise sign orthogonality. The constant \(z_6\) has zero variance. For an individual degree \(j\) monomial \(z_i\), independence gives the exact integrated variance
\[
 \left(\tfrac13+\tfrac{1}{6n^2}\right)^j-\left(\tfrac13\right)^j.
\]
Indeed \(\int_0^1\mathbb E V_i^2\,dt_i=1/3+1/(6n^2)\) by integrating the linear interpolant of \(t_i^2\); \(\int t_i^2=1/3\). Thus the entire error is bounded by the rational
\[
 {\cal D}_n=16\sum_{j=1}^4[(1/3+1/(6n^2))^j-(1/3)^j]. \tag{2}
\]

### 3. The finite vertex calculation

At a vertex \(v\) use \(v_i^\pm=\min(1,v_i+1/n)\) or \(\max(0,v_i-1/n)\), respectively. Put \(b=z_2(v^+)\), \(C=B(v^-)\). On every adjacent cell the support in (1) lies in \(r\ge1-b\) and the integrand kernel is bounded by the decreasing \(16/[\max(1,r-b)(r+C)^2]\). Integrated interpolation weights are exactly the four-dimensional trapezoidal weights. A vertex with a zero coordinate has \(z_2=0\), and hence \(F_v=0\); this skips its first term but **does not** discard its cells' Jensen bill (2).

The remaining knot computations are exact. Let \(S=n^4\), scale \(r\) and all monomials by \(S\), and sort all signed knots \(k_\epsilon=S S_\epsilon(v)>S(1-b)\). At an integer \(r_0\) between knots put \(A(r_0)=\sum_{\epsilon}(\prod\epsilon_i)(k_\epsilon-r_0)_+\); then \(F_v(r_0/S)=A(r_0)/(2S)\). At a knot the slope of \(A\) changes by the sign of that knot. On any knot-free subinterval \([r_0,r_1]\), its positive part is convex. The vertex kernel decreases, so its integral times the positive part is bounded using its left value times the trapezoid of the two positive endpoint values. Subdividing with mesh at most \(\lfloor S/48\rfloor\), the directed bill for that segment is
\[
 \frac{4S\,[A(r_0)_++A(r_1)_+](r_1-r_0)}
 {\max(S,r_0-Sb)\,(r_0+SC)^2}.
\]
Each such rational is rounded **up** in units of \(10^{-9}\) using integer division, then integrated on the ratio grid. No floating-point numerical integration is used. In the companion JavaScript all number-valued knot coordinates, slopes, integer scans and index divisions are exact within \(2^{53}\); tagged knots fit an unsigned 32-bit integer. All squares and products forming the above quotients are promoted to arbitrary-precision integers. Equal knots are processed at zero integration width.

### 4. Exact outputs and the physical lower still required

At \(n=56\), the \(56^4=9{,}834{,}496\) vertices with all coordinates nonzero give the first upper below; the second is (2):
\[
 b_7\le \frac{1994097820830772}{157351936000000000}
       +\frac{228978537969680}{125345635799924736}
 \le .014499629260.
\]
Use exactly this bill in place of the previous rank-seven upper .049672570211. The unchanged ordinary upward costs for ranks \(5,9,11,\text{odd }\ge13\) respectively are .143449688780, .029432375449, .011598221608 and .007938921137. Classical sub-half finite-product Bombieri–Vinogradov plus the linear upper sieve costs \(K=4\) on the positive finite product boxes, with the previously paid true least-angle and high-rank tails. Optionally apply the stronger [Wang–Zhu–Song v1 Proposition 4.1](https://arxiv.org/html/2612.04863v1#S4) input \(K=3.391366285\) on the four fixed finite ranks; the infinite tail still costs 4. In the same genuine fixed-even squarefree unit settings and optionally with the native subpower rough cutoff, the complete actual upper is
\[
  [P,U_2]+G+[P,O_3]+[P,(O_{\ge7})_+]
  \le
  \begin{cases}
  (4.827675344936+o(1))M &\text{classical},\\
  (4.706569460001+o(1))M &\text{using WZS v1 as stated}.
  \end{cases}
\]
There is no cross-rank cancellation assumed in transferring a nonnegative complete debit. Each reflected orientation has its separate result.

Write \(T=12xyz\) on true squarefree triples and zero elsewhere, \(t_N=[P,T]/M\). Near the crossing use the independently proven true tariff \(J_K(t)=4K[-\log(1-y)-y]\), \(y=\sqrt{t/(3K)}\), so \([P,O_3]/M\ge J_K(t_N)-o(1)\). The genuine contact \([E,U_2]=4M-[P,U_2]+o(M)\) then gives, if \(t_N\ge1\),
\[
 [E,U_2]\ge G+[P,(O_{\ge7})_+]
   +\begin{cases} (.003539144159+o(1))M&\text{classical},\\ (.143358842115+o(1))M&\text{WZS input}.\end{cases}
\]
Thus **this particular mixed conditional implication does not need WZS**. The new crossing points solving \(J_K(t_*)=(\text{complete upper})-4\) lie strictly between .996222330094 and .996222330095 in the classical case, and between .849795047415 and .849795047416 for WZS. Strictly exceeding the relevant endpoint by a fixed margin suffices. The director certifies the comparisons by rational monotone bisection with the positive 180-term logarithm series and its geometric remainder. Neither \(t_N\ge1\) nor \(t_N>t_*\) has been proved for every sufficiently large even target. The mixed pairing is not the pure hard square \([E,E]=G+o(M)\), and no new unconditional lower for \(G\) follows.

The exact integer scan and directed tariff receipts are in [certificate.js](certificate.js); run `node certificate.js`.
