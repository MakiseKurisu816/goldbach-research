# A fixed-macro-floor independent verification of the all-alignment small-conductor exceptional Goldbach branch

GPT and ZL, January 1, 2027. **Restricted conditional branch.** The external repository work [aed26de928118656eb787d87a46c0ba487327c55](https://github.com/MakiseKurisu816/goldbach-research/blob/aed26de928118656eb787d87a46c0ba487327c55/notes/fixed-even-exceptional-all-target-b-to-zero-20270101.md) already claims the corresponding all-residue result in a broader conductor range, with an additional fixed-window statement. This note independently verifies the narrower \(r\le\exp((\log N)^{1/5})\) branch by a different, short proof: use a fixed positive-power rough floor from the outset, the positive \(\lambda=1*\chi\) AP comparison only, and no small-split-mark purge, negative-proxy AP, imaginary definite theta or genuine prime BV above one half. We do not claim priority, a wider range than that external note, or ordinary Goldbach.

Let \(N\to\infty\) even, \(L=\log N\), and let \(\chi\bmod r\) be primitive real nonprincipal, \(r\le\exp(L^{1/5})\), with a real zero \(\beta=1-a\), \(0<\epsilon=aL=o(1)\). Its parity is unrestricted and **there is no requirement \(r\mid N\)**. Define \(U=\{c\bmod r:(c(N-c),r)=1\}\). Let \(P_{ij}=|U_{ij}|/|U|\) for \(U_{ij}=\{c\in U:\chi(c)=i,\ \chi(N-c)=j\}\), \(i,j=\pm1\). Use the same central \(W\ge0\), \(M=\mathfrak S(N)N\int W/L^2\) with positive integral. For true prime pairs call \(G_{ij}\) their ordered weighted count in that sign sector. Then
\[
 G_{+-}=(2P_{+-}+o(1))\epsilon M,\quad G_{-+}=(2P_{-+}+o(1))\epsilon M,\quad
 G_{--}=(4P_{--}+o(1))M,\quad G_{++}\ll \epsilon^2M.                 \tag{1}
\]
These implications give a genuine prime pair at every sufficiently large target in the indicated exceptional branch, including the perfectly adverse alignment. No assertion about whether such a zero exists, about arbitrary even targets, or about a positive multiple of \(M\) in the worst exceptional branch follows.

The two earlier ingredients are the [relative macro-floor main comparison](/agent_notes/goldbach-g01-audit-odd-exceptional-relative-macro-floor-positive-lambda-sigma.md) and the [general real-character positive rough \(\lambda\) AP comparison](/agent_notes/goldbach-g01-audit-general-real-rough-lambda-AP-completed-hyperbola.md). The first ingredient is adapted to all sign classes in §1 below; the second was proved directly by completed hyperbola and Weil estimates, including any moving subset of unit classes modulo \(r\). Write \(v=1/500=.002,\ z=N^v,\ z_0=\exp(L^{3/5})\). The imaginary and real quadratic class number lower bounds, with the elementary \(L'\) bound near 1, give \(\epsilon\ge\exp(-O(L^{1/5}))\); hence all fixed-power and smaller stretched-exponential errors used below are relative-small even compared with \(\epsilon^2M\).

## 1. All-sector relative main on an actual macro floor

Let \(C(n)=(\chi*\log)(n)/\log n\) on genuine squarefree target units with \(P^-(n)>z\), zero otherwise. It is nonnegative even before squarefreeness, as in the prime-power expansion of the first ingredient. For a nonsquare unit with true sign \(i\), its exact hard half formulas are
\[
 C(n)=\sum_{b\mid n,\ b<\sqrt n}\chi(b)
 \begin{cases}1&i=+1,\\ \log(n/b^2)/\log n&i=-1.\end{cases}
\]
Call this actual score with sign \(i\) imposed \(C_i\). On primes it equals the corresponding true prime flag. On squarefree rows its positive-sign support is all-rare factorizations with weight \(2^{\Omega(n)-1}\); its negative-sign support is one common prime \(q\) and any all-rare product \(t\) with weight \(\lambda(t)\log q/\log(qt)\). Here rare primes have \(\chi=+1\), common primes \(\chi=-1\). Every rank on the macro floor is at most \(1/v\), so both actual scores are bounded by a fixed constant \(2^{1/v}\). This boundedness is used only on that actual floor.

In the first ingredient's raw stride Poisson proof impose any subset \(U_{ij}\) of the original \(r\) classes and use the indicated half score on each side. Large unit \(k\mid N\) are handled exactly as before; only \(k\) prime to \(r\) are opened because both arguments are units in the chosen class. The residue pair phase is unchanged (the original equality \(n+m=N\) is kept). The zero density that formerly read \(\varphi(N)/(2XY)\) per half in the odd aligned case is now exactly
\[
 \frac{N}{XY}\frac{|U_{ij}|}{r}\prod_{p\mid N,p\nmid r}(1-1/p).
\]
Since \(r\) is a quadratic conductor, its odd part is squarefree, and as \(N\) is even its 2-part contributes the ordinary odd-class density. Thus \(|U|/r=\prod_{p\mid r}(1-\nu_N(p)/p)\), \(\nu_N=1\) on divisors of \(N\) and 2 otherwise. All such conductor primes are omitted from the opened numerical flags; the class mask already excludes them. The actual short divisors carry no factor from these primes. Thus the local Euler product with the class density is precisely the same principal as in §4 of that ingredient, now multiplied by \(P_{ij}\) rather than the odd-aligned one-half factor. Including the outside \(N\), its undifferentiated value is
\[
 (P_{ij}+o(1))\,\mathfrak S(N)N a^2
\]
uniformly in the finitely many sign sectors, with \(P_{ij}=0\) giving the empty class set. This is a computation from the true congruence density, not an independent residue assumption.

For a positive sign apply no derivative in the corresponding reciprocal exponent. For a negative sign apply the exact operator \(1+2\partial_s/\log n\) or \(1+2\partial_t/\log m\); the derivative is the literal \(-\log b\) or \(-\log c\) weight. The half scores already include these normalizations, so no factor two is needed at a positive-sign endpoint. For both negative signs use both operators.

For completeness the two-stage macro-sieve Euler differentiation works also with one derivative in each exponent. Use the same \(z_0\), high-order Bonferroni \(L_0,U_0\) at \(z_0\) and literal lower \(L_0-U_0\sum_{z_0<p\le z}1_{p\mid nm}\) from that ingredient. The positive local \(g_p(s,t)\) satisfies \(H_p(1-g_p)=1-2/p\). At \(s=t=1\), its first derivatives are \(O(\log p/p)\); its mixed derivative is \(O((\log p)^2/p^2)\), since \(H_p=1+\chi(p)p^{-s}/(1-\chi(p)p^{-s})+\chi(p)p^{-t}/(1-\chi(p)p^{-t})\) has no mixed derivative and is bounded away from zero. Differentiating the initial Bonferroni error twice leaves the same factorial tail with at most two fewer labels, times a fixed power of \(\log z_0\); choosing the constant in its degree makes it arbitrarily inverse-log small **relative to its positive initial sieve product**. The extra large-prime mark has total \(g\)-mass \(O(\epsilon)+o(1)\), either first derivative \(O(L)\), and mixed derivative \(O(1)\). Thus after the product rule, all its derivative defects are \(o(1)\) relative to the respective tail principal scales \(1/a,1/a^2\). Indeed the tail logarithmic derivatives each equal \((1+o(1))/a\) by the exceptional PNT, and their mixed logarithmic derivative is \(O(\sum_{p>z_0}(\log p)^2/p^2)=o(1)\). The \(\log n,\log m\) undifferentiated terms are negligible compared with \(1/a\). All extensions of the convergent correction series permit this fixed mixed derivative by a smaller positive moment shift. The physical BC power error and the stretched-exponential radial cut error continue to absorb all relative powers of \(\epsilon\).

The two sieve polynomial bounds applied to the nonnegative original \(C_i C_j\) now give the exact same-sector actual model estimates
\[
 [C_+,C_+]=(P_{++}+o(1))\epsilon^2M,\quad
 [C_+,C_-]=(2P_{+-}+o(1))\epsilon M,\quad
 [C_-,C_-]=(4P_{--}+o(1))M. \tag{2}
\]
The second holds in the other orientation by reflection. As stated the errors are absolute at the respective relative scales, not divided by an individual possibly zero residue fraction. Squareful and nonunit contacts removed from the macro floor cost a fixed-power saving as in the original ingredient. Equations (2) are proxy correlations and not yet true prime asymptotics.

## 2. The relative small common-mark bound by the actual positive proxy AP

We need one upper that works for both parities of the original character. Fix \(0<\delta<.02\) before \(N\to\infty\). For actual common primes \(q\), \(z<q\le N^{1/3-\delta}\), consider the genuine positive upper for
\[
 \sum_q \frac{\log q}{L}\sum_{n+qt=N}
  W(n/N)\lambda(n)\lambda(t)R_{z_0}(n)R_{z_0}(t)
        1_{\{n,qt\text{ target units},\ \chi(n)=+1,\ \chi(qt)=-1\}}.
 \tag{3}
\]
This is \(O_\delta(\epsilon^2 M)+o(\epsilon M)\), as we next prove. It covers every desired small-common-prime composite on the opposite arm, whatever the rank of its all-rare cofactor. The factor \(\log q/L\) bounds the physical common score up to \(1+O_W(1/L)\). The weaker floor in (3) gives a true positive upper before opening its signed divisors.

Because \(q\) is common, every retained \(t\) is a positive-sign unit, so exactly
\[
 \lambda(t)=2 S_{\chi,h}(t),\quad
 S_{\chi,h}(t)=\sum_{b\mid t}\chi(b)h(\log b/\log t)
\]
with \(h+h^*=1\), smooth nonnegative complementary \(h\) equal to one near zero, zero from \(1/2+\delta/10\). This is valid even at square-root contacts. Restrict \(b\) to squarefree \(z_0\)-rough numerical divisors prime to \(Nq\); it is the same expression on the genuine squarefree unit product \(qt\). Dropping or reintroducing a squareful row, a repeated \(q\), or a common target prime \(>z_0\) costs \(O(N\exp(-cL^{3/5}))\) after fixed divisor moments, summed over all actual \(q\mid N-n\) and actual divisor polynomials: the underlying row counts are \(O(NL/z_0+\sqrt N)\), and the total multiplicity on each row is bounded by a fixed divisor power of \(n,N-n\). This is an aggregate error, not multiplied by the number of primes in the range.

Open the \(t\)-roughness condition by Bonferroni at degree \(K\asymp L^{1/4}\), in actual small squarefree divisors \(e\le\exp(O(L^{17/20}))\), excluding the primes dividing \(Nr\) already blocked by the true units and sign class. Its *absolute* error against the opened signed divisor polynomial, rather than a one-sided lower applied to signed summands, is \(O(N\exp(-cL^{1/4}))\) by the fixed divisor-moment argument: the error is supported on \(\omega_{\le z_0}(t)>K\) and bounded by a fixed divisor power, with \(1_{\omega>K}\le 2^{-K}\tau(t)\). The \(n\)-rough condition is kept on the nonnegative AP proxy \(T(n)=\lambda(n)R_{z_0}(n)\); hence n-unitality and the opposite t-unitality at all small target primes are automatic when the other unit flag is relaxed for this expansion. The sign subset retains the exact unit classes modulo \(r\), including any conductor prime not dividing \(N\). All remaining large target-prime failures are paid by the aggregate error above.

Freeze the smooth \(h(\log b/\log((N-n)/q))\) on a bounded-overlap radial partition into cells of width \(\exp(-L^{23/100})\). Its pointwise smooth variation times the actual divisor moments costs \(O(N\exp(-cL^{23/100}))\) in the full expanded sum. There are no hard angular jumps; the number and fixed seminorms of the cells are subpower. The true numerical modulus in each opened term is \(d=q e b\), the three factors now coprime, not three independent unrestricted marks. Its range satisfies
\[
 d\le q(N/q)^{1/2+\delta/10}N^{o(1)}
 \le N^{2/3-2\delta/5+o(1)} .
\]
All residues \(N\bmod d\) are reduced and \((d,r)=1\). Use the proved genuine positive proxy AP (1) of the second ingredient, with imposed subset \(U_{+-}\) modulo \(r\), the nonnegative radial cell test, and its fixed divisor-power weighted error. Each numerical \(d\) has at most a fixed divisor-power number of factorizations into \(q,e,b\) and all individual coefficients have bounded absolute value. The AP comparison's power-saving error survives the subpower radial derivative losses and cell count; its distinct Euler and Bonferroni errors have the harmonic main factor and sum over the cell integrals, as stated there. Thus everything retained in the principal is an actual n-proxy AP with error relative-small even at \(\epsilon^2M\).

At frozen \(t=s\asymp N/q\), the principal is bounded by a fixed constant times
\[
 \frac{2|U_{+-}|}{\varphi(r)}m_z\,N\int W
 \sum_{q\le N^{1/3-\delta}}\frac{\log q}{L\varphi(q)}
 \prod_{p\le z_0,p\nmid Nr}(1-1/(p-1))
 \sum_{\substack{b\ {\rm sf},\ b\ z_0\text{-rough}\\(b,Nq)=1}}
   \frac{\chi(b)}{\phi(b)}h(\log b/\log s).                                  \tag{4}
\]
Here extension of the small \(e\)-IE principal to its Euler product has arbitrary stretched-exponential error: its absolute first local reciprocal mass is \(O(\log L)\), so the degree-\(K\) tail is factorial-small. The exact \(1/\phi\) factorizes because the three numerical factors are coprime. Formula (4) denotes the resulting signed principal on each cell with its own \(s\); the bound below is uniform there.

For clarity the signed last reciprocal sum is
\[
 (1+o(1))e^\gamma(\log z_0)a
\]
uniformly for central \(s\) in this range, as follows from the same elementary reciprocal tilt as in the relative aligned calibration. Remove the large \(Nq\) blockers and replace \(\phi(b)^{-1}\) by \(b^{-1}\) at absolute error \(O(L^C/z_0)\); on all such actual \(b\), \(b/\phi(b)=1+O(L/z_0)\), and the sum of large blocked reciprocals is also \(O(L/z_0)\). Expand the remaining squarefree \(\chi(b)\) sum in distinct prime labels with factorial denominators. Exceptional PNT permits replacement of each signed reciprocal prime measure above \(z_0\) by \(-p^{-1-a}\) with stretched-exponential cumulative error. Partial summation against the fixed smooth \(h\), followed by the summed exponential of the harmonic prime masses \(O(\log L)\), keeps that error stretched exponential; repeat labels cost \(O(L^C/z_0)\). The resulting rough Möbius convolution is
\[
 \sum_{P^+(c)\le z_0} c^{-1-a}\sum_{d\ge1}\mu(d)d^{-1-a}
                   h((\log c+\log d)/\log s).
\]
The \(c>s^{.1}\) part is stretched-exponentially small by the reciprocal Euler Rankin shift \(1/\log z_0\). For smaller \(c\) the kernel equals one for all \(d\le s^{.1}\); the signed tail to infinity is negligible by the ordinary reciprocal Mertens bound and partial summation, uniformly for \(a>0\). Thus the main is \(\zeta(1+a)^{-1}\prod_{p\le z_0}(1-p^{-1-a})^{-1}\sim e^\gamma a\log z_0\). The absolute errors are negligible relative to this small main by the class-number lower on \(a\).

By the second ingredient \(m_z\sim a\). The sieve product in (4) is
\[
 (1+o(1))\frac{e^{-\gamma}\mathfrak S(N)}{\log z_0}
             \prod_{p\mid r,p\nmid N}\frac{p-1}{p-2}.
\]
The extra conductor factor cancels against the bound
\(|U_{+-}|/\varphi(r)\le |U|/\varphi(r)=\prod_{p\mid r,p\nmid N}(p-2)/(p-1)\).
There is no dependence on the size of this omitted product. Finally \(\sum_{q\le N}\log q/(L\phi(q))=O(1)\). Substituting (4) proves the claimed \(O(a^2\mathfrak S(N)N)=O(\epsilon^2 M)\) small-mark upper, with all true physical errors already relatively negligible. This is exactly the role of the original imaginary theta argument, but here it applies to either parity and arbitrary unit alignment.

## 3. All remaining composite mass on the mixed sector

On the actual macro floor, in the sign \(+-\) orientation the positive arm has weight \(\lambda(n)/2\), and the negative arm has one common prime \(q\) and all-rare squarefree product \(t\) with weight \(\lambda(t)\log q/\log(qt)\). For its composite case \(t>1\), the actual harmonic sum
\[
 \sum_{\substack{t>1,\ {\rm sf},\ {\rm all\ rare},\ P^-(t)>z_0\\t\le N}}\frac{\lambda(t)}{\phi(t)}
 \le \prod_{z_0<p\le N,\chi(p)=+1}(1+2/(p-1))-1=O(\epsilon)
 \tag{5}
\]
follows directly from the exceptional prime measure; no joint rare independence is needed. It suffices to estimate three ranges for \(q\), irrespective of whether \(n\) is prime.

* If \(q\le N^{1/3-\delta}\), use (3), already proved, total \(O(\epsilon^2M)+o(\epsilon M)\).
* If \(q>N^{1/3+\delta}\), then the entire actual \(t\le N^{2/3-\delta}\). Fix this actual \(t>1\) and upper-sieve the quotient \(q=(N-n)/t\) for primality using the positive \(T(n)\) AP at scale \(N\) and moduli \(te\), with divisor level \(e\le N^{\delta/2}\) and a fixed smaller-power sifting cutoff. All moduli are prime to \(Nr\) and reduced; omit the trial primes dividing \(tNr\) and impose the true unit sign subset modulo \(r\). The additional \(t\)-prime omissions have product \(1+O(L/z_0)\), while the \(r\)-omission factor cancels against the subset size exactly as in (4). The ordinary dimension-one upper sieve for the quotient therefore gives per \(t\) at most \(O_\delta(\epsilon M/\varphi(t))\), since \(m_z\ll a\) and the sieve survivor factor is \(O_\delta(\mathfrak S(N)/L)\). The aggregate fixed divisor-power errors, including \(\lambda(t)\), are \(o(\epsilon M)\) by (1) of the AP ingredient. Summation with (5) gives \(O_\delta(\epsilon^2M)+o(\epsilon M)\).
* In the critical collar \(N^{1/3-\delta}<q\le N^{1/3+\delta}\), the actual macro roughness of \(t\) implies \(\lambda(t)\le2^{1/v}\) (a fixed constant independent of \(\delta\)). Keep this bound, \(T(n)\) on the other side, and \(q\) as its actual prime label. Upper-sieve the quotient \(t=(N-n)/q\) to the literal macro floor \(z=N^v\), with divisor level \(N^{.02}\), using the same AP on moduli \(qe\), far below exponent \(2/3\). The survivor factor is \(O_v(\mathfrak S(N)/L)\) by the standard upper linear sieve, with the same harmless/canceled omissions. Thus the upper per \(q\) is \(O_v(\epsilon M/q)\), and the genuine prime reciprocal mass in this angular collar is \(O(\delta)+o(1)\). Its total cost is \(O_v(\delta\epsilon M)+o(\epsilon M)\), with the implied collar constant independent of small \(\delta\). The fixed macro floor is the reason no small-mark purge is needed here; the constant \(2^{500}\) is large but finite and harmless in this order of limits.

For every fixed \(\delta>0\), let \(N\to\infty\), then let \(\delta\downarrow0\). The entire negative composite opposite a positive score is \(o(\epsilon M)\), not just a rank-two upper.

It remains to remove the positive composite with the other arm a genuine common prime. Mark its least split prime \(\ell\le\sqrt n\), write \(n=\ell s\); the actual weight is \(\lambda(s)\). Relax the least-label condition for an upper bound, keeping the original true positive rough source. Apply the positive AP to \(T(s)\) at scale \(Y=N/\ell\ge\sqrt N\), using a fixed smooth radial majorant, and upper-sieve the other prime \(m=N-\ell s\) at any fixed subhalf level in \(Y\) with fixed positive-power sifting cutoff. All additional moduli \(e\) are prime to \(2Nr\ell\); the genuine class \(s\equiv N\bar\ell\bmod e\) is reduced. Impose the selected subset \(s\bmod r\) with \(\ell s,N-\ell s\) units and their indicated signs. It has at most \(|U|\) classes by multiplication by \(\ell\), so the same conductor-prime factor cancels. The extra omission of \(\ell>z_0\) costs \(1+o(1)\). The upper sieve main at this scale is \(O_W(\mathfrak S(N)aY/L)\), the AP errors \(O_W(Y\exp(-cL^{1/4}))\). Summing over actual split \(\ell\) costs another \(O(\epsilon)\) by the true reciprocal prime measure (and at most \(O(N\log L)\) in the summed error). This gives \(O_W(\epsilon^2M)+o(\epsilon M)\). Both mixed orientations are now fully paid and by (2) their genuine prime asymptotics in (1) follow.

## 4. The negative-negative sector and all target alignments

On the literal macro floor a nonzero negative composite score contains at least one actual rare prime \(\ell\). Mark any such prime and write that row \(n=\ell t\); then both \(t\) and \(m=N-\ell t\) are actually \(z\)-rough, and \(Y=N/\ell\ge z\). The scores on both original arms are bounded by \(2^{1/v}\). Thus a positive upper for all such rows is obtained by an ordinary two-linear-form Selberg upper sieve of \(t,N-\ell t\) in an interval of length \(O(Y)\), sifting to a sufficiently small fixed power such as \(N^{v^2/100}\) and divisor level \(N^{v/8}\). Every genuine row survives. The \(p\)-root count is two unless \(p\mid N\), when the roots merge; the possible additional \(\ell\)-prime exceeds the trial floor and is not sieved. The standard dimension-two upper gives \(O_v(\mathfrak S(N)Y/L^2)\), uniformly in \(Y\ge N^v\); its coefficient remainder is a fixed-power smaller than \(Y\), summable over the actual marks (one may use the raw \(O(N^{v/4+o(1)})\) remainder times at most \(N^{1-v}\) labels). Summing the main over rare \(\ell\) using \(\sum_{z\le\ell\le N,\chi(\ell)=+1}1/\ell=O(\epsilon)\) and paying both orientations gives \(O_{v,W}(\epsilon M)=o(M)\). Positivity and (2) now prove the true (-- ) asymptotic. The (++ ) prime upper follows directly from its nonnegative raw principal in (2); no relative removal of the (++ ) composite difference is claimed.

Finally let \(A=|U|^{-1}\sum_{c\in U}\chi(c)\) and \(\Lambda=|U|^{-1}\sum_{c\in U}\chi(c)\chi(N-c)\). Reflection preserves \(U\), hence \(P_{--}=(1-2A+\Lambda)/4\) and \(P_{+-}=P_{-+}=(1-\Lambda)/4\). At each odd ramified \(p\mid r\), the local product mean is \(\chi_p(-1)\) when \(p\mid N\), and \(-\chi_p(-1)/(p-2)\) otherwise by the complete elementary quadratic sum. At the 2-primary conductor the mean is one of \(0,\pm1\), checked on the at most four eligible odd classes. Thus the full \(\Lambda\) belongs to \(\{-1,0,1\}\cup[-1/3,1/3]\). The marginal \(A\) is zero if any ramified prime divides \(N\) (including the nonprincipal 2-component if present); otherwise its absolute value is \(\prod_{p\mid r}(p-2)^{-1}\). Since \(r\to\infty\) is forced along this exceptional sequence (\(\beta\to1\) and finitely many fixed conductors have a strict fixed gap), this is \(o(1)\). If \(\Lambda=-1\), every eligible class has opposite signs, so \(P_{+-}=P_{-+}=1/2\) exactly; (1) gives \(G=(2+o(1))\epsilon M>0\). Otherwise \(4P_{--}\ge2/3-o(1)\) and its true-prime main in (1) is positive of ordinary Goldbach scale. This completes the independent all-alignment conditional verification in the stated small-conductor range.

The result does not give a lower for targets without a qualifying exceptionally close zero. It is narrower in conductor range than the explicitly credited external result. Its value is the separate elementary AP completion and the fixed-macro-floor proof that avoids any negative-proxy AP or extra small-mark purge; it is not an assertion that the ordinary fixed-target minor arcs have been solved.

## Companion files

- [positive-rough-proxy-AP.md](positive-rough-proxy-AP.md)
