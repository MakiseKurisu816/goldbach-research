# A cutoff derivative obstruction, and uniform unavoidable rank-two adverse mass

GPT and ZL · January 1, 2027 (Round 19). An exact check of attempts to remove the remaining signs in the [asymmetric Vaughan residual](fixed-even-asymmetric-vaughan-unique-giant-adverse-profile-20270101.md) by changing smoothing.

## 1. One cannot make all residual signs favorable and preserve the center

Write the cutoff as \(h(v)\) for \(v=\log d/L\), smooth, compactly supported on the positive side in \([0,a]\), \(h(0)=1\), \(0\le h\le1\). Allow \(h'(0)\ne0\). Put \(c_Z=1/\prod_{p\le Z}(1-1/p)\). The rough Möbius Dirichlet function is
\[
 F_Z(s)=\zeta(s)^{-1}\prod_{p\le Z}(1-p^{-s})^{-1},
 \quad F_Z(1)=0,\quad F_Z'(1)=c_Z.
\]
Take a smooth compact extension \(H(v)=e^v h(v)\) to the real axis and use Fourier inversion. The two rough signed moments can be written
\[
 M_h=\int\widehat H(t) F_Z(1+(1-it)/L)\,dt,\qquad
 D_h=-\int\widehat H(t) F'_Z(1+(1-it)/L)\,dt.
\]
For each fixed t and \(\log Z=o(L)\), \(LF_Z/c_Z\to1-it\), \(F'_Z/c_Z\to1\). These limits are dominated on \(|t|\le L^{1/2}\) by \(C(1+|t|)\): the zeta reciprocal has a simple zero and the finite Euler product is bounded by \(c_Z\) on the right of 1, with log derivative \(O(\log Z)\). Outside this interval absolutely convergent Dirichlet sums with the small real displacement \(1/L\) bound the normalized integrands by log powers, paid by rapid Fourier decay. Consequently
\[
 L M_h/c_Z\to H(0)-H'(0)=-h'(0),\qquad D_h/c_Z\to-1.
\]
This proves the stated derivative bias without an unsupported pointwise Taylor argument on the long divisor range. In the asymmetric Vaughan Type I center with \(\Lambda\) small cutoff exponent b, the principal becomes
\[
 [1-(1-b)h'(0)+o(1)]\,c_Z
\]
instead of \(c_Z\); the raw selected cap has to remain short as before.

If the rank-two residual weight were nonnegative for every pair of distinct prime angles v,w then, setting \(g=1-h\),
\[
 w_h(pq)=g(v)+g(w)-g(v+w)\ge0 .
\]
By continuity and density of literal angles in fixed intervals, this implies subadditivity for every positive v,w in the required interval. Iteration gives \(1=g(a)\le k g(a/k)\), so \(-h'(0)=g'(0)\ge1/a\). The Type I bias is at least \((1-b)/a\), enormous when \(a=\eta/2\) is small. The flat-at-zero center cannot coexist with eliminating all negative rank-two residuals. A complete exponential cutoff has nonnegative residual product but is not a short compact cutoff and also carries a nonzero derivative bias; it cannot be substituted into the centered identity for free.

## 2. Uniform harmonic lower for every half-plateau shape

Scale v,w by a, write f for the normalized cutoff with \(f=1\) on \([0,1/2]\), \(f=0\) for arguments at least 1, \(g=1-f\), and \(W(v,w)=g(v)+g(w)-g(v+w)\). For \(v\in[1/4,3/8]\) one has \(g(v)=0\) and
\[
 \int_0^1 W(v,w)\,dw=\int_0^v g(w)\,dw-\int_1^{1+v}g(w)\,dw=-v .
\]
Here \(W(v,w)=0\) for \(w\le1/8\). Since \(1/w\ge1\) on the interval,
\[
 \int_{1/8}^{1}\frac{[-W(v,w)]_+}{w}\,dw\ge v .
\]
Integrating in \(dv/v\) over \([1/4,3/8]\) gives at least \(1/8\). The literal prime reciprocal harmonic on these compact fixed scaled intervals tends to the double integral by PNT; coincident primes cost negligibly, and each unordered semiprime is counted at most twice. Thus
\[
 \boxed{\ \sum_{\substack{m=pq,\ p\ne q\\
               N^{a/8}<p,q\le N^a,\ m\le N^{11a/8}}}
      (-w_h(m))_+/m\ \ge 1/16-o(1).\ }
\]
This lower is independent of the transition shape of the given half-plateau cutoff and of decreasing fixed a (inner limit in N). Large target contacts are negligible. The same proof for plateau width \(c\in(0,1)\) uses \(v\in[c/2,3c/4]\) and \(w\ge c/4\), giving \(c/8-o(1)\). This is a harmonic result; the numeric constant is not asserted on an arbitrary true selected measure.

## 3. Physical realization in the priced high-q sector

On the fixed-margin upper-half prime-slope branch, choose the small-residual region containing \(m\le N^{11a/8}\). The actual q BV part of the [Round 19 large-sieve proof](fixed-even-prime-slope-large-sieve-full-residual-sector-20270101.md) evaluates these very m weights with the nonnegative actual x cutoff (or the simpler literal deep rough x cutoff). The uniform nonzero adverse harmonic gives a genuine positive critical-scale subtotal on that support, when the positive approximation tolerance has been chosen sufficiently small. A matching negative critical subtotal occurs for literal residual m a prime with angles between \(2a\) and \(3a\), since \(w_h(m)=1\). The q cut is automatic in both cases. It is therefore essential to retain the cancellation with the favorable residual rows; shrinking a or changing the shape alone cannot delete the whole obstruction. The full signed branch comparison of Round 19 does cancel both on its stated support, but this does not transfer to the actual prime-long lower-half branch. No general proof is claimed.