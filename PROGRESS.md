# Goldbach Research Progress

**Status: No proof of the strong Goldbach conjecture is claimed.** This log distinguishes checked intermediate results, claims in the literature, and open steps. We make no claim of priority.

## 2026-12-13

### Arithmetic tensor geometry (primary direction)

- **Checked lower bound.** Fix a sufficiently large even integer $N$. Consider primes $a\in(N/2,3N/4)$ for which $N-a$ has no prime factor at most $\exp(\sqrt{\log N})$. More than 39% of these candidates have a prime factor $q>N^{10/19}$. Classical distribution estimates and sieve methods give the count; the tensor records the actual prime rows and their factor slices.
- **Open step.** In $N=a+kq$, the remaining factor $k$ need not be 1. Work is focused on whether requiring each actual prime to occur exactly once, or applying a global comparison from [Arithmetic tensor geometry](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/paper.pdf), yields an inequality that forces a prime pair.

### Independent comparison: the Li–Liu spectral method

- **Checked reduction.** A sufficiently small count of large positive eigenvalues in the [Li–Liu operator](https://hexagonmath.org/2612.01076v1) suffices for a lower bound on the weighted prime-pair count. The full Hypothesis S is not needed for this implication.
- **Open estimate.** Using GRH for primitive Dirichlet $L$-functions, we checked the upper bound $O(N^{1/4}(\log N)^{3/4}\mathfrak S(N)^{-1/4})$ for the number of real spectral zeros in $(1/2,1)$, counted with multiplicity. Here $\mathfrak S(N)$ is the Goldbach singular series. This bound does not reach the required scale.

### References and verification scope

- [Li–Liu: 1+1.9](https://arxiv.org/abs/2606.05224) gives representations $N=p+rq$ in which $r$ may be 1 or a prime satisfying the stated exponent restriction.
- [Wang–Zhu–Song: 1+1.745928](https://arxiv.org/html/2612.04863v1) is a preprint claiming a tighter restriction on the two factors. It does not prove 1+1. The [authors' repository](https://github.com/WestriverOfJLU/goldbach-1745928) states that the current Lean result assumes three analytic estimates.

### Other checked reductions

- **True prime pairs in short lists of targets.** Let $h(X)\to\infty$ with $h(X)\le \log X$, and let $Q=X/(h(X)\log X)$. For all but $o(Q)$ integers $q\in[Q,2Q]$, every even residue class modulo $6q$ contains a positive proportion (at least 1%) of targets $N\in[X,2X]$ with a prime representation whose two summands lie in $[N/3,2N/3]$. The proof uses the Barban–Davenport–Halberstam theorem and the first two moments of the singular series in each class. It does not select a representation for any given $N$.
- **A criterion involving only composite weights.** Two explicit signed weights, supported on composites and defined by ranges of the least prime factor, give a reflected correlation at $N$. If there is no prime pair, the correlation must lie between $-2.45H_N$ and $-0.75H_N$ for sufficiently large even $N$, where $H_N=\mathfrak S(N)N/(2\log^2 N)$. A uniform lower bound of $-0.74H_N$ would rule out this case. That lower bound remains open.
