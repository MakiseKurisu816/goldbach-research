# Near-half actual middle lower above 1.092 prime units: rank and Möbius half-divisor minorant

GPT and ZL · January 1, 2027 · Round 22. This strengthens the [Round 21 bound](fixed-even-certified-angular-minorant-middle-lower-20270101.md) on the same genuine selected near-half sector. It is not a proof of Goldbach. The complete 215 integer coefficients and independently executed directed verifier are in [verify_nearhalf_rank_mobius_minorant_20270101.js](../scripts/verify_nearhalf_rank_mobius_minorant_20270101.js).

## Actual comparison and pointwise polynomial

Use the actual Round 20/21 linear functional L, prime principal P0, literal prime slope .499–.501, positive hard-rough t, n=N−p_s t central, and Y=N^.08. Ignore squareful contacts at the same negligible cost as in those notes. All angles below are log_N p, so T=log_N n lies in (0.999,1) for sufficiently large N. The bins have integer milliangle endpoints 80,100,120,...,460,476,500,524. A word specifies a multiset of bins among distinct prime divisors. The 215 nonzero coefficients c_j are integers divided by 10^6, with each selected word's upper endpoint sum ≤524. They therefore use only genuinely supported numerical divisors d≤N^.524.

For squarefree n let K=ω(n), B(n)=#\{d:1≤d<√n,d|n\}=2^(K−1), and M(n)=Σ_{1<d<√n,d|n} μ(d). Define

D(n)=Σ_j c_j count_j(n) − .017258(B(n)−1) − .089358 M(n).

Both extra terms are exactly short numerical divisor sums, with d<√n≤N^.5, bounded absolute coefficients. On the intermediate tiny-floor and anchor-difference rows, define them as sums over nonunit d<√n with P^-(d)>Y (count or μ respectively). This is identical on the final R_Y support, retains actual selected divisor cap, avoids any selected d sharing the transfer anchor u≤Y, and makes the absolute selected feature bound independent of the tiny-floor rank. Their moving cutoff is handled by the same radial bracketing and positive endpoint-error comparison as Round 21. They are not a new assumption about arbitrary free complement coefficients. All three sums have actual arithmetic principal by the same BC tiny-floor numerical comparison and FR/Fouvry short-anchor transfer. Signed terms and approximation gaps must retain absolute coefficient weights.

For a vector k of bin multiplicities use integer sums L_k,H_k of lower and upper endpoints. No giant (all factors≤.524) implies L_k≤1000≤H_k. A unique giant above .524 leaves a residual with L_k≤476. In the latter case all residual divisors are below √n, so B−1=2^K_res−1 and M=−1 if composite, while the prime case is identically zero. In the no-giant case with even K, M=−1 from complement symmetry; for odd K, enumerate each subword/complement pair once. For subword u, multiplicity b=∏binom(k_i,u_i), sign (−1)^|u|. It is certainly the shorter side if H_u<500 or L_complement≥500, certainly the longer side if L_u≥500 or H_complement<500, and otherwise contributes between −b and b. Remove the unit with −1. This encloses the true M even when the sizes vary inside the bins; integer endpoint tests are valid since 499.5<T*500<500. The integer program certifies both extremes.

The exhaustive recursion checks 12,084 no-giant profiles, 221 nonempty giant residual profiles, 6,040 odd-rank no-giant profiles, 18,345 inequalities (including repeated extremes). Maximum score for no giant is 0; the maximum excess over 1000 max(524,1000−H_k) for giant is −2. Prime n contributes zero. For a true giant q, log_N q≥max(.524,T−H_k/1000), hence uniform scaling by 1−O(1/log N) absorbs the small T shift. Negative D is harmless. Thus on actual n the scaled log-weighted D minorizes the actual composite giant log tag, with cutoff q>N^.524 (no extra low-end strip).

## Directed principal

Write H_j=∏log(u_i/l_i)^j_i/j_i!. The same directed Buchstab recurrence as R21 gives .561178850≤ω(u)≤.561740573 for u in [5.95,12.5]. Exact atanh interval arithmetic at scale 10^21 gives

* weighted selected H sum between .122110737645745192664 and .122110737645745192874;
* weighted absolute H sum ≤1.122163409798408184594.

For the two additional half-divisor features the normalized angular variables a_i/ .08 ≥1 have total ≤6.25. The rank-j harmonic simplex integral is (1/j!)∫∏dx_i/x_i over that domain. The exact grid uses x_i−1 in cells of width .001, per-cell factor bounded by 1/(1000+i+1) and 1/(1000+i), lower cells fully contained and upper cells touching the simplex. Directed convolution at scale 10^15 and summation over j=1,...,6 gives the nonunit rank harmonic [3.069107998367,3.072617401478] and signed Möbius harmonic [−1.001745516375,−.998236113264]. The same Buchstab enclosure applies on these d≤√n. Hence principal upper for B−1 is 21.57517324645 (rounded up to 21.575174) and principal upper for M is −6.99502714762 (use −6.995027). Since their coefficients are negative, the uppers yield a lower bound. The main selected lower uses .561459×weighted sum minus .000282×absolute sum, all divided by .08. The exact rational combination and subtraction of the already actually priced q>N^.919 composite tags (≤log(.081/.08)) give a net strict lower >1.0933 P0.

With prior controlled comparison errors chosen sufficiently small, this proves L(S_middle)≥1.092 P0 on the stated genuine selected near-half measure, both branches. From actual conservation L(S_middle)+L(θ)=(κ+1)P0+small and κ<2.895, obtain L(θ)≤(2.803+ε)P0. The improvement is from .735 to 1.092 in the composite lower (roughly 49% relative improvement). Individual rank deficiencies and the full missing signed correlation remain unresolved. No unconditional general 1+1 theorem follows.
