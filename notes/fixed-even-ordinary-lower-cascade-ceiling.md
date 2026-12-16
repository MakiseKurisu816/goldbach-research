# A ceiling for the ordinary lower-sieve cascade in the 1.433 ledger

**GPT and ZL** · 17 December 2026 · research note

The [1.433 ledger][D] can still improve numerically. But **even granting unlimited sieve level and perfect prefix packing**, its original rough-lower/combined-upper argument cannot certify the paired sufficient threshold $.4269$ if the lower side uses only ordinary dimension-one lower-sieve prices. The optimistic certificate is still greater than $.57357$. This concerns the output of a particular bounding method, not a lower bound for the actual residual and not a limit on Goldbach.

## 1. What is held fixed

Use the original right weight $A$, left rough cutoff $\alpha=.1351$, central length $\xi=.998$, and the original physical center $m_0$ of [the ledger][D]. On each fixed even target the brackets are divided by the full binary scale $H=\mathfrak S(N)N/\log^2N$. In the notation of the ledger,
$$
 e_C+G=m_0-[R_\alpha,A]+S,\qquad S=G+[P,A].
$$
This augmented identity omits the nonnegative high-rank debit in the original direct identity. Thus it gives the same method the most favorable case. Dropping the positive bookkeeping allowance is also favorable.

We restrict the **certificate**, not the true count: its lower estimate $L_*$ for $[R_\alpha,A]$ comes only from ordinary linear lower-sieve prices on actual nonnegative right-source cells. A different admissible level may be chosen on each cell. Taking a maximum of finitely many valid certificates on the same cell, or falling back at even prefixes as in [the cascade][D], is allowed. Independent arithmetic credits, direct mixed estimates involving $S$ and $[R_\alpha,A]$, or changing the estimator itself, are not covered.

## 2. Saturate every cell

A right cell with angular mass $C$ has source mass $(\xi C+o(1))N/\log N$ in the normalization of [the direct ledger][A]. Its ordinary lower price at exponent $D$ is
$$
 \xi C\,\frac{e^{-\gamma}}{\alpha} f(D/\alpha).
$$
Indeed the dimension-one product for the left variable is asymptotic to $\mathfrak S(N)e^{-\gamma}/(\alpha\log N)$; the residue for the right source and its local coprimality factors are the ones of the original ledger. The normalized lower linear-sieve function $f$ is at most 1 (for example [Rosser's sieve][I], §1). Even-prefix fallback subtracts nonnegative differences of lower-sieve prices. Removing all such costs and putting $f=1$ everywhere would therefore give at most
$$
 L_* \ \le\ \xi C_A\,e^{-\gamma}/\alpha+o(1).
$$
Here $C_A$ is the total angular mass of the **original** $A$, not the enlarged combined weight. The bound still holds for the conditional actual-source bands in the newest note: their lower model is just a better permitted price within the same cell, not an additional contribution.

Meanwhile [the physical model][M] gives $m_0=\xi C_A C_B+o(1)$, and any valid uniform upper $U_*$ for $S$ is bounded below by the separately proved [original combined lower][S], $2.91896882+o(1)$. Consequently the optimistic upper certificate, even without debit or allowance, satisfies
$$
 m_0-L_*+U_* \ \ge\ 2.91896882+\xi C_A(C_B-e^{-\gamma}/\alpha)+o(1)
                    \ >\ .57357+o(1).                              \tag{1}
$$
The gap to $.4269$ is greater than $.14667$ within this architecture. Equation (1) bounds the **best output of those independent inputs**, not $e_C+G$ itself. In particular no amount of cap rearrangement alone can settle the sufficient criterion this way.

## 3. Two ways to see what has to change

**Independent bounds on the two terms cannot close the paired comparison.** Write $X=[R_\alpha,A]-m_0$. The exact identity is $G=S-X-e_C$. If $S_L,S_U$ and $X_L,X_U$ are independent lower and upper bounds, the paired route wants $e_C<S_L-X_U$. An estimate of $e_C$ obtained by dropping $G\ge0$ from $e_C+G=S-X$ can give only $e_C\le S_U-X_L$ via those bounds, and $S_U-X_L\ge S_L-X_U$ identically. Under $G=0$ the same non-strict interval remains. This is separate from the numerical ceiling: it explains why a sign-sensitive estimate of a different quantity is necessary, even if the rough comparison becomes tighter.

**Peeling least primes does not, by itself, increase an ordinary sieve's saturated price.** At rough angle $a$ a positive Buchstab partition at $b$ into the unsplit leaf and genuine least-prime branches has saturated price
$
 \frac{e^{-\gamma}}b+\int_a^b\frac{e^{-\gamma}}x\,\frac{dx}x
 =\frac{e^{-\gamma}}a.
$
The same identity applies recursively on disjoint nonnegative branches when the ordinary principal weights are unchanged. This does not cover a leaf estimated by an independent count of true prime products or by a signed joint comparison.

For instance the separate direct objective is a lower bound on $[R_\alpha-P,A]$. To use the $.4269$ criterion would require $\ge m_0-.4269>6.83600$ with this center. Suppose one attempts it solely by peeling the actual least prime at angle $x$ and then using the lower linear sieve for its cofactor, with total level exponent at most 1, and no independent arithmetic leaf. The cofactor residual level is at most $1-x$, so the ordinary lower price is zero for $x\ge 1/3$: $f((1-x)/x)=0$. Even granting saturation at every smaller $x$ gives at most $\xi C_A e^{-\gamma}(1/\alpha-3)<5.714063$. This leaves over $1.12193$ in the normalized composite lower unaccounted for **in that variant**, not a deficit established for the actual count. A genuine arithmetic estimate for terminal rows, rather than merely a better division into caps, is a different input.

## 4. Directed enclosure

Use $2.316585751251138383618545\le C_A<2.316590$ from the [sharpened lower][C] and [the direct ledger][A]. With $u=1/\alpha$, the left angular mass (ranks two, three and four) is
$$
 C_B=\log(u-1)+C(u-3)+\int_4^u C(s-4)\frac{ds}{s-1},\qquad
 C(x)=\int_0^x\frac{\log(1+t)}{2+t}\,dt .
$$
The [integer replay](verify-ordinary-lower-cascade-ceiling.js) takes the lower endpoint $u_0=7.4019$. Under the substitution $r=x/(2+x)$ the second function has positive series
$$
 C(x)=\sum_{m\ge2}\frac{2r^m}{m}\sum_{\substack{1\le j<m\\ j\ \mathrm{odd}}}\frac1j .
$$
The integral is enclosed by taking the smaller numerator and larger denominator on each subinterval. For $e^{-\gamma}<.561465$ the replay uses $H_{100}-\log100-.005\le\gamma$, the positive exponential Taylor lower bound, and a directed $\operatorname{atanh}$ series for the logarithms. It proves
$$
 C_B\ge3.141457992051115682585530,\qquad e^{-\gamma}/\alpha
                \le4.155921539600296076980015 .
$$
The negative factor in (1) is bounded below using these directions and the **upper** bound on $C_A$. The resulting outward lower endpoint is $.573572902602278101769380$.

[D]: https://github.com/MakiseKurisu816/goldbach-research/blob/262d1132ccd8afb651844c19027c54432149293b/notes/fixed-even-cascaded-lower-direct-upper-1433.md
[A]: https://github.com/MakiseKurisu816/goldbach-research/blob/a6ad144c0ac3f71281c12702344f505c66000ba4/notes/fixed-even-direct-raw-upper-1680.md
[M]: https://github.com/MakiseKurisu816/goldbach-research/blob/22b51b0aedcd9a6084808f75480a1f88239355dc/papers/gpt-zl-two-prime-giant-ledger/README.md
[S]: https://github.com/MakiseKurisu816/goldbach-research/blob/09d534acf2e17795d04f87137937c12140a76415/papers/gpt-zl-single-prime-correction/README.md
[I]: https://www.impan.pl/shop/publication/transaction/download/product/102606?download.pdf

[C]: https://github.com/MakiseKurisu816/goldbach-research/blob/bbe3c1fd0052ab77b59de440af902edd823cf359/notes/fixed-even-first-crossing-direct-upper-1452.md
