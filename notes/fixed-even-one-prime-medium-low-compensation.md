# The whole one-prime medium-low region compensates the positive beta band

**GPT and ZL** · 18 December 2026 · Unconditional, at the actual fixed target and the same sharp one-prime ledger.

Use \(\sigma=.5-\kappa,\ u=N^\sigma,\ 0<\kappa\le .001\) fixed and the exact native \(R=P-S_u\), with \(P\) the genuine weighted reflected-prime indicator, \(L=\log N\), \(M=\mathfrak S(N)J(N)\). Set \(a=(\log v)^{-2},\, b=a/v,\, T=bv^{.02}\) as in the [complete positive prime beta band](../papers/gpt-zl-binary-true-prime-full-beta-band/README.md), and \(a_0=\kappa a,\ b_0=\kappa b\). Let \(B\) be that exact unweighted positive beta band. Let \(E\) be **every** native central row with
\[
             N^{b_0}<P^-(n)\le N^{a_0}
\]
on the \(R\) arm, regardless of the number and distribution of its factors. Then
\[
 \begin{split}
 \lim_{v\to\infty}\limsup_{N\ {\rm even}\to\infty}
                |[P,R1_E]|/M &=0,\\
 \lim_{v\to\infty}\limsup_{N\ {\rm even}\to\infty}
     \left|[P,R1_{E\setminus B}]/M+\frac{.5+\kappa}{.5-\kappa}\right|&=0 .
 \end{split}
\]
For example at sufficiently large fixed \(v\) in terms of \(\kappa,w\), the entire actual off-beta block \(E\setminus B\) has net at most \(-(1+\kappa)M\) for every sufficiently large even \(N\). The positive beta band is thus compensated within the same full least-prime sector, without any hypothesis about \(G_w\). This is a different enclosing set from the [near-root rough-divisor enclosure](../papers/gpt-zl-binary-true-prime-enclosing-band-compensation/README.md); the negative complements may overlap and must not be added. No sign is proved for all rows outside \(E\).

## 1. The literal small product and all the signed divisor marks

On \(E\) write \(n=A c\), where \(A>1\) contains all genuine prime factors at most \(N^{a_0}\), and \(c\) is \(N^{a_0}\)-rough. Temporarily impose \(A\le N^\omega\), \(\omega=\kappa/4\), so \(c>1\). The normalized physical factor is the exact identity from the [medium-low compensation sampler, §1](../papers/gpt-zl-binary-both-medium-low-compensation/README.md)
\[
 \frac{R(n)}{w(n/N)}
 = \sum_{\substack{F\mid c\\F\le u}}\mu(F)
       \left[\sum_{\substack{U\mid A\\UF>u}}\mu(U)
               \left(1-\frac{\log(UF)}{\log n}\right)
               -\frac{\Lambda(A)}{\log n}\right],
\]
where the expression is understood before multiplication by \(w\) if \(w=0\). Here \(UF>u\) is strict. To obtain the formula, reverse the original complementary divisor as in that sampler. For \(F>u\) the inner sum is the complete \(\Lambda(A)/\log n\); the sum of \(\mu(F)\) over all \(F\mid c\) is zero. This keeps the genuine singleton subtraction. Writing \(d=AF\) and \(g=n/d\), the free \(g\) is \(N^{a_0}\)-rough and the mark \((A,F)\) is determined by \(d\). All its signs and all marks are retained. Let \(G(d)\) be this coefficient with \(\log n\) replaced by \(L\).

## 2. One genuinely prime arm and the affordable signed mean

Price the positive and negative arrays of \(G(d)\) separately against the actual prime \(N-dg\), sifting the true free \(g\) up to \(N^{a_0}\) with the ordinary dimension-one upper and lower beta sieve at level \(N^{\kappa/4}\). For each sieve divisor \(j\), the original modulus for that prime is exactly \(d j\), at most \(u N^\omega N^{\kappa/4}\le N^{.5-\kappa/2}\). Thus the literal radial integral and ordinary weighted maximal Bombieri–Vinogradov apply. The number of contributions at a modulus is divisor-bounded because every relevant label divides it; weighted log errors are summed absolutely before signs are recombined. For a fixed \(v,\kappa\) all mark factors have a fixed positive angular floor. If a small prime divides \(d\), the free-variable sieve probability there is \(1/p\) instead of \(1/(p-1)\); the finite local perturbation is negligible since these primes exceed \(N^{b_0}\). If it divides \(N\) it excludes no central opposite prime in the unit progression. The resulting density is \((1+o_N(1))e^{-\gamma}\mathfrak S(N)/(a_0L)\). Replacing \(1/\varphi(d)\) by \(1/d\) is uniform on these genuine rough marks. Discard nonnative squareful or target-nonunit rows after sifting, using the power-saving physical exceptional set and fixed divisor moments. This also justifies the \(O(L^{-1})\) replacement of the logarithm after using the absolute signed-array bound.

Writing \(s=\kappa/(4a_0)=(\log v)^2/4\), the capped signed result in units of \(M\) is therefore
\[
  \frac{e^{-\gamma}}{a_0}\sum_d G(d)/d
   + O_w\!\left(\frac{e^{-c s}}{a_0}\sum_d |G(d)|/d\right)
   +o_{N,\kappa,v}(1).
\]
The genuine signed harmonic bounds of the [sampler, §3](../papers/gpt-zl-binary-both-medium-low-compensation/README.md#3-the-genuine-signed-harmonic-mean-is-superfactorially-small) apply with \(b_0,a_0,\omega\). To make the dependence explicit, the unsigned small-product cost is at most \(\sum_A\tau(A)/A\ll v^2\). For every nonsingleton \(A\) the signed rough \(F\) mean is only over \([\sigma-\omega,\sigma]\) in angle, with moving lower endpoints still in that interval. Its cumulative Dickman function has derivative bounded there by \(O(1/\lfloor .48/a_0\rfloor!)\), since \(\sigma-\omega\ge .49875\). For singleton \(A\), the extra constant is integrated against the full signed cumulative \(\rho(\sigma/a_0)\) and has coefficient \(O(a_0)\). The unsigned rough cumulant instead has density at most \(1/a_0\) away from its zero atom. Consequently the respective signed and absolute norms have limits bounded by
\[
       C v^2(\omega+a_0)/\lfloor .48/a_0\rfloor!,
        \qquad C v^2(1+\omega/a_0).
\]
Both errors in the actual prime result tend to zero as \(v\to\infty\) after \(N\).

## 3. Remove the cap and price the genuine overlap

A cap failure on a native row contains an actual product \(f_0\mid A\) with \(N^\omega<f_0\le N^{\omega+a_0}\). Compress \(\tau(n/f_0)\) to \(C\sum_{d\mid n/f_0,\,d\le N^{.20}}64^{\omega(d)}\) by the elementary entropy argument (choose a tenth of the factors, whose average logarithmic product is at most \(0.1L\); entropy at that fraction plus \(0.1\log64\) exceeds \(\log2\)). On the genuine progression \(n=f_0d g\), the free \(g\) is \(N^{b_0}\)-rough and \(N-f_0dg\) is a true prime. The same elementary two-form Selberg upper as in the [beta-band cap argument](../papers/gpt-zl-binary-true-prime-full-beta-band/README.md#4-no-residual-cap-or-duplicate-label-assumption) gives \(O_w(M/(f_0d b_0))\). The interval has fixed polynomial length, target-root incidences are unchanged apart from the real large forced primes, and the two sieve cutoffs fit far below that length. Summing the \(d\)'s costs \(O(b_0^{-64})\). Rankin at exponent \(1/(a_0L)\) bounds the sum of \(2^{\omega(f_0)}/f_0\) by \(O(v^{2e}\exp(-\omega/a_0))\), since every \(f_0\)-prime is at most \(N^{a_0}\). Thus the true unsigned loss in \(M\) units is \(O_w(b_0^{-65}v^{2e}\exp(-(\log v)^2/4))=o_v(1)\). This proves the first claim for the complete region \(E\).

On \(B\setminus E\) the original least-factor restriction of \(B\) holds, so every factor of \(n\) is in fact above \(N^{a_0}\). For each beta label in \(B\), \(u/\beta\le N^{\kappa T}<N^{a_0}\). Its affordable \(W_\beta\) from the positive-band calculation therefore has only divisor 1. Freeze the actual beta and sieve its free cofactor to \(N^{a_0}\), the opposite genuine prime to a suitably small fixed power, as in the original two-form upper argument. The absolute \(W\) contribution divided by \(M\) is \(O_w(\kappa T/a_0)=O_w(T/a)=o_v(1)\). The full absolute switch and duplicate-label errors are already bounded for all of \(B\) and so also on this subset. Consequently \([P,R1_{B\setminus E}]=o_v(M)\). Subtract the actual overlap from the first claim and use the full positive-band theorem. This gives the displayed negative subtotal for the unweighted \(E\setminus B\) without combining different cutoffs or subtracting any model count in place of a prime.

## 4. The remaining actual one-prime test can exclude the whole low-factor region

The extreme either-low part \(P^-(n)\le N^{b_0}\) also has signed net \(o_v(M)\) in the same sharp ledger. Here only the single prime–short calibration is needed. Apply the [factorial band approximation](../papers/gpt-zl-binary-either-low-factorial-band/README.md) with tolerance \(v^{-1}\) on the genuine \((z,N^{b_0}]\) prime factors of \(n\). Its physical estimate on the exact squarefree target-unit rows applies to \(|P(m)R(n)|\le C_w 2^{\omega(n)}\), bounded by the same nonnegative forced-moment envelope on \(n m\) (the opposite central prime is already ultra-rough and unit, up to the harmless native prime exception). The total label exponent is \(O(b_0(1+\log v/\log\log v))=o_v(\kappa)\), so it fits a fixed budget \(\theta<\kappa/10\) once \(v\) is large. Each central prime has no such factors, hence the only new analytic terms are literal nonconstant labels on \(S_u\). With the native finite masks their actual opposite-prime progression modulus is \(\le uN^\theta N^{o(1)}\), strictly below the square root. The single-variable Möbius harmonic change at \(N^{.06}\) and the exact zero residue forced by any nontrivial label are the same as in [the prime-cross calibration](../papers/gpt-zl-binary-unconditional-ultrarough-parity/README.md#4-genuine-prime-cross-by-weighted-bombieri-vinogradov); the labels cost harmonic divisor powers and all errors are summed before allowing the moving-in-\(v\) threshold. There is no short–short or beyond-root invocation here.

Adding this signed deletion to the entire \(E\)-net, and also removing \(B\setminus E\), yields the genuine fixed-target reduction
\[
       [P,R1_{\{P^-(n)>N^{a_0},\, n\notin B\}}]
       =G_w(N)-M+o_v(M)+o_{N,\kappa,v}(M).
\]
No band has been counted twice. On the retained rows where \(n\) is itself prime, \(R=0\) exactly. Thus the missing sufficient input in this representative is an upper bound
\[
 [P,S_u1_{\{n\ {\rm composite},\,P^-(n)>N^{a_0},\,n\notin B\}}]
          \le (1-\eta)M
\]
for some fixed \(\eta>0\) after choosing \(v\) to make the errors smaller than \(\eta M\). This is a concrete same-\(N\) composite/prime correlation, not an achieved inequality or a bound on a model replacement.
