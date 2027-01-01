# R64 — weighted full tiny-rank concentration and improved physical–macro gap transfer

January 1, 2027. On the exact physical giant–giant carrier of R59–61, the R61 polynomial-logarithmic loss can be sharpened from ((log N)^{-10 log 2}) to ((log N)^{-log 2-o(1)}) by applying positive divisor moments directly to weighted actual occurrences rather than dropping both rows and using a fourth divisor moment. No positive quotient gap or 1+1 claim is made.

## Exact scope and a uniform conditional-count upper bound

Write (L=log N), (l=log L), (z=exp(sqrt L)), (y=N^{l^{-4}}). Original rows are genuine squarefree z-rough target units (n=jr,m=ks,n+m=N) on central/angular support, with nonnegative bounded weights and total carrier capacity (A\asymp \mathfrak S(N)N) as in R59. All short factors satisfy (j,k\le N^{.15}) for sufficiently large (N). For a squarefree integer (q) put (q_T=\prod_{z<p\le y,p\mid q}p). Keep the already proved R59 negligible-capacity cutoff (n_T,m_T\le N^{l^{-2}}), and no other new conditions yet. All constants below are uniform for (1\le u\le2).

For fixed genuine (j,k,d) with (d\mid r_T), the actual row flags imply (j,k,d) squarefree, target-unit, z-rough, ((jd,k)=1), ((j,d)=1). The congruences (jd\mid n), (k\mid m=N-n) select one CRT progression of length (O(N/(jkd))) in the central range (or its enlargement to all (1\le n<N)). After writing (n=n_0+jkd\,t), the remaining factors (n/(jd),m/k) are integer linear forms of slopes (k,-jd). All slopes are units at every prime (p\le z), and the two bad residues are distinct unless (p\mid N), in which case they coincide. Thus the exact two-form rough condition is bounded by
[
C_N(j,k,d)\ll \mathfrak S(N)N/(jkd L)+N^{o(1)}
]
uniformly in these fixed choices, even after dropping other positive restrictions on the forms. This is the same native positive CRT sieve as R59, now with first fixed factor (jd\le N^{.15+l^{-2}}). For an explicit standard upper sieve justification, use dimension-two upper weights at a fixed sufficiently large parameter (s) (level (D=z^s=N^{o(1)})); the CRT residue error for each divisor is at most its number of bad residues, (\le2^{\omega(q)}), so the summed error is (N^{o(1)}). The singular product satisfies (\prod_{p\le z}(1-\nu(p)/p)\ll\mathfrak S(N)/(log z)^2=\mathfrak S(N)/L), with \(\nu(p)=1\) for (p\mid N), 2 otherwise, and dimension-two upper-bound constants uniform in the target since the normalized local factors have the usual upper sieve product bound. No independence between (n,m) or short divisors is used.

## Direct weighted moment

Since (n=jr) is squarefree, (Omega(n_T)=Omega(j_T)+Omega(r_T)) exactly. For (u\ge1),
[
 u^{\Omega(r_T)}=\sum_{d\mid r_T}(u-1)^{\Omega(d)}.
]
Every such (d\le N^{l^{-2}}) on the retained support, so expansion is finite over small genuine moduli. Bound the original nonnegative vertex-occurrence weights by a constant and sum (C_N(j,k,d)) against (u^{\Omega(j_T)}(u-1)^{\Omega(d)}). The main term separates only after taking this positive upper bound; there is no factorization of actual joint data. Dropping further coprimality and target-unit constraints in the now independent harmonic majorants gives, by Euler products and prime harmonic estimates,
[
\sum_{\substack{j\le N^{.15}\;j\ sf,\ P^-(j)>z}}
 \frac{u^{\Omega(j_T)}}j
 \le \prod_{z<p\le y}(1+u/p)\prod_{y<p\le N^{.15}}(1+1/p)
 \ll L^{u/2},
]
[
 \sum_{k\le N^{.15},\;k\ sf,\ P^-(k)>z}1/k\ll L^{1/2},
 \qquad
 \sum_{d\;sf,\ p\mid d\Rightarrow z<p\le y}\frac{(u-1)^{\Omega(d)}}d
 \ll L^{(u-1)/2}.
]
Indeed (sum_{z<p\le N^{.15}}1/p\le l/2+O(1)), and the same upper bound holds for (z<p\le y); the implied constants are uniform in (u\in[1,2]). The first and last products have positive terms, so extending (d) beyond the actual cutoff is allowed only in their harmonic main-term bounds. The number of possible (j,k,d) before extending is at most (N^{.30+l^{-2}}). Their coefficient is uniformly (N^{o(1)}) since all prime factors of (j) exceed (z) and (u\le2), whilst ((u-1)^{\Omega(d)}\le1). Thus the total error is (N^{.30+o(1)}). We obtain the true weighted upper moments on the retained carrier
[
  \sum_e w_e u^{\Omega(n_T)}\ll \mathfrak S(N)N L^{u-1}+N^{.30+o(1)}
   \ll A L^{u-1},
]
and symmetrically for (m_T). These sums are over actual ordered occurrences, using their own corresponding full row; merging orientations retains the ensuing full-pair pruning. The bounds are independent of any sign or spectral gap.

Choose (\varepsilon=l^{-1/4}) and (u=1+\varepsilon\le2). Markov prices the weight with either (Omega(n_T)>(1+\varepsilon)l) or (Omega(m_T)>(1+\varepsilon)l) by
[
 \ll A\exp\{l[\varepsilon-(1+\varepsilon)\log(1+\varepsilon)]\}
 \ll A\exp(-c\sqrt l)=o(A).
]
For the final inequality, ((1+t)\log(1+t)-t=\int_0^t\log(1+s)ds\ge t^2/4) for (0\le t\le1). This pruning is per full pair, so all compatible tiny variants of each surviving type remain. It is compatible with the R59 flat-weight pruning and the previous tiny-product bound. On the surviving physical support,
[
\tau(n_T),\tau(m_T)\le 2^{(1+l^{-1/4})l}=L^{(1+l^{-1/4})\log2}.
]

## Consequences for the exact R61 transfer

Apply all R61 canonical split / uniformized / positive-overlap operator identities unchanged to this newly retained support. The common empty tiny variant at each macro vertex has uniformized mass at least
[
\delta=L^{-(1+l^{-1/4})\log2}.
]
The min-mean variance argument of R61 therefore gives (E_C(f)\ge\delta\|f-F\|^2) and
[
 (1-o(1))\frac{L^{-(1+l^{-1/4})\log2}}{10}\gamma_Q
 \le\gamma_{actual,retained}\le\gamma_Q.
]
This is a genuine strengthening of the exponent, for the exact coarse quotient of the new retained graph, not an assertion of stability of the old quotient gap under pruning. It holds as well for any subgraph of this support retaining whole macro types, with the degree-conditioned overlap recomputed on that subgraph. Consequently if such a true subgraph has relative capacity (\gg L^{-D}) and its exact macro quotient gap (\gg L^{-B}), then the exact true-spin energy implies (1+\rho_N\gg L^{-D-B-\log2-o(1)}). The already-proved arbitrary-log-small full-row one-arm moment then yields a simultaneous positive-full-row Möbius-sign occurrence. No negative edge or spectral gap is constructed by the moment upper bound, and no literal-prime or 1+1 lower bound follows without further arguments.


## Two-sided strengthening: lower full tiny-rank tails also have negligible actual capacity

For \(1/2\le u\le1\), auxiliary Bernoulli thinning of the finite list \(z<p\le y\) provides an exact positive representation: independently select each of these primes with probability \(1-u\); a fixed squarefree actual row then satisfies
\[
 u^{\Omega(n_T)}=\Pr(\text{no selected prime divides }n).
\]
This is an auxiliary random sieve set, not a random model of the actual physical rows. For a fixed short pair \(j,k\) and fixed selected prime set \(S\), the weight is zero unless \(j\) contains no prime of \(S\). On the actual CRT progression \(n\equiv0\bmod j,\ m\equiv0\bmod k\), every selected prime not dividing \(jk\) gives exactly one additional excluded residue (for \(n\)). A selected prime dividing \(k\) gives no exclusion, because \(n\equiv N\not\equiv0\bmod p\) on target-unit actual rows. For primes at most \(z\), retain the original two-form rough restrictions as before. Thus a dimension-at-most-two upper-bound sieve now through \(y\), at level \(y^s=N^{o(1)}\) for fixed sufficiently large \(s\), gives the uniform actual positive count upper
\[
 \ll \frac{\mathfrak S(N)N}{jk L}\prod_{\substack{p\in S\\p\nmid jk}}(1-1/p)+N^{o(1)}
\]
if \(S\cap\{p:p\mid j\}=\varnothing\), and zero otherwise. Upper sieve constants are uniform in the selected sets, since their product condition is dominated by the dimension-two prime product bound. The omitted primes in \(jk\) cost only a factor \(1+o(1)\) in extending the product from \(S\setminus\{p:p\mid jk\}\) to all \(S\): the short factors are z-rough, so have at most \(O(\sqrt L)\) prime factors each, and \(\sum_{p\mid jk}1/p\ll\sqrt L/z\). More directly, average the genuine count bound with the exclusion on \(S\cap\{p:p\mid j\}\). Independence of the auxiliary selections yields
\[
 u^{\Omega(j_T)}\!\prod_{\substack{z<p\le y\\p\nmid jk}}(1-(1-u)/p)
 \ll (1+o(1))u^{\Omega(j_T)}\!\prod_{z<p\le y}(1-(1-u)/p).
\]
The averaged additive error is unchanged. The exact prime harmonic scale is \(\sum_{z<p\le y}1/p =\tfrac12 l-4\log l+O(1)\) and \(\sum_{z<p\le N^{.15}}1/p=\tfrac12 l+O(1)\). Euler products for \(j\) and \(k\) therefore give
\[
 \sum_e w_e u^{\Omega(n_T)}
 \ll \mathfrak S(N)N\,\exp((u-1)l+O(\log l))+N^{.30+o(1)}
 \ll A\exp((u-1)l+O(\log l)),
\]
uniformly for \(u\in[1/2,1]\); symmetry gives the corresponding bound for \(m\). All count upper bounds hold on the original positive physical carrier, so also on the previously retained subset. With \(\varepsilon=l^{-1/4}\) and \(u=1-\varepsilon\), Markov bounds the weight with \(\Omega(n_T)<(1-\varepsilon)l\) by
\[
 \ll A\exp\big(l[-\varepsilon-(1-\varepsilon)\log(1-\varepsilon)]+O(\log l)\big)
 \ll A\exp(-c\sqrt l+O(\log l))=o(A),
\]
using \(\varepsilon+(1-\varepsilon)\log(1-\varepsilon)\ge\varepsilon^2/2\) on \([0,1/2]\). The same is true of \(m_T\). Thus, on another pruning of negligible total actual capacity, **both full tiny rank counts equal \((1+O(l^{-1/4}))l\)**, not merely an upper bound. The pruning depends only on the full pair, never on selected tiny divisor variants. This additionally identifies the typical empty-variant normalized mass in the uniformized R61 split as \(L^{-\log2+o(1)}\) from both directions. It does not by itself bound the normalized aggregate overlap operator from above or give sharpness of the gap transfer.

## Typical independent incident-type pairs share no tiny prime, a complementary obstruction

On the same pruned actual macro graph (flat and both tiny-rank bounds), let \(d_P\) be the total degree at macro core \(P\), with positive typed edge capacities \(c_e\), and choose \(P\) with probability \(d_P/(2A_R)\). Independently choose two incident types at \(P\), each proportional to \(c_e/d_P\), and write \(T,T'\) for the full tiny parts of their adjacent full rows \(n,n'\). This is degree-stationary independent sampling of **actual typed edges**, not independence of the underlying numbers. For any fixed \(K>0\), vertices with \(d_P<N/(P L^{K+2})\) have total degree \(O(N L^{-K-1})\), by \(\sum_{P\le N}1/P=O(L)\).

For each remaining \(P\), a full \(n=P a\) determines \(m=N-n\). The total capacity of all incident types at \(P\) with this same \(n\), in either orientation, is at most \(C\tau(n)\tau(m)\). Since the full tiny ranks are \(O(l)\) and every macro prime exceeds \(y=N^{l^{-4}}\), both full macro ranks are at most \(l^4\), so this capacity is \(\exp(O(l^4))\). The tiny part of \(n\) divides \(a\), since \(P\) is the macro core. If \(\gcd(T,T')>1\), then the two positive labels \(a,a'\le N/P\) share a prime \(p>z\). The total unweighted pair count (including \(a=a'\)) is at most
\[
 \sum_{p>z}\lfloor N/(Pp)\rfloor^2\ll N^2/(P^2 z).
\]
Hence the double-capacity count of overlapping incident types at \(P\) is at most \(\exp(O(l^4)) N^2/(P^2 z)\). Divide by \(d_P\ge N/(P L^{K+2})\), then sum over all macro cores \(P\le N\), obtaining \(O(\exp(O(l^4))N L^{K+3}/z)\). As \(z=\exp(\sqrt L)\), this is \(o(NL^{-C})\) for every fixed \(C\). Combining with the low-degree contribution shows that the probability of a common tiny prime in this explicit stationary independent incidence sampling is \(O_K(L^{-K})\) for every fixed \(K\). This uses no estimate of the signed correlation or sieve lower bound per vertex.

By the exact R59 overlap formula, for these overwhelmingly typical incident-type pairs the normalized physical overlap mass is \((1+O(1/l))2^{-\max(\Omega(T),\Omega(T'))}=L^{-\log2+o(1)}\). Thus a constant overlap cannot be justified by typical independent incident-type transitions: the empty tiny variant is essentially the only common variant in that sampling. A fractional cycle packing may deliberately correlate incident types, and the positive-overlap operator \(C\) reweights them by overlap conductances, so this statement is NOT an upper bound on feasible cycle packing, spectral gaps, or their conditioned overlap. It is an actual arithmetic obstruction only to the unconditioned independent incident-transition heuristic.
