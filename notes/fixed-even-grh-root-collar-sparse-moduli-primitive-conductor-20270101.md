# Conditional Dirichlet-GRH root collar: sparse numerical moduli and smaller inducing conductors

GPT and ZL — January 1, 2027. Two independent derivations and cross-audit, Round 38.

**Explicit hypothesis:** ordinary Dirichlet GRH for every primitive character (no assertion about automorphic spectra). This note uses the same hypothesis and actual arrays as [native all fixed-rank logarithmic root-margin deletion](../papers/gpt-zl-native-all-fixed-rank-GRH-logarithmic-root-Farey-deletion-20270101/README.md) and separately [literal prime root-margin deletion](../papers/gpt-zl-exact-squarefree-blocked-grh-mellin-log-root-farey-packets-20270101/README.md). It does not independently verify that hypothesis or establish a Goldbach lower. These deletions are of true grid contacts on specified arbitrary assignments of numerical rational windows, or specified characteristic components; no independence between the two integer rows is used.

## 1. Setup and actual arrays

Let L=log N, T=floor(sqrt N), Q the least power of 2 at least N, and D=T/L^B with B a fixed sufficiently large constant from the respective companion theorem. After that theorem's complete small-denominator deletion, assign each remaining actual grid point k/Q to one eligible reduced a/q with D<q<=T and |xi|=|N(k/Q-a/q)|<=N/(qT), using any deterministic choice. The assignment exists by Dirichlet approximation. Thus J_q=N/(qT) <= O(L^B), and q(J_q+3)=O(T). We permit arbitrary subfamilies of these assigned points (not necessarily complete numerators). For a fixed finite rank j, continue exactly the native row F_j of the first companion: squarefree target units with actual primes > z=exp(sqrt L), F_j=(j-1)!j! times the product of own logarithmic angles. Source A is a centrally weighted literal prime and receiver B_j=w(F_j-P). The hypotheses and normalization M=S(N)N integral W/L^2 remain unchanged. We also give the analogous statements for the original literal prime-minus-rank-two receiver with its separately specified moving floor and ordinary radial coefficient, not identifying the two receivers.

Use the normalized squared grid norm Q^{-1} sum |.|^2. The physical full-grid norms squared are O_j(N) by Parseval. True assigned sums are bounded by the enlarged set of all relevant (q,a,k) in this squared norm, even when the windows overlap. This does NOT justify replacing signed sums by a complete numerator sum on arbitrary assignments.

## 2. Sparse numerical moduli

For each q in the root collar, the native companion's equation (3) and local shifted-sample Sobolev argument before reduced numerator orthogonality give for each actual nonunit-label product h of rank <=j the squared unnormalized error norm bound

    q (N/h)(J_q+3)L^C E(q/h,k),
    E(r,k)=1 if r>z^k; otherwise E(r,k)=z^k.

Here k=j-omega(h) is at least one because h<=q<=T while the physical row is central. For q in this collar, E/h<=1: in the exceptional small-r case h>=D/z^j and z^{2j}/D=o(1). A fixed power of L pays the O_j(L^j) choices of h and Cauchy. Thus the normalized error energy per q is O(T L^C). For the literal moving-floor receiver the same conclusion comes from the second companion's individual blocked Perron estimate (on the two true factors of a semiprime), with its polynomial logarithmic bound uniform in the allowed-prime floor.

For the principal residues, each actual h has radial transform of Schwartz amplitude O_j(N/(h L)); the principal Gauss coefficient is mu(q/h)/phi(q/h). Since phi(q)<=h phi(q/h), the per-center amplitude is O_j(N/(L phi(q))). The grid squared norm after summing all reduced a costs O_j(N^2 L^C/phi(q)) before division by Q; one uses the uniformly bounded shifted samples of (1+|xi|)^(-2) and the O_j(L^j) many actual products h. Thus the normalized principal energy per q is O(T L^{B+C}). The same proof works for the actual literal prime comparator with its central radial coefficient. No complete numerator cancellation is invoked. For any desired fixed A, a family of O(T L^(-K)) numerical moduli with K sufficiently large depending on B,j,A therefore has total true array energy O(N L^(-A)) for both arms, and its arbitrary assigned contacts are o(M) by full-grid Cauchy.

Here are three genuine such families. Set ell=log L.
* For any integer V<=N^C0, q_V=product of p^v_p(q) over p|V. For delta=1/ell and H=exp(K ell^2),
  count{q<=T:q_V>=H} <= T H^(-delta) product_{p|V}(1-p^(-1+delta))^(-1).
  The product is (log L)^O(1): split p<=L^2, where p^delta<=e^2 and the prime harmonic sum is O(log log L), from p>L^2, whose contribution is O(L/L^{2(1-delta)}) since V has at most O(L) prime divisors. So the count is T L^(-K)(log L)^O(1), with the same result for V=N itself.
* For any Y>=2, Y<=exp(o(L/log L)), let q_small be the entire component supported on p<=Y, with all their actual powers. Set delta=min(.25,1/log Y). The same weighted reciprocal tail argument gives count <= T exp(-delta H0) (log(2Y))^O(1) for log q_small >= H0. In particular H0=K ell max(4,log Y) gives arbitrary inverse-log gains by increasing K. No assumption of squarefree q or coprimality with N.
* Write q=u v with v the product of every full p^a||q with a>=2, and u the other primes. The v are squarefull, hence of the form a^2 b^3 with b squarefree. Their count up to x is O(sqrt x) by summing b^(-3/2), so the tail sum of 1/v over v>=L^{2K} is O(L^(-K)). Counting all complementary u gives the same bound T L^(-K) for q with such a squarefull component. In particular this removes large q/rad(q).

The union of these sparse families is handled once. The remaining numerical q may have arbitrary large prime factors, but only a small squarefull core, restricted target-supported product, and no excessive smooth component.

## 3. Removing the small primitive conductors in the entire collar

For h=1 write an inducing modulus q=rs for primitive conductor r. A nonzero Gauss coefficient requires s squarefree and (s,r)=1; its squared absolute value is r. For native rows use the companion's character moment (2) with modulus r and blocker Nq (its proof is uniform in this blocker: for r>z^j the small-prime product indices are <=z^j<r, so orthogonality is exact, and for smaller r the crude subpower cost applies). The sum over primitive chi mod r of the integrated offset squared norm including one derivative is bounded by

    phi(r) N (J_q+3) L^C E(r,j).

After shifted-sample Sobolev and complete reduced-a orthogonality at those continuous offsets, multiply by r/phi(q). Sum over q=rs with q<=T, using sum_{s<=T/r}1/phi(s)=O(L). Since J_q<=O(L^B), summing r<=R=T/L^K gives normalized energy

    O(L^{C+B+1}(R^2+z^{3j})) = O(N L^{C+B+1-2K}+N^{o(1)}).

For the literal comparator the individual blocked bound gives the same estimate without the native z^{3j} term. Choose K sufficiently large for an arbitrary inverse-log saving. This deletes the sum of the small-conductor nonprincipal components even on arbitrary assignments, using absolute squared norms followed by Cauchy. It is not a signed deletion of a whole family of characters selected by their zero ordinates.

All actual nonunit **shifted-contour errors** on the whole root collar can also be deleted in squared norm. If h>1, h>z; for q/h>z^k the bound above gains 1/z; for q/h<=z^k, E/h<=z^{2j}/D=N^(-1/2+o(1)). Summing q<=T gives total normalized O(N L^C/z+N^{1/2+o(1)}). The same distinction applies on the literal moving floor using the blocked estimate. This does not delete the genuine nonunit principal poles: their harmonic sum over h need not be small on an arbitrary assignment.

## 4. Principal contacts and the precise gap

For the native centered unit receiver F_j-P, its principal radial transform has Schwartz amplitude O_j(N/L^{3/2}), while A has O(N/L); their Gauss coefficients are mu(q)/phi(q). Summing absolute sampled products over reduced numerators and q in the collar costs

    O(N/L^{5/2} sum_{D<q<=T} 1/phi(q))
    = O_B(N log L/L^{5/2}) = o(M).

Indeed q/phi(q)=sum_{d|q}mu^2(d)/phi(d), and summing 1/q over D<q<=T proves O(1+log(T/D)): the Euler sum of mu^2(d)/(d phi(d)) converges, with the small endpoint error O((log T)/D). This removes just the native unit principal paired with the unit principal, even with arbitrary numerator masks. It does not discard cross principal-nonprincipal contacts.

For context, on complete numerator-independent narrow smooth cores |xi|<=lambda N/(qT), lambda<1/2, with q<=T, there is an additional deletion of the literal whole prime donor against genuine nonunit poles h>=T/L^K. These cores are pairwise disjoint by rational separation; any overlap with the already removed old wide low-q windows has low-frequency offset >=(1-lambda)T/q' >=c L^B, so the low principal Schwartz tail and already-paid low error energy handle overlap by Cauchy. For such h, s=q/h<=L^K. The actual h consist of <=j distinct primes >z and are coprime to s, and the principal term has mu(s)/phi(s), hence q squarefree whenever it contributes. Apply exact shifted-grid Poisson to the smooth pole transform; keep every alias of the numerator phase c_q(N+kQ-n). The kernel bound after normalization is O_A((h L)^(-1)(1+|k|)^(-A)). For any integer C, absolute summation over genuine donor primes gives
    sum_n |A(n)c_q(C-n)| <= O(N/L) sum_{d|q}d/phi(d),
by c_q(t)=sum_{d|(q,t)}d mu(q/d), Brun-Titchmarsh for d<=T, and absence of nonunit central primes equal to a prime dividing d. The bound is uniform in the alias, including N=Q. Thus the complete selected cores cost at most
    O(N/L^2) sum_{T/L^K<=h<=T, squarefree, omega(h)<=j} 1/h
       * sum_{s<=L^K, squarefree} (1/phi(s)) sum_{d|s}d/phi(d).
The h-local divisor factor is bounded by 3^j. The first harmonic sum is O_{j,K}((log L)^j/L): fix all but the largest label p, which then lies in a fixed logarithmic interval of multiplicative width L^K and p>=N^{1/(2j)-o(1)}, and apply prime harmonic partial summation followed by the other j-1 prime harmonic sums. The remaining s sum is (log L)^O(1) by the Euler product. This is o(M), using the original pole split and no extra GRH assertion about the prime donor. Do NOT infer deletion on arbitrary a-dependent assignments from this complete-numerator argument.

The surviving collar still includes genuine nearly square-root primitive conductors, their arbitrary high-modulus paired signed contacts, mixed principal contacts and nonunit poles on the unsolved outer assignment. This is a refinement of the Dirichlet-GRH conditional localization, neither an unconditional result nor a signed lower on the entire complement.
