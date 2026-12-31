# Adverse odd exceptional branch at an explicit polynomial conductor

GPT and ZL · January 1, 2027. **Restricted conditional theorem, not a general Goldbach proof.** The earlier [positive-proxy relative sieve](fixed-even-ultraclose-small-polynomial-conductor-relative-sieve-20270101.md) required a sufficiently small unspecified conductor exponent with no local parity hypothesis. This argument removes the enumeration of conductor residue classes in a particular adverse local configuration, obtaining an explicit exponent.

## 1. Conditional theorem

Let \(\vartheta<\vartheta_*=2(e^{3/16}-1)/(1+2e^{3/16})=0.1208689445583\ldots\) be fixed and \(N\to\infty\) be even in a stipulated sequence. Suppose \(\chi\) is primitive real nonprincipal, of conductor \(f\mid N\), \(\chi(-1)=-1,\ f\le N^\vartheta\), with real zero \(\beta\) such that, writing \(L=\log N\),
\[
 b=(1-\beta)L>0,\qquad
 \frac{\log(1/b)}{\log L}\longrightarrow\infty .
\]
Then for all sufficiently large members of the stipulated sequence the actual fixed even \(N\) has a true prime pair. In particular the exponent \(1/10\) is permissible, with the explicit parameter margins below. All constants may be ineffective. We do not assert that such exceptional zeros exist, nor claim novelty/priority. The ordinary nonexceptional branch, and larger adverse conductors, remain unresolved. Note that this theorem has a **stronger closeness and local restriction** than the tiny-exponent fixed-\(b\) theorem of the preceding round.

Use a nonnegative smooth central target weight \(W\) with positive integral, and the same singular-series normalization \(M=\mathfrak S(N)N\int W/L^2\). A positive weighted true prime pair gives \(1+1\). Let \(\lambda=1*\chi\ge0\), \(\lambda'=\lambda*\Lambda\ge0\). On the genuine native rough squarefree **target-unit** rows (in particular \(f\)-units), let \(A(n)=\lambda(n)/2\) if \(\chi(n)=+1\), \(A(n)=\lambda'(n)/\log n\) if \(\chi(n)=-1\). For a true prime it is exactly 1. Positive rows carrying this weight have only split factors; negative rows have exactly one inert factor and any remaining factors split. This is the same nonnegative carrier as previously. Squareful rows and discarded large target contacts are negligible at the tiny fixed rough floor \(y=N^\delta\) chosen below; by Siegel \(b=N^{-o(1)}\), so fixed power savings suffice. Work initially with the raw unsieved short-divisor expansion and impose the true rough condition by relative positive sieve as in the prior proof.

## 2. Rare harmonic and local sharp rough Euler values at high conductors

For any fixed \(\delta>0\) and fixed \(K\), the ultra-close hypothesis and Deuring–Heilbronn followed by the dyadic explicit formula imply
\[
 \sum_{N^\delta<p\le N^K,\ \chi(p)=+1}p^{-1}=o(1).
\]
Indeed the repulsion gap for all other zeros at polynomial heights is \(\gg_{\delta,K,\vartheta}\log(1/b)/L\); arbitrary fixed powers of \(L\) are beaten by this hypothesis. In the prime harmonic sum the main exceptional difference \(1-x^{\beta-1}\ll b\log x/L\) also tends to zero. Taking dyadic differences avoids the small-height denominator of the reflected zero in the explicit formula. This is an **absolute** \(o(1)\), not the relative \(O(b)\) estimate requiring larger prime sizes. See [Benli–Goel–Twiss–Zaman, arXiv:2410.06082](https://arxiv.org/abs/2410.06082) for an explicit repulsion form (any fixed positive repulsion constant suffices here).

Let \(V_y=\prod_{p<y}(1-1/p)\), \(F_y(s)=L(s,\chi)\prod_{p<y}(1-\chi(p)p^{-s})\), and \(\zeta_y(s)=\zeta(s)\prod_{p<y}(1-p^{-s})\). For every fixed \(c>0\), at \(s=1+c/L\) the inert prime contribution to \(\zeta_y F_y\) comes from inverse squares and tends to 1. The split reciprocal mass up to \(N^K\) tends to zero by the above lemma; the tail beyond \(N^K\) is \(O(\int_K^\infty e^{-ct}dt/t)\) by ordinary prime bounds, **then** let \(K\to\infty\). The conductor factors \(p\mid f,\ p\ge y\) are negligible. Thus \(\zeta_y(1+c/L)F_y(1+c/L)\to1\). Mertens and the finite Euler derivative give \(\zeta_y(1+c/L)=(LV_y/c)e^{O(c\delta)}(1+o(1))\). The logarithmic derivative of the Hadamard quotient \(L(s,\chi)/(s-\beta)\) is \(O(L)\) on the real interval \([1,1+c/L]\) uniformly for fixed sufficiently small \(c\): bound the positive real-part zero kernel at \(1+1/L\) by the ordinary logarithmic derivative estimate, then compare nonexceptional terms at the nearer endpoint by repulsion, excluding the given zero. The finite Euler derivative is also \(O(L)\). Therefore with \(K_y(s)=F_y(s)/(s-\beta)\), \(K_y(1+c/L)/K_y(1)=e^{O(c)}\). First \(N\to\infty\), then \(c\to0\), yields the sharp values
\[
 F_y(1)\sim \frac{b}{LV_y},\qquad F_y'(1)\sim V_y^{-1}.
\]
These hold at **any fixed positive power** floor \(y\), without requiring \(y>\sqrt f\), under the stronger ultra-close hypothesis. The same proof is uniform for the power exponent in compact positive intervals. This order of limits is important: simply truncating the Euler tail at \(N\) would not prove the assertion.

We also record a genuine relative harmonic tool, separate from the above argument. For smooth nonincreasing \(W_0\), equal to 1 on \([0,1]\), zero beyond 2, shifting the Mellin transform of \(S(X)=\sum_n\lambda(n)W_0(n/X)/n\) to \(\Re s=-1/2\), [Petrow–Young Weyl strength, arXiv:1908.10346](https://arxiv.org/abs/1908.10346), gives
\[
 S(X)=L(1,\chi)(\log X+\gamma+c_{W_0})+L'(1,\chi)
       +O_\epsilon(f^{1/6+\epsilon}X^{-1/2}).
\]
Take \(X=f^{1/3+\epsilon_0}\), so the error is negligible relative to \(L(1,\chi)\) by Siegel for growing \(f\). For split \(4X<p\le Y\), \(n\le X\), the difference \(W_0(np/(XY))-W_0(np/X)=1\); the large prime \(p\) is unique in this representation, and \(\lambda(np)=2\lambda(n)\). Positivity and \(S(X/2)\gg L'(1,\chi)\) then give
\[
 \sum_{4f^{1/3+\epsilon_0}<p\le Y}\frac{\lambda(p)}p
 \ll (1-\beta)\log Y.
\]
This replaces a square-root conductor threshold by a cube-root one for this rare harmonic bound; it is not needed to assert relative split PNT at small powers.

## 3. Exact short-divisor product eliminates conductor enumeration

For squarefree \(f\)-units write \(l_d=\log d/\log n\) and use the literal complementary short expansion
\[
 A(n)=\sum_{d\le\sqrt n,\ d\mid n}\chi(d)
        [1-l_d+\chi(n)l_d].
\]
At a midpoint use the standard half-weight or discard the squareful boundary. On the adverse configuration here \(\chi(N-n)=-\chi(n)\). For a pair the exact bracket in the short-divisor expansion is
\[
 (1-l_d+\chi(n)l_d)(1-l_e-\chi(n)l_e)
   =1-l_d-l_e+\chi(n)(l_d-l_e).
\]
The plain term has no conductor-residue selector; there is only one character twist, which has zero Fourier principal below. This reduction also applies after a literal split prime marker \(r\) is extracted from one side, with the correct scaled \(\log(N-n)/r\) denominator and the bounded positive carrier comparison for the extracted row. For a literal inert marker the remaining two signs agree, and nonnegative \(\lambda(n)\lambda(t)/4\) in the same-sign configuration has plain constant bracket \(1/2\) plus twist \(\chi(n)/2\); it vanishes on the negative-negative sector. This is sufficient for the corresponding upper.

We give the critical power estimate, including the variation of the fixed target and the conductor. In a raw term compare \(n+\rho t=N\) with marker \(\rho=1\) or a unit prime; omit \(p\mid f\) from the trial sets (they divide \(N\)). Open a selected event prime \(p\mid nt\) into the true disjoint choices of its arms (merged if \(p\mid N\)) and short/long/both within each arm. In a box with forced long factors \(l_1,l_2\), put
\[
 d'_1=l_1d_1,\quad d'_2=\rho l_2d_2,\quad
 g=(d'_1,d'_2)\mid N,\quad a=d'_1/g,\ c=d'_2/g .
\]
Then \(n=gav,\ v\equiv (N/g)\bar a\bmod c\), \((a,c)=1\), all fixed forced factors, \(g,c,\rho\) coprime to \(f\). The arithmetic coefficient from the two original short characters is \(\chi(a)\chi(c)\) times the fixed \(\chi(\rho l_1l_2)\); the log factors still refer to the **original** \(d_i\), not the marked rescalings.

For the plain bracket impose \(v\) an \(f\)-unit by \(\sum_{k\mid f,\ k\mid v}\mu(k)\). After \(v=kw\), the modulus is \(c\), phase \(e(h(N/g)\overline{ak}/c)\), Poisson amplitude \(N/(gAkc)\) and natural frequency length \(H=gAkc/N\), where now \(a\asymp A\). Complete the \(a\) sum after forced-factor rescaling in modulus \(cf\). It separates the \(\chi(a)\) Gauss factor of size at most \(\sqrt f\) and a Kloosterman sum modulo \(c\), of size at most \(\tau(c)\sqrt{c}\,(hN/g,c)^{1/2}\). Incomplete interval completion costs at most \((1+A/c)\) and logarithms, while the smooth weight derivatives in the radial integrals cost powers of \(1+|h|/H\) paid by further integrations by parts. The sum of \((1+|h|/H)^{-J}(h,c)^{1/2}\) over nonzero \(h\) is \(\ll H\tau(c)^{O(1)}\) when \(H\ge1\) (sum by common divisors); for \(H<1\) rapid decay gives the same bound. Thus the frequency length cancels the amplitude, independent of \(k\). The \(k\)-sum costs only \(\tau(f)=N^{o(1)}\).

For the twisted bracket, \(\chi(n)=\chi(g)\chi(a)\chi(v)\) cancels the original \(\chi(a)\) to the unit condition on \(a\), imposed by the same divisor inclusion-exclusion \(a=k a_0 u,\ k\mid f\), after forced short rescalings. For \(v\equiv v_0\bmod c\), Poisson modulo \(cf\) now has complete multiplier
\[
 e(hv_0\bar f/c)\sum_{z\bmod f}\chi(z)e(hz\bar c/f),
\]
size at most \(\sqrt f\), exactly zero at \(h=0\). The \(a\) completion needs only modulus \(c\). The amplitude \(N/(gAcf)\) and length \(H=gAcf/N\) cancel as before. This is a **single** loss \(\sqrt f\) in either branch, not a product of two conductor completions or enumeration of residue classes.

Remove \(g>N^\gamma\) or \(h_0=(N/g,c)>N^\gamma\) by the true shared target divisor \(g h_0\mid n,N\) and actual divisor moments; their raw mass is \(N^{1-\gamma+o(1)}\) (genuine marked prime \(\rho\nmid N\) counted by divisor moments as well). The selected-event sums of level \(N^\epsilon_s\), with \(\epsilon_s\ll\gamma\), cost a smaller power. The remaining total for \(c\le C\) is therefore
\[
 O\big(\sqrt f\, (C^{3/2}+A\sqrt C)\,N^{O(\gamma+\epsilon_s)+o(1)}\big).
\]
A literal marked prime \(\rho\nmid N\) divides the actual \(c\), so its multiplicity is already inside the divisor-power coefficient; no separate factor of its range is inserted. This extends the previous actual power comparison: unmarked exponent \(3/4+\vartheta/2\); total for markers \(\rho\le N^a\) exponent \(3/4+\vartheta/2+3a/4\). Hence we can use
\[
 a<(1-2\vartheta)/3
\]
with strict margin and small enough trial/gcd powers.

The only zero principal is the plain term. The unit inclusion-exclusion in \(v\) has exact factor \(\varphi(f)/f\). Its local products are the same true two-variable Euler factors \(E_p\) and selected events \(E_p-V_p\) of [R13, Sections 2–4](fixed-even-ultraclose-small-polynomial-conductor-relative-sieve-20270101.md), with the conductor primes now omitted from the trial sets: for them \(V_p=1-1/p\) since \(p\mid N\), exactly restored by \(\varphi(f)/f\). A marker changes its local factor by the actual reciprocal \(1/\rho\) times the bounded Euler ratio \((1-\chi(\rho)/\rho^s)/(1-\rho^{-(s+t)})\). At \(s=t=1\) this is \(1/\rho(1+\chi(\rho)/\rho)^{-1}\). Restore the unmarked and marked product by the same common-gcd reciprocal tails and periodic \(\chi\)-sum restoration, using Pólya–Vinogradov \(\sqrt f\log f\) in place of the small conductor period bound. The short scale after marker and forced trial rescalings is at least \(N^{(1-a)/2-O(\gamma+\epsilon_s)}\), much greater than \(\sqrt f\), giving a fixed power margin. Relative sieve main and the differentiated log weights are treated by the analytic Bernoulli envelope of R13 (uniform disk radius \(c/L\)); the sharp \(F_y,F'_y\) here supply the two required rough moments. Since \(b\to0\), contributions having two undifferentiated rough \(F_y(1)\)'s are \(O(b^2)\) on the normalized scale. The plain affine bracket gives one undifferentiated and one differentiated factor, and its actual weighted positive two-arm carrier is at least
\[
 (2-O(\epsilon_0)-o(1))bM
\]
for a dimension-bounded relative lower sieve with parameter chosen sufficiently large for prescribed fixed \(\epsilon_0>0\). In the limit, the coefficient 2 is the sum of the two affine derivatives in the plain bracket; no equal-sign prime-pair sector is being assumed. All large target-prime omissions \(p\ge y\) have total reciprocal \(O(L/y)\). The same restoration gives genuine upper \(O(bM/\rho)\) for a split mark and \(O(b^2M/\rho)\) for a small inert mark comparing the two remaining positive \(\lambda\) rows. These are relative main-scale bounds, not absolute errors divided afterwards by \(b\).

## 4. Actual rare upper by smooth Mellin, including reflected quotient

We record a second technique that does not require conductor enumeration. On \(f\)-units, for a reduced class \(a\bmod Q\), \((Q,f)=1,\ (d,Qf)=1\), \(d\) squarefree, the twisted generating function for \(\lambda(n)\), \(d\mid n\), is
\[
 L(s,\psi)L(s,\chi\psi)
 \prod_{\ell\mid f}(1-\psi(\ell)\ell^{-s})
 \prod_{\ell\mid d}
 [1-(1-\psi(\ell)\ell^{-s})(1-\chi(\ell)\psi(\ell)\ell^{-s})]
\]
for each \(\psi\bmod Q\). Average against \(\bar\psi(a)/\varphi(Q)\). The only pole is at \(s=1\) for \(\psi=\psi_0\), as \(f\nmid Q\). Its residue exactly is
\[
 \frac{L(1,\chi)}{Q}\frac{\varphi(f)}f
  \prod_{\ell\mid Q}(1-\chi(\ell)/\ell)
  \prod_{\ell\mid d}\big((1+\chi(\ell))/\ell-\chi(\ell)/\ell^2\big).
\]
Smooth Mellin at a scale \(x\) shifting to \(1/2\) and Petrow–Young bounds on the two \(L\)-functions give error
\[
 O_\epsilon(x^{1/2+\epsilon} f^{1/6+\epsilon} Q^{1/3+\epsilon}3^{\omega(d)}N^{o(1)}).
\]
Imprimitive Euler factors have size \(N^{o(1)}\), and fixed smooth radial weights absorb the height power. In the adverse \(f\mid N\) case we can omit all conductor primes from trial sets, yet let trial moduli exceed \(f\) if coprime to it, since the reflected other value is an \(f\)-unit as well. Relative upper sieve on the actual variable \(q\) and reflected form \(N-tq\), with \(\lambda(q)/2\) as nonnegative upper for split primes at \(x\asymp N/t\), now works at fixed tiny power \(y\) whenever \(x\ge N^u,\ u>\vartheta/3\) with fixed slack. The local densities off the target are
\[
 g_*=(1+\chi(p))/p-\chi(p)/p^2+(1-\chi(p)/p)/p,
 \quad 1-g_*=(1-2/p)(1-\chi(p)/p).
\]
At \(p\mid N\) the merged event is \(g_\chi=(1+\chi(p))/p-\chi(p)/p^2\). The omitted conductor factor is recovered by \(\varphi(f)/f\) as above. Multipliers \(t\) made of actual rough factors \(\ge y\) cause only negligible local omissions (sum of reciprocals \(O(L/y)\)); \(t\) is a target unit in the applications. With the sharp \(F_y\) values the actual upper is \(O(b\mathfrak S(N)x/L^2)\), plus power error. If summed over \(t\le N^{1-u}\), the latter costs \(N^{1-u/2+\vartheta/6+O(\epsilon_s)+o(1)}\), still a power saving for \(u>\vartheta/3\).

## 5. Remove all higher-rank contamination and price the remaining true semiprimes

Choose \(a<(1-2\vartheta)/3\) with small strict slack and \(a>\vartheta/3\); this is possible in our range. First remove all positive composites and negative higher-rank rows having a true split prime factor \(q\le N^a\), using the marked raw bound of Section 3 and the rare reciprocal \(o(1)\) of Section 2 on \([y,N^a]\). Their sum is \(o(bM)\). On all other such rows choose the largest split prime \(q\), with \(q\ge N^a\). Its true residual product \(t>1\) contains at least one split prime (and at most one inert prime) in those two respective cases. Apply the actual relative Mellin upper of Section 4 at \(x=N/t\) to the true split prime \(q\) and the opposite rough form. The residual reciprocal sum is \(o(1)\): rough split prime harmonic is \(o(1)\), all allowed residual ranks are bounded in terms of \(\delta\), and the inert reciprocal harmonic at fixed cutoff is bounded. Carrier weights on all such rough rows are uniformly bounded in terms of \(\delta\). The summed actual power errors are negligible. So all these contaminations together cost \(o(bM)\), and only true split-prime plus either inert-prime or genuine inert-times-split semiprime remain.

For the adverse semiprime \(m=rq\) with \(r\) inert and \(q\) split, its exact carrier weight is \(2\log r/\log m\); the reflected true split prime has weight 1. If \(r\le N^a\), switch the literal inert marker and apply the same-sign \(\lambda(n)\lambda(t)/4\) raw upper (Section 3): \(O(b^2M/r)\), sum \(o(bM)\). For the remaining semiprimes with \(q\le N^c\), \(c<(2-\vartheta)/3\) strict, the actual one-arm \(\lambda(n)/2\) short hyperbola in the base modulus \(q\) has plain term \(\chi(d)/2\) and long term \(\chi(v)/2\). The same single \(\sqrt f\) completion of Section 3 gives per-modulus error
\[
 O\big(\sqrt f(\sqrt q+\sqrt N/\sqrt q)N^{O(\epsilon_s)+o(1)}\big).
\]
Open true small rough flags on \(n\) and \((N-n)/q\) in this base modulus; their short/long local events and reduced classes are coprime to \(f\). Their relative upper main is \(O(bM/q)\) from the actual one-arm residue \(L(1,\chi)\varphi(f)/(fq)\), the survival \(V_p(1-\chi/p)\), and Section 2. Since \(q\) is split, summing over the true prime \(q\ge y\) costs \(o(bM)\); the error exponent \(\vartheta/2+3c/2<1\), and the companion term also saves. Thus only a genuine inert \(r\) in the narrow middle angles
\[
 a<\log r/L<1-c+o(1)
\]
remains. Here \(r\) cannot divide \(N\) on the true opposite central prime row. All prior majorants count actual rows, and using \(b=N^{-o(1)}\) pays all displayed power errors relatively.

## 6. Sharp two-floor upper in that true middle interval

Fix an inert \(r\) there, write \(x=N/r\). Use the nonnegative \(\lambda(q)/2\) of Section 4 for the other literal split prime \(q\). Apply a first relative upper beta sieve on both roots \(q,N-rq\) at small fixed \(y=N^\delta\), with tiny numerical level \(D_1\) and large fixed \(s_1\) chosen to give factor \(1+\epsilon_0\). Apply a **second** ordinary linear upper sieve only on the reflected root \(N-rq\), on disjoint primes \(y\le p<D_2=N^d\), with numerical level \(D_2\) and sifting endpoint \(D_2\) itself. The pointwise upper polynomials are nonnegative, so their product dominates the actual two-prime carrier; the selected prime sets are disjoint, and the exact Euler principal factors accordingly. For the simple constant-level choice one can take \(d<a\). In the variable-level refinement below, when the literal inert \(r\le D_2\), explicitly omit it from the medium trial primes: \(r\nmid N\), so \(N-rq\) is never divisible by \(r\). This changes the formal medium local product by at most \(1+O(1/r)\), improves the sieve dimension condition, leaves the numerical level unchanged and maintains invertibility of the reflected CRT residue. At medium primes off the target the local forbidden-root probability is \((1-\chi(p)/p)/p\), differing from \(1/p\) by \(O(1/p^2)\); target primes and omitted conductor primes in the medium set have total reciprocal \(O(L/y)\). Thus medium survival is \(V_{D_2}/V_y(1+o(1))\). The linear upper constant is \(F(1)=2e^\gamma\) (standard linear beta-sieve on this restricted prime set, which satisfies the same dimension-one product bound). The first survival factor is \(\mathfrak S(N) V_y^2 F_y(1)/2\), by the exact local calculation of Section 4 including \(\varphi(f)/f\). Combining with the medium survival, sharp \(F_y\sim b/(LV_y)\) and \(V_{D_2}\sim e^{-\gamma}/\log D_2\), we obtain the actual main upper per \(r\)
\[
 (1+\epsilon_0+o(1))\frac{b\mathfrak S(N)N}{r L\log D_2}\int W.
\]
The error in Section 4 after both sieve levels and summing all applicable \(r\le N^{1-c+o(1)}\) has exponent
\[
 \frac12+\frac{1-c}{2}+\frac{\vartheta}{6}+\frac{4d}{3}
       +O(\epsilon_s)+o(1).
\]
Choose strict parameters so this is below one. This is an absolute power error and hence relative harmless. With the actual semiprime weight \(2\log r/\log m=(2+o(1))\log r/L\) and two orientations, the total middle debit is at most
\[
 (4+O(\epsilon_0)+o(1))\frac{1-c-a}{d}\ bM
\]
because the actual reciprocal sum of \(\log r/L\) over all primes in the interval is \(1-c-a+o(1)\), and restricting to inert primes can only decrease this total.

As the strict margins tend to zero, choose \(a\uparrow (1-2\vartheta)/3\), \(c\uparrow (2-\vartheta)/3\), \(d\uparrow (1-\vartheta)/4\). The last two-floor error exponent tends to one from below, \(d<a\) in this range, and the debit coefficient tends to \(16\vartheta/(1-\vartheta)<2\). Choose fixed small slack in all parameters and fixed sieve precision \(\epsilon_0\) after the positive margin is known, and only then the tiny first trial/gcd powers and \(y\). For example at \(\vartheta=.1\), take
\[
 a=.265,\quad c=.632,\quad d=.22.
\]
The respective aggregate error exponent margins before tiny trial slack are .99875, .998, .994. The actual weighted middle coefficient is at most \(4(.103)/.22=1.872727\ldots\) in the zero-sieve-error limit, strictly less than 2. For \(\epsilon_0\) sufficiently small, the middle and earlier \(o(bM)\) contamination cannot consume the positive two-arm lower from Section 3.

Subtracting every paid genuine composite occurrence leaves strictly positive actual true prime-pair weight in this restricted branch. This proves the conditional theorem as stated. This proof is about the stipulated odd conductor-dividing-target ultra-close branch only; it is **not** a proof of general strong Goldbach or even the same fixed \(b_0\) all-configuration result at the explicit exponent.


## 7. Finite angular bins improve the conductor exponent

The bound in Section 6 with a single middle level proves the theorem for all \(\vartheta<1/9\). For the stated larger range, take a fixed fine finite partition of the actual middle angle interval \([a,1-c]\) into \([u_i,u_{i+1}]\). For each bin choose the fixed medium numerical exponent
\[
 d_i=\frac{3(1-u_{i+1})-\vartheta}{8}-\epsilon
\]
with small \(\epsilon>0\). The per-bin actual summed Mellin error exponent is
\[
 1/2+u_{i+1}/2+\vartheta/6+4d_i/3+O(\epsilon_s)
 =1-4\epsilon/3+O(\epsilon_s)<1.
\]
If \(r\le N^{d_i}\), omit that known prime as justified in Section 6, with no new modulus or main loss. The normalized actual middle debit is at most \((4+O(\epsilon_0)+o(1))\sum_i (u_{i+1}-u_i)/d_i\). With all bin parameters fixed before \(N\to\infty\), subsequently choose their mesh, the original strict margins, and \(\epsilon,\epsilon_0\) sufficiently small. The limiting upper Riemann sum is
\[
 \int_{(1-2\vartheta)/3}^{(1+\vartheta)/3}
   \frac{32\,du}{3(1-u)-\vartheta}
 =\frac{32}{3}\log\frac{2+\vartheta}{2-2\vartheta}.
\]
This is \(<2\) exactly when
\[
 \vartheta<\frac{2(e^{3/16}-1)}{1+2e^{3/16}}
 =0.1208689445583\ldots .
\]
The common first rough floor and all earlier comparison parameters are chosen sufficiently small for the finitely many fixed strict margins. In particular \(a>\vartheta/3\) still holds. The same subtraction argument leaves positive true prime-pair mass \(\gg_\vartheta bM\), which proves the larger stated conditional exponent. The independent proof audit checked the conductor Gauss factors, sharp rough Euler limits including the infinite tail, the two-floor local density and exact linear upper constant, the finite-bin optimization, and the missing literal \(r\) event. The general Goldbach conjecture is not claimed.
