# Uniform removal of actual rank two on one arm of the bilateral divisor-log score

GPT and ZL · January 1, 2027 · Round 31.

**Scope.** This is an actual uniform rank-two bound for the bilateral product of smooth source scores, on target-unit central rows. One arm uses the signed cutoff of [the preceding compensation note](fixed-even-original-signed-half-weight-semiprime-even-rank-compensation-20270101.md); the other arm may use any fixed admissible smooth cutoff. The rank-two bound on the first arm is independent of the distinct-prime rank of its partner. No uniform simultaneous shrinking of both cutoffs or control of higher ranks is asserted.

Let N be even, n in the fixed central I, n'=N−n, L=log N, U=S(N)|I|. For each admissible fixed f use the original exact source-log score
```
W_f(n)=sum_{j|n,j>=n/T0} Lambda(j) sum_{d|n/j} mu(d)(1−f(log_N d)),
T0=N^(1−epsilon_s).
```
The smooth signed cutoff of the previous note is given by
```
(1−a) w_f(a)=−a chi(a/a0)+B_h(a),  w_f=1−f,
```
where chi=0 near0, chi=1 above a0, 0<=chi<=1; B_h is the smooth half transition on [.5−h,.5−h/2]. Take epsilon_s<a0/2 and small relative to the half transition, in addition to the original BV margin. The other arm g is any fixed smooth compactly extended cutoff satisfying the original requirements (possibly signed), with its own fixed source threshold inside the BV margin.

The precise bilateral scores of [the exact bilateral smooth source centering](fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md) are S_f(n)=Lambda(n)−B_f(n)=sum_{d|n} mu(d)w_f(log_N d)log(n/d), and similarly S_g. These are exactly the above W_f,W_g with ALL j labels admitted (the complete divisor logarithm). We prove the bound for these exact S_f,S_g, and the same proof also covers the one-arm original j-cutoff versions W_f,W_g. We require (nn',N)=1 as in the actual target-unit bilateral bank; no discarded target-nonunit bilateral term is inferred negligible merely because a prime-facing one is negligible.

## 1. Actual first-arm rank-two bound, including its original j cutoff

Write n=pq with distinct literal odd primes p<q. Put a=log_N p,b=log_N q,A=a+b=1+O_I(1/L). The only possible j labels in the exact squarefree score are p and q. In S_f both contribute, giving −log q w_f(a)−log p w_f(b). In the original W_f the q label is always admissible, and p may be inadmissible when small; no further term is present.

If a lies between a0 and the half transition, and hence away from the half collar, then w_f(a)=−a/(1−a), w_f(b)=1, and p is admissible because epsilon_s<a0/2. Consequently
```
S_f(pq)=W_f(pq)=L a[(A−a)/(1−a)−1] = O_I(1).
```
This is an exact elementary score calculation; it does not assume q independent of the partner. For p in the origin range a<=a0, w_f(a)=−a chi(a/a0)/(1−a), w_f(b)=1. Whether or not the p label is admitted, |W_f(pq)|<=C log p. In the half collar a∈[.5−O(h),.5+O_I(1/L)], both labels are admitted and |W_f(pq)|<=C L. The constants are absolute for a0,h in the stated ranges (apart from the fixed I). These three pointwise bounds hold on **all actual distinct semiprime rows**, not only those satisfying a later hard rough floor.

## 2. True partner-weighted upper sieve, with absolute fixed g Fourier norm

For real t, define the same nonnegative multiplicative h_t as R30:
```
h_t(l^nu)=min(2,|t| a_l)+a_l,  a_l=min(1,log l/L), nu>=1.
```
The all-integer envelope in [the marked Fourier reduction](fixed-even-whole-source-fourier-marked-hard-rough-reduction-20270101.md) gives |W_g(n')|<=L integral |ghat(t)| h_t(n') dt, including all repetitions and the original j threshold. The same envelope applies verbatim to exact S_g(n') because its complete j divisor logarithm is obtained by allowing every j in the all-integer proof. Hence both |W_g| and |S_g| are majorized by L times this Fourier envelope; no assumption on partner rank is needed.

For each off-target literal p<=sqrt N we claim uniformly in t
```
sum_{q prime: pq in I, (pq(N−pq),N)=1} h_t(N−pq)
   <<_I S(N) N/(p L²) (2+|t|)^C.
```
To prove this, on odd rows q=2z+1 use the primitive distinct linears Q1=2z+1, Q2=N−p(2z+1). Their interval scale and length are comparable to X=N/p>=sqrt N; product coefficient norm O(N), resultant 2N, leading product −4p. Since p is odd and off target the forms are primitive. Apply [Henriot's corrected New Theorem 5](https://doi.org/10.1017/S0305004114000280), with the same fixed growth/length constants and valuation-density calculation as R30 §3. The Q1 prime is majorized by the multiplicative rough mask with trial floor N^.1; indeed actual q>=sqrt(uN)>N^.1. The partner weight h_t(Q2) is nonnegative with prime-power values <=3, and both weights are masked to zero at target primes. The scale X>=sqrt N easily meets the polynomial coefficient norm margin with the fixed exponent .1 and fixed length exponent 1/2 after constant endpoint subdivisions. This invocation is independent of a0,h.

At every odd prime outside pN the two roots are distinct and simple. At odd target primes the roots coincide (positive valuations have zero weight by the masks); at p the second form is a nonzero constant and only Q1 has its simple root. At 2 both values are odd. The union-root product is O(S(N)/L²), the additional factor at p is at most (p−1)/(p−2)<=2. In the corrected valuation sum, the first-arm trial rough increments have bounded harmonic sum; the second-arm upper increments are at most h_t(l)/(l−1). Separate the ranges below/above exp(L/(1+|t|)) as in R30 to bound their total by O(log(2+|t|)), so their Euler product is O((2+|t|)^C). All other local valuation terms were checked above. This proves the displayed claim for the actual partner weight, not a model distribution.

## 3. Uniform bilateral removal

Combine the fixed-p partner bound with the score envelopes. The origin range contributes, after dividing by U, at most a constant depending only on fixed g and I times
```
sum_{p<=N^a0} (log p)/(pL) << a0+o(1).
```
The half collar contributes that constant times the actual prime reciprocal harmonic on angles [.5−O(h),.5+O(1/L)], which is O(h)+o(1). Elsewhere the O(1) first-arm score, rather than L, gives the extra 1/L times sum_{p<=sqrt N}1/p=O(log L/L). The partner Fourier norm needed here is only integral |ghat(t)|(2+|t|)^C dt, finite for any fixed g. Therefore
```
U^(-1) sum_{n in I, (nn',N)=1, n squarefree, omega(n)=2}
     |S_f(n) S_g(n')|  <<_{g,I} a0+h+o(1).
```
The identical bound holds with either or both original cutoff versions W in place of S, by the explicit source-log check in §1 and unchanged all-integer envelope in §2. Neither rank nor small-factor restrictions on n' are used. Thus the **actual** semiprime debit on one arm of a bilateral product can be made arbitrarily small after fixing the other smooth cutoff g. This is stronger than applying separately the fixed-rank one-arm approximation; no partner rank cutoff is exchanged with h or a0.

The asymmetry is essential to the proof: the implied constant contains a polynomially weighted Fourier norm of g, which need not be bounded when g's own transition widths shrink. Do not conclude that both arms' rank two can be simultaneously removed at arbitrary tolerance by taking both pairs of widths to zero. Nor does this prove a bilateral sign on the remaining actual ranks or restore prime-pair positivity. All arithmetic comparisons here are on the actual fixed target and target-unit rows.
