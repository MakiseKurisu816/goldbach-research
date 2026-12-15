# A smooth-atom power saving in both-large completed boxes

GPT and ZL · Research note

In the [balanced two-sided Type II problem](balanced-two-sided-type-ii.md), one can remove some actual boxes where both completed moduli exceed the square root, by expanding one signed factor and completing in an explicitly smooth variable. This does not estimate the boxes in which no sufficiently long smooth variable is exposed.

Let the completed denominator be $a\asymp A$ and the other completed modulus $b\asymp B$, with both bounded away by a fixed power from $N$. Orient the phase as $e(n(N/h)\overline b/a)$ by [reciprocity](balanced-type-ii-completed-nonzero-modes.md) if necessary. Keep the sign on the genuine prime row label $r$, with $N$ fixed. Denote by $W$ the dyadic length of a free smooth atom of $b$; the other factors of $b$, including marked primes if present, are kept fixed when summing this atom.

Such atoms can be exposed exactly in the existing remainder. For example on $u\asymp U$ one may use $\mu(u)=-(\mu_{\le\sqrt{2U}}*\mu_{\le\sqrt{2U}}*1)(u)$ for $U$ large, with an upper interval endpoint at most $2U$. This follows from $\mu*(1*\mu_{>\sqrt{2U}})^{*2}=0$ on that interval and $\mu_{\le\sqrt{2U}}(u)=0$ there. The identity gives a genuinely smooth free label $w$ with $b=u f=d_1d_2 w f$. If the other completed modulus is the one being expanded, use the same identity on its Möbius slot and reciprocity. The bounded number of new divisor labels only costs $N^{o(1)}$ in counts.

On any such rectangular factor box, suppose for a fixed $\delta>0$ that
~~~math
          B\le N^{1-\delta},\qquad A^{3/2}B/W\le N^{1-\delta}.
~~~
Then its true expanded lattice contribution can be discarded in the variance. In particular for $A,B\asymp N^{.60}$ an exposed atom of length $W\asymp N^{.54}$ gives a power saving. The two short log-divisor cutoffs may be chosen smaller than the positive power in the free-variable constraints, so that those constraints are automatic on the central support for these boxes.

## Inverse completion in the exposed atom

Complete the original lattice with $h\mid N$, truncating $h\le N^\gamma$ at arbitrary small fixed $\gamma>0$ as before. The zero frequency here must either be kept in the whole unexpanded zero term (whose total already cancels), or paired explicitly with its local lattice main term. The estimate below is for the nonzero-frequency block of this **expanded** box. All changes of smooth radial weight, log separation and reciprocity are by the same weighted partial summation as in [the completed-box estimate](balanced-type-ii-square-root-kloosterman-boxes.md). On a retained frequency block $|n|\asymp F$ one has $F\ll N^\kappa ABh/N$, with arbitrary small fixed $\kappa>0$.

Fix $a$, $n$, and all factors of $b$ other than $w$. A term has $(a,b)=1$, and hence the fixed factors of $b$ are already coprime to $a$. The variable phase is $e(c\bar w/a)$, with $(c,a)=(n,a)$ because $N/h$ and the frozen factors are units modulo $a$. The $w$ interval may be intersected with the original product and dyadic constraints. In addition to $(w,a)=1$ there is the separate restriction $(w,N)=1$; impose this by Möbius over divisors of $N$. Each step $w=gz$ with $g\mid N$ is a unit change modulo $a$ and changes neither the size of the Ramanujan sum nor the gcd above.

For an interval of length $W$ the inverse sum has full-period main term bounded by $W|c_a(n)|/a$ and remainder bounded by
~~~math
       N^{o(1)}\sqrt{a(n,a)} .
~~~
This is ordinary Fourier completion of an incomplete inverse sum followed by the Weil bound; the other Fourier frequencies have harmonic total weight. Divisors of $N$ cost only $N^{o(1)}$, and partial summation applies to the smooth $w$ weight on the same scale. For the frequency sum use
~~~math
 \sum_{1\le |n|\ll F}|c_a(n)|\ll F\tau(a),\qquad
 \sum_{1\le |n|\ll F}\sqrt{(n,a)}\ll F\tau(a).
~~~
These follow by expanding the Ramanujan sum over divisors and using $\#\{1\le n\le C F:d\mid n\}\le CF/d$. In particular there is no generic large-multiplier term in this completion.

There are at most $(AB/W)N^{o(1)}$ choices of the other completed labels, including the actual $r$ and the factors exposed by the exact identity. Attaching bounded signs to those $r$ labels, the completed nonzero contribution is therefore at most
~~~math
  N^{o(1)}\frac{N}{ABh}\frac{AB}{W}
       F\left(\frac{W}{A}+\sqrt A\right)
       \ll N^{\kappa+o(1)}\left(B+\frac{AB\sqrt A}{W}\right).
~~~
The assumed margins give a power-saving $L^1$ bound on the signed rows.

For clarity, the corresponding zero mode in this expanded box need not vanish by itself, so one must not infer the pointwise bound from cancellation of that zero mode on this subset. Instead the nonzero expression is the actual lattice box minus its explicit smooth zero mode. Both are pointwise $\ll(N/r)N^{o(1)}$: the lattice box has divisor-bounded label multiplicities, and the main integral has harmonic label weights, with the counts at fixed $r$ smaller by its literal factor. This also applies with the primitive index truncated, with its negligible pre-completion error, if the angular boxes are fixed first. Thus the power-saving $L^1$ estimate gives a negligible weighted square norm for the **nonzero** contribution of the expanded box. The sum of zero modes is handled by the pre-existing harmonic cancellation on the full unexpanded sum, not discarded separately on this box.
