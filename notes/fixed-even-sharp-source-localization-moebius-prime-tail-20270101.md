# Exact sharp source localization to a long Möbius–prime bilinear tail

GPT and ZL · January 1, 2027 · Round 28.

This is an **exact unconditional reduction of the source isolation**, not a bound for the new signed tail. It follows from the one-variable divisor-average identity in [Yang, Binary Goldbach Asymptotic from One-Sided Bounds for Increasing Prime Pairs, Lemma 3.1](https://hexagonmath.org/pdf/2612.07812v1), together with an elementary change of variables and a uniform signed harmonic calculation. It eliminates the literal source-prime marker from the remaining tail while exposing a true long Möbius parity weight. It neither uses Yang's unproved prime-pair hypothesis nor transfers the earlier positive-exponential source comparisons to a different signed source.

## 1. Parameter range and original normalization

Let N be fixed even tending to infinity, \(L=\log N\), \(I=(uN,vN)\) a fixed central interval as in Yang, \(0<u<v<1\). One can take [.4N,.6N]; the argument applies on each appropriate central subinterval. Write
\[
 \sigma=\mathfrak S(N),\quad U=\sigma|I|,\quad
 \theta(q)=1_{q\ {\rm prime}}\log q,\qquad
 F_t=\frac1U\sum_{tq\in I}\theta(q)\theta(N-tq),
\]
\[
 A_t=1_{(t,N)=1}\frac{c(t)}t,\qquad
 c(t)=\prod_{\ell\mid t,\ \ell>2}\frac{\ell-1}{\ell-2}.
\]
In particular \(A_1=1\) and \(F_1\) is precisely the normalized weighted central binary prime term, not the unweighted number of representations.

Choose a fixed \(0<\varepsilon<.01\), and put
\[
 \beta=1-\varepsilon,\quad T_0=N^\beta,\quad
 b=\tfrac12-2\varepsilon,\quad D=N^b .
\]
All these exponents are fixed before \(N\to\infty\). The divisor-average lemma, with this choice of \(b,\beta\), gives for every fixed \(A>0\)
\[
 \sum_{k\le D}\left|\sum_{\substack{t\le T_0\\k\mid t}}
                                  (F_t-A_t)\right|\ll_A L^{-A}.
 \tag{1}
\]
For clarity, this is the ordinary one-variable BV part of Yang, not his subsequent conditional second moment. The generalized parameters are valid in his proof as follows. Replacing the source \(\theta(q)\) by \(\Lambda(q)\) in the divisor average has total normalized prime-power error \(N^{-\varepsilon/2+o(1)}\), since \(q\ge uN^\varepsilon\), a fixed q occurs in \(O(N/q)\) slopes and the k multiplicity is divisor-bounded. On a true reflected output prime \(p=N-tq\), \(k\mid N-p\), put \(m=(N-p)/k\). Summing the source \(\Lambda\) over divisors gives
\[
 \sum_{\substack{a\mid m\\ka\le T_0}}\Lambda(m/a)
      =\log m-\sum_{\substack{j\mid m\\j<(N-p)/T_0}}\Lambda(j).
\]
The required moving-residue prime BV moduli are exactly k and kj, with the endpoint \(p<N-jT_0\). The largest is at most \(N^{b+(1-\beta)}=N^{1/2-\varepsilon}\), a strict ordinary BV cap. Nonunit moduli cannot contain the central prime, and multiplicity is divisor-bounded.

For the ordinary main, the threshold \((N-p)/T_0\gg N^\varepsilon\) is a fixed power. The prime-power sum in Yang's main is evaluated using the usual \(\sum_{j<y}\Lambda(j)/j=\log y-\gamma+O_A((\log y)^{-A})\), with the target-prime and \(\phi(kj)\) factors retained. For \((k,N)=1\) the resulting bracket is
\[
 \log(T_0/k)+\gamma+
 \sum_{\ell\mid N}\frac{\log\ell}{\ell-1}
 -\sum_{\ell\nmid Nk}\frac{\log\ell}{(\ell-1)^2},
\]
divided by \(\sigma\phi(k)\). This is exactly the harmonic main of \(\sum_{k\mid t,t\le T_0}A_t\): writing \(t=ka\), its Dirichlet series in a is \(c(k)\zeta(1+z)H_k(z)/k\), with
\[
 H_k(z)=\prod_{\ell\mid N}(1-\ell^{-1-z})
            \prod_{\ell\nmid Nk}\left(1+\frac{\ell^{-1-z}}{\ell-2}\right).
\]
The latter product is over primes not dividing Nk (and hence over odd primes since N is even). Its value and derivative at zero give the displayed main. As in the source proof, the coefficients of \(H_k(z)\) have a \(1/4\)-moment bounded by \(N^{o(1)}\) uniformly, and the remaining a length is \(T_0/k\ge N^{\beta-b}=N^{1/2+\varepsilon}\); the tail error is power-small. Thus all log savings of (1) remain valid for this fixed \(\varepsilon\). Nonunit t give both \(F_t=A_t=0\) at centrality since \(t\le T_0=o(N)\). This explains explicitly why the particular new exponents are inside the original ordinary divisor-averaged argument.

## 2. Exact sharp Möbius localization

Multiply each inner sum of (1) by \(\mu(k)\) and add. There is no need for a smooth or positive source weight in this step. The complete divisor identity \(\sum_{k\mid t}\mu(k)=1_{t=1}\) gives
\[
 1-F_1
  =-\sum_{D<d\le T_0}\mu(d)
             \sum_{e\le T_0/d}(F_{de}-A_{de})+o(1).
 \tag{2}
\]
This keeps both original source branches. Equivalently the sharp original source weight \(\sum_{k\mid t,k\le D}\mu(k)\) is identically zero at every integer \(1<t\le D\). Thus in its lower-half t branch the literal original source prime q has angle at most \(1/2+2\varepsilon+o(1)\); all farther long-source prime slopes have disappeared from that branch **exactly**, not by an absolute estimate. Unlike the positive exponential source, this sharp weight is signed.

There is also a smooth version explaining the parity explicitly. Take a fixed smooth f with \(f=1\) on [0,c], \(f=0\) on [b,∞), \(c=1/2-3\varepsilon<b\), and \(w_f(t)=\sum_{k\mid t}\mu(k)f(\log_N k)\). For \(t>1\) one has the exact identity
\[
 w_f(t)=\sum_{\substack{d\mid t\\d>N^c}}\mu(d)
                  (f(\log_N d)-1).
\]
On squarefree t this is equivalently
\[
 w_f(t)=\mu(t)\sum_{\substack{e\mid t\\e<t/N^c}}\mu(e)
                 (f(\log_N t-\log_N e)-1).
\]
In the localized lower-half band \(N^c<t\le \sqrt N\), the complementary selectors e have cap \(N^{3\varepsilon}\), but the parity weight \(\mu(t)\) is still present. It is not a short numerical-selector coefficient. For \(t>\sqrt N\), the same exact reindexing holds; their complementary variables will be grouped in the next section instead of assuming the upper branch inherits a positive cutoff comparison.

There is a basic obstacle to keeping this sharp localization and pointwise positivity: at a fixed angle \(v>c\) with \(f(v)<1\), a literal prime t in that angular range has \(w_f(t)=1-f(v)>0\) (up to choosing a small fixed interval where the strict sign persists); a squarefree semiprime t=ab of the same angle, with both prime factor angles \(<c\), has \(w_f(t)=f(v)-1<0\). Both actual kinds of integers exist by PNT in proportional fine boxes. Thus a flat source localization is not the positive \(u_s(t)\) source from the earlier comparisons. We use the sharp form (2) for the rest of this note.

## 3. Uniform baseline cancellation, including the target primes

The large-d ordinary baseline in (2) is itself negligible. Here is a signed Mertens proof uniform in even N and in the actual e parameter.

For \((e,N)=1\), define \(c_e(p)=1\) when \(p\mid e\), and \(c_e(p)=c(p)\) otherwise; extend it multiplicatively with \(c_e(p^j)=c_e(p)\) for \(j\ge1\). Then \(c(de)=c(e)c_e(d)\). For \(p=2\) or \(p>2\) dividing e, \(c_e(p)=1\); otherwise \(c_e(p)=1+1/(p-2)\). The actual arithmetic function
\[
 f_{N,e}(d)=\mu(d)c_e(d)1_{(d,N)=1}
\]
is a Dirichlet convolution \(\mu*h_{N,e}\), where
\[
 h_{N,e}(p^j)=
 \begin{cases}
 1,&p\mid N,\\
 1-c_e(p),&p\nmid N,
 \end{cases}\qquad j\ge1.
\]
Indeed the local generating factor of \(f_{N,e}\) is 1 on target primes, and \(1-c_e(p)x\) otherwise; dividing by \(1-x\) gives the displayed coefficients. In particular the off-target coefficients are zero or of magnitude \(1/(p-2)\). This is uniform in the actual e and introduces no arbitrary prime signs.

Two absolute bounds, with deliberately different purposes, are
\[
 \sum_m\frac{|h_{N,e}(m)|}{m}\ll (\log N)^C,\qquad
 \sum_m\frac{|h_{N,e}(m)|}{m^{3/4}}=N^{o(1)}.
 \tag{3}
\]
The first is a bounded Euler product away from the target times \(\prod_{p\mid N}(1-1/p)^{-1}\ll(\log N)^C\). For the second, the off-target product converges absolutely, and the target factor is \(\prod_{p\mid N}(1-p^{-3/4})^{-1}\). Its logarithm is \(O(\sum_{p\mid N}p^{-3/4})=O(L^{1/4}+L^{1/4}/\log L)=o(L)\): split at p=L and use the bound on the number of prime divisors above L. Both estimates are uniform in e. The \(N^{o(1)}\) bound in (3) is used **only** on a power-small convolution tail, not as a multiplier of arbitrary-log Mertens saving.

For any \(D<R\le T_0\), use the exact convolution:
\[
 \sum_{D<d\le R}\frac{f_{N,e}(d)}d
  =\sum_{m\le R}\frac{h_{N,e}(m)}m
         \sum_{D/m<n\le R/m}\frac{\mu(n)}n .
\]
For \(m\le N^{b/2}\), both nonempty interval endpoints have lower power length \(D/m\ge N^{b/2}\); ordinary unconditional Mertens with arbitrary logarithmic saving bounds the inner signed harmonic uniformly in R by \(O_A(L^{-A})\). Multiply this saving by the **first**, polylogarithmic, estimate of (3), taking a larger log-saving exponent if necessary. For \(m>N^{b/2}\), bound the inner sum absolutely by \(O(L)\), and use the second estimate in (3) to obtain the power-saving tail \(N^{-b/8+o(1)}L\). Hence
\[
 \sup_{D<R\le T_0}
 \left|\sum_{D<d\le R}\frac{\mu(d)c_e(d)1_{(d,N)=1}}d\right|
       \ll_A L^{-A}
 \tag{4}
\]
for every A, uniformly in the actual e and N. This is standard one-variable Mertens cancellation with an explicit target-unit convolution, not a Möbius–prime correlation.

Swap d and e in the ordinary baseline term of (2):
\[
 \begin{aligned}
 \sum_{D<d\le T_0}\mu(d)\sum_{e\le T_0/d}A_{de}
 &=\sum_{\substack{e\le T_0/D\\(e,N)=1}}\frac{c(e)}e
        \sum_{D<d\le T_0/e}
               \frac{\mu(d)c_e(d)1_{(d,N)=1}}d\\
 &=o(1).
 \end{aligned}
\]
The outer harmonic is polylogarithmic (for example \(c(e)\le\tau(e)\)). Equation (4) and a larger saving exponent give the claimed uniform result. We have not replaced or estimated the actual prime sum in this calculation.

## 4. Exact source switch and the new parity target

In the actual F tail in (2), replace \(\theta(q)\) by \(\Lambda(q)\). This replacement costs \(N^{-\varepsilon/2+o(1)}\) in the normalized expression: all original q satisfy \(q\ge uN^\varepsilon\), the multiplicity of \(t=de\) is at most \(\tau(t)=N^{o(1)}\), and \(\sum_{q\ge uN^\varepsilon,\ q=p^j,\ j\ge2}1/q\ll N^{-\varepsilon/2+o(1)}\). Log weights and the actual number \(O(N/q)\) of t values are absorbed. No prime powers in the reflected central \(\theta(N-tq)\) are introduced.

Now group \(r=e q\) and \(n'=dr=tq\in I\). The exact upper cutoff \(de\le T_0\) is equivalent to \(q\ge dr/T_0\) (so equality is admitted). Define the purely numeric, nonnegative log-divisor coefficient
\[
 J_\beta(r,dr)=\sum_{\substack{j\mid r\\ j\ge dr/T_0}}\Lambda(j)
      =\log r-\!\sum_{\substack{j\mid r\\ j<dr/T_0}}\Lambda(j).
 \tag{5}
\]
This holds for every integer r, including nonsquarefree r; the small-j inequality is strict so the two sums exactly partition the divisor logarithm. No actual literal-prime assumption on r or on its factors is imposed. If (dr,N)>1, the original contribution is zero at centrality; the switched expression has the same behavior since the relevant factors are o(N).

Combining (2), the exact switch, and (4), we obtain the clean fixed-target identity
\[
 \boxed{
  1-F_1
   = -\frac1U \sum_{N^{1/2-2\varepsilon}<d\le N^{1-\varepsilon}}
       \mu(d)\sum_{r:\,dr\in I}
          \theta(N-dr)
          \left(\log r-\sum_{\substack{j\mid r\\j<dr/N^{1-\varepsilon}}}
                         \Lambda(j)\right)+o(1).
 }\tag{6}
\]
Every d and r here is an actual integer on the indicated support. In particular \(r\ll N^{1/2+2\varepsilon}\) and the removed divisor j has bound \(j<vN^\varepsilon\). There is **no literal source-prime marker left**: both original t branches are reassembled into the single long signed \(\mu(d)\) tail. This is an exact localization in the actual arithmetic, rather than a smooth-harmonic analogy or a replacement model.

On the part \(d>\sqrt N\), the natural short numeric modulus r is \(<\sqrt N\), but its long-variable coefficient is the genuine Möbius value \(\mu(d)\) against the reflected prime. Ordinary BV for primes on r alone does not evaluate that signed long correlation. On the narrow lower-side d band \(N^{1/2-2\varepsilon}<d\le\sqrt N\), the log part can admit additional ordinary BV subranges with a fixed margin, while the exact small-divisor cutoff consumes its indicated \(\varepsilon\) in the modulus budget. We have deliberately made no such extra signed cancellation assumption in (6).

The small-j correction in (5) should **not** be dropped on an absolute upper bound: even with \(|\mu(d)|\le1\) a standard Brun–Titchmarsh bound on the modulus r up to \(N^{1/2+2\varepsilon}\) gives only, after division by U, a bound of order
\[
 \sum_{r\ll N^{1/2+2\varepsilon}}
         \frac1{\phi(r)}
           \sum_{\substack{j\mid r\\j\ll N^\varepsilon}}\Lambda(j)
       \ll (\varepsilon L+1)L .
\]
Here use \(\phi(ju)\ge\phi(j)\phi(u)\) and the usual harmonic estimates. This is a bound, not a lower obstruction, but it is not a small prime-unit error for fixed \(\varepsilon\). The exact cutoff remains in (6). Taking \(\varepsilon\) to zero as N grows is not licensed by the fixed-margin original divisor-average lemma.

Finally denote the normalized signed tail on the right of (6), without its leading minus sign, by \(\mathcal T_\varepsilon(N)\). Equation (6) gives \(F_1=1+\mathcal T_\varepsilon(N)+o(1)\) for every fixed admissible \(\varepsilon\). Thus proving \(\mathcal T_\varepsilon=o(1)\) for one such parameter is equivalent to the **normalized binary asymptotic \(F_1\to1\)** on the stated central interval. It is stronger than eventual prime-pair positivity (a one-sided lower bound \(\mathcal T_\varepsilon>-1+c\) for fixed c>0 and sufficiently large N would already suffice for that positivity). We do not assert equivalence to the bare strong Goldbach existence statement, nor an effective finite cutoff. The long actual Möbius–prime bilinear parity term in (6), not a short selector or a relocated positive source, is the remaining arithmetic target.

No new signed-correlation bound or general Goldbach proof is claimed.
