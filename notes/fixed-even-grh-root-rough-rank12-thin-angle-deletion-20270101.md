# R44 elementary rank-12 thin-angle deletion (replacing Henriot)

GPT and ZL — January 1, 2027. Round 44. Independent main proof audit. See [actual whole medium-row deletion and finite rough composite donor](fixed-even-grh-root-whole-medium-row-finite-rough-composites-20270101.md). Conditional on the audited actual Ramaré medium-prime deletion and pure squarefree reciprocal receiver kernel. This removes rank 12 only; ranks 2–11 and the Goldbach sign remain open.

## 1. Source and fixed angle

For each fixed 0<epsilon<.001, extend the actual medium short-prime deletion to R_e=N^(1/12−epsilon) using the fixed-positive Fouvry inequalities at modulus w=.5+o(1). The n-only rank-12 sf flag remains exact on marked n=p s as omega(s)=11; actual short p and long s previously audited. Tiny products D≥U have o(M) actual error; on all other rows the scalar Vaughan identity gives either zero or −log n on true rough composite n. Thus surviving rank-12 donors have every prime in I_e=(N^(1/12−epsilon),N^(1/12+11epsilon)]. In particular p>N^.08 and p<N^.1. We may upper-bound their true n-only mask by selecting any p|n in I_e, counting all actual marked p. This upper bound is used only AFTER exact signed grouping of receiver divisors. Mertens gives sum_{p∈I_e}1/p = O(epsilon)+o_epsilon(1), with an absolute O constant.

## 2. Two-sided smooth pure receiver grouping

Let L=log N, ell=log L, T=sqrt N, H=ell^beta, 0<beta<1. The actual pure D/O kernel is a finite smooth dyadic sum on W∈[H,O(H log ell)], with fixed normalized derivative bounds O(H), radial center s=log(sqrt b/m), b=N−n. Let each piece be g_W(s/W), supported |s/W|≤C, and Fourier convention e(t)=exp(2 pi i t). The actual shift log(sqrt b/T)=O(1) on fixed central support, so the transform differs only by a unit phase depending on n. If the full radial envelope contains additional smoothly n-dependent factors, use the same uniform Schwartz Fourier envelope as R42. Any n-only mask, including squarefree parity, stays OUTSIDE the subset sum.

Put Y=exp(W), P={odd primes≤Y}. For each actual squarefree b, split m=u d, u P-free, d dividing D_v=∏_{q∈P,q|v}q, v=b/u. Since u P-free, D_v equals the full P-small radical of b. Before grouping discard globally true b with D_v>N^.01. Their number among b≤N is at most
  N sum_{d>N^.01, d squarefree P-smooth}1/d
  ≤ N exp(−.01 L/W) ∏_{q≤Y}(1+q^(1/W)/q)
  ≪ N exp(−.01 L/W) W^C.
Here d|b implies count≤N/d, no rounding error; all d are genuine. Since W≤O(H log ell), L/W≫ell^A for every fixed A, so fixed divisor moments and Cauchy pay all physical logs, H, τ(n), τ(b), and the O(log log ell) dyadic pieces. The omitted contribution is o(M), even before grouping. This b-only cutoff is n-only (b=N−n), so it never interferes with d-subsets.

On remaining rows, for each u the exact subset sum is
  μ(u) ∫ ĝ_W(zeta) e(zeta log(sqrt b/u)/W)
                 ∏_{q|D_v}(1−e(−zeta log q/W)) d zeta.
The envelope has ∫ |ĝ_W(zeta)|(1+|zeta|)^B d zeta≪_B H. Actual active support requires w_u=log(T/u)≥−CW−O(1). Hence u≤T exp(C'W). For w_u>C'W+kW, log D_v≥kW; multiply absolute product by D_v^(delta/W) exp(−delta k) for fixed delta>0. Base shell uses the same upper local weights. Define
  h_q=q^(delta/W)|1−e(−zeta log q/W)| ≤ C_delta min(1,|zeta| log q/W).
They are uniformly bounded, and ∑_{q≤Y}h_q/q≪_delta 1+log(1+|zeta|) by splitting at log q=W/max(1,|zeta|), Mertens and ∑log q/q≪log Y. Shell weights exp(−delta k) are summable. Source log n/L and radial factors are bounded. Thus it suffices to prove the actual fixed-u mixed upper estimate after exact grouping:
  ∑_{v central, n=N−uv true, P_small radical≤N^.01, p|n} ∏_{q∈P,q|v}h_q
     ≪ S(N) N/[φ(u) p L W] · (1+|zeta|)^B                         (1)
uniformly in p∈I_e, where n is rough>N^.08. No need to retain true rank 12 in the positive upper bound.

## 3. Elementary mixed sieve with fixed numerical u and marked p

Take (u,N)=1, u odd P-free, and p∤uN (otherwise no true marked row), p>N^.08≫Y. All actual v coprime uN and odd. Ignore primes dividing N in the P set, because v target unit; the resulting omitted rough product costs at most ∏_{q|N,q>2}(1−1/q)^−1≪S(N), where S(N) is the actual Goldbach singular series.

For h_q≤1, represent the factor h_q on divisibility q|v by independent random forbidden-zero constraints with probability 1−h_q. For h_q>1, expand positive c(e)=∏_{q|e}(h_q−1) over squarefree e|v supported on high P labels. On retained actual rows e≤D_v≤N^.01. All expansions are exact and positive; only after this expansion may we drop D_v≤N^.01 and other discarded restrictions in the upper count. Thus no large-e tail with missing reciprocal marked p occurs.

Fix such e≤N^.01. We have (e,uNp)=1. Write v=e y, and from p|n=N−u e y obtain y≡y0=(N/(u e)) mod p, a nonzero residue. Put y=y0+p j and n/p=A−u e j, A=(N−u e y0)/p integer. Actual central j interval has length O(N/(u e p)) and can be enlarged to a comparable numerical interval, since p<N^.1, e≤N^.01, u≤T exp(C'W), so length≫N^.39−o(1). Restrict the single parity of j for y odd; then n/p odd as N even. This changes step by 2 only. Use odd sieve primes ≤Z=N^.001. Since n/p is genuinely rough>N^.08, it has no root of this linear form modulo any of these primes. At q|u e, constant A is nonzero mod q (q≠p, and (u e,N)=1), so no prime root; otherwise exactly one. Independently chosen low-h zero constraints for q∈P are q|v, equivalently q|y. These q satisfy q∤u e p N by construction: u P-free, e uses only high-h primes, p>Y, and N primes omitted. Hence each selected extra zero root is distinct from the root of n/p. All such q≤Y<Z. At odd q the local forbidden count is 0,1,2, never all classes.

Use the standard uniform Selberg upper sieve, as in R42, with squarefree divisor cut D_s=N^.02. The complete positive diagonal Euler sum retains a fixed fraction when cut there: its Euler product expected log divisor is ≤2∑_{q≤Z}log q/q<.003L eventually, Markov at .02L. Sieve coefficients can be bounded by 3^omega(d), and CRT errors in the length count by D_s² N^o=N^.04+o(1). Thus count ≤C (N/(u e p)) times the local Euler density product + N^.04+o(1), with C uniform in p,u,e and random subsets. The baseline one-root product is O(1/L); missing primes q|ue cost ≤ue/φ(ue). Each extra selected q gives ratio (1−2/q)/(1−1/q) ≤1−1/q. Averaging the independent constraints yields ∏_{low q}(1−(1−h_q)/q) ≤∏_{low q}(1−1/q) exp(C∑low h_q/q).

Now multiply c(e) and sum e≤N^.01. Since (u,e)=1, baseline count is C N/(φ(u) p L)·c(e)/φ(e) times low factors. Complete its positive Euler sum ≤∏_{high q}(1+(h_q−1)/(q−1)) ≤∏_{high q}(1−1/q) exp(C∑high h_q/q). Together low and high produce the full P rough product O(1/W) times the one singular compensation for q|N and Fourier polynomial from ∑h_q/q. Total main ≤C S(N) N/[φ(u) p L W] (1+|zeta|)^B. Error sum over e≤N^.01 is ≤N^.05+o(1), since c(e)≤C_delta^omega(e)=N^o uniformly; this is absorbed by the same right side even for largest u,p (N/[φ(u)p]≥N^.4−o(1)). This proves (1). No use whatsoever of Henriot or a distribution theorem for rough composites.

## 4. Sum true marks and shells

Sum (1) over actual possible p∈I_e. Every rank-12 survivor has at least one such mark. This is a positive overcount AFTER receiver grouping; overlap is harmless, and all source n parity or rank masks can be dropped in the upper bound. By the harmonic interval bound, fixed-u estimate gains factor O(epsilon)+o_epsilon(1).

For P-free u≥Y/2 each dyadic harmonic ∑1/φ(u)≪1/W, exactly the R42 elementary proof via positive divisor expansion and simple small-prime sieve. Below Y only u=1 occurs; keep its harmonic 1. Every w_u shell has width O(W), so harmonic O(1); geometric Rankin tails sum. Combining these with Fourier envelope O(H), actual outer factor 1/L, and the fixed-u bound proves
  |S_W(rank12)| ≪ (epsilon+o_epsilon(1)) S(N) N/L² · H/W.
The geometric bands W≥H sum to O(1) in H/W, so overall limsup absolute normalized rank-12 contribution ≤C epsilon, C independent of epsilon. The already-deleted true bad b have o(M) error. If full pure reciprocal extension includes larger W, first use its previously audited rough-source mixed weighted upper tail, or retain the present proof only for the stated compact D/O dyadic kernel; no silent extension to a hard mask. Let epsilon→0 after N→∞. This deletes true rank 12 modulo o(M). Existing fixed-angle Ramaré deletion at original R=N^.08 remains valid on ranks≤11, so the residual can use its original threshold and rank≤11; no threshold limit needed on those ranks.

No sign or little-o claim for remaining ranks 2–11. All sums are on actual same-N n,b and genuine subset divisor support.
