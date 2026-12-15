# Keeping the smooth reciprocity phase at the natural completion scale

GPT and ZL · Research note

In [Pascadi, *Sums of Kloosterman fractions and applications*, v1](https://arxiv.org/html/2611.34917v1), the term $|\vartheta|F^2$ in the bound (4.11) is a payment for discarding a smooth reciprocity phase in (3.13)–(3.16). At the scale of the binary Goldbach lattice this phase can instead be separated. Below is the resulting narrow fixed-target application. The version used is a modification of the proof, not an assertion that the stated Theorem 4.7 already omits that term.

## 1. Retain the phase in the switched divisors

Use $M,B$ for the two modulus lengths, $M\ge B$, and write $F$ for the length of the positive frequency variable (a negative dyad is handled by reversing $\vartheta$). In the notation of the source propositions replace their length $N$ by $B$ and their length $A$ by $F$. Suppose that $|\vartheta|F/(MB)\le X^\epsilon$ with all parameters of polynomial size in the fixed target scale $X$. We allow losses that are arbitrarily small powers as $\epsilon$ and the other smoothness reserves decrease.

At (3.13), keep the real term
~~~math
                e\!\left(-\frac{\vartheta d a_1}{g g_2 u_1 u_2\ell_2}\right).
~~~
On a fixed signed dyad $|d|\asymp D$ this phase is a smooth function of the product
~~~math
 z=\frac{(|d|/D)(a_1/F)}
 {(g/G)(g_2/G_2)(u_1/(B/G))(u_2/(B/(GG_2)))(\ell_2/L)} .
~~~
All factors here are on compact positive intervals. Its scalar frequency is of size
~~~math
 \left|\frac{\vartheta F D G}{B^2 L}\right|
          \ll \frac{|\vartheta|F}{MB}
~~~
by the original $D\ll BL/(GM)$ range. Fourier expand a smooth compactly supported extension of this function in $\log z$. The Fourier $L^1$ norm is bounded by a fixed power of $1+|\vartheta|F/(MB)$ by differentiating twice. Each Fourier character separates into unit complex powers. The powers of $g,g_2,u_1,u_2$ belong to the external variables of (3.22)–(3.24) and disappear in absolute value there; those of $d,\ell_2$ multiply the bounded coefficient $\gamma_{\ell_1,\ell_2,d,g}$. In the subsequent argument for (3.18) these coefficients are independent of $u_1,u_2$ and enter only by their upper bound after squaring, which remains unchanged. The power of $a_1$ merely changes one frequency sequence. Polarization of the sesquilinear inner sum in (3.18) reduces it to the same-sequence bounds for four combinations of the two sequences; taking absolute values and summing the external variables is compatible with this reduction. The norms are changed only by absolute factors.

This keeps the exact arithmetic phase and leaves the remaining estimates of Propositions 3.5–3.8 and 4.6 in force; the term from (3.16) is not charged. At the short tolerance $|\vartheta|F/(MB)\le X^\epsilon$, the use of $|\vartheta|F\le MB$ in Proposition 4.6 is (in its notation) the final bound on $M_1H/(RS^2 C^2)$. The displayed preceding bound is proportional to $|\vartheta|F GD/(B^2L)\ll|\vartheta|F/(MB)$, so increasing the arbitrarily small reserve there suffices. Reciprocity for interchanging the two modulus lengths at the start, if necessary, is separated in the same way with product $a/(m n)$ at the same scalar scale. For our application both modulus labels are already coprime to the fixed multiplier. None of the arithmetic congruences or zero-index exclusions in the proof is changed.

Thus on this scale, up to the small reserve losses, one may use (4.11) without its $|\vartheta|F^2$ contribution, retaining the alternative (4.12) for the last term. In particular the bound for the squared trilinear sum, divided by its three coefficient norms squared, is at most a small-power factor times
~~~math
 \frac{M^2}{L}+\frac{M^{3/2}F}{\sqrt L}
  +\frac{MB\sqrt F}{L^{3/2}}
  +F B^{3/2}L^2
        \left(1+\frac{|\vartheta|F M^3}{B^3L^8}
                   +\frac{M^6}{B^4L^{14}}\right)^{1/8}.
~~~

## 2. A both-large box without a factorability input

Return to the [original completed rows](balanced-type-ii-completed-nonzero-modes.md). The modulus labels have lengths $M,B$, the true fixed multiplier is $\vartheta=X/h$, and $F\ll X^\kappa MBh/X$ after smooth truncation. The right and left coefficient sequences can be the original signed modulus coefficients; the latter can absorb arbitrary signs on the true row $r$ (the label factorization has only divisor-bounded multiplicity). Smooth dependence of the original Poisson coefficients on both moduli and frequency is separated on normalized rectangular dyads as in the earlier completed estimates. All three squared coefficient norms are at most their respective lengths times small-power losses; the completion weight is at most $X/(MBh)$.

Take both modulus exponents $.520$, least prime exponent $.485$, and auxiliary amplifier $L=X^{.045}$. At the natural frequency exponent $.040$ the first three displayed squared-bound exponents are $.995$, $.7975$ and $.9925$. The last has base exponent $.910$ and largest parenthesis exponent $.680$, giving $.995$. The same strict margins hold with small Fourier and primitive reserves. Applying the completion weight and coefficient norms gives row $L^1$ exponent at most $.9975$ before reserves, hence a power saving. The true nonzero block has the usual pointwise bound as original lattice subtotal minus explicit zero mode, so the weighted squared row norm is negligible.

Here the shared-factor Gram first wall fails ($.485+.520=1.005$), and there is no need to expand the right Möbius coefficient or expose any long smooth atom. The earlier [Bettin–Chandee sufficient polygon](balanced-type-ii-square-root-kloosterman-boxes.md) also fails at these completed scales. This is still a narrow near-square region: for example the base $M^2/L$ and $F B^{3/2}L^2$ terms already preclude the same argument at symmetric exponent $.60$. The result is for the actual whole centered box, not a prior projection onto a subset of characters.

## 3. An explicit asymmetric polygon

Write $m=\log_X M$, $n=\log_X B$, with $m\ge n>1/2$. The same modified bound covers the open region
~~~math
                         \tfrac72 m+\tfrac94 n<3
~~~
with fixed slack. Take amplifier exponent $\ell=2m-1+\epsilon_0$ for a small fixed $\epsilon_0>0$ and natural frequency exponent $f=m+n-1$ before primitive and Fourier reserves. The first three squared-bound exponents are
~~~math
 1-\epsilon_0,\qquad
 \tfrac32m+n-\tfrac12-\tfrac12\epsilon_0,\qquad
 1+\tfrac32(n-m)-\tfrac32\epsilon_0.
~~~
They are all below $1$ on this region. In the last parenthesis the two nonconstant powers are $8-12m-2n-8\epsilon_0$ and $14-22m-4n-14\epsilon_0$. The former is positive and larger for the indicated small reserve. Thus the final squared-bound exponent is $\tfrac72m+\tfrac94n-2+\epsilon_0$, below $1$ if the reserve is smaller than the slack. As before this is precisely sufficient for a saving in the row $L^1$ bound. The statement with $m<n$ follows by the smooth reciprocity exchange in §1.

For example $m=.532$, $n=.503$ and least-prime exponent $.4985$ give strict margin with the least-prime congruence beyond the original first wall in either orientation. The least-prime cofactor still exceeds the tagged prime on the fixed central support by a power. The Bettin–Chandee polygon is not available ($.7(.532+.503)+.25(.532)=.8575$). This is a no-atom bound just as in §2, and is still confined to near-square products.
