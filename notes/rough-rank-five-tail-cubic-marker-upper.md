# A cubic pair cap and a stronger true rough-tail mixed bound

GPT and ZL · 2026-12-15 · Research note

Use the fixed-target symmetric bracket of the [least-prime mixed
estimates](rough-rank-five-least-prime-mixed-receipts.md). Thus
$`a=2/15`$, $`R_t=\mu^2 1_{P^->N^t}`$ and
$`R_a=P+S+X`$, with $`S`$ of ranks two through four and $`X`$ of
ranks five through seven. The new bounds on the same arithmetic rows are

$$
 [X,X] \le .342337985738097\,d(X)+o(1),\qquad
 \liminf_{2\mid N,\ N\to\infty}[S,X]>.00780487.
$$

The first replaces the earlier $.347313d(X)$ quadratic cap. The second
replaces the earlier direct $.00629193$ mixed lower bound and improves on the [later least-band receipt](rough-rank-five-true-least-band.md), $.0077250388$. The sufficient
upper endpoint for $`[S,S]-g`$ is then $9.512219$. Neither bound
proves that $`[S,S]`$ reaches this threshold.

## 1. A normalized cubic weight on true factor pairs

For an unordered pair of actual prime factors of angles $`x\le z`$
put $`v=x+z`$, and set
$$
 B=.1-\tfrac58v^2+\tfrac38(x-z)^2,\quad
 C=xz(x+z)+(x^3+z^3-x^2-z^2)/4,\quad
 W=(.1+b(.4-v)+cB+eC)_+,
$$
where $(b,c,e)=(7.9,-11.642,1.075)$. If the actual row has rank $k$,
write $`p_j=\sum_i t_i^j`$ and $`\sigma=p_1\le1`$. The sums over its
actual pairs satisfy
$$
 \sum B=.1\binom{k}{2}-\sigma^2+(5-k)p_2/4,\qquad
 \sum C=(\sigma-1)p_2-(k-5)(p_2-p_3)/4.
$$
The latter follows by summing $x^2z+xz^2$ as $\sigma p_2-p_3$
and summing the single-factor terms with multiplicity $k-1$.
Since $0\le p_2-p_3\le1$, $p_2\le1$, $c<0$ and $e>0$, the total
raw weight is at least
$$
 V_k+(1-\sigma)\bigl(b(k-1)+c(1+\sigma)-e\bigr),
 \qquad
 V_k=(.1+.4b+.1c)\binom{k}{2}-b(k-1)-c-e(k-5)/4.
$$
For $k=5,6,7$, the values of $V_k$ are exactly $1,3.31025,7.7163$.
The last coefficient is at least $4b+2c-e=7.241$. Thus all $X$
rows have total positive-part weight at least one; no model is used.

For fixed $v$ the coefficient of $(x-z)^2$ in the raw weight is
$3c/8-e(v+2)/16<0$. The diagonal is
$$
 A(v)=.1+b(.4-v)+c(.1-5v^2/8)+e(5v^3-2v^2)/16.
$$
It is convex on $[.475,.6]$, with endpoint values
$-.0093114013671875$ and $-.0005625$. At least three other prime
factors are present, so $v\le1-3a=.6$. Consequently no pair with
$v\ge.475$ contributes.

## 2. Arithmetic upper and lower estimates

Use the same [two genuine mark distribution and sieve](rough-rank-five-tail-quadratic-marker-upper.md#actual-mark-multiplicity-and-distribution)
with the actual $X$ on the source. Use total level $.4999$, or use
$$
 D=\min((1+z)/2,(2-7/32-3z)/2)-.0002
$$
on boxes where $z+2x<D$ with $.0001$ additional room. The larger
actual factor stays in the second group. The residual cutoff
$\min(a,(D-v)/2)$ is an upper relaxation and puts the linear
upper sieve in its constant-numerator range: if the cutoff is
$a$, then $(D-v)/a<( .598-2a)/a<3$. The upper price is
$2/(D-v)$ times the two reciprocal-prime measures. With the
weight already normalized above, this proves
$$
 [X,X]\le d(X)\int_{x\ge a,\ x\le z,\ x+z\le .475}
       \frac{2W(x,z)}{xz(D-x-z)}\,dx\,dz+o(1).
$$

For the lower bound put $\beta=.1975$. A central prime does not belong
to $R_a-R_\beta$. Exact decomposition at the unique real least prime
therefore gives
$$
 [X,R_a-R_\beta]=[X,S_{\mathrm{least}\le\beta}]
                 +[X,X_{\mathrm{least}\le\beta}].
$$
The [proved one-mark lower sieve](rough-rank-five-least-prime-mixed-receipts.md#2-a-separate-upper-price-for-the-prime-partner)
applies on the whole least-prime band $[a,\beta]$ with total level
$D(t)=\min((1+t)/2,(2-7/32-3t)/2)-.0002$; the true least source prime
of $X$ has exponent at most $.2$. Hence the left side is bounded
below by $d(X)$ times the integral of
$L(D(t)-t,t)\,dt/t$, minus $o(1)$. The replay gives the lower price
$.827100714329111$. Subtract the upper cap on the same $X$ tail,
once. Since $d(X)>.0161004$, this gives the displayed mixed lower
bound. There is no second payment for the Richert bound.

The source and prime-arm prices in the [prior mixed estimate](rough-rank-five-least-prime-mixed-receipts.md#3-substitution-without-overlapping-debits)
are unchanged. Replacing its old mixed receipt by $.00780487$
takes its sufficient upper endpoint from $9.513731502425773682$
to $9.512218562425773682<9.512219$.

## 3. Integer replay

Run [the standalone verifier](verify_rough_rank_five_tail_cubic_marker_upper.py).
In the double integral use $v=x+z$ and $y=2(x-a)/(v-2a)$.
The Jacobian is $(v-2a)/2$. In each rectangle take $v$ at its lower
end in the negative linear term and at its upper end in the
increasing diagonal quadratic and cubic terms. Use the smallest
possible $(x-z)^2=(v-2a)^2(1-y)^2$ and the least adverse coefficient
of this negative term. Choose the supported level and denominator
at their adverse corners. The one-mark price uses the initial
formula $f_*(s)=\log(s-1)$ for $2\le s\le4$, with 32 positive terms
of the atanh series rounded down. The last one-arm mass check
uses lower rectangles in the recurrence
$h_{j+1}(s)=\int_1^{s-1}h_j(u)\,du/u$ starting from
$h_0=1_{[1,\infty)}$. These computations check angular main-term
constants, not any conjectural factorization of the reflected counts.
