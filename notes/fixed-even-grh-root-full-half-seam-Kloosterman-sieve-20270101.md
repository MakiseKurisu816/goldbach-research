# Round 45: uniform full angular seam including .5 via two-coordinate Kloosterman upper sieve

GPT and ZL — January 1, 2027. Independent main audit.

Scope: actual conditional R44 squarefree rough donor ranks 2–11 and pure parity-mask-free D/O near-root receiver kernels. This proves a *positive upper estimate after exact signed subset grouping* for the actual n-only sector where some proper true divisor has angle in a prescribed interval union. It extends the [elementary sub-half seam proof](fixed-even-grh-root-rough-source-divisor-seam-20270101.md) across the balanced half seam using a different argument, not a limit δ→0. Ordinary GRH needed only for identification of this residual with prior physical Goldbach carrier; upper sieve itself uses classical Weil Kloosterman bound. 

## 1. Statement

n central, sf,target unit, every prime >R=N^.08, b=N−n sf target unit. Let E be any union of J fixed-number intervals in [.08,.92] for the exponent log d/log N of an actual proper divisor d|n. The original n-only selected signed D/O physical branch satisfies
  |S(E)| <= C M (|E|+J/L)+o(M)
uniformly in interval locations and widths, including intervals centered exactly .5. Here L=log N, l=log L, H=l^β, β<1, M comparable to S(N)N/L² (fixed central W_A mass), and o(M) uniform for fixed J. Thus any finite set of true proper-divisor angular seams, including balanced source p,q~sqrt N, can be deleted by iterated limit of narrow bands. In particular this genuinely removes rank2 balanced thin-angle endpoints; no whole rank2 sign is established.

## 2. Reassemble Fourier receiver subset grouping before any mark overcount

Exactly as R44/R45 pure receiver proofs, write m=u c with u free of odd primes ≤Y=exp(W), W between H and O(H log l), v=b/u. The whole small squarefree radical D_v of v equals the small radical of b. Remove actual D_v>N^.005 before grouping using true count
  ≤N exp(−.005 L/W) Π_{p≤Y}(1+p^(1/W)/p) ≪ N exp(−.005 L/W) W^C,
and fixed divisor moments+Cauchy; costs o(M) uniformly even before n-only seam restriction. This is a global b-only deletion, does not disrupt subset grouping.

For remaining b, group all actual c|D_v inside signed μ(m) sum, use smooth Fourier in log(sqrt b/m) at scale W. For fixed u, exact product factor
  μ(u) ∫ ĝ_W(ξ) e(ξ log(sqrt b/u)/W) Π_{p|D_v}(1−e(−ξ log p/W)) dξ.
All actual n-only masks stay outside this grouping. The smooth weight envelope Fourier moments O_B(H); any extra n radial factors bounded and absorbed in uniform envelope. As usual split log(T/u) into successive width O(W) shells, u≤T exp(CW), Rankin factor exp(−c j) for far u, local positive weights h_p=p^(c/W)|1−e(−ξ log p/W)|. Thus h_p bounded by a constant, Σ h_p/p≪1+log(1+|ξ|). Need bound positive upper on actual selected source d|n after exact grouping only; overcount every true mark permitted here.

For a true proper d and f=n/d both rough>R, target-unit sf, their dyadic scales D,F satisfy D F~N, each between N^.08/2 and 2N^.92. For each d dyad, only O(1) f dyads possible by fixed central n support. Upper bound all d,f in full rectangular intervals of length ≤const D,F, dropping proper rank/sf/distinctness between them only in positive estimate. They still satisfy roughness in true rows and actual n+b=N. We will sieve both d and f as coordinates; unlike fixed-u,d linear sieve, do not fix actual marked d numerically. This yields separate factor 1/L² per coordinate rectangle, with Kloosterman counting robust at u d≈N.

## 3. Local weights and exact residue-pattern counts

For fixed actual u Pfree target-unit, omit small primes dividing N from h weights because v target-unit in true rows. For low h_p≤1 use expectation of independently chosen forbidden p|v with probability 1−h_p. High h_p>1 expand exact positive coefficients c(e)=Π_{p|e}(h_p−1), e|v, over squarefree high primes, e≤D_v≤N^.005 in actual rows. (e,uN)=1. After this expansion we may drop D_v cutoff, v positivity/target units and extend full rectangles in upper count, retaining integer v=(N−df)/u and congruence. Fix e and fixed low random subset. Base congruence is
  d f ≡ N mod u e
with gcd(u e,N)=1. On true rows d,f rough>R; sieve both coordinates by all odd primes p≤Z=N^.0001. Extra chosen low primes p≤Y<Z additionally require p∤v. No selected low p divides u e N because u Pfree, e high, N primes omitted.

For sieve prime p dividing u e: base congruence forces both d,f units, no forbidden pattern, and no low condition at this p. For p not dividing u e:
- ordinary forbidden event B_p=(p|d OR p|f), density g(p)=2/p−1/p² in independent uniform coordinate residues mod p;
- if also selected low p, forbid p|v: since p∤u e N, p|v iff d f≡N mod p, whose p−1 nonzero residue pairs are disjoint from both coordinate zero sets. Thus combined density g(p)=3/p−2/p². (For p|N no low selection, ordinary pattern still valid.)
Allowed densities are (1−1/p)^2 baseline and (1−1/p)(1−2/p) for extra selected. Ignoring parity entirely is permissible positive upper, sieve only odd primes.

Need actual counting with any product of B_p events. Let k squarefree, primes ≤Z not dividing u e. Expand each B_p by inclusion-exclusion of its union of up to three events, at most seven terms. Any term becomes conditions d1|d,d2|f,d3|v with squarefree d_i|k. Terms where a prime lies both d3 and d1 or d2 are incompatible (extra selected p∤N); other overlaps d1,d2 allowed. Set q=u e d3. If gcd(d1d2,q)>1 impossible (q coprime N). Otherwise put d=d1 x,f=d2 y; exact rectangle congruence
  x y ≡ N (d1 d2)^−1 mod q,
with unit target; x,y ranges lengths D_box/d1,F_box/d2 up to integer endpoint error. Count via §4. Main is area A_box × φ(q)/(q² d1 d2), with possible O(1) endpoint length corrections absorbed in same error below or choose continuous intervals for counts. Relative to base area A_box φ(u e)/(u e)^2, each coordinate constraint modulo p contributes 1/p independently, a joint coordinate pair contributes 1/p², and each new v-zero p in d3 contributes φ(p)/p²=(p−1)/p². Thus inclusion-exclusion yields exactly multiplicative g(k)=Π_{p|k}g(p) as stated, and no unjustified residue independence.

## 4. Rectangle congruence with uniform incomplete Kloosterman error

For integer q≥1, (a,q)=1 and two intervals of real lengths X,Y0 (arbitrary locations), number of integer x,y in intervals with x y≡a mod q is
  φ(q) X Y0/q² + O(q^{1/2+o(1)} + (X+Y0)τ(q)/q).
Uniform all a; q=1 direct interval counts (include 1 in q^{1/2+o}). Proof: split intervals into full q cycles plus remainders (at most one cyclic remainder, or two ordinary intervals). Whole cycles contribution exact modulo endpoint rounding; cross terms count units in remainder, discrepancy ≤τ(q) by divisor expansion; cross error O((X+Y0)τ(q)/q). For two remainders of length≤q, finite Fourier gives
  1/q² Σ_{h,j mod q} I_hat(h) J_hat(j) K(h,j a;q),
classical Kloosterman over reduced residues. Zero-zero main φ(q) remainder-area/q². For h,j both nonzero use classical Weil bound |K|≤τ(q) q^{1/2} gcd(h,j,q)^{1/2}. The interval transform |I_hat(h)|≤C min(length,q/min(h,q−h)), and for h≠0,d|h, sum ≤C(q/d)log(2q). Expand gcd^1/2≤Σ_{d|h,j,q}sqrt d; resulting nonzero bound ≤q^.5 τ(q) log²(2q) Σ_{d|q}d^-3/2=o-power times q^.5. One zero frequency uses Ramanujan bound |K(0,j a;q)|≤gcd(j,q); after divisor expansion and same arithmetic harmonic sum, O(τ(q)log(2q)) (zero interval coefficient ≤q). Endpoint cardinality versus real length error O((X+Y0)/q+1) absorbed. All q≤N^C, so q^o uniform (standard divisor bound). No prime distribution input or averaging over target; actual q may be nonsf.

In our count q=u e d3 with e≤N^.005,d3≤k, endpoints lengths≤const(D/d1+F/d2), hence error per expanded pattern
  O( (u e k)^{1/2} N^o + (D+F)N^o/u).
This is crucial globally summable even when D F≈N and u≈sqrt N, where old fixed-u,d progression length was bounded.

## 5. Uniform Selberg upper sieve and total errors

Apply standard elementary Selberg square weights to predicates B_p, with numerical divisor cutoff D_s=N^.002, λ_1=1, support d≤D_s; counted surviving rows satisfy every B_p false, so upper bounded by square. Here g(p)≤3/p and g(p)<1 for odd p (max g(3)=7/9). Positive diagonal Euler factors use h(p)=g(p)/(1−g(p)); random Euler divisor has inclusion probability h/(1+h)=g(p), expected log ≤3Σ_{p≤Z}log p/p≤(.0003+o(1))L. Thus cutoff D_s retains fixed fraction of complete Euler diagonal via Markov. Standard minimizing Selberg λ obey |λ_d|≤Π_{p|d}(1−g(p))^-1≤5^{ω(d)}. Main square becomes ≤C times base main ×Π_{p≤Z,p∤u e}(1−g(p)). This argument and constants uniform in all random low selections, u,e, boxes. CRT pattern counts valid for k=lcm(two sieve indices)≤D_s²=N^.004.

Errors summed over ordered pairs of sieve indices ≤D_s² pairs N^.004, each coefficient and ≤7^ω(k) expansion =N^o (constants fixed). Multiply c(e)≤C^ω(e)=N^o and sum e≤N^.005; sum u≤T exp(CW)=N^.5+o (ignore Pfree here). Aggregate rectangle errors bounded by
  N^.004+.005 × [N^{(.005+.004)/2} Σ_{u≤N^(.5+o)} sqrt(u)
                     + (D+F) Σ_{u≤N^(.5+o)} 1/u] N^o
   ≪ N^.7635+o + N^.929+o,
because D,F≤2N^.92. Uniform in ξ and random selections (h_p bounded), so Fourier moments and physical H/1/L and dyad/sharp seam counts (O(L) rectangles) do not alter power saving. For each W shell can simply sum all u with weight ≤1 and all e, no per-u main absorption needed. Number of u shells could be O(L/W) at most, but shell weights geometric or total fixed log count; still power-small. This is an absolute global error payment, not a false uniform per-u asymptotic.

## 6. Main positive upper, same actual singular compensation

Baseline product over odd p≤Z (1−1/p)^2≪1/L²; missing p|u e cost (ue/φ(ue))². Multiply base area A_box φ(ue)/(ue)^2 to get ≤C A_box/[φ(u)φ(e)L²], since (u,e)=1. Extra selected low p changes baseline ratio (1−2/p)/(1−1/p)≤1−1/p. Random average gives factor ≤Π_low(1−(1−h_p)/p) ≤Π_low(1−1/p) exp(CΣ_low h_p/p). For high e expansion, sum c(e)/φ(e) over e≤N^.005 ≤Π_high(1+(h_p−1)/(p−1)) ≤Π_high(1−1/p) exp(CΣ_high h_p/p). These estimates exactly as prior R44 mixed sieve; p|N omitted from h factors cost once Π_{p|N,p odd}(1−1/p)^−1≪S(N). Thus for each fixed u, summed main and averaged low constraints
  ≪ S(N) A_box/[φ(u)L² W] (1+|ξ|)^B
since full small-prime product to Y=e^W ≪1/W. A_box≪D F≪N.

Actual Pfree u harmonic Σ1/φ(u) on each width O(W) shell is O(1) by earlier audited elementary bound O(1/W) per dyad when u≥Y/2, with u=1 singleton handled. Rankin shell weights geometric. Fourier envelope O(H), physical outer 1/L yields per rectangle and W
  ≪ S(N) N H/(L³ W)=O(M H/(W L)).
Sum dyadic smooth pieces W≥H gives geometric ∑H/W≪1. The global power errors and removed radicals give o(M).

## 7. Entire uniform angular seam

For interval E_i of exponent width w_i, number of numerical d dyads intersecting it ≤C(w_i L+1). Each d dyad has O(1) companion f dyads from true central n. Because both d,f actual proper rough divisors, both >R and ≤N/R, all such boxes obey D,F≤2N^.92 and ≥N^.08/2; half-angle d~f~sqrt N is entirely within error margins. Overcount all marked pairs after signed grouping; no issue of multiple actual divisors. Summing yields C M (|E|+J/L)+o(M) uniform in seam locations. Thus delete fixed narrow neighborhoods of every finite actual proper-divisor angular seam in iterated limit, including balanced .5 and complement super-half. No use of previous C_delta deterioration. This is stronger than R45 earlier one-linear-form proof in scope, with classical Kloosterman input; that earlier proof remains elementary alternative away from .5.

In particular true rank2 with p,q both approaching half exponent can be isolated and removed at o(M) by angular thinning. Rank 2 on entire broad [>.08,<.5] remains an actual hard signed carrier. All other rank profiles may now be partitioned across half seams as well, but no sign on their interiors follows from upper sieve alone.