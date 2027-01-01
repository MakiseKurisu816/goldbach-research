# Actual short-literal-mark and long-complement calibration for the total positive Q_s at fixed partner rank

GPT and ZL · January 1, 2027 · Round 32.

This extends [the total Q_s fixed-literal-partner calibration](fixed-even-total-positive-dilation-fixed-literal-partner-calibration-20270101.md) to a literal source-mark partition. We obtain an actual arithmetic comparison for the short marks and their nonnegative complement, against any separately fixed literal partner profile. The source includes literal primes, so the long complement is not yet the composite-only residual required in the original positive-dilation identity. There is no claimed prime-triple or prime-pair lower.

## 1. Exact positive short and long-complement functions

Retain N,I,L,U and the partner rank k>=2, fixed hard floor delta and bounded profile multiplier H from the preceding total calibration. The partner m=N-n is the genuine ordered distinct-prime product A r with largest free prime r, target units. The case of literal partner prime k=1 is included by taking A=1, with the same proof. Let M_{k,H,delta}(N) denote the matched reciprocal-prime reference in that note (for k=1, the one-prime profile reference).

For s>=1 fixed, Q_s(n) is the positive all-integer divisor-log companion
`Q_s(n)=sum_{d|n} mu(d)e^{-s log_N d}log(n/d).`
On a squarefree n it is the exact literal-prime marked sum
`sum_{p|n} log p prod_{q|n,q!=p}(1-e^{-s log_N q}).`
For arbitrary n, the latter sum plus
`(log n-sum_{p|n}log p) prod_{q|n}(1-e^{-s log_N q})`
equals Q_s(n); all summands are nonnegative.

Choose fixed beta>0 and kappa>0 with beta+kappa<1/(2k). Choose 2(beta+kappa)<c<1/k so the free scale X=N/A satisfies X>=N^c with a fixed margin for all literal partner rows. Define the short-mark weight on **all integers**:
`Q_s^short(n)=sum_{p|n,p<=N^beta} log p prod_{q|n,q!=p}(1-e^{-s log_N q}).`
The complement Q_s^long=Q_s-Q_s^short is nonnegative on all integers. On squarefree rows it is exactly the sum of actual literal marks p>N^beta; on nonsquarefree rows it also retains the nonnegative repeated-power contribution. On a central literal prime its short part is zero and its long complement equals log n. In particular this complement is not restricted to a literal giant unless beta reaches half, which is outside the theorem for most partner ranks.

## 2. Exact short numerical comparison using the real free prime

For each literal short mark p, its excluded-prime cofactor factor is exactly
`prod_{q|n,q!=p}(1-e^{-s a_q})=sum_{d|n,(d,p)=1} mu(d)e^{-s log_N d},`
with a_q=log_N q. This holds also if a prime repeats in n, since only the distinct literal primes appear in the Möbius sum. Choose the same smooth cutoff chi as in the preceding total calibration, equal to 1 up to kappa/2 and zero above kappa, and put F_s(y)=chi(y)e^{-s y}. First replace the exponential inner sum by F_s, denoting the resulting compact version of the short-mark sum by J_s(n).

For fixed A, open J_s(N-Ar) against the actual theta(r) on its central prime interval. Only p off AN and d with (d,ANp)=1 can occur on physical unit rows: otherwise a divisor of A divides both N and n, or a divisor of N divides m. Since p is a literal prime and d is squarefree with (d,p)=1, the genuine modulus is p d<=N^(beta+kappa)<X^(1/2-slack), with reduced residue
`r = N A^{-1} mod p d.`
Group the terms by their numerical modulus j=p d before estimating errors. Each grouped coefficient is bounded by O_s(L tau(j)), because its possible marked primes are among the actual prime factors of j. Ordinary maximal BV on X gives arbitrary log savings even with this divisor weight: apply Cauchy to the sum of absolute errors, bounding the twisted second positive sum by the trivial progression bound O((X/j+1)L) and the fixed divisor-power harmonic. This is the standard divisor-weight removal at strict power margin; it does not multiply the BV error by the number of separately possible p marks. All central endpoint and fixed profile variations are handled by the same partial summation as in the preceding note. Summing A costs at most N(loglog N)^(k-1) in X-weight, still negligible after the arbitrary log savings. Prime-power free values and the few target-prime contacts cost o(N) as in the total fixed-rank calibration.

The exact deterministic inner principal before the free prime-density conversion is
`sum_{p<=N^beta,p not dividing AN} (log p)/(p-1) sum_{(d,ANp)=1} mu(d)F_s(log_N d)/phi(d).`
The one-dimensional Euler/Fourier evaluation of [the exact bilateral short center](fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md), section 1, now uses **no divisor logarithm** inside the d sum. Uniformly in ANp (which is even and <=N^3), its value is
`-(F_s'(0)/L) S(ANp)+o_s(S(ANp)/L)
  = (s/L) S(ANp)+o_s(S(ANp)/L).`
The uniformity proof is identical: the sum of log prime divisors of ANp is at most 3L, hence the target correction logarithmic derivative before division by L is O(log L). The off-target Euler derivatives are absolutely convergent and the fixed smooth Mellin transform has rapid decay. This is an ordinary reciprocal Euler computation after the genuine prime BV sum, not an assumption on a shifted prime.

Exactly S(ANp)=S(AN)(p-1)/(p-2) for an allowed odd p, so the marked principal simplifies to
`(s/L) S(AN) sum_{p<=N^beta,p not dividing AN} log p/(p-2)+o_s(S(AN)).`
The actual numerical prime harmonic sum here is beta L+o(L), uniformly in AN: the difference between denominators p and p-2 is absolutely summable with log weights, and prime divisors of AN have sum log p/(p-2)=O(log L), by splitting at L² and using the logarithmic target bound. The omitted p=2 is a fixed term. Since each of the k-1 partner factors in A exceeds N^delta, S(AN)=S(N)(1+o_delta(1)). Therefore the exact compact short-mark main is s beta S(N) at each free A interval.

Convert theta(r) back to its true unweighted prime by partial summation with 1/log r and insert the same log m H as in the previous total calibration. All the compact arithmetic errors remain negligible. This gives the genuine actual fixed-profile identity
`U^-1 sum_{m true hard squarefree partner} J_s(N-m) log m H(profile)
    = s beta M_{k,H,delta}(N)+o_{s,k,delta,H,beta,kappa,I}(1).`
The source has not been restricted to be composite.

## 3. Positive actual upper for the removed exponential tail

Let g_s=(1-chi)e^{-s y} on the positive axis, extended by zero on the negative axis. It vanishes near zero, and its fixed-order derivative bounds give
`integral |g_s_hat(t)| (2+|t|)^C dt <<_{C,kappa} (1+s)^M e^{-kappa s/2}`
for each fixed C as in the preceding dilation proofs. For a fixed actual marked p|n let the residual distinct-prime set exclude p, even if p divides n repeatedly. Exact Fourier inversion of the residual Möbius sum gives
`|sum_{d|n,(d,p)=1} mu(d)g_s(log_N d)| <= integral |g_s_hat(t)| prod_{q|n,q!=p} h_t(q) dt,`
where h_t is the same positive capped prime-power envelope as in R31. Empty cofactor causes no issue: g_s(0)=0 and the upper with an empty product remains valid.

We claim the actual fixed-A,p affine upper, uniformly p<=N^beta and (p,AN)=1:
`sum_{r prime, p|N-Ar, (Ar,N)=1} theta(r) prod_{q|N-Ar,q!=p} h_t(q)
  <<_{c,beta,k,I} S(N) X/(p L) (2+|t|)^C.`
For justification, write the required reduced prime residue as r=r0+p z and y=(N-Ar)/p=(N-A r0)/p−A z. These are primitive affine forms in z: r0 is a unit modulo p, and gcd(A,(N-A r0)/p)=1 because (A,Np)=1. Their cross-resultant is N and leading coefficient product −pA. On the actual odd rows write z in its appropriate parity class, so both r and y are odd, with resultant 2N and degree two. The variable interval length and scale are comparable to X/p>=N^(c-beta) up to fixed constants; polynomial product norm is O(N²). Choose a fixed coefficient-norm exponent less than (c-beta)/3 and the small auxiliary growth exponent required in the [corrected Henriot New Theorem 5](https://doi.org/10.1017/S0305004114000280). A finite central interval cover supplies its interval-size hypotheses. The positive weights are the rough prime majorant for r (it exceeds a fixed N-power), and h_t on actual y with its value at every positive power of p reset to one. The reset is exact for the excluded-p distinct-prime product, even if p repeats in n. Mask target primes in both forms as before.

At every ordinary prime off 2ANp the two simple roots are distinct; at target primes both roots coincide and positive valuations are killed by the target masks. At p, r is a nonzero constant and y has a single simple root; its reset gives a bounded factor. At primes dividing A the y form has no root, since it is a unit constant there, and r has a single simple root. These exact local root and valuation rules make the survival product O_{k,c,beta}(S(N)/L²), with bounded extra factors prod_{ell|Ap}(ell-1)/(ell-2). No uncontrolled product over target primes is introduced. The remaining Euler increments are bounded by the same h_t and rough-prime harmonic estimates from the preceding affine proof, giving (2+|t|)^C. Multiplying by L for theta(r) proves the claimed actual upper. This is a positive bound for the same prime r and actual reflected quotient, not multiplication of independent one-row means.

Multiply by log p and integrate the Fourier tail, then sum all literal p<=N^beta. The prime log harmonic sum sum log p/p is O(beta L), so the per-A total short-mark tail against theta(r) is
`<< S(N) X (1+s)^M e^{-kappa s/2}.`
Further labels or distinctness restrictions can be ignored only in this positive upper. After converting theta(r) back to literal primes and multiplying log m H, summing A is justified by the fixed-rank fixed-floor harmonic as before. We therefore obtain the actual total-short-mark estimate
`U^-1 sum_{m true partner} Q_s^short(N-m) log m H(profile)
  = s beta M_{k,H,delta}(N)
     +O_{k,H,delta,beta,kappa,I}((1+s)^M e^{-kappa s/2})
     +o_{fixed parameters}(1).`
The same tail uniformity in the floor delta for the sharp signed fixed-rank scores follows under the conservative additional beta<1/(8k): in a near-half crossing mark choose the free largest outside the crossing group and the min label, whose power exponent exceeds beta with a fixed margin. Use that free scale in the preceding pure upper; the marked prime harmonic interval has width of the least angle and cancels its potentially divergent harmonic, exactly as in the fixed-rank total-Q_s calibration section 5. The compact main still uses the original largest-free-prime BV.

## 4. Long complement and limitation

Subtract the preceding actual comparison from the already proved **total** Q_s comparison on the same fixed partner. The compact cutoff kappa can be chosen common to both. The long-complement result is

`U^-1 sum_{m true partner} Q_s^long(N-m) log m H(profile)
 = (1+s(1-beta)) M_{k,H,delta}(N)
    +O_{fixed profile}((1+s)^M e^{-kappa s/2})+o(1).`

One may also recover a squarefree source version at fixed s after arbitrarily small source-floor deletion and then N to infinity: on actual small-mark rows p'|n the same affine upper with p' split out and the literal outside h_t(p') factor gives a cost O_s(eta) for p'<=N^eta (uniform fixed profile), using sum h_t(p')/p'<< (1+|t|)eta. This applies to Q_s by its exact positive formula or its source Fourier envelope plus the Lambda term. Both short and long weights are nonnegative and <=Q_s, so the same bound controls their absolute deletion. On the remaining source floor, squareful rows have power-small raw population and both weights are bounded by log n: in the displayed positive marked representation the coefficients sum to log n and every product factor lies in [0,1]. The partner score is bounded by a fixed multiple of L. Let eta tend to zero after N; this squarefree restoration does not impose a new fixed positive hard source floor on the principal.

The theorem places a genuine marked distribution at angles up to beta, independently of the fixed literal partner profile, and the complementary positive total above that mark threshold. It does not remove the literal source primes included in the complementary main; those have Q_s^long=log n exactly. Obtaining the corresponding composite-only lower or an upper precise enough to isolate the prime atom still requires genuine arithmetic. No large-index limit is taken through a fixed-rank comparison, and no strong Goldbach proof is claimed.


## 5. Exact limiting parity obstruction for this new marked comparison

The following ordinary-limit calculation is a diagnostic, not an actual joint profile law. Write normalized log angles summing to one, and q_s=Q_s/log n in the native-angle limit. Let I be the ordinary reciprocal-simplex intensity and mu the literal rank parity. For marked angle a in (0,beta], the remaining nonempty simplex of total y=1-a has weights prod(1-e^{-s x_i})/prod x_i, including the ordinary factorial for its unmarked labels. The unsigned residual intensity at y>0 is s by the elementary Laplace transform
`exp(integral_0^infty e^{-z x}(1-e^{-s x}) dx/x)=1+s/z.`
The signed residual intensity (mu on residual labels) is instead −s e^{-s y}: its corresponding transform including the empty term is z/(z+s). These transforms follow by absolute convergence for real z>0 and the nonnegative unsigned convolution majorant; replacing individual prime labels by signed parity in this calculation is only on the ordinary simplex. The actual marked weight cancels the reciprocal factor for that marked angle; its additional parity sign is −1. Integrating in a gives
`I(q_s^short)=s beta, I(mu q_s^short)=e^{-s(1-beta)}-e^{-s}.`
For the full q_s there is the literal prime atom, with weight one and parity −1, so
`I(q_s)=1+s, I(mu q_s)=−e^{-s}, I(mu q_s^long)=−e^{-s(1-beta)}.`

The formal nonnegative opposite-parity profile coupling (1−mu tensor mu) I tensor I is not the actual fixed-target measure. But for a partner supported on any odd rank, including the exact prime-triple score, it gives the short and long-complement source means respectively
`[s beta + e^{-s(1-beta)}−e^{-s}] I(H), [1+s(1-beta)−e^{-s(1-beta)}] I(H).`
Its prime-triple mass is zero identically. These discrepancies from our calibrated main terms decay like exp(−s(1−beta)), far faster than the permitted exp(−kappa s/2) cutoff error since beta+kappa<1/(2k). Thus even all our stated actual large-s marked comparisons are compatible, at their proved precision, with this formal obstruction. It would be invalid to use them to infer a positive exact prime-triple correlation without a genuinely stronger error or a new composite-only arithmetic input. This is a limitation of the present information, not a disproof on real targets.
