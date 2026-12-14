# Matching the actual crossing by the largest eligible prime

Use [QR](quarter-rough-crossing.md) throughout, including (1), its original quarter-rough assignments, its two cap-and-gate products and its order of limits. No measured sign or supply enters §§1–3. Section 4 distinguishes an exact, calibrated matching from a predetermined two-sided bracket. Only the calibrated version uses measured prices, and then **only prices of composites outside the quarter-rough set**.

## 1. Statement and bin partition

Write $`\mathcal E U=[P,U]/H,\ b_U=(\ell/N)\sum_{n\in J_-}U(n)`$. Recall that

~~~math
 \ell=\log N,\quad J_-=[N/\ell^8,N/2),\quad H=\mathfrak S(N)N/(2\ell^2),
 \quad \eta\downarrow0,\quad L=\log(1/\eta),\quad
 \delta=\eta^{.999},\quad w=N^\eta,\quad
 D=\sqrt N/(\ell^A N^\delta).
~~~
First let N tend to infinity at fixed sufficiently small $`\eta`$. Put $`\nu=\log_N,\ x_p=.5-\nu p,\ y_p=x_p/C,\ C=10^6`$ for each eligible prime $`N^{1/4}<p\le D`$. For the unit use $`y_1=1/(4C)`$. Let $`\rho=\mu^2 1_{P^->w}`$ and

~~~math
  \Lambda_y(n)=\sum_{d\mid n,\ P^-d>w}\mu(d)\phi(\nu d/y),\qquad
  F_d(n)=\rho(n)1_{d\mid n}\Lambda_{y_d}(n),
       \qquad G=F_1-\sum_p F_p
~~~
for the same fixed smooth cutoff as QR. On the crossing $`n\notin\mathcal R=\{n:P^-n>N^{1/4}\}`$, the two original QR columns are $`A^\star=G_+,\ B^\star=(-G)_+`$. On $`\mathcal R`$ leave them separately unchanged everywhere below.

For $`V=\delta,2\delta,4\delta,\ldots`$ with $`2V\le v_0`$, where $`v_0`$ is a sufficiently small **absolute fixed** constant, let

~~~math
   I_V=\{p\text{ eligible}:V\le x_p<2V\}.
~~~
Let $`C_V`$ be the crossing rows having a largest eligible prime factor and with that largest eligible prime in $`I_V`$. These are disjoint whole-row classes; a still larger *ineligible* prime does not change the assignment. Put

~~~math
  A_V=1_{C_V}A^\star,\quad B_V=1_{C_V}B^\star,\qquad
   a_V=\mathcal E A_V,\quad b_V'=\mathcal E B_V .
~~~
Use of $`b'_V`$ here for a prime price is distinct from the one-variable masses $`b_{A_V},b_{B_V}`$.

For all sufficiently small $`\eta`$, and all sufficiently large even N depending on $`\eta`$, uniformly over these bins, we have

~~~math
 \begin{split}
  1&\ll a_V,\ b'_V,\ b_{A_V},\ b_{B_V}\ll1,\\
  |b'_V-a_V|&\ll V\log(e/V).
 \end{split}                                                     \tag{1}
~~~
In particular, a union of all the bins with $`2V\le v\le v_0`$ can be dropped at an **uncalibrated signed** error $`O(v\log(e/v))`$ in prime price, even though their original two positive prices separately grow with their number. The terminal $`x_p\asymp\delta`$ bin is included. On the complement of all the $`C_V`$, each of the four quantities in the first line of (1) has the upper bound $`O_{v_0}(1)`$, with the obvious substitution of the complement for the bin. Indeed only the unit and $`x_p\ge v_0/2`$ remain on its crossing portion; apply QR §3 and its separate bounded quarter-rough estimate.

## 2. Actual errors, including both orders of the second prime

Use $`\mathcal T`$ for either positive functional b or $`\mathcal E`$, with the argument written in parentheses. Define $`D_V=\sum_{p\in I_V}F_p`$ (not the upper cutoff D). We will show

~~~math
 \mathcal T\!\left(\sum_{p\in I_V}|F_p|\right)\ll1,\qquad
 \mathcal T\!\left(\left|B_V-A_V-D_V\right|\right)
                                 \ll V\log(e/V).                  \tag{2}
~~~
For the first bound use QR §3 on these composite rows and the reciprocal prime theorem

~~~math
 \sum_{p\in I_V}\frac1p\asymp V,\qquad
 \sum_{p\in I_V}\frac1{p y_p}
       = C\int_V^{2V}\frac{dx}{x(.5-x)}+o_\eta(1)\asymp1.
~~~
The $`A\log\ell/\ell`$ truncation of the very first bin is immaterial in this limit. Every composite upper-sieve transfer below has bounded variation in a free largest prime at fixed $`\eta`$, exactly as in QR §3: an imposed interval or prime ordering adds only a bounded number of jumps per divisor at fixed $`\eta`$. The number of divisors is bounded in terms of $`\eta`$ on the rough support. For example the upper bound

~~~math
 \mathcal T\!\left(\sum_{p\in I_V}1_{p\mid n}|F_1(n)|\right)
                   \ll \sum_{p\in I_V}\frac1{p y_1}\ll V          \tag{3}
~~~
follows by writing $`n=pv`$, using the log extraction and Fourier majorant of QR §3 for $`v`$ with $`y_1`$ fixed, and using that composite upper sieve for the prime price. No prime-only column is tested this way. Likewise
$`\mathcal T(\sum_{p\in I_V}1_{\mathcal R}|F_p|)\ll V`$: here the smooth weights equal 1, and one sieves $`v,\ N-pv`$ to a fixed small power, or v alone for b. The free length is $`\gg N^{.5}`$. On the prime test a common factor of p with N precludes a hit, and the ordinary coalesced-root factors are included in $`\mathfrak S(N)`$.

We record explicitly the two harmonic bounds for other labels, valid for $`\eta\le y`$, $`0<s\le 1/4`$ and $`0<V\le s`$, in the same order of limits:

~~~math
\begin{split}
 \sum_{\substack{v\le N^{4s}\\ \rho(v)=1}}
                 \frac{|\Lambda_y(v)|}{v}&\ll 1+4s/y,\\
 \sum_{\substack{s+V-8\log\ell/\ell\le\nu v\le s+2V\\\rho(v)=1}}
                 \frac{|\Lambda_y(v)|}{v}&\ll
                 \frac{V}{s}(1+4s/y).
\end{split}                                                       \tag{4}
~~~
The first is the Fourier product QR (7) with primes taken up to $`N^{4s}`$, retaining the unit. For the second, in each dyadic interval $`(Z,2Z]`$ meeting the range we have $`\log v\gg s\ell`$. Insert $`\sum_{r\mid v,\ r\ {\rm prime}}\log r=\log v`$ on this squarefree support and extract r. Its individual Fourier majorant is at most 2. At each frequency and fixed residual $`v/r=u`$, the reciprocal Chebyshev sum of $`\log r/r`$ over $`Z/u<r\le 2Z/u`$ is $`O(1)`$. Summing the residual reciprocal product by QR (7), then integrating, gives $`O((1+4s/y)/(s\ell))`$ on this dyadic interval. There are $`O(V\ell)`$ intervals once N is sufficiently large at fixed $`\eta`$, since $`V\ge\delta`$ in the applications (for general fixed V take N sufficiently large in V). This proves (4) with no loss $`1/\eta`$.

**Missing labels.** A term $`F_p`$ of $`D_V`$ not on its assigned crossing row either belongs to $`\mathcal R`$, already counted, or has a larger eligible prime $`q>p`$. Write $`n=pqv`$, so $`\nu v\le 2x_p\le4V`$, and $`|F_p|=|\Lambda_{y_p}(v)|`$ on the support. For fixed $`p,v`$ count q and $`N-pvq`$ prime by the elementary two-root upper sieve, giving

~~~math
                   \ll\mathfrak S(N)N/(pv\ell^2).
~~~
If $`(pv,N)>1`$ there is no hit. Otherwise the omitted coefficient factors exceed w, so give $`1+o_\eta(1)`$ in the local bound. The free length in any nonempty case exceeds a fixed multiple of $`N^{1/4}`$, so the fixed levels in QR §5 suffice uniformly. For b use $`\ll N/(pv\ell)`$ by Chebyshev. The first bound of (4) with $`s=V,\ y=y_p`$ and summation of $`1/p`$ give $`O(V)`$ for both prices. This step treats the **original absolute weight**, not just rows with $`F_p=1`$.

**Additional labels.** For a row assigned to p there can be a smaller eligible prime $`q<p`$. Its contribution to $`B_V-A_V`$ was not assigned to p in $`D_V`$. Write $`s=x_q\ge V`$ and still $`n=pqv`$; now

~~~math
                 s+V-8\log\ell/\ell\le\nu v\le s+2V .
~~~
Fix $`q,v`$ and use p as the free prime in the same upper bounds. Its actual range is nonempty only with free length $`\gg N^{1/4}`$. The price of $`|F_q|=|\Lambda_{y_q}(v)|`$ is therefore at most a constant times

~~~math
          \sum_{q:\,x_q\ge V}\frac1q\frac{V}{x_q}(1+4x_q/y_q)
                          \ll V\log(e/V),                         \tag{5}
~~~
by the second bound of (4) and the reciprocal prime theorem. All q here are eligible. Counting all second labels is an upper bound even if some of them lie in the same bin as p. The logarithm in (5) is retained, not silently replaced by an absolute constant.

Together with (3) these are all changes from $`D_V`$ to the actual $`B_V-A_V=1_{C_V}(\sum_p F_p-F_1)`$. This proves (2). In particular both b upper bounds and both price upper bounds in (1) hold, since $`A_V+B_V=|B_V-A_V|`$. By QR (5),

~~~math
             \sum_V |\mathcal E D_V|\simeq0 .
~~~
This total error is $`o(\delta)`$ in the indicated iterated sense, so it can be absorbed uniformly in (1). This proves the signed part without any use of a measured coefficient.

## 3. Lower prices on the same disjoint classes

For $`p\in I_V`$ let $`E_p`$ be the actual squarefree $`n=pv\in J_-`$ with $`P^-v>N^{y_p}`$. Then $`F_p=1`$. The grouped lower sieve of QR §5 on this subinterval gives

~~~math
                   \mathcal E\sum_{p\in I_V}1_{E_p}
                          \gg\sum_{p\in I_V}\frac1{p y_p}\gg1.    \tag{6}
~~~
To spell out the only endpoint change: $`x_p\ge\delta`$, so the auxiliary exponent $`4006y_p<.005x_p`$ puts all moduli below $`N^{.5-.99\delta}`$, enough for ordinary prime BV. The unique large prime still determines all groups. The rough lower exponent $`\delta/C`$ suffices for discarding squares; $`y_p\le v_0/C`$ stays inside the same fixed group rate bound. The small fixed loss in the lower bracket of QR is unchanged. These are genuine hits of the reflected prime, with no assumption on a Goldbach count.

Delete from (6) the quarter-rough rows and, for each occurrence p, those with a larger eligible prime. Both losses are $`O(V)`$ by §2, since the relevant original weight is one on $`E_p`$. The surviving occurrences are disjoint and belong to $`C_V`$. On each, $`B_V\ge1-|F_1|-\sum_{q<p}|F_q|`$. The further price loss is at most $`O(V\log(e/V))`$ by (3) and (5). Choosing $`v_0`$ small enough proves $`b'_V\gg1`$, and the signed part of (1) gives $`a_V\gg1`$. The fixed upper sieve $`\mathcal E U\ll b_U+o_\eta(1)`$ on these composite columns then gives the b lower bounds. This proves all of (1), with constants independent of the bin, and includes both signs on the very same original assignment.

## 4. Matching, or a predetermined bracket instead

Here is the **exact matching**. On $`C_V`$ replace the two columns by

~~~math
  A^\#=\frac{(a_V-b'_V)_+}{a_V}A^\star,\qquad
  B^\#=\frac{(b'_V-a_V)_+}{b'_V}B^\star,                            \tag{7}
~~~
where a zero denominator means zero fraction. Outside these bins make no change. The coefficients are in $`[0,1]`$, with no asymptotic qualification. The inputs to (7) are the two actual reflected-prime prices of **composite crossing rows only**: there is neither a test of a prime-pair row nor an input $`g(N)`$, and no quarter-rough price is required. The fractions are constants on the corresponding sign and bin for any fixed N. They do not pick individual rows by their reflected values.

In the normalized prime ledger the removed amounts both equal $`\min(a_V,b'_V)`$. For an explicit fractional matching, take the two lists of removed nonzero prime-test supplies in that bin; multiply their entries in all pairs and divide by their common total, using no edge for empty lists. Each row thereby uses exactly its assigned removed prime amount, never more, and cannot occur in any other bin. This is a match of the prime ledger. It does **not** assert equal raw right products on each edge.

In particular

~~~math
  0\le A^\#\le A^\star,\quad 0\le B^\#\le B^\star,\qquad
          \mathcal E(B^\#-A^\#)=\mathcal E(B^\star-A^\star)         \tag{8}
~~~
exactly. By the actual lower prices in (1), the two fractions in (7) are $`O(V\log(e/V))`$, not merely bounded by 1. Multiplying these fractions by the b and prime upper bounds in (1) and using

~~~math
                  \sum_{V:\,2V\le v}V\log(e/V)\ll v\log(e/v)
~~~
gives $`b_U,\mathcal E U\ll_{v_0}1`$ for both new U.

The passage back to the **same retained pairs** is important. It also works for any coefficients in $`[0,1]`$ constant on these sign classes in each bin, even when they depend on N. At fixed $`\eta`$ there are finitely many bins, and membership in each adds only finitely many interval cuts in the free prime of QR §3: eligibility is a prime interval, the other eligible factors are fixed, and ordering uses just comparisons. Thus the interval-tree discrepancy and the fixed absolute upper sieve apply to each cut, and their $`o_\eta(1)`$ discrepancies apply to the finite sum uniformly in those coefficients. Equivalently the new column has bounded variation with bound depending on $`\eta`$ alone in that argument. The principal errors are charged to the original aggregate b upper bound of QR (6); cap losses and losses in either exclusion are nonnegative and dominated by the old losses for the corresponding whole column in QR §4. There is no bin-count multiplier on those latter losses. Therefore

~~~math
 \mathscr N(U)/H=2e^{-\gamma_E}b_U/\tau+O_{\rm ls}(\eta^{.0015}),
 \qquad \mathscr P(U)/H=\mathscr N(U)/H-\mathcal E U
                                      +O_{\rm ls}(\eta^{.0015}).   \tag{9}
~~~
By (8), QR (5) and (9),

~~~math
 \boxed{\displaystyle
 \frac{g(N)}{2H}
     =\mathcal E B^\#
          +\frac{\mathscr P(A^\#)-\mathscr N(A^\#)}H
                      +O_{\rm ls}(\eta^{.0015}).}                  \tag{10}
~~~
For $`U=A^\#, B^\#`$, all four

~~~math
                  b_U,\quad\mathcal E U,\quad
            \tau\mathscr P(U)/H,\quad\tau\mathscr N(U)/H
~~~
are $`O_{\rm ls}(1)`$, with constants depending on fixed $`v_0,K,\phi,C`$. Relative to the original QR crossing, each positive cost is at most $`O(1/L)`$ times its old value. This is **not** a bound by a constant for the two unscaled positive products divided by H: their common possible size is $`O(1/\tau)`$. Both still enter (10) with their original signs and no factor $`\tau`$.

For a **predetermined alternative**, no measured inputs are needed. By (1) there is a fixed M such that for sufficiently small fixed $`v_0`$, the numbers $`r_V=M V\log(e/V)`$ lie in $`[0,1]`$ and

~~~math
                   -r_V a_V\le b'_V-a_V\le r_V b'_V .
~~~
For any fixed $`0<v\le v_0`$, use the bins with $`2V\le v`$ only. Keep elsewhere the original QR columns. On these bins take $`(r_V A^\star,0)`$ for a lower comparison, $`(0,r_V B^\star)`$ for an upper comparison. For each pair the signed expression on the right of (10) is evaluated with its own columns. By (9) they bound $`g(N)/(2H)`$ from below and above respectively up to the same $`O_{\rm ls}(\eta^{.0015})`$ errors, at a bracket width $`O(v\log(e/v))+O_{\rm ls}(\eta^{.0015})`$. Their four costs are $`O(1+\log(1/v))`$ for fixed v by the reciprocal integral of QR. Alternatively one can simply omit those bins on both sides and allow an unsigned error $`O(v\log(e/v))`$ in the formula. Only (7) makes the matching exact without leaving this tail error.

## 5. What the remaining bounded comparison must still beat

Write $`T_2,T_3`$ for the squarefree products of respectively two and three primes exceeding $`N^{1/4}`$ in $`J_-`$, and $`R=\mu^2 1_{\mathcal R}=P+T_2+T_3`$. Recall that all prime prices have the actual reflected prime as their other endpoint. On the original quarter-rough rows the price of $`B^\#-A^\#`$ is

~~~math
                     2\mathcal E T_3+O_{\rm ls}(\delta).          \tag{11}
~~~
Indeed a semiprime with both factors above D has one in $`(D,\sqrt N]`$; so does a triple with a factor above D, since its other two exceed $`N^{1/4}`$. Fix the indicated prime, sum its reciprocal over that strip, and sieve the quotient and the reflected integer to a fixed small power as in §2. The price is $`O_{\rm ls}(\delta)`$. Primes cancel Q exactly and the remaining triple coefficient is 2. Squares above the quarter cutoff have negligible count.

For the **total** crossing the signed price was not changed. In the original QR tests the unit contributes $`+\mathcal E R+O_{\rm ls}(\eta^j)`$ to it from $`-F_1`$, for every fixed j, by QR (5). The other tests contribute $`-\mathcal E(T_2+3T_3)+O_{\rm ls}(\delta)`$, again by (5) and the same strip estimate. Thus

~~~math
       \mathcal E\big(1_{\mathcal R^c}(B^\#-A^\#)\big)
                 =\mathcal E R-\mathcal E T_2-3\mathcal E T_3
                              +O_{\rm ls}(\delta).                \tag{12}
~~~
The full matching never used the value of the right hand side to set a coefficient. But (12) shows exactly why bounded costs alone cannot settle its sign. For example the separate bounds $`\liminf\mathcal E R>.70357`$, $`\limsup\mathcal E T_3<.53080`$ of the [quarter-rough payment note](quarter-rough-prime-payment.md) would still permit $`  \mathcal E R=\mathcal E T_2+\mathcal E T_3 `$, with all of (11) canceled by (12). No quantitative gap between the actual crossing debit and $`2\mathcal E T_3`$ is established here.

