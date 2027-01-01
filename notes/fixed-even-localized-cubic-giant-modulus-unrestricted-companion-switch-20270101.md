# Full giant-modulus endpoint: switched rank-sensitive cubic discrepancy bound

GPT and ZL. January 1, 2027, Round 34. This controls a new complete raw long-modulus class with a literal giant prime and completely **unrestricted** companion. It is an upper/lower bill, not exact signed cancellation or a Goldbach proof.

Use the actual localized cubic source
[notation](../papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md):
\(L=\log N\), fixed smooth nonnegative central \(W\), even \(N\),
\(M=\mathfrak S(N)N\int W/L^2\), \(D_N=N^{1/2}/L^C\),
\(f(t)=-1+3t^2-2t^3\), \(g_\eta(t)=f(t)\tau((1-t)/\eta)\).
Here \(dR_{d,N}(v)\) is the actual prime progression minus its
\(\phi(d)^{-1}dv/\log v\) reference. For any fixed \(0<a<1/2\) define
\[
 E_{\eta,a}(N)=M^{-1}\!\sum_{\substack{D_N<d\le N^{1-\eta}\\(d,N)=1\\P^+(d)>N^{1-a}}}
 \mu(d)\int W(v/N)g_\eta\!\left(\frac{\log d}{\log(N-v)}\right)dR_{d,N}(v).
\]
Every such nonzero modulus has exactly one literal prime \(q>N^{1-a}\);
write \(d=qe\), with no condition whatever on the small/macro factor
structure of \(e\) besides \(d\)'s original conditions. Then
\[
 \boxed{-D_-(a)\le\liminf_{\eta\downarrow0}\liminf_{N\to\infty,\;2\mid N}E_{\eta,a}
 \le\limsup_{\eta\downarrow0}\limsup_{N\to\infty,\;2\mid N}E_{\eta,a}
 \le D_+(a)}
\]
where
\[
 D_-(a)=2a^2-a-\tfrac12\log(1-2a),\qquad
 D_+(a)=2a^2-7a-\tfrac72\log(1-2a).
\]
No prior cancellation at the half-level, special factorability of the
giant or companion, or almost-all target theorem is invoked.

## 1. Exact actual switch and finite-rank collapse

Write a source row \(m=N-p\) with a true central prime \(p\),
\((m,N)=1\). If \(m\) has a literal \(q>N^{1-a}\), it is unique and
\(q^2>N\). Set \(r=m/q\), \(b=\log q/\log m\), \(u=\log r/\log m=1-b\).
Then \(r\le N^a\), \(b>1/2\). Every \(d=qe\), \(e\mid r\),
is automatically above \(D_N\); the original upper cutoff is enforced
by the smooth profile \(g_\eta\). With \(K=\operatorname{rad}(r)\)
the actual complete cubic sum is exactly
\[
 -\sum_{e\mid K}\mu(e)f(b+\log e/\log m).                   \tag{1}
\]
There is no distinct-small-label omission or restriction on the number
of actual prime factors of \(r\). The degree-three difference of \(f\)
makes (1) identically zero when \(K\) has four or more distinct
prime labels. When \(r\) is squarefree, the complete values of (1),
in terms of the literal angles \(x_i=\log q_i/\log m\) of \(r\),
are:
\[
\begin{array}{c|c}
\omega(r)&\text{signed score}\\\hline
0&0\\
1&3u^2-2u^3\\
2&6(1-u)x_1x_2\\
3&-12x_1x_2x_3\\
\ge4&0.
\end{array}                                                     \tag{2}
\]
For instance the unnegated rank-two difference is
\(6x_1x_2(1-2b-x_1-x_2)=-6b x_1x_2\).
This is not a sign choice for an approximate distribution; every
row has the displayed exact sign. In rank zero \(m=q\) is prime and
\(f(1)=0\): no Goldbach term has been inserted in this score.

For raw \(r\) not squarefree, the distinct angles sum to at most \(u\).
The same rank-three and higher identities hold, and the rank-one
absolute score is \(\le6ux_1\), by \(f'\le6u\) on \([b,1]\).
The rank-two absolute score is \(\le6x_1x_2\); all signs stay as
in (2). Thus all nonzero absolute scores are bounded by a fixed
constant times \(\prod_{q_i\mid r}\log_N q_i\) on \(r>1\).

The original endpoint replacement \(g_\eta\mapsto f\) also holds for
this raw partial sector. In the actual (1) use the complement inside
\(K\); put \(h=b+\log K/\log m\le1\). If \(h<1-2\eta\), the difference
is identically zero. Otherwise reflect the endpoint bump
\(f-g_\eta=\eta^2G_2((1-t)/\eta)+\eta^3G_3((1-t)/\eta)\)
using \(s=(1-h)/\eta\in[0,2]\).
The damped Fourier argument of the
[one-macro endpoint note](fixed-even-complete-one-macro-smooth-cubic-discrepancy-20270101.md)
then bounds the score by rapidly decreasing frequency integrals
of \(\prod_{q_i\mid K}|1-\exp(-(1-iv)\log_m q_i/\eta)|\)
times the quadratic height. The phase for the shift \(s\) has modulus
at most one. There is only one giant prime to mark, and all other
primes are actual factors of \(K\). The same corrected Henriot
two-form estimate gives \(O_{W,\tau}(\eta)M\): the omitted giant
has angle \(>1/2+o(1)\), so the full multiplicative majorant can be
taken with a fixed factor at most two replacing that factor by 1.
In detail the damped factor on the giant has modulus at least
\(1-e^{-1/(2\eta)}\), which exceeds \(1/2\) for small \(\eta\).
No squarefree assumption on the raw row was needed.

## 2. Actual conditional linear-sieve upper, with the switched small cofactor

Fix a true integer \(r\) with \(1<r\le N^a\), \((r,N)=1\).
The two prime forms are \(p\) (actual prime) and
\(q=(N-p)/r\) (the prime required by the giant mark). We bound the
second by a one-dimensional upper sieve on the genuine sequence of
first primes \(p\equiv N\bmod r\), not by a two-prime independence
assumption. For a fixed finite partition into angular intervals
\(u_N=\log_N r\in[\ell,h]\subset[0,a]\), take
\(\theta<1/2\) fixed with \(\theta>a\), and
sieve level and floor \(D=z=N^{\theta-h}\), so \(s=1\).
A true giant \(q>N^{1-a}\) occurring on the central row is actually
\(\gg_W N/r\gg z\); it passes this sieve. Drop the giant indicator
only in this nonnegative upper bound.

For squarefree sieve parameter \(d_0\), the combined numerical
modulus is \(rd_0\le N^\theta\), throughout the actual bin. The
conditional local excluded density is \(1/(\ell'-1)\) for a prime
\(\ell'\nmid rN\), \(1/\ell'\) for \(\ell'\mid r\), and zero for
\(\ell'\mid N\); these are precisely the ratios
\(\phi(r)/\phi(r\ell')\) in the reduced progression, with the
impossible residue removed at target divisors. In particular \(2\)
is a target prime and makes no extra root. These densities obey
the uniform linear-sieve dimension-one condition since each
nonzero density is at most \(1/(\ell'-1)\).
The corresponding Euler product is
\[
 (1+o(1))\,\mathfrak S(N)\frac{e^{-\gamma_E}}{\log z}
 \prod_{\substack{\ell'\mid r\\\ell'\le z}}
 \frac{(\ell'-1)^2}{\ell'(\ell'-2)}.
\]
The uniform error follows from the same Euler product and target
blocker calculation used in the smooth-companion note; the omitted
target primes above \(z\) cost \(o(1)\) since \(\log z\gg L\).

The genuine source progression main is
\(N\int W/(\phi(r)L)(1+o(1))\).
Since \(F_{\rm lin}(1)=2e^{\gamma_E}\), its upper sieve therefore
gives the normalized nominal upper
\[
 \frac{2+o(1)}{(\theta-h)r}
 \prod_{\ell'\mid r}\frac{\ell'-1}{\ell'-2}.                    \tag{3}
\]
Indeed this is an upper even for \(\ell'>z\), because augmenting
the factor by \((\ell'-1)^2/(\ell'(\ell'-2))\ge1\) is harmless.
No error per \(r\) is claimed uniform pointwise. All summed
progression errors in (3) are \(o(M)\) against our scores: for a
given combined modulus \(rd_0\) there are at most \(\tau(rd_0)\)
choices of \(r\), the linear-sieve coefficients are bounded by
a divisor power, and ordinary maximal-prefix prime
Bombieri--Vinogradov at the fixed level \(N^\theta\) with any
fixed divisor-power multiplicity (by Cauchy and the trivial
divisor-power harmonic bound, as in the linked smooth-companion
proof) pays the sum. The bounded nonnegative score variations
in the central radial variable are uniform; alternatively
freeze the true angles at \(\log_N\) angles with relative
\(O_W(1/L)\) error for each positive monomial, and use the
same upper (3) to dominate this error. Coefficient sign and
sieve error absolute value can thus be separated. This argument
only uses ordinary BV and the classical upper linear sieve.

The contribution of nonsquarefree \(r\) is \(o(M)\). For the
bounded ranks in (1), the product factor in (3) is bounded by
\(2^{\omega(r)}\), and the absolute score has a factor
\(\log_N q_i\) for each distinct literal prime label. For any
repeated label the corresponding reciprocal prime-power sum is
\[
 \sum_{q'}\sum_{k\ge2}\frac{\log q'}{L(q')^k}=O(1/L).
\]
Each other angle-weighted prime-power sum, truncated at \(N^a\),
is \(O_a(1)\). Consequently the signed raw score may use precisely
the squarefree table (2), with an \(o(M)\) error for all repeated
cofactors. This also controls the discarded tiny-prime labels and
the local multiplier in (3): the weighted harmonic Euler factor
\((\ell'-1)/(\ell'-2)-1\) contributes \(O(1/L)\) when attached to
any angle-weighted label. The omission of actual target primes
likewise costs \(o(1)\) in each label harmonic by
\(\sum_{q'|N}\log q'/q'=O(\log L)\), the usual split at \(L^2\).
The finite-bin upper estimate survives \(r\)-label powers,
arbitrary target \(N\), and exact physical endpoints.

## 3. Integrate the actual positive and negative prices

Let the angular mesh tend to zero, and then let
\(\theta\uparrow1/2\). All integrations use ordinary reciprocal
PNT for the actual cofactor numerical prime factors after the
genuine prime-source sieve (3), not prime-pair PNT.
For rank one, the positive weight integrates against \(du/u\).
For rank two, the unordered angle pair density is
\(dx\,dy/(2xy)\) on \(x+y=u\le a\), so its positive score
integrates to \(3u(1-u)\,du\).
For rank three, the unordered density is \(dx\,dy\,dz/(6xyz)\),
so the absolute negative score integrates to \(u^2\,du\).
The respective factors at tiny labels vanish sufficiently
fast, as checked in section 2. Hence the full actual (1),
normalized by \(M\), lies between \(-V(a)+o(1)\) and \(U(a)+o(1)\)
in the ordered limits, where
\[
 U(a)=2\int_0^a\frac{6u-5u^2}{1/2-u}\,du,\qquad
 V(a)=2\int_0^a\frac{u^2}{1/2-u}\,du.
\]
These prices retain all signs in the entire giant class; an
absolute rank-zero error is not charged.

## 4. Exact deterministic reference for the entire giant class

For fixed \(\eta>0\), the giant ranges over \(N^{1-a}<q\le
N^{1-\eta}\); the profile already cuts off the upper combined
size. There is no small-divisor lower cutoff in the remaining
reference since \(q>D_N\). The co-divisor \(e\) is unrestricted
except \((e,N)=1\); the additional condition \(q\nmid e\)
is automatic on the support because \(q^2>N\). Thus the
ordinary signed reciprocal Euler smoothing on the test
\(t\mapsto g_\eta(b+t)\) gives
\[
 \sum_{(e,N)=1}\frac{\mu(e)}{\phi(e)}
   g_\eta(b+\log e/\log(N-v))
 =-\frac{\mathfrak S(N)}{\log(N-v)}g_\eta'(b)
     +o_{\eta,a}(\mathfrak S(N)/L)
\]
uniformly in the central radial variable and the whole fixed
giant interval. Here \(b=\log q/\log(N-v)\). This is the same
ordinary reciprocal-Euler center as in §3 of the localized
source proof; uniformity for the translated fixed smooth family
follows there by partial summation and the signed cumulative
integral and absolute log-moment bounds. The translated test
has derivative \(g_\eta'(b)\) at zero. There is **no smooth
companion ceiling**, hence no extra Buchstab derivative tail.
Multiplying by \(\mu(q)=-1\), summing \(1/\phi(q)\) by ordinary
reciprocal PNT (target primes in the giant range have negligible
mass), and integrating the reference radial density gives
\[
  \int_{1-a}^{1}g_\eta'(b)\frac{db}{b}+o_{\eta,a}(1).
\]
As \(\eta\downarrow0\) this is precisely
\(\int_{1-a}^1 6(1-b)\,db=3a^2\); the upper endpoint correction
tends to zero thanks to \(f(1)=f'(1)=0\).
Subtract this positive deterministic reference from the actual
signed bounds of §3, and include the separately paid physical
endpoint. This proves the theorem since
\(U(a)-3a^2=D_+(a)\), \(V(a)+3a^2=D_-(a)\).

## 5. Explicit useful scales, and scope

The following outward-rounded bounds follow from the exact formulas
above. For instance at every \(a\le.2\), use
\(\sum_{j=1}^{50}(2a)^j/j\le-\log(1-2a)
 \le\sum_{j=1}^{50}(2a)^j/j+(2a)^{51}/(51(1-2a))\),
entirely rational.
\[
\begin{array}{c|r|r}
\text{literal giant threshold}&D_-<&D_+<\\\hline
.975&.001896648&.005776531\\
.950&.007680258&.023761805\\
.925&.017509465&.055066254\\
.900&.031571776&.101002430\\
.875&.050091037&.163137254\\
.850&.073337472&.243362304\\
.825&.101641459&.343990207\\
.800&.135412812&.467889684
\end{array}
\]
Thus, for example, the complete raw sector with any prime
factor above \(N^{.95}\), with all companion factors allowed,
has signed bill in \((-.007681,.023762)\); these moduli may have
macro mass arbitrarily close to one. The result is disjoint
from the previously priced smooth/moderate macro-total
\(\le.190\) sectors at ceiling \(.048\), because here even
one giant prime has angle \(>.5\). The displayed thresholds
are nested; do not sum them. There is still no bound for
the bulk complement with no such giant, and no independent
positive triple lower or Goldbach conclusion. This is a
genuine unrestricted-companion switch rather than a new
universal distribution exponent.
