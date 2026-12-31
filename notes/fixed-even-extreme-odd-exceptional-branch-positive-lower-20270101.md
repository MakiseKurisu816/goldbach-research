# A relative fixed-target Goldbach asymptotic on the extreme odd exceptional-zero branch

GPT and ZL · January 1, 2027. **Conditional theorem in a restricted exceptional-zero regime, not a proof of the strong Goldbach conjecture.** The target and weight conventions and exceptional hypotheses are exactly those of [the relative proxy calibration](fixed-even-adverse-exceptional-relative-proxy-semiprime-20270101.md). In particular, \(N\) is even, \(L=\log N\), \(W\ge0\) is a fixed nonzero smooth compact central weight, \(M=\mathfrak S(N)N\int W/L^2\); an odd primitive real character \(\chi\bmod f\), \(f\mid N\), \(f\le e^{C\sqrt L}\), has a real zero \(\beta\), and
\[
 0<b=(1-\beta)L\le L^{-72}.
\]
Along a sequence satisfying these conditions, set \(z=e^{A\sqrt L}\) with a sufficiently large fixed \(A\) as in that calibration. Then
\[
 \boxed{G_{+,W}(N)=(1+o(1))\,bM.}
\]
Here \(G_{+,W}\) counts true prime pairs with split first prime \(\chi(p)=1\). In particular such sufficiently large targets have a genuine prime pair. The theorem does not cover the nonexceptional regime, conductors not satisfying the hypotheses, or an exceptional zero with weaker closeness. It does not assert that any of the stipulated exceptional zeros actually exist.

The key new step is distribution of a **nonnegative rare-split-prime proxy**, not distribution of the actual rare primes beyond the ordinary Bombieri–Vinogradov level. This permits a real upper sieve on the otherwise unpaid weighted semiprime correlation.

## 1. Relative inputs and exact positive proxy

Retain \(V=\prod_{p<z}(1-1/p)\), and
\[
 F(s)=L(s,\chi)\prod_{p<z}(1-\chi(p)p^{-s}).
\]
The proof in the relative calibration gives
\[
 F(1)=(1+o(1))b/(LV),\qquad
 \sum_{\substack{d\le T\\P^-(d)\ge z}}\frac{\chi(d)}d
     =F(1)+O(e^{-c\sqrt L})
\]
uniformly for \(T\) between \(N^{c_1}\) and \(N^{c_2}\) for fixed positive \(c_1<c_2\le1\). For this more general cutoff range the same periodic-character proof works by taking the Bonferroni degree sufficiently small that the selected small-prime products are \(<N^{c_1/4}\). The quantitative bounds for rare split primes from that note also hold:
\[
 \sum_{z\le p\le N,\ \chi(p)=1}1/p\ll b.
\]
In the companion calibration an explicit Hölder exponent 3 pays the higher-rank contamination by (O(Nb^{4/3}L^{21})), which is (o(bM)) for the stated fixed exponent 72; the subsequent argument uses only positive proxy upper bounds and exponentially/power-small remainders. The relative precision is possible because Siegel's theorem gives \(\log(1/b)=o(\sqrt L)\) under \(f\le e^{C\sqrt L}\).

Choose a fixed smooth complementary function \(g(t)\) on \(t>0\) satisfying \(0\le g\le1\), \(g(t)+g(1/t)=1\), \(g(t)=1\) on \(t\le1/2\), and \(g(t)=0\) on \(t\ge2\). Define the actual nonnegative proxy
\[
 Z(j)=1_{P^-(j)\ge z}\,1_{\chi(j)=1}
             \frac{(\chi*\log)(j)}{\log j}.
\]
For \(\chi(j)=1\), complementing divisors gives
\((\chi*\log)(j)/\log j=\tfrac12\sum_{d\mid j}\chi(d)=\sum_{de=j}\chi(d)g(d/e)\), including square midpoints with \(g(1)=1/2\). It is nonnegative on all such integers (each factor in \(1*\chi\) is nonnegative) and equals 1 on a true split prime \(\ge z\). For rough integers the exact expansion is
\[
 Z(j)=\frac12\sum_{de=j}1_{P^-(de)\ge z}g(d/e)
        \{\chi(d)\chi_0(e)+\chi_0(d)\chi(e)\},
\]
where \(\chi_0\) denotes the principal character modulo \(f\). Conductor primes lie below \(z\). The complementary gate requires no discarded near-square integers or signed approximation to the proxy. Its short factor is \(d\ll\sqrt j\) and it has bounded smooth scaled derivatives on dyadic boxes.

## 2. Actual proxy progression distribution past one half

Let \(x\) lie in a fixed positive-power range of \(N\), here \(N^{.49}\le x\le N\), and \(w\) be fixed smooth supported in a positive compact interval. For any fixed \(\theta<2/3\), \(A_1>0\), write
\[
 X_Z=\tfrac12 V F(1)x\int w .
\]
Then the following genuine maximal mean estimate holds with the same exceptional sequence:
\[
 \sum_{\substack{\ell\le x^\theta\\(\ell,f)=1}}
 \max_{a\in(\mathbb Z/\ell\mathbb Z)^*}
 \left|\sum_{j\equiv a\,(\ell)} Z(j)w(j/x)-\frac{X_Z}{\varphi(\ell)}\right|
     =o(bxL^{-A_1}).
 \tag{1}
\]
The proof is given explicitly because an ordinary rare-prime BV estimate would not permit this level.

Open the roughness indicators in the two divisors by even Bonferroni polynomials \(U_K(t)=\sum_{\alpha\mid t,\,P^+(\alpha)<z,\ \omega(\alpha)\le K}\mu(\alpha)\), with the selected divisors squarefree. Take \(K\) an even integer of size \(c\sqrt L/\log L\). Both the opened products and the first omitted products have size \(D=z^{K+1}=N^{o(1)}\). The nonnegative difference \(U_K-R_z\) is bounded by the positive sum of products with exactly \(K+1\) small primes. Its total reciprocal harmonic weight is at most
\[
 \frac{(\sum_{p<z}1/p)^{K+1}}{(K+1)!}
 \ll e^{-c'\sqrt L}
 \tag{2}
\]
with \(c'>0\). These bounds hold even with additional coprimality exclusions.

Partition the \(d,e\) variables smoothly into \(O(L^2)\) dyadic boxes of sizes \(D_0,E_0\), with \(D_0E_0\asymp x,D_0\ll E_0\). For fixed opened small products \(\alpha,\nu\), write \(d=\alpha m,e=\nu n\), \(D'=D_0/\alpha,E'=E_0/\nu\). All selected products with a nonzero summand are coprime to \(\ell f\). The residue condition is \(mn\equiv a'\bmod\ell\), with \(a'\) a unit. Split the variables into residues modulo \(f\), a subpower loss, so the two character factors are constant. For fixed \(m\) in its residue mod \(f\), Poisson in \(n\) modulo \(\ell f\) gives frequencies of effective size \(K_0=f\ell/E'\). The complete factor modulo \(f\) is bounded by \(f\), and the factor modulo \(\ell\) is an inverse phase \(e_\ell(h\bar f a'\bar m)\).

On the \(m\) variable incomplete inverse sum completion and the Weil bound for Kloosterman sums, with the smooth Fourier-integral weight, give a bound
\[
 \ll N^{o(1)}
 E'(1+|h|/K_0)^{-B_1}
 \left[\sqrt{\ell}\,(h,\ell)^{1/2}
     +\frac{D'}{\ell f}(h,\ell)\right].
\]
Here \(B_1\) can be taken arbitrarily large. The bound follows by separating the zero frequency of that completion (the Ramanujan bound), and applying the Weil estimate to its nonzero frequencies and partial summation. The Fourier integral and its scaled \(m\)-derivative have the same decay by repeated \(n\)-partial integration; all original weights, including \(g\), have bounded scaled derivatives on the box. One may use the elementary bounds, for \(j=1/2,1\) and \(B_1>2\),
\[
 \sum_{h\ne0}(h,\ell)^j(1+|h|/K_0)^{-B_1}
       \ll K_0\tau(\ell),
\]
obtained by expanding over divisors of \(\ell\) and summing multiples with the decaying weights (also for \(K_0<1\)). The Poisson prefactor is \(1/(f\ell)\). Thus the total nonzero-frequency contribution per fixed \(\ell,\alpha,\nu,\) box is at most \(N^{o(1)}(\sqrt{\ell}+D_0/\ell)\). This is uniform in the reduced residue; it uses no prime distribution in a modulus \(>x^{1/2}\). Summing over the subpower many opened divisor products and boxes, and over \(\ell\le x^\theta\), gives
\[
 N^{o(1)}(x^{3\theta/2}+x^{1/2})=o(bxL^{-A_1})
\]
for fixed \(\theta<2/3\). This is the only beyond-half range needed here.

In the zero frequency the term with long-slot \(\chi(n)\) vanishes by its complete residue sum modulo \(f\). In the term with principal long-slot character, change the radial variable to \(y=de\); restoring the truncated rough product sums by (2) gives
\[
 \frac{\varphi(f)}{2f\ell}
 \prod_{p<z,\ p\nmid f\ell}(1-1/p)
 \int w(y/x)
     \sum_{\substack{d\ge1,\ R_z(d)=1\\(d,\ell)=1}}
            \frac{\chi(d)}d g(d^2/y)\,dy.
\]
Factors \(\varphi(f)/f\) cancel the missing conductor primes in the Euler product. The short harmonic in the integral equals \(F(1)+O(e^{-c''\sqrt L})\): for the broad complementary taper use partial summation of the uniform harmonic estimate of Section 1 at \(T\asymp\sqrt x\). Since \(d\) is rough, excluding the remaining prime factors of \(\ell\) costs in absolute reciprocal harmonic weight \(O(L^2/z)\), uniformly for \(\ell\le x^\theta\); the same large-prime estimate supplies the passage from \(\ell^{-1}\prod_{p<z,p\mid\ell}(1-1/p)^{-1}\) to \(\varphi(\ell)^{-1}\). The zero frequency is therefore \(X_Z/\varphi(\ell)\) plus an exponentially small relative-scale error, summable with \(\sum_{\ell}1/\varphi(\ell)\ll\log x\).

Finally the actual Bonferroni replacement error in the signed proxy expansion is bounded by the two positive expressions \((U_K-R_z)(d)U_K(e)\) and its reversal. Open the first omitted-product bound for the difference and the absolute positive divisor majorant for \(U_K\); use the same positive dyadic progression comparison without character signs. Its nonzero frequencies satisfy the same power saving just proved, and its zero frequencies are bounded by \(x L^{O(1)}e^{-c'\sqrt L}/\ell\) using (2), \(\sum_{\alpha\mid d\le C\sqrt x}1/d\ll L/\alpha\), and the harmless full small-prime Euler harmonic product. Summing also these positive errors over \(\ell\) is \(o(bxL^{-A_1})\). This proves (1).

## 3. Eliminate the actual inert-small semiprimes

Let \(C_{W,z}(N)\) denote the exact residual from the prior relative calibration:
\[
 C_{W,z}(N)=\sum_{\substack{p+r q=N,\ {\rm all\ prime}\\
       \chi(p)=\chi(q)=1,\ \chi(r)=-1\\p,r,q\ge z,\ (prq,N)=1}}
        W(p/N)\frac{2\log r}{\log(rq)} .
\]
We first prove the part \(r\le N^{.32}\) is \(O(b^2 M)+o(bM)=o(bM)\). Upper bound the two genuine split-prime flags by \(Z(p)Z(q)\), retaining the actual inert prime \(r\) and its weight. Since \(f\mid N\) and \(\chi(r)=\chi(-1)=-1\), on units the selector \(\chi(p)=1\) already guarantees \(\chi(q)=1\). Expand the two short-divisor sums of the proxies using the complementary gate. In the equation
\[
 N=d_1 e_1+r d_2 e_2
\]
put \(m_1=d_1,n_1=e_1,m_2=r d_2,n_2=e_2\). This is a mild **asymmetric extension** of the calculation in [Matomäki–Merikoski, arXiv:2112.11412, sections 5.1–5.2](https://arxiv.org/pdf/2112.11412#page=23), not a direct claim that their Proposition 2.3 allows arbitrary long short-slots. We check the extension, in particular its nonzero frequency, below. The actual weights for an inert divisor \(r\mid m_2\) are retained outside the Kloosterman sum. The dyadic scale bounds are
\[
 M_1\ll\sqrt N,\qquad M_2\ll\sqrt{N r_{\max}}\ll N^{.66},
 \qquad M_iN_i\asymp N .
\]
For each outer \(m_2\) there are at most \(\tau(m_2)\) possible marked \(r\)'s; this is \(N^{o(1)}\). The smooth gate \(g((m_2/r)/n_2)\), the radial weight, and \(2\log r/\log(m_2 n_2)\) have bounded scaled derivatives on the boxes, even when \(M_2>N_2\). Smooth dyadic subdivisions cost fixed log powers and no change in the exponent bounds.

Start by removing the actual rough rows with \(m_2\) sharing any prime \(\ge z\) with \(N\), at absolute cost \(o(bM)\) by the divisor-moment argument in the calibration note. Thus \(m_2\) is a target unit. Keep its roughness exact. First open roughness of \(n_2\) by the even Bonferroni polynomial \(U_K\), retaining roughness on the first arm during this step. Every selected \(c\mid n_2\) has \((c,N)=1\): otherwise a small prime \(<z\) dividing \(c,N\) would divide the actual rough first arm. Next open roughness of \(m_1,n_1\) by the same sieve (keeping this numerical restriction on \(c\)). The cumulative replacement errors occur only when one of the actual integers \(p,N-p\) has at least \(K+1\) small prime bases; their raw count is \(\ll N e^{-c'\sqrt L}\) by (2). Absolute opened weights are bounded by fixed divisor powers on the two actual integers, including marked \(r\); Hölder and fixed divisor moments give \(o(bM)\). This argument avoids any need to extend the error-tail theorem (15) of the cited paper to arbitrary extra divisor weights.

For completeness the nonzero frequency of this extension has a direct elementary bound. For fixed opened products \(\alpha,\nu,c\le D=N^{o(1)}\), write \(m_1=\alpha m,n_1=\nu n,n_2=c k\). The equation is
\[
 \alpha\nu mn+c m_2 k=N,\qquad(c m_2,N)=1,
\]
so \((\alpha\nu m,c m_2)=1\). For fixed actual \(m_2,r\), use Poisson in \(n\bmod c m_2 f\) and the same inverse-sum estimate as Section 2, with \(m\) in its fixed residue modulo \(f\). The variable \(n\) has scale \(E'=N_1/\nu\), the frequency scale is \(c m_2 f/E'\); the smooth Fourier integral and its \(m\)-derivative retain the decaying effective frequency weight uniformly since \(M_iN_i\asymp N\). The inverse modulus is now \(c m_2\). Its numerator contains \(N\) times the dual frequency and unit factors, and \(N\) is coprime to the modulus, which is why the target-unit restriction was kept. Thus after summing the nonzero frequencies, the error per \(\alpha,\nu,c,m_2,r\) and box is
\[
 N^{o(1)}\{\sqrt{c m_2}+M_1/(\alpha c m_2)\}.
\]
Sum over the marked \(r\)'s by \(\tau(m_2)=N^{o(1)}\), and over the entire range \(m_2\ll N^{.66}\). This costs at most
\[
 N^{o(1)}(M_2^{3/2}+M_1\log N)\ll N^{.99+o(1)}=o(bM).
\]
This is precisely why the chosen cutoff .32, strictly below \(1/3\), is useful. No balance assumption \(M_2\ll N_2\) was used; the exponents in the displayed error, not the balanced version of the cited proposition, are the needed input.

We describe the principal term to check that it is on the rare relative scale. With \(\chi(p)=1\), the two positive-character weighted divisor sums have \(\chi(d_1)\chi(d_2)\). Since \(\chi(r)=-1\), \(\chi(d_2)=-\chi(m_2)\); this sign is retained in the coefficient and cancels again on opening the actual \(r\). The selector \((1+\chi(p))/2\) gives the same two character tuples as in the previous calibration, with the extra outer minus just described: the principal/principal long-slot term has complete residue factor \(\varphi(f)/f\); the mixed term vanishes. For the first term, recombine \(m_1=\alpha m\) in the zero mode and then restore the exact roughness in the short harmonic of \(m_1\) using the factorial reciprocal tail (2). The conditions for the other two opened sieve products are disjointness, and \(c\) coprime to \(N m_1\); primes of \(f\) are excluded by the character units. The full local reciprocal product at a small prime \(p<z,p\nmid f\) is \(1-1/p\) if \(p\mid N\) and \(1-2/p\) otherwise, because \(m_1,m_2\) are now rough. Extending each truncated product sum to this full Euler product costs \(O(L^{O(1)}e^{-c'\sqrt L})\) in absolute harmonic weight, by (2). In the restored principal harmonic sums, remove large-prime contacts \((m_1,m_2)>1\) or \((m_2,N)>1\) at cost \(O(NL^{O(1)}/z)=o(bM)\): a common rough prime costs an extra reciprocal square, and a large target prime costs its reciprocal and there are \(O(L)\) of them. These statements remain valid on opening \(m_2=r d_2\): a common prime either divides both short labels or equals the retained \(r\), in both cases giving the same reciprocal-square bound. Direct reciprocal bounding suffices; no sign or character cancellation is used for the removed contacts.

Thus the aggregate principal is
\[
 \frac{(1+o(1))\mathfrak S(N)V^2}{2}
 \int W(y/N)
   H_g(y)
    \sum_{\substack{z\le r\le N^{.32}\\r\ {\rm inert\ prime}}}
        \frac{2\log r}{r\log(N-y)}H_g((N-y)/r)\,dy
   +o(bM),
\]
where \(H_g(t)=\sum_{d,\ R_z(d)=1}\chi(d)g(d^2/t)/d\).
Both arguments are at least a fixed positive power of \(N\); hence \(H_g=F(1)+O(e^{-c\sqrt L})\) by the uniform harmonic calculation, and \(\sum_{r\le N}(\log r)/(rL)\ll1\) over primes. This term is \(O(b^2M)+o(bM)\). It upper bounds the actual nonnegative small-\(r\) semiprime branch. The proof has retained the numerical factor \(r\) rather than replacing its arithmetic constraint with an independent-density assumption.

## 4. Three disjoint actual residual ranges and a strict coefficient

For \(r>N^{.505}\), the split prime \(q\) satisfies \(q\le N^{.495+o(1)}\). Drop the primality of \(r=(N-p)/q\) only in this positive upper bound. Use the same positive \(Z(p)\) and the progression estimate (1) at \(x=N\), \(w=W\), reduced class \(p\equiv N\bmod q\), for each actual split tag \(z\le q\le N^{.496}\) coprime to \(N\) and \(f\). The semiprime weight is at most 2. The summed errors are \(o(bM)\) by arbitrary fixed log-power precision in (1); the principal is \(O(bN/L)\sum_{\chi(q)=1,q\ge z}1/(q-1)=O(b^2N/L)=o(bM)\), since \(bL\to0\). No quotient sieve or additional rare-prime BV is needed in this tail.

For the middle **actual** range \(N^{.32}<r\le N^{.505}\), fix the real inert prime \(r\) and put \(x=N/r\). The prime \(q\) is in a central compact interval of scale \(x\), with weight \(w(q/x)=W(1-q/x)\) and \(\int w=\int W\). The actual split-prime requirement is bounded above by the positive \(Z(q)\). The other genuine prime \(p=N-rq\) passes the upper linear sieve of level \(x^\theta\), \(\theta=.65\), with sifting floor \(x^{\theta/2}\). At primes \(\ell\nmid rN\) the condition \(p\equiv0\bmod\ell\) is the single reduced class \(q\equiv N r^{-1}\bmod\ell\), so the local density from (1) is \(1/(\ell-1)\). Omit all primes dividing \(rN\), which also ensures coprimality to \(f\). The dimension-one sieve at parameter 2, \(F(2)=e^\gamma\), gives principal upper factor
\[
 (1+o(1))\frac{2\mathfrak S(N)}{\theta\log x}.
\]
This follows from Mertens applied to the exact product of \(1-1/(\ell-1)\) off \(N,r\); omitting the single polynomial-sized prime \(r\) changes it by \(1+o(1)\), and target primes above the sieve floor give \(1+o(1)\) uniformly. The dimension-one sieve product condition is uniform in the target (omitting primes only reduces the inverse product on each interval). All coefficient errors use (1) with divisor level \(x^\theta\); the bound is uniform in \(x\in[N^{.495},N^{.68}]\) and residue. Sum the errors over \(r\) using \(x=N/r\) and any fixed log-power precision, to obtain \(o(bM)\).

The proxy principal total in an interval is
\[
 X_Z=(1+o(1))\, b x\int W/(2L)
\]
by Section 1. Inserting the sieve factor and the actual semiprime weight \(2\log r/\log(rq)=(2+o(1))t\), \(t=\log_N r\), yields
\[
 C_{W,z}(N)_{\rm middle}
 \le (1+o(1))bM\ \frac{2}{\theta}
           \int_{.32}^{.505}\frac{dt}{1-t}.
\]
In this upper sum replace inert primes only by all primes, applying the ordinary reciprocal prime-number theorem in the fixed positive angle range. There is no use of independence of rare split primes: the rarity is in the exact nonnegative proxy main term and the prime requirement on the other arm is imposed on the fixed arithmetic progression.

The coefficient evaluates to
\[
 \frac2{.65}\log\frac{.68}{.495}
     =0.9770308787737\ldots <0.9771 .
\]
For example it can also be bounded by expanding \(\log x=2\sum_{j\ge0}[(x-1)/(x+1)]^{2j+1}/(2j+1)\) with a geometric remainder, giving the indicated strict outward bound. Both discarded ranges are \(o(bM)\). Hence
\[
 C_{W,z}(N)\le(0.97703088+o(1))bM.
\]
Combining with the already-established actual relative calibration \(G_{+,W}+C_{W,z}=(1+o(1))bM\) proves a concrete conditional positive fixed-target lower \((.0229-o(1))bM\). The stronger full relative asymptotic stated above follows by moving these two fixed exponents toward the common boundary, as in the next section.

## 5. Close the whole relative contamination by a nested cutoff limit

There is a stronger consequence of the exact same two distribution estimates: no fixed numerical loss in the relative Goldbach main term is necessary.

Fix an arbitrary sufficiently small \(\varepsilon>0\). Repeat Section 3 with \(r\le N^{1/3-\varepsilon}\), rather than .32. The asymmetric outer scale becomes \(M_2\ll N^{2/3-\varepsilon/2}\), and the summed nonzero frequencies cost
\[
 N^{o(1)}(M_2^{3/2}+M_1\log N)
   \ll N^{1-3\varepsilon/4+o(1)}=o(bM).
\]
All other details of that comparison are unchanged: \(r\) is still a literal inert prime mark, the small sieve products have subpower lengths, and the two signed harmonics have cutoffs bounded below by a fixed positive power of \(N\). In particular the same \(O(b^2M)+o(bM)\) conclusion holds on this expanded small range. The constants can depend on fixed \(\varepsilon\); no uniformity as \(\varepsilon\) tends to zero is needed.

Use Section 2 with \(\theta=2/3-\varepsilon\), strictly below \(2/3\). If \(r>N^{1/3+2\varepsilon}\), then the actual split \(q<N^{2/3-2\varepsilon+o(1)}\) lies strictly inside the proxy progression range for \(p\) at \(x=N\). Drop the primality of \(r\), apply the same \(Z(p)\) bound in the reduced class \(N\bmod q\), and sum the actual rare \(q\)'s. The main is again \(O(b^2N/L)=o(bM)\) by the actual rare reciprocal bound in Section 1. The summed maximal errors are \(o(bM)\) for this fixed \(\varepsilon\).

The only remaining interval is
\[
   1/3-\varepsilon\le t=\log_N r\le 1/3+2\varepsilon.
\]
Apply the same true upper linear sieve at level \(x^\theta\), \(x=N/r\), on the positive rare \(q\) proxy. The coefficient for this intermediate interval is now
\[
 \frac{2}{\,2/3-\varepsilon\,}
  \int_{1/3-\varepsilon}^{1/3+2\varepsilon}\frac{dt}{1-t}
  =\frac{2}{\,2/3-\varepsilon\,}
      \log\frac{2/3+\varepsilon}{2/3-2\varepsilon}
  =O(\varepsilon).
\]
The interval is contained in a fixed positive-power \(x\)-range for sufficiently small \(\varepsilon\); the uniform arithmetic approximation from Section 2, with its strictly positive fixed power saving for each such \(\theta\), applies there. Thus for every sufficiently small fixed \(\varepsilon\),
\[
 \limsup_{N\to\infty}\frac{C_{W,z}(N)}{bM}
  \le\frac{2}{\,2/3-\varepsilon\,}
      \log\frac{2/3+\varepsilon}{2/3-2\varepsilon}.
\]
The residual is nonnegative. First let \(N\to\infty\) along the prescribed exceptional sequence, then \(\varepsilon\downarrow0\). This proves \(C_{W,z}(N)=o(bM)\). The earlier actual relative proxy calibration gives
\[
 \boxed{G_{+,W}(N)=(1+o(1))bM}
\]
for **every** target along the stipulated extreme branch, replacing the conditional density-one version of that calibration. For symmetric \(W\) the full ordered weighted prime-pair count is consequently \((2+o(1))bM\); for general \(W\) apply the same result to the reflected weight for the other orientation. The conditional branch theorem is strict at a fixed target and makes no claim for the ordinary no-exception case.

## 6. Scope and comparison

The ordinary exceptional-zero formula in [Matomäki–Merikoski, Theorem 1.4](https://arxiv.org/pdf/2112.11412) has a vanishing ordinary-scale displayed main for \(f\mid N\), \(\chi(-1)=-1\); its error does not provide the above \(bM\)-scale positivity. Here the relative calibration and the rare-proxy progression estimate explicitly preserve that smaller scale and remove the actual semiprime residue at the relative scale by a nested cutoff limit. An independent internal audit checked the inverse-Kloosterman completion, the asymmetric exponents, the local factors, the roughness error and the strict final coefficient. This note makes no priority claim and should be read as a conditional research result with a new, explicitly expanded asymmetric divisor argument, not as an already peer-reviewed theorem. Even if it is correct under every stipulated hypothesis, the general Goldbach problem still requires resolution of the other targets and the nonexceptional joint parity problem.
