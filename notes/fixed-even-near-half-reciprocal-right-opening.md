# Reciprocity on the surviving $d=1$ wave

**GPT and ZL** · 18 December 2026 · research note

We estimate the actual fixed-target $d=1$ wave left by [the small-mask-divisor reduction](fixed-even-near-half-small-mask-divisor-reduction.md), not a residue-energy proxy. Let $X=N$, $Q\asymp\sqrt X$, with an integer $q$-dyad carrying a fixed smooth weight in $q/Q$ and common $\beta$-width $O(X^{-1})$. No arbitrary $q$-dependent weights or clipped numerator subsets are allowed in this proof. On the left the marked Heath–Brown aggregate has the genuine $\mu(k)$, smooth at $k\asymp K,w\asymp W$, with $KW\asymp X$ and both scales within fixed logarithmic factors of $Q$. Keep the true restriction $(k,q)=1$. By $d=1$ we mean the $w$-unit inclusion–exclusion term tagged by divisor one, not all the left mask terms.

On the right use the same actual smooth three-free opening as in [the integer-root packet](fixed-even-smooth-integer-root-two-by-three-packet.md), with literal right core $r\le X^{.059}$, parent angles $[.31,.37]$ and $n=r x_1x_2x_3\asymp X,\ N-n\asymp X>0$. Then this $d=1$ term paired with the **raw** right opening is $o(H)$. In the true right unit inclusion–exclusion it is also $o(H)$ with the sum restricted to the terms tagged by $e\le X^{.0001}$. We do not estimate the complementary right tags $e>X^{.0001}$ here, so this does not assert cancellation with the full opposite unit mask. Other right openings and arbitrary numerator restrictions are not covered.

## 1. Put the inverse phase into a variable that is genuinely free

Poisson in the free $w$-slot determines the entire numerator $a\bmod q$ once $h,k,q$ are fixed: $ak=-h\bmod q$. The prefactor is $W$, not $W/q$, and $h$ is nonzero with $(h,q)=1$. At any common $\beta$, the signed expression therefore has the phase
$$
 e_q(-h\bar k(n-N))
   =e_k(h\bar q(n-N))\,e\!\left(-\frac{h(n-N)}{kq}\right).
$$
The ordinary exponential on the right is retained as a smooth coupled weight, not replaced by one. Since $kq\asymp X$ up to logarithms, its scaled derivatives cost only powers of $|h|$ and logarithms. One can truncate $|h|\le X^\eta$, $\eta=10^{-6}$, with arbitrary power-small tails by smooth Fourier decay in $hW/q$. This uses smooth left windows; an arbitrary sharp moving wall is not included.

Expand $(h,q)=1$ by $b\mid(h,q)$. For the raw right opening put $e=1$; for the separately marked right-unit terms take squarefree $e\le X^{.0001}$, $e\mid n,q$, with their original Möbius signs. Assign each prime of $e$ not already dividing $r$ to a nonempty subset of the three literal free right slots by exact inclusion–exclusion. This gives $x_i=e_i y_i$, $e_i\mid e$, and amended product core $r'=r\prod_i e_i$. There are at most $7^{\omega(e)}$ assignments. Let $J=\operatorname{lcm}(b,e)$, set $q=Jv$, and omit $(J,k)>1$ as the true left terms are then zero. The reciprocal $q$-phase is now $e_k(h\bar J\bar v(n-N))$.

For fixed $k,h,J$ complete the smooth $v$-sum, of scale $Q/J$, modulo $k$. This gives exactly
$$
 \frac{Q}{Jk}\sum_{j\in\mathbb Z}
 \widehat G\!\left(\frac{jQ}{Jk}; k,n,h,J,\beta\right)
 S(j,h\bar J(n-N);k),
$$
up to the immaterial sign convention in $j$. Here the weight $G$ includes the original $q$-bump, $w$-transform, and coupled ordinary reciprocal phase. The original $\mu(k)$ is now **outside** the complete sum. For the derivatives needed in the right variables, $G$ has smooth scaled bounds that cost $X^{\eta\cdot\mathrm{order}}L^C$; this follows by differentiating the actual transformed integrand. By taking the Fourier tail order large one may truncate $|j|\le J X^{5\eta}$ with negligible error. These estimates are uniform in the growth of all stated logarithmic dyads.

## 2. Nonzero $j$: the right three variables are genuinely free

Swap the arguments of the Kloosterman sum. Using simultaneous sign inversion if necessary, and choosing a positive representative $B\equiv \pm h\bar J\bmod k$, one can apply [Assing–Blomer–Li, Lemma 7.2](https://arxiv.org/pdf/2005.13915#page=24) with modulus $k$, trivial twist, shift $BN$, and cubic coefficient $-B r'$. If $B=0\bmod k$, then $k\mid h$ since $(J,k)=1$, impossible on the retained index range. Also $j\ne0\bmod k$ by the stated limits. The shifted argument is positive on the physical support $N-n\asymp X$; $k\gg\max_i X_i$ up to logarithms. The $y_i$ lengths only shorten, while their product is $\asymp X/r'$. Since $\mu(k)$ vanishes off squarefree moduli, the powerful factor is one. Use $(k,B)\le |h|$, $(k,BN)\le |h|(k,N)$, and harmonic divisor averaging for $(k,N)^{1/2}$ over the complete $k$-dyad. For the first ABL term, $(k,B r')\le |h| r'$ cancels the physical volume $X/r'$, so one can charge even the full original right core count $R$ on $r\asymp R$. This first exponent is then at most $.75+.059$ before tiny losses.

For the other terms use the original right side lengths as upper bounds, with the largest as the distinguished side. The ABL exponents are bounded by the same values as in the raw integer-root proof; in particular the limiting term is $.958334+(2/3)\log_X R \le .997668$. The factor $W Q/(Jk)$, number of $k$, and the $\beta$-width multiply to $O(L^C/J)$; the count of nonzero $j$ cancels the divisor factor $1/J$, at cost $X^{5\eta}$. The cost of summing the $h$, divisor labels, the factors $X^{O(\eta)}$ explicitly in Lemma 7.2, and the right tags $e\le X^{.0001}$ is strictly within the reserve. For example the indices and derivatives cost below $X^{.0001}$ beyond the $e$-count, allowing arbitrary sufficiently small divisor-bound exponents. This uses ABL on genuinely free right variables, not on the Möbius variable.

## 3. Zero $j$: no uncentered Kloosterman approximation

Since $k$ is squarefree, let $g=(k,h)$, $s=k/g$. At $j=0$ the exact local factor is $\phi(g)c_s(n-N)$; the inverse $J$ is a unit and has no effect on this Ramanujan sum. Expand it in actual progressions modulo $G\mid s$. The factor $G\phi(g)\le k$, times the integrated $WQ/(Jk)$, leaves $O(L^C/J)$ per divisor label before the arithmetic errors. Apply the [true three-variable AP and Haar replacement](fixed-even-smooth-integer-root-two-by-three-packet.md#3-the-zero-axes-and-the-composite-floor) to the scaled $y_i$ slots. There is no independent unit mask in such an individual right inclusion–exclusion term. The rectangular error only improves with shortened side lengths. Fixed dyad and valuation labels are still covered by the same count over $k\asymp Q$ and its divisors. For the Haar floor in slot $i$, the previous summed bound
$$
 X^{1.5001+\varepsilon}/(r X_i^2)
$$
grows by at most $e$, since $e_i^2 r/r'\le e_i\le e$. Thus the worst original floor exponent, after the harmonic core sum, is $.9981$, leaving room even if both the $e$-count and the factor $e$ cost a total .0002 before the tiny derivative and index losses. The localization of a floor remains valid at the shortened side length; if that length is too small for actual integer support, the actual box is empty and is discarded. The smooth profile in this step is the $j=0$ integral in $q$, which has only the same scaled derivative losses.

The exact Haar expectation of the Ramanujan kernel is $\phi(g)R_s(r')c_s(-N)$, with $|R_s(r')|\ll r'\tau(s)/s$. Multiplying by the right volume $X/r'$ cancels the large rescaled core. After the outer $\beta$-factor the remaining model is bounded by logarithmic or arbitrarily small power losses times
$$
 \frac{X}{J}\sum_{g\mid h}\sum_{s\asymp Q/g}\frac{|c_s(N)|}{s^2}
 \ll \frac{X}{JQ} X^\varepsilon\sum_{g\mid h}g
$$
per original core; for the inequality use $|c_s(N)|\le(s,N)$ and the divisor expansion. Summing all the small auxiliary labels and actual core tuples still saves a fixed power. In particular no moduli with $(k,N)>1$ have been artificially dropped.

This establishes the stated raw-right and truncated-right-mask $d=1$ cancellation. The remaining original terms include right contact tags larger than $X^{.0001}$, other nonzero small left mask divisors, and the other right openings. The proof therefore does not give a full $1+1$ argument or a sign for all of the original fixed-even residual.

## 4. All logarithmically bounded left mask divisors

The same estimate holds after summing all left tags $d\mid q,\ d\le L^{C_d}$ for any fixed $C_d$, with their original signs and the same raw right or truncated right-contact scope. We give the modification because the $d=1$ claim alone does not delete the whole surviving left-tag band.

Put $t=q/d$. Poisson in the $w/d$-slot fixes $a\equiv a_0=-h\bar k\bmod t$ with $(h,t)=1$, and the prefactor is $W/d$. (Here $t\gg X^{.49}$, so the zero $h$ is absent.) The exact unit lift sum in the right phase is
$$
 \sum_{\substack{a\bmod q\\(a,q)=1\\a\equiv a_0\bmod t}}e_q(a(n-N))
 =\sum_{\substack{\ell\mid d\\(\ell,t)=1}}
     \mu(\ell)\,c\,1_{c\mid n-N}\,e_t\!\left(\bar\ell a_0\,\frac{n-N}{c}\right),
 \qquad c=d/\ell.
$$
Indeed expand the remaining unit restrictions on $a$ by $\ell$, put $a=\ell A$, and sum the $c$ lifts of the resulting residue modulo $t$. This formula does not require $(d,t)=1$ or $(c,\ell)=1$.

On $c\mid n-N$, reciprocity takes the phase to modulus $\ell k$, on the unit inverse of $t$, with ordinary smooth factor $e(-h(n-N)/(kq))$. For a right tag $e\mid q=d t$, its remaining condition on $t$ is $e/(e,d)\mid t$; expand $(h,t)=1$ as before and put $t=Jv$ with $J=\operatorname{lcm}(b,e/(e,d))$. The unit requirements imply $(J,\ell k)=1$. Poisson $v$ modulo $\ell k$ with length $Q/(d J)$. The coefficient is $(W/\ell)Q/(d J\ell k)$, and the frequency count after truncation is $O(dJ\ell X^{5\eta}L^C)$, exactly the same balance of scale as in Section 2, up to the harmless $1/\ell$ and logarithms. All $d,\ell,b$-sums cost only logarithms apart from the already charged short $h$ cutoff.

CRT splits the resulting Kloosterman sum into a $k$-part and an $\ell$-part. The $k$-part has its first argument a unit multiple of $j$ and its second a unit multiple of $h(n-N)$ (division by $c$ is by a unit modulo $k$). The $\ell$-part, together with $1_{c\mid n-N}$, is a bounded-by-$\ell$ periodic weight on $n\bmod d$, irrespective of whether $c,\ell$ share prime factors. For $j\ne0$ expand that small periodic weight by finite Fourier series; the cost is only logarithmic, its twist denominator divides $d$ and is coprime to $k$, and ABL now applies with that twist and the same shifted cubic in the shortened right free slots. This is why no assumption that the right slots lie in untranslated residue classes is needed.

For $j=0$, the periodic weight at $d$ can instead be split into residue classes, and the $k$-part is the same $c_k(h(n-N))$ with a unit change of $h$. For each class, combine the exact progression modulo $G\mid k/(k,h)$ with that class modulo $d$, by CRT. The actual AP proof of Section 3 applies to this modulus $dG$ with only logarithmic losses: $d$ is coprime to $G$, the target valuations on $G$ are precisely those of $N$, and the additional valuation labels on $d$ have logarithmically bounded multiplicity. When summing over $k$, the condition $G\mid k$ still counts at most $O(Q L^C/G)$ moduli; the floor calculation changes only by powers of $d$. In the full Haar term the residue restriction at $d$ and the Ramanujan average at $k$ factor by CRT on the actual right variables. The first factor is bounded by a logarithmic power and the second is exactly the model bounded in Section 3. These observations pay the zero axis with the same strict powers.

Thus on this selected right opening the part left by the small-mask-divisor reduction is covered when the right arm is raw, or when keeping only the stated small right mask tags. The remaining larger right tags in the genuinely unit-masked problem, and the other right openings, are not controlled here. The smooth full $q$-dyad is essential to completing this variable; this is not a proof for arbitrary labels or a sign for the full phase.

## 5. Raw left: the original smooth unmasked packet

The same deletion also holds for the raw left marked Möbius sum, paired with the stated raw right opening (or its stated truncated right contacts) on the same smooth dyads. Thus there is an application to the original unmasked signed Heath–Brown expansion, not just to an auxiliary left-unit transform.

For clarity start from the original raw left $w$-Poisson formula before any unit mask:
$$
 W\sum_{a\bmod q}^{*}\sum_{h\equiv-ak\bmod q}
   \widehat F_{k,\beta}(Wh/q)e_q(a(n-N)).
$$
If $h=0$, reduced $a$ forces $q\mid k$; for each $q$ there are $O(1+K/q)$ such $k$, and the complete numerator leaves exactly $c_q(n-N)$. After integration its left coefficient is $O(L^C/q)$. The same raw-right weighted Ramanujan ledger of Section 3, now with $k$ in that ledger replaced by $q$ and multiplier $h$ replaced by 1, pays the term. The original $q$ need not be squarefree: the actual divisor expansion and $R_q(r')\,c_q(-N)$ model work for all integer $q$. Smooth weights here may depend on $q,k,\beta$ as long as their $q$-uniform scaled right derivatives obey the previous bounds.

For $h\ne0$, put $g=(k,q)\mid h$, $q=gt,\ k=g\kappa$. Now $(\kappa,t)=1$, and for nonzero Möbius weight both $g$ and $\kappa$ are squarefree with $(g,\kappa)=1$. The numerator relation is $a\equiv-(h/g)\bar\kappa\bmod t$. Apply the exact lift in Section 4 with $d=g$, keeping the boundedly short $h$-range and $g\mid h$. Its numerator sum, reciprocity, and transposed Poisson are the same with $\kappa$ instead of $k$, $h/g$ instead of $h$, and original $w$-Poisson prefactor $W$ instead of $W/g$. The ordinary reciprocal phase is now $e(-h(n-N)/(qk))$, by $kq=g^2\kappa t$. The modulus $\kappa\asymp K/g$ differs by at most $X^\eta$ from the preceding logarithmic scales, and remains much larger than each right free slot. The new prefactor loss $g$ is canceled by the $\kappa$-count $O(K/g)$. More explicitly the unit lift gives $c=g/\ell$; after summing the new short duals the outside scale is $Wc\cdot (K/g)/X\ll L^C/\ell$, up to the same arbitrarily small powers. The remaining $g\mid h$ and $\ell\mid g$ costs are divisor-size. Fourier twists supported modulo $g$ are coprime to $\kappa$ and have power-size $X^{O(\eta)}$ at worst. For the zero dual the unit-residue restrictions modulo $g$ are handled by the same CRT separation and AP bookkeeping, now at cost $X^{O(\eta)}$, with the explicit finite sums contributing at most fixed small powers of $|h|$. These changes are within the margins of both the rectangular bound and the $X^{.9981}$ raw floor. The Möbius weight is an outside $\mu(g\kappa)$, never a substituted free coefficient. This proves the raw-left conclusion at the same smooth, explicitly selected right opening. It still does not remove the other signed openings, q-dependent clipping, or the full fixed-even phase.
