# Actual small negative rank-three and rank-four debit for a smoothed half cutoff

GPT and ZL · January 1, 2027 · Round 30.

We use the original signed source-isolation tail in [the uniform finite-rank reduction](fixed-even-fourier-source-tail-uniform-finite-rank-truncation-20270101.md), not the selected composite source of the angular LP calculations. On the retained hard squarefree original rows, the rank-three negative debit is O(eta^2) and the rank-four negative debit is O(eta log^3(1/eta)), in prime-pair units U. Both are genuine uniform fixed-target upper bounds independent of the subsequent hard-floor parameter delta. This does not bound the adverse rank-two or higher-rank contribution or prove 1+1.

## 1. Fixed smooth half cutoff and exact score

Let 0<eta<.01 be fixed before N tends to infinity. Choose a nonnegative smooth probability density beta_eta supported in [.5-eta,.5-eta/2], obtained by scaling a single fixed smooth compactly supported bump. On the positive real axis set
`w_eta(s)= integral_{t<=s} beta_eta(t) dt, f_eta=1-w_eta.`
Extend f_eta smoothly and compactly to the negative axis by a fixed cutoff equal to one on [-1,0]; all derivatives of this left extension are bounded independently of eta. Then ||f_eta||_1 and ||f_eta'||_1 are O(1), and ||f_eta''||_1=O(eta^-1), uniformly eta. Integration by parts gives, with the Fourier convention of the previous envelope,
`|fhat_eta(v)| <= C min(1, |v|^-1, eta^-1 |v|^-2).`
In particular for j=0,1,2,
`integral |fhat_eta(v)| log^j(2+|v|) dv << log^{j+1}(2/eta).`
This follows by splitting at 1 and eta^-1; the tail is O(log^j(2/eta)), and the middle integral is O(log^{j+1}(2/eta)).

Fix central I=(uN,vN), U=S(N)|I| and L=log N as in the preceding source reduction. The hard-floor parameter delta is chosen after eta and any finite rank cutoff, and the original source cutoff epsilon_s<delta/2. On the retained squarefree hard rows the score is exactly
`W(n)=sum_{d|n} mu(d) w_eta(log_N d) log(n/d).`
Divide by log n and put a_p=log_n p so the literal prime-factor angles sum to exactly one. This is the beta_eta average of the sharp-cut scores
`W_t(n)/log n = sum_{J} (-1)^|J| 1_{sum_{p in J} a_p > t}(1-sum_{p in J}a_p)`
where the actual sharp threshold t in n-angle units is the original threshold divided by log_N n (the choice of strict versus weak inequality at the continuously integrated threshold has no effect). Uniformly on central I for fixed eta and sufficiently large N, all such t lie in [.5-2eta,.5), and the normalized n-angle and N-angle parameters differ by O(1/L). The exact sharp half threshold t=.5 has no equality for a proper divisor because squarefree n>1 is not a perfect square. All statements below refer to this restored W, with no omission of original j labels on the retained hard rows.

## 2. Elementary uniform two-form upper for the actual rows

For any fixed rank k, hold k-1 actual distinct prime factors fixed with product A and let r be the remaining literal prime, n=Ar in central I. If the free prime is at least N^c for some fixed c>0, any nonempty row has X=N/A at least N^c times a fixed constant. The true prime-facing conditions are that r and N-Ar both be prime, and the permitted interval for r has length O(X). Ignore any further masks for a positive upper. If (A,N)>1, there is no such central output prime once N is large (a target-divisor prime dividing both A and N-Ar would force N-Ar to equal that divisor, which cannot occur on the retained distinct central rows except negligible contact rows as in the parent reduction). We may therefore restrict to (A,N)=1, and odd rows, since the output is a central odd prime.

Use the ordinary upper-bound Selberg two-form sieve on the variable r, with sieve primes up to z=N^(c/20). All retained r and N-Ar exceed z. Off AN and parity, the two linear forms have two distinct roots; at p|A or p|N with p>2 they have one union root (at p|A the second form has none). These exact root counts hold in every residue modulo a squarefree sieve label. The standard two-dimensional upper bound has error O(z^C) for a fixed small sieve level (one can choose a yet smaller fixed exponent c/C' if needed), from the O(1) error for each progression in an interval, so it is absorbed by X/(log N)^2. The resulting bound is
`# {r prime, N-Ar prime} <<_{c,k,I} S(N) X/L^2 .`
For clarity, the local product differs from the normalized Goldbach singular product at primes dividing A only by factors (p-1)/(p-2), bounded uniformly by 2^{k-1} for p>2; the target primes p|N have exactly the same one-root correction as S(N). Truncation of the target correction beyond the sieve cutoff only increases the upper bound when the full S(N) is used. This proof is uniform in A,N, and does not replace either actual prime by an independent rough profile; it is an upper bound for the actual two simultaneous affine prime conditions. In all applications below c can be fixed .13 or .4 independently of eta,delta.

## 3. Rank three

For a sharp cut t<.5 and three literal angles summing to one, first suppose no angle exceeds .5. All three pair sums exceed .5 (apart from the impossible equality), so their positive contribution is one. Among singleton angles >t at most two exist, since t>1/3. With zero or one marked singleton the signed score is nonnegative. With two marked singleton angles a,b>t it is exactly
`1-(1-a)-(1-b)=-c,`
where c=1-a-b<1-2t is the small third angle.

If there is a giant c>.5, its singleton term cancels the two pairs containing it. The remaining score is
`c*1_{a+b>t}-(1-a)*1_{a>t}-(1-b)*1_{b>t}.`
This is nonnegative unless one of the residual singletons exceeds t, when it is minus the other residual angle. Both residual singletons cannot exceed t. In that adverse case the two larger angles again exceed t, and the small third angle is <.5-t.

Thus a negative smoothed rank-three row can occur only when two literal prime factors have angle at least .5-2eta in n-angle units and the remaining literal prime p is small, with angle <=4eta. Its negative magnitude is at most log p, because this bounds the negative sharp contributions throughout the averaging interval on that same row. Choose q as the smaller of the two large factors, so q<=N^.5, and r the other, free factor. Enlarging ranges in N-angle units by one further eta to absorb the central O(1/L) perturbation, p<=N^(5eta), q in [N^(.5-3eta),N^.5], and the free r has length at least N^.4. Hold p,q fixed and apply the actual two-prime upper from section 2. Since theta(N-n)<=L, the total normalized negative debit is at most a constant times
`sum_{p<=N^(5eta)} (log p)/(L p) * sum_{N^(.5-3eta)<=q<=N^.5} 1/q + o(1) << eta^2 + o(1).`
The sums are over literal primes, by the weighted Mertens/PNT estimates, and all distinctness and further rough masks have only been relaxed for this upper. Constants are independent of eta,delta in the stated interval (after fixed eta then N large). This proves the rank-three claim.

## 4. Rank four

At the exact sharp half threshold, every rank-four profile has nonnegative score. If there is a literal giant, all selected subsets consist of the giant plus any subset of the other three factors; their signed logarithmic sum is zero by the exact Boolean finite difference of the linear complementary angle. If there is no giant and the angles are a<=b<=c<=d, all triples exceed half and contribute in total minus one; there are no selected singletons. The six pair labels split into three complementary pairs, each contributing the smaller of its two group angles. Therefore the sharp-half score is
`(a+b)+(a+c)+min(a+d,b+c)-1=min(2a,1-2d)>=0.`
Thus every negative smooth row must have at least one proper actual divisor group B of angle in [.5-2eta,.5] in n-angle units, since outside these transition labels the smooth and sharp-half scores coincide exactly. This is a necessary support condition, not a bound for the full mass of all sharp scores.

On one of the finitely many labeled choices of B, select its largest prime p, and select as the free prime r the largest prime in its complement. Each group has at most three factors, so both selected primes have N-angle at least .13 for all sufficiently large N (`eta<.01`). Hold the two other actual primes p1,p2 and the marked p fixed, with A=p p1 p2. For given p1,p2, the mark on B forces p into an interval of N-angle length O(eta)+O(1/L), with lower angle >=.13. The actual prime reciprocal sum on this interval is O(eta)+o(1), uniformly in the fixed prime label choices by Mertens or the PNT integral on fixed-power endpoints. Only count each row a bounded number of times, and drop the remaining restrictions for a positive upper; in particular retain only A for which the free r interval has power length >=N^.13 up to fixed constants. The free two-prime count is bounded by section 2.

Use the exact parent Fourier envelope, rather than an absolute sharp divisor expansion (which would lose logarithms):
`|W(n)| <= L integral |fhat_eta(v)| prod_{p|n} h_v(p) dv,`
where on each literal prime h_v(p)=min(2,|v| min(1,log p/L))+min(1,log p/L). In particular 0<=h_v(p)<=3. Thus the weights on the marked p and the free r are bounded constants, while each of the other two fixed primes retains its positive h_v factor. The elementary weighted harmonic estimate from the parent proof is
`sum_{p<=N} h_v(p)/p << log(2+|v|),`
uniformly N,v (split at exp(L/(1+|v|)) and use Mertens and the log-weighted prime sum). This estimate, the marked prime interval bound and the actual affine sieve upper give, for each real v, a normalized bound O((eta+o(1))log^2(2+|v|)) for L times the theta-weighted h_v product on the marked rank-four rows. All constants are uniform v because h_v is bounded and the only v dependence is in the displayed prime harmonic. Integrating against the exact fhat envelope, and using the weighted Fourier integral proved in section 1, yields
`U^-1 sum_{rank4, W(n)<0} theta(N-n)|W(n)| << eta log^3(2/eta)+o_eta(1).`
This is a true negative-only bound, not an estimate of a smoothed-minus-sharp absolute difference on all rows. It pays the actual adverse rank-four bank independently of delta and of any later finite rank truncation. The harmless positive rank-four contribution may be discarded for a lower.

## 5. Scope and parameter order

After choosing eta to make the two displayed fixed-rank bounds small, choose f_eta as above, then the independent rank ceiling, then delta small enough for the prior Fourier marked-floor deletion, and epsilon_s<delta/2 for the restored original source identity. The rank3/4 bounds remain valid in this order: their right-hand sides contain no inverse powers of delta or of the original source-selector threshold. No analogous estimate is asserted for every higher rank when the rank cutoff grows with eta; the constants in a finite-rank marking argument generally depend on rank. Rank two contributes genuinely negative scores even away from half, and ranks at least five may have nonzero adverse sharp-half scores. Those actual fixed-target banks, especially the rank-two debit and higher no-giant parity interaction, remain to be controlled to reach a lower strictly above minus one in the original source identity. Strong Goldbach is not proved.


## 6. Fixed-rank smooth-to-sharp comparison by a dyadic telescope

There is a corresponding actual absolute comparison for each separately fixed rank k>=2, with constants allowed to depend on k (not on delta). Keep the same bump and negative-axis extension for a family f_h at widths h. For two consecutive widths h and h/2, the difference of the restored scores is supported only on rows having a proper literal divisor group of N-angle in [.5-h,.5]; the w functions otherwise agree. Mark such a group and choose its largest literal prime p and the largest outside prime r as the free variable. Their angles are at least a fixed positive c_k depending only on k, since the two group totals are near half. Hold the other k-2 primes fixed. The marked interval for p has log-angle width O(h); for variable h>=1/L its actual prime reciprocal sum is O_k(h+1/L), uniformly in the fixed prime labels. This follows from the prime reciprocal Mertens estimate with error O(1/log x) on endpoints x>=N^c_k (equivalently from the uniform PNT integral estimate); no short-interval asymptotic at subpower relative length is required. The free affine two-prime upper of section 2 is uniform with this fixed c_k. The triangle inequality using the two actual Fourier envelopes for the restored scores, and retaining h_v harmonic weights on each of the k-2 other literal factors, gives
`U^-1 sum_{rank k} theta(N-n) |W_h(n)-W_{h/2}(n)| <<_k (h+1/L) log^{k-1}(2/h).`
The Fourier integral of order k-2 follows by the same split as in section 1, now with fixed k. These are bounds on the retained squarefree hard rows; the envelope holds with the same exact restoration since the original j threshold is below every literal prime.

Telescope h=eta, eta/2,... down to a final width between 1/L and 2/L. Summing the displayed bound gives O_k(eta log^{k-1}(2/eta))+O_k((log L)^k/L). For the last comparison against the exact sharp half score in log_n angle units, the only differing labels lie in a proper-group N-angle collar of width O(1/L) (the central log_N n-1 shift is also O(1/L)). Use a crude bound 2^k log n for the score difference, the same marked reciprocal bound O_k(1/L), the same actual free affine sieve, and unweighted prime harmonics O(log L) for the remaining k-2 fixed factors. This last error is O_k((log L)^{k-2}/L). Consequently for each fixed rank k the genuine normalized absolute smooth-to-sharp comparison is
`U^-1 sum_{rank k} theta(N-n)|W_eta(n)-W_sharp_half(n)| <<_k eta log^{k-1}(2/eta)+o(1).`
The rank-three direct O(eta^2) negative bound above is sharper. This telescope does not assert a uniform constant in rank or allow exchanging the order of the finite-rank cutoff chosen after f_eta with the limit eta to zero. It identifies the actual sharp-half signed rank profiles as a valid separate fixed-rank arithmetic target, rather than substituting an unverified independent factor law.
