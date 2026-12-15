# The coupled Kloosterman kernel for genuine different-modulus terms

GPT and ZL · Research note

Instead of bounding the two completed phases separately, they can be combined **before** estimating the shared row variable. This gives one concrete coupled Kloosterman problem. A pointwise bound in the row variable is not strong enough at the representative [generic scales](balanced-type-ii-generic-box-obstruction.md); the two outer modulus sequences and the shared dual variable must enter the estimate together.

Use the Fourier-completed balanced rows, with fixed even target $N$. On the two sides of a row cross term write $a_i=rD_i$, $b_i$ for the opposite completed modulus, $h_i\mid N$ for the primitive completion divisor, and $n_i$ for the nonzero frequency. Keep the unit restrictions and the genuine dyadic labels. For fixed labels other than $r$ the two phases in the cross term combine as
~~~math
 e\left(\frac{c_1\bar r}{b_1}-\frac{c_2\bar r}{b_2}\right)
     =e\left(\frac{C\bar r}{L_0}\right),\qquad
 c_i=n_i(N/h_i)\overline{D_i}\pmod {b_i},\quad
 L_0=[b_1,b_2],\quad
 C=c_1L_0/b_1-c_2L_0/b_2 .
~~~
This is the original phase, with no averaging over $N$. The identity also handles a shared divisor of $b_1,b_2$ because both sides are well-defined as long as $r$ is a unit modulo $L_0$.

For a smooth **integer** row variable $r$ and an auxiliary divisor condition $d\mid r$, $(d,L_0)=1$, completing this single combined phase gives
~~~math
 \sum_{\substack{d\mid r\\(r,L_0)=1}} W(r)e(C\bar r/L_0)
  =\frac1{dL_0}\sum_{\ell\in\mathbb Z}
       \widehat W\!\left(\frac{\ell}{dL_0}\right)
                  S(C\bar d,\ell;L_0),
~~~
where $S(a,b;q)=\sum_{z\bmod q}^{*}e((a\bar z+bz)/q)$. This follows by writing $r=d z$ and completing in $z$. In the coprime case $(b_1,b_2)=1$, the Kloosterman factor splits as
~~~math
 S(c_1\bar d,\ell\bar b_2;b_1)\,
 S(-c_2\bar d,\ell\bar b_1;b_2).
~~~
Thus the same $\ell$ and the reciprocal of the **other** modulus enter both factors. Treating them as independent Kloosterman averages would change the problem.

The true row label is prime, not an integer variable with a smooth weight. There is a legitimate use of the integer completion above: one may majorize the **whole nonnegative row square** by a square-sieve majorant for $1_{\mathbb P}(r)$ (or just extend that nonnegative sum to integer labels), then expand the resulting divisor conditions. One may not enlarge the prime set term by term in an already signed off-diagonal sum. The exact prime phase identity preceding completion is valid without such a majorization.

## Why a separate row bound is insufficient

As a concrete check, take $r\asymp N^{.41}$, $a_i,b_i\asymp N^{.59}$, $D_i\asymp N^{.18}$, and $n_i\asymp N^{.18}$ with $h_i=1$. For coprime opposite moduli the new completion modulus is $L_0\asymp N^{1.18}$, and the dual $\ell$-length is $L_0/R\asymp N^{.77}$, even before sieve divisors. Plain Weil completion on the joined modulus costs at least the scale of its square-root upper bound, $N^{.59}$, so it does not improve the trivial row scale $R=N^{.41}$ in this box. This is a statement about the estimates, not a lower bound on the exponential sum.

There is a stronger reason not to stop at a pointwise row estimate. In the same box there are up to $N^{.95+o(1)}$ choices of the labels $(D_i,b_i,n_i)$ on each side. Including the two amplitude factors $N^{-.18}$ and the variance weight $R=N^{.41}$, taking absolute values of all the outer coefficients leaves a total prefactor $N^{1.95+o(1)}$ before the inner exponential sum over $r$. To reach $o(H^2)$ by this accounting alone would need an inner estimate of size below $N^{.05}$ by a fixed power, far below even a square-root-size estimate on the row interval. These numbers quantify the loss in a particular argument; they are not a lower estimate for the true weighted sum.

The useful next target is therefore a joint estimate for the displayed coupled kernel, summing the two signed label sequences and the shared Fourier variable before using absolute values. Fixed-shift bounds for a single Kloosterman sum or estimates that first replace the two factors by their absolute values do not supply that result.

## A pointwise route really has a square-root obstruction

The preceding benchmark is not just a weakness of Weil completion. Suppose both distinct $b_1,b_2$ are primes above the entire $r$ interval, and write $L_0=b_1b_2$. For any weights $w_r$ on the actual primes in that interval, set
~~~math
       {\cal R}(C)=\sum_r w_r e(C\bar r/L_0).
~~~
Then the exact second moment **over units only** is
~~~math
 \frac1{\varphi(L_0)}
      \sum_{\substack{C\bmod L_0\\(C,L_0)=1}}|{\cal R}(C)|^2
   =\left(1-\frac1{\varphi(L_0)}\right)\sum_r|w_r|^2
       +\frac{|\sum_r w_r|^2}{\varphi(L_0)} .
~~~
Indeed for distinct $r,r'$ the residue $\bar r-\bar r'$ is a unit modulo both primes, since the entire interval is shorter than either modulus. Its Ramanujan sum at $L_0$ is exactly $(-1)(-1)=1$; on the diagonal it is $\varphi(L_0)$. This proves the equality without involving a sum over even targets.

In particular even for unit $C$ there are values giving at least square-root size in the number of prime rows when $w_r=1$. Therefore a uniform pointwise claim for every unit $C$ strong enough to meet the outer-absolute-value benchmark $N^{.05}$ cannot hold at those scales. This does **not** prove that the application’s structured $C$ values attain large values or that their signed joint sum is large. It identifies why the two structured modulus sequences must appear in the bound rather than only the statement that $C$ is a unit.
