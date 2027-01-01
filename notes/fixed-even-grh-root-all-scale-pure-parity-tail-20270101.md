# R42 independent audit — parity-specific extension of the saturated pure divisor plateau

GPT and ZL — January 1, 2027. Round 42. Independently cross-audited. This supplements the fixed selected complete broad-core result in [the R42 full reciprocal audit](fixed-even-grh-root-full-reciprocal-central-collar-20270101.md). It does not introduce a second frequency partition or new complete numerator centers. The original physical result requires ordinary Dirichlet GRH as stated. The present extension of its already-pure divisor sum is an unconditional upper estimate for a signed grouped physical sum, valid with an arbitrary n-only mask. In particular it applies separately on each actual squarefree reflected parity.

## 1. Statement and scale conventions

Let N tend to infinity through even integers, L=log N, ell=log L, T=floor(sqrt N), H=ell^beta, 0<beta<1. Let x=n/N vary on fixed compact central support in (0,1), n a literal prime, b=N−n a positive odd integer. The bounded fixed weight W_N(x) may include the actual reflected radial G_N(1−x) and W_A(x). Write M=S(N) N integral W_A/L^2, with fixed positive integral and S(N) the binary singular series. Any arbitrary n-only mask I(n) in [0,1] is allowed, notably 1_{b squarefree,mu(b)=epsilon} for epsilon in {+1,-1}; it is never imposed on a Fourier frequency.

After the R41 mark removal and t-first argument, the saturated F(w), w=log(T/m), is constant C_H=H integral theta when w>=2H+2 ell^tau for fixed tau<beta. Let R(w/ell) be a fixed smooth log cutoff, 1 for w<=a ell and 0 for w>=(a+1)ell, a>0 fixed. The selected pure expression contains R. Its missing low part is
    C_H/(2L) sum_{n central prime} W_N(n/N) I(n)
                  sum_{m|b} mu(m) [1−R(log(T/m)/ell)] .
The claim is that this entire signed low part is o(M), uniformly in I, separately on either parity. The factor 1−R is zero below w=a ell, and on its support F=C_H eventually because H=o(ell). This proves that the R42 reciprocal identity can use the full divisor set separately on each squarefree parity, without a parity-conditioned prime progression estimate.

Use a smooth dyadic partition in w over w>=a ell through w<=log T, the latter automatic because m>=1. Each supported piece is g_W(w/W), with W in a geometric sequence from comparable to a ell through O(L), g_W compactly supported in one common interval 0<c<=w/W<=C, and fixed derivative bounds uniformly. The transition of R(w/ell) occurs only on W comparable to ell, where normalized derivatives are uniformly bounded; away it is constant. Include C_H in the amplitude of g_W, so its fixed normalized derivatives are O(H). We prove the bound
    |S_W| <= C M H ( W/V^2 + 1/V ),
    V=min(W,L/ell^2),  Y=exp(V),
for each such piece S_W with physical prefactor 1/(2L). Constants are independent of W and I; all large N and W in the prescribed range. For W<=L/ell^2 this reduces to C M H/W. For W>L/ell^2 it remains power-small after summing W.

## 2. Exact signed Fourier grouping and active-u support

Let P be all odd primes <=Y; b odd so excluding 2 has no effect. Split every squarefree m|b uniquely as m=u d, u P-free and d a squarefree product of selected P-primes. Put v=b/u, w_u=log(T/u), D_v=product of all p in P dividing v. Since d runs ALL divisors of D_v, without a further d-cut except the actual smooth radial test, the exact grouped expression for each fixed actual n,u is
    mu(u) sum_{d|D_v} mu(d) g_W((w_u−log d)/W).
The n-only mask I(n) stays outside this subset sum, so parity and squarefree restrictions do not interfere with any pairing. The Fourier convention is g_W(r)=int ghat_W(xi)e(xi r) dxi, e(t)=exp(2 pi i t). Thus the sum equals
    mu(u) int ghat_W(xi)e(xi w_u/W)
          product_{p|D_v}(1−e(−xi log p/W)) dxi,
with int |ghat_W(xi)|(1+|xi|)^B dxi <= C_B H for any fixed B, by the uniform compact support and fixed derivative bounds. No Fourier factor depends on an artificially randomized divisor.

If w_u<cW the grouped test is zero. For w_u>CW+kW with integer k>=0, active support requires log D_v >= kW (otherwise no d reaches the support), so the actual indicator may be bounded by D_v^(delta/V) exp(−delta kW/V), with fixed delta>0. This Rankin factor is included INSIDE the product absolute bound for v, and is not a separate loss of rough density. The resulting local weights are
    h_p=p^(delta/V) |1−e(−xi log p/W)|
        <= C exp(delta) min(1, |xi| log p/W).
For the base shell cW<=w_u<=(C+1)W no Rankin factor is needed but the same upper h_p works. All h_p are uniformly bounded by a constant depending only on delta. Since V<=W, ordinary prime harmonic estimates give
    sum_{p<=Y} h_p/p <= C_delta (1+log(1+|xi|)).
Indeed split at log p = W/max(1,|xi|); the low part is bounded by |xi|/W times sum log p/p up to exp(min(V,W/|xi|)), which is O(1+|xi|V/W) when the cutoff is outside range, actually O(1) if |xi|V/W<=1. If the split is inside the range, the high harmonic interval is O(1+log(V|xi|/W)) <= O(1+log(1+|xi|)). If |xi| is so large the split lies below 2, the same bound follows from V<=W and Mertens. Constants independent of V,W. Hence the v sieve product is only polynomial in 1+|xi|.

## 3. Actual mixed weighted sieve for fixed u

For fixed positive odd P-free u with possible active support, u<=T exp(−cW)<=T. The variable v is positive in a compact interval of length O(N/u), of size comparable to N/u, and n=N−uv is required prime. If (u,N)>1 there are no true central target-unit primes; take (u,N)=1. The central prime condition itself ensures (v,N)=1, since all primes dividing N are below n except possibly n itself, excluded by target-unit flag. In particular no p|N need be counted among actual local weights.

For any such u and h_p above,
    sum_{v: N−uv central prime} product_{p<=Y,p|v} h_p
       <= C S(N) N/(phi(u) L V) (1+|xi|)^B.                 (1)
Only positive weights appear on this upper bound. Proof: separate h_p<=1, represented by independent random forbidden zero residues v≡0 mod p with exclusion probability 1−h_p, from h_p>1, expanded by positive divisor weights c(d)=product_{p|d}(h_p−1), d squarefree using only those high primes. All p|N omitted because real v coprime N. The exact expectation/product expansion over v is valid before applying the inequality.

For d<=N^.01 enforce v=d a. Then a ranges over length O(N/(u d))>=N^.49 up to fixed constants, and sieve N−ud a for primality using primes <=Z=N^.001. Also impose the chosen random zero residues for the disjoint low-prime set; Y=exp(V)<=exp(L/ell^2)=N^o(1)<Z eventually. At each sieve prime the local forbidden count rho(p)<=2; p=2 only the prime-root condition because P excludes 2. If p divides N and ud no central prime can occur (and such d has already been omitted), otherwise prime root exists when p does not divide ud. Additional zero root coincides with prime root only when p|N; those p were omitted, and this omission changes rough product by at most product_{p|N}(1−1/p)^-1 << S(N), a single singular compensation. For p dividing u or d the missing prime root costs ud/phi(ud). In fact u P-free and d lies in high-prime set, whereas selected low-prime residues are disjoint from d,u. Distinct extra root factor relative to the prime root density is <=1−1/p. The prime-root baseline product is O(1/L). A uniform elementary Selberg upper sieve with divisor cut N^.02 gives the Euler product times interval length plus N^.04+o(1): the full Selberg positive diagonal Euler sum has random-product expected log divisor <=2 sum_{p<=Z}log p/p <=.003L, so cutting at .02L retains a fixed fraction by Markov; Selberg square coefficients satisfy |lambda_d|<=product_{p|d}(1−rho(p)/p)^-1<=3^omega(d), and CRT error is level squared times subpower factors. Cases where forbidden residues cover every class have zero count. This verifies the bound uniformly over arbitrary random low-prime sets.

Taking expectation of low-prime exclusion yields per p factor <=1−(1−h_p)/p <=(1−1/p)(1+h_p/(p−1)). In the high-prime expansion the d term contributes c(d)/phi(d), since phi(ud)=phi(u)phi(d); complete Euler sum is product_{p high}(1+(h_p−1)/(p−1)), bounded by product_{p high}(1−1/p) exp(C sum h_p/p). Both sets together supply full rough product product_{odd p<=Y}(1−1/p) asymp 1/V and polynomial Fourier factor exp(O sum h_p/p). The omitted p|N compensation appears only once. The aggregate CRT error over d<=N^.01 is <=N^.05+o(1), since c(d)<=C_delta^omega(d)=N^o(1), negligible compared to N/(phi(u) L V)>=N^(.5−o(1)).

For d>N^.01, use raw count O(N/(u d)) (d<=v<=CN/u, thus the +1 is absorbed). Rankin d^(1/V) gives a factor exp(−.01L/V) <= exp(−.01 ell^2) because V<=L/ell^2. The remaining full Euler product is <=exp(O_delta sum h_p/p), since p^(1/V)<=e. This tail beats all fixed polynomial factors in L, including L V, and is negligible relative to (1). These steps give the claimed mixed sieve uniformly in u, V, W, xi. The fixed central radial weight and the n-only mask are bounded before applying this nonnegative count; no conditional independence is invoked.

## 4. Weighted actual u harmonic uniformly into small u

The positive harmonic over P-free odd u in a dyad X<=u<=2X is O(1/V) whenever X>=Y/2. This extends the earlier R41 proof, which only needed u of fixed positive N-power. Use
    1/phi(u)=(1/u) sum_{a|u} mu^2(a)/phi(a).
For a<=X^(1/3), write u=a j. The integer j has scale X/a>=X^(2/3)>= (Y/2)^(2/3), and is P-free. A simple one-dimensional upper sieve excluding odd primes <=Y^.01 gives its harmonic dyad O(1/V), with divisor cut Y^.05 and CRT error Y^.1+o(1) negligible at this interval scale. The positive Euler sum sum_a mu^2(a)/(a phi(a)) converges. For a>X^(1/3), the tail of this Euler sum is O(X^-c0) for any fixed 0<c0<1/3 by a positive Rankin moment, and unrestricted j harmonic on a dyad is O(1), even if X/a bounded. Thus the claimed uniform P-free dyad bound. If u<Y, P-free odd positive u is only u=1 (since otherwise it has an odd prime factor <Y). This singleton must be kept; its harmonic weight is 1. It lies in at most one w_u shell.

Each active w_u shell has width O(W) and hence O(W+1) ordinary dyads, so P-free u harmonic in it is O(W/V+1_{u=1 in shell}). The Rankin tail exp(−delta kW/V) has geometrically summable shell weights since W>=V. Combining its base and tails gives O(W/V+1) uniformly. No assumption that u is of positive N-power is left.

## 5. Summation and separate parity extension

Combine true fixed-u upper (1), weighted rough u harmonic and Fourier L1 bound. Restoring the physical prefactor 1/(2L) gives
    |S_W| <= C S(N) N/L^2 * H/V * (W/V+1)
           <= C' M H (W/V^2 + 1/V),
as claimed. The constant integral W_A in M is fixed and positive, and absorbs harmless radial bounds.

For W<=L/ell^2 use V=W and sum geometrically over W>=c a ell:
    sum |S_W| <= C M H/ell = o(M).
For W>L/ell^2 use V=L/ell^2; geometric sum of W through O(L) and the O(log ell) number of dyads give
    sum |S_W| <= C M (H ell^4/L + H ell^2 log ell/L) = o(M).
The pure coefficient C_H~H and any original smooth cutoff variation are covered by the fixed derivative assumptions in section 1.

This proves the signed low addition is o(M) for ANY n-only mask, not just squarefree aggregate. In particular we may add all missing tiny m separately on true squarefree mu(b)=+1 and mu(b)=−1 branches. The symmetric even central collar and antisymmetric odd projection of the R42 reciprocal theorem may therefore be identified separately with their original parity-restricted physical selected pole expressions. Far plateau on either actual branch can be paid by the same dyadic estimates: on W>=K H up to O(ell), R41 gives total O(M/K); on W>=a ell the proof here gives o(M) uniformly, and a bounded smooth geometric-midpoint shift depending on n is handled by the uniform Fourier bound. The full divisor extension is stronger than the separate squarefree-only lcm/GRH proof; no parity-conditioned GRH claim is made. The remaining sign of the symmetric central collar and antisymmetric H-scale transition is still unknown; no proof of ordinary binary Goldbach follows.

