# One-sided actual intermediate cubic bound by high macro rank and the largest true prime switch

GPT and ZL. January 1, 2027, Round 35.
This bounds a new **one-sided** class in the original cubic
prime–triple discrepancy, with no largest-prime ceiling or
factorability requirement on the selected modulus. It does not
claim a two-sided cancellation or Goldbach proof.

Use the [true localized raw prime progression](../papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md),
\(M=\mathfrak S(N)N\int W/L^2\), \(L=\log N\), central
\(W\ge0\), \(f(t)=-1+3t^2-2t^3\), \(g_\eta=f(t)\tau_0((1-t)/\eta)\).
For each squarefree numerical modulus \(d\), let
\(\sigma=.048\),
\[
 Q=\prod_{p\mid d,\ p>N^\sigma}p,\qquad b=\log_N Q,\qquad k=\omega(Q).
\]
Retain the original long cutoff \(D_N<d\le N^{1-\eta}\) and
target-unit condition. Write \({\cal A}_\eta(S)\) for the original
normalized raw discrepancy restricted to a numerical modulus
class \(S\).

We obtain these strict upper bounds (ordered limsup as always):
\[
\begin{array}{c|r}
 \text{class, always }b\le.860&\limsup {\cal A}_\eta(S)<\\\hline
 k\ge10&.000609409\\
 k\ge12&.000000352\\
 k\text{ even},\ k\ge8&.013643420\\
 k\text{ odd},\ k\ge9&.233164648\\
 k\text{ odd},\ k\ge11&.000584026\\
 k\text{ even},\ k\ge10&.000025384
\end{array}                                                        \tag{1}
\]
All these classes automatically have \(b>.300\).
Each upper is also valid after **any further numerical
macro-divisor-only subset restriction**. Thus, for instance, the
even-\(k\ge8\) plus odd-\(k\ge11\) union has upper
\(.014227446\), and these classes can be taken outside the
already charged [nested-ceiling intermediate class](fixed-even-localized-cubic-nested-ceiling-intermediate-macro-subtraction-20270101.md)
without assuming its complement has the same signed error.
The high endpoint \(b>.860\) and low endpoint \(b\le.300\)
are disjoint as written. The remaining low macro ranks still need
a genuine signed bulk estimate.

## 1. A general true-prime upper switch valid for all short and long cofactors

For any fixed \(r\) with \((r,N)=1\) and \(r\le N^{1-\sigma}\),
consider the actual two primes
\[
 q,\qquad p=N-rq
\]
on the central weighted interval, and \(q>N^\sigma\).
Set \(X=N/r\), \(\beta=\log_N X\), so \(\beta\ge\sigma\).
We use **\(q\) as the genuine prime source**, not \(p\) as a
prime source modulo \(r\). For a fixed arbitrarily small
\(\epsilon>0\), upper-sieve the second prime condition
on the actual sequence of primes \(q\asymp_W X\), with
sieve floor and level \(z=D=X^{1/2-\epsilon}\), \(s=1\).
The real prime \(p\asymp_W N\) survives this sieve.

For a sieve prime \(\ell\), the conditional excluded density
is \(1/(\ell-1)\) when \(\ell\nmid rN\), and zero otherwise.
If \(\ell\mid r\), the target \(p=N-rq\) is a unit
at \(\ell\); if \(\ell\mid N\), \(q\) is a unit at the
sieve primes, since \(q\gg_W X>z\). The original even target
and odd cofactor ensure no extra root at 2. Thus the nominal
Euler survival is
\[
 (1+o(1))\frac{\mathfrak S(N)e^{-\gamma_E}}{\log z}
 \prod_{\substack{\ell\mid r\\\ell\le z}}
          \frac{\ell-1}{\ell-2}.
\]
The uniform Mertens correction is justified exactly as in the
[earlier giant-modulus switch](fixed-even-localized-cubic-giant-modulus-unrestricted-companion-switch-20270101.md);
omitted target primes larger than \(z\) have negligible
reciprocal mass, since \(\log z\gg_\sigma L\).
Since \(F_{\rm lin}(1)=2e^{\gamma_E}\) and the true prime
\(q\)-source main is \(X\int W/\log X\), the normalized
upper sieve main is
\[
 \boxed{\ \frac{4+o(1)}{\beta^2 r}
      \prod_{\ell\mid r}\frac{\ell-1}{\ell-2}\ }                 \tag{2}
\]
after \(\epsilon\downarrow0\) in the ordered limit.
Before taking \(\epsilon\downarrow0\), the 4 is
\(2/(1/2-\epsilon)\).

Crucially no distribution hypothesis for the large modulus
\(r\) was used. The actual numerical sieve moduli are
\(d_0\le X^{1/2-\epsilon}\), with varying reduced class
\(N\bar r\bmod d_0\). Ordinary BV at the \(q\)-scale \(X\)
has the maximum over all reduced classes, so for **each
fixed \(r\)** its summed remainder is \(O_A(X L^{-A})\),
uniformly for \(\beta\ge\sigma\); the weight \(W(1-q/X)\)
has bounded variation. Summing this error over all
\(r\le N^{1-\sigma}\) costs only \(N\sum_r1/r\,L^{-A}\),
hence \(o(M)\). Restricting the real prime source to
further intervals or multiplying it by fixed bounded
profile weights preserves this estimate by maximal-prefix
BV. The finite rank and subset multiplicities used below
are bounded solely in terms of \(\sigma\), not \(N\).
This is a rigorous uniform switch even when \(r>N^{1/2}\).
For a giant prime \(q\) alone, it improves the former
\(2/((1/2-u)r)\) price to \(4/((1-u)^2r)\) with
\(u=\log_N r\), and remains finite at the balanced endpoint.

## 2. Exact actual cubic signs with selected high macro rank

Open the **complete** raw cubic sum for the selected macro
mask \(S\), on each actual source row \(m=N-p\). For any real
selected macro divisor \(Q\mid m\), all other divisor labels
at most \(N^\sigma\) are precisely the small radical \(K_0\)
of \(m\). The complete contribution is
\[
 \mu(Q)\sum_{e\mid K_0}\mu(e)
             f\bigl(\log Q/\log m+\log e/\log m\bigr).
                                                                    \tag{3}
\]
As in the earlier full macro proof, this complete score
is zero if \(K_0\) has four or more distinct labels, and
for \(j=0,1,2,3\) labels its unnegated translated values are
\[
 f(b_m),\quad
 f(b_m)-f(b_m+x),\quad
 6xy(1-2b_m-x-y),\quad 12xyz,                                  \tag{4}
\]
where \(b_m=\log Q/\log m\) and \(x,y,z\) are actual small prime
angles in \(m\). The original short error with this numeric
macro-only mask is \(o(M)\) by ordinary BV, even if the mask
is further restricted. Thus the original long discrepancy
equals the complete physical-cutoff actual score minus
the complete physical-cutoff reference, up to \(o(M)\).
Replace the actual \(g_\eta\) by its cubic \(f\) in (3).
As proved in the [full macro endpoint](fixed-even-localized-cubic-high-total-macro-unrestricted-rank-switch-20270101.md),
complementing the small radical includes exactly the shift
\(1-b_m-\log K_0/\log m\) in the quadratic reflected seam.
The number of selected macro subsets per row is at most
\(2^{\lfloor1/\sigma\rfloor}\). The damped Fourier/Henriot
estimate therefore pays \(O_{\sigma,W,\tau_0}(\eta)M\),
on raw integers even before restoring squarefreeness.
There is no rank-positive assumption on the actual remainder.

For fixed selected macro rank \(k\), \(b_m\ge k\sigma+o(1)\).
The signs of the first two rows of (4) are nonpositive.
The sign \(\mu(Q)=(-1)^k\) therefore makes them harmful
(positive for the required upper) **only for odd k**.
The last row is positive only for even k. For the third
row bound its positive coefficient by \(6(1-2k\sigma)_+\)
when k even, and by 6 when k odd. More explicitly
the positive parts, divided and integrated over the genuine
unordered small-label reciprocal measure on \(x_i\le\sigma\),
are bounded by
\[
 w_{k,j}=\begin{cases}
 1-3(k\sigma)^2+2(k\sigma)^3,& k\text{ odd},j=0,\\
 \tfrac32\sigma,&k\text{ odd},j=1,\\
 3\sigma^2,&k\text{ odd},j=2,\\
 3\sigma^2(1-2k\sigma)_+,&k\text{ even},j=2,\\
 2\sigma^3,&k\text{ even},j=3,\\
 0,&\text{otherwise}.
 \end{cases}                                                       \tag{5}
\]
Here \(f'\le3/2\) on \([0,1]\), \(f\) is increasing, and
the true small angles plus \(b_m\) sum to at most one.
For \(k\ge11\) even the third row has no positive part.
The rank-parity zeroes in (5) are exact actual inequalities,
not assumed average independence or signed cancellation.

We may discard raw nonsquarefree \(m\) in the positive upper:
if a macro prime square divides m, the trivial actual count
is \(O(N^{1-\sigma})\) times bounded-rank divisor factors,
hence negligible. If a repeated small label occurs in a
nonzero (3), its absolute magnitude has a factor of that
label's logarithmic angle. By (2) applied to the largest
actual macro prime, with \(\beta\ge\sigma\), its reciprocal
power sum is \(O(1/L)\):
\(\sum_p\sum_{\nu\ge2}\log_N p/p^\nu=O(1/L)\).
The finitely many other angle-weighted small labels and
positive-exponent macro harmonic labels have bounded mass.
The largest actual macro prime is distinct from the
small repeated label. This pays the repeated small-factor
error without using a hard full-row squarefree assumption.
The same angle-weighted harmonic bound removes the extra
factor in (2) asymptotically for relevant small labels;
all macro labels exceed the fixed power \(N^\sigma\).
Actual target labels have vanishing relevant reciprocal
mass by the same earlier target-prime bound.

## 3. Numerical profile integral only after the genuine switch

Let \(K\) denote the **actual total macro rank of the row**
\(m\), not its selected rank \(k\); \(k\le K\le20\).
Choose its unique largest literal macro prime \(q\). On the
restored squarefree row with \(j\le3\) actual small labels,
\[
 \beta\ge \beta_{K,j}:=\max\{\sigma,(1-j\sigma)/K\}+o(1).
\]
Indeed the sum of all macro angles is at least
\(1-j\sigma+o(1)\), and their maximum is at least their
average. The rest of the macro factor product is in
the actual \(r=m/q\), of angular sum at most
\(1-\beta_{K,j}+o(1)\). Dropping the small-label angular
total from this constraint only increases the upper.
For any fixed actual row, at most \(\binom Kk\) macro
subsets have selected rank \(k\). This is an upper on
actual subsets, not an artificial independent label count.
The condition \(b\le.860\) implies \(k\le17\).

After the genuine switched prime upper (2), the remaining
numeric macro factors in \(r\), \(K-1\) of them unordered,
have the ordinary reciprocal measure with mass at total
\(\le A\):
\[
 C_{K-1}(A)=\int_{(K-1)\sigma}^{A}
        \frac{c_{K-1}(t/\sigma)}{t}\,dt ,
\]
zero when the upper endpoint is below the lower.
Here \(c_1=1\) on \((1,\infty)\) and
\(c_j'=c_{j-1}(\cdot-1)/(\cdot-1)\), zero below its rank
threshold, as in the complete macro proof.
The actual small-label measure is bounded by (5)
after dropping its total angle constraint. Hence a
genuine actual one-sided upper for any selected rank set
\({\cal K}\subseteq\{8,\ldots,17\}\) is
\[
 \sum_{K=\min{\cal K}}^{20}\sum_{j=0}^3
      \frac{4 C_{K-1}(1-\beta_{K,j})}{\beta_{K,j}^2}
       \sum_{\substack{k\in{\cal K}\\k\le K}}
            \binom Kk\,w_{k,j}.                               \tag{6}
\]
Each true source \(p\) was counted through its actual unique
largest prime switch before the ordinary numeric reciprocal
integrations; (6) is not a joint prime-model estimate.
In particular the arithmetic bound is unchanged upon
throwing away any of the actual selected macro subsets:
we upper-bounded their individual positive parts.

## 4. Bounded complete reference, independent of macro parity

The deterministic companion reference on a selected macro
angle \(b\le.860\) is the same distribution
\(\delta'_0+dv_\sigma\) used earlier, tested against
\(g_\eta(b+\cdot)\). It has no arbitrary dependence on
the actual prime row. Its limit on the complete polynomial
\(f_b\) is
\[
  \frac{e^{-\gamma_E}}{\sigma}
   \left(f(b)-\sigma f'(b)+\frac{\sigma^2}4f''(b)
                         +\frac{\sigma^3}{36}f'''(b)\right).
\]
This follows from the exact four smooth-companion moments
in the parent full macro proof. Its absolute value is
at most
\((.562/\sigma)(1+1.5\sigma+6\sigma^2/4+12\sigma^3/36)\).
The finite physical-cutoff reference differs by the tail
on \(t\ge1-b\) of \(f(b+t)dv_\sigma(t)\); its collar error
tends to zero by the quadratic vanishing, as before.
Here \(1-b\ge.14\), and
\(|f(1+w)|=3w^2+2w^3\) for \(w\ge0\).
Using \(\sup_{v\ge n}|\omega'(v)|\le1/n!\) for \(n\ge2\)
from the parent proof, the tail absolute magnitude is at
most
\[
  \frac1{\sigma}\sum_{n=2}^{\infty}
    \frac{3w_n^2+2w_n^3}{n!},\qquad
       w_n=((n+1)\sigma-.14)_+ <\infty .
\]
For \(n\ge10\), \(w_{n+1}/w_n<1.124\), so the divided
factorial terms have ratio below one half. Sum \(n=2,\ldots,9\)
and twice the \(n=10\) term: this is \(<.075\).
Consequently the complete deterministic test has absolute
value less than 13 throughout the selected angle range.
The whole signed reference after taking the absolute macro
harmonic mass is thus bounded by
\[
        13\sum_{k\in{\cal K}} C_k(.860).                        \tag{7}
\]
This reference calculation does not need or assert any
prime cancellation between macro subsets. For \(b<.5\)
the original short piece has been added back solely through
the genuine short BV step in §2, so no extra cutoff
reference is forgotten.

## 5. Directed replay and resulting actual upper

The [integer director](../scripts/direct-intermediate-high-macro-rank-switched-upper-20270101.js)
evaluates (5)--(7) using the positive c-recursion and
reciprocal density grid at \(10^{-4}\), with exact
rational endpoints, upper-rounded integrals at scale
\(10^{18}\), and an upward grid endpoint for every
\(1-\beta_{K,j}\). It gives the following integers:
\[
\begin{array}{c|r|r|r}
 {\cal K}&\text{actual positive upper}&\text{reference absolute upper}
                   &\text{sum}\\\hline
 \{10,\ldots,17\}&600668053386429&8740279939690&609408333326119\\
 \{12,\ldots,17\}&350007944347&1874329145&351882273492\\
 \text{even }\ge8&8776070815318804&4867349169507695&13643419984826499\\
 \text{odd }\ge9&232908579370815343&256068446672649&233164647817487992\\
 \text{odd }\ge11&583853636694729&171495856597&584025132551326\\
 \text{even }\ge10&16814416691703&8568784083093&25383200774796
\end{array}
\]
The table gives (1) with the same ordered limit and all
endpoint errors paid. Only upper, not absolute, conclusions
are claimed here. Since both (6) and (7) are positive bounds
on individual macro subsets on the relevant support, one
may remove any already priced modulus-only sector without
double counting. The possible deficits/signs on the genuine
low selected ranks are not resolved by this high-rank switch.

## 6. Further source-angle refinement (same sectors, not additive)

One may use the actual residual macro total \(y\) more efficiently
without any extra arithmetic premise. On a rectangular
numerical harmonic cell \(y\in[l,h]\) in (6), the true largest
prime has angle at least
\[
 \max(\beta_{K,j},1-h-j\sigma)+o(1),
\]
since the \(j\) actual small angles sum to at most \(j\sigma\).
Retain this improved denominator in (2) cell by cell, with
the same directed upper macro density and all previous genuine
score signs. The [fine-grid director](../scripts/direct-intermediate-high-macro-rank-switched-fine-grid-20270101.js)
does exactly this; the reference arithmetic is unchanged.
Its updated totals, again at scale \(10^{18}\), are
\[
\begin{array}{c|r|r|r}
{\cal K}&\text{actual positive upper}&\text{reference abs. upper}&\text{sum}\\\hline
\{10,\ldots,17\}&340046992251881&8740279939690&348787272191571\\
\{12,\ldots,17\}&224196540508&1874329145&226070869653\\
\text{even }\ge8&7041144915963184&4867349169507695&11908494085470879\\
\text{odd }\ge9&113597188201426175&256068446672649&113853256648098824\\
\text{odd }\ge11&324621101231351&171495856597&324792597087948\\
\text{even }\ge10&15425891033522&8568784083093&23994675116615
\end{array}
\]
Thus, for example, the even-\(k\ge8\) plus odd-\(k\ge11\)
union now has one-sided upper \(<.012233288\) on the same
genuine support when taken outside any already priced numerical
macro-only mask. The whole \(k\ge10\) class has upper
\(<.000348788\). No previous coarser bill is added.

The same source switch also removes the divergence in the independent
[giant-modulus full-companion bound](fixed-even-localized-cubic-giant-modulus-unrestricted-companion-switch-20270101.md).
In its exact computation replace \(2/(1/2-u)\) by
\(4/(1-u)^2\) from (2). For fixed \(0<a<1/2\)
the complete class containing a literal prime \(>N^{1-a}\)
then has signed bounds
\[
 -\left[4\left(\frac1{1-a}-1+2\log(1-a)+a\right)+3a^2\right]
 \ \le\ {\cal E}_{a}\ \le\
 4\left(\frac1{1-a}-1-4\log(1-a)-5a\right)-3a^2
\]
in the same ordered lower and upper limit senses as that
note. Integration uses its exact positive and negative rank
weights \(6u-5u^2\) and \(u^2\), and the identical deterministic
reference \(3a^2\). For example \(a=.2\) improves the upper
to \(<.450297\) and the negative magnitude to \(<.134852\).
The bound stays finite as \(a\uparrow1/2\); this is a price,
not a cancellation of the entire giant class.
