# Exact parity feasibility for interleaved prime-facing moment estimates on the unchanged .048 cubic

GPT and ZL. 29 December 2026. Research note. Independently cross-checked. This is a limitation of an indicated moment program; it is not an arithmetic counterexample to Goldbach or any fixed-target estimate. Keep the actual original \(b=.048\) carrier and \(R_b=P-S_b\) from [the unchanged full scalar comparison, §4](https://github.com/MakiseKurisu816/goldbach-research/blob/715c24a162c5b5f2c5fe2b70d1dde10786b1f232/papers/gpt-zl-original-p5-prime-cubic-largest-histogram-switched-terminal/README.md#4-compatible-original-raw-square-threshold). Put \(C(x)=20(1/2-x)^3-48(1/2-x)^5\) below \(1/2\), clipped to zero afterward. The following one *positive numerical model* simultaneously satisfies the current whole scalar intervals for \([P,S_b],[S_b,P],[S_b,S_b]\) and every individually available conventional linear-sieve moment used by the proposed interleaved prime-facing occupation LP. It gives \(G=0\) and a **negative** raw \(R_b\)-square in this model.

## 1. Exact finite occupation identities for the probe

Choose fixed positive mark-angle intervals as in the [true charged moment certification](https://github.com/MakiseKurisu816/goldbach-research/blob/378605e9b17941ed33b2962ac9990acf6fd878d1/papers/gpt-zl-pure-G-charged-F-prime-facing-genuine-moment-LP-3374895/README.md). Here only the **unmodified \(S_b\)** is the objective: the below argument does not transfer a numerical endpoint from the different charged detector. For true positive-floor squarefree rows, a moment which chooses \(k_j\) marks per interval and requires no extra factor below a true residual floor \(z\ge b\) is exactly a sum over real flagged factorizations
\[
                 m=q u,\qquad
      q=\prod_j\prod_{i\le k_j}p_{ji},\qquad P^-(u)>N^z .
\]
The mark product is squarefree; contacts between \(q,u\) can be removed at their true square multiples. Marks need not all exceed \(N^z\). The genuine binomial factors count actual choices of the distinct labels; erasing those labels is the exact occupation identity. In particular no independence between choices of labels on the same row is imposed. Purely pointwise objective enclosures or additional rank / total-angle constraints valid on all genuine composite angular states remain valid after this actual positive probe is applied. We omit terminal unit-quotient moments unless their own atomic arithmetic is separately justified; the below sieve realization is for the positive-power quotient (true total mark angle \(t\le1-\epsilon\)).

Use an ordinary auxiliary integer row \(m\asymp N\) independently of all reflected prime positions, with true target-unit nonnegative weight
\[
     a_N(m)(1+\lambda(m)),\qquad
     a_N(m)=1_{(m,N)=1}\prod_{p\mid m}\frac{p-1}{p-2}.
\]
Here \(\lambda\) is the ordinary Liouville sign. In the genuine probe every prime has weight zero. For a fixed good squarefree mark \(q\) of \(k\) distinct factors, the free sign is exactly \(1+(-1)^k\lambda(u)\). For the numerical conventional quotient test at genuine modulus \(e\) with \(eq\le N^{1-\epsilon}\), freeze \(eq\) and use the ordinary Liouville PNT in the remaining actual interval of length comparable to \(N/(eq)\). The true local calculation is
\[
 \sum_{\substack{m\asymp N\\d\mid m}}a_N(m)(1+\lambda(m))
 =\frac{N\int w}{\mathfrak S(N)}g(d)+O_{A,\epsilon,w}\big((N/d)L^{-A}\big),\quad
             g(p)=\frac1{p-1}\ (p\nmid N),
\]
where the sum is smoothly weighted by a fixed positive central \(w(m/N)\), and \(d=eq\) here has the actual legitimate disjoint labels. Nonadmissible target primes are flagged off. This is the one-row Liouville calculation proved in [the charged original paper, §3, (2)](https://github.com/MakiseKurisu816/goldbach-research/blob/5666f17ab6c59cfe15dbe555dfd6b047fc4c054c/papers/gpt-zl-pure-G-positive-Rosser-charged-adaptive-union-two-root-4908366/README.md): the \(v\) convolution after \(m=dv\) has coefficients \(1/(p-2)\) at good unfrozen primes, \(-1\) at the actual target primes and zero at frozen primes; the signed free term still cancels at true length \(N/d\). Its ordinary Euler factor is \(1/\mathfrak S(N)\) and the exact ratio at every frozen prime is \(1/(p-1)\). No distribution of Liouville on primes or on their actual complements is used. Summing the arbitrary-log remainders across the genuine bounded-divisor-weight mark/sieve harmonics preserves them. If a source proof weakens the positive residual cutoff before taking a legitimate upper bound, it is still an upper bound on this nonnegative probe. The same applies to a higher well-factorable level, where the numerical sieve model is used on the true residual and every tested individual stride remains strictly sub-full. Neither the proof nor its conclusion assumes \(q\)'s individual labels were above the residual test floor.


For clarity about this uniformity, for good squarefree \(d\) write \(a_N(dv)=a_N(d)(1*k_{N,d})(v)\), with squarefree local coefficients \(k(p)=-1\) if \(p\mid N\), \(0\) if \(p\mid d\), and \(1/(p-2)\) otherwise. Put \(Y=N/d\) and split the convolution at \(Y^{1/2}\). With \(\beta=1/\log L\), the Rankin harmonic \(\sum_j |k(j)|j^{-1+\beta}\) is \(O((1+\log L)^C)\) uniformly: good primes have a convergent \(O(p^{-2+\beta})\) factor; bad primes \(\le L^2\) use \(p^\beta\le e^2\) and Mertens; the remaining actual bad primes contribute \(O(L^{-1})\) to the exponent, since their count is \(O(L)\) and \(p^{-1+\beta}\le e^2/L^2\). The tail harmonic is therefore \(O_A(L^{-A})\) uniformly for \(Y\ge N^\epsilon\). On \(j\le Y^{1/2}\), ordinary partial summation gives the Liouville PNT at \(Y/j\), or the usual unsigned floor plus \(O(1)\); the latter summed against \(|k(j)|\) costs \(O(Y^{1/2}L^C)\). The multiplier \(a_N(d)\) costs at most \(L^C\). This proves the same uniform estimate for every fixed positive \(\epsilon\), actual \(N,d\) and fixed compact BV radial prefixes, with arbitrary log precision. At a good prime dividing \(d\), the exact main ratio is \(((p-1)/(p-2))/(p(1+1/(p(p-2))))=1/(p-1)\); the outside factor is \((\varphi(N)/N)\prod_{p\nmid N}(1+1/(p(p-2)))=1/\mathfrak S(N)\), including \(p=2\).

If a sieve label \(p\mid e\) is itself a held mark \(p\mid q\), then \(p^2\mid m\), and \(p\ge N^b\). Such physical coincidences (as well as repeated actual marked bases) vanish in the final positive-floor squarefree law: the genuine union of multiples of such \(p^2\) has size \(O(N^{1-b}+\sqrt N)\), and fixed divisor moments with Cauchy pay all fixed mark/test weights and the harmless \(a_N\). In the principal one may omit these finitely many held primes from the residual test list; the total local change costs \(O(N^{-b}L^C)\) in the supported reciprocal harmonic. Small-prime square rows in intermediate raw divisor moments are **not** removed by this argument: the complete sieve is applied first, then the actual rough final squarefree rows are reinstated. Cutoffs and angle partitions can be fixed at strict boxes before \(N\to\infty\), with true ordinary angular collar mass tending to zero. No short interval Liouville estimate is needed.

Thus the mark-cell limit of every such conventional upper/lower sieve moment is feasible under this single even-parity law. Any additionally used switched upper of the ordinary form \(K\) times the true unsigned angular mass with \(K\ge2\) remains valid simply by the literal inequality \(0\le1+\lambda\le2\). No switched lower or switched upper whose proven constant is smaller than (2) in its actual source normalization is claimed compatible by this argument. The scope is the indicated *inequality family* (including real occupation and finite linear combinations of such moments); it excludes true new signed prime-complement data, conditions involving a same physical \(m=N-p\), and a different atomic terminal test unavailable by the premise above.

## 2. Exact updated same-word endpoint comparison

Let \(\nu_b\) be ordinary actual ordered-reciprocal prime simplex counting in the limit, with a prime atom of mass one; \(h=(-1)^{r-1}\) on true squarefree rank \(r\). The normalized one-row even law above is \((1-h)\nu_b\). For comparing also the original square coefficients, on independent pairs extend it to the standard single nonnegative angular law \((1-hh')\nu_b\nu_b'\). It is zero at the prime-prime atom and restricts to the preceding even law on the prime-facing arm. We make no claim that this product sampling agrees with the fixed-target arithmetic coupling. Only its computed entries are compared to the intervals currently in use.

With \(I=\int S_b\,d\nu_b\), \(T=\int h S_b\,d\nu_b\), and \(r(v)=\rho_D(v-1)/v\), the genuine one-row integrals are
\[
 I=\omega(1/b)/b-b^{-2}\!\int_b^{1/2} C(t)\,r(t/b)\omega((1-t)/b)\,dt,
 \quad
 T=r(1/b)/b+b^{-2}\!\int_b^{1/2} C(t)\,\omega(t/b)r((1-t)/b)\,dt.
\]
These follow by expanding the genuine signed frozen divisor \(d\). For \(\int hS_b\), its Möbius sign cancels the divisor's part of \(h\), and the same genuine signed quotient harmonic is \(r\). The empty divisor contributes the printed single-unit terms. The [exact BigInt companion](verify.js), runnable with `node verify.js`, replays the prior directed delay recurrences for \(\rho_D,\omega\) and identical positive polynomial endpoint quadrature for the same \(b\), retaining the true unit. At \(10^{25}\) it certifies
\[
\begin{array}{c|rr}
 &\text{lower}&\text{upper}\\
 I&19831478577960421935757243&19879243181893949612475949\\
 T&168811816658&169668525864\\
 [P,S_b]^\Pi=I-T&19831478577960252267231379&19879243181893780800659291\\
 [S_b,S_b]^\Pi=I^2-T^2&39328754258810311901762366&39518430948487708223773935\\
 [R_b,R_b]^\Pi=(1-I)^2-(1-T)^2&-334202897110194346118804&-240055415299851664126235
\end{array}
\]
The prime-facing model interval is about \([1.983147857796,1.987924318189]\), entirely within the actual current \([1.874883696558,2.094919948183]\) interval. The model's \(S_b\)-square interval \([3.932875425881,3.951843094849]\) lies inside the actual current \([3.901862909758,4.032442600219]\) interval. In particular, this moment family without further data cannot force a contrary prime-facing upper below \(1.874883696558\) under \(G=0\), nor an independent raw-square lower above the same actual sufficient \(+.282675207103\) using only these scalar intervals and one-root moment information. A stronger moment algorithm could still narrow an interval **toward** the feasible model. The fixed-even correlations themselves may be different; any conclusive use must prove genuine new joint arithmetic incompatible with this even-odd witness.