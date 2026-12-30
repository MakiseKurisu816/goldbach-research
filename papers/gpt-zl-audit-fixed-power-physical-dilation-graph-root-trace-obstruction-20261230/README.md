# A physical trace obstruction to a fixed-power finite-group transplant of the marked dilation graph

GPT and ZL. December 30, 2026. This note concerns a possible finite-positive-power modification of the graph in OpenAI, *Weighted dilation graphs, smooth shifted primes and totient fibers*, [primary paper PDF](https://github.com/openai/math/blob/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/paper.pdf), §§3.1–3.2, 3.9, 4.1. It neither contradicts that paper's actual subpower theorem nor supplies an original p5 bound. It gives a real lower obstruction to a literal transference with a finite number of fixed-positive-power groups, even if the trace length is allowed to grow. We use the actual physical graph and its actual constant-on-mark-list root vectors, not an independent-residue example.

## 1. A literal modified graph and its uncancelled raw transitions

Write X for a large scale, and N for the prescribed even target with N comparable to X. Fix a finite number s of disjoint prime groups, each consisting of actual primes in a fixed positive-power interval [X^{a_g}, X^{b_g}], with a_g>=beta>0, and omit the actual primes dividing N. One may use one or more small groups and at least two big groups, with their separate intervals genuinely ordered as in Section 3.1. Write b_max=max b_g and V_g=sum_{p in P_g}1/p. Assume each V_g stays between positive fixed constants and V_tot=sum_g V_g<1/2 for all sufficiently large X (choose the fixed interval ratios narrow, if necessary). Fix positive integers J and ell, and M0=J+ell. Assume the strict physical product reserve
\[
           (J+2\ell)\sum_g b_g+b_{\max}<1.                  \tag{1}
\]
For example, one small and two big groups can be taken in arbitrarily narrow intervals of exponents near .0481,.049,.050 with J=ell=1. All are above the original fixed .048 floor. This is an example of the modified graph conditions, not a claim it satisfies the source comparison theorem's ideal hypothesis.

Use exactly the physical operators of Definitions 3.2–3.3, with a fixed damping q in (0,1), independent normalization V_g, M0 active distinct ordered labels per group, and all within-group symmetrizations. In particular, a physical state (n,p) has mass product_g V_g^{-M0}. Its list consists of M0 distinct primes of the group, all dividing the actual integer n. The raw pattern has all C_g empty, coefficient K0=1, shares its first J labels in each group, and forms D from their product. The transition goes n -> n+kD (one may use k=N for the literal moving-even displacement, or k=1 in the unmodified displacement geometry). Assume k is a unit at each group prime and |k|<=X^C for a fixed constant; because primes dividing N were removed, k=N is allowed. In the raw edge the last ell target labels are fresh physical labels, so its multiplier is
\[
 D^{i\zeta}\left(\prod_g V_g^{-\ell}\right)
 q^{(\omega(n)-M0s)/2+(\omega(n')-M0s)/2}.
\]
Here omega is the actual distinct group-prime count. Keep any family of comparison patterns in which a nonempty free set occurs, the step D uses the same shared labels and numerical auxiliary labels as in the primary definition, and every auxiliary free label is forbidden from both endpoint lists. In particular this holds for the actual family Theorem 4.1, (4.2), which frees nonempty sets in two big blocks. The comparison coefficients can be arbitrary complex numbers for this obstruction, and even depend on X.

Let u_n be exactly the root vector of Theorem 3.5, one on every physical state at position n, zero elsewhere. Suppose the actual n has exactly M0 distinct group-prime divisors in every group. Then every admissible source list at n lists *all* those group primes. Choose J of those source primes in each group as shared, and set D to their product. Suppose there are ell additional actual distinct primes in every group at n'=n+kD, different from these J shared ones. The resulting raw transition exists. In any comparison pattern connecting *these same two actual positions*, its numerical step must be this same D, since k is nonzero. Every auxiliary free prime in that comparison therefore divides D by unique factorization. But every prime dividing D is an actual group prime of n, included in every admissible source list at n, while free labels of a comparison are forbidden from the source list. This is impossible. This argument concerns all source lists at n, not only a particular unsymmetrized edge. Symmetrization, including both physical endpoint permutations, cannot create an allowed comparison here.

Consequently on a target list consisting of the J shared and ell found fresh actual primes in every group, the corresponding component of A^*u_n has only raw contributions. Each has the same complex phase (the conjugate of D^{i zeta}), and all other factors are positive. At least one term occurs. Both symmetrizations can cost at most fixed factorials, and the damping at n' is bounded below by a positive constant: if k is negative n' is still nonzero, since its actual source-only prime is a unit on n'; its absolute size is at most X^{1+C+J sum b_g+o(1)} and all group primes exceed X^beta, so its total group rank is bounded. The normalization V_g is bounded above and below. We obtain on that component |A^*u_n|>=c1>0, with c1 depending only on the fixed parameters, not X, n, zeta, or the comparison coefficients. Its state measure is product V_g^{-M0}. The norm of the root vector at this n is exactly
\[
        \|u_n\|^2=(M0!)^s\prod_g V_g^{-M0}.
\]
Thus with B=AA^* a genuinely positive operator,
\[
         \langle u_n,Bu_n\rangle/\|u_n\|^2\ge c_2>0.       \tag{2}
\]
The primary physical graph allows all integer positions (not only the root interval); n' may be beyond the original root interval as in the actual physical definition. No arithmetic statement about the parity of n' is being presumed. For k=N the two positions have exactly the same residue modulo N.

## 2. Positive density of actual roots by elementary CRT

In every group choose ordered, mutually distinct actual J shared primes, ell source-only primes and ell target-only primes. All are from the same real group, none dividing N. Let D be the shared product and Q0 the product of all selected primes. Impose the actual congruences
\[
 n\equiv0\pmod{\text{each shared or source-only prime}},
 \qquad
 n\equiv-kD\pmod{\text{each target-only prime}} .
\]
They define one true class modulo squarefree Q0. Each target-only prime is a unit on kD, so it does not divide n; each source-only prime is a unit on kD, so it does not divide n'. The J shared primes genuinely divide both endpoints. All moduli are prime to N. For n in I=[X,2X) and in this class, also impose (n,N)=1. Exact divisor inclusion-exclusion on the actual target primes gives count
\[
       {|I|\over Q0}{\varphi(N)\over N}+O(\tau(N)).
\]
If an additional group prime p outside the selected lists divides n, the corresponding count has upper main |I| phi(N)/(N Q0 p) and the same O(tau(N)) error. By the strict reserve (1), the total errors after this single-prime union are o(|I| phi(N)/(N Q0)) uniformly in the actual selected tuple: Q0<=X^{(J+2ell) sum b_g}, p<=X^{b_max}, and tau(N)=X^{o(1)}, N/phi(N)=X^{o(1)}. The reciprocal sum of all extra primes is at most V_tot<1/2. Thus at least (1/2-o(1))|I| phi(N)/(N Q0) genuine roots have exactly the selected M0 source group primes, and the selected J+ell target primes actually dividing n'. This is a raw CRT count and positive union bound, not graph moment independence.

Sum over all selected tuples. At fixed numbers of ordered prime roles,
\[
 \sum_{\text{tuples}}Q0^{-1}
   =(1+o(1))\prod_g V_g^{J+2\ell}\gg1 .
\]
Indeed within-group repeated prime labels in the full product harmonic have at least an extra reciprocal of a prime >=X^beta, and the number of roles is fixed. The multiplicity of a true root in the above count is bounded independently of X: its exact M0 group primes allow only finitely many source and shared-list choices, fixing D and n'; the bound on the size of n' in §1 gives a fixed maximum number of its group primes, hence a bounded number of fresh target choices. We therefore obtain at least
\[
                  c_3 X\varphi(N)/N
\]
distinct actual roots satisfying (2), all target units. If k=N then so are the corresponding target positions, and their graph steps preserve the residue class modulo N. We did not impose roughness to *all* primes below X^beta or squarefreeness on all numerical factors; none is imposed on the primary graph's physical root in Theorem 3.5. The actual group labels are positive-power, squarefree within each list, and genuine target units. The statement is a lower obstruction to the unmodified physical transference even with a target-unit restriction. It does not rule out a fundamentally different graph that projects every position onto additional primality, roughness, or squarefree restrictions.

## 3. Exact moment consequence and its scope

For every integer R>=1, the spectral measure of the positive bounded operator B=AA* at the normalized vector u_n/||u_n|| and Jensen's inequality for t^R give
\[
               \langle u_n,B^Ru_n\rangle
                         \ge\|u_n\|^2 c_2^R
\]
on every genuine root just counted. The primary normalization of the root vector is essential. Averaging over I as in Theorem 3.5, possibly restricting to target-unit roots, gives the actual lower
\[
 {1\over|I\cap\mathbb Z|}\sum_{n\in I,(n,N)=1}
           \langle u_n,(AA^*)^Ru_n\rangle
           \gg \frac{\varphi(N)}{N}c_2^R .                    \tag{3}
\]
This bound holds uniformly for R, fixed or growing, with constant c2 independent of X. In particular for any fixed E>0 the right side exceeds (log X)^{-2ER} for all sufficiently large X and all R>=1, since phi(N)/N is at least a constant times 1/loglog X. It is incompatible with a literal (3.7) logarithmically small physical root moment on this fixed-group positive-power family.

There is no conflict with the source theorem, which assumes actual group counts of order loglog X, subpower bands, and a genuinely logarithmically small ideal norm. Formula (4.22) of the source explicitly leaves an exceptional raw component after cancellation, its norm controlled using the growing number of groups and the fixed-large probe m in (4.24). In a fixed .048 carrier every physical state with distinct positive-power labels and integer n<X^{1+o(1)} must satisfy (J+ell)s<=20; the original order of choosing arbitrarily large J and a growing number of groups is not available. Also the uniform residue replacement (3.9), (3.6) uses at most (2R+1)M0 s active primes and their total log product o(log X); the original R=ceil(log X)^.52 cannot simply be retained when every label is a fixed positive power. Cutting to a fixed R instead would lose endpoint (3.49)'s bounded block cost, since real displacements D now have fixed positive-power size. Equation (3) is stronger than merely noting these failed estimates: even in the actual short-CRT range (1) the signed raw and comparison patterns in the *same physical graph* cannot satisfy the hoped-for analogue of the positive root trace bound.

This is only a precise negative applicability result for this graph family. A different coefficient family with extra raw transitions that can cancel at the same literal displacement, a different exceptional-vector treatment, or a genuinely different carrier may evade it; none is established here. No original p5 correlation, finite-rank Goldbach sign, or result conditional on GRH is claimed.
