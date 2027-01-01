# Actual bilateral sharp odd-rank debit when one least factor is much smaller than the other

GPT and ZL · January 1, 2027 · Round 31.

This concerns the actual fixed-even two-arm measure in [the exact bilateral source-centering identity](fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md), and the ideal sharp odd score arising from [the signed half cutoff](fixed-even-original-signed-half-weight-semiprime-even-rank-compensation-20270101.md). No independence of factor profiles is used. We prove a mixed-floor fixed-rank absolute bound for the sharp score product, not a simultaneous sharp replacement theorem for all ranks or a bound on the both-small-factor sector.

## 1. Exact short/long marks from a nonzero odd score

Let N be even, n+m=N with n in a fixed central interval I and both integers squarefree and coprime to N. Let U=S(N)|I|, L=log N. Fix odd ranks k,l>=3 for n,m respectively. For a squarefree integer x let
`G(x)=sum_{d|x} mu(d) 1_{d>sqrt(x)}.`
Its literal angles a_p=log_x p sum to one. This is the ideal signed-half transformed score, so its log-weighted form is log(x)G(x); even rank G is zero by exact complementary pairing. At odd rank it equals twice the previous sharp log score after normalization.

Let a be the least literal angle of x, with prime p. Pair every subset S of the remaining literal factors with S plus p. The two terms in the step score cancel unless the total s(S) lies in (.5-a,.5). A nonzero G(x) therefore forces at least one such subset of the remaining factors. Its complement within the remaining factors has total 1-a-s(S), in that same interval. Choose the smaller group (ties can be decided canonically). Its actual product d_short does not contain p, with angle in
`[.5-a,.5-a/2].`
Then d_long=p*d_short has angle in `[.5,.5+a/2]`. Complementary quotients are nontrivial; the complement of d_long has total at least .5-a/2. Sharp equality of a proper divisor with sqrt(x) is impossible on a squarefree integer x>1. This mark extraction uses actual labeled prime factors only, and does not claim any distribution of the resulting marks.

## 2. Mixed floors yield an actual long CRT parameter

Take fixed 0<c<.1, then fixed 0<epsilon<c/2. Consider only actual n,m for which both sharp scores are nonzero and whose least angles satisfy a(n)<=epsilon and b(m)>=c. Let k,l be their fixed ranks. Select the long mark D0=d_long on the small-angle arm n, and the short mark E=d_short on the other arm m, using the group construction in section 1. Their combined N-angle is at most
`log_N(D0 E) <= 1-(b-a)/2+O_I(1/L) <= 1-c/4+O_I(1/L).`
The O(1/L) comes only from replacing log_n and log_m by log_N on the central interval.

Choose tau=c/(16 k). Move into D0 every literal prime of the complement on n whose n-angle is <tau, and call the resulting actual product D. At most k such labels are moved and their total n-angle is <=k tau=c/16. Hence
`D E <= N^(1-3c/16+o(1)).`
The remaining quotient r=n/D is nontrivial (the total angle of the original complement of D0 is >=.5-a/2, far larger than c/16), and every literal factor of r has n-angle at least tau. The other quotient s=m/E is nontrivial and all its literal factors have m-angle at least c. In particular both quotients are N^(tau/2)-rough for sufficiently large N. No assertion is made that either quotient is a prime; this is deliberately only a true upper bound.

Since n,m are target units, (D,E)=1 and (DE,N)=1: a common divisor of D,E would divide N, and any prime dividing D or E and N contradicts the unit hypotheses. For each fixed allowed pair D,E, the real row equation
`D r + E s=N`
is parametrized by r=r0+E t, s=s0-D t, with t an integer in an interval of length <=|I|/(DE)+O(1), of full power scale X=N/(DE)>=N^(3c/16+o(1)). To bound the actual rows above, relax any remaining profile and angular masks and impose only that both linear quotient forms have no prime factor below z=N^(tau/C0) for a sufficiently large fixed C0. Because r,s are genuinely rough, every retained row passes this upper sieve.

The local root count in t modulo a prime p is exactly two if p does not divide DEN, one if p divides N and not DE (the two roots coincide by the target equation), and one if p divides DE: the quotient with zero slope modulo that prime is a unit, since the other coefficient and N are units modulo the prime, and the other quotient has nonzero slope. At p=2 both D,E are odd on unit rows with N even, so there is the ordinary one-root parity factor. These statements extend by CRT to squarefree sieve labels, and exact count in the t interval has O(1) error per root class. The ordinary two-dimensional Selberg upper sieve at sufficiently small fixed power level gives
`# actual rows for fixed D,E <= C_{k,l,c,I} S(N) N/(DE L^2).`
For example one may take the Selberg support sufficiently small compared to X, using the trivial progression errors, so its summed error is power-small. The Goldbach local factors at primes dividing N are the same as S(N), with only the correction factors (p-1)/(p-2) for p>2 dividing DE, bounded by 2^(k+l) since D,E have bounded distinct-prime ranks. Truncating target correction factors outside the sieve range only enlarges this upper if the full S(N) is used. The density factors are O_{c,k}(1/L^2) because z is a fixed positive N-power depending only on c,k. Thus the constants in this physical sieve bound are uniform in D,E,N,epsilon and any subsequent hard numerical floor delta; dependence on c,k,l,I is permitted. In particular no separate prime-factor marginal on either quotient has been multiplied in as a law.

## 3. Harmonic width on the actual marked small arm

The absolute product of the two log-weighted sharp scores is bounded by 2^(k+l) L^2, pointwise, so dividing the preceding physical upper by U leaves a constant times the reciprocal sums of the selected literal factors of D,E. Include all possible labeled choices of selected groups and of moved labels if desired: their multiplicity is bounded in fixed ranks. The actual row bound is still an upper, with no disjointness assertion needed.

On the small arm, fix p_min and all selected literal primes except the largest prime P in d_short. That marked prime has n-angle >=(.5-epsilon)/(k-1), a fixed positive power. Since the d_short angle is in [.5-a,.5-a/2], for the fixed other group labels the allowable N-angle interval of P has width O(a+1/L). The condition a uses log_n p_min rather than log_N p_min, but their difference is O(1/L) centrally, and all the endpoints can be enlarged accordingly before counting. The mark interval lies wholly at a fixed positive N-power. Mertens' prime reciprocal estimate on such endpoints therefore bounds the true reciprocal sum of P by O_k(a+1/L)=O_k(log p_min/L); the last absorption is uniform even for the smallest prime p_min>=2. This applies without any hypothesis that a itself stays fixed as N grows.

The selected D contains p_min, P and at most k-3 other literal primes, because at least one literal factor remains in r. Each other selected prime is actually >=p_min, so its unrestricted reciprocal harmonic for prime values up to N is bounded by
`sum_{p_min<=q<=N, q prime} 1/q <= C log(2L/log p_min).`
This is the ordinary Mertens upper including bounded endpoints, not a new factor distribution. All moved tiny labels obey this same lower bound p_min; after deriving the uniform sieve constant their size restrictions may be dropped. Consequently the selected harmonic of the small arm is bounded by
`C_k sum_{p<=N^(epsilon+O(1/L)), p prime} (log p)/(L p) log^(k-3)(2L/log p)
 <<_k epsilon log^(k-3)(2/epsilon)+o(1).`
For the final bound split the normalized log-prime range into dyadic intervals (epsilon 2^(-j-1),epsilon 2^(-j)] and use the elementary log-weighted prime harmonic <=C epsilon 2^-j L on each (by the cumulative O(log y) estimate). The resulting geometrically decaying series is O_k(epsilon log^(k-3)(2/epsilon)), with any central endpoint displacement O(1/L) absorbed in o(1).

The selected E on the other arm has at most l-1 actual literal factors, each of angle >=c and hence of N-angle >=c/2. Their full reciprocal harmonics are bounded uniformly by a constant depending only on l,c. We may relax all their remaining angular conditions. Combining both selected sums with the exact row sieve proves
`U^-1 sum_{n+m=N, n in I, squarefree target units, ranks k,l, a(n)<=epsilon, b(m)>=c} |log n G(n) log m G(m)|
 <<_{k,l,c,I} epsilon log^(k-3)(2/epsilon)+o(1).`
Rows with a zero sharp score contribute nothing by definition. The reflected version interchanging arms follows by the same proof (and I reflected to N-I). In particular this applies to the true rank3-positive by rank5-negative sector and conversely, without assigning positive prime-output mass to any independent model.

## 4. Scope

For fixed odd k,l and a fixed lower angle c on one arm, choose epsilon sufficiently small relative to c; the corresponding mixed-floor sharp-score debit on the other arm can be made arbitrarily small. The bound is actual, with no extra lower bound imposed on the small arm (or it remains true if an additional hard floor is retained). The constants depend on c, so this is not a bound when both least angles tend to zero together. We also do not infer from this an absolute simultaneous smooth-to-sharp replacement for all bilateral ranks: the identity for the original source uses fixed smooth cutoffs, and the sharp-score comparison must separately respect that parameter order. The same-small-angle stripe and the genuinely correlated adverse odd-rank profiles away from this mixed-floor sector remain open. Strong Goldbach is not proved.
