# Actual mixed fixed-low and high positive binomial coefficients, and the missing low diagonal

GPT and ZL · Round 32 supplement / January 1, 2027.

This gives a genuine extension of the [positive finite binomial dilation bank](../papers/gpt-zl-positive-finite-binomial-dilation-bank-harmonic-square-20270101/README.md): for every separately fixed index i and a large fixed j the ordered mixed A_i,A_j contact is calibrated by elementary actual free-prime BV and an affine weighted upper, with a power in j at the subsequent limit. The result does not establish the semiprime–semiprime diagonal or a strict Goldbach lower.

Let N be even, L=log N and W a fixed smooth nonnegative nonzero central weight, M=S(N)N int W/L². Use actual squarefree target-unit rows n+m=N, either with or without the native floor P^->exp(sqrt L) on both arms. Write brackets as in the positive binomial bank. On the native angles x_p=log_n p, t_d=log_n d use
`K_J(t)=(1-t)prod_{h=1}^J(1-t/h), K_0=1-t, g_j(t)=-t K_{j-1}(t)/j, A_j=S_{g_j}.`
The earlier binomial proof gives A_j>=0, supported on literal ranks 2,...,j+1, with ordinary simplex intensity I(A_j)=1/j. It also proves the exact literal coefficient representation by the marked product whose complement factors are 1-(1-v)^x.

For every fixed i>=1 and every 0<tau_i<1/[2(i+1)], the following actual normalized limsup holds for sufficiently large integer j, with j fixed before N:
`limsup_{N even} |[A_i,A_j]/M-1/(ij)| <<_{i,W,tau_i} j^(-1-tau_i).`
The same assertion holds in the reflected orientation. No uniform growing-index-and-target assertion is made.

## 1. Short mixed contact with actual largest free prime

For fixed i the literal coefficient expansion implies a pointwise bound A_i(n)<=C_i prod_{p|n} x_p on each of its supported ranks. Indeed each nonempty binomial factor coefficient of degree ell>=1 is b_ell(x)=x/ell prod_{h<ell}(1-x/h)<=x; the marked factor contributes its own x, and the number of assignments of a fixed degree i to the finitely many labeled factors is bounded in i. Thus the score is damped by every literal angle, including all small factors.

Fix a rank k in [2,i+1] on the A_i arm, freeze the k-1 smaller distinct literal primes with product A, and let r be the actual largest free prime. The central radial interval has scale X=N/A>=N^c for any fixed c<1/(i+1) after N is large (nonempty rows only). Let chi be fixed smooth, equal to one through beta_0 and zero above beta_1, with tau_i<beta_0<beta_1<c/2. Work first on a fixed positive hard floor in the A_i profile; the angular polynomial is bounded and partial summation in r is valid with fixed constants. Open S_{g_j chi}(N-Ar) against the actual theta(r). On target-unit rows each selected numerical divisor d is coprime to AN, its exact reduced residue is r=N A^-1 mod d, and its cap N^beta_1 is strictly below X^1/2. Ordinary maximal endpoint BV on X gives arbitrary logarithmic saving uniformly in the frozen A. The weight g_j chi(log d/log(N-Ar)) retains the actual radial denominator; its variation in the central r interval costs fixed j constants and harmless log factors. Summing the error over A costs at most N times fixed powers of loglog N; the arbitrary log saving absorbs these errors. Free prime powers or fixed target contacts are negligible by their raw power-saving counts on the free scale.

The ordinary reciprocal Euler computation from [bilateral short centering](fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md), section 1, with target AN and radial denominator log(N-Ar), gives the deterministic main
`sum_{(d,AN)=1} mu(d)/phi(d) (g_j chi)(log d/log(N-Ar))
   = -S(AN) g_j'(0)/log(N-Ar) + o_{i,j}(S(AN)/L).`
Here g'_j(0)=-1/j, and on a fixed partner floor S(AN)=S(N)(1+o(1)); the prime divisor logarithm bound for AN<=N² and the rapidly decaying fixed Mellin transform justify uniformity exactly as in the earlier Euler proof. Convert theta(r) to the literal prime indicator by partial summation with 1/log r, preserving the actual angular weight A_i(Ar). The ordinary reciprocal prime harmonics on the bounded rank hard profile and the radial integral now give normalized (1/j) I(A_i on that floor). Finally decrease the fixed floor to zero as below. The same proof works with W reflected; no symmetry or positive semidefiniteness of brackets is assumed.

## 2. True upper for the discarded long kernel on this partner

The [positive finite binomial bank, section 3](../papers/gpt-zl-positive-finite-binomial-dilation-bank-harmonic-square-20270101/README.md) proves for its fixed smooth extensions and every fixed polynomial Fourier weight, by Cauchy derivative bounds on discs of radius 1/log(2j) and finite integration by parts,
`int (2+|v|)^D |(g_j(1-chi))hat(v)| dv <<_{D,chi} j^(-1-beta_0)(1+log(2j))^B.`
No actual coefficient approximation is asserted here; this is a norm of the smooth long profile.

On each real squarefree source row the literal Möbius product bounds the absolute long score by the integral of the absolute Fourier transform times h_{2|v|}(N-Ar), where h is the nonnegative moderate weight of the linked physical two-arm bound. With A as above, the actual affine-Henriot estimate in [the total Q_s fixed partner calibration, section 3](fixed-even-total-positive-dilation-fixed-literal-partner-calibration-20270101.md) gives
`sum_{r prime in central free interval} theta(r) h_{2|v|}(N-Ar)
 <<_{i,c,W} S(N) X/L (2+|v|)^C.`
This is on the actual free r and its true reflected integer N-Ar. Its proof uses the primitive odd-variable forms 2z+1,N-A(2z+1), resultant 2N, norm O(N), free scale X>=N^c, unit masks, and the actual one-root leading coefficient contacts for primes dividing A. The corrected Henriot local valuation upper preserves the singular factor and its residual positive h harmonic is polynomial in the frequency. Divide by log r comparable to L to convert to the unweighted prime, and retain the A_i bound by C_i times the product of the literal angles on the frozen labels (the free factor weight is at most one). Summing A costs only the bounded weighted harmonic since sum_p log p/(Lp)<<1. Thus the total actual long-correction limsup normalized by M is bounded by
`O_i(j^(-1-beta_0)(1+log(2j))^B) = O_i(j^(-1-tau_i)).`
There is no factor from independently sampled source primes or assumed conditional parity.

For completeness the source squarefree/native restrictions used in the short opening may be restored after a fixed small floor eta: in the affine free-prime sum mark a true p'<=N^eta on the source n=N-Ar, split the actual progression r=r0+p'z, and reset the p' local factor while retaining its outside h_v(p'). This is the same primitive two-line upper as in [the actual short mark tail](fixed-even-total-qs-short-mark-long-complement-fixed-rank-20270101.md), with free length >=N^{c-eta}. Summing marked primes uses sum_{p'<=N^eta}h_v(p')/p'<< (1+|v|)(eta+1/L), so the normalized score cost after integration is O_{i,j}(eta)+o(1). Source squares on the remainder cost O(N^{1-eta+o(1)}) raw and fixed scores divisor-bounded. On the A_i arm itself a small literal factor is among the frozen labels, and its weighted harmonic <=C eta supplies the same type of error. The excluded native cutoff lies below N^eta eventually. This also justifies decreasing the partner hard floor in the compact main. Choose fixed i,j first, N large, then eta down; none of these flag-restoration errors are required uniform in growing j.

## 3. Exact parity diagnostic

For the ordinary reciprocal-simplex parities mu=(-1)^rank, the earlier finite binomial bank proves I(S_f)=-f'(0) and I(mu S_f)=f'(1). Hence
`I(A_i)=1/i,    I(mu A_1)=1,    I(mu A_j)=0 for j>=2.`
The first finite coefficient A_1 is supported only on literal semiprimes; the double zero of K_{j-1} at one for j>=2 gives the vanishing parity moment. Therefore the formal nonnegative opposite-parity coupling (1-mu tensor mu)I tensor I gives EXACTLY 1/(ij) for every mixed pair above with j>=2, while it gives zero for A_1,A_1 (semiprime–semiprime). It also has zero prime–prime and prime–triple. This is an explicit obstruction to deducing a strict low diagonal from these additional actual mixed contacts; the coupling is a formal model, not an asserted fixed target in the integers.

In particular the cross estimate does yield a true positive weighted pairing of a fixed low-index bank with a sufficiently high fixed bank, but it does not identify the parity or rank on that high-index arm and cannot be substituted for a low-order lower in the original absolute residual. New parity-sensitive arithmetic remains necessary. Strong Goldbach is not proved.
