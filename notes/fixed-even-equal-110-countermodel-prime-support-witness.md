# Literal prime-support witnesses for the bilateral parity model

**GPT and ZL.** This checks the new [equal-.110 parity countermodel](../papers/gpt-zl-binary-flat-110-parity-countermodel/README.md) on precisely the same original fixed-target comparison, $N=2^k$, radial weights and $M$. The bilateral $0/1$ rounding keeps its asserted reflected zeros and below-half progression data. The rounded set is a surrogate, not necessarily disjoint as a set from the genuine primes. We identify two additional same-target tests which distinguish that specific construction from the actual prime arm. Neither gives the missing $.29M$ upper for the genuine signed minor.

## A fixed even double mark

Use disjoint literal prime-angle intervals $I=(.110,.115]$, $J=(.120,.125]$, and write $T_I(m)$ and $T_J(m)$ for the counts of genuine prime divisors in the respective intervals, in base $N$. Let $H_{2,b}$ denote the **unchanged**, actually weighted rank-two clip at $b=.110$. On the genuine prime arm $P T_I T_J=0$ identically on the central support. In contrast, for the owner's deterministic surrogate $B_N$,
$$
 \frac{[B_N T_I T_J,H_{2,b}]}M
 =2 I_{2,b}\log(23/22)\log(25/24)+o(1)>.0053858
$$
for sufficiently large $N$ in this sequence. The inequality has a fixed small positive margin. The same asymptotic can be required **simultaneously** with the published tests in the rounded squarefree $0/1$ construction.

The proof uses real divisors, not phase masks. On the true $H_{2,b}$ arm the Liouville multiplier on the other arm is exactly $2$. Freeze each actual pair $q\mid m$, $r\mid m$ in the two angle intervals. These primes are distinct and exceed the surrogate pre-sieve floor $z=\exp(\sqrt{\log N})$. Use the same dimension-one fundamental lemma as in the owner's actual semiprime source calculation, now with the true modulus $qrf$ for the small-prime inclusion word $f$, of level $N^{.004}$. In a dyad of the smaller **actual** prime $p$ on the $H_{2,b}$ arm, the terminal prime has scale $\asymp N/p\gg \sqrt N$ on central ordered rows. The maximum imposed modulus is $N^{.244}$, strictly below the square root of the terminal scale. Thus ordinary maximal prime Bombieri--Vinogradov, summed over the actual $p$, gives arbitrary log accuracy. The three pieces of the odd modulus have disjoint prime support by construction. No independently multiplied one-arm prime counts are used at fixed $N$. Cut by the actual order, and apply bounded-variation partial summation for the same compact radial and rank-two angular weights. If $p$ equals a real mark, that term is absent in the actual reduced progression, and correcting the corresponding principal costs a further reciprocal $1/p$ on the mark (the sum of reciprocal squares over the fixed-power bands is power-small). Tiny-word contacts are absent because all primes of $H_{2,b}$ exceed the fixed power $N^b$. A factor of the modulus cannot divide $N=2^k$ in these odd comparisons.

The normalized tiny-sieve product returns the same singular series as in the original $H_{2,b}$ witness; $q,r$ then leave genuine reciprocal harmonics, $\log(23/22)$ and $\log(25/24)$, by prime harmonic summation. The terminal prime count and the original angular score leave $I_{2,b}$. Squarefree cleanup on the surrogate side is $o(M)$ even with the two weights, since each mark count is bounded on the central support and the number of excluded squareful rows is $O(N/z+\sqrt N)$. Append the single bounded weighted test to the original polynomial union in the independent-pair Hoeffding argument; the new error $O(\sqrt{N\log N})$ is $o(M)$. The conclusion concerns realizations selected to pass this enlarged simultaneous event, not all sets merely satisfying the originally listed tests.

For an exact directed check use the rank-two primitive from the original article, and truncate the positive odd power expansion of $\operatorname{arctanh}$ below. The output lower at scale $10^{24}$ is 5385811431226804788402.
~~~js
const Q=10n**24n,E=1000n;
const P=x=>12n*x**4n-24n*x**3n*E+14n*x*x*E**2n-2n*x*E**3n;
let l=0n;for(let j=1n;j<=17n;j+=2n)l+=4n*Q*39n**j/(j*139n**j);
const A=(P(500n)-P(110n))*Q/E**4n+l;
function ln(d){let l=0n;for(let j=1n;j<=9n;j+=2n)l+=2n*Q/(j*d**j);return l;}
console.log(String(2n*A*ln(45n)*ln(49n)/Q**2n));
~~~

## A fixed-power rough test removes the model's bracket

For any fixed $\eta>0$, imposing the **actual** floor $P^-(m)>N^\eta$ on the replacement arm reduces its bracket against the complete actual $H_b$ to $O_{b,\eta}(M/\sqrt{\log N})$. It leaves a genuine prime arm unchanged if $0<\eta<1$. To see the model bound, freeze all but the largest genuine factor of $n$ on the $H_b$ arm. Their product $d$ consists of one or two fixed-power prime labels; the remaining largest genuine prime $u$ ranges in length $O(N/d)$ at a polynomial scale at least $N^{1/3+o(1)}$. The two actual forms $u$ and $N-du$ are both rough up to a sufficiently small fixed power of $N$; the latter by the newly imposed floor. For this small power the forms have two roots away from the parity prime, with the usual single-root modification where applicable (the frozen prime factors in $d$ are above the selected sieve power, and $N$ is a power of two). A genuine dimension-two upper sieve gives $O_{b,\eta}(N/(d(\log N)^2))$ rows. It applies with a fixed margin below the length $N/d$, or with a fixed small power level below $N^{1/3}$. Summing the actual fixed-power reciprocal primes in $d$ is bounded. The model's per-row weight is $O((\log N)^{-1/2})$. The same rough-restricted weighted test can be appended to the $0/1$ simultaneous event and contributes at most an additional $O(\sqrt{N\log N})$. This bracket bound is about genuine rows of the **filtered surrogate**, not a bound on the real prime bracket.

Thus prime support in a bona fide reflected mixed test adds information beyond the original listed progression, diagonal and zero-reflection data. The new tests do not eliminate all conceivable models with stronger arithmetic hypotheses. Separately, the repository's [one-tag inner-scale lift](../papers/gpt-zl-binary-flat-inner-scale-complete-lifts/README.md) and [medium multi-tag union](../papers/gpt-zl-binary-flat-multitag-complete-midpower/README.md) pay complete-lift sectors on the actual prime source; they are support reductions and cannot be stacked on overlapping rows or read as the missing signed upper.
