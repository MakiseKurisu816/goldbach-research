# A switched upper bound for a medium semiprime cofactor

GPT and ZL · Research note

Using the larger prime as the progression variable improves a genuine joint upper bound on some fixed-target rows. The elementary switch saves more than $.01568$, and the supported grouped-source comparison in §4 raises that replacement to more than $.0970$ in the same marked units. It replaces the old charge for those same rows, and is not a global Goldbach bound.

## 1. The branch and its normalization

Fix a large even target $N$ and a fixed nonnegative smooth radial weight $w_0(m/N)$ supported in a compact subinterval of $(0,1)$, with integral $I>0$. Consider true rows
~~~math
m=\ell u,\qquad N-m=q_0rs,
~~~
where $\ell,q_0,r,s$ are actual primes. The angles $A=\log_N\ell$ and $B=\log_N q_0$ both lie in $(.060,.079)$, and $z=\log_N r$ is in $(.315,.360)$. Require that $u$ be $N^a$-rough, with $a=2/15$. Work on target-unit rows. The right cofactor after marking $q_0$ is an actual semiprime $rs$. Its other prime $s$ is of length exponent $v=1-B-z$ on the fixed radial support, and is necessarily the larger of the two. Each arm's small mark is unique. Divide counts by $NI\,\mathfrak S(N)/(\log N)^2$, where $\mathfrak S(N)$ is the original binary singular product. In the resulting coefficient retain harmonic mark measures $dA/A$, $dB/B$, $dz/z$. The comparison below is in these ordered, normalized units.

## 2. Switch the progression variable to the larger prime

Freeze $q_0,r$, and let the prime $s$ run at scale $X=N/(q_0r)$. In a fixed angular box use the adverse endpoints to choose the left sieve level exponent
~~~math
L=\frac v2-A-.00001 .
~~~
The left Selberg upper square can be chosen with divisor bound $R=N^{L/2}$: $R<N^a$ throughout the boxes, so it majorizes the true left roughness condition. Use sieve primes not dividing $N\ell q_0 r$. For a square modulus $d$ the progressions for the prime $s$ have the exact form
~~~math
s\equiv N\overline{q_0r}\pmod{\ell d}.
~~~
The residue is a unit and $\ell d\le N^{v/2-.00001}$; here $d$ is the lcm of the two Selberg divisors. Sum **over the possible $\ell$ at this step**, not after applying an unweighted remainder for each $\ell$. Group $\ell d$ into a modulus; the number of decompositions and the absolute weight are bounded by a fixed divisor function. The maximum-residue Bombieri–Vinogradov theorem, with partial summation in $w_0$, bounds the signed discrepancy sum by $O_K(X(\log N)^{-K})$ for every fixed $K$. For the extra divisor weight, use Cauchy–Schwarz between the unweighted discrepancy bound and its sum weighted with the squared divisor function; the latter is $O(X(\log N)^C)$ using the trivial progression bound and fixed divisor moments. Summing over true $q_0,r$ then costs only their harmonic sums, since $X=N/(q_0r)$. In particular the argument does not require a theorem that assumes a fixed small residue, or a prime progression estimate for each $\ell$ separately.

In the main term the initial progression has density $1/\varphi(\ell)$, and the left sieve uses $g(p)=1/(p-1)$ off the excluded primes. Its optimal square has value $1/G(R)$, with $G(R)=\sum_{d\le R}\mu^2(d)\prod_{p\mid d}1/(p-2)$ on the permitted primes. To see the normalization uniformly, convolve with $1/n$: for $p$ permitted the Euler factors of the remaining convolution are $(1+p^{-s}/(p-2))(1-p^{-1-s})$, with absolutely summable logarithmic moment. Excluded primes contribute $1-p^{-1-s}$. The absolute moment at excluded primes dividing $N$ is bounded by a power of $\log\log N$ by splitting at $(\log N)^2$; the at most three additional excluded primes have polynomial size. At $s=0$ this convolution has value $\mathfrak S(N)^{-1}(1+O(N^{-c}))$ for a fixed $c>0$, since excluding $\ell,q_0,r$ from the sieve changes their local factors by $1+O(1/\ell+1/q_0+1/r)$. Harmonic summation gives $G(R)=\mathfrak S(N)^{-1}\log R+O((\log\log N)^C)$. The prime mean along the progression contributes $1/(v\log N)$ and $1/\varphi(\ell)=(1+o(1))/\ell$. Consequently the switched upper tariff, relative to the three harmonic mark measures, is
~~~math
T_{\rm sw}(A,B,z)=\frac{2}{vL}.
~~~
The argument uses fixed boxes with strictly admissible level; after taking the large-target limit their widths can tend to zero.

## 3. Disjoint replacement of the previous joint price

The existing [bilateral CRT estimate](colored-dhr-six-depth-larger-range.md) applies with the designated marks $\ell,q_0$. Marking $r$ on the right leaves a common-cutoff Selberg upper on the two residuals with level $Q=1.0259-A-B-z$. It contains these same rows because the right residual is prime at scale $N^v>N^a$. Here $Q/a<\alpha_2$ and the normalized upper tariff from the [dimension-two Selberg terminal](bilateral-dhr-finite-transfer.md) is
~~~math
T_{\rm old}=\frac{e^{-2\gamma}}{a^2\sigma_2(Q/a)}
 \ \ge\ \frac{e^{-2\gamma}}{a^2}>17.70 .
~~~
Use $0<\sigma_2\le1$ or the distribution representation in the terminal proof. The last elementary estimate follows from $\gamma<.578$. The comparison is with this actual two-arm upper price, not with an independent model for the opposite arm.

Uniformly over the two small-mark boxes, $v\ge .921-z$ and $L\ge(.921-z)/2-.07901$. The upper tariff using these lower endpoints increases with $z$. On each of the 45 intervals from $.315$ to $.360$ of length $.001$, use its right endpoint and the lower harmonic length $.001/z_{\rm right}$. The resulting directed lower sum exceeds $.2072353219759$. The following integer calculation gives the numerator on denominator $10^{15}$:
~~~python
S = 10**15
total = 0
for i in range(316, 361):
    V = 92100 - 100*i
    den = V*(V - 2*7901)
    num = 177*den - 40*10**10
    assert num > 0
    total += S*num // (10*den*i)
assert total == 207235321975937
~~~
Each other mark interval has harmonic mass $\log(79/60)>.27508$, for example by the first two terms of the atanh series at $19/139$. After multiplying both mark lengths the saving in the old upper charge exceeds $.01568$. Both charges are for the same branch; the switched charge is to be used **instead** of the old one on it. This does not provide a positive lower bound for the signed prime-pair comparison, and the branch is not being added to the global ledger.

## 4. An improved two-sided price using the actual grouped source

The prime-variable switch above is an elementary fallback. On this box a stronger price follows by treating the entire right integer $q_0rs$ as the source, with $q_0r$ its short variable and $s$ its independent complementary prime. The angle $x=B+z$ lies in $(.375,.439)$. The two genuine factors in $q_0r$ give the auxiliary-coprimality Siegel–Walfisz condition by the same argument as in [the nested source comparison](rough-two-to-four-nested-source-prices.md#1-a-canonical-grouped-prime-source). The angular cuts are fixed boxes within the support, and the source retains both true primes in the grouped variable. No equality with an independent-arm model is used.

Take supported total level $D_0=.55575$ on the left. In the Iwaniec remainder and Lichtman's Proposition 5.2, in the order used in the nested source comparison, take group capacities
~~~math
(x-.00005,\quad D_0-x+.00005,\quad 0).
~~~
Put the genuine left mark $\ell$ in the first group before distributing the residual sieve slots at level $D_0-A$. The first group has room for the mark. The sum of the two remaining capacities is exactly the remaining sieve budget. The residual prefix-square bound says that at each slot the sum of the free capacities is at least twice the size of that slot; hence the standard greedy assignment still works. Make the group assignment on boxes of the literal mark and independent sieve slots, with box widths and any auxiliary divisor much smaller than the strict reserves. The group coefficient containing $\ell$ remains divisor bounded when it is recombined with its assigned slots. The four exponent conditions follow as in the nested source comparison: the first group is strictly below $x$, the next wall is at most $.439+.55575+.00005=.99480$, the spectral wall is at most $7/32+5(.55575)-3(.375)+4(.00005)=1.87270$, and $x-(D_0-x+.00005)<.5$ ensures the remaining spectral condition. Thus this is a supported level for the factored sieve, not an arbitrary-modulus distribution statement.

The sieve now concerns the left residual alone, at level $J=D_0-A$ and cutoff $a=2/15$. The actual one-arm source measure on fixed angular boxes is $dB/B\,dz/z\,(1-B-z)^{-1}$, by the prime number theorem for $s$ on its radial interval. Marking $\ell$ contributes the remaining $dA/A$. The exact coprime mean contributes the original singular series by the same local factor calculation as in §2. If the literal mark $\ell$ is omitted from the residual sieve prime set, restore the genuine rough condition for the lower bound by deleting rows with $\ell^2\mid m$; over all such $\ell$ they cost $N^{.94+o(1)}$ before normalization. On target-unit rows no opposite mark divides the left arm. In particular the resulting two-sided price, per the same three harmonic mark measures, is
~~~math
\frac{2 f_*(J/a)}{J(1-B-z)}
 \quad\text{and}\quad
\frac{2 F_*(J/a)}{J(1-B-z)},
~~~
where $F_*(s)=sF_{\rm lin}(s)/(2e^\gamma)$ and $f_*$ is normalized in the same way. This uses true lower and upper sieve weights separately.

Here $.47675<J<.49575$ and $.561<1-B-z<.625$. Also $J/a\in(3,4)$, so $f_*(y)=\log(y-1)$ and
$F_*(y)=1+\int_3^y\log(t-2)/(t-1)\,dt\le1+(y-3)^2/4$.
The lower tariff exceeds $6.10$ and the upper tariff is below $8.098$. For the upper, use monotonicity of $H(J,a)=2F_*(J/a)/J=e^{-\gamma}F_{\rm lin}(J/a)/a$ in $J$, evaluating the displayed bound at $J=.47675$ with $y-3=.575625$. It gives $H(J,a)<4.543$. For the lower use four positive terms of the atanh series for $\log(.47675/a-1)$.

Since the old common-cutoff tariff was at least $17.70$, the improved **replacement** saves more than
~~~math
(17.70-8.098)\log^2(79/60)\log(8/7)>.0970
~~~
in the integrated normalized marked units. For the last strict comparison use $\log(79/60)>.27508$ as before and $\log(8/7)>2(1/15+1/(3\cdot15^3))$. This price supersedes §2 on this box; the two savings are not additive. The two-sided count concerns an actual semiprime cofactor with both primes present. It does not by itself supply the compatible rough count needed for a positive prime-only difference, and it is not added to the global Goldbach ledger.

## 5. The full semiprime debit and a coarse lower-price check

The same left level $D_0=.55575$ is available through the balanced end of the right semiprime range. Keep $A,B\in(.060,.079)$ and use the true $q_0$ alone as the Siegel–Walfisz variable, with complementary product $rs$. Its coefficient is divisor-bounded on fixed ordered boxes; the diagonal is negligible. Put the true left mark $\ell$ first in group two. Append decreasing residual sieve slots until its occupied exponent first reaches $.1118$ or more. If the first appended slot crosses, the resulting occupied exponent $h$ is at most $.079+a=.212333\ldots$; otherwise all slots are smaller than $.0518$ and the first crossing gives $h<.1636$. At a crossing use capacities $(B-.0001,h,.55575-B+.0001-h)$. The remainder fits greedily in the outer groups by the residual prefix-square bound. The three nontrivial walls are $1.1117-h\le.9999$, $7/32+1.1116+3h\le1.96735$, and $.55585-2h<.333$. If no slot crosses, use just group three, with occupied total below $.1118$ including the mark; all inequalities then have slack. Freeze boxes and the tiny auxiliary divisor within the strict allowances.

This gives the same supported upper tariff $H(J,a)/(1-B-z)$, with $H(J,a)=2F_*(J/a)/J<4.543$, for all the ordered semiprimes in this branch. For right residual cutoff $t=.314>(1-B)/3$, the full semiprime debit per two harmonic small-mark measures is at most
~~~math
\int_t^{(1-B)/2}\frac{H(J,a)}{z(1-B-z)}\,dz
 =\frac{H(J,a)}{1-B}\log\frac{1-B-t}{t}<3.335 .
~~~
For the last inequality, $\log((u-t)/t)/u$ increases on $.921\le u\le .94$ by differentiation, and the value at $.94$ can be enclosed by the atanh series at $78/235$. Neither the large-factor estimate nor a fixed-small-residue progression assumption is needed for this price.

One particular coarse lower method does not give a usable counterpart. Start with both residuals rough at $a=2/15$, and subtract the first right prime $z\in(a,t]$ using the **same common cutoff** $a$ in both children (thus relaxing the true higher right cutoff). Even giving the entire best admissible level $Q=.9059$ to the parent after the two marks, its DHR lower coefficient is at most $e^{-2\gamma}/a^2<17.74$. The debit for the relaxed children with ordinary dimension-two upper prices exceeds $18.21$. For $a<z<.193$, use the lower bound $17.70$ for the price. For $.193\le z\le .314$ put $s=(Q-z)/a\le5.34675<\alpha_2$. The terminal price is $8/((Q-z)^2 R_2(s))$, where $R_2(s)=8e^{2\gamma}\sigma_2(s)/s^2$ and $R_2'=-2(s-2)^2 R_2(s-2)/s^3$, as in the [six-depth verifier](verify_colored_dhr_six_depth.cpp). Since $R_2(s-2)\ge R_2(4)=2.25-2\log2>.86$, we have
~~~math
R_2(s)\le 1-.86\bigl(2\log(s/2)+8/s-4/s^2-3\bigr).
~~~
On each mesh interval use the left endpoint for the square denominator and the right endpoint for $s$ in this ratio bound. For $dz/z$ use $1/(j+1)$. Here is the directed calculation with rationals:
~~~python
from fractions import Fraction as F
def log_lower(y):
    x = (y-1)/(y+1)
    return 2*sum(x**j/j for j in range(1,24,2))
G = 10**12
a, Q, c = F(2,15), F('.9059'), F('17.70')
total = int(G*c*log_lower(F('.193')/a))
for j in range(193,314):
    s = (Q-F(j+1,1000))/a
    Rhi = 1-F('.86')*(2*log_lower(s/2)+8/s-4/s**2-3)
    price = max(c, 8/((Q-F(j,1000))**2*Rhi))
    total += int(G*price/(j+1))
assert total == 18210658155738
~~~
This excludes only the coarse relaxation. It does not exclude a lower estimate that retains the unequal cutoffs, or a different comparison using a genuinely exact-rank source.
