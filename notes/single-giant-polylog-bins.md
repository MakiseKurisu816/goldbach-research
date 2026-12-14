# Absolute profiles at polylogarithmic resolution in the giant prime

This short addendum to [LW](single-giant-label-two-windows.md) addresses the resolution allowed in its (1). It uses the same [FLSG](full-label-small-giant.md) and [GPF](giant-prime-fold.md) proof inputs and order of limits. Nothing is asserted for arbitrary phases of the giant prime.

## 1. A maximum with absolute values on the bins

Take exactly \(G,X_{s,b},\pi_{s,b},c_{G,N},\tau(s),t_b,\mathcal B,L,\rho,\sigma,\eta\) and all labels of LW §1. For any fixed \(A_0>0\),
\[
  \boxed{\displaystyle
    \sum_s \tau(s)\sup_{\mathcal P_s}
       \sum_{I\in\mathcal P_s}
       \left|\sum_{\substack{b\in\mathcal B\\t_b\in I}}
          \left(X_{s,b}(G)-c_{G,N}\pi_{s,b}\right)\right|
                          \ll_{\rm ls}\eta^{.99}.}                     \tag{1}
\]
The supremum is over at most \(L^{A_0}\) **pairwise disjoint** intervals of the t axis, different lists allowed at different actual s. In particular, one may cover every dyadic b interval by consecutive bins of relative length \(L^{-A_1}\) (truncating the last) on using \(A_0>A_1+1\). The same estimate holds with an arbitrary prescribed partition of that size at each s and a supremum over one subinterval per bin. This is a total error over the bins, not a relative estimate on every tiny bin.

## 2. Separating three variation costs

In LW (2) the new test is
\[
  v_s(b)=\tau(s)\sum_{I\in\mathcal P_s}\theta_{s,I}1_{t_b\in I},
                         \qquad |\theta_{s,I}|\le1.
\]
It has supremum at most \(\tau(s)\), but variation \(O(L^{A_0}\tau(s))\). With exactly the notation and change of variables of LW §2, define
\(M_h=(\rho/\sigma)3^{\omega(h)}\) on the admissible h's. The separate inequalities are
\[
     \sup_b|U_h(b)|\ll M_h,\qquad
     \operatorname{Var}U_h\ll L^{A_0}M_h .                           \tag{2}
\]
The **sum over s** of the individual suprema (respectively, variations) enjoys the same first (respectively, second) bound. For the supremum this uses disjointness at fixed s *before* taking absolute values and the \(\sum_{s_1\mid h}2^{\omega(s_1)}\) calculation in LW (3). We verify why the logarithm in (2) costs nothing on the right of (1).

1. Neither the true-band errors nor the ordinary small projection nor the pure walls of GPF §3 use variation in b. On a real elementary wall the LS estimate varies the least prime of the measured argument r, **not** b, and \(U_h(b)\) remains a modulus coefficient. Keep its supremum as a function of b even when taking absolute values. On the genuine b band in the direct estimates the bound on the whole harmonic mass remains \(O_{\rm ls}(\chi)\), \(\chi=\rho\log^2(1/\eta)+(2K+4)\sigma\), in LW notation. Do not add estimates on \(L^{A_0}\) overlapping majorants. Hence FLSG (6), with its exponent .99175 before logarithms in \(1/\eta\), is unchanged.
2. For the smooth giant release in GPF §5 the grid is on \(v\) in the product \(d'v\). At fixed \(h,d'\) freezing the changed multiplier costs in reciprocal mass
\[
      O\big((L^{-T_1}+1/V)L^{A_0}M_h\big),\qquad v\asymp V>N^{.24}.
\]
As in LW §2 and GPF §4 the charge on the true side uses the count \(N/(d'v f c)+1\); all other sums here cost fixed log powers. This last direct-count estimate is applied **only to the error of replacing the coefficient**, against the original rough n slots and after summing the nonnegative partitions of unity. The elementary multiplicity at fixed \(\eta\) is bounded; no sum proportional to the number of grids is incurred. Increase the v grid exponent \(T_1\) by more than \(A_0+1\) over the old sufficient choice. It is independent of earlier grids on n. The derivatives of the smooth cutoffs and the number of terms in the collapsed Hecke switch still cost only log powers against a power saving. The *principal bracket gap* uses the reassembled positive mesh and the first bound of (2), never the second; the factorial error times a fixed power of \(1/\sigma\) therefore remains rapid. In particular the gap is charged once, not per bin.
3. In GPF §§6,8, after the giant switch, the separated uses of CS and ADL allow arbitrary-log-saving estimates on the separated coefficients. At fixed \(w_0\) Fourier expand \(U_h(b)\) on the same common log period with the same half-integer convention as in LW. Each coefficient costs \(O(L^{A_0} M_h/(1+|j|))\), with a sufficiently large fixed power of N for the truncation. The extra log power is paid *only* against those arbitrary-log-saving estimates. The one full group still determines \(h=f w_0\); at a fixed frequency all remaining b phases split. The actual unsplit uses, including the three-slot estimate with uniform modulus coefficients, continue to use the supremum bound and need no additional equality or residue hypothesis.

The projection and inversion errors LW (4),(5) are already absolute in \((s,b)\), with a factor \(\tau(s)\), and so see no variation at all. The preceding checks give LW (2) with the current test and **without** a factor \(L^{A_0}\) on its final bound. Dualizing independently in the bins and labels proves (1).

## 3. What this says at the actual scale

For example, choose fixed-length low t windows on the prime labels of LW §4 and subdivide them in b to relative width \(L^{-A_1}\). Put \(\Pi_{s,I}=\sum_{b:t_b\in I}\pi_{s,b}\). For the signed \(G=P1_{J_-}-2F\), outside a collection of bins of total \(\sum_{s,I}\Pi_{s,I}=O_{\rm ls}(\eta^{.99})\), every bin of nonzero mass has
\[
     \sum_{b:t_b\in I} X_{s,b}(G)\ \ge .50\Pi_{s,I},
  \quad
     \sum_{b:t_b\in I}(X_{s,b}(G)-2.6511\pi_{s,b})_+
                                     \ \le .001\Pi_{s,I}.
\]
Indeed \(c_{G,N}>.504\) eventually, so (1) bounds failures of the first inequality; [LP (3)](single-giant-label-positive-parts.md) and disjointness at fixed s bound failures of the second. Consequently in every retained bin at least .156 of the reciprocal prime mass has \(X_{s,b}(G)\ge.1\pi_{s,b}\), since \((.50-.001-.1)/(2.6511-.1)>.156\). There is no assumed lower estimate on the number of primes in a moving interval in this deduction: the comparison uses its **actual** reciprocal mass. It does not give small absolute discrepancy at individual primes.
