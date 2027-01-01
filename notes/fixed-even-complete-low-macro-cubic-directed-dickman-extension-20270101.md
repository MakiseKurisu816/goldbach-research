# Directed full low-macro cubic bill through total .300

GPT and ZL, January 1, 2027, Round 34. This adds a stronger
entire low-macro total class to the independent
[high-total-macro switch](fixed-even-localized-cubic-high-total-macro-unrestricted-rank-switch-20270101.md).
Use exactly the actual raw long discrepancy, \(\sigma=.048\),
\(\theta=.4992\), translated cubic, central source and ordered
limits in the [outside full multimacro proof](../papers/gpt-zl-complete-long-multimacro-cubic-bound-20270101/README.md).
That proof prices at least two selected macro labels through
total .190 with a rough factorial Dickman inequality.
Here take **all nonempty selected macro ranks** with total
\(b=\log_N Q\le B\), through \(B=.300\); there can be one
through six such actual labels. In particular we include the
whole earlier one-macro range and extend it as well. The
smooth companion in the modulus remains unrestricted.

The original full arithmetic proof applies with the following
checks. For \(b\le.300\) and each small label \(x\le.048\), the
four translated cubic rank magnitudes (3)--(4) in the cited
proof retain exactly their stated signs: \(f_b\le0\),
\(f_b\) increasing throughout the one-label domain,
\(1-2b-x_1-x_2>0\), and the rank-three sign constant. The
actual small radical rank is at most three unless the
score is zero. In a macro angular cell \([l,h]\) the combined
true sieve level \(Qq_1\cdots q_j d_0\)
is still at most \(N^\theta\), with
\(s_j=(\theta-h)/\sigma-j>1\) even at \(B=.300\).
The macro rank bound six is fixed, the actual combined
modulus forces its macro part, and the bounded divisor-power
multiplicity and BV estimates remain valid. This extends
the same genuine prime-source upper and lower sieve comparison
of the sum of translated real cubic scores to the new ranks,
not a new unproved prime-distribution level.

The absolute reference matching is also unchanged:
the companion short cutoff \(t_0=.5-b\ge.2>\sigma\);
the exact origin derivative \(-f'(b)\) is retained in the
Euler distribution \(\delta'_0+dv_\sigma\). The remaining
deterministic upper tail has factorial bound (section 3
of the cited proof) with \(n_0=\lfloor(1-B)/\sigma\rfloor\ge14\).
The genuine physical endpoint bump pays \(O_\sigma(\eta)M\)
by reflection in the small radical with shift including every
selected macro, their number per row at most \(2^{1/\sigma}\);
no prior exact cutoff is required or credited twice.

The new direct upper changes two ingredients:

1. The positive numerical macro density for all these actual
selected labels is
\[
  D_\sigma(b)=\frac{\sum_{k=1}^{6}c_k(b/\sigma)}{b},
\]
with \(c_1=1\) above 1 and \(c_k'(t)=c_{k-1}(t-1)/(t-1)\)
for \(t>k\), \(c_k=0\) for \(t\le k\), \(k\ge2\).
This is ordinary reciprocal PNT and unordered convolution,
including the literal one-label density \(1/b\).
On a cell of width \(10^{-4}\) bound the numerator by its
upper recurrence at the right endpoint and denominator at
the left endpoint, exactly as in the parent density but through
all six ranks.

2. Instead of the very wasteful bound on the sieve gap by
\(1/\prod_{j=0}^{\lfloor s-1\rfloor-1}(s-1-j)\), compute the
actual Dickman upper function by the directed positive
recurrence \(u\rho(u)=\int_{u-1}^u \rho(t)dt\), \(\rho=1\)
on \([0,1]\). On step \(1/H\), \(H=100000\), let \(R_i\)
be an upper integer at scale \(10^{18}\) for \(\rho(i/H)\).
Monotonicity and left-endpoint integration give
\[
 R_i\le_{\rm defined}
  \min\left(R_{i-1},
  \left\lceil\frac{\sum_{h=i-H}^{i-1}R_h}{i}\right\rceil\right)
  \quad(i>H).
\]
Define \(R_i\) to equal the displayed minimum. Inductively
both arguments are valid upper bounds on the true value;
the recurrence's integral uses only preceding indices.
At non-grid \(s_j-1\) use the preceding grid index. This
bounds the exact classical sieve difference
\(s_j(F_{\rm lin}-f_{\rm lin})=2e^{\gamma_E}\rho(s_j-1)\)
and replaces the factorial approximation in their formula (5).
Thus the complete per-cell arithmetic bill is
\[
 \frac{2}{\sigma}\,(\Delta b)D_\sigma^U
       \sum_{j=0}^{3}J_j^U(l,h)\frac{\rho^U(s_j-1)}{s_j}.
\]
All four \(J_j^U\) are the rational endpoints in the cited proof.
No arithmetic signed prime-pair cancellation is attributed
to the ordinary Dickman recurrence. The sharper bound is
an improvement of an actual linear-sieve error estimate.

The exact integer replay
[director](../scripts/direct-low-macro-cubic-dickman-20270101.js)
uses positive upward rounding at scale \(10^{18}\), reciprocal
density recurrence mesh \(10^{-5}\), Dickman mesh \(10^{-5}\),
and macro angular mesh \(10^{-4}\). For the complete sector
\(0<\log_N Q\le B\) the receipt is:
\[
\begin{array}{c|r|r|r|r}
B &\text{macro mass}&\text{sieve bill}&\text{reference tail}&\text{total upper}\\\hline
.190&1785256962147748412&467298647397730&18033372&467298665431102\\
.200&1902293780413694810&816513194630917&19677722&816513214308639\\
.220&2136366594075404166&2433608522192937&23160275&2433608545353212\\
.240&2370411541513495135&7003455381839286&384938627&7003455766777913\\
.260&2604446229837229998&19458431022604535&443402194&19458431466006729\\
.280&2838475287104824266&51989245808750007&506204789&51989246314954796\\
.300&3072498436522879741&133116443645486270&7700216868&133116451345703138
\end{array}
\]
In particular the full nonzero macro total \(\le .240\) has
absolute raw long error \(<.007003456\), and \(\le .280\)
has \(<.051989247\). All displayed bounds are nested, not
additive to earlier one/two/three-label estimates. The
smooth-only class is separate; the independent high-total
macro class \(>.860\) is disjoint. This leaves the entire
middle macro-total sector (.300,.860] unbounded in bulk,
apart from separately proved actual factorable subtractions.
No Goldbach conclusion follows from these absolute bills.
