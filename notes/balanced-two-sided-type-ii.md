# A two-sided Type II reduction for the fixed-target balanced variance

GPT and ZL · Research note

The [one-sided Type I removal](balanced-type-i-cofactor-removal.md) can be repeated on the reflected prime **after** the first removal, but not by applying a prime-progression theorem directly to a product of two residuals. The cofactor's remaining Vaughan term has zero main term in the short unit progressions used by the reflected Type I sum. This gives a four-slot correlation as the remaining balanced problem. No bound at the Goldbach threshold is proved.

Use the preceding note's central weights and true prime labels $N^{1/3}<r\le N^{1/2-\epsilon}$, with $(r,N)=1$, $X=N/r$ and $m=N-rk$. Let $Y=N^\xi$ with $4\xi<\epsilon$ and $4\xi<1/2$. On each central interval define the Vaughan Type II term
~~~math
R(n)=\sum_{\substack{d j=n\\d>Y}}
             \mu(d)\sum_{\substack{e\mid j\\e>Y}}\Lambda(e).
~~~
In this formula $j>Y$ automatically for any nonzero summand. The identity in the preceding note gives $\Lambda(n)=T(n)+R(n)$ there, with
$T=\mu_{\le Y}*\log-\mu_{\le Y}*\Lambda_{\le Y}*1$.

## 1. The residual has zero short-progression main term

For a short modulus $a\le Y^2$ with $(a,N)=1$, let $b$ be any reduced class modulo $a$. With $(n,N)=1$ imposed, and endpoints in the central interval of size $X$, the sum of $R(n)$ over $n\equiv b\bmod a$ has zero main term in the maximal Bombieri–Vinogradov norm summed over $a$. More precisely, for any fixed divisor-power weight the sum of the maximal discrepancies is $O_M(XL^{-M})$ for every fixed $M$. The estimate is uniform in the row $r$ and the choices of reduced classes.

For $\Lambda(n)$ the usual maximal Bombieri–Vinogradov theorem applies at scale $X$, since $a\le Y^2<X^{1/2-\varepsilon'}$ for some fixed $\varepsilon'>0$. The restriction $(n,N)=1$ on $\Lambda$ removes only prime powers of divisors of $N$, costing polynomially logarithmic totals even before taking interval differences. Its reduced-class main term is the interval length divided by $\varphi(a)$.

For $\mu_{\le Y}*\log$, write $n=dj$, so $(d,aN)=1$, and count $j$ in its class with $(j,N)=1$ by Möbius summation. The mean density of $j$ is $1/(a A(N))$. At each integration point $x$ the resulting density of the convolution is
~~~math
 \frac{\log x\,S_0(aN)-S_1(aN)}{a A(N)},\qquad
 S_i(M)=\sum_{\substack{d\le Y\\(d,M)=1}}\frac{\mu(d)(\log d)^i}{d}.
~~~
For $\mu_{\le Y}*\Lambda_{\le Y}*1$, the same count with $n=dej$ gives density $S_0(aN)\sum_{e\le Y,(e,aN)=1}\Lambda(e)/e$ divided by $a A(N)$. It is the product of the two harmonic sums even if $d,e$ share a factor; the denominator is the integer product $de$.

The two harmonic evaluations uniformly for $M=aN$ are
~~~math
S_0(M)=O_A(L^{-A}),\qquad S_1(M)=-A(M)+O_A(L^{-A}),
 \qquad A(M)=\prod_{\ell\mid M}(1-1/\ell)^{-1}.
~~~
To justify uniformity, use $\mu 1_{(\cdot,M)=1}=\mu*1_{\{P(n)\subseteq P(M)\}}$, where $P(n)$ denotes the set of prime factors. Split the smooth convolution variable at $\sqrt Y$. Its harmonic tail, including one log weight, is smaller than every power of $L^{-1}$ by Rankin with exponent $1/(2\log L)$: the associated Euler product is bounded by a fixed power of $L$, since primes $\le L^2$ are handled by the prime harmonic sum and at most $O(L)$ larger primes can divide $M$. A log weight uses half the same Rankin exponent again. On the other side of the split use the classical zero-free-region prime number theorem for the Möbius sum, and partial summation, so that the unrestricted two harmonic limits are $0$ and $-(1/\zeta)'(1)=-1$, with arbitrary logarithmic savings at arguments $\ge\sqrt Y$. This proves the evaluations.

As $(a,N)=1$, $A(aN)/(a A(N))=1/\varphi(a)$. Thus the main term for $T$ equals that for $\Lambda$ while the second convolution has negligible main term. The errors from the integer counts and partial summation are bounded by $\tau(N)L^{O(1)}Y^2$ per modulus. Summed with the divisor weights over $a\le Y^2$, they are $N^{4\xi+o(1)}=o(XL^{-M})$. The divisor weights on the prime progression errors are absorbed by interpolation with the trivial progression bound and fixed divisor moments, as in the preceding note. The same estimates hold against smooth or bounded-variation test weights with fixed log-power norms by partial summation. This proves the zero-main-term assertion.

## 2. Apply this directly to both reflected subtractions

The preceding note replaces the genuine cofactor prime in the centered row by $R(k)/\log k$, using the predictor $\widehat M_Q(m)$ there. Now write $F(m)=w(m/N)\Lambda(m)/\log m$ up to prime powers. At most $O(\sqrt N\,L)$ prime powers can arise in a row, each with $N^{o(1)}$ coefficient, so on $r\le N^{1/2-\epsilon}$ their weighted row norm is negligible.

For reflected $T(m)$, every short divisor $a$ of $m$ has $(a,N)=1$, since $(k,N)=(r,N)=1$. It imposes the unit condition $k\equiv N\bar r\bmod a$, as $r>Y^2$. Its smooth long factor, the radial weights, and the two logarithmic divisions have bounded variation in the central range. The assertion in §1 makes this whole row contribution $O_M((N/r)L^{-M})$, uniformly.

For the predictor term, expand $c_u(m)=\sum_{a\mid (u,m)}a\mu(u/a)$ in the polylogarithmic modulus sum defining $\widehat M_Q$. Every resulting divisor condition is again a **unit** progression for $k$, not a nonreduced residue of the cofactor. The number and size of the extra weights are only polynomial in $L$, so the same zero-main-term bound applies. Squaring both deletions and summing with weights $r$ gives $o(H^2)$.

Consequently the actual balanced far variance, by the original near-strip reduction and the endpoint limiting procedure in the preceding note, can be computed from the row sums
~~~math
 \sum_{\substack{k\\(k,N)=1}}
  v(rk/N) w((N-rk)/N)\,
  \frac{R(k)R(N-rk)}{\log k\,\log(N-rk)}
~~~
on the displayed truncated balanced sector. In expanded form the variables satisfy $r d j+u v=N$ with all four slots $d,j,u,v>Y$; the two Möbius-signed slots and the exact shared true prime $r$ remain. This is the joint bilinear estimate still to be controlled.

## Independent and asymmetric cutoffs

The preceding equal cutoffs are not necessary. In the cofactor Vaughan identity take small-factor cutoffs $V_k=N^{\nu_k}$ for the Möbius factor and $U_k=N^{\upsilon_k}$ for the von Mangoldt factor; the initial cofactor-Type-I removal needs $\nu_k+\upsilon_k<\epsilon/2$. In the reflected identity take $V_p=N^{\nu_p}$ and $U_p=N^{\upsilon_p}$. These exponents can be chosen independently subject to
~~~math
\nu_p+\upsilon_p<\tfrac14,\qquad
\nu_k+\upsilon_k+\nu_p+\upsilon_p<\tfrac12,
\qquad
\nu_k,\upsilon_k,\nu_p,\upsilon_p>0.
~~~
In fact the reflected short modulus is at most $V_pU_p$, whereas the cofactor prime progression scale is $X\gg N^{1/2}$, and the total CRT rounding in §1 is at most $N^{o(1)} V_kU_k V_pU_p$. The harmonic Möbius proof uses $\sqrt{V_k}$ for its Rankin split and is otherwise unchanged. The large terms now have $d>V_k,j>U_k,u>V_p,v>U_p$. In particular the reflected signed slot $u$ can be forced past $N^{1/4-\gamma}$ for any fixed $\gamma>0$ by taking $\upsilon_p$ small enough; equal reflected cutoffs can both approach $N^{1/8}$. These are genuine restrictions on the residue sum, not a larger coefficient or sieve level.

The [low-product cancellation](balanced-type-ii-low-product-cancellation.md) still works with the threshold $du\le (N/r)N^{-\rho}/(U_kU_p)$: the exact divisor expansions use $e\le U_k$ and $f\le U_p$, and their product is the rounding multiplicity. The [imbalanced-box removal](balanced-type-ii-imbalanced-boxes.md) uses $U U_p$ and $R D U_k$ in its two respective modulus conditions in place of $U Y$ and $R D Y$.


## Row-dependent and independent cutoffs on the two sides

The unselected physical row admits a wider choice of Vaughan cutoffs than a single common fixed power. Set $L=\log N$, fix $0<b<\epsilon/4$, and allow the left and right cutoffs to be picked separately on each genuine row:
~~~math
              \exp((\log L)^3)\le Y_r,Z_r\le N^b .
~~~
For the cutoffs used in the following row, let $R_Y$ and $R_Z$ denote the same exact Vaughan residual with the respective truncations. Then
~~~math
 E_r(Y,Z)=\sum_{(k,N)=1}v(rk/N)w(m/N)
                  \frac{R_Y(k)R_Z(m)}{\log k\log m},
 \qquad m=N-rk .
~~~
If $C_r$ denotes the true prime-cofactor centered row with the common predictor of §2, then uniformly over the allowed rows and cutoffs in the weighted norm,
~~~math
             \sum_r r\sup_{Y,Z}|E_r(Y,Z)-C_r|^2=o(H^2).
~~~
The supremum is **inside** the row sum. This is a statement for the complete row, not for the same cutoffs after imposing a half of the factorization or a divisor selector.

Here are the uniformity details. In the two harmonic evaluations in §1, split the convolution in integers composed of primes of $M=aN$ at $\sqrt Y$. With exponent $1/(2\log L)$ the same Euler product costs at most a fixed power of $L$, uniformly for $a\le N^{2b}$: for primes up to $L^2$ use the prime harmonic bound with $p^{1/(2\log L)}\le e$, and for larger primes the sum is bounded using $O(L)$ possible prime factors of $M$. The harmonic tail above $\sqrt Y$, including one log weight by spending half the Rankin exponent, is therefore at most
~~~math
              L^{O(1)}\exp\big(-(\log Y)/(8\log L)\big).
~~~
For the small part the unexcluded harmonic Möbius sums have arguments at least $\sqrt Y$. The classical zero-free-region bound and partial summation used in §1 give errors bounded there by a fixed logarithmic power of the argument times $\exp(-c\sqrt{\log Y})$ for some absolute $c>0$. At the new lower endpoint both bounds, including the remaining Euler-product factors, are smaller than any fixed inverse power of $L$. Thus the zero-main-term short progression estimate remains valid with constants uniform in $Y$. Its integer counting errors are bounded in the same way with $N^b$ in place of the old common $Y$, and the maximal prime-progression term is independent of the cutoff. In particular the estimate summed over the moduli $a\le N^{2b}$ applies even when those moduli come from a different cutoff $Z$.

First apply the cofactor Type I estimate to $T_{Y_r}(k)/\log k$. The coefficient of any short divisibility label is allowed to depend on the row; the grouped bounds are uniform, and $rN^{2b}\le N^{1/2-\epsilon/2}$ by the strict choice of $b$. This compares $C_r$ with the centered row having $R_{Y_r}(k)$, with the same cutoff-independent predictor on the reflected side. Next subtract $T_{Z_r}(m)$ on the reflected side and remove that predictor on $R_{Y_r}(k)$ by the uniform short progression estimate. The residue class for each short label is still $N\bar r$ modulo that label, a reduced class by primitivity, and the divided logarithmic weights have uniform bounded variation. These arguments prove $o(H^2)$ for every choice of cutoffs by row, with a bound independent of those choices. Since for fixed $N$ only finitely many cutoff values change the weights, one can choose the pair maximizing the discrepancy separately at each row. This proves the asserted supremum estimate.

As a result one may compare or average whole-row residuals across cutoff scales, with arbitrary probability weights chosen by row, before trying to estimate the signed remainder. The same conclusion does not carry over termwise to a selected Type II block; in particular a fixed-power roughness mask is not justified by this result when either cutoff is below that power. This is a freedom in the representation of the unresolved full norm, not a new upper bound for it.


## A three-prime ceiling for the reflected long labels in the .41–.42 row band

On the genuine prime row band $N^{.41}\le r\le N^{.42}$, keep the full central row with $X=N/r$ and the same centered predictor. In the asymmetric notation above, one may use
~~~math
 V_k=N^{.002},\quad U_k=N^{.076},\qquad
 V_p=N^{.001},\quad U_p=N^{.288}.
~~~
The resulting four-slot row is still equivalent to the original centered row up to $o(H)$ in the weighted norm on this band. Moreover its reflected long von Mangoldt label can be taken to be a **genuine prime** $p>N^{.288}$, with at most three choices of this prime at any actual row point. Here the count concerns the marked long label, not the number of other prime factors of the physical integer.

To check the Type I removal, the first progression moduli are bounded by $rV_kU_k\le N^{.498}$. The proof in the cofactor Type I note uses a fixed reserve below $N^{1/2}$ for Bombieri–Vinogradov; on this band use reserve $.002$ rather than the convenient general reserve $\epsilon/2$. All its other error estimates remain valid: the primitive and predictor integer rounding is $N^{.078+o(1)}$ per row and $X\ge N^{.58}$, while the predictor truncation is bounded by its same absolutely convergent divisor tail. The short divisors are smaller than the true row modulus. This gives the left residual with the unmodified center.

On the reflected side the short modulus is $a\le V_pU_p=N^{.289}$. The prime-progression input is at scale $X$ on the left, hence with reserve $.001$ below $X^{1/2}$ since $X\ge N^{.58}$. The integer rounding in the mean calculation, after summing over those moduli, is at most $N^{.078+.289+o(1)}=N^{.367+o(1)}$. The zero-main-term calculation uses the actual harmonic cutoff $V_k=N^{.002}$, so it has arbitrary fixed logarithmic savings as in §1. The reflected short divisors and the Ramanujan expansion of the predictor impose the same reduced residue conditions as before. These checks justify the asymmetric row in the full weighted norm, without a theorem on primes in larger moduli.

Finally, consider a term whose reflected long label is a proper prime power $q=p^j>U_p$, $j\ge2$. If $q\mid m=N-rk$, there is one class for $k\bmod q$ when $(q,r)=1$, and none otherwise because $r\nmid N$. The number of proper prime powers up to $t$ is $O(\sqrt t\log t)$. By dyadic summation their reciprocal mass above $U_p$ is $O(U_p^{-1/2}\log N)$. The union over such $q$ therefore has at most
~~~math
               N^{o(1)}(X N^{-.144}+\sqrt N)
~~~
sites per row. Divisor multiplicities and the logarithmic weights at an actual site cost only $N^{o(1)}$. Both displayed terms save a fixed power against $X$, so the discarded absolute mass gives $o(H)$ in the weighted norm. In the remainder each distinct long prime consumes more than $.288$ of the size exponent of $m\le N$, and $4(.288)>1$. This excludes a fourth competing prime for the reflected long label. It does not bound the signed interaction of the remaining cases or the overall variance.


## Raise the right prime cutoff almost to the square root by averaging the true rows

In the same $.41$–$.42$ band, take $V_p=1$ and initially $U_0=N^{.288}$; the preceding argument permits these parameters, since its reflected short class now has modulus at most $U_0$. We can raise the reflected von Mangoldt cutoff to
~~~math
                       U_*=\sqrt N/(\log N)^B
~~~
for a sufficiently large fixed $B$, with an $o(H)$ change in weighted row norm. In particular the full unselected representation requires at most two reflected long genuine primes, and if there are two then their common remaining factor is at most $(\log N)^{2B}$. This uses a mean square over the actual least-prime rows of the **same** even target, not a progression estimate for an individual row beyond its square-root level.

Indeed the change in the right residual on central $m$ equals
~~~math
               \sum_{\substack{q\mid m\\U_0<q\le U_*}}\Lambda(q).
~~~
This follows either by $\mu*1=1_{\{1\}}$ or directly from the right Type I identity at $V_p=1$. The long proper powers here have negligible absolute row mass by the preceding proper-power estimate at $U_0$. Work on a row dyad $r\asymp R$, $X=N/R$, and a prime dyad $p\asymp P$ in the interval of change. Put $f(k)=1_{(k,N)=1}R_{V_k,U_k}(k)/\log k$, restricted to a common interval $k\asymp X$ containing the central supports. Write $S_J(p,a)=\sum_{k\in J,\ k\equiv a\bmod p}f(k)$ and let
~~~math
          E_J(p,a)=S_J(p,a)
                  -\frac{1}{p-1}\sum_{\substack{k\in J\\p\nmid k}} f(k)
                     \qquad (a\ne0\bmod p).
~~~
The primitive multiplicative large sieve at prime moduli, applied after character orthogonality, gives
~~~math
        \sum_{p\asymp P}\sum_{a\ne0\bmod p}|E_J(p,a)|^2
                    \ll \frac{P^2+X}{P}\sum_{k\in J}|f(k)|^2 .
~~~
For example the prime-modulus character large sieve here follows by the Gauss identity and the additive large sieve on the reduced fractions $a/p$, whose spacing is $\gg P^{-2}$. The principal character is removed in the definition of $E_J$.

The genuine target class is $a=N\bar r\bmod p$. Primes $p\mid N$ and the case $p=r$ contribute no genuine terms and are excluded. For fixed $p$ and $a$ the row condition puts $r$ in one residue class, occurring $O(1+R/P)$ times. This bound applies on both sides of $P=R$. Cauchy in $p$, with $\log p\ll\log N$, gives
~~~math
 \sum_{r\asymp R}\left|\sum_{p\asymp P}\log p\, E_J(p,N\bar r)\right|^2
    \ll (\log N)^2(1+R/P)(P^2+X)\sum_{k\in J}|f(k)|^2.
~~~
The same bound with a fixed additional logarithmic power holds for the squared rowwise supremum over interval endpoints: decompose each prefix into dyadic intervals from one binary partition on the enclosing $k$ range and use Cauchy; every level partitions that range. Partial summation then restores the common radial and divided logarithmic weight, which has bounded variation uniformly in the row. Since $|f(k)|\le\tau(k)$, the weighted row square relative to $N^2$ is bounded, up to a fixed power of $\log N$, by
~~~math
                 \frac{P^2}{N}+\frac1R+\frac{P}{X}+\frac1P .
~~~
The only term without a fixed power saving is $P^2/N\ll(\log N)^{-2B}$, so $B$ can absorb all logarithms including the sums over dyads.

For the principal term one may replace the restriction $p\nmid k$ by the full sum with an error $O(N^{o(1)}(X/p+1))$ before multiplication by $(p-1)^{-1}$. After summing the long $p$, this error saves a fixed power; the full sum has arbitrary inverse-log savings by the zero-main-term estimate of §1 at modulus $1$. This proves the claimed cutoff increase. All long proper-power labels can again be removed by the same absolute estimate.

The proof also permits a one-sided short divisor polynomial $W(k)$ of the rough-transfer note multiplying the left residual, with $W(m)=1$. Take its support at most $N^\eta$ for small fixed $\eta<.0005$. At the initial cutoff, the weighted Type I removal uses $rN^\eta V_kU_k\le N^{.498+\eta}$, and the weighted left short-progression lemma applies to the reflected level $N^{.288}$. The argument for it only requires the left Möbius cutoff $V_k$ to dominate the mask support, not the right cutoff $V_p=1$. After raising the right cutoff, the same character proof uses $f=W R_{V_k,U_k}/\log$ with $|f|\le\tau^2$ and the weighted left zero-main-term lemma at modulus $1$. The larger divisor moment costs only fixed log powers, absorbed by $B$. This one-sided polynomial statement does not insert a sharp mask into a previously completed sum.

For $V_p=1$ the retained right weight is zero at primes and is minus the sum of its long logarithmic labels at composite $m$. The old three-label case is absent in this new full-row representation. Its removal does not assert that the three-label part of the old representation was itself negligible.


## Remove the two-prime near-square case with a one-sided mask

Use the allowed one-sided polynomial $W(k)$ with fixed band parameter $A$ and small fixed exponent $\eta$, so its roughness cutoff is $z=N^\delta$ as in the [rough-transfer note](balanced-simultaneous-rough-transfer.md). Keep $V_p=1$. The two-long-prime case in the preceding near-square representation is $o(H)$ in the weighted norm, even in absolute value. Thus the equivalent full row may be written with **one genuine, uniquely determined right prime** $p>\sqrt N/(\log N)^B$ and no competing long label, the right weight being $-\log p/\log m$ at composite $m=p c$. The left weight remains the actual signed $W(k)R_{V_k,U_k}(k)/\log k$.

Here is the count for the discarded case. Write $m=c p q$ with $U_*<p<q$, so $c\le L^{2B}$, $p\le\sqrt{N/c}$, and $\log(pq)/\log m\le1$. Fix the primitive $c,p,r$. The prime $q$ lies in the class $N\overline{cp}\bmod r$, and within that progression the two affine forms are $q=q_0+rt$ and $k=k_0-cp\,t$. An enclosing interval of $t$ has length
~~~math
                       Z\asymp \frac{N}{cpr}
                         \gg \frac{N^{.08}}{L^{2B}}.
~~~
Upper-bound the sum of $W(k)|R_k(k)|/\log k$ over those $t$ for which $q$ is prime. This weight is at most $\tau(k)^2$ when $W(k)>0$, and zero otherwise. For the good $k$ at the rough cutoff, require both $k$ and $q$ to be $z$-rough. For a nonrough $k$ with $W(k)>0$, use its least-prime band $j$, the lower endpoint $y_j=N^{\delta/2^{j+1}}$, and a forced product $G$ of $2(A+j)+1$ distinct primes in its band. Require $k$ to be $y_j$-rough, retaining $z$-roughness on $q$. Dominate $\tau(k)^2$ by the short divisor sum in §4 of the rough-transfer note, with $h\le N^{.01}$ and fixed divisor power. Impose its combined label $D=[G,h]$, with $G=1$ in the good case. If $(D,cp)>1$ there is no primitive point; otherwise this fixes one progression of $t$ modulo $D$.

The two-root upper-bound count (4) of that note applies here with $Z$ instead of $X$, with an extra factor $\mathcal A(c)$ accounting for primes dividing $c$. Specifically, outside $Dcp$ both affine forms have a single root modulo an eligible prime, and the roots coincide exactly at primes dividing $N$, by $r k+cpq=N$. At primes dividing $c$ the unit value of $k$ removes its root, costing at most the factors $(1-1/\ell)^{-1}$ in $\mathcal A(c)$ relative to the two separate one-root products. The prime $p$ exceeds the sieve cutoffs; tests at primes of $D$ cost at most $\tau(D)$ as in (4). The same bandwise upper square or even Bonferroni products have rounding $N^{\eta+o(1)}$, absorbed by $Z/D$ since $D\le N^{.01+\eta}$. Thus the bound for a given $D$ is $\ll Z\mathfrak S(N)\mathcal A(c)\tau(D)/(D\log z\log y)$ with $y=z$ or $y=y_j$. The harmonic divisor estimate (5) and the factorial sum over $G$ in §4 now give, for fixed $A$, the weighted bound
~~~math
                \ll_A \frac{Z\mathfrak S(N)\mathcal A(c)}{L^2}.
~~~
Only the $k$ side needs the divisor-weight argument; primality of $q>U_*$ implies the required roughness on that side.

Finally
~~~math
 \sum_{U_*<p\le\sqrt N}\frac1p\ll_B\frac{\log L}{L},
 \qquad
 \sum_{c\le L^{2B}}\frac{\mathcal A(c)}c\ll_B 1+\log L .
~~~
The first follows by the ordinary prime upper bound on $O_B(1+\log L)$ dyads. For the second, expand $\mathcal A(c)=\sum_{d\mid c}\mu^2(d)/\varphi(d)$ and use convergence of the weighted harmonic divisor sum. Multiplying the estimates shows that the absolute mass of the double-label case per row is
~~~math
                  \ll_{A,B}
                  \frac{N\mathfrak S(N)}{r L^3}(1+\log L)^2
                         =o(H/r).
~~~
All long proper powers remain negligible with the polynomial mask by the same fixed divisor bounds as before. Summing the squared row errors with weight $r$ proves the assertion. A prime right argument already has zero residual identically. This new reduction does not estimate the fixed-$N$ signed correlation of the remaining unique-prime branch, and does not yet give the target variance bound.


## Two angular regions cancel after marking a left prime

Work in the unique-right-prime representation above, with the same one-sided polynomial $W(k)$ supported on divisibility labels $t\le N^\eta$, $\eta<.0005$. One may take the left cutoffs $V=N^{.002}$ and $U=N^{.005}$: the preceding initial and weighted removals only improve at this lower $U$. Mark a genuine left prime $q>U$ dividing $k$ and the genuine right prime $p>U_*$. Restrict to dyads $P,Q$ for $p,q$ where $p<m$ and $q<k$ by fixed power margins. For either of the two strict conditions below, the entire signed marked dyad contributes $o(H)$ in the weighted row norm:
~~~math
\begin{array}{ll}
\text{short product:}&
       P Q\, V N^\eta \le N^{.58-\rho},\\
\text{long reflected prime:}&
       N^{.42} Q\,V N^\eta \le P^{1/2}N^{-\rho},
\end{array}
~~~
where $\rho>0$ is fixed. The estimates have enough logarithmic margin to sum over dyads in either closed region. No estimate for the band between these conditions is inferred.

For the proof, the exact left contribution of $q$ is
~~~math
           -\log q \,1_{q\mid k}\sum_{\substack{d\mid k\\d\le V}}\mu(d).
~~~
This follows by taking complementary divisor terms in the full Möbius sum of $k/q>1$; $q>V$ so the short divisor sum is unchanged if $k$ is replaced by $k/q$. The right contribution is $-\log p\,1_{p\mid m}$ because $V_p=1$ and $m/p>1$. In taking either marked dyad one can temporarily allow all the right labels in it: the already bounded double-label mass remains negligible since the sum of absolute left marked weights is bounded by $\tau(k)\log k$, just as in the preceding upper sieve. Let $h=[d,t]$, where $t$ is one of the squarefree labels of $W$. As $q>V,N^\eta$ and $p$ is much larger than both $Q$ and $VN^\eta$ in the displayed regions, the true short system is $q h\mid k$, $p\mid m$. All nonzero terms are primitive and carry the original radial and divided logarithmic weights. They may be treated by partial summation on the actual interval.

For the short product region, count in the forced progression modulo $pqh$, retaining $(k,N)=1$. The integral has density $1/(pqh\mathcal A(N))$ for the admissible labels; the rounding per term costs $N^{o(1)}$. The number of $(p,q,d,t)$ has the required $P Q V N^\eta$ bound. For each fixed $t$ split $d=g d'$ with $g=(d,t)$, so that $g\mid t$, $(d',t)=1$, and $h=td'$. In the remaining signed main term the $d'$ sum is the harmonic Möbius sum over integers coprime to $tN$, with cutoff $V/g\ge N^{.002-\eta}$. It is smaller than any fixed inverse log power by §1; all other coefficients cost only fixed log powers after harmonic summation. This estimates the actual complete marked dyad rather than a positive part of it.

For the long reflected prime region freeze $c=m/p$, and count the prime $p$ in the actual reduced class $N\overline c\bmod r q h$. If $(c,rqh)>1$ there is no primitive contribution. At scale $P$ the maximal Bombieri–Vinogradov theorem applies to the moduli $rqh$ with the displayed fixed reserve. In using it sum over the literal row primes as well as $q,h$; the number of ways to obtain a modulus, with the other short divisor parameters, is bounded by fixed divisor powers. As in the initial Type I removal these powers are absorbed by interpolation with the trivial progression estimate and divisor moments. The weight on $p$ is handled by partial summation and the $\log p$ factor by the prime progression theorem in its logarithmically weighted form. There are $O(N/P)$ possible $c$ on a dyad; the total absolute discrepancy over all rows is therefore $O_M(N L^{-M})$ for any fixed $M$. Excluding primes $p\mid N$ costs a power here: there are $O(1)$ of such primes per dyad and $O(N/P)$ possible sites per row for each, with divisor-bounded weights.

The exact density of the reduced class now gives $1/\varphi(rqh)$ rather than $1/(pqh)$. For fixed $r,c,q,t$ again split $d=g d'$. The factor from $h$ is $1/(\varphi(t)\varphi(d'))$; the coprimality condition on $d'$ is with $cNtrq$. The harmonic sum of $\mu(d')/\varphi(d')$ with cutoff $V/g$ is still smaller than any fixed inverse log power, uniformly in these coprimality conditions. Indeed its coefficients are the Dirichlet convolution of $\mu(n)/n$ with a multiplicative function having local coefficients $-1/(p^j(p-1))$ at $p^j$, $j\ge1$ (with the excluded primes suppressed). These coefficients are absolutely summable even with a fixed small positive power of $n$. Split their convolution at the square root of the harmonic cutoff and use the uniform coprime $\mu(n)/n$ estimate of §1. This controls the main term. The trivial bound on either actual or centered row contributions is $X$ times a fixed power of $L$: for the actual sums use fixed divisor moments with short forced-divisor decompositions as in the rough-transfer note, and for the centered sums use $1/\varphi(rqh)$ and harmonic divisor summation. Thus the summed absolute errors convert to the stated weighted row norm. Alternatively a divisor $N^{o(1)}$ bound on individual weights suffices for the power-small exceptional sets, but not for this conversion of inverse-log errors.

For example, taking $\eta=.0001$, the short-product argument covers $p$ from the near-square cutoff to $N^{.54}$ with $q\le N^{.036}$, while the long-prime argument covers $p\in[N^{.91},N^{.98}]$ with $q\le N^{.030}$. Both statements require $q>U$. The explicit powers refer to the genuine primes, not to the auxiliary completed moduli. These are signed deletions for the new representation at the same target and do not lower the published global variance upper bound.


## An explicit center for the entire left Type I part on the middle prime band

On a right prime dyad $P$ in $N^{.58}\le P\le N^{.84}$, write $m=cp$, with $c\asymp C=N/P$ and $(c,Nr)=1$. This band has one possible right long label by size. Retain the one-sided mask $W(k)$, with $\eta<.0005$, and the original left cutoffs $V=N^{.002}$ and $U_k=N^{.076}$ (or smaller $U_k$). The full signed problem on this band reduces to the **true left prime contribution** minus the following explicit Type I center, up to $o(H)$ in weighted row norm:
~~~math
 \frac1{r-1}\sum_{\substack{c\asymp C\\(c,Nr)=1}}
 \mathcal B(cN)\int_{\substack{x\text{ in the prime dyad}\\ k=(N-cx)/r}}
          \frac{v(rk/N)w(cx/N)}{\log k\,\log(cx)}\,dx,
 \qquad
 \mathcal B(M)=\mathcal A(M)\prod_{\ell\nmid M}
                      \left(1-\frac1{(\ell-1)^2}\right).
~~~
The integrand is taken only on the fixed central support. The sign convention here is the left expression paired with the **positive** reflected long-label weight; the actual right residual is its negative. The genuine left term tests that $k=(N-cp)/r$ is prime, with exactly the same $r,c,p$ and target. The claim centers the entire left Type I portion, not the true prime term.

To verify the distribution step, expand $W(k)T_k(k)$ into its short labels $a$ dividing $k$. They have $a\le D_0=N^{.078+\eta}$. These grouped coefficients are divisor-bounded; the radial and logarithmic factors can be restored by partial summation. At a fixed $a$, for reduced $b\bmod ra$ and endpoints in the prime dyad, subtract the conditional principal-in-$r$ part from the prime progression in class $b$. In other words subtract $1/(r-1)$ times the prime sum in class $b\bmod a$ (primes on this dyad exceed $r$). Call the difference $E_{r,a}(b)$, with interval dependence understood. Character orthogonality leaves nonprincipal characters modulo the literal prime $r$, with all characters modulo $a$ retained. The prime-modulus multiplicative large sieve, applied for each fixed twist modulo $a$, gives
~~~math
       \sum_{r\asymp R}\ \sum_{b\bmod ra}^{*}
                   \sup_{\text{endpoints}} |E_{r,a}(b)|^2
              \ll L^{O(1)}\,\frac{(R^2+P)P}{R}.
~~~
The factor $\varphi(a)$ cancels by summing over the twists and by the orthogonality normalization. A binary prefix decomposition justifies the supremum with a fixed logarithmic loss, as above. This step uses no theorem on primes in individual moduli $ra$ past $\sqrt P$.

At fixed $r,a$, the true class is $b=N\bar c\bmod ra$. As $c$ varies, each such class is used at most $O(1+C/(Ra))$ times. Cauchy in $c$, followed by the preceding estimate and the row weight, bounds the weighted norm of the discrepancy for this $a$, divided by $N$, by
~~~math
     L^{O(1)}
         \sqrt{\frac{R^2+P}{N}}\sqrt{1+\frac{C}{Ra}}.
~~~
After summing over $a\le D_0$ and inserting the divisor bounds, the sum of the last factors is $\ll D_0+\sqrt{CD_0/R}\ll D_0$, since $C/R\ll N^{.01}$. The normalized error is $N^{-.002+\eta+o(1)}$: both $R^2$ and $P$ are at most $O(N^{.84})$. The principal-in-$r$ sums can now be centered by ordinary maximal Bombieri–Vinogradov over the short $a\le D_0$ at scale $P$. For each frozen $c$ the discrepancy bound after the divisor weights is $P L^{-M}$, and the factor $1/(r-1)$ makes its sum over $c$ at most $O_M(XL^{-M})$ per row. This proves that the Type I labels have exact integral density $1/\varphi(ra)$ with negligible error, using only same-target rows.

For the harmonic simplification of this density, fix $M=cN$ and a label $t$ of $W$. For the first term $\mu_{\le V}*\log$, split $d=g d'$ with $g=(d,t)$ so $[t,d]=td'$. The harmonic $\mu(d')/\varphi(d')$ sum is negligible as proved above; its log moment is $-\mathcal B(Mt)$, with the same uniform error. To see the latter, apply the same absolutely convergent local convolution to the harmonic $\mu(n)\log n/n$ estimate of §1; the Euler factor of its convolution is $(1-1/(\ell-1))/(1-1/\ell)$. Since $M$ is even, there is no vanishing factor from $\ell=2$. At $t>1$ the putative main cancels by $\sum_{g\mid t}\mu(g)=0$. At $t=1$, whose mask coefficient is one, it gives $\mathcal B(M)$.

For the second term $\mu_{\le V}*\Lambda_{\le U_k}*1$, fix its prime power $e=\ell^j$, split $d=g d'$ with $g=(d,\operatorname{rad}(te))$, and use $[t,de]=[t,ge]d'$. If $\ell\le N^{.0005}$, or if $\ell\nmid g$, then $g\le N^{\eta+.0005}$ and the remaining harmonic $\mu(d')/\varphi(d')$ sum vanishes to all fixed log orders. Otherwise $\ell>N^{.0005}$ and $\ell\mid g$, so $\ell\nmid t$ and the density includes $1/\varphi(\ell^{j+1})$. This is an extra factor $1/\ell$ beyond $1/\varphi(e)$. Summing these terms in absolute value over the large $\ell$ thus saves a power, while all other divisor sums cost only fixed log powers. This proves the displayed center, independently of the admissible $W$.

At a genuine left prime the mask is one; proper powers cost a power in this row range. The remaining centered pair of true prime tests is not controlled by either of the two distribution estimates used for the Type I center. In particular the middle dyads cannot yet be counted toward the overall variance threshold.


### The middle-band center averages to a simple integral

For a full prime interval $[P_1,P_2]$ inside the middle band, put $m=N-rk$ and change variables $x=m/c$ in the preceding center, so $dx$ in absolute value is $r\,dk/c$. Here the sum over $c$ is the entire interval $[m/P_2,m/P_1]$, with the primitive restrictions as above. On each dyad, uniformly in the endpoints and in central $k$,
~~~math
 \sum_{\substack{c\in[m/P_2,m/P_1]\\(c,Nr)=1}}\frac{\mathcal B(cN)}c
 =
 (1-1/r)\left(1-\frac1{(r-1)^2}\right)\log(P_2/P_1)
       +O(N^{o(1)}/C).
~~~
Indeed for $(c,N)=1$,
~~~math
  \mathcal B(cN)=\mathcal B(N)\sum_{d\mid c}\beta(d),
       \qquad
  \beta(d)=\mu^2(d)\prod_{\ell\mid d}(\ell-2)^{-1}
                       \quad(d\text{ odd}).
~~~
This follows prime by prime; $N$ even forces $c$ odd. Count $c=du$ with $(u,Nr)=1$ by elementary harmonic summation. Its error before multiplication by $\beta(d)/d$ is $O(\tau(Nr)d/C)$, and $\beta(d)\ll d^{-1+o(1)}$, so the summed error has the stated order. The Euler product for the main coefficient cancels since
~~~math
 \mathcal B(N)\frac{\varphi(N)}N
       \prod_{\ell\nmid N}\left(1+\frac1{\ell(\ell-2)}\right)=1.
~~~
Omitting the prime $r$ removes its Euler factor and contributes the additional unit density $1-1/r$, giving the two explicit factors above.

Thus for the **whole** middle interval $[N^{.58},N^{.84}]$, summing the center over dyads gives
~~~math
       .26L\left(1-\frac1{(r-1)^2}\right)
       \int \frac{v(rk/N)w((N-rk)/N)}
                    {\log k\,\log(N-rk)}\,dk+o(H/r).
~~~
In particular the center over the entire angular interval is of order $N/(rL)$ when the radial overlap integral is positive. The target row error scale is $H/r$, of order $N\mathfrak S(N)/(rL^2)$. This makes explicit why identifying the main term, or matching it up to a fixed fractional error, does not control the remaining signed row norm.


### Extend calibration to all retained right primes with the lower left cutoff

Take $U_k=N^{.005}$, $V_k=N^{.002}$ and the same $\eta<.0005$, so $D_0\le N^{.0075}$. The exact center with its genuine $c$ sum (now always omit $c=1$) applies to the **entire** retained right prime range $p>U_*$. To check the extra ranges, the character proof gives a normalized high-character error
~~~math
   N^{o(1)}\sqrt{\frac{R^2+P}{N}}\,
                  \big(D_0+\sqrt{C D_0/R}\big)
                  \qquad(C\asymp N/P).
~~~
For $U_*\le P\le N^{.84}$ the first factor has power at most $N^{-.08+o(1)}$, while the second is at most $N^{.04875+o(1)}$, using $C/R\le N^{.09+o(1)}$. For $N^{.84}<P\le N^{.95}$ the first factor is at most $N^{-.025+o(1)}$, and the second at most $N^{.0075+o(1)}$. The low-character step is unchanged throughout. For $P>N^{.95}$ ordinary maximal Bombieri–Vinogradov already applies to the full moduli $ra\le N^{.4275}$, with a fixed reserve; sum over $c$ and upgrade the errors to the row norm as before. The same exact harmonic computation gives the local center. This extension retains the discrete $c$ sum when $c$ is small; the continuous middle-band simplification is not asserted at such endpoints. A left true prime on this whole retained range is still paired with a true prime divisor of its reflected composite. No correlation estimate for that centered prime count follows from the calibration.

For a separate fixed-target consequence, see [the square-root row sieve level and three-almost-prime receipt](fixed-target-row-sieve-level-three-almost-primes.md). It controls squarefree divisor tests of the reflected argument after averaging the genuine row primes, not its prime flag.
