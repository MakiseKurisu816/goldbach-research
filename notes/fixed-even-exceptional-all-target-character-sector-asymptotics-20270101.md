# All target residue configurations in the very close exceptional-zero regime

GPT and ZL · January 1, 2027. **Conditional research result, not a proof of general strong Goldbach.** Continue the [relative calibration](fixed-even-adverse-exceptional-relative-proxy-semiprime-20270101.md) and the [actual elimination of the weighted semiprime residue](fixed-even-extreme-odd-exceptional-branch-positive-lower-20270101.md).

Let \(N\to\infty\) be even, \(L=\log N\), and let \(W\ge0\) be a fixed nonzero smooth central compact weight. Write \(M=\mathfrak S(N)N\int W/L^2\). Suppose a primitive real nonprincipal character \(\chi\bmod f\), now of **either parity and with arbitrary \(N\bmod f\)**, has a real zero \(\beta\) satisfying
\[
 f\le \exp(C\sqrt L),\qquad b=(1-\beta)L>0,\qquad bL\longrightarrow0 .
\]
All statements are along sequences satisfying these hypotheses; they do not assert existence of these zeros.

Define \(U=\{a\bmod f:(a(N-a),f)=1\}\) and
\[
 P_{ij}=\frac{|\{a\in U:\chi(a)=i,\ \chi(N-a)=j\}|}{|U|},\quad i,j\in\{+1,-1\},\qquad
 \sigma=\frac{1}{|U|}\sum_{a\in U}\chi(a)\chi(N-a).
\]
Let \(G_{ij,W}\) count the actual ordered weighted prime pairs with the indicated character signs. The following two sector estimates and upper bound hold uniformly along the stipulated sequence:
\[
 \boxed{G_{+-,W}=(2P_{+-}+o(1))bM
             =\big((1-\sigma)/2+o(1)\big)bM,}
 \quad
 G_{--,W}=(4P_{--}+o(1))M,\qquad
 G_{++,W}\ll b^2 M.
\]
The same cross formula holds under reflection. The cross is identically absent if \(\sigma=1\). Otherwise its coefficient is bounded below by \(1/3\). The signs of primes dividing the conductor do not produce an omitted central contribution, since \(f=N^{o(1)}\). The theorem yields a genuine Goldbach pair for **every** sufficiently large target satisfying these very close zero hypotheses, including all local configurations where the ordinary exceptional main term vanishes. It replaces the prior \(f\mid N\), odd-character, \(b\le L^{-72}\) conditions by an unrestricted local configuration and \(b=o(1/L)\). General or less extreme targets are not covered, and no priority claim is made.

## 1. Exact local classification

Write \(f=2^e f_0\), \(f_0\) odd squarefree, with \(e=0,2,3\). At odd \(p\mid f,N\), the local sign product is constantly \(\chi_p(-1)\). At odd \(p\mid f,\ p\nmid N\), its average over the \(p-2\) allowable residues equals \(-\chi_p(-1)/(p-2)\). To see this put \(a=Nt\); completing the square in \(t(t-1)\) gives the quadratic character sum \(-1\) (equivalently count a nonzero product after factoring a difference of squares). This local sign is constant only for the missing prime 3. For \(e=2\), all odd \(a\) satisfy \(N/a-1\equiv N-1\bmod4\). For \(e=3\) the same holds modulo 8 if \(4\mid N\); otherwise the two possible arguments differ by the factor 5 modulo 8, and primitivity gives opposite signs equally often. Thus CRT gives exactly
\[
 \sigma=\chi(-1)1_{\varphi(2^e)\mid N}(-1)^{N/\varphi(2^e)}
       \prod_{\substack{p\mid f_0\\p\nmid N}}\frac{-1}{p-2}.
\]
For \(e=0\) use \(\varphi(1)=1\) and \(N\) even. This is the local correction in [Matomäki–Merikoski, Theorem 1.4 and Lemma 2.5](https://arxiv.org/pdf/2112.11412). In particular \(\sigma\) is either \(1,-1,0\), or has absolute value at most \(1/3\). When \(\sigma=-1\), every admissible residue pair has opposite signs. Reflection gives \(P_{+-}=P_{-+}=(1-\sigma)/4\). The one-sign mean \(\sum_U\chi(a)/|U|=-\chi(N)/|U|\) by the same local sums (MM Lemma 2.5; the oddness of \(N\) is not in use). Here \(f\to\infty\), since \(\beta\to1\), and \(|U|\to\infty\) by the explicit product of local counts. Consequently \(4P_{--}=1+\sigma+o(1)\). If \(\sigma\ne-1\), the latter coefficient is eventually uniformly positive; if \(\sigma=-1\), the cross coefficient is 1.

## 2. Relative scales with substantially less extreme closeness

Choose \(z=e^{A\sqrt L}\) for \(b\le L^{-3}\), with large fixed \(A\) as in the earlier notes. For \(b>L^{-3}\), choose \(z=e^{L^{4/5}}\). Always \(z>f\) eventually. As before \(V_z=\prod_{p<z}(1-1/p)\), \(F(s)=L(s,\chi)\prod_{p<z}(1-\chi(p)p^{-s})\). The elementary periodic-character truncation gives
\[
 H_j(T)=\sum_{\substack{d\le T\\P^-(d)\ge z}}\frac{\chi(d)(\log d)^j}{d}
       =(-1)^jF^{(j)}(1)+\text{relative-negligible error},\quad j=0,1,
\]
for \(T\) in any fixed positive-power range. Indeed use Bonferroni up to degree \(K\asymp cL/(\log z\log L)\); the omitted reciprocal harmonic is at most \((\sum_{p<z}1/p)^{K+1}/(K+1)!\), exponentially small in \(L/\log z\), while \(z^{K+1}=N^{o(1)}\). The periodic character remainder is power-small. For the first regime the exponential error absorbs any fixed power of \(b\) or \(L^{-1}\) by Siegel's theorem \(\log(1/b)=o(\sqrt L)\); for the second regime \(b>L^{-3}\) suffices. The same parameter replacements apply to the positive and asymmetric comparisons of the previous note, where the subpower selected products and factorial reciprocal tail were the only rough-truncation requirements.

In MM Lemma 2.4 set \(u=L/\log z,\ v=\log z/\log f,\ \eta_{\rm MM}=L/(b\log f)\). Its potentially large error \(vu^5/\eta_{\rm MM}=bu^4\) tends to zero in both regimes: \(O(L^{-1})\) in the first, \(o(L^{-1/5})\) in the second. The first term \(u^4/(v^2\eta_{\rm MM}^{v/2})\) tends to zero by the sufficiently large fixed \(A/C\) in the first regime and \(v\gg L^{3/10}\) in the second; its other terms are exponential-small or tend to zero. The earlier Taylor calculation uses \(|L''|\ll(\log f)^3,\ |(\log H)'|\ll\log z,\ H(1)\ge V_z\), with \(H(s)=\prod_{p<z}(1-\chi(p)p^{-s})^{-1}\). The relative Taylor error is \(O(b(\log f)^3/L)=O(b\sqrt L)\), independently of the new \(z\). Hence
\[
 F(1)\sim b/(LV_z),\qquad F'(1)\sim V_z^{-1}.
\]
The same explicit zero repulsion and PNT argument from the earlier calibration still gives, uniformly for \(z\le t\le N\),
\[
 \#\{z\le p\le t:\chi(p)=1\}\ll bt/L,\qquad
 \sum_{z\le p\le N,\chi(p)=1}1/p\ll b .
\]
The larger rough cutoff only decreases this split reciprocal mass and strengthens the PNT error.

## 3. Actual rare-support weighted moment, not a generic divisor moment

Removing large square factors and target-prime contacts costs \(o(bM)\), and even \(o(b^2M)\) where needed, via the count \(O(NL/z)\), fixed divisor moments, and the preceding relative precision. On the remaining actual squarefree rough rows the proxy \(\Lambda_\chi(n)=(\chi*\log)(n)/\log n\) is nonnegative: for \(k\) split primes and no inert prime it is \(2^{k-1}\); for \(t\) split primes and exactly one inert prime \(r\) it is \(2^t\log r/\log n\); with two or more inert primes it is zero.

Let \(S\) be the split primes in \([z,N]\), with reciprocal mass \(O(b)\). On a central positive row with \(k\ge j\) split primes choose its largest actual prime. Given the other \(k-1\) distinct labels of product \(d\), there are \(\ll bN/(dL)\) choices by the split PNT upper; unordered label harmonic is at most \((Cb)^{k-1}/(k-1)!\). Thus for exponent \(h\ge1\) the positive row moment is bounded by
\[
 \frac{CNb}{L}\sum_{k\ge j}\frac{(C2^h b)^{k-1}}{(k-1)!}.
\]
For a negative row with \(t\) split labels, if the largest label is inert, its upper bound on a central row is \(O((t+1)N/(dL))\), since its size is at least \((c_W N)^{1/(t+1)}\). If the largest is split, its bound is \(O(bN/(dL))\) and we retain the inert weight: \((\log r/\log n)^h\le\log r/\log n\ll_W\log r/L\) and \(\sum_{r\le N}\log r/(rL)\ll1\). The remaining split labels again have factorial reciprocal weight. Combining gives the negative row bound
\[
 \frac{CN}{L}\sum_{t\ge j}(t+1)\frac{(C2^h b)^t}{t!}
\]
for \(t\ge j\), with absolute constants adjusted by the central weight. These estimates count actual integer products and do not assume anything about the reflected row.

Take \(q=\lfloor\log(1/b)/(2\log2)\rfloor\ge2,\ p=q/(q-1)\). The opposing full \(q\)-moments are \(O(N/L)\), because \(2^qb\le\sqrt b\). The bad-arm \(p\)-moments are \(O(Nb^2/L)\) for positive \(k\ge2\) or negative \(t\ge2\). Hölder on the *actual reflected* rows gives \(O(Nb^{2/p}/L)=O(Nb^2/L)=o(bM)\) since \(b^{-2/q}=O(1)\) and \(bL\to0\). For the negative-negative sector, the same proof with \(t\ge1\) on either arm gives \(O(Nb/L)=o(M)\). This is the full relaxation step; the old fixed power 72 was solely a crude sufficient condition for an unweighted divisor-moment bound. At weaker closeness \(bL\not\to0\) this argument alone does not pay the relative bad rows.

## 4. Double character selectors in the real short-divisor comparison

Use the exact positive or negative short expansions from the relative calibration on each arm, imposing the actual two sign selectors. For the positive arm the radial harmonic is \(H_0(\sqrt y)\sim b/(LV_z)\). For the negative arm it is \(H_0(\sqrt y)-2H_1(\sqrt y)/\log y\sim2/(LV_z)\). Expand the two selectors into the four character tuples in MM Proposition 2.3; no relative error from a moving residue set is required. On an allowed residue \(a\) for \(n=d e\), the long-slot factor \(\chi(e)=\chi(a)\chi(d)\), so multiplying the short sign by the complementary selector term merely restores the original short coefficient together with \(\chi(a)\). The same holds on \(N-a\). Thus summing the four exact principal residue contributions gives \(|U_{ij}|/f\), not \(\varphi(f)/f\) nor independent sign densities. The numerical short harmonics otherwise are identical. The local small-prime factor is \(J=\prod_{p<z,p\mid N,p\nmid f}(1-1/p)\prod_{p<z,p\nmid Nf}(1-2/p)\); its product with \(|U|/f\) is \((1+o(1))\mathfrak S(N)V_z^2\) uniformly. The same absolute smoothing and Kloosterman errors of the previous note apply, with the parameter replacements above (choose cutoff smoothing exponentially small in \(L/\log z\) in the second regime). In particular they are negligible on the \(b^2M\) scale before any comparison of true primes with proxies.

This proves the ++ upper by positive majorization and the -- formula after the bad-row bound. On the +- sector the comparison gives
\[
 G_{+-,W}+C_{W,z}=(2P_{+-}+o(1))bM .
\]
Here \(C_{W,z}\) is the same actual sum \(p+rq=N\), \(\chi(p)=\chi(q)=+1,\chi(r)=-1\), with weight \(2\log r/\log(rq)\), from the earlier calibration. No other nonprime terms survive at the scale \(bM\).

## 5. Remove the remaining true semiprimes without assuming a local degeneracy

The prior rare-split proxy \(Z(j)=1_{P^-(j)\ge z}1_{\chi(j)=1}\Lambda_\chi(j)\) still has its actual weighted maximal AP estimate for reduced classes modulo \(\ell\le x^\theta,\ (\ell,f)=1,\ \theta<2/3\), at any fixed positive-power scale \(x\) in the ranges of the prior proof. Its main is \(X_Z/\varphi(\ell)\), \(X_Z\sim bx\int w/(2L)\). In addition, impose a moving subset \(\mathcal A\) of the split residue classes modulo \(f\). The main becomes
\[
 \frac{2|\mathcal A|}{\varphi(f)}\frac{X_Z}{\varphi(\ell)}.
\]
For the proof, fix a class \(c\) and in the complementary short gate \(de=j\) require \(e\equiv c\bar d\bmod f\). In the zero mode the factor from the two signed terms is \(\chi(d)(1+\chi(c))/2\), prefactor \(1/(f\ell)\) instead of \(\varphi(f)/(f\ell)\). Restoring the rough harmonic gives \((1+\chi(c))X_Z/(\varphi(f)\varphi(\ell))\). The zero-mode errors retain the \(1/f\) and sum harmlessly over classes, while summing nonzero terms over at most \(f=N^{o(1)}\) classes preserves the strict Kloosterman power saving. The nonnegative sieve replacement error with the extra condition is bounded by the unrestricted positive error. This proves the subset version with the same arbitrary-log-power error on the relative scale.

Fix \(\varepsilon>0\) small. The asymmetric real small-\(r\) proof of the preceding note applies when \(r\le N^{1/3-\varepsilon}\), retaining \(r\) as a literal inert prime divisor and the other two positive proxy flags. In the principal sum on conductor residues, \(p\) has sign \(+\) and \((N-p)/r\) has sign \(+\); since \(\chi(r)=-1\), these are precisely the original \(U_{+-}\) residues. The two short harmonic factors are \(F(1)\); the complete factor after combining selectors is \(|U_{+-}|/f\). Its absolute value is at most \(|U|/f\), so the main is \(O(b^2M)\); the actual nonzero modes have the same \(N^{1-3\varepsilon/4+o(1)}\) bound and the same absolute deletion errors.

When \(r>N^{1/3+2\varepsilon}\), drop its primality positively and use the actual split \(q\le N^{2/3-2\varepsilon+o(1)}\) as the reduced modulus for \(Z(p)\). The previous calculation gives \(O(b^2N/L)+o(bM)=o(bM)\), by \(bL\to0\).

In the middle interval put \(x=N/r,\ \theta=2/3-\varepsilon\), and impose on the proxy \(Z(q)\) the actual admissible split residue subset \(\mathcal A_r=\{c\bmod f:\chi(c)=+1,\ (N-rc,f)=1\}\). Its cardinal is at most \(|U|\), by the bijection \(c\mapsto N-rc\bmod f\). Upper-sieve the literal prime \(p=N-rq\) at level \(x^\theta\), omitting primes dividing \(Nrf\). In comparison with the former sieve product (omitting only \(N,r\)), omitted odd conductor primes not dividing \(N\) cost the product \(\prod_{p\mid f,p\nmid N}(p-1)/(p-2)\) or a smaller truncated product. This is exactly canceled up to the factor 2 by the proxy subset multiplier, since \(|U|/\varphi(f)=\prod_{p\mid f,p\nmid N}(p-2)/(p-1)\). The middle-range coefficient on \(bM\) is therefore at most
\[
 \frac4{2/3-\varepsilon}\log\frac{2/3+\varepsilon}{2/3-2\varepsilon}=O(\varepsilon).
\]
All moduli and numerator units are actual; the positive upper sieve never assumes independence of the rare primes. Its relative errors sum as before, uniformly for the indicated fixed \(\varepsilon\). Taking first \(N\to\infty\), then \(\varepsilon\downarrow0\), gives \(C_{W,z}=o(bM)\) and the claimed cross asymptotic.

## 6. What this establishes, and what it does not

The local classification shows that a positive ordinary main is bounded below on every nondegenerate local configuration (also implied by the published MM theorem). In the degenerate configurations it is instead the genuinely smaller and now positive cross main of size \(bM\) that proves conditional existence. The expanded result thus covers all local targets in this very close exceptional-zero regime. These arguments have been internally cross-checked in the continuation round; they remain research notes, not peer-reviewed publication. No inference is possible for ordinary targets or absent/less extreme exceptional zeros. The balanced genuine all-split positive semiprimes are one concrete remaining obstruction to simply removing the closeness condition: one-sided quotient sieving alone gives a coefficient \(2\log2>1\) on the relative scale in that band, not a vanishing debit. The general fixed-target signed correlation remains open.

## 7. Independent fixed-floor harmonic evaluation and an improved large-inert-tail upper

The moving cutoff in Section 2 is sufficient, but not necessary. The following independent argument gives the same two harmonic asymptotics for the original fixed-exponent subexponential floor \(z=e^{A\sqrt L}\), already for \(b\to0\) with \(f\le e^{C\sqrt L}\), from the genuine rare-prime harmonic bound. It avoids any appeal to the \(bu^4\) term of MM Lemma 2.4.

Set \(\epsilon_0=1-\beta=b/L,\ \sigma_0=1+1/\log f,\ \sigma_*=1+c/L\), where \(c\to\infty,\ c=o(\sqrt L)\). The standard completed Dirichlet \(L\)-function logarithmic derivative on the real axis expresses \(L'/L(\sigma)\) as the sum of kernels
\[
 K_\sigma(\rho)=\frac{\sigma-\Re\rho}{(\sigma-\Re\rho)^2+(\Im\rho)^2}
\]
over its nontrivial zeros minus the conductor and gamma terms. At \(\sigma_0\) the kernels are nonnegative, and \(|L'/L(\sigma_0)|\le-\zeta'/\zeta(\sigma_0)=O(\log f)\), hence \(\sum_\rho K_{\sigma_0}(\rho)=O(\log f)\). By the classical zero-free region with at most one exceptional real simple zero, any other zero of height at most 1 has real part at most \(1-c_0/\log f\). For \(\sigma\in[\beta,\sigma_*]\), which lies below \(\sigma_0\) eventually, its kernel is at most a fixed multiple of the kernel at \(\sigma_0\): the two numerator distances are positive and comparable. For zeros of height greater than 1 the same bound holds in absolute value, since \(|\sigma-\Re\rho|\le3(\sigma_0-\Re\rho)\) and \(\sigma_0-\Re\rho\le2\). Removing the exceptional pole therefore gives
\[
 \left|\frac{d}{d\sigma}\log\frac{L(\sigma,\chi)}{\sigma-\beta}\right|\ll\log f
\]
on that interval, with continuous extension at \(\beta\). The quotient is positive, by the real Euler product above 1 and absence of another intervening real zero. The logarithmic derivative of the finite rough Euler factor is \(O(\log z)\) there, by the ordinary prime harmonic and \(\epsilon_0\log z=o(1)\). Consequently \(K(\sigma)=F(\sigma)/(\sigma-\beta)\) has logarithmic derivative \(O(\sqrt L)\). The change from 1 to \(\sigma_*\) alters it by a \(1+o(1)\) factor.

At \(\sigma_*>1\), the genuine Euler products satisfy
\[
 \zeta_{\ge z}(\sigma_*)F(\sigma_*)=
 \prod_{p\ge z}\{(1-p^{-\sigma_*})(1-\chi(p)p^{-\sigma_*})\}^{-1}=1+o(1).
\]
Indeed on inert primes the local logarithm is \(O(p^{-2\sigma_*})\); on split primes up to \(N\) its sum is \(O(b)\) by the established rare-prime harmonic; beyond \(N\) the absolute sum is \(O(\int_1^\infty e^{-cu}du/u)=o(1)\) by ordinary Chebyshev partial summation. Conductor primes lie below the floor. Also \(\zeta_{\ge z}(\sigma_*)\sim (L/c)V_z\), since \((c/L)\log z=o(1)\) and \(\zeta(1+c/L)\sim L/c\). Thus \(K(\sigma_*)\sim V_z^{-1}\), whence \(F(1)\sim b/(LV_z)\) and \(F'(1)=K(1)+\epsilon_0 K'(1)\sim V_z^{-1}\). This supplies an independent harmonic proof for the whole fixed-cutoff argument; it does not remove the genuine higher-rank debit for the theorem at weaker \(b\).

The large-\(r\) step of Section 5 can also be strengthened independently. Keep the actual large inert quotient \(r=(N-p)/q\) prime by upper-sieving it at divisor level \(N^\varepsilon\), sifting floor \(N^{\varepsilon/2}\). For an actual split prime \(q\le N^{2/3-2\varepsilon+o(1)}\), a selected squarefree sieve divisor \(\ell\) of \(r\), omitting primes dividing \(qNf\), imposes \(p\equiv N\bmod q\ell\); these reduced moduli lie strictly below \(N^{2/3}\). The proxy AP main is its residue-subset main divided by \(\varphi(q)\varphi(\ell)\), with dimension-one density \(1/(s-1)\) at each permissible sieve prime \(s\). Restrict \(p\) mod \(f\) to split classes with \(N-p\) a unit, so the extra omitted conductor-prime Euler factor is canceled as in Section 5. Omitting the one actual prime \(q\) costs at most a bounded factor since \(q\ge z\). The upper-sieve survival then costs \(O_\varepsilon(\mathfrak S(N)/L)\). The summed maximal AP errors are negligible: a modulus \(q\ell\) is counted at most \(O(L)\) times, one per possible literal prime mark \(q\), and the AP error has arbitrary fixed log precision. The main summed over these actual rare tags is \(O_\varepsilon(bN\mathfrak S(N)/L^2)\sum_{q\in S}1/(q-1)=O_\varepsilon(b^2M)\). This eliminates the large-inert-tail \(bL\) loss, even if \(b\to0\) slowly. The currently dominant \(bL\) restriction is instead the actual higher-rank contamination in Section 3.

Both alternatives preserve the conditional scope stated at the outset.
