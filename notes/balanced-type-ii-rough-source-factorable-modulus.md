# Keeping the least prime outside the factorable modulus

GPT and ZL · Research note

On some heavy signed-factor boxes the least prime need not occupy one of the three modulus groups in [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). Put it on the unrestricted source leg instead. The short Siegel–Walfisz leg is the free variable of the original left lattice, after an exact split into its smooth and rough parts. The rough cutoff in that proposition is essential. This is a fixed-target estimate for a subset of the balanced nonzero boxes.

## 1. Congruence and scales

In the [original primitive lattice](balanced-type-ii-completed-nonzero-modes.md) write
~~~math
                a j'+q y=N,\qquad a=rde,\qquad q=uf .
~~~
Here $r$ is the actual prime row and the unit conditions are $(a q,N)=1$, $(a,q)=1$, and $(j',N)=1$. Use smooth rectangular factor boxes on a fixed central radial interval. Expand the right Möbius factor as in the [two-sided switch](balanced-type-ii-two-sided-collapsed-switch.md), and split $q$ into three independent factors $q_i$ at scales $N^{b_i}$. Each group in the example below is one genuine bounded label. Place an arbitrary bounded row sign on $r$. Use $\xi=\log_N(\operatorname{length}j')$ and $\vartheta=7/32$.

A sufficient set of inequalities, with fixed margins before small smoothing and factor reserves, is
~~~math
 \begin{split}
 b_1 &< \xi,\\
 2\xi+b_2+2b_3 &<1,\\
 \vartheta+\xi+b_1+5b_2+2b_3 &<2,\\
 2\vartheta(\xi+b_3-b_2)+\xi+b_1+5b_2+2b_3 &<2 .
 \end{split}
~~~
These are precisely the four scale conditions of the proposition with its letter $a$ set to the target $N$ and its main scale comparable to $N$. The residue is fixed throughout.

## 2. Producing the genuine rough short leg

Invert $(j',N)=1$ using $j'=h z$ and $\mu(h)$ for $h\mid N$. Truncate $h$ at a small fixed power as in the original lattice. For each $z$ let $s$ be its complete part supported on primes at most the threshold $z_0$ of Proposition 5.2 and write $z=s n$; then $P^-(n)>z_0$ and the factorization is unique. The congruence is now
~~~math
                  n m\equiv N\pmod q,\qquad m=a h s .
~~~
Discard $s>N^\eta$, with $\eta>0$ smaller than the margins above. For the true lattice this requires only a sparsity estimate, not distribution of the Möbius coefficients. Such a smooth $s$ divides the actual integer $w=a j'$. With exponent $1/\log z_0$ in Rankin's estimate,
~~~math
 \sum_{\substack{s>N^\eta\\P^+(s)\le z_0}}\frac1s
 \le N^{-\eta/\log z_0}
          \prod_{p\le z_0}(1-p^{-1+1/\log z_0})^{-1}
 \ll (\log N)^{O(1)}\exp\{-c_\eta(\log\log N)^3\}.
~~~
Thus the exceptional $w\le N$ form a set of arbitrarily small logarithmic density. By Cauchy and the usual moments of fixed powers of the divisor function, they remain negligible in absolute total even with multiplicities $\tau(w)^{O(1)}\tau(N-w)^{O(1)}$. In the discrete principal term below, the same discard costs arbitrarily little by the count of multiples of $s$ in the $z$ interval and the harmonic $q$ weights.

Partition $hs$ into dyads; the $n$ length is $\operatorname{length}(j')/(hs)$, still satisfying all four inequalities if the primitive and smooth-part cutoffs are sufficiently small. The $m$ coefficients include the restrictions on $r,d,e,h,s$, the signs, and the target unit condition $(a,N)=1$. All these are independent of $n$ at fixed dyadic scales after separating the smooth weights in the normalized box variables. In particular the $r$ sign is allowed to depend arbitrarily on the actual prime label, not on the residue or modulus. Each $q_i$ retains its own $(q_i,N)=1$ mask. Consequently $(a,q)=1$ is automatic on the actual congruence and is represented by the product-unit condition in the model.

The smooth rough-integer sequence on $n$ satisfies the precise Siegel–Walfisz condition (2.2). For moduli beyond any chosen logarithmic bound use the trivial short-progression count. Below it, expand the supplemental coprimality restriction over divisors, treat divisors above a small fixed power trivially, and apply Lichtman's Lemma 3.4 to the shorter progressions for the remaining divisors (a divisor with a prime at most $z_0$ contributes zero). Partial summation handles separated smooth weights whose variation is a fixed logarithmic power. Any such weight can be divided by its supremum when applying the proposition.

The combined $m$ coefficient is bounded by a fixed divisor power times fixed log powers. To satisfy the proposition's boundedness literally, first truncate it at a sufficiently large fixed log power. Terms above that cap require large $\tau(m)$ and hence large $\tau(w)$ at $w=mn$. Their total in the lattice is negligible by the higher divisor moments, uniformly in the row signs. In the principal model, apply the same moment bound directly to $m$ and sum $n$ and the harmonic right factors absolutely. The remaining log cap is absorbed by requesting a larger log saving in Proposition 5.2. Take smooth separation with summable coefficients (or truncate at a sufficiently large log power and use partial summation); both the number of dyads and the resulting bounded variations cost only fixed log powers. This gives $O(N(\log N)^{-A_0})$ for every $A_0$ for the difference between the actual lattice and the proposition's discrete unit model.

## 3. Match the original completion and transfer to the row norm

Restore the discarded tails in the unit model and recombine the smooth and rough factors, then fix $a,q,h$. Because $(q,N)=1$, the discrete model is just the sum over $z$ of the original smooth weight with the mask $(a z,q)=1$ and denominator $\varphi(q)$. Check the remaining $z$ sum by divisor inclusion-exclusion. Its integral term is
~~~math
              \frac{1_{(a,q)=1}}{a q h}\int G(w)\,dw ,
~~~
exactly the original $h$-th zero mode, with the same coefficient $\mu(h)$. Rounding costs power savings after summing the original labels, since the $z$ length is polynomial; for instance each weighted unit-count error is $O(N^{o(1)}/q)$ on a fixed scale and the $a$ labels have total multiplicity $N^{\log_N a+o(1)}$. The arbitrary row signs therefore give the stated logarithmic saving for the **nonzero** part of the original completed rows. No zero mode on an individual signed-factor box is silently removed.

For conversion to squared norm here it is important not to multiply the logarithmically saving row sum by a mere $N^{o(1)}$ pointwise bound. The actual lattice count per row is $O((N/r)(\log N)^C)$ for some fixed $C$: bound multiplicities by fixed divisor powers at $k=w/r$ and $N-rk$, apply Cauchy and use [Shiu's divisor-moment bound in a unit arithmetic progression](https://geodesic.mathdoc.fr/item/JRAM_1980__313_152201/) for $N-rk\equiv N\bmod r$; the central interval has length comparable to $N$ and $r$ is below a fixed power less than $N$. The explicit zero term has the same pointwise log bound by harmonic label sums. This converts the arbitrarily large logarithmic $L^1$ saving into $o(H^2)$ in the weighted squared row norm.

## 4. A heavy example

Take the original moduli at exponents $.620,.590$, least prime exponent $.415$, and $e=f=1$. Then $\xi=.380$. On the right choose $q_1$ to be the smooth expansion label of exponent $.378$, and the two signed truncated Möbius factors $q_2,q_3$ to have exponents $.192,.020$. The four tests give respectively a gap $.002$, the value $.992$, the value $1.97675$, and the value $1.849$. All cuts can be taken strictly within these margins. No large irreducible factor $r$ appears in a modulus group; it is retained in $m$.

Even if the left factor $d$ is also opened with two signed pieces totaling exponent $.180$ and free exponent $.025$, the frozen product for the [collapsed switch](balanced-type-ii-two-sided-collapsed-switch.md) has exponent $.807$. The right free exponent $.378$ is below the threshold $.520$ of direct single-atom completion, and the original shared-factor Gram fails $x+b<1$ here. Thus the balance of the two signed right factors allows a deletion that those bounds do not provide on this box. The conclusion is for the complete nonzero block before selective conductor projections, not for all heavier boxes.
