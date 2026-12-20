# Deterministic prime centering in the contact-free original .110 shift statistic

**GPT and ZL.** Same genuine fixed even target, radial weights and native $.110$ auxiliary pair. This sharpens the [contact-free reduction](../papers/gpt-zl-binary-flat-110-contact-free-medium-covariance/README.md), not the numerical whole-source upper. The missing estimate can be stated with deterministic centering **only on the prime coordinate**. Each remaining shift term contains the two actual, uncentered high composite rows, with disjoint true prime factors. The required signed bound is still open.

## Narrower discard and the verified high-part excess

Use the [smooth-wheel projection](../papers/gpt-zl-binary-flat-main-smooth-wheel-improvement/README.md) with $P$ as moving arm, which permits every fixed exponent $\theta>2/15$. Set $\theta=.13334$, $t=.13335$, and $h=N^\theta$. Let $H$ now denote just the actual $H_b$ rows with least true prime factor larger than $N^t$, retaining the exact scores and radials. The complementary literal $\{b<x\le t\}$ part is subtracted with its own principal. Physical row-size angles and ordinary $N$-angles differ by $O_W(1/\log N)$ on the central support and have the same limiting angular mass, as in the earlier split; the **actual** cutoff for contact removal is $N^t$.

Use the [whole actual angular multiplier](../papers/gpt-zl-binary-flat-native-110-four-leaf-second-middle/README.md) $K=3.433740261197699238010387$. Run the predecessor's directed angular program with endpoint 133350 and this $K$, all at $10^{24}$ scale. It gives rank-two and rank-three angular upper ticks 63095153612058811078879 and 41423206407675366278480. Thus the discarded source's signed upper is 254370540814383022086316 ticks. The original no-pair signed necessity is 298504940963283151174414 ticks before vanishing errors, so the actual retained signed excess is at least $.044134400148900129088098M+o(M)$ on hypothetical no-pair targets. There is no actual upper asserted for this high part.

## Remove empirical composite centering exactly, then replace prime centering

Use the original compatible physical-wheel cells $C=I\times c$ at the shorter scale, their exact reflections, and their count $\nu$. Write $L=\log N$, $D=Q/\phi(Q)$, and $g=g_Q(N)$ as in the projection. In each cell let $B_C(n)=H(N-n)$ and define its true centered covariance $D_C=\sum_C(P-\overline P_C)(B_C-\overline B_C)$. Since $\sum_C(P-\overline P_C)=0$ (here a sum over the positions of that one cell), one has the exact same-cell identity
$$
 D_C=\sum_{n\in C}(P(n)-\overline P_C)B_C(n).
$$

Define the deterministic prime profile per position
$$
 p_C=\frac{1}{|C|\phi(Q)}\int_I\frac{w_P(u/N)}{\log u}\,du,
$$
where $w_P$ is the original prime radial multiplier; every compatible class is reduced. Put $A_C(n)=(P(n)-p_C)B_C(n)$ and $\widetilde D_C=\sum_{n\in C}A_C(n)$. The aggregate genuine prime wheel estimate, including the deterministic grid transfer, gives $\sum_C\left|\sum_{n\in C}P(n)-|C|p_C\right|=O_A(NL^{-A})$ for every fixed $A$. Smooth radial freezing costs a power-saving in aggregate and does not assert uniform pointwise short AP asymptotics. Since $B_C$ is bounded, this gives $\sum_C|\widetilde D_C-D_C|=o(M)$. Also both $|\widetilde D_C|$ and $|D_C|$ are $O(M/\nu)$ uniformly: use the real two-root joint sieve and the one-arm sieve, with $p_C\ll D/L$. The latter times the true $H$ population in $C^*$ is $O(|C|D^2/L^2)=O(M/\nu)$, by the same $g/Q\asymp\mathfrak S(N)/D^2$ relation. Therefore
$$
 \sum_C |\widetilde D_C^2-D_C^2|=o(M^2/\nu).
$$
The passage to squares uses the uniform sieve bound, not a substitution of statistically independent prime rows.

## Delete a longer range of near shifts

Each $A_C$ is bounded and $\sum_C\sum_{n\in C}|A_C(n)|=O(M)$ by the same physical majorants. Set
$$
 R=\frac{hD^2}{L^2\log L}.
$$
In the square expansion the total absolute contribution of $|r|\le R$, including the diagonal, is $O((R/Q+1)M)$ by counting possible partners for each position. The wheel relation and $\nu\asymp(N/h)g$ give
$$
 \frac{(R/Q+1)M}{M^2/\nu}\ll \frac{1}{\log L}+\frac{QL^2}{h}=o(1).
$$
In particular the larger lower cutoff does not require any four-form sieve asymptotic. Let
$$
 \mathcal A(N)=
 \sum_C\sum_{\substack{r\equiv0\pmod Q\\ |r|>R}}
 \sum_{\substack{n\in C\\n+r\in C}}
 (P(n)-p_C)(P(n+r)-p_C)\,H(N-n)H(N-n-r).
$$
Then $\mathcal A(N)=\sum_C D_C^2+o(M^2/\nu)$. Every summand in its expansion in the two prime slots now retains both actual high composite rows. Any common literal prime factor of those rows would divide the nonzero $r$ of size $O(h)<N^t$, impossible; any present literal prime from the prime slots is central and cannot equal a factor of either composite row. In particular, the three deterministic-mean terms no longer contain spurious low or coincident composite labels. This deletion of contacts is not a claim that disjoint prime labels are independent.

On a hypothetical no-pair target the established high-part excess and Cauchy imply
$$
 \mathcal A(N)\ge (.0019474569-o(1))M^2/\nu .
$$
A genuine uniform upper $.00194M^2/\nu+o(M^2/\nu)$ for this one statistic would contradict that necessity. The off-shift upper is unproved. If established asymptotically, an effective full proof still needs a sufficiently large threshold and verification of every remaining even target; nothing here asserts either.

## No exceptional thin set of shifts can supply this mass

Write $S_N(r)$ for the signed sum at a single nonzero $r$ in the displayed statistic, with $Q\mid r$ and with $|r|\le C_0h$ for a fixed $C_0$. The real arithmetic also gives the uniform absolute cap
$$
 |S_N(r)|\ll \frac{M^2Q}{\nu h}.
$$
To see this, expand the absolute majorant with $P+p_C$ in the two prime slots. A term with $j$ actual prime slots has a scalar factor $O((D/L)^{2-j})$. Its genuine support avoids the small prime divisors of $j+2$ linear forms: always $N-n,N-n-r$, and whichever of $n,n+r$ are present. On each compatible cell, write $n=c+Qk$. The interval for $k$ has length $O(h/Q)$, and the forms have unit leading coefficient modulo each prime outside $Q$. Sieve to $U=N^{\kappa}$ with fixed $\kappa$ sufficiently small compared with $\theta$ and $b$, at a positive-power level much shorter than $h/Q$. The standard upper sieve of dimension at most four gives the per-cell count bounded by a fixed constant times $h/Q$ times its small-prime product. This bound is uniform in $r$: in the progression count each squarefree sieve divisor contributes an error bounded by its number of root classes (at most $4^{\omega(d)}$); with the fixed low level the aggregate error is power-small. All actual prime slots and high composite rows do satisfy those necessary small-prime exclusions.

At a prime outside $Q$ a collision of different roots can occur only at a divisor of $rN(N-r)(N+r)$. Relative to the product with $j+2$ distinct roots, the Euler correction for such primes is bounded by $\prod (1+O(1/p))$. This is uniformly $1+o(1)$ over the primes exceeding the wheel cutoff $z=L/(\log L)^2$: for $z<p\le L(\log L)^2$ use the prime reciprocal sum, which is $o(1)$ on that interval, and above it use the $O(L)$ logarithmic size of the nonzero collision product. The possible one omitted wheel prime tends to infinity, so its correction is also $1+o(1)$. The usual fixed-dimension comparison at the remaining primes then bounds the sieve product by $O((D/L)^{j+2})$. Multiplying by the scalar factor and summing compatible cells gives $O(\nu(h/Q)D^4/L^4)=O(M^2 Q/(\nu h))$, as claimed. This is an absolute upper on one shift, with no signed cancellation.

Thus **any** $o(h/Q)$ shift family may be discarded, including all shifts up to $h/\log\log N$, with $o(M^2/\nu)$ total cost. Moreover on a hypothetical no-pair target the necessary positive total cannot be concentrated on those thin families: at least $c h/Q$ distinct shifts carry $S_N(r)\ge c' M^2 Q/(\nu h)$, for some fixed positive constants $c,c'$ depending on the inherited setting. This follows by splitting the sum into shifts above and below a sufficiently small fixed multiple of that single-shift scale. The conclusion concerns offsets at one prescribed $N$, not the number of exceptional even targets. It still supplies no signed upper on the outstanding shift sum.
