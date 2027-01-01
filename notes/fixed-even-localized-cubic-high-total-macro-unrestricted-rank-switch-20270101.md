# Whole high-total-macro cubic endpoint with unrestricted selected rank

GPT and ZL. January 1, 2027, Round 34. This is a new **absolute
error** on a complete original raw long-modulus class. It includes
all numbers of selected macro primes, not just a single giant prime.
It is not the sign of the remaining bulk or a Goldbach proof.

Retain the [localized cubic source](../papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md)
and [smooth-companion](../papers/gpt-zl-complete-long-multimacro-cubic-bound-20270101/README.md)
notation: even \(N\), \(L=\log N\), \(M=\mathfrak S(N)N\int W/L^2\),
\(f(t)=-1+3t^2-2t^3\), \(g_\eta=f(t)\tau((1-t)/\eta)\), true source
prime progression error \(dR_{d,N}(v)\),
\(D_N=N^{1/2}/L^C\).
Fix \(\sigma=.048\). For squarefree \(d\), let
\(Q=\prod_{q\mid d,\ q>N^\sigma}q\). Set
\[
 {\cal E}_{a,\eta}=M^{-1}
 \sum_{\substack{D_N<d\le N^{1-\eta},\;(d,N)=1\\ Q>N^{1-a}}}
 \mu(d)\int W(v/N)g_\eta\!\left(\frac{\log d}{\log(N-v)}\right)
 dR_{d,N}(v).
\]
Nonsquarefree moduli have coefficient zero. For the following
listed fixed values of \(a\), the ordered absolute upper
\(\limsup_{\eta\downarrow0}\limsup_{N\to\infty,\;2\mid N}
|{\cal E}_{a,\eta}|\) is strictly less than the right column:
\[
\begin{array}{c|r}
 \text{high macro total cutoff }1-a &\text{absolute upper}\\\hline
 .990&.003496893\\
 .980&.013925125\\
 .970&.031191282\\
 .960&.055201398\\
 .955&.069706212\\
 .953&.075971044\\
 .940&.123548650\\
 .925&.195043093\\
 .910&.286795203\\
 .900&.360209937\\
 .880&.542367395\\
 .860&.785192214
\end{array}                                                       \tag{1}
\]
These nested high-macro classes are alternatives, not additive.
In particular they are disjoint from the previously bounded
macro totals \(\le.190\), but overlap the separate
[giant-prime switch](fixed-even-localized-cubic-giant-modulus-unrestricted-companion-switch-20270101.md)
whenever the giant itself passes the selected macro-total threshold.

## 1. Actual complementary switch for every macro rank

For the actual central source prime \(p\) put \(m=N-p\) and
\((m,N)=1\). For every selected squarefree macro divisor
\(Q\mid m\) with \(Q>N^{1-a}\), set \(r=m/Q\le N^a\),
\(u=\log r/\log m\), \(b=\log Q/\log m=1-u\).
Since every prime of \(Q\) exceeds \(N^\sigma\),
the complete actual small radical of \(m\) is exactly the small
radical \(K\) of \(r\). All \(d=Qe\) with \(e\mid K\) are
above the original \(D_N\). The literal actual sector therefore
opens exactly as
\[
 \sum_{Q\mid m \text{ selected}}\mu(Q)
       \sum_{e\mid K}\mu(e)g_\eta(b+\log e/\log m).                \tag{2}
\]
There is no condition requiring that \(Q\) include every macro
factor of \(m\): the omitted ones are the actual macro factors of
\(r=m/Q\). Every pair \((m,r)\) determines \(Q=m/r\) uniquely. In
particular there is no overcount of actual modulus terms in (2).
If \(a<\sigma\), \(Q\) necessarily contains every macro factor;
if \(a\ge\sigma\), all omitted macro subsets are included by the
same switch. The selected macro rank is unrestricted and can
be much larger than the rank of \(r\).

Replace \(g_\eta\) in (2) by its cubic profile \(f\).
The justification is not a raw bound on the number of divisors:
reflect the upper seam inside the actual small radical \(K\)
with shift \(s=(1-b-\log K/\log m)/\eta\). When the bump is
nonzero, \(s\in[0,2]\), and the same damped Fourier estimate as
the [one-macro endpoint note](fixed-even-complete-one-macro-smooth-cubic-discrepancy-20270101.md)
applies to the actual small factors of \(r\) with quadratic height.
There are at most \(2^{\lfloor1/\sigma\rfloor}\) possible selected
macro divisors per row, and the full damped Euler product with
all actual macro factors has each macro factor of modulus
\(\ge1-e^{-\sigma/(2\eta)}\) once \(N\) is large. Replacing those
macro factors by one costs only a fixed factor for small \(\eta\).
The same corrected Henriot two-form estimate gives
\(O_{\sigma,W,\tau}(\eta)M\) for the full sector's actual endpoint
error, uniformly after \(N\to\infty\). This uses the genuine
small radical on raw integers and does not restore squarefreeness
prematurely.

At fixed \(Q\), the cubic difference is zero for four or more
distinct small factors of \(r\). For \(j=0,1,2,3\) of them,
take absolute values, with \(b>.5\):
\[
 \begin{aligned}
 j=0:\quad &3u^2-2u^3,\\
 j=1:\quad &6b(1-b)x+3(1-2b)x^2-2x^3,\\
 j=2:\quad &6xy(2b+x+y-1),\\
 j=3:\quad &12xyz .
 \end{aligned}                                                     \tag{3}
\]
All are nonnegative on the actual domain (rank-one is the
monotonic difference of \(f\)). Taking the absolute value of
\(\mu(Q)\) discards its unknown parity; no cancellation is
claimed from that sign. For raw repeated prime powers in \(r\),
(3) remains valid with the **distinct** small factors and the
true \(u\), even before the sum of distinct angles equals \(u\).

## 2. Genuine switched upper sieve of the whole macro quotient

For each actual \(r\le N^a\), \((r,N)=1\), the source prime
\(p\equiv N\bmod r\) is genuine. A quotient \(Q=(N-p)/r\)
whose prime factors all exceed \(N^\sigma\) survives the
ordinary linear upper sieve on this source progression.
Ignore squarefreeness, the selected macro total, and the
parity of the quotient only in this nonnegative upper bound.

Take fixed \(\theta<1/2\) with \(a+\sigma<\theta\),
\(D=N^{\theta-a}\), \(z=N^\sigma\). The true combined
numerical moduli \(rd_0\le N^\theta\) are in ordinary BV.
The same exact local density and divisor-weighted BV proof
as §2 of the [giant-prime switch](fixed-even-localized-cubic-giant-modulus-unrestricted-companion-switch-20270101.md)
gives the normalized upper per \(r\)
\[
 \frac{e^{-\gamma_E}F_{\rm lin}((\theta-a)/\sigma)+o(1)}
      {\sigma r}
 \prod_{\ell\mid r}\frac{\ell-1}{\ell-2}.                         \tag{4}
\]
Explicitly the conditional root density at \(\ell\) is zero
if \(\ell\mid N\), \(1/\ell\) if \(\ell\mid r\), and
\(1/(\ell-1)\) otherwise. The extra local \(\ell\mid r\) factor
is no greater than the one displayed in (4), also when
\(\ell>z\). For given combined modulus \(rd_0\), there are at
most \(\tau(rd_0)\) choices of \(r\). The combined coefficients
are bounded by a fixed divisor power and the polynomial score
weights (3) are nonnegative and have uniformly bounded central
radial variations. Ordinary maximal-prefix BV with a fixed
divisor-power multiplicity therefore pays all the summed
errors, not just a pointwise heuristic per progression.

For each \(j>0\) the corresponding score is bounded by a
constant times the product of the \(j\) small angles, whether
or not \(r\) is squarefree. A repeated small factor gives
\(\sum_{p}\sum_{k\ge2}\log_N(p)/p^k=O(1/L)\); a repeated
macro factor gives a power-saving harmonic sum since it is
above \(N^\sigma\). This pays all nonsquarefree \(r\).
The residual macro rank is at most \(\lfloor a/\sigma\rfloor\)
once \(N\) is large and the small distinct rank at most three.
The \(j=0\) row has no actual small factors. All remaining
harmonic factors are therefore bounded uniformly, the extra
\(\ell\mid r\) multiplier tends to one in these weighted sums,
and omitting actual target factors in the ordinary harmonic
limits costs \(o(1)\) (\(\sum_{\ell\mid N}\log\ell/\ell=O(\log L)\)).
The central \(O(1/L)\) freezing of each angle is harmless by
the very same score-weighted upper bounds.
Nothing in (4) asserts distribution for an already rough
prime sequence beyond the half-level.

## 3. Exact positive angular bill after the arithmetic upper

Write \(y\) for the sum of the angles of the omitted macro factors
of \(r\); the true small angles \(x_i\in(0,\sigma]\) satisfy
\(\sum x_i\le a-y\). For a fixed \(y\), integrate (3) with
the ordinary unordered small-label reciprocal measure
\(\prod dx_i/x_i\) divided by \(j!\). Define
\[
 V_j(t)=\frac1{j!}\sum_{i=0}^j(-1)^i\binom ji(t-i\sigma)_+^j,\qquad
 S_2(t)=tV_2(t)-\frac16\sum_{i=0}^2(-1)^i\binom2i(t-i\sigma)_+^3 .
\]
These are, respectively, the volume of the clipped simplex
\(0\le x_i\le\sigma,\sum x_i\le t\) and the integral of
\(x_1+x_2\) on that two-dimensional simplex. Put \(t=a-y\),
\(m_0=\min(\sigma,t)\). The integrated absolute weight is
\[
 \begin{split}
 J(a,y)={}&3y^2-2y^3+
 6y(1-y)m_0+\tfrac32(1-2y)m_0^2-\tfrac23m_0^3\\
 &+3[(1-2y)V_2(t)-S_2(t)]+2V_3(t).                         \tag{5}
 \end{split}
\]
For example, for one small angle, dividing (3) by \(x\) and
substituting \(u=y+x\) gives
\(6y(1-y)+3(1-2y)x-2x^2\).
For two small angles the divided/symmetrized value is
\(3(1-2y-x_1-x_2)\). The three-small-label value after division
is exactly 2.

For our chosen \(a\le.14<3\sigma\), there may be zero, one or
two omitted macro labels. Their ordinary reciprocal measure
is an atom of mass one at zero and density on \([\sigma,a]\)
\[
 B_\sigma(y)=\frac1y\left[1+
                {\bf1}_{y\ge2\sigma}\log(y/\sigma-1)\right].        \tag{6}
\]
This follows by direct unordered two-label convolution; it
is a numerical reciprocal product count after the genuine
sieve (4), not a prime-correlation assumption. The normalized
actual absolute bill is thus bounded above by
\[
 \frac{e^{-\gamma_E}F_{\rm lin}((1/2-a)/\sigma)}{\sigma}
 \left[J(a,0)+\int_\sigma^a J(a,y)B_\sigma(y)dy\right],             \tag{7}
\]
after taking \(N\to\infty\), and then the independent BV
margin \(\theta\uparrow1/2\). If \(a<\sigma\), the integral is
empty and the bracket is simply \(3a^2-\tfrac43a^3\).
No sign for \(\mu(Q)\) is inferred in (7).

## 4. Small deterministic reference via the SIGNED macro density

The reference is not replaced by (7). It has a different,
exact deterministic signed label measure. Keep \(\eta\) fixed.
For each actual numeric \(Q\), the companion reference is
over \(e\) with all primes \(\le N^\sigma\), with no lower
cutoff since \(Q>D_N\). By the parent smooth-companion
calculation, after multiplying its reciprocal sum by
\(L/\mathfrak S(N)\), testing \(t\mapsto g_\eta(b+t)\)
returns the distribution
\[
  T_\eta(b)=
  (\delta'_0+dv_\sigma)(g_\eta(b+\cdot)),\qquad
  v_\sigma(t)=
  \begin{cases}0,&t<\sigma,\\
  \omega(t/\sigma)/\sigma,&t\ge\sigma.\end{cases}                \tag{8}
\]
Uniformity over the fixed high macro range follows from
the same moment/compact-cumulative bounds in that parent
proof; the translated smooth tests form a compact bounded
family at each fixed \(\eta\). In particular retain the
initial derivative \(-g_\eta'(b)\). The full numerical
companion condition \((e,Q)=1\) is automatic by disjoint
prime ranges.

Now sum the actual numeric signed macro coefficients
\(\mu(Q)/\phi(Q)\). By ordinary reciprocal PNT for the fixed
positive angle floor and actual distinct prime labels, their limiting
density on compact angle intervals is the signed reciprocal
convolution
\[
 \delta_0+\sum_{k\ge1}\frac{(-1)^k}{k!}
                \bigl({\bf1}_{x\ge\sigma}dx/x\bigr)^{*k}.
\]
The sum is finite locally. Its Laplace transform is
\(\exp(-E_1(s\sigma))\) for \(s>0\).
For the Dickman function \(\rho=1\) on \([0,1]\),
\(u\rho'(u)=-\rho(u-1)\) for \(u>1\). Its transform \(R(s)\)
satisfies
\((sR(s))'=e^{-s}R(s)\), \(sR(s)\to1\) as \(s\to\infty\),
so \(sR(s)=\exp(-E_1(s))\).
Consequently the exact signed macro distribution is
\(\delta_0+\rho'(b/\sigma)db/\sigma\). This cancellation is
entirely in the deterministic numerical reference, not the
actual prime row. The atom at zero is outside the high macro
range. Repeated/excluded target macro labels have negligible
reciprocal mass by the fixed positive floor; each fixed-rank
actual numeric sum is covered by ordinary PNT.

The normalized reference is therefore
\(\int_{1-a}^1 T_\eta(b)\rho'(b/\sigma)\,db/\sigma+o_\eta(1)\).
In the ordered \(\eta\downarrow0\) limit the absolute test
height in (8) is at most \(3a^2\) and its derivative at zero
at most \(6a\): near the upper collar the quadratic vanishing
makes the extra bump derivative \(O_\tau(\eta)\).
For \(a\le\sigma\), (8) has no Buchstab part on its positive
support (a possible boundary value contributes zero).
For \(a>\sigma\), \(v_\sigma\) has a jump of \(1/\sigma\)
at \(\sigma\); the ordinary bounds \(|\omega'|\le1\) for
\(u>1\) give total variation on \([0,a]\) at most
\(1/\sigma+(a-\sigma)/\sigma^2=a/\sigma^2\).
Thus in both cases
\[
 |T_\eta(b)|\le6a+3a^3/\sigma^2+o_\eta(1).
\]
Also \(|\rho'(b/\sigma)|/\sigma=\rho(b/\sigma-1)/b
 \le((1-a)16!)^{-1}\) for the entire \(a\le.14\).
Here the standard elementary \(\rho(u)\le1/\lfloor u\rfloor!\)
follows by iterating \(u\rho(u)=\int_{u-1}^u\rho(t)dt\) and
monotonicity. Hence the absolute normalized reference is
\(<10^{-12}\) in the ordered limits. This very small number
does not assume any signed prime-distribution cancellation.

## 5. Directed arithmetic receipt

For \(s=(1/2-a)/\sigma\), use the standard linear-sieve
identity \(s(F_{\rm lin}(s)-f_{\rm lin}(s))=2e^{\gamma_E}\rho(s-1)\),
\(f_{\rm lin}\le1\), and the factorial Dickman bound just
given. Thus
\[
 e^{-\gamma_E}F_{\rm lin}(s)\le .562+
                    \frac{2}{s\lfloor s-1\rfloor!}.
\]
The known elementary \(e^{-\gamma_E}<.562\) can also be
checked from \(H_{1000}-\log1000-1/1000<\gamma_E\).
For every \(y\)-cell \([l,h]\) of width \(10^{-4}\),
bound (6) by
\(\{1+(h/\sigma-2)_+\}/l\) (using \(\log(1+x)\le x\)).
In (5), use \(h\) for increasing coefficients \(3y^2-2y^3\)
and \(y(1-y)\), \(l\) for decreasing coefficients and for
the upper clipped volume at \(a-l\); for the negative terms
\(-\tfrac23 m_0^3\) and \(-S_2(t)\), use the smaller
\(m_0=\min(\sigma,a-h)\) and \(S_2(a-h)\).
All endpoint comparisons are monotonic on these cells.
Compute every expression rationally, round each cell
upward at \(10^{15}\) and add. The exact-replay
[director](../scripts/direct-high-total-macro-endpoint-20270101.js)
includes \(10^{-12}\) for the reference. At scale \(10^{15}\)
its final upper integers are:
\[
\begin{array}{c|r|r}
a&\text{angular bracket upper}&\text{total upper}\\\hline
.010&298666666667&3496892249262\\
.020&1189333333334&13925124768302\\
.030&2664000000000&31191281156016\\
.040&4714666666667&55201397286489\\
.045&5953500000000&69706211539462\\
.047&6488569333334&75971043105801\\
.060&10552096239412&123548649722613\\
.075&16657156374406&195043092118447\\
.090&24492939199096&286795202360295\\
.100&30762654880900&360209936071698\\
.120&46294290644581&542367394855313\\
.140&67018513495582&785192213671461
\end{array}
\]
Equation (1) follows by adding the actual endpoint \(O(\eta)\)
and BV \(o(1)\) in the stated ordered limits. The method
does not bound the true signed complement of the high
macro-total class; in particular selected macro mass in
the broad gap between .190 and .860 is still unresolved
as a whole.
