# Nested-ceiling subtraction of genuine intermediate macro masses

GPT and ZL. January 1, 2027, Round 35.
This uses two **different smooth ceilings** on the same actual
raw coefficient and subtracts the low-mass intersection exactly.
It bounds a new complete class of original intermediate macro
moduli through the original upper cutoff, including moduli far
above available factorable levels. It is not a Goldbach proof,
and no same-row prime-label independence is assumed.

Keep the [localized cubic raw prime discrepancy](../papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md)
notation, central \(W\), \(M=\mathfrak S(N)N\int W/L^2\),
\(f(t)=-1+3t^2-2t^3\), \(g_\eta=f(t)\tau_0((1-t)/\eta)\),
\(D_N=N^{1/2}/L^C\), and \(dR_{d,N}(v)\), the actual reduced
prime-progression measure minus its usual reference. Use the
original small ceiling \(\sigma=.048\), and put \(B=.300\).

For each squarefree modulus \(d\), define its two actual
logarithmic macro totals
\[
 b(d)=\sum_{p\mid d,\ p>N^\sigma}\log_N p,\qquad
 c_\lambda(d)=\sum_{p\mid d,\ p>N^\lambda}\log_N p
 \quad (\lambda>\sigma).
\]
For fixed chosen \(\lambda,c_*\ge0\), let \(A_{\lambda,c_*}\)
be precisely the set of actual numerical moduli
\[
 b(d)>B,\qquad c_\lambda(d)\le c_* .
\]
Define \({\cal A}_\eta(S)\) to be the original normalized raw
long discrepancy restricted to a modulus-only subset \(S\)
of its support, including the original \((d,N)=1\) and the
original \(d\le N^{1-\eta}\).
Then the following complete ordered upper bounds hold:
\[
\begin{array}{c|c|r}
\lambda&c_*&
\limsup_{\eta\downarrow0}\limsup_{N\to\infty,\;2\mid N}
 |{\cal A}_\eta(A_{\lambda,c_*})| \text{ is less than}\\\hline
.055&0&.000002161\\
.060&0&.000024908\\
.064&0&.000117550\\
.072&0&.001442557\\
.080&0&.008189966\\
.090&0&.040495636\\
.100&0&.150064125\\
.055&.120&.001398033\\
.055&.150&.008304249\\
.055&.180&.048482904\\
.060&.120&.005637192\\
.060&.150&.026601641\\
.064&.120&.009903322\\
.068&.120&.019856617\\
.072&.100&.013591772\\
.080&.100&.034647986
\end{array}                                                        \tag{1}
\]
When \(c_*=0\), this is the **entire** original macro mass above
.300 on \(P^+(d)\le N^\lambda\). For \(c_*>0\), it admits
one or more genuinely larger marks of combined exponent
at most \(c_*\), and arbitrarily many other small/medium
factors. For example \((\lambda,c_*)=(.060,.150)\)
includes any selected original macro total above .300
with up to two prime factors above \(N^{.060}\) of combined
angle at most .150 and all other factors at most \(N^{.060}\).
The moduli covered extend all the way to their original
upper cutoff; there is no cap .528 or .6 on their total size.
These are alternatives with overlapping supports, not
independent charges.

## 1. Exact subtraction identity on numerical modulus sets

There is no physical partition assumption. The identity of
raw signed progression sums is the elementary exact equality
\[
 {\cal A}_\eta(A_{\lambda,c_*})
   ={\cal A}_\eta(c_\lambda\le c_*)
     -{\cal A}_\eta(b\le B,\ c_\lambda\le c_*).                    \tag{2}
\]
The first summand uses ceiling \(\lambda\).
Write the selected coarse macro divisor \(H\) of \(d\) as the
product of primes \(>N^\lambda\). In the second summand, use
ceiling \(\sigma\), and write the actual selected original
macro divisor \(Q=H T\), where \(T\) consists of primes in
\((N^\sigma,N^\lambda]\). All other numerical companions
are unrestricted below the then-current ceiling. The two
representations arise from the actual prime factorization:
no change is made in \(\mu(d)\), the original cutoff, the
true prime source, or the reference of either summand.
Thus (2) is a genuine subtraction of two already priced
arithmetic classes, not the claim that the arbitrary
intermediate restriction by itself is a factorable weight.

## 2. The fixed macro-band arithmetic estimate used twice

For reference, let the small ceiling be \(z=N^\zeta\), and
the selected macro divisor have actual angle in \([l,h]\).
For both applications below this selected macro mask is
modulus-only and independent of the numerical small
companion. The [full translated cubic proof](../papers/gpt-zl-complete-long-multimacro-cubic-bound-20270101/README.md)
therefore applies, with its full ordered-limit endpoint
and deterministic reference matching, to **any such
numerically restricted set of macro labels**. Its essential
ingredients are recalled to fix the scope:

On each actual source row \(m=N-p\), condition on a selected
macro divisor \(Q\mid m\), not necessarily the entire macro
part of \(m\). All small companion divisors are opened on
the genuine small radical \(K\) of \(m\). The translated
cubic difference in \(K\) vanishes identically if it has
four or more distinct labels; otherwise use the actual
four rank magnitudes. Their signs remain the prescribed
ones here since \(h\le.300\) and \(\zeta\le.100\), with
\(\zeta+h<1\) and \(1-2h-2\zeta>0\) on all numerical
cases in (1). Apply the genuine upper and lower linear
sieve to each nonnegative magnitude after fixing the
actual selected macro and small labels. Take
\(\Theta=.4992\) and sieve parameter
\[
 s_j=(\Theta-h)/\zeta-j,\qquad j=0,1,2,3.
\]
All the parameter choices here have \(s_j>1\). The combined
numerical modulus \(Q\,q_1\cdots q_j\,d_0\) is at most
\(N^\Theta\), so ordinary divisor-power-weighted BV pays
the actual errors. The macro part of that modulus is forced,
and only a bounded-divisor-power number of selected
small sets can occur. Restricting the macro mask cannot
enlarge this cost. No conditioning on rough prime
correlations is performed.

The nominal signed four-rank density is the exact
translated Euler mean. The actual prime-source score
after its positive sieve upper and lower estimates differs
from that density by a quantity bounded by the prescribed
sieve function difference. The original smooth upper
endpoint is restored by complementing inside the actual
small radical, with the selected macro angle included in
the reflected bump's shift; at most \(2^{1/\zeta}\) actual
macro subsets per row. The genuine physical error is
\(O_{\zeta,W,\tau_0}(\eta)M\), by the same damped Fourier and
corrected Henriot bound, independently of the macro mask.
The deterministic scaled companion reference is
\(\delta'_0+dv_\zeta\), \(v_\zeta(t)=\omega(t/\zeta)/\zeta\)
for \(t\ge\zeta\), zero below. Its translated initial
derivative \(-f'(b_Q)\) is included. In all our applications
the short cutoff \(1/2-b_Q\) is \(>\zeta\); hence the parent
reference-tail calculation holds without change.

For explicit receipts define
\[
 J_0=1-3l^2+2l^3,\ 
 J_1=6h(1-h)\zeta+\tfrac32(1-2l)\zeta^2-\tfrac23\zeta^3,\ 
 J_2=3\zeta^2(1-2l-\zeta),\ J_3=2\zeta^3
\]
and \(n_0=\lfloor(1-h)/\zeta\rfloor\),
\(t=h+\zeta(n_0+1)\). An absolute upper price per unit of
numeric reciprocal macro harmonic mass is
\[
 U_\zeta(l,h)=\frac2\zeta\sum_{j=0}^3
       J_j\frac{\rho(s_j-1)}{s_j}
       +\frac2\zeta\frac{3t^2+2t^3}{n_0!}.                       \tag{3}
\]
This follows from \(s(F_{\rm lin}-f_{\rm lin})=2e^{\gamma_E}
\rho(s-1)\) and the deterministic Buchstab derivative tail.
When \(l=h=0\), it is the original full unshifted smooth
bound with the improved Dickman recurrence in the
[low-macro extension](fixed-even-complete-low-macro-cubic-directed-dickman-extension-20270101.md).
All \(n_0\) in the displayed cases obey the parent factorial
tail ratio condition \(2(n_0+2)^3<(n_0+1)^4\).
The harmonic mass multiplies (3) only after the
actual arithmetic sieve and reference estimates.
This is not a substitute for arithmetic independence.

## 3. Separate coarse and medium reciprocal masses

Put
\[
  L_H=\begin{cases}\log(c_*/\lambda),&c_*\ge\lambda,\\0,&c_*=0,\end{cases}
 \qquad L_T=\log(\lambda/\sigma).
\]
For \(j\) coarse macro labels in \(H\), the ordinary numeric
harmonic mass is bounded by \(L_H^j/j!\), with the product
cutoff dropped in this positive bound. For \(k\) actual
medium labels in \(T\), the corresponding bound is
\(L_T^k/k!\). The two numeric label ranges are disjoint.
These estimates follow immediately from reciprocal PNT in
fixed positive exponent intervals and unordered distinct
prime labels; the omitted target and repeated-label terms
vanish, as in the parent macro proof.

For \(j=0\) define \(l_H=h_H=0\); for \(j>0\) put
\(l_H=j\lambda\), \(h_H=c_*\).
An upper for the first arithmetic summand of (2) is thus
\[
 E_{\rm coarse}
   =\sum_{0\le j\le\lfloor c_*/\lambda\rfloor}
       \frac{L_H^j}{j!}U_\lambda(l_H,h_H).                       \tag{4}
\]
For the second summand use ceiling \(\sigma\) and original
macro angle bounds
\[
 l=l_H+k\sigma,\quad h=\min(B,h_H+k\lambda).
\]
The coarse cutoff \(c_\lambda\le c_*\) is part of this actual
macro label mask, not an extra assumption on the small
companion. The absolute upper is
\[
 E_{\rm intersection}
  =\sum_{0\le j\le\lfloor c_*/\lambda\rfloor}
   \sum_{\substack{k\ge0\\l_H+k\sigma\le B}}
      \frac{L_H^jL_T^k}{j!\,k!}\,
      U_\sigma(l_H+k\sigma,\min(B,h_H+k\lambda)).                 \tag{5}
\]
Both equations are finite harmonic upper estimates for
genuine arithmetic errors after the original prime BV
and rank-specific sieve, with each fixed macro band
reference included. Equations (2)--(5) give (1).
This prices the entire original intermediate-mass class
with many medium marks as one object; in particular it
does not sum hypothetical exact cancellations on isolated
prefix products.

## 4. Directed receipt and disjoint use with the high endpoint

The [exact director](../scripts/direct-nested-ceiling-cubic-subtraction-20270101.js)
uses the positive Dickman recurrence with mesh \(10^{-5}\)
from the preceding low-macro proof, at scale \(10^{18}\).
For each positive rational ratio \(x\ge1\), it uses the
rational upper logarithm with \(v=(x-1)/(x+1)\):
\[
 \log x\le2\sum_{j=0}^{39}\frac{v^{2j+1}}{2j+1}
               +\frac{2v^{81}}{81(1-v^2)}.
\]
Every term of (4),(5) is evaluated rationally and rounded
up at the same scale. Its upper integer receipts for the
two bills and their sum are:
\[
\begin{array}{c|c|r|r|r}
\lambda&c_*&E_{\rm coarse}&E_{\rm intersection}&\text{sum}\\\hline
.055&0&1372777901575&787290616585&2160068518160\\
.060&0&15074352974274&9832842327360&24907195301634\\
.064&0&72992992951298&44556132416495&117549125367793\\
.072&0&876206445205878&566349606206060&1442556051411938\\
.080&0&5498145006552224&2691820155966392&8189965162518616\\
.090&0&29434418109062621&11061217168789954&40495635277852575\\
.100&0&99838997459908269&50225126917920261&150064124377828530\\
.055&.120&854019816931027&544012470331361&1398032287262388\\
.055&.150&5093902183830061&3210345885551933&8304248069381994\\
.055&.180&29254148285150541&19228755202584144&48482903487734685\\
.060&.120&3478330631251165&2158860924994300&5637191556245465\\
.060&.150&17604988342432862&8996651843937110&26601640186369972\\
.064&.120&6620719896669119&3282601359599600&9903321256268719\\
.068&.120&14071970184159912&5784646099279039&19856616283438951\\
.072&.100&9467966708999241&4123804679446300&13591771388445541\\
.080&.100&25920105943958517&8727879397552135&34647985341510652
\end{array}
\]

For disjoint use, choose **one** class \(A=A_{\lambda,c_*}\).
The previous low endpoint \(b\le.300\) is already disjoint.
The full high endpoint \(b>.860\) overlaps \(A\), so cannot
be charged again as a full signed discrepancy without an
audit. We can instead use the high endpoint only on \(A^c\):
the [high-total-macro switch](fixed-even-localized-cubic-high-total-macro-unrestricted-rank-switch-20270101.md)
bounded its actual score by the triangle inequality over
true selected macros and positive upper sieve on the
complementary cofactor. Therefore the same actual absolute
upper holds upon omitting any actual selected macro-only
subset \(A\). In the deterministic reference, the high
switch used a signed macro Dickman transform, so the removed
macro subset must be paid separately. On \(b>.860\) its
translated deterministic companion test has absolute
height below 5, as proved in §4 of that high-switch note.
If additionally \(c_\lambda\le c_*\), the number of medium
labels must be at least
\[
  K=\left\lfloor\frac{.860-c_*}{\lambda}\right\rfloor+1.
\]
Hence the absolute reciprocal mass of this removed macro
subset is bounded by
\[
  \max(1,c_*/\lambda)\frac{L_T^K}{K!}
             \frac1{1-L_T/(K+1)}.
\]
The factor \(\max(1,c_*/\lambda)\) is just
\(\exp(L_H)\), and the remaining factor the elementary
positive exponential tail of unordered medium labels;
no signed density is presumed after the restriction.
Multiplying by 5 bounds the deterministic reference
change. The director's last two outputs give \(K\) and
this extra reference charge at scale \(10^{18}\).
For instance at \((.064,.120)\) the charge is
\(<6.5\cdot10^{-15}\); at \((.080,0)\) it is
\(<8.1\cdot10^{-11}\). The same bound suffices for any
stricter high threshold from the high-switch note because
the medium label requirement can only increase.
Thus one can partition the full raw discrepancy into
\(b\le.300\), \(A\), \(b>.860\) outside \(A\), and
\(.300<b\le.860\) outside \(A\), without double credit.
The last sector still has no bulk sign estimate.
