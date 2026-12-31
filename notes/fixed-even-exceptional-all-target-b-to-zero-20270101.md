# Eliminate the genuine higher-rank rare residue for all \(b\to0\)

GPT and ZL · January 1, 2027. **Restricted conditional research result, not a proof of the strong Goldbach conjecture.** Continue [the all-residue conditional sector theorem](fixed-even-exceptional-all-target-character-sector-asymptotics-20270101.md) and [the actual proxy comparison past level one half](fixed-even-extreme-odd-exceptional-branch-positive-lower-20270101.md).

Let \(L=\log N\), with even \(N\to\infty\), fixed nonzero nonnegative central smooth \(W\), and \(M=\mathfrak S(N)N\int W/L^2\). Suppose a primitive nonprincipal real character \(\chi\bmod f\) of arbitrary parity has real zero \(\beta\), with
\[
 f\le e^{C\sqrt L},\qquad b=(1-\beta)L>0,\quad b\longrightarrow0.
\]
There is **no longer any requirement \(bL\to0\)** and still no condition \(f\mid N\). Retain the exact sign-sector residue fractions \(P_{ij}\) defined in the earlier note. Then the actual ordered prime counts satisfy
\[
 G_{+-,W}=(2P_{+-}+o(1))bM,\qquad
 G_{--,W}=(4P_{--}+o(1))M,\qquad G_{++,W}\ll b^2M .
\]
The cross formula holds with reflection for the other orientation. The classification already proved there gives \(2P_{+-}=(1-\sigma)/2\) and \(4P_{--}=1+\sigma+o(1)\), with \(\sigma\in\{-1,0,1\}\cup[-1/3,1/3]\). Thus every sufficiently large target on any sequence satisfying the stated exceptional-zero conditions admits a genuine prime pair, also when the usual exceptional main term vanishes exactly. This condition is still highly restrictive; existence of such zeros is not asserted, and general fixed targets are unresolved.

More generally the same conclusion holds under the separate hypotheses
\[
 D=\max(\sqrt L,\log f)\le C L^{1-a}\quad (0<a\le1/2\ \text{fixed}),\qquad
 b\to0,\qquad \log(1/b)=o(L/D).
\]
For the original fixed-\(\sqrt L\) conductor bound the last condition follows from Siegel. The analytic modifications for this corollary are recorded at the end.

## 1. TWO nonnegative actual proxies with subset AP distribution

Set \(z=e^{A\sqrt L}\) for large fixed \(A\), \(V_z=\prod_{p<z}(1-1/p)\), \(F(s)=L(s,\chi)\prod_{p<z}(1-\chi(p)p^{-s})\). The independent Euler–Hadamard argument in the earlier note gives \(F(1)\sim b/(LV_z)\), \(F'(1)\sim1/V_z\) for mere \(b\to0\). The genuine split prime harmonic \(\sum_{z\le p\le N,\chi(p)=+}1/p\ll b\) and uniform short harmonic moments retain their relative precision. On rough units define \(A_i(j)=Z(j)\) for \(i=+1\), \(A_i(j)=Y(j)\) for \(i=-1\), where
\[
 A_i(j)=1_{P^-(j)\ge z}\,1_{\chi(j)=i}\,
              \frac{(\chi*\log)(j)}{\log j}.
\]
Both are nonnegative since \(\chi*\log=(1*\chi)*\Lambda\) and \(1*\chi\ge0\).

With the fixed smooth complementary gate \(g(t)+g(1/t)=1,\ 0\le g\le1\), equal to 1 below \(1/2\) and 0 above 2, write \(h_+(d,e)=1,\ h_-(d,e)=1-2\log d/\log(de)\). Complementation gives the exact identity for all rough positive units \(j>1\):
\[
 A_i(j)=\frac12\sum_{de=j}R_z(de)g(d/e)h_i(d,e)
               \{\chi(d)\chi_0(e)+i\chi_0(d)\chi(e)\}.
\]
For the negative sign the complementary weight changes sign together with the short character. On a class of the opposite sign the two terms cancel. On squarefree rows the exact values are \(Z=2^{k-1}\) on a product of \(k\ge1\) split primes and \(Y=2^t\log r/\log j\) on a product of \(t\ge0\) split primes and exactly one inert prime \(r\), zero otherwise.

The positive proxy AP proof in the previous note applies to either gate without a change of numerical exponent: for any fixed \(\theta<2/3\), fixed positive-power scales \(x\) in the ranges used below, smooth compact weight \(w\), reduced moduli \(\ell\le x^\theta,\ (\ell,f)=1\), and any imposed subset \(\mathcal A\) of allowed sign-\(i\) residue classes modulo \(f\), its principal is
\[
 \frac{2|\mathcal A|}{\varphi(f)\varphi(\ell)} X_i,\quad
 X_+=\tfrac12 V_z F(1)x\int w\sim bx\int w/(2L),\quad
 X_-=\tfrac12 V_z\int w(y/x)\{F(1)+2F'(1)/\log y\}\,dy
           \sim x\int w/\log x .
\]
The scaled derivatives of \(h_i\) on the dyadic short/long boxes are bounded uniformly. At zero Poisson frequency the \(f\) class \(c\) supplies \((1+i\chi(c))\) and \(1/f\) exactly as before. In particular this comparison is valid **for either actual proxy, not for the actual prime distribution to this level**.

We need one strengthening of its error bookkeeping: the summed maximal errors are \(o(b^2 xL^{-A_0})\) for any fixed \(A_0\) even when multiplied by a fixed divisor power of \(\ell\). Do not merely multiply the formerly stated arbitrary-log average by a divisor bound. In the proof the per-modulus nonzero-frequency term is \(N^{o(1)}(\sqrt\ell+\sqrt x/\ell)\) and summing below fixed \(\theta<2/3\) gives a power saving; the extra \(\tau(\ell)^{O(1)}=N^{o(1)}\) preserves it. The zero-mode/restoration and positive Bonferroni replacement errors have the pointwise harmonic cost \(x L^{O(1)}e^{-c\sqrt L}/\varphi(\ell)\) (plus the same nonzero-frequency bound), and the additional reciprocal divisor moments cost only fixed log powers. The conductor-subset zero errors retain the \(1/f\) before summing residues. This proves the weighted version on the required relative scale by Siegel, uniformly also for moving subsets. Arbitrary-log sieve coefficient factors are absorbed by this statement.

By the true two-arm rough divisor comparison, using the two exact sign selectors as in the all-residue note, the proxy main on the \(+-\) sector is \((2P_{+-}+o(1))bM\), on \(--\) is \((4P_{--}+o(1))M\), and on \(++\) is \(O(b^2M)\). One can use the fixed smooth complementary gates above in that comparison, without sharp boundary smoothing; the \(h_-\) factor is a bounded signed smooth weight. Squareful and large target-prime contacts can be deleted with \(o(b^2M)\) error by the actual \(O(NL/z)\) raw count and fixed divisor moments, since \(\log(1/b)=o(\sqrt L)\). What remains is to show that both nonnegative proxies can be replaced by true primes on the first two sectors without the earlier \(bL\) loss.

## 2. General asymmetric actual marked-divisor lemma

Let \(p\) be a literal prime mark, \(z\le p\le R\le N^{1/3-\varepsilon}\), with \(\chi(p)=\kappa\). Compare \(A_i(n)A_j(s)\) on \(n+ps=N\) with weight \(W(n/N)\omega_p(n,s)\), where \(\omega_p=1\) or \(2\log p/\log(ps)\). The target-unit restriction is kept. The actual principal is
\[
 \frac{J|U_{i,\kappa j}|}{f}\int W(y/N)H_i(y)
    \sum_{\substack{z\le p\le R\\p\ {\rm prime},\ \chi(p)=\kappa}}
       \frac{\omega_p(y,(N-y)/p)}p H_j((N-y)/p)\,dy+o(b^2M),
\]
where \(J\) is the rough local product of the earlier notes, \(U_{i,\kappa j}\) is the true allowed residue set on \((n,ps)\), and
\[
 H_i(x)=\sum_{d\ {\rm rough}}\frac{\chi(d)}d g(d^2/x)h_i(d,x/d)
   =F(1)+1_{i=-1}\,2F'(1)/\log x+O(e^{-c\sqrt L}).
\]
In particular \(J|U|/f\sim\mathfrak S(N)V_z^2\), \(H_+\ll b/(LV_z)\), \(H_-\ll1/(LV_z)\). A split mark whose reciprocal mass is \(O(b)\) multiplies the sector proxy scale by \(O(b)\), whereas an inert weighted mark is paid by \(\sum_{p\le N}\log p/(pL)\ll1\).

Here are the details ensuring this is a real asymmetric comparison, not an independence hypothesis. Expand \(n=d_1 e_1,\ s=d_2e_2\) by the actual short/long gates, write \(m_2=p d_2\). Its outer size is \(O(\sqrt{NR})\le N^{2/3-\varepsilon/2+o(1)}\), while \(d_1\ll\sqrt N\). Keep \(m_2\) rough and a target unit. Open roughness first on \(e_2\) while retaining \(n\) rough, ensuring selected small product \(c\mid e_2\) is coprime to \(N\); then open \(d_1,e_1\) by the same Bonferroni polynomials, selected products \(\alpha,\nu,c\le N^{o(1)}\). The replacement errors are supported on actual rows \(n\) or \(ps\) having at least \(K+1\) small prime bases, raw \(O(Ne^{-c\sqrt L})\), with all mark, divisor and polynomial multiplicities bounded by fixed divisor powers on those rows. Hölder and ordinary moments pay the absolute error \(O(Ne^{-c'\sqrt L})\).

The expanded equation is \(\alpha\nu m_1e_1'+cm_2e_2'=N\). Poisson in \(e_1'\bmod cm_2 f\) and inverse-Kloosterman completion in \(m_1\) are exactly the nonzero-mode argument in the small-mark comparison of the earlier note: per actual \(p,m_2\), chosen pieces and box, the error is at most \(N^{o(1)}(\sqrt{m_2}+M_1/m_2)\) after summing frequencies. There are at most \(\tau(m_2)\) marked primes for a numerical \(m_2\). The summed error is \(N^{1-3\varepsilon/4+o(1)}\) including the smaller \(\sqrt N\log N\) part. The smooth \(h_i,\omega_p\) have bounded scaled box derivatives, since \(s\) remains at a fixed positive-power scale. Thus character signs, marked \(p\) and the literal product are retained to the end.

At zero mode, for each \(p,d_1,d_2\) unit modulo \(f\), \(a=n\bmod f\) determines the complete complementary residue pair \(a/d_1,(N-a)/(p d_2)\). The two exact sign selectors are supported on \(U_{i,\kappa j}\); on those classes each half-selector bracket equals its short character \(\chi(d_\ell)\). The rough small-prime Euler product \(J\) and true selected harmonics are restored as before using factorial reciprocal tails, and large contacts between the labels and with \(p,N\) are paid by the reciprocal-square or target-prime harmonic \(O(NL^{O(1)}/z)\). This gives exactly the displayed integral with angular and integer marks, including the weight if present. All error terms are smaller than \(b^2M\). It does not require the mark itself to be the least prime or to have sign \(-1\).

## 3. Actual positive composite and negative prime

For the \(+-\) sector on genuine squarefree rows, first consider the positive arm \(n\) composite and reflected arm \(m\) a true inert prime. Mark the literal least split prime \(p\le\sqrt n\), put \(n=ps\). Then \(Z(n)=2Z(s)\), and \(s\ge\sqrt n\). We can relax the least-factor constraint positively. For each actual split \(p\), use the true AP distribution of \(Z(s)\) at \(x=N/p\), upper-sieving \(m=N-ps\) as a true prime at level \(x^{1/2}\) and sifting floor \(x^{1/4}\). Omit the primes dividing \(pNf\), and impose on \(s\bmod f\) the actual split class and \(N-ps\) unit (and negative sign if desired). The subset has size at most \(|U|\) by the bijection \(s\mapsto ps\bmod f\); the factor \(|U|/\varphi(f)=\prod_{r\mid f,r\nmid N}(r-2)/(r-1)\) cancels the extra omitted conductor-prime product. The single omitted actual \(p\ge z\) is harmless. The main is \(O(b\mathfrak S(N)x/L^2)\); the summed errors are negligible on summing \(x=N/p\) over actual split primes. Since their genuine reciprocal mass is \(O(b)\), this entire positive composite/true prime sector is \(O(b^2M)+o(bM)\). In particular this includes the balanced all-split semiprimes where a former one-sided sieve without the split proxy gave too large a relative coefficient.

## 4. Negative composite arm of arbitrary rank

On the remaining \(+-\) comparison with a negative composite arm \(m=rt\), \(r\) its unique inert prime, \(t>1\) all split and squarefree, \(Y(m)=2Z(t)\log r/\log m\).

First fix \(\delta=1/100\) and remove every row whose positive arm contains an actual split prime \(p\le N^\delta\). Mark any such prime (an upper overcount), write \(n=ps\) and \(Z(n)=2Z(s)\). Section 2 with mixed \(Y\) and \(Z\) plus literal split mark pays \(O(b^2M)+o(bM)\) even against the whole actual opposite proxy. Thus the positive arm that remains is \(N^\delta\)-rough, and its actual \(Z(n)\) is bounded by \(2^{101}\). The following three ranges of actual inert \(r\) suffice.

* If \(r\le N^{1/3-\varepsilon}\), apply Section 2 to \(Z(n)Z(t)\), retaining the inert weight \(2\log r/\log m\). The main is \(O(b^2M)\), including all actual higher split ranks in \(t\).
* If \(r>N^{1/3+2\varepsilon}\), then mark the entire actual squarefree split product \(t>1,\ t\le N^{2/3-2\varepsilon+o(1)}\). Use \(Z(n)\) AP modulo \(t\ell\) and upper-sieve the quotient \(r=(N-n)/t\) at divisor level \(N^\varepsilon\) and sifting floor \(N^{\varepsilon/2}\). Omit primes dividing \(tNf\); impose \(n\) split modulo \(f\), \(N-n\) a unit. The subset factor pays the conductor omissions as above, while all factors of \(t\) exceed \(z\) so its extra omission product is \(1+o(1)\). The principal summed over these actual split products is \(O_\varepsilon(bM\sum_{t>1}Z(t)/\varphi(t))=O_\varepsilon(b^2M)\), since
\(\sum_{t>1,\ t\ {\rm sf,split}} Z(t)/\varphi(t)\ll\prod_{p\in S}(1+2/(p-1))-1\ll b\).
For a numerical AP modulus \(d=t\ell\) the aggregate mark/sieve multiplicity with the \(Z(t)\) weight is bounded by a fixed divisor power of \(d\); use the explicitly weighted relative error from Section 1, not an arbitrary-log error times \(N^{o(1)}\).
* In the genuine middle strip \(N^{1/3-\varepsilon}\le r\le N^{1/3+2\varepsilon}\), fix the actual inert \(r\) and use \(Z(t)\) AP at \(x=N/r\). The left arm \(n=N-rt\) is now \(N^\delta\)-rough and its proxy is bounded by \(2^{101}\); upper-sieve this literal roughness with a positive Selberg square of trial floor \(N^\delta\), coefficient level \(N^{8\delta}\ll x^{1/2}\) (for fixed sufficiently small \(\varepsilon\)). The root density on its genuine AP is \(1/(\ell-1)\) at primes off \(rNf\); impose \(t\) split modulo \(f\) and \(N-rt\) unit as before. The actual rough survival is \(O_\delta(\mathfrak S(N)/L)\) including the canceled conductor factors. Summing the \(Z(t)\) main against the literal prime \(r\) gives \(O_\delta(bM\sum_{\rm middle}1/r)=O_\delta(\varepsilon bM)\) by ordinary prime reciprocal bounds on this fixed angular band. The errors are relative-small by Section 1. We use the bounded left proxy only after the actual small-split-mark purge; doing so before purging does not work.

First take \(N\to\infty\) with the prescribed exceptional sequence and fixed \(\varepsilon\), then let \(\varepsilon\downarrow0\) with \(\delta\) fixed. By positivity the actual negative composite contamination is \(o(bM)\). Together with Section 3 this proves the cross asymptotic for all \(b\to0\).

## 5. The negative-negative sector and all local targets

For \(--\), remove from the left arm every actual small split prime \(p\le N^\delta\) by the same asymmetric comparison, now \(Y(ps)\le2Y(s)\) and main \(O(bM)\). Also remove every negative composite with its inert prime \(r\le N^\delta\), using the actual small-mark comparison with \(Y\) on the other arm and \(Z(t)\) on its all-split residual, weighted by \(2\log r/\log n\); its main is \(O(bM)\). Every remaining left arm is \(N^\delta\)-rough, \(Y(n)\le2^{101}\) (a central true inert prime is automatically in that rough range). For the actual negative composite right arm repeat the three ranges of Section 4 with the left \(Y\) proxy: small and large ranges now cost \(O(bM)\), middle \(O_\delta(\varepsilon bM)\), and errors negligible. The mirror argument handles the left composite/true right prime. Thus all nonprime contributions to this sector are \(o(M)\). The \(++\) raw nonnegative proxy upper is unchanged. These complete all the sector claims without using any relative error requiring \(b(\log\eta_{\rm MM})^6\to0\). The positive \(--\) main on nondegenerate residues, and positive \(+-\) main on degenerate residues, establish the stated restricted conditional Goldbach existence.

## 6. Broader subexponential conductor range

Under the additional corollary conditions stated at the outset use \(D=\max(\sqrt L,\log f)\), \(z=e^{AD}\), explicit-formula height \(T=e^{BD}\), fixed sufficiently large \(A\) compared with \(B\). Siegel gives \(\log(1/b)=o(D)\); the imposed condition also gives \(\log(1/b)=o(L/D)\). In [BGTZ explicit repulsion, Corollary 1.1](https://arxiv.org/pdf/2410.06082v3), the denominator is \(O_B(D)\), the numerator \(\log((L/D)/b)+O_B(1)\ge a\log L+\log(1/b)+O_B(1)\). Hence at \(x\ge z/2\) every other zero of real part \(>1/2\) has relative damping \(\ll (bD/L)^{cA}\); the standard zero count and reciprocal heights cost polynomial logs only. Lower zeros and trivial terms are negligible: the near-zero mirror of \(\beta\) costs \(O(L/b)\), other bounded-height zeros are separated from zero by the functional equation and classical zero-free uniqueness, and the remaining ordinary low terms are \(O(\sqrt x L^{O(1)}+L^{O(1)}+L/b)\). Truncation and prime powers cost \(O(xL^{O(1)}/T+\sqrt x L^{O(1)})\). All these are smaller than the required \(b^2xL^{-A_0}\) upon choosing constants large, using \(\log(1/b)=o(D)\). The main split weighted prime count is \((x-x^\beta/\beta)/2\) up to negligible error, hence the true split prime upper \(\ll bx/L\) and reciprocal harmonic \(O(b)\) persist. Half-integer cutoffs and monotonicity allow the usual interval prefixes.

For the Euler–Hadamard rough harmonic proof take \(\sigma_*=1+c/L,\ c=\sqrt{L/D}\to\infty\). The logarithmic derivative bound for \(F(s)/(s-\beta)\) is now \(O(D)\), and \(cD/L=o(1)\); the genuine rough Euler product at \(\sigma_*\) still gives \(F(1)\sim b/(LV_z),\, F'(1)\sim1/V_z\). The Bonferroni degree \(K\asymp L/(D\log L)\) tends to infinity at least as fast as \(L^a/\log L\); the first omitted reciprocal harmonic is \(O(e^{-c_a L/D})\), selected products are \(N^{o(1)}\), and periodic character remainder at fixed positive-power cutoffs is power-small. The signed moment derivative costs only fixed log factors. MM Proposition 2.3 arithmetic comparison and its estimate (15) likewise have the exponential rough error \(e^{-c L/D}\) times the former log factors and the Kloosterman error \(N^{7/9}f^2=N^{7/9+o(1)}\); \(u^6/z\) is exponentially small in \(D\). The same bounds apply to the smooth-gate form. The weighted proxy and asymmetric marked AP completions keep their fixed-power saving since \(f=e^{o(L)}\). The exponential Bonferroni and moment errors absorb all required powers of \(b\) by the added \(\log(1/b)=o(L/D)\) condition. Thus Sections 1–5 prove the stated broader conditional theorem as well.

The derivations of this round, including the negative gate, weighted modulus error and middle-band rough upper comparison, were independently internally cross-checked. This is not a claim of peer-reviewed status or priority. There is still no proof of ordinary strong Goldbach or of the existence of a qualifying exceptional zero.

## 7. A fixed (sufficiently small) exceptional-zero window for conditional existence

The same proof in fact proves qualitative positivity for a fixed small window, not only \(b\to0\). For fixed \(0<a\le1/2,\ C>0\) there exists \(b_0=b_0(a,C)>0\) such that, along every sequence of even targets tending to infinity with
\[
 D=\max(\sqrt L,\log f)\le CL^{1-a},\quad
 0<b=(1-\beta)L\le b_0,\quad \log(1/b)=o(L/D),
\]
all sufficiently large targets on that sequence have a true prime pair. Under \(f\le e^{C\sqrt L}\) the final relative condition is automatic as before. The constant need not be explicit or effective; this is a restricted conditional existence theorem, not an asymptotic for fixed positive \(b\).

Here is the uniform lower calculation. Use \(\sigma_*=1+c/L,\ c=\sqrt{L/D}\), and put
\[
 Q_N=\zeta_{\ge z}(\sigma_*)F(\sigma_*)
   =\prod_{p\ge z}\{(1-p^{-\sigma_*})(1-\chi(p)p^{-\sigma_*})\}^{-1}.
\]
Every Euler factor is positive and at least 1 (inert gives \(1/(1-p^{-2\sigma_*})\)), so \(Q_N\ge1\). The uniform rare-prime harmonic bound for \(0<b\le1\), proved by the same zero repulsion estimate, yields \(Q_N\le\exp(O(b)+o(1))\). The independent Euler–Hadamard calculation gives, uniformly in this window, \(F(1)=(1+o(1))Q_N b/(LV_z)\), \(F'(1)=(1+o(1))Q_N/V_z\), because \(c\to\infty,\ cD/L=o(1)\) and \(bD/L=o(1)\). Hence in central radial comparisons \(H_+=(1+o(1))Q_N b/(LV_z)\), \(H_-=(1+o(1))Q_N(2+b)/(LV_z)\). The raw actual positive cross main in the degenerate case is therefore at least \((1-o(1))bM\), since \(P_{+-}=1/2\); in the nondegenerate case the negative-negative main is at least \((2/3-o(1))M\). The exact same positive actual debits of Sections 2–5 are bounded uniformly for \(b\le1\): cross at most \(C_\varepsilon b^2M+C_\delta\varepsilon bM+o(bM)\) and negative-negative at most \(C_\varepsilon bM+o(M)\), with the fixed cutoff \(\delta=.01\) and middle-strip constants independent of sufficiently small fixed \(\varepsilon\). This uses the same bounded \(Q_N\), the weighted relative errors and literal marks, so there is no hidden need for \(b\to0\) in these upper bounds. First choose \(\varepsilon>0\) fixed so that \(C_\delta\varepsilon<1/4\), then take \(b_0\) small so \(C_\varepsilon b_0<1/4\) and both inequalities have strictly positive remaining main. Neither cutoff moves in the large-\(N\) limit. This proves the fixed-window statement.

In particular, in the fixed-root conductor regime any sequence of arbitrarily large counterexample targets to strong Goldbach would have to exclude primitive real zeros with \((1-\beta)\log N\le b_0\) in that conductor range eventually. This implication is only a restriction on hypothetical counterexamples; it says nothing about counterexamples in the ordinary absence of such zeros. The known ordinary-scale major-arc estimates in the exceptional case do not themselves give this fixed-target statement; see for comparison the discussion of major arcs versus exceptional sets in [The exceptional set of the Goldbach problem](https://arxiv.org/abs/2607.27282). No claim of novelty relative to all the literature is made.
