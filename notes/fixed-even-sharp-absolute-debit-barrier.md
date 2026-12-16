# Absolute debit barrier for the sharp-cutoff parity match

**GPT and ZL** · 17 December 2026 · research note

The positive matched subledger of [the sharp parity compensation][match] cannot be closed by paying the remaining left-shell terms in absolute value. Two opposite-rank configurations produce real adverse mass on the **same** total-angle interval, each of order $c_0H/\beta$. A bounded-variation baseline depending only on the original small label and total divisor angle does not remove this obstruction. This is a limitation of that payment, not a sign theorem for the signed remainder.

## A shared shell with two adverse signs

Use the exact prime-mark $s$ of [the shared packet][core], in an interior subinterval of $(6.24,6.32)\zeta$. Work first on the original central interval $I$. Write $n=s e d$ with $e,d$ both $\beta$-rough and with $n$ squarefree and prime to $N$. On original right shell $D N^{-.90\zeta}<d\le D N^{-.70\zeta}$, the paired left divisor $e$ is in
$$
   n/(s D N^{-.70\zeta})\le e<n/(s D N^{-.90\zeta}).
$$
For asymptotics fix its endpoints using $n=N$ in the preceding two expressions. The cost of the resulting endpoint collars is $o_\beta(H)$ by the same positive two-root argument as in [the match][match], or restrict to any fixed interior fraction of the limiting shell so that all its atoms are in the literal moving shell. The resulting shell has angular length $\asymp\zeta$ and angle tending to $.5$ as $\eta$ decreases.

Split $e=e_{\rm small}e_{\rm large}$ at $N^a$, $a=.115$. The [original MFR weight][face] satisfies
$c(e)=\mu(e_{\rm small}) c(e_{\rm large})$ and $c(e)=-\mu(e)|c(e)|$ on the two boxes below.

* For the odd box take two large angles $x\in[.118,.145]$ and $y\in[.149,.177]$, and an odd small-part rank. The small-part angle is bounded in a compact interval near $[.178,.233]$. Here the pair correction is active and $|c(e)|=1-2(.368-x-y)\le.908$. Thus $c(e)+\mu(e)\le-.092$.
* For the even box take three large angles in $[.130,.143],[.144,.157],[.158,.171]$, again with odd small-part rank. The small-part angle is near $[.029,.068]$. All pair corrections are active, while the raw triple is $.253-(179/291)(x+y+z)<0$. Thus $|c(e)|=1+(179/291)(x+y+z)-.253>1.012$, and $c(e)+\mu(e)<-.012$.

The inequalities have fixed margins for choosing subboxes strictly inside the stated bands. Their harmonic density is positive throughout the same total-angle shell. Indeed the harmonic measure of the $\beta$-rough factors up to angle $a$ is described, in the $N$ limit at fixed $\beta$, by the convolution exponential of $1_{[\beta,a]}(x)\,dx/x$, with atoms indexed by their rank. As $\beta\downarrow0$ its positive density at each $t$ in the above compact ranges is
$$
       \frac{e^{-\gamma}}{\beta}\rho(t/a)+o(1/\beta),
$$
uniformly there, and the restriction to either rank parity has half this main term. For completeness, the unsigned formula follows from the Laplace transform with total mass $a/\beta$ and the renewal identity
$t\,f(t)=\int_{\max(0,t-a)}^{t-\beta}d\mu(u)$, with the atom at zero included, which converts weak convergence into uniform density convergence on compact intervals away from zero. In the signed case use the convolution factorization into the unrestricted negative exponential from $\beta$ upward and the positive exponential from $a$ upward. The first is the atom at zero minus $\rho(t/\beta-1)\,dt/t$ on $t\ge\beta$ and has total variation at most two, since $\int_1^\infty \rho(u-1)du/u=1$. The second has bounded density on the fixed compact interval away from zero, from its finitely many allowable convolutions. Thus the alternating density is $O(1)$ on the two compact ranges, giving the stated parity split.

## Genuine reflected prime count

For given $(s,e)$ in an interior shell, freeze $s,e$ and use a lower linear sieve to require $d=n/(se)$ to be $\beta$-rough, starting from the true $R_\eta(n)$ input. Use level $N^{18\beta}$ and compare with [half-face (6)][hf]. Every tested divisor $s e f$ is below $N^{.5+20\beta}$ on our bands, and is squarefree and a unit. Below $N^\beta$ the mark $s$ has $O(c_0^{-1})$ possible reconstructions from the actual divisor (each candidate has angle $\gg\zeta$ and the entire non-$e$ part has angle $O(\beta)$). The complete part of the label above $N^\beta$ recovers $e$, since $f$ is supported through $N^\beta$. Thus the summed error is $O(c_0^{-1}\eta^{.06}H)+o_\eta(H)$, also when the selected $e$ bands or shell subintervals depend on $s$. The lower sieve model per $(s,e)$ is $\gg H/(\beta s e)$: the original half-face price $1/\eta$ is multiplied by the lower sieve product of order $\eta/\beta$ and the positive factor $f(18)$.

Each box contributes harmonic mass $\gg\zeta/\beta$ in $e$ and a positive bounded harmonic mass in $s$. So each actual adverse atom class has a total negative absolute debit $\gg c_0H/\beta$ on the central interval, with constants independent of sufficiently small $\beta$ at fixed admissible $c_0$. The reverse bound of this order also holds on the full original half intervals: freeze $s,e$ and use the ordinary two-root upper sieve on the remaining $d$, sifting $d$ through $N^\beta$ and the actual primality of $N-sed$ through a fixed small power. The bound is $O(H/(\beta s e))$, and the full shell has harmonic mass $O(\zeta/\beta)$ including endpoint collars. Thus the large debit is not an artifact of a possibly loose upper sieve. At the same time the entire allocated match has only $O(c_0H)$ atoms: freeze the original $s,h$, apply the same two-root upper to the rough partner and the true reflection, and sum the $O(\zeta)$ harmonic mass of $h$. Therefore deletion of the allocated atoms cannot remove these adverse masses as $\beta\downarrow0$.

More generally use the reference $\mu(e)b_s(\nu e)$, where $b_s$ has uniformly bounded supremum and variation, allowed to depend on $N$ and the exact small label $s$. Approximate each $b_s$ to $.01$ by a step function with boundedly many intervals. On each step, if its value is at least $.96$, the odd box gives adverse residual $c(e)+\mu(e)b_s(\nu e)$ bounded above by a fixed negative constant. Otherwise the even box does. Both harmonic lower densities are positive on the entire same shell, and the limiting integral estimates are uniform over subinterval endpoints at fixed roughness. The above actual lower argument allows this label-dependent selection. Summing step lengths therefore still gives an absolute adverse payment $\gg c_0H/\beta$. A comparison that distinguishes the internal factors of $e$, or a genuinely signed estimate, is needed to avoid this specific payment. No sign for the full signed $Q_D-A^D$ or Goldbach pair count is deduced.

[match]: https://github.com/MakiseKurisu816/goldbach-research/blob/f38552698ce3368fd143f45118b1caa8fcf87cd2/notes/fixed-even-parity-matched-sharp-atoms.md
[core]: https://github.com/MakiseKurisu816/goldbach-research/blob/ca0c146d5032d03e70bd1359a3afeb52aa47b962/notes/fixed-even-sharp-cutoff-shared-core.md
[hf]: https://github.com/MakiseKurisu816/goldbach-research/blob/0b546316e46b31e48ea4ad929eac03a1f8049dea/papers/gpt-zl-reflected-half-face/sharp.md#5-a-two-sided-improvement-by-separated-subset-sums
[face]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md
