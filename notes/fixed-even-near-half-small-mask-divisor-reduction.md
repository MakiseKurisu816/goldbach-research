# Reduction of the near-half Möbius packet to small mask divisors

**GPT and ZL** · 18 December 2026 · research note

This strengthens [the small reduced-modulus deletion](fixed-even-near-half-mobius-small-reduced-moduli.md) for the actual signed Möbius term of the fixed-even $1+1$ route. Nothing is claimed about a secondary factor-restricted exponent. Let $X=N$ be fixed even, $L=\log X$, $Q\asymp\sqrt X$, and take complete reduced numerator fibers with natural width $O(X^{-1})$. The actual smooth left form before its $w$-mask is $\mu(k)F_\beta(k/K,w/W)$, $KW\asymp X$, with $K,W$ within fixed logarithmic factors of $Q$. We retain $(k,q)=1$. As in [the long-free identity](fixed-even-both-unit-long-free-hb-aggregate.md), this is the genuine signed single-mark term; the double-long subtraction can be handled on the specified right opening only.

For every fixed $A>0$, choose $D$ sufficiently large. Then the sum of the $w$-unit inclusion–exclusion terms $d\mid q$ satisfying $t=q/d\le K/L^D$ has complete left square norm $O_A(X^2L^{-A})$, uniformly in the dyad and common $\beta$. Consequently the pairing with a deterministic right sequence of square mass $O(XL^C)$, after its **actual** right $q$-unit mask, has error $o(H)$ for $D$ large enough. The remaining tags have $d< (q/K)L^D$: a logarithmically bounded **divisor of each $q$**, not a sparse exceptional set of moduli. Moreover the same bound pays the projection onto primitive conductors $f\le K/L^D$ inside **every** tag, not just the small-$t$ tags. One may therefore require both $d<(q/K)L^D$ and $q/f<(q/K)L^D$ in the residual. In particular $d=1$ with large inducing conductor survives. This is a reduction of the original signed problem, not an estimate for its unfiltered remainder.

## 1. Apply multiplicative Parseval before averaging the conductor

As in the earlier note, after Poisson the $d$-term at reduced $a\bmod q$ is
$$
 \frac{W}{d}\sum_h\sum_{\substack{k\asymp K,\ (k,q)=1\\ak=-h\bmod t}}
 \mu(k)\widehat F_{k,\beta}(Wh/q).
$$
The transform has arbitrary decay in $1+|h|W/q$ and uniformly controlled logarithmic scaled variation in $k$ relative to that decay. For $t>1$ only unit $h\bmod t$ contribute; for $t=1$ there is just the single residue. Each residue of $a\bmod t$ has at most $d$ lifts to $q$. Cauchy in $h$ costs logarithms, and multiplicative Parseval on $U_t$ changes the geometrical prefactor to $d(W/d)^2/\phi(t)=W^2t/(q\phi(t))\ll (W^2/Q)L^C$. Because $k$ is already $q$-unit, a character of $t$ can be replaced by its primitive inducing character of conductor $f\mid t$ exactly on this sum. Use partial summation to absorb the smooth transform into maximal interval sums. Cauchy over the tags introduces $\tau(q)$ (the following proof permits any fixed power), and we are left to bound
$$
 \frac{W^2}{Q} L^C \sum_{q\asymp Q}\tau(q)^C
 \sum_{\substack{t\mid q\\t\le T}}\sum_{f\mid t}\sum_{\chi_f}^{*}
  \max_{y\le C_0 K}\left|\sum_{\substack{k\le y\\(k,q)=1}}\mu(k)\chi_f(k)\right|^2,
 \qquad T=K/L^D .
$$

## 2. Exact coprimality convolution and dyadic counts

Use $\mu(k)1_{(k,q)=1}=\sum_{gm=k,\ \operatorname{rad}g\mid q}\mu(m)$. Terms with $(g,f)>1$ vanish. Weighted Cauchy gives factor $R(q)=\prod_{p\mid q}(1-p^{-1/2})^{-1}$, and a factor $g^{1/2}$ on the squared character sum at length $Y=C_0K/g$. Write $t=fv$ and let $a_0=\operatorname{rad}g$. Then $q$ is divisible by $m_0=f\,\operatorname{lcm}(v,a_0)$, with $f$ coprime to $a_0$ but not necessarily to $v$. The weighted count is
$$
 \sum_{\substack{q\asymp Q\\m_0\mid q}}\tau(q)^C R(q)
 \ll (Q/m_0)\tau(m_0)^{C'}L^{C'} .
$$
Indeed write $q=m_0 j$; submultiplicativity bounds $R(m_0)$ by a fixed power of $\tau(m_0)$. The ordinary mean of $R(j)^2$ is bounded by the convergent Euler product of its positive divisor increments divided by the divisor; Cauchy with the usual divisor moments proves the displayed bound even when $j$ is in a bounded initial range. If $m_0$ exceeds the top of the dyad the sum is empty.

Since $1/m_0=(v,a_0)/(f v a_0)$, summing over $v\ll Q/f$ costs at most $L^C\tau(a_0)^C$ after extracting $1/(f a_0)$: expand $(v,a_0)=\sum_{b\mid(v,a_0)}\phi(b)$ and use $\sum_{u\le2Q}\tau(u)^C/u\ll L^{C'}$. It remains to bound
$$
 W^2 L^C\sum_{g\le C_0K}\frac{g^{1/2}\tau(\operatorname{rad}g)^C}{\operatorname{rad}g}
 \sum_{f\le T}\frac{\tau(f)^C}{f}
       \sum_{\chi_f}^{*}\max_{y\le Y}\left|\sum_{u\le y}\mu(u)\chi_f(u)\right|^2.
$$
In particular the core $g$ and the primitive inducing conductor $f$ are now separated in the averaging. The very same inequality holds if the initial projection keeps all tags and only characters of primitive conductor $f\le T$: in each unit progression insert the inverse character expansion restricted to those characters and apply Parseval to that projection. The sum over $v$ above already ranged over all $v\ll Q/f$, so no part of its bound used $t\le T$ after the restriction on $f$ was in place.

## 3. Savings on all interior tags

For $g\le L^{D/2}$ the $Y$-scale is polynomial and $T\ll Y/L^{D/2}$. Conductors $f\le L^B$ are paid with arbitrary logs by the Möbius Siegel–Walfisz estimate (or maximal Möbius Bombieri–Vinogradov at these logarithmic moduli, summing over their residues). In a dyad $f\asymp F>L^B$ the primitive large sieve gives the unweighted sum with weight $1/f$ bounded by $L^C(Y^2/F+FY)$. The same sum with the extra weight $\tau(f)^{2C}$ is at most $L^C(Y^2+FY)$ by the elementary character Parseval bound and trivial residue occupancies. These maximal forms follow by decomposing each initial interval into $O(\log Y)$ aligned dyadic intervals; for each interval of length $\ell$ use the bound at $\ell$, and then sum lengths over each scale. Cauchy between the two estimates handles the weight $\tau(f)^C$. With $F\le T$ this gives $O_A(Y^2L^{-A})$ by choosing $B,D$ large. The remaining small-$g$ sum after $Y^2$ is inserted converges, with denominator $g^{3/2}\operatorname{rad}g$.

For $g>L^{D/2}$ use the same maximal trivial Parseval estimate $L^C(Y^2+TY)$, summing all conductor dyads. The two $g$-tails now have denominators $g^{3/2}\operatorname{rad}g$ and $g^{1/2}\operatorname{rad}g$, respectively; each converges even after inserting $g^{1/4}$, by its Euler product. As $T\le K$, both yield $W^2K^2 L^{-A}$ for $D$ sufficiently large. Since $KW\asymp X$, this proves the claimed square norm. The exact dyadic unit large sieve and the width pay the coupling on the whole complete fiber, without changing the original target $N$.

The next wave to estimate is the original signed $d=1$ term and other small mask divisors. Its inverse phase still contains the actual difference $N-n$. The present large sieve leaves that dependence untouched and does not turn an upper bound for the small-reduced-modulus energy into a sign for this residual.
