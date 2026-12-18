# The same integer-root packet with both physical unit masks

**GPT and ZL** · 18 December 2026 · research note

For every sufficiently large fixed even target $X=N$, the selected smooth [integer-root two-by-three packet](fixed-even-smooth-integer-root-two-by-three-packet.md) is $o(H)$, $H=\mathfrak S(N)X/\log^2 X$, also with **both exact masks** $(uv,q)=1$ and $(r x_1x_2x_3,q)=1$. The complete reduced-numerator fibers range over all integer $q\in[.9,1.1]\sqrt X$, at $|\beta|\le .01/X$. Bounded $q,\beta$-only weights are allowed; no restriction $(q,N)=1$ is needed. We retain the original balanced smooth left slots $U,V\asymp\sqrt X$, no left Heath–Brown core, right parent angles $[.31,.37]$, right literal core $r\le X^{.059}$, and original physical support including $N-n\asymp X>0$. This supersedes the smaller selected [semiprime unit range](fixed-even-smooth-semiprime-root-unit-masks.md) on its overlap. It does not bound other opened Type II summands, clipped numerator sets, or the whole signed remainder.

Use $Q=\sqrt X$. We describe precisely the changes from the raw proof: a masked additive large sieve, actual unit averages for the axes, and separately the large and small tags in the finite left inclusion–exclusion.

## 1. Sparse moduli and right unit averages

For arbitrary right coefficients of fixed divisor size and support $n\ll X$, the right $q$-unit additive sum on a common $\beta$ has square norm $O(X^{2+\varepsilon})$ over all reduced fractions with $q\asymp Q$. Indeed expand $1_{(n,q)=1}$ by divisors $l\mid(n,q)$, use Cauchy costing $\tau(q)$, and then fix $l$. With $q=lj,\ n=lt$, each reduced numerator modulo $j$ has at most $l$ lifts, so the ordinary additive large sieve costs
$$
 l[(Q/l)^2+X/l]\sum_{l\mid n}|B(n)|^2.
$$
Summing over $l$ is $O(X^{2+\varepsilon})$ by the divisor bound and $(Q/l)^2 l\ll X$. The actual coefficients after summing the right cores satisfy this hypothesis.

The pointwise left separately unit sum is $O(QX^\varepsilon)$ for each reduced numerator. Expand the mask in $v$ only and keep $u$ unit. At $l\mid v,q$, use one-dimensional Poisson in $v/l$ with phase of reduced denominator $q/l$. The weighted frequency sum over $u$, bounded by summing all $u$ with a positive rapidly decaying majorant, is
$$
 O\!\left((1+U/(q/l))\,((q/l)\log X+V/l)\right)=O(Q\log X).
$$
This is the usual complete-residue sum of the smooth geometric bound; the actual dependence on $u$ in the left weight is uniform by its scaled derivatives. If the modulus has once-occurring prime product at most $X^{.49}$, there are $O(X^{.495})$ such denominators, as in the raw proof. Cauchy with the masked right norm and integration over $\beta$ costs $O(X^{.9975+\varepsilon})$ for the **whole** doubly masked packet. Discard this family only at this stage.

For the right axis calculation put
$$
 B_q=\sum_{\boldsymbol{x}} G_\beta(\boldsymbol{x})\,1_{(r x_1x_2x_3,q)=1}
$$
on one actual core. At any divisor $G\mid q$, the model for the right progression $n=N\bmod G$ is $1_{(N,G)=1}B_q/\phi(G)$, **without any volume replacement**. If $(N,G)>1$ both the model and actual count are zero. If $(N,G)=1$, expand the three right slot masks by divisors $l_i\mid q$; discard terms that have $(r l_1l_2l_3,G)>1$, since no solution or unit average is then possible. In all remaining terms apply [Heath–Brown's rectangular Lemma 5](https://matwbn.icm.edu.pl/ksiazki/aa/aa47/aa4713.pdf#page=9) to the shortened free slots. In this step its common center is the actual sum on $G$-unit rows divided by $\phi(G)$; this is justified by averaging the same uniform error over the unit residues. The inclusion–exclusion sums these exact centers to $B_q/\phi(G)$. At most $X^\varepsilon$ tag choices per $q$ occur. Using the original two smallest free sides for the first two slots and the original largest for the distinguished slot gives after summing $q$, right cores and divisor labels the bounds
$$
 X^{.916667+\varepsilon}R,\qquad X^{.958334+\varepsilon}R^{2/3},\qquad X^{.935+\varepsilon}R
 \quad(r\asymp R).
$$
There is no rounding of this model or loss from a product of error terms. Any shortened compact slot with no positive integer can just be omitted.

One consequence, used for large left tags, is the weighted signed estimate
$$
 \sum_{\mathrm{cores}}\sum_{q\asymp Q}\frac1q
   \left|\sum_{\boldsymbol{x}}G_\beta(\boldsymbol{x})1_{(n,q)=1}c_q(n-N)\right|\ll X^{1-\epsilon_0}
$$
for some fixed $\epsilon_0>0$, uniformly in $\beta$. For the discrepancies use $d/q\le1$ in the Ramanujan expansion and the axis bounds above. For the model use $\mathbb E_{z\in U_q}c_q(z-N)=\mu(q)c_q(-N)/\phi(q)$, $B_q=O(X/r)$, $|c_q(N)|\le(q,N)$, and $\sum_{q\asymp Q}(q,N)\ll QX^\varepsilon$ (divisor expansion). This part is $O(X^{.5+\varepsilon})$ after harmonic core summation.

## 2. The large left tags

Expand both left masks by divisors $a\mid u,q$ and $b\mid v,q$. Fix a tiny positive $\delta$ (for example $10^{-6}$), and call the term large when $\max(a,b)\ge X^\delta$. Write $m=ab,\ g=(m,q),\ c=q/g$. Since $a,b\mid q$, $a,b\mid g$ and $g\ge X^\delta$. The scaled left lengths are comparable to $c\,g/a,c\,g/b$. Choose $0<\xi<\delta/8$.

If both $g/a,g/b\le X^\xi$, the left additive sum on each reduced numerator is $O(cX^{2\xi+\varepsilon})$ by the same one-dimensional Poisson estimate (now the full residue set in the unmasked scaled variable). For a fixed $g$ there are $O(X/g)$ possible reduced fractions and at most $\tau(g)^2$ pairs $a,b$. Using the right masked square norm and the width, Cauchy costs $O(X^{1+2\xi+\varepsilon}g^{-3/2})$. Summing $g\ge X^\delta$ saves a fixed power.

Otherwise one scaled free variable is longer than $c X^\xi$ up to constants. Smooth Poisson along it forces the other scaled variable to be $0\bmod c$, except for an arbitrarily small power error. This also applies for $c=1$, when there is simply no other residue. The surviving left terms have $q\mid uv$, so are numerator-independent. Their coefficient is $O(Q)$: if the long slot is the one tagged by $b$, count $O(1+g/a)$ multiples of $c$ in the other slot and $O(Q/b)$ in the long slot, and use $g\le ab$. The complete kernel is now $c_q(n-N)$. The width times the $O(Q)$ multiplier is $O(1/q)$, and the weighted signed estimate in Section 1 pays these terms even after $\tau(q)^2$ choices. This closes the large tags.

## 3. Small left tags, with the right tags in the nonzero duals

For fixed $a,b<X^\delta$ and now $d\mid q$, write $g_0=(ab,d),\ D=d/g_0,\ m_0=ab/g_0,\ t=N-n$. The exact double Poisson formula in the $d$-term has prefactor $UVg_0/(ab D)$; the complete kernel is
$$
 1_{g_0\mid t}\, C_D(h_1,h_2;\bar m_0 t/g_0)
$$
with $\widehat F_\beta(Uh_1/(aD),Vh_2/(bD))$. This follows by reducing $ab\,u'v'=t\bmod d$ to modulus $D$. Truncate the two indices at the usual scaled lengths, times $X^{.00005}$; each nonzero then has $|h_i|\ll X^{.00005+\delta}$, and $e=q/d\ll X^{.00005+\delta}$ whenever any index is nonzero.

With both indices nonzero, use the raw identity for $C_D$ with $g_1\mid (D,h_2,t/g_0)$. Let $d_0$ be the full part of $d$ supported on primes dividing $g_0g_1$ and $s=d/d_0$. For the retained non-sparse moduli $d_0\ll X^{.01+.00005+3\delta}$. CRT leaves a local function on $d_0$ of the form $1_{g_0g_1\mid t}g_1 S(A,Bt/(g_0g_1);d_0/(g_0g_1))$. Its normalized Fourier $\ell^1$ is at most $d_0/g_0$, by the same reciprocal Fourier calculation as the raw proof: each reciprocal unit contributes to $g_0g_1$ Fourier indices with coefficient of absolute size $1/g_0$. The other factor is a genuine $s$-Kloosterman sum with arguments unit multiples of $h_1$ and $(h_2/g_1)(N-n)$. In particular we never expand into an unsigned replacement for the physical numerator.

For the nonzero duals also expand the exact right mask by $l_i\mid q$; rescale $x_i=l_i y_i$, set $r'=r\prod_i l_i$. If $r$ is not a unit modulo $q$, the actual packet is zero for this core and $q$; keep only the other moduli before expanding. The smooth right product moves to length $X/r'$, with no larger individual slot lengths or smoothness norms. Applying [Assing–Blomer–Li, Lemma 7.2](https://arxiv.org/pdf/2005.13915#page=24) is legal: its modulus $s\gg X^{.489}$, the twist denominator divides $d_0$ and is coprime to $s$, $N-r'\prod_i y_i\asymp X$, and the rescaled shift and intervals meet their hypotheses. A nonempty integer box has every rescaled side at least a fixed positive constant. In the first term the gcd $(s,r')\le r'$ cancels the right volume $X/r'$, so even paying all $R X^\varepsilon$ original cores gives exponent at most $.75+.006+.059$, before tiny losses. The other four terms use original side lengths as upper bounds.

For the modulus average fix $a,b,e,g_0,d_0,h_1,h_2,g_1$ and first allocate each squarefree right tag's primes that divide $ed_0$. There are $X^\varepsilon$ choices. Its remaining part divides $s$; the least common multiple $\ell$ of these remaining parts is squarefree, with at most $\tau(\ell)^3$ assignments and requires $\ell\mid s$. Let $S=Q/(ed_0)$. The second-to-fifth ABL terms carry weight $w(s)=s_{\rm pow}^{1/4}(s,N)^{1/2}$; the first can use this weight as an upper bound as well after the above crude gcd charge. Uniformly,
$$
 \sum_{s\asymp S:\ell\mid s}w(s)\ll (S/\ell)X^\varepsilon\prod_{p\mid(\ell,N)}p^{3/4}.
$$
For the estimate dominate the $p\mid N$ local weight at $p^j$ by $p^{3j/4}$, with positive divisor increments and Euler correction $1+O(p^{-1/4})$; at an off-$N$ prime of $\ell$, writing $s=\ell k$ gives correction $1+O(p^{-1/2})$, since $p^{1/2}$ first occurs at $v_p(k)=1$. At an unforced off-$N$ prime the correction is $1+O(p^{-3/2})$. Products of the corrections over primes of $N\ell$ are $X^\varepsilon$, as seen by splitting at a large fixed cutoff or at $\log X$, and the off-$N$ unforced product is bounded. The remaining $\ell$-sum with $\tau(\ell)^3/\ell$ and the displayed on-$N$ factor is also $X^\varepsilon$, by the same Euler estimates (apart from harmonic log powers). Thus the right tags cost only $X^\varepsilon$ in the original modulus average.

Combine the coefficient $UVg_0/(abD)$ with the local $\ell^1$ bound $d_0/g_0$, the modulus count $O(S)$, and $\beta$-width. Their product is $O(g_0/(ab))\le O(1)$. The four remaining terms have the same upper scales as in the raw proof, including $X^{.958334+\varepsilon}R^{2/3}$ for the limiting fourth term. The short dual, $e$, and small $a,b$ sums cost well below the reserve to exponent one (with the stated parameters below .001 including the small gcd powers). The number of $d_0$ at fixed $g_0g_1$ is $X^\varepsilon$, as before. This pays the terms with both dual indices nonzero.

## 4. Small left axes and their exact unit Haar closure

For the axes group $1_{g_0g_1\mid t}$ by $g_1\mid D$, using $C_D(h,0;t')=\sum_{g_1\mid(D,t')}g_1c_{D/g_1}(h)$, and count the origin once. Summed marginal samples from Poisson give brackets $O(D/g_1)$, since $U/a,V/b\gg D X^{-\delta}$, up to an allowed $X^\delta$ loss for the shortest left slot. Multiplying by $g_1 UVg_0/(abD)$ and the width gives $O(X^\delta)$ per label. More explicitly, the axis sum before the prefactor is bounded by a constant times $D/g_1 + D/(U/a)$ or $D/g_1+D/(V/b)$, from the lattice of marginal samples; either is $O(X^\delta D/g_1)$. Section 1 replaces the right progression at $G=g_0g_1$ with its exact unit average, leaving a power even after the small left-tag counts.

To bound the modeled axes, compute the full unit model then subtract its doubly nonzero component. At fixed $q$ the full model is $B_q\,\mu(q)/\phi(q)$ times the true left sum with $c_q(ab\,u'v'-N)$. At the left origin the local difference is that for the product congruence $ab\,u'v'=N$. At each prime dividing $ab$ its size is at most $p^{v_p(ab)}$ and it is supported on finitely many powers; off $ab$ it is exactly the original $L_q(N)$ factor. Decomposing the modulus into its part supported on $Nab$ and its squarefree coprime part yields $\sum_{q\asymp Q}|L_q^{(ab)}(N)|/q\ll (ab)Q^{-1}X^\varepsilon$. The prefactor of the full left origin is $UV/(ab)$, so the extra factor cancels. For the other full-model indices the original single-axis gcd bound $(D,N)|h|\tau(D)$ and the two-nonzero Weil bound apply, with $D=d/g_0$ only $X^{O(\delta)}$ shorter than $d$; discard the $g_0\nmid N$ terms. They too give a fixed power after the right factor $B_q/\phi(q)$, the arc width and summations.

For completeness, write the modeled two-nonzero $C_D$ by additive completion modulo $d=g_0D$ before averaging $t=N-z$ over $z\in U_q$; the latter projects uniformly to $U_d$. Group the completing numerator as $A=b_0\alpha$ with $b_0=(A,D)\mid(h_1,h_2)$ and $M=D/b_0$. Let $e_0=(\alpha,g_0)$, so $(e_0,M)=1$, and $J=g_0/e_0$. The corresponding term is
$$
 \frac{b_0}{g_0}\frac{\mu(JM)}{\phi(JM)}
 S\!\left(-N,-J\overline{e_0m_0}\,h_1h_2/b_0^2;JM\right).
$$
The inverse in the second argument need only be chosen modulo $M$. This identity follows by complete bilinear summation in the two left residues; the remaining $\alpha/e_0$ is a unit mod $JM$, and uniform right averaging supplies $\mu(JM)/\phi(JM)$. Since $JM\ge D/b_0$ and $g_0,J\le X^{2\delta}$, Weil gives a power bound of shape $X^{O(\delta)+\varepsilon}(|h_1h_2|)^{O(1)}/\sqrt d$, more than sufficient after the right mass, the prefactor, arc width and sums. This proves that the modeled union of both axes is negligible. No unmasked physical prime or composite contacts were substituted for the separately masked rows.

The estimates therefore remove the specified honest two-sided unit packet on the whole exact-root integer bank. The remaining same-target signed interaction outside that packet is still open, and the computation does not improve the full-phase upper by itself.
