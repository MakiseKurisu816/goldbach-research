# Power saving for the completed boxes near two square-root moduli

GPT and ZL · Research note

There is an unconditional cancellation estimate for genuine nonzero frequencies of the [balanced Type II reduction](balanced-two-sided-type-ii.md). Namely, the contribution from completed moduli $a=rde$ and $b=uf$ both in $[N^{.49},N^{.51}]$ can be removed in the limiting fixed-target variance. This is a deletion of a part of the actual remaining geometry, not a bound on the boxes outside this band.

Use the ordered limits and the balanced sector $N^{1/3}<r\le N^{1/2-\epsilon}$ of the preceding notes. Choose the two short log-divisor cutoffs $U_k,U_p<N^{.1}$, which is allowed by the asymmetric construction. On the two square-root bands the central support makes both long-factor requirements automatic. Indeed the free variables in the expanded lattice are $x/a$ and $(N-x)/b$, both of order at least $N^{.49}$ before multiplication by $e$ or $f$. Thus the Fourier completion here has a **smooth** radial weight. For disjoint accounting, take this rectangular restriction on $a,b$ immediately after expanding the two-sided Type II formula; the options for low-product or imbalanced removal can then be applied on its complement.

In every dyadic block $a\asymp M$, $b\asymp B$ of this band, let $Z_r$ denote the contribution of its true lattice terms to the row with least prime $r$. We prove
~~~math
        \sum_r |Z_r|\ll N^{.996},
        \qquad
        \sum_r r|Z_r|^2=o(H^2).
~~~
All estimates below keep one even target $N$ fixed. The second bound follows from the first and $|Z_r|\ll (N/r)N^{o(1)}$, since every central $k$ permits only divisor-bounded label multiplicity at $k$ and $N-rk$.

## 1. Separation at a fixed target

To prove the first bound attach arbitrary coefficients $\gamma_r$ of modulus at most one to the actual prime labels. Complete as in the [nonzero-mode formula](balanced-type-ii-completed-nonzero-modes.md); the zero mode is negligible by the harmonic Möbius cancellation in $d$. In that cancellation the bounds on $a$ and $b$ restrict $d$ and $u$ to intervals after the other labels are fixed. Also discard $h\mid N$, $h>N^{.0045}$ before completion, by the power-saving lattice bound there, taking the error with the arbitrary signs on $r$. Its total absolute row cost is $N^{.9955+o(1)}$, which is included below. Neither step uses an average of targets.

The logarithm from the branch $e=1$ is $\log(x/a)$, which separates into $\log x$ and $\log a$, and similarly for $f=1$ on the opposite arm. The factor $1/\log(x/r)$ is separated exactly by
~~~math
            \frac{1}{\log(x/r)}
               =\int_0^\infty (N/r)^{-s}(x/N)^{-s}\,ds .
~~~
The tail $s>S$ for a fixed sufficiently large $S$ has power-small error in the true lattice sum since $x/r\gg N^{1/2}$. On $0\le s\le S$ the first factor is absorbed into the coefficient containing $r$, and the second is uniformly smooth on the central radial support. The factor $1/\log(N-x)$ is already radial. Consequently, for each of finitely many log branches, each $s$ and each $h$, the coefficients can be grouped as $\alpha_a,\beta_b$, with
~~~math
  \|\alpha\|_2\ll M^{1/2}N^{o(1)},\qquad
  \|\beta\|_2\ll B^{1/2}N^{o(1)}.
~~~
Indeed $\alpha_a$ sums over the divisors $rde=a$ with the arbitrary factor $\gamma_r$ and genuine prime restriction on $r$; $\beta_b$ sums over $uf=b$. Divisor multiplicities and the log weights cost $N^{o(1)}$. No smoothness of either coefficient is required. The unit restrictions on each side are included in those coefficients; $(a,b)=1$ remains in the Kloosterman sum.

## 2. The trilinear bound

For $n\asymp F$ of either sign, the remaining phase is $e((N/h)n\overline a/b)$. The smooth completion amplitude and its scaled derivatives in $a,b,n$ are $O(N^{1+o(1)}/(MBh))$ with rapid decay when $F N/(MBh)$ is large. This follows from the uniformly smooth radial Fourier transform in the preceding step; ordinary three-variable partial summation reduces to the same trilinear estimate on subintervals. In particular $|n|>N^{.001}MBh/N$ costs a power-small error by choosing a sufficiently large fixed derivative order. If that threshold is below $1$, all nonzero frequencies are in the tail.

For the other frequencies use [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) with $\vartheta=N/h$. Apart from $N^{o(1)}$ and arbitrarily small fixed exponent losses, the bound on a frequency block is
~~~math
 \frac{N}{MBh}\sqrt{MBF}
 \left(1+\frac{(N/h)F}{MB}\right)^{1/2}
 \left((FMB)^{7/20}(M+B)^{1/4}
              +(FMB)^{3/8}(FM+FB)^{1/8}\right).
~~~
The first prefactor is at most $N^{.5005}$ by the frequency cutoff, and the phase factor is at most $O(N^{.0005})$. In the stated modulus band, $F\ll N^{.0255}$, so the two bracket exponents are at most $.493425$ and $.459$. The retained total is therefore $O(N^{.995})$ upon choosing the theorem's exponent loss small enough. Summing all dyadic frequency blocks, the $N^{o(1)}$ possible divisors $h$, and the bounded $s$ integral, and restoring the $N^{.9955+o(1)}$ large-$h$ error, gives the stated conservative $N^{.996}$ bound. Since the $\gamma_r$ were arbitrary, this bounds the sum of absolute row contributions. This is a genuine fixed-target estimate on nonzero frequencies, but it supplies no power saving for every other dyadic box.

## A wider criterion in completed exponents

The same proof gives a power saving on any fixed compact set of dyadic scales with a strict margin in both inequalities
~~~math
 \frac7{10}s+\frac14 m<\frac{17}{20},
 \qquad
 \frac78 s+\frac18 m<1,
 \qquad
 s=\log_N(MB),\quad m=\max(\log_N M,\log_N B).
~~~
Here take the log-divisor cutoffs small enough that the free-variable constraints are automatic on the compact set. To derive the inequalities take $h\le N^\eta$ and $F\ll N^\kappa MBh/N$ with $\eta,\kappa$ arbitrarily small fixed positive numbers after the margins are specified. The two trilinear terms including the completion prefactor have exponents at most
~~~math
 \frac3{20}+\frac7{10}s+\frac14 m+O(\eta+\kappa+\varepsilon'),
 \qquad
 \frac78s+\frac18m+O(\eta+\kappa+\varepsilon'),
~~~
where $\varepsilon'$ is the arbitrarily small theorem loss. The discarded primitive tail costs $N^{1-\eta+o(1)}$ in the sum of absolute row contributions. The dyadic-box proof avoids any nonseparable angular cutoff. In particular when $s=1$, the first condition is $m<3/5$, not $m=1/2$: near the product threshold the removal covers unequal moduli as well. These inequalities do not cover all large-product boxes.

## Very low nonzero frequencies in larger-product boxes

Some larger-product boxes fall outside the full-box criterion, but their low nonzero frequencies can still be removed. Use a smooth dyadic cutoff in $|n|\asymp F=N^\lambda$, with $\lambda\ge0$ and $\lambda<s-1$ (fixed slack). The same compact-central assumption on the two free variables is used. In this band $(N/h)F/(MB)\ll1$, irrespective of $h$. Thus the same Bettin–Chandee and partial-summation argument gives absolute row-sum exponent at most
~~~math
 \max\{1-.15s+.25m+.85\lambda,\ 
        1-.125(s-m)+\lambda\}+o(1).
~~~
This time one cannot bound the absolute size of a partial Fourier row by its original lattice count: they are not the same row. Instead use the pointwise absolute sum of the completed terms in this dyadic block. There are at most $(M/r)N^{o(1)}$ labels on the first side in each row and $BN^{o(1)}$ on the other; the coefficient size is $\ll N^{1+o(1)}/(MBh)$ per frequency. Since $a$ is a multiple of $r$, any nonempty row has $r\ll M$ and the endpoint rounding in this label count is harmless. This gives the crude row bound $N^{1+o(1)}F/r$. It follows that the partial frequency block is negligible in weighted square norm provided, with fixed margins,
~~~math
  1.85\lambda<.15s-.25m,\qquad
  2\lambda<.125(s-m).
~~~
The primitive completion index $h$ may already have been truncated power-efficiently before making this frequency split. This removal is a genuine estimate for a part of the nonzero sum in higher-product boxes, but it only covers low frequencies, not the full natural frequency range.
