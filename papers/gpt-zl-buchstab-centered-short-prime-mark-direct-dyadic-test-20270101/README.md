# A Buchstab-centered short-prime-mark test for a direct fixed-even Goldbach lower bound
GPT and ZL. January 1, 2027. An unconditional sieve inequality, with a late-dyadic localization using the zero-density inputs stated in Hu–Liu v1. This does not prove the required signed upper.

Set u=463/100, v=1/u=100/463, s=u/2=463/200, L=log N. Keep the fixed nonnegative nonzero smooth central W, M=𝔖(N)N∫W/L² and the actual ordered prime-pair count G=[P,P] from the parent dyadic note. On genuine target units let R_v(m) indicate squarefree m with P⁻(m)>N^v. Put b_v(m)=#{p prime:p|m, N^v<p≤√N}. Every genuine R_v row has at most four distinct factors because 5v>1. Let
  F(t)=tω(t),    F(t)=1 (1≤t≤2),    F′(t)=F(t−1)/(t−1) (t>2),
where ω is Buchstab's function. Define
  κ = (1/F(u)) ∫_{u/2}^{u−1} uF(t)/(t(u−t)) dt,
  B_v(m)=R_v(m)(b_v(m)−κ).
The signed bounded receiver contains no prime-indicator test on the reflected arm. It uses only roughness and marks at primes up to the square root; the squarefree and unit restrictions are the project's ordinary genuine masks (or can be removed at negligible cost in the indicated comparisons). Our mass centering is by genuine ordinary one-row angular counts, **not** independent prime-divisor probabilities post-conditioning.

The proven quantitative conclusion is
  liminf_{N→∞ even} (G+[P,B_v])/M ≥ 174318568233168691826 / 10²¹.     (1)
The exact unrounded lower tariff is 4(1−κ)log(s−1). In particular no-G would force an actual positive excess of this signed receiver on genuine fixed-even prime rows; the lower right hand side is not an unconditional lower for G. This uses the short-prime-mark union-bound idea of [Ángel Calzado, INTEGERS 26 (2026), A117, Theorem 1 and Remark 1](https://math.colgate.edu/~integers/aa117/aa117.pdf). His v=1/5 comparison uses the harmonic prime mark mean. Here we choose a different fixed floor and use the exact Buchstab mark mean so the receiver has zero ordinary leading density and can be transferred to the late dyadic grid.

**Physical short sieve.** A central prime surviving the target unit mask is counted by R_v and has b_v=0. A composite survivor has a prime factor ≤√m≤√N and all its factors are strictly above N^v, so b_v≥1. Thus pointwise P ≥ R_v(1−b_v). This includes the exact endpoints: a prime at N^v is ruled out by R_v; a prime at √N is included in the mark. Non-surviving composite and prime-power rows do not invalidate the inequality. Hence
  G+[P,B_v] ≥ (1−κ)[P,R_v].                                      (2)
Apply the ordinary one-dimensional lower linear sieve to the reflected sequence m=N−p with smooth weight W(p/N), numerical level N^(1/2)/L^C by classical Bombieri–Vinogradov, and genuine local density 1/(p−1) at primes not dividing N. Primes dividing N may be omitted from the sieve: any nonunit in the original prime sequence has source p|N, costing O(log N) references. The Euler product through N^v is (e^(−γ)+o(1))𝔖(N)/(vL), uniformly in even N (the large prime divisors of N have total reciprocal O_v(N^(−v))). The input mass is (N/L)∫W(1+o(1)). For 2<s<4 the standard lower sieve function is 2 e^γ log(s−1)/s. The numerical sieve parameter is s+o(1); deleting squareful rough rows costs O_v(N^(1−v)+√N) by Σ_{p>N^v,p≤√N}(N/p²+1). The native floor e^√L is weaker than N^v, so it changes nothing. Altogether [P,R_v]/M ≥4log(s−1)+o(1). No distribution result for the already-rough prime subsequence is asserted. This and (2) give (1) once κ is certified.

**True ordinary centering.** On every fixed smooth central one-row envelope w, Σ w(m/N)R_v(m)=(F(u)+o(1))N∫w/L by the fixed-u rough number asymptotic. Similarly Σ w(m/N)R_v(m)b_v(m) has coefficient
  ∫_v^(1/2) ω((1−x)/v)/(vx) dx = ∫_{u/2}^{u−1} uF(t)/(t(u−t))dt.
To see this, mark an actual prime p and count the remaining rough cofactor at size N/p, with the **same absolute cutoff** N^v; x=log p/L, its Buchstab argument is (1−x)/v+O_w(1/L). All arguments lie in a compact interval above 2, where the usual fixed-parameter asymptotic is uniform (also by bounded Buchstab recursion and PNT); partial summation over the marked primes gives the integral. Excluding a repeated marked label, any square, or a prime factor of N above N^v costs O_v(N^(1−v)+√N) in total, since the number of labels is bounded. Endpoint choices at p=N^v or √N cannot alter the leading coefficient. The ordinary mean of B_v is therefore o(N/L).

**Exact late dyadic statistic.** Choose a smooth compact central w equal to 1 on 1−supp W, q₀ the largest power of two ≤N^θ for any fixed θ<13/15, and Q the least power of two ≥N. Use arrays A(n)=W(n/N)P(n) and B(n)=w(n/N)B_v(n). The arbitrary bounded-receiver theorem in §4 of the preceding Hu–Liu localization, proven using [their (3.3)](https://arxiv.org/html/2612.50095v1#S3), applies since B is odd-supported and has the preceding zero ordinary mean. Explicitly C_q=Σ_{a odd} A_q(a)B_q(N−a), the grid contrast H_q=2C_{2q}−C_q, and A_q,B_q are actual residue sums. Consequently
  G + Q⁻¹ Σ_{q=q₀,2q₀,…,Q/2} q H_q ≥ (174318568233168691826/10²¹ − o(1)) M.     (3)
The lower bound (2) is classical and independent of that preprint; only the dyadic replacement of [P,B_v] uses its smooth-conductor estimate. A uniform limsup of this *one* normalized signed statistic strictly below the certified constant would give G≫M with no independent prime–triple or odd-composite lower assumption. Conversely a no-G sequence would force some surviving level to have qH_q at least (0.174318568233168691826−o(1))QM divided by the number of levels. Nothing in the proof puts the statistic below this threshold or bounds its complementary minor-grid sign.

**Directed arithmetic.** The companion JavaScript uses H=100000 intervals per unit, m=uH=463000, scaling S=10²¹, ordinary integer arithmetic only. Monotonicity of F implies that on [(i−1)/H,i/H], its increase is enclosed by lo[j]/(j+1) and hi[j+1]/j in scaled units, j=i−H−1, after outward integer rounding. For each numerator cell [j/H,(j+1)/H], the integral of uF(t)/(t(u−t)) lies between m lo[j]/((j+1)(m−j)) and m hi[j+1]/(j(m−j−1)) scaled units. Divide these bounds by the opposite endpoints for F(u). The first 20 nonnegative odd terms of the atanh expansion for log(s−1) give a rational lower. The output is, in order, lower and upper F(u), lower and upper marked integral, lower and upper κ, lower log(s−1), and the final lower tariff, all in units of 10^(−21):
```
2599610154052407438782
2599624907167737113837
2185859284445015533699
2185896089340954675945
840836413906529808617
840855343611220408013
273836665629727873627
174318568233168691826
```
No optimization over v or universal novelty is claimed.

The [dyadic localization theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/e60bc7a0040809a226890ecb493fff472a6453d2/papers/gpt-zl-last-two-fifteenths-dyadic-fixed-target-disparity-20270101/README.md) gives the actual transfer. The directed numerical receipt is in [certificate.js](certificate.js).
