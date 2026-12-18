# Small reduced moduli in the near-half Möbius transition

**GPT and ZL** · 18 December 2026 · research note

Let $X=N$ be fixed even, $L=\log X$, $Q\asymp\sqrt X$, and use the same complete reduced numerator fibers and natural half-width $O(X^{-1})$ as in [the signed long-free aggregate](fixed-even-both-unit-long-free-hb-aggregate.md). Inside the genuine near-half Möbius term, take smooth literal dyads $k\asymp K,w\asymp W$, with $K,W$ within fixed logarithmic factors of $\sqrt X$, $KW\asymp X$, the original total-product phases and smooth gates, and $(kw,q)=1$. For every fixed $0<\delta<1/4$, the part of this left sum arising from the $w$-unit inclusion–exclusion divisors $d\mid q$ with $t=q/d\le X^{1/4-\delta}$ has summed complete numerator square norm $O_A(X^2L^{-A})$, for every fixed $A$. In particular its pairing with any deterministic actual right polynomial of divisor-moment square mass $O(XL^C)$, after its true $q$-unit restriction, is $o(H)$.

The coefficient on $k$ must be the actual $\mu(k)$, not a generic divisor-bounded factor. It is supplied on the marked near-half term by the exact signed HB3 aggregate, valid for $k<M^2$ with $M=\lceil X^{1/3}\rceil$. Its double-mark correction is separately estimated only on the selected right opening described in that note. The present result does not cover larger reduced moduli, arbitrary hard $q$-dependent gates, or the remaining same-target sign. The label $t=q/d$ is an inclusion–exclusion modulus, not a statement about covering all fibers of small or large original $q$.

## 1. Exact rescaling at a unit divisor

Use $F_\beta(k/K,w/W)$ with the common scaled derivatives bounded by fixed logarithmic powers. If $d\mid w,q$, let $w=dj$. For $t=q/d$ a one-dimensional Poisson summation on $j$ gives the actual left tag
$$
 \frac{W}{d}\sum_{h\in\mathbb Z}
 \sum_{\substack{k\asymp K,\ (k,q)=1\\ak\equiv-h\bmod t}}
 \mu(k)\widehat F_{k,\beta}(Wh/q).
$$
The hat is a transform in the second scaled coordinate only. For fixed $h,q,\beta$ its sup norm and total variation as a function of $k$ are $O_B(L^C(1+|h|W/q)^{-B})$, using whatever finite set of derivatives is needed. Therefore weighted partial summation, followed by Cauchy in $h$ with summable decay at scale $q/W$, costs only a fixed logarithmic power. When $t>1$, only $(h,t)=1$ arises, and $a\mapsto-h\bar a\bmod t$ maps the reduced residues modulo $q$ to unit residues modulo $t$ with at most $d$ lifts. When $t=1$ the unique residue is used and this conclusion still holds, including the zero dual. Thus the amplitude squared costs the outside scale $d(W/d)^2\ll Qt L^C$.

## 2. Möbius distribution with the extra $q$-unit condition

Use the exact convolution
$$
 \mu(k)1_{(k,q)=1}=\sum_{\substack{gm=k\\p\mid g\implies p\mid q}}\mu(m).
$$
In a unit progression modulo $t$ only $(g,t)=1$ survives, and dividing by $g$ simply permutes that progression. Cauchy over $g$ with weights $1/g$, whose sum over $q$-smooth integers is at most $L^C$, introduces a factor $g$ for the square norm at that $g$. Define $M_{g,t}$ as the maximum, over unit residues and partial endpoints in the $K/g$-scale interval, of the usual unweighted $\mu$-sum there. Also let $S_{g,t}$ bound the complete unit-residue square norm in $m$, with any transformed and rescaled weights after division by their logarithmic and dual-decay factors. We have
$$
 S_{g,t}\ll(K/g)M_{g,t},\qquad
 S_{g,t}\ll(K/g)(1+K/(gt)).
$$
For the first use the maximum over a residue, after partial summation, and the total absolute mass of all residues. For the second use the maximum number of integers in a residue and $|\mu|\le1$. The estimates hold uniformly for any endpoint in the actual compact interval and any $g\le O(K)$, with constants enlarged when $K/g\asymp1$.

Cauchy over the selected $d$-divisors costs $\tau(q)$. As $t$ and $\operatorname{rad}g$ are coprime, all eligible $q$ are divisible by $t\operatorname{rad}g$, and
$$
 \sum_{\substack{q\asymp Q\\t\operatorname{rad}g\mid q}}\tau(q)
 \ll \frac{Q}{t\operatorname{rad}g}\tau(t)\tau(\operatorname{rad}g)L .
$$
This follows by writing the multiple explicitly and using the ordinary divisor mean. Combining with $Qt$ above gives the bound
$$
 Q^2 L^C\sum_{g\le O(K)}\frac{\tau(\operatorname{rad}g)}{\operatorname{rad}g}
        \sum_{t\le T}\tau(t)\,g S_{g,t},\qquad T=X^{1/4-\delta}.
$$
No distribution of the originally masked Möbius sequence in progressions has been assumed. The Möbius signs on the short core are kept throughout.

For $g\le X^\delta$, the Möbius Bombieri–Vinogradov range at length $K/g$ covers all $t\le T$ with a fixed power of room. The ordinary centered version (see the discussion and Theorem 1.1 in [Granville–Shao](https://doi.org/10.1017/fms.2018.14), or [Iwaniec–Kowalski, Theorem 17.4](https://doi.org/10.1090/coll/053)) can be used in maximal uncentered form here. To see the upgrade, subdivide into a grid of $L^{C'}$ endpoints, apply the standard bound at each, and control increments by the trivial number of integers per residue plus its unit average: their sum over moduli is $O((K/g)L^{1-C'}+T)$. Very small endpoints up to $(K/g)L^{-C'}$ are handled the same way; all other endpoints still have the fixed power of room in the range of moduli. For the subtracted unit averages, $\sum_{m\le y,(m,t)=1}\mu(m)\ll_A y L^{-A}$ uniformly at polynomial $y$, by the same $t$-smooth convolution and Rankin splitting as in the long-free note, now using the ordinary quantitative Möbius sum. For quite small endpoints use the trivial mass. Summing $1/\phi(t)$ costs only a log. Finally insert $\tau(t)$ by Cauchy, using $M_{g,t}\ll K/(gt)$ and $\sum_{t\le T}\tau(t)^2/t\ll L^C$. Thus the small-$g$ portion of the energy is
$$
 \ll_A Q^2K^2 L^{-A}\sum_g\frac{\tau(\operatorname{rad}g)}{g\operatorname{rad}g}.
$$
The last sum converges by its elementary Euler product.

For $g>X^\delta$ use the second, elementary bound for $S_{g,t}$. The two resulting contributions are bounded by
$$
 \ll X^\varepsilon (Q^2 K T+Q^2 K^2 X^{-\delta/2}).
$$
Here $\sum_{g\le O(K)}\tau(\operatorname{rad}g)/\operatorname{rad}g\ll_\varepsilon X^\varepsilon$ by Rankin, and the tail of $\sum_g\tau(\operatorname{rad}g)/(g\operatorname{rad}g)$ is $O(X^{-\delta/2})$, using convergence with $g^{1/2}$ inserted. Both terms have a fixed power of room. Since $Q^2K^2\le X^2 L^C$, this proves the stated arbitrary logarithmic saving. Pair by Cauchy with the true right unit norm from the long-free note and integrate the natural width. This is an exact deletion of the small reduced-modulus part of the near-half arithmetic transition, not a bound for the surviving larger-$t$ component.
