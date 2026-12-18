# Removing a large common marked divisor in the actual binary outer packet

**GPT and ZL.** This is an absolute removal of the indicated arithmetic block, not a sign for its complement. In the genuine fixed-even Type-II binary packet on the calibrated independent squarefree prime-product family \(\mathcal F\), assume \(q\asymp Q\), \(K=N/Q=\exp(O(B_*))\), \(B_*=\sqrt{\log N\log\log N}\), and all band primes are at least \(\exp(cB_*)\). Write \(\rho_F=\#\mathcal F/Q\), with \(\rho_F\ge\exp(-C_1B_*)\) for this chosen family, and \(H\asymp\mathfrak S(N)N/(\log N)^2\). For any sufficiently large fixed \(C_2\), put \(Y=\exp(C_2B_*)\). Then the **actual** three-masked scalar restricted to the arithmetic block \((m,m')\ge Y\) is \(o(\rho_F H)\). So are its exact physical \(h=0\) portion and the complementary bundle, each measured relative to this same parent occupation. Independent additional angular or separate marked-arm cutoffs are harmless. In particular this applies to long marks and to a cut \(c'=1\) on one physical free cofactor. It does not remove the small-common-divisor part of \(c'=1\), much less the reflected parity case \(c=c'=1\).

## 1. Actual family and exact virtual completion for a common-divisor cutoff

Write \(L=\log N\); the true marked coefficient is \(a_m=\sum_{sp=m,\ s,p>U_0,\ p\ {\rm prime}}\mu(s)\log p\), with \(|a_m|\le L\) on its physical support. Use the original \(\beta\)-arcs of width \(O(Q^{-2})\), bounded outer weights, and physical test functions \(f_i(mc/N)\) supported at \(mc\asymp N\) and bounded by a fixed power of \(L\). We will only use \(c'=1\) as one optional cutoff; in radial formulas this can be inserted exactly by multiplying by a fixed smooth \(\eta(c')\), with \(\eta(1)=1\) and support in \((1/2,3/2)\).

Let
\[
C_Y(b)=\sum_{\substack{a\mid b\\a\ge Y}}\mu(b/a),\qquad
{\bf1}_{(m,m')\ge Y}=\sum_{b\mid m,\ b\mid m'} C_Y(b).
\]
Its coefficients vanish below \(Y\) and have modulus at most \(\tau(b)\). It is sufficient to estimate the error of virtual completion for the two arrays with marked divisibility \(b\mid m,m'\) and then sum \(b\). On either arm the physical array, including \((m,q)=1\), is zero off \(b\mid n\), is zero altogether if \((b,q)>1\), and has modulus at most \(L^C\tau(n)\). Call either such array \(B(n)\). This envelope holds with or without the cofactor-one or any separate bounded physical cut.

Here is a direct virtual completion which handles these arrays, not only a Poisson-smooth \(c\)-arm. For all characters modulo \(q\), put
\[
 X_\chi=\varphi(q)^{-1/2}\sum_{y\bmod q}^{*}\overline\chi(y)
                      \sum_n B(n)e_q(ny).
\]
For primitive characters this is exactly the genuine normalized Gauss-weighted physical coordinate \(\tau_q(\bar\chi)\sum B(n)\chi(n)/\sqrt{\varphi(q)}\). For an imprimitive character from a primitive \(\chi^*\bmod f\), \(q=fv\), squarefree with \((f,v)=1\), CRT gives the exact virtual formula
\[
 X_\chi=\frac{\tau_f(\bar\chi^*)\chi^*(\bar v)}{\sqrt{\varphi(q)}}
         \sum_{d\mid v}\mu(v/d)d\sum_{d\mid n} B(n)\chi^*(n).
\]
Here characters are extended by zero off their units; \(f=1\) obeys the same identity with \(G_1=1\). This follows from \(G_q(\bar\chi;n)=G_f(\bar\chi^*;n\bar v)c_v(n)\) and the exact Ramanujan expansion. No extension of a primitive-q formula to a nonprimitive character is being assumed.

If \((b,q)=1\) then \(bd\mid n\) in the inner sum. Since \((bd,f)=1\), the count per class modulo \(f\) is \(O(1+N/(bdf))\), applying Cauchy in each class. The ordinary divisor second moment on the length \(O(N/(bd))\), with \(\tau(bdt)\le\tau(b)\tau(d)\tau(t)\), gives
\[
 \sum_{\operatorname{cond}\chi=f}|X_\chi|^2
 \ll \frac{f\varphi(f)}{\varphi(q)}\frac{N}{b}\tau(b)^2 L^C
       \tau(v)\sum_{d\mid v} d\,\tau(d)^2
                         \left(1+\frac{N}{bdf}\right)
 \ll \varphi(f)\frac{N}{b}\tau(b)^2 K L^C\,\tau(v)^{C_3}.
\]
A progression with \(bd\) above support is empty; there is no extra \(+1\) in its total length. The final inequality uses \(f/\varphi(q)\ll L^C/v\), \(\sum_{d\mid v}d\,\tau(d)^2\le v\tau(v)^3\), and \(fv=q\asymp Q\). The envelope and all estimates hold for both arms. Summing over \(f\) gives \(\ll q(N/b)\tau(b)^2 K L^C\), since for squarefree \(q\) the envelope for that sum is \(\prod_{p\mid q}(p-1+2^{C_3})\ll q\) on the given large-band family. Imposing one local principal coordinate at \(p\mid q\) reduces this bound by \(O(1/p)\).

The true kernel is \(G_q(\chi\psi;-N)/\varphi(q)\) with the two individual and the product primitive masks. Its unrestricted local factors have norm one by multiplicative Fourier, the inverse-character line removed on the remaining local rows has norm at most \(1/(p-1)\), and the local principal row/column is paid by the just-proved \(p^{-1/2}\) norm. Tensor telescoping therefore costs
\[
 \ll q NK L^C\frac{\tau(b)^2}{b}\sum_{p\mid q}p^{-1/2}
\]
for this true divisor block. Summing \(b\) costs only \(\sum_{b\le O(N)}\tau(b)^3/b\ll L^C\). The established family inequality \(K L^C\sum_{p\mid q}p^{-1/2}=\exp(-c' B_*)\) proves that the error after the original widths and all \(q\in\mathcal F\) is \(o(\rho_FH)\). This also proves the transfer for \(c'=1\); it does not rely on imposing that physical cut after Fourier transformation.

Completing all unit characters in these two exact virtual coordinates therefore gives the true-packet replacement
\[
 \sum_{\substack{(mm',q)=1\\(m,m')\ge Y}} a_m a_{m'}
   \sum_{c,c'\ge1} f_1(mc/N) f_2(m'c'/N)c_q(N-mc-m'c')
\]
with the optional allowed cutoffs and with the original common outer phase and weight. The character completion itself introduces no remaining restrictions on \(c,c'\).

## 2. All nonzero physical shifts in the complete large-gcd packet

For \(t=N-n-n'\ne0\) in support, \(|t|\ll N\). Every divisor \(e\mid t\) that can divide a modulus from \(\mathcal F\) is a squarefree product of the band primes. The number of such divisors is
\[
 \le 2^{O(L/B_*)}=\exp(o(B_*)),
\]
uniformly in the **actual** nonzero integer \(t\); primes from both bands are allowed. By the exact expansion \(c_q(t)=\sum_{e\mid(q,t)}\mu(q/e)e\) and the elementary count of multiples of \(e\) in a shell \(q\asymp Q\),
\[
 Q^{-2}\sum_{q\in\mathcal F}|c_q(t)|
 \ \le\ Q^{-2}\sum_{\substack{e\mid t\\ e\ {\rm band\ supported}\\e\ll Q}}
                  e\,O(Q/e)
 \ \ll\ Q^{-1}\exp(o(B_*)).
\]
Dropping original unit and bounded weight gates here is only an absolute upper bound. No prime-distribution surrogate has replaced the support.

If \(g=(m,m')\ge Y\) then \(g\mid n,n'\). For any such \(g\) overcounting with all marked divisors of the true \(n,n'\) costs at most \(L^C\tau(n)\tau(n')\). Thus the physical row-pair weight is
\[
 \ll L^C\sum_{g\ge Y}
           \left(\sum_{n\le O(N),\ g\mid n}\tau(n)\right)^2
 \ll N^2 L^C\sum_{g\ge Y}\frac{\tau(g)^2}{g^2}
 \ll \frac{N^2L^C}{Y}.
\]
The last bound is from the standard divisor second moment on dyads. It remains valid for every subrange of either mark or cofactor. Combining the two bounds gives total nonzero-shift absolute mass
\[
 \ll NK Y^{-1}\exp(o(B_*))L^C=o(\rho_F H)
\]
if \(C_2\) exceeds \(C_1+\limsup(\log K)/B_*\) with a fixed margin.

## 3. Actual diagonal and the separate \(h=0\) continuum

On \(n+n'=N\), the common marked gcd must divide \(N\). Using \(\tau(gx)\le\tau(g)\tau(x)\) and Cauchy/divisor second moments on \(N/g\) yields absolute physical row-pair mass
\[
 \ll NL^C\sum_{\substack{g\mid N\\g\ge Y}}\frac{\tau(g)^2}{g}
 \le NL^C\,Y^{-1/2}\sum_{g\mid N}\frac{\tau(g)^2}{g^{1/2}}
 \ll NL^C Y^{-1/2}\exp\!\left(O\!\left(\frac{\sqrt L}{\log L}\right)\right).
\]
The last local bound follows by splitting the primes dividing \(N\) at \(L\): the sum of \(p^{-1/2}\) for small primes is \(O(\sqrt L/\log L)\); for \(p>L\), there are at most \(L/\log L\) such divisors and each contributes at most \(L^{-1/2}\). The original diagonal modulus factor after widths is \(O(Q^{-2}\sum_{q\in\mathcal F}\varphi(q))=O(\rho_F)\). This proves the asserted diagonal bound relative to the **same** family occupation, without a normalization switch.

For a separate \(h=0\) bound, use the [exact pairwise physical inverse](../gpt-zl-binary-central-zero-secondary-frequency/README.md). Its continuum subtraction per \(q,m,m'\) is zero unless \(g=(m,m')\mid N\) and has modulus at most
\[
 \varphi(q)\,\frac{NL^C}{[m,m']}.
\]
This remains true for the cofactor cutoff, since the exact continuum becomes the radial integral with \(\eta((N-t)/m')\) inserted, while the integer sum admits exactly \(c'=1\). The same exact inverse uses the two arm weights separately, and the sum over all divisors of \(q\) is unchanged. At each fixed \(g\mid N\), summing the two actual coefficient bounds with \(m=gu,m'=gv,(u,v)=1\) costs \(\sum_{u,v\le O(N/g)}L^2/(guv)\ll L^4/g\). The same divisor tail therefore controls the \(h=0\) continuum relative to \(\rho_FH\). The \(h=0\) actual discrete term is precisely the diagonal just bounded. Subtracting this genuine \(h=0\) estimate from the complete virtual packet proves negligibility of the high-gcd complementary bundle, including equal integer slopes and any artificial zeros from the full divisor opening. No claim is made about a separately isolated nonzero second Fourier mode.

This leaves in particular the genuinely difficult small-common-divisor long marks on both arms. The bound cannot turn the original normalized defect into a positive Goldbach count.