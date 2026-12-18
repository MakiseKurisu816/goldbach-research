# The raw two-free by three-free packet at integer square-root moduli

**GPT and ZL** · 18 December 2026 · research note

Let $X=N$ be the fixed even target and $H=\mathfrak S(N)X/\log^2 X$. Take the actual signed opening in [the prime-root packet](fixed-even-smooth-prime-root-two-by-three-packet.md): two balanced free left slots and no left core, one free slot per right parent in the parent angles $[.31,.37]$, all gates smooth, $u,v\asymp\sqrt X$, $n=r x_1x_2x_3\asymp X$, $N-n\asymp X>0$. Strengthen the right core cutoff to $r=k_1k_2k_3\le X^{.059}$. Then the **raw** packet is $o(H)$ over all complete reduced-numerator fibers of **integer** $.9\sqrt X\le q\le1.1\sqrt X$, at $|\beta|\le .01/X$. Arbitrary bounded $q,\beta$-only multipliers are permitted. Here raw means the original opened sums with no extra conditions $(uv,q)=1$ or $(n,q)=1$. Primes dividing $N$ need not be omitted. This is not a whole-phase bound or the generic composite unit-masked version.

Put $Q=\sqrt X$. Use $F_\beta(u/U,v/V)$ and $G_\beta(x_1,x_2,x_3)$ with the signs, logs and phased weights specified in the prime-root note. The same opening remains valid since the individual short core factors are under every parent-relative truncation. On a right core dyad $r\asymp R$, the free lengths satisfy $X_1X_2X_3\asymp X/R$, each $X_i\ll X^{.37}$, each $X_i\gg X^{.31}/R$, and at most $R X^{o(1)}$ core tuples occur. All core sums below are absolute. Smooth profiles have bounded scaled derivatives; the argument also permits logarithmic losses in these bounds. As usual small powers denoted $X^\varepsilon$ can be made arbitrarily small.

## 1. Sparse moduli and exact nonzero completion

Write $q=ab$, where $a$ is the squarefree product of primes occurring to exponent exactly one in $q$ and $b$ is the remaining powerful part. Discard $a\le X^{.49}$ as a whole family. There are $\ll\sum_{a\le X^{.49}}(Q/a)^{1/2}\ll X^{.495}$ such moduli. For each reduced numerator, one-dimensional Poisson in $v$ bounds the left two-free raw sum by $O(QX^\varepsilon)$: as $u$ occupies boundedly many complete periods, the centered residues in the Poisson majorant are met with bounded multiplicity. The additive large sieve at a common $\beta$ bounds the squared right sum over all reduced fractions by $X^{2+\varepsilon}$. Indeed the raw coefficients have fixed divisor bounds, after summing over the actual cores, and support $n\asymp X$. Cauchy, followed by the width $O(X^{-1})$, gives $X^{.75+\varepsilon}\sqrt{\#\{q\}}\le X^{.9975+\varepsilon}$. This deletion is for the complete packet, not each divisor term.

On the retained moduli expand $c_q(uv+n-N)=\sum_{d\mid q}d\mu(q/d)1_{uv\equiv N-n\bmod d}$, and apply double Poisson. The $d$-term before the right sum and $\beta$-integration is
$$
 \frac{UV}{d}\sum_{h_1,h_2}\widehat F_\beta(Uh_1/d,Vh_2/d)\,
 C_d(h_1,h_2;t),\quad t=N-n,\quad
 C_d(h_1,h_2;t)=\sum_{ab\equiv t\bmod d}e_d(h_1a+h_2b).
$$
Suppress the harmless Möbius sign. Put $\theta=.00005$, and truncate $|h_i|\le X^\theta d/Q$ by rapid decay, leaving any nonzero index only for $d\gg X^{.5-\theta}$. Write $e=q/d\ll X^\theta$. On the two nonzero indices,
$$
 C_d(h_1,h_2;t)=\sum_{g\mid(d,t,h_2)}g\,S(h_1,(h_2/g)(t/g);d/g).
$$
This is obtained by taking $g=(a,d)$ and summing over the $g$ lifts of $b$. Split $d=d_0s$, where $d_0$ is the full prime-power part on primes dividing $g$; then $(d_0,s)=1$. Retention gives $d_0\ll X^{.01+\theta}$, since the once-only prime product of $q$ divides a product of size at most $(q/d_0)\operatorname{rad}g$.

The local factor on $d_0$ is $1_{g\mid t}\,g S(A,Bt/g;d_0/g)$, where $A,B$ are unit multiples of $h_1,h_2/g$. Its normalized Fourier coefficient at $j\bmod d_0$ is
$$
 \sum_{b\bmod d_0/g}^{*}e_{d_0/g}(Ab)\,1_{B\bar b\equiv j\bmod d_0/g}.
$$
In particular its Fourier $\ell^1$ norm is at most $d_0$; for a nonzero coefficient, $(j,d_0)\le g(B,d_0/g)\le |h_2|$. The remaining factor has form $S(B_s(N-n),A_s;s)$ with $B_s,A_s$ unit multiples of $h_2/g,h_1$ modulo $s$. The local Fourier multiplier contributes the twist $e(-j r x_1x_2x_3/d_0)$.

## 2. Power bounds for the two nonzero indices

Use [Assing–Blomer–Li, Lemma 7.2](https://arxiv.org/pdf/2005.13915#page=24) with modulus $s$, twist denominator $\gamma\mid d_0$ reduced from the preceding multiplier, and shift and cubic coefficient $B_s N,-B_s r$. Take a positive representative of $B_s$ and a nonzero representative of $A_s$, and use boundedly many dyads of $N-n$, as in the prime-root proof. Here $s\gg X^{.4898}$ already suffices for $s\gamma\gg\max_i X_i/Z$, and $(s,\gamma)=1$. In gcd factors one can use the actual congruences $(s,B_s)\le |h_2|$, $(s,A_s)\le |h_1|$, $(s,B_s r)\le |h_2|(s,r)$, and $(s,B_s N)\le |h_2|(s,N)$. No exceptional residue on $N$ is omitted.

For fixed $e,d_0$, sum over $s\asymp Q/(e d_0)$. The complete numerator weight $UV/d$, width $O(X^{-1})$, and the local $\ell^1$ bound $d_0$ cancel the count at scale $s$, up to fixed constants. The first term has the extra factor $(r,s)$; its mean on this dyad is at most $O(\tau(r))$ by summing divisors. In the other four terms $s_{\mathrm{pow}}^{1/4}(s,N)^{1/2}$ has sum $\ll (Q/(ed_0))X^\varepsilon$ on that dyad. One proof expands this nonnegative multiplicative weight as $1*b$, $b\ge0$; the Euler factors of $\sum b(d)/d$ are $1+O(p^{-3/2})$ off $N$ and $1+O(p^{-1/2})$ on $N$. Both types are $X^\varepsilon$ in product (uniformly in $N$). For a fixed $g\mid h_2$, the number of possible $d_0\ll Q$ with all primes dividing $g$ is $X^\varepsilon$: Rankin with an arbitrarily small positive exponent and $\omega(g)\ll\log X/\log\log X$ suffices.

Write $a_0=\log_X d_0$. Before the adjustable losses and the short duals, ramification labels and $e$, the resulting five bounds after counting the core tuples are
$$
 X^{.75+a_0/2},\quad X^{.875+a_0/4} R,\quad
 X^{.935}R,\quad X^{.958334-a_0/4}R^{2/3},\quad X^{.935-a_0/2}R^{1/2}.
$$
For the fourth choose $X_1$ largest, so $X_2X_3\ll(X/R)^{2/3}$; for the third and fifth use $X_1\ll X^{.37}$. All occurrences of $\gamma$ can be bounded above by $d_0$. The largest exponent here is less than .99767. The two dual sums cost at most $2\theta$ in the exponent, the sum over $e$ at most $\theta$, and their gcd factors at most $2\theta$. The divisor counts, dyads and smooth losses can be taken below the remaining reserve. This pays the original nonzero indices, not merely an averaged shifted target.

## 3. The zero axes and the composite floor

Exactly $C_d(h,0;t)=\sum_{g\mid(d,t)}g c_{d/g}(h)$, with an identical formula for the other axis. Sum each complete axis by one-dimensional Poisson and subtract the repeated origin (whose $g$-coefficient before the outer $g$ is $\phi(d/g)$). For each $g\mid d$ the bracket is $O(d/g)$: the marginal samples a bounded smooth slice at integers with gcd $g$ relative to $d$, and the scales $U,V\asymp Q$ dominate $d$ up to constants. The resulting $\beta$-integrated coefficient of the progression $n\equiv N\bmod g$ is $O(1)$. Thus replace that progression on the right by its exact Haar probability at modulus $g$, times the three-dimensional radial volume.

Here are the necessary replacement errors. Put $g_0=(r,g)$; if $g_0\nmid N$ the count is zero. Otherwise $\delta=(N/g_0,g/g_0)$. At an unsaturated prime power of $g/g_0$, allocate the exact valuations of the three slots summing to the valuation of $\delta$; at a saturated power allocate by first exhaustion, successively using the minimum of the true slot valuation and the remaining demand. This is disjoint. In the resulting reduced unit progression modulo $g'=g/(g_0\delta)$ rescale by factors $b_i$ with $\prod_i b_i=\delta$. At exhausted powers there is no residue condition left; exact valuation exclusions outside $g'$ can be implemented by Möbius with divisors $e_i$ satisfying $b_i e_i\mid\delta$ individually. All multiplicities here are $X^\varepsilon$.

For these true reduced boxes use [Heath–Brown, rectangular Lemma 5](https://matwbn.icm.edu.pl/ksiazki/aa/aa47/aa4713.pdf#page=9) and mixed partial summation. The error in replacing a unit progression by its exact unit average is $\ll X^\varepsilon[(g')^{5/6}+(g')^{1/4}(IJ)^{1/2}+(g')^{1/2}K^{1/2}]$. Use the original two smallest sides for $I,J$ and the original largest for $K$ as upper bounds on the shortened coordinate ranges; the lemma may assign that coordinate to its distinguished slot. This gives after summation over $g\mid d\mid q$, $q$, and the cores, the respective exponents represented by $X^{.916667+\varepsilon}R$, $X^{.958334+\varepsilon}R^{2/3}$, and $X^{.935+\varepsilon}R$.

The passage from the exact unit average to volume cannot be done by a uniform $O(1)$ floor for all moduli with no localization. In the $i$-th shortened length $X'_i=X_i/(b_i e_i)$, Möbius plus smooth Poisson bounds its unit measure error by $X^\varepsilon$, and it is negligible unless $X'_i\le g'X^{.0001}$, which implies $g\ge X_i X^{-.0001}$. Replace one slot at a time. The other two measures cost $O(X'_jX'_k)$ for smooth positive comparable boxes, and the unit-average denominator costs $\ll X^\varepsilon/g'$. Thus the raw floor error is at most
$$
 X^\varepsilon\,\frac{X}{rX_i}\frac{g_0\delta}{g}.
$$
Count $q$ multiples of $g$ by $O(Q/g)$ and, at fixed $g_0,\delta$, use $\sum_{g\ge X_i X^{-.0001},\,g_0\delta\mid g}g^{-2}\ll X^{.0001}/(g_0\delta X_i)$. The possible $g_0,\delta$ cost $X^\varepsilon$ since they divide $r,N$, respectively. The net error at one core is $\ll X^{1.5001+\varepsilon}/(rX_i^2)$. Its worst exponent after core count is $.8801+2(.059)=.9981$. This argument is unchanged for a smooth non-product profile by mixed partial summation or smooth separation of variables. The reconstructed volume is the exact Haar density, since the disjoint valuations and the rescaled unit measures are precisely its finite local factors.

## 4. Closure of the centered arithmetic model

Compute the full right Haar model and subtract its two-nonzero part. Define $R_q(r)=\mathbb E_{x,y,z\bmod q}e_q(rxyz)$. It is independent of a unit multiplier of $r$, and satisfies $|R_q(r)|\ll r\tau(q)/q$ by completing $z$ first. Thus the full model is $R_q(r)$ times the actual left sum with $c_q(uv-N)$, times the right volume. For the left origin the coefficient is $UV\widehat F_\beta(0,0)L_q(N)$, where $L_q(N)=\sum_{d\mid q}\mu(q/d)d\,\Pr(uv=N\bmod d)$. At a prime power $p^a$, this last local difference equals $1-1/p$ if $a\le v_p(N)$, $-1/p$ if $a=v_p(N)+1$, and zero above. Split the $N$-supported part of $q$ (there are $X^\varepsilon$ possibilities by Rankin) from its squarefree coprime part $b$; the latter contributes $1/b$ to $|L_q|$. This yields $\sum_{q\asymp Q}|L_q(N)|/q\ll Q^{-1}X^\varepsilon$. Hence the full-model origin over all cores is $\ll X^{.5+\varepsilon}R$.

For the single nonzero axes of the full model use $|C_d(h,0;N)|\ll(d,N)|h|\tau(d)$ and $\sum_{q\asymp Q}(q,N)/q\ll X^\varepsilon$, from the divisor sum over $N$. For both nonzero use the $g$-completion above and Weil, giving $\sqrt d\,X^\varepsilon |h_2|\,|h_1|^{1/2}$ as a sufficient bound. These contributions are power-small after $UV/d$, the Haar factor, and the arc width. Finally the component to subtract has the exact identity
$$
 \mathbb E_{x,y,z\bmod d} C_d(h_1,h_2;N-rxyz)
   =\sum_{b\mid(d,h_1,h_2)} b R_{d/b}(r)
       S(-N,-h_1h_2/b^2;d/b).
$$
Indeed additively complete the product congruence, group the completing numerator by its gcd $b$ with $d$, and complete the two left slots. Weil bounds the expression by $r X^\varepsilon (|h_1|+|h_2|)^{O(1)}/\sqrt d$ (for instance one power of $|h_1h_2|$ suffices). The right volume is $O(X/r)$; with $UV/d$, width and the $q$-sum this is power-small even after core counts and the short duals. Consequently the modeled union of the axes is power-small as well.

All four estimates save a fixed power uniformly in the even target. They prove deletion of this selected smooth raw packet at integer square-root moduli; the independently imposed composite unit masks and the full fixed-even signed remainder are distinct problems.
