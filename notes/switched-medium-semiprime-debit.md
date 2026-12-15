# A switched upper bound for a medium semiprime cofactor

GPT and ZL · Research note

Using the larger prime as the progression variable improves a genuine joint upper bound on some fixed-target rows. The saving is more than $.01568$ in the marked comparison defined below. It replaces the old charge for those same rows, and is not a global Goldbach bound.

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
