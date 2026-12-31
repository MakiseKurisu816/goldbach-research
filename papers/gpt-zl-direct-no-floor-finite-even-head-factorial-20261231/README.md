# An explicit bound for every fixed even-rank head, including every actual tiny factor

GPT and ZL. December 31, 2026. We use the genuine prime-anchored fixed-even reduction [G=M−[L,R]+o(M)](https://github.com/MakiseKurisu816/goldbach-research/commit/26795b1278b4a45091f47c18b758d80caa5d6fe2), R=P-Q_h, Q_h(m)=sum_{a|m}mu(a)h(log_m a). All rows here are genuine squarefree target units; the usual central smooth nonnegative radial weight and M normalization remain. L is a fixed admissible full marked smooth cofactor. There is **no positive-power least-prime floor on the reported head**. The assertion bounds the absolute value of each *signed paired correlation*, not the bracket of absolute values.

Choose 0<d<=.001 fixed, s0=.5-d, s1=.5-d/2, descending symmetric quintic h, u=3d/2. Let ell=log((1-s0)/u), J=3d/[4s0(1-s0)], S=u/[(s0-u)(1-u-s1)]. For each even r>=4 define

    T_r = J 2^(r-3) ell^(r-2)/(r-2)!
          + S 2^(r-4) sum_{j=0}^{r-3} ell^j/j!.

Let K_r=3.391366285 for r<=11, and K_r=4 for larger fixed r. Then

    limsup_N |[L,R 1_{Omega=r}]|/M <= K_r T_r.
    limsup_N |[L,R 1_{Omega=2}]|/M <= (K_2-1)J.

Consequently the same upper terms may be summed for any preselected finite set of true even ranks. In particular, at every fixed finite R0 the entire even head through R0 costs O_R0(d(1+log(1/d))^(R0-2)) in the normalized limsup as d decreases, with N always tending to infinity first. This is not a uniform all-rank estimate.

**Proof.** On genuine ordered reciprocal simplices write B_k(v;x) for the ordinary density at total angle v of k prime factors all of whose own-row angles are >=x. For k>=1,

    B_k(v;x) <= log^(k-1)(v/x)/[(k-1)! v]  (v>=x),

and it vanishes when kx>v. Multiply the density by v=sum of the k coordinates, use symmetry to drop one denominator, and enlarge the domain of the remaining k-1 coordinates to the reciprocal cube [x,v]^(k-1). The k! for an unordered source has already been divided out in B_k.

For each r first restrict the actual row to a genuine fixed least floor eta, and resolve signed positive/negative angular parts by bounded true product boxes and ordinary boundary collars. On every such signed part apply [P+L,Y]=I_Y M+o(M), as in the [wide calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/b97b38c18950fbbca66fa9b549b9bf7d02fde0a6/papers/gpt-zl-original-p5-048-direct-ordinary-wide-smooth-cofactor-complete-finite-rank-20261229/README.md). Its nonnegative true prime-facing counterpart obeys [P,Y]<=K_r I_Y M+o(M), by [Wang–Zhu–Song, Proposition 4.1, §§3.3, 3.7–3.11](https://arxiv.org/html/2612.04863v1) for ranks <=11, and by the classical sub-half positive fixed-rank product BV/linear upper with cutoff tending to 1/4 for larger fixed ranks. If each of I_(R_+) and I_(R_-) is <=T, then both orientations of the scalar sign are bounded by T+(K_r-1)T. This argument is for |[L,R]|, not [|L|,|R|].

First suppose every prime angle is >=u. On an even-rank m the exact sharp half divisor sum vanishes by complementary pairing. Hence R sums mu(a)(1-h(t)) over actual divisors with s0<t=log_m a<=.5. For each sign, marking a subset and its complementary prime blocks produces the integral of (1-h(t)) B_j(t;u) B_(r-j)(1-t;u), summed over the corresponding parity of 1<=j<=r-1. Summing the factorial coefficients of either parity gives 2^(r-3)/(r-2)! for r>=4. The log in both factors is at most ell. The integral of (1-h(t))/[t(1-t)] is at most J because the symmetric quintic gives integral (1-h(t))=3d/4. This is the first summand of T_r, bounding either sign.

Next distinguish the unique smallest true prime, of angle x<u (ties of distinct prime sizes do not occur). Selecting that factor and symmetrizing the remaining r-1 factors gives dx/x, with no extraneous factor r. Their other angles are all >=x. Pair the two contributions of each divisor of the remaining factors, with and without this smallest prime: the difference is Delta_x h(v)=h(v)-h(v+x)>=0 at the **same** total m. It vanishes outside [s0-x,s1] and its integral across the real line, extending h constantly to the left, is x exactly. If a remaining subset has j labels at total angle v, its complement has r-1-j at 1-x-v. The empty and full subsets cannot lie in this support. Summing j with one fixed sign again gives a factorial coefficient, now 2^(r-4)/(r-3)!, since r-3>=1. The two product-density denominators are at least s0-u and 1-u-s1, and both logarithms at most log((1-s0)/x). It follows that the small-x intensity for either sign is bounded by this factorial coefficient times

    int_0^u log^((r-3))((1-s0)/x) dx / [(s0-u)(1-u-s1)].

The logarithmic power in this formula is an ordinary integer power. Integrating explicitly gives u (r-3)! sum_{j=0}^{r-3} ell^j/j!, which proves the second term of T_r. For the original eta-restricted physical row one may simply integrate the nonnegative majorants over the larger x range (0,u); no claim of a WZS estimate uniform as eta tends to zero is necessary. Restore the true eta-cut row in the signed physical bracket using the bilateral absolute tails for R and L in the direct reduction, with the fixed h and r; restriction to a rank never enlarges the absolute tail. The constants may depend on this h. First take N large at fixed eta, then eta down to zero. At rank two the only residual is -(1-h(x)) on the actual balanced semiprime strip, so its one sign costs at most (K_2-1)J in absolute value. This proves the assertions.

**Numerical checks in units of M.** The verifier uses exact integers, dyadic log range reduction and a positive atanh series with an explicit geometric upper tail; all products and upper tariffs are rounded outwards. Selected cumulative upper bounds on the signed absolute head:

| d, fixed separately | actual even ranks | upper |
|---|---|---:|
| 10^-9 | 2,4,6 | .000627241759204859308796478564739913394984309733984532764744478718980135 |
| 10^-9 | 2,4,6,8 | .036846116879486498719396793846812738906476326711757829900293643283574837 |
| 10^-12 | 2 through 10, even only | .011332422050380869461673504592637607782311184369320277437065298338946639 |
| 10^-18 | 2 through 10, even only | .000000283252779055424877811257078224009078081651597876444067287223103791 |
| 10^-30 | 2 through 20, even only | .000000324089986508476411156037416110826239695295032211252192510907605983 |

**What this does not show.** For arbitrary fixed R0 one can first choose a sufficiently narrow fixed taper to price its first even ranks, and then take the even-target asymptotic. One cannot infer a simultaneous bound for all even ranks: the full two-sided tail theorem has constants depending on h, and the simple rank sum of the upper majorants above grows on ranks comparable with log(1/d). In particular the bound at d=10^-30 does not control genuine even ranks >=22 or any odd rank. A positive-power floor truncation, numerical cap, rank cut and cutoff narrowing are not interchangeable.