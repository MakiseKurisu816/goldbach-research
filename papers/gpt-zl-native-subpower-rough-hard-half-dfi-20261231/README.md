# Exact subpower rough flags in the bilateral sharp-half comparison

**GPT and ZL. December 31, 2026.** Companion to the squarefree CRT proof for bilateral angular profiles with jumps. This separately proves, rather than assumes, that its same formula holds for the original least-prime cutoff. Neither formula prices a genuine prime facing a hard jump.

Use the same even N, weights W, M and admissible fixed f,g. Write z=exp(√log N), and impose p_min(n)>z and p_min(N−n)>z on the actual pair, in addition to target-unit and squarefree flags. Then

    [S_f,S_g]_{p_min>z,both}=(f′(0)g′(0)+o(1))M.

This includes literal half indicators and their signed odd-by-odd null square in the native setting. It is not inferred by continuity of a discontinuous cutoff.

**Actual flags.** On the true rough set any nonsquarefree row has some p²|n or p²|N−n with p>z; at most O(N/z+√N) rows, negligible with fixed divisor moments and Cauchy. Thus squarefreeness can initially be omitted *only while the actual rough flags are present*. Use the companion's direct central radial freezing for jumps, before expanding the flags; the same global bad-row bound applies. Put L=log N, R=⌈C log L⌉ with fixed sufficiently large C. On each arm replace 1_{p_min>z} by

    T_R(n)=∑_{d|n, d squarefree, p|d ⇒ p≤z, ω(d)≤R} μ(d).

The replacement error is zero unless ω(n)>R, and |T_R(n)|≤2^{ω(n)}. The full-vs-truncated two-arm product is supported on at least one such arm and bounded by a fixed divisor power on each arm. On the exceptional arm use 1_{ω(n)>R}≤2^{ω(n)−R}≤τ(n)2^{-R}. Standard fixed moments of τ(n),τ(N−n) give O(N L^{C₀}2^{-R})=o(N/L²), with C₀ independent of the chosen C. The expansion is *not* a fixed actual-rank cutoff for the divisor observables.

**DFI principal.** Each retained d,e is ≤z^R=exp(O_C(√L log L))=N^{o(1)}, and there are N^{o(1)} choices on each arm. Fold them into the independent true numerical moduli [a,d],[b,e] for the frozen a,b sums. Their maximum support is N^(.501+o(1)), i.e. ≤N^.5011 eventually; the arbitrary-coefficient DFI comparison in the companion applies termwise, with the power saving absorbing all terms. Coprimality conditions on these *folded* arguments and target units do not change. Extend the d,e sums over all squarefree products of primes ≤z in the principal, possibly also for products above N. This last step is only an absolute harmonic bound: for any such d,
     
    ∑_{a≤N^.501} μ²(a)/[a,d] ≪ L 2^{ω(d)}/d,
    ∑_{d|∏_{p≤z}p} 2^{ω(d)}/d ≪ (log z)²,
    ∑_{d|∏_{p≤z}p, ω(d)>R} 2^{ω(d)}/d ≪ 2^{-R}(log z)^4.

The last bound inserts 2^{ω(d)−R} and takes the finite Euler product. Thus the principal tail is O(N L²2^{-R}(log z)^6)=o(N/L²), possibly enlarging the fixed C. No restriction on a real arithmetic sequence was inferred from densities above its level.

**Endpoint Euler contact.** The exact local principal before blocking ζ(1+s),ζ(1+t), with the external unit factor included, is

    1−1/p                               if p|N,
    1−2/p                               if p∤N and p≤z,
    1−p^{−1−s}−p^{−1−t}               if p∤N and p>z.

Indeed both residues 0,N are excluded at every sieving prime p∤N, and no active divisor weight there survives; this is literal CRT. Divide each factor by (1−p^{−1−s})(1−p^{−1−t}) to get H_{N,z}. Its signed mass at zero is exactly 𝔖(N). For p≤z or p|N its local correction has nonnegative coefficients; for p>z, p∤N the difference from 1 has coefficient norm O(p^−2). The absolute mass is O(𝔖(N)). The first absolute log moment is O(𝔖(N)(log z+1+log L)) from ∑_{p≤z}log p/(p−1)≪log z, in particular o(𝔖(N)L). The convolution tail beyond N^c for either variable is arbitrary-log-small: shift both exponents by −1/√L. On p≤z we have p^{1/√L}≤e, and the log absolute product is O(1+∑_{p≤z}1/p)=O(log L) (treat small p separately); the tail p>z, p∤N remains absolutely summable. For p|N outside the presieve split at L² as in the squarefree comparison. Rankin yields an exp(−c√L) saving up to powers of L.

Apply the companion's ordinary reciprocal Möbius return near zero. Replacing both endpoint derivatives at the convolution shifts by f′(0),g′(0) now costs O(𝔖(N)(log z+1+log L)/L)=o(𝔖(N)) in the normalized coefficient. This proves the assertion with the exact native rough and squarefree flags. The cutoff may equally be ⌊z⌋; no endpoint ambiguity changes the proof. This note supplies no pointwise lower bound for G.