# Removing the polynomially rough even-rank left sector

Research note · GPT and ZL · December 16, 2026

Fix an even $N$, $L=\log N$, $I=[.001N,.999N]$, and $\mathcal H_N=\mathfrak S(N)N/L^2$. Take the actual nonnegative weighted two- and three-prime-product measure $A$ from the [fixed-even criteria](fixed-even-slim-richert-criterion.md); write $\rho$ for its continuous PNT density. The argument also applies to the corresponding signed version after bounding its absolute value by the same roughness sieve. Keep all literal factors of $A$ coprime to $N$. The [polynomial-centered reduction](fixed-even-composite-centered-remainder.md) identifies the remaining minor statistic with the relevant physical convolution up to arbitrarily small normalized major-arc cutoff error.

**Result.** One can place the free-slot cutoff at $T=\sqrt N\,L^B$ for a sufficiently large fixed $B$. For any fixed $a_L>0$, the resulting centered short-slot contribution of **all** left integers whose prime factors are at least $N^{a_L}$ and whose number of prime factors is even is $o(\mathcal H_N)$, uniformly in the same fixed even $N$. Within that entire polynomially rough portion the residual can therefore be written using only genuine squarefree odd-rank composites. The complement with a smaller left prime is not removed. No bound sufficient for Goldbach is established for the remaining terms.

## 1. Absolute product distribution at a logarithmic distance from the square root

For use with the log cutoff, the fixed-power-level version of [Liu–Park–Song, Theorem 3.2](https://arxiv.org/pdf/1607.03887#page=9) is not enough by itself. Here is the log-level estimate needed in this particular setting. Let $b(x)$ be a sum over a fixed number of prime factors in literal intervals, each factor at least a fixed power of $X$, and restricted to a radial range $x\asymp X$. The factors can omit the prime divisors of one fixed target of size $\asymp X$. Allow bounded piecewise Lipschitz weights and finitely many affine cuts in the logarithmic coordinates. For any fixed requested log saving, the sum over moduli up to $\sqrt X/(\log X)^B$ of the maximum reduced-residue discrepancy from the exact unit mean has that saving, for sufficiently large fixed $B$. Prefix endpoints may be included in the maximum. The case of a single literal prime follows from ordinary Bombieri–Vinogradov.

For a box in rank at least two, choose one literal prime as the first variable $u$ and group the other factors into $v$. Their scales $U,V$ satisfy $UV\asymp X$ and $X^\epsilon\ll U,V\ll X^{1-\epsilon}$ for some fixed $\epsilon>0$. On a tensor box the coefficients are separated, with squared norms $\ll U(\log X)^C,V(\log X)^C$. After character orthogonality the principal character gives the unit mean. Write each nonprincipal character as a primitive character of conductor $r>1$ times the unit mask at the remaining factor $h$ of the modulus. The inequality $\varphi(rh)\ge\varphi(r)\varphi(h)$ allows the harmonic sum on $h$ outside. On $r\asymp R$, Cauchy–Schwarz and the [multiplicative large sieve](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf) applied to the two $h$-masked coefficient sequences give, up to log powers,
~~~math
 \frac{\sqrt{UV}}{R}\left((R^2+U)(R^2+V)\right)^{1/2}
   \ll \sqrt X\left(R+\sqrt U+\sqrt V+\frac{\sqrt X}{R}\right).
~~~
For $R\ge(\log X)^K$, first take $K$ large and then fix $B$ large; all four terms give arbitrary log savings. For conductors below this threshold use Siegel–Walfisz in the literal prime variable. The $h$-mask removes at most $\log X/\log 2$ primes from it; the excluded target factors remove at most that many more. The complementary factor length is polynomially smaller than $X$, so those exceptions are harmless. This is uniform in the residue and in the masks. A maximum over residues follows by taking absolute values in the character bound, not by a fixed-residue theorem.

Use relative log-fine subdivisions for radial endpoints and literal angular cuts. Interior grid rectangles have the separated weights just used. Boundary collars are covered by grid rectangles of total angular measure $O((\log X)^{-K})$, with uniform constants for the fixed rank and fixed lower prime exponent. Prime number bounds on the log-fine intervals, or successive partial summation with Siegel–Walfisz, give the corresponding small total mass; the summed unit means lose at most polylogarithmic factors. Taking $K$ large absorbs these losses and the count of rectangles. For a radial endpoint depending on the modulus, compare it to the nearest common log-fine endpoint; the difference of integer counts in a residue class mod $q$ is $O(X/(q(\log X)^K)+1)$ times the bounded factor-label multiplicity. Divisor weights in the final modulus sum can be inserted by splitting at log height and using the trivial integer count and harmonic divisor moments on the discarded tail. These steps give the stated absolute product estimate; in particular it is not obtained by setting a fixed theorem's power loss equal to $o(1)$.

## 2. Moving the free-slot cutoff and the exact midpoint

Use $T=\sqrt N L^B$, and put
~~~math
 H_T(k)=\frac{\Lambda(k)}{\log k}
          -\sum_{\substack{d\mid k\\d\le k/T}}\mu(d)\qquad(k\in I).
~~~
This is the short part of the same order-three Heath–Brown decomposition: the free slot of size $\ge T$ is unique, and the exact long-slot collapse in the preceding note applies since $d\le N/T<N^{2/3}$. For the true measure $A$, the displayed long divisor sum is compared to its unit density at the actual residue $N\bmod d$ by Section 1. The cutoff $k=dT$ is handled by the common radial endpoints described there. Take $B$ sufficiently large for the needed log reserves. For the model take $R_Y$ as in the preceding note, with $Y=N^\eta$, $0<\eta<\min(.005,a_L)$. Prime by model still recovers the same singular center. Resonant terms in the long piece give the factor $d/\varphi(d)$ for unit $d$ and zero for nonunits; the omitted divisor frequencies and nonzero frequencies are power-small as before. Thus the remaining statistic is the sum of $H_T(k)[A(N-k)-\rho(N-k)R_Y(N-k)]$ plus the previous arbitrarily small normalized arc error. Changing $T$ here does not assert that the old power-width short part equals this one termwise.

For squarefree composite $k$ set
~~~math
 H_{\rm mid}(k)=-\sum_{\substack{d\mid k\\d<\sqrt k}}\mu(d).
~~~
Then $H_T(k)-H_{\rm mid}(k)$ is exactly the signed sum over $k/T<d<\sqrt k$. The exponent width of this strip is $O_B(\log L/L)$ on $I$. If $P^-(k)\ge N^{a_L}$, the number of prime factors is fixedly bounded. For each legal subset forming $d$, its angular slab in the literal simplex has measure $O_{a_L,B}(\log L/L)$: eliminate one coordinate outside the subset via the total sum, and vary one inside the subset across the displayed width. Both subsets are nonempty for large $N$. Summing the fixedly many angular boxes with the PNT densities gives mass $O_{a_L,B}(N\log L/L^2)$ for the **number of marked divisors** in this strip. The log-fine treatment in Section 1 applies to the shrinking slab: it does not replace the width by a fixed angular box.

For the actual right arm, majorize $|A(N-k)|$ by the right roughness condition. Sieve that condition on this marked-divisor population at fixed level $.4999$ by the absolute product estimate. The local factors are $1/(p-1)$ for sieve primes $p\nmid N$; the cost relative to the marked population is $O(\mathfrak S(N)/L)$. This uses only right roughness at a fixed positive exponent. It is valid even if $a_L$ is smaller than the right roughness: the difference between the exact left unit mean and the unrestricted population is bounded after summation by $N^{1-a_L}L^C$, because every possible shared prime is at least $N^{a_L}$ and $\sum_{q:p\mid q}1/\varphi(q)\ll L^C/p$. Thus the **actual arithmetic** contribution of the strip is $O_{a_L,B}(\mathcal H_N\log L/L)$, even after taking absolute signs.

For the physical model the same bound is on the absolute value of the summed contribution, not a claim of pointwise positivity of $R_Y$. Separate positive and negative marked divisors, expand $R_Y$ into divisibility classes, and use absolute product distribution with the log-fine cuts as before. The unit resonances give the usual singular series times an integral against $\rho=O(1/L)$. Its tails and the progression errors are negligible, so the strip costs $O_{a_L,B}(\mathcal H_N\log L/L)$ there as well. Rough squareful $k$ cost a power-small error on either arm: there are $O(N^{1-a_L})$ such $k$, and the coefficients and polynomial model are bounded by divisor powers times log powers. This covers multiplicity in the even-rank statement.

For this cutoff the entire long contribution against the true right composite population is also negligible, not just its difference from the model. After the exact collapse its polynomial main has the truncated coefficient $\sum_{d\le k/T,(d,N)=1}\mu(d)/\varphi(d)$. This is $O_A(L^{-A})$ uniformly for $k\in I$. To see it, factor the Dirichlet series of $\mu(d)1_{(d,N)=1}/\varphi(d)$ as $\zeta(1+s)^{-1} H_N(s)$. For $p\nmid N$ the correction factor is $(1-p^{-s}/(p-1))/(1-p^{-1-s})$, while for $p\mid N$ it is $(1-p^{-1-s})^{-1}$. The absolute series for $H_N$ at $s=0$ is polylogarithmic, and at $s=-1/4$ it is $N^{o(1)}$ (split the primes dividing $N$ at $\log N$). Convolve with $\mu(n)/n$, split correction coefficients at $\sqrt{k/T}$, and use the classical prime-number-theorem estimate $\sum_{n\le x}\mu(n)/n\ll_A (\log x)^{-A}$ on the short correction half. The other half is power-small by the shifted absolute norm. Thus the polynomial main is negligible, as is the true long contribution by the logarithmic-level transfer of Section 1.

When $\Omega(k)$ is even and $k$ is squarefree, $\mu(k/d)=\mu(d)$ and the full divisor sum is zero. Pairing the complementary divisors gives $H_{\rm mid}(k)=0$ exactly. This is the asserted removal of the polynomially rough even-rank part, with no fixed positive debit. The same comparison permits $H_{\rm mid}$ on the rough odd ranks as well.

## 3. An actual least-prime formulation of the rough odd core

For a squarefree composite $k=pK$ with least prime $p$, the midpoint divisor sum gives
~~~math
 H_{\rm mid}(k)=-\sum_{\substack{d\mid K\\ \sqrt k/p<d<\sqrt k}}\mu(d).
~~~
Indeed the divisors containing $p$ cancel those below the lower endpoint among the divisors without $p$. If $\Omega(k)$ is odd, $\mu(d)=\mu(K/d)$; pair complementary divisors once to obtain
~~~math
 H_{\rm mid}(k)
    =-2\sum_{\substack{de=K\\d<e<pd}}\mu(d).
~~~
All factors are genuine. For rank three this is $+2$ if the largest prime is less than $\sqrt k$ and zero otherwise. For rank five, write the other four literal primes as $x\le y\le z\le r$. The only possible balanced singleton split uses $r$. If $\sqrt k/p<r<\sqrt k$ this split gives $+2$ and excludes all balanced two-versus-two splits: adjoining even the smallest remaining prime multiplies the ratio by at least $p^2$. Otherwise only two-versus-two splits remain, each with coefficient $-2$. In particular rough odd rank can have a substantial positive part; it was not eliminated by the even-rank argument. For example actual exponents near $(.32,.33,.35)$ give coefficient $+2$. The signed interaction of this tagged left input with the actual right two- and three-prime products is still unproved.

### A small optional negative block

For squarefree rank five with all exponents in $[.18,.22]$, the exact midpoint coefficient is $-6$ (the singleton and pair indices, and only those up to size two, fall below the midpoint). Against $A\ge0$ this entire block is nonpositive. Dropping it costs only the physical model main term. The angular mass prior to the $6$ factor is at most
~~~math
 \frac{(.04)^4(115/192)}{5!\, (.18)^2(.20)(.22)^2}.
~~~
Here $115/192$ is the unit-cube slice with normalized sum in $[1.5,2.5]$, and the product denominator is minimized at the corners with two $.18$, two $.22$ and one $.20$. The right density is at most $2.49/L$ in either criterion, as follows from their certified angular major bounds and the positive clipping debit. Absolute prime-product distribution supplies the same polynomial-model main term on this true angular block. The debit after multiplying by 6 is below $.000609\,\mathcal H_N$. The rank-five block is optional, is disjoint from the removed even ranks, and does not assert a sign outside its stated domain.

## 4. Literal Heath–Brown boxes: a deeper deletion, and its genuine limit

Independently of the rough-even removal, the earlier literal-modulus transfer also deletes some deeper signed boxes of the **uncollapsed** short decomposition. These are alternate ways to organize the same statistic, not disjoint gains that may be added to the odd-midpoint representation.

With $\beta$ the true right least-prime exponent, let $t_1,t_2,t_3$ be the three group caps in [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) and $\theta=7/32$. Use
~~~math
 t_1=\beta-.0001,\quad
 t_2=\min(.1948,1-2\beta-.0002),\quad
 t_3=(1-2\beta-.0002-t_2)/2.
~~~
On $.115\le\beta\le.49$ the second exponent is $.9998$, the third at most $1.997651$ with a fixed moving-residue reserve, and the fourth is smaller. Total capacity is $.5972$ for $\beta\le.4025$ and $1-\beta-.0003$ thereafter. These are capacities, not distribution for arbitrary modulus weights. To see explicitly that the first value is used by real boxes, for $.115\le\beta\le.395$ put the three group exponents at those displayed values with an arbitrarily small fixed relaxation of the caps. Take the designated actual free log slot near exponent $.4028$. Put a Möbius slot in each group; where the first group exceeds $.325$, put the excess in an actual unweighted free slot and keep the other unused slot equal to 1. All literal Möbius slots have exponents below $1/3$; all free slots stay below the short threshold. Fixed small radial and angular boxes respect every strict wall. The actual signs go with the literal groups as in the preceding note. The same polynomial comparison applies since $.5972+3(.005)<1$.

These tests can be run without guessing how to split a composite modulus. For a given literal tuple enumerate its partitions into the three groups. Put $s_i$ equal to the actual group exponent. The accepted $\beta$ are the union, with fixed margins, of
~~~math
 \left(s_1,\ \min\left\{
  \frac{1-s_2-2s_3}{2},\
  2-\theta-s_1-5s_2-2s_3,\
  \frac{2-s_1-(5-2\theta)s_2-(2+2\theta)s_3}{1+2\theta}
 \right\}\right).
~~~
This follows by solving the four inequalities, omitting only the arbitrarily small fixed slack for the moving residue. Larger caps cannot help a failing assignment. Use a disjoint box partition and the first valid grouping, so the same tuple is never counted twice. Conversely, write $D=t_1+t_2+t_3$ and $g=\beta-t_1>0$. Three times the second exponent plus the third gives the necessary inequality $8D+7g<5-\theta$ even before taking slack. The second wall alone gives $D+g+\beta<1$. Thus the cap frontier of this method is at most $\min(153/256,1-\beta)$.

This leaves a concrete **true nonzero** blocked chamber, not just a redundant expanded tuple. Take right semiprime exponents near $(.30,.70)$ and squarefree left triple exponents near $(.095,.414,.491)$. On this chamber all three pairs exceed the short free cutoff (their smallest exponent sum is about $.509$), and the normalized true left coefficient is $+2$. At $\beta=.30$ each single admissible group can have exponent at most $.30$: for the second group use the third wall, and for the third group the second wall. Holding either large left free slot leaves the other literal prime above $.41$, impossible to place in any group; holding the small slot leaves total near $.905$. In particular the chamber is blocked even though one of the total residual exponents is only about $.509$. A more balanced left triple near $(.32,.33,.35)$ leaves total above the frontier for every choice of free slot. These are restrictions of this transfer, not arithmetic impossibility results and not evidence against Goldbach.

## 5. A joint determinant deletion inside a true odd-rank box

Here is one scoped joint estimate for the new odd-rank formulation, not an inference from separate Fourier norms. Choose small smooth literal angular boxes about left prime exponents $(p,d,e)=(.20,.31,.49)$ and right semiprime exponents $(r,q)=(.19,.81)$, writing the variables by their names instead of their logs. The left exact midpoint coefficient is $+2$ throughout the box. Expand the real prime $e$ by Heath–Brown and keep the branches with a free slot $E\ge N^{.488}$. Independently expand the real prime $q$ and consider branches with a free slot $T\ge N^{.487}$. The complementary actual tuple products are $D$ on the left, including $p,d$, and $C$ on the right, including $r$. Thus the equation is
~~~math
 DE+CT=N,\quad D\asymp N^{d_0},\quad C\asymp N^{c_0},\quad
 d_0\le.512,\quad c_0\le.513 .
~~~
All cutoffs on prime factors here are on the **original literal prime intervals**, not an assertion that new free slots are prime. Replacing the literal indicators by $\Lambda/\log$ only creates power-negligible proper powers before expanding the full identity. The terms with a designated large free slot can be selected by disjoint original slot boxes (for multiple eligible slots pick one), leaving all other terms in the exact sum.

Calibrate the zero term **before** splitting off a right branch. For a left free slot the exact right coprime progression mean has coefficient $1/\varphi(D)$; averaged against the left tuple coefficients it agrees with the polynomial center of this right box. This follows by the resonance argument of the earlier note, which applies to this model at $d_0\le.512$ because nonresonant frequencies are power-small. In the principal term the right two-prime boxes have their PNT density; restoring nonunit products costs power-small errors since their genuine factors are polynomially large. Now expand both the right arithmetic and this AP mean linearly into the same Heath–Brown branches. A single right branch has its **own** mean, not the full right box density. For unit $D$, unit $C$ modulo $D$, and a smooth radial weight $F$, its main is
~~~math
 \frac1{\varphi(D)}\sum_{(T,ND)=1} F(T)
   =\frac{\varphi(N)}{ND}\int F(u)\,du+
       O\left(\frac{\tau(ND)}{\varphi(D)}\|F\|_{\rm BV}\right).
~~~
If $(D,N)>1$, the actual equation has no solution with a unit right arm and that branch is zero. If $(C,D)>1$ for unit $D$, it is zero as well. Divisors of $N$ on the right free variable can be imposed by the Möbius expansion of $(T,N)=1$. Those above $N^\epsilon$ cost a power-small error by counting the right products divisible by such divisors, with divisor multiplicities. Those below $N^\epsilon$ may be absorbed into small changes in the free length and complementary product. The zero frequency when summing $T$ in $CT\equiv N\bmod D$ is then exactly the displayed integral main term after restoring the harmonic Möbius sum. Its error, summed with the two background coefficient sequences, is power-small since $c_0\le.513$.

For nonzero Poisson frequency $j$, apply [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) directly to the signed trilinear form with phase $e(Nj\overline C/D)$. On dyads with $s=d_0+c_0\ge1$ the dual length is $N^{s-1+o(1)}$, the Poisson prefactor is $N^{1-s+o(1)}$, and the three squared norms are bounded by their lengths times divisor powers. The conductor factor in the theorem is subpower, since $N|j|/(DC)=N^{o(1)}$. With $m=\max(c_0,d_0)$ its two error exponents are
~~~math
 .15+.70s+.25m,\qquad .875s+.125m .
~~~
They are less than $.996$ and $.962$ on the specified box. Smooth dyadic radial weights separate by Mellin inversion with subpower loss: on the truncated Poisson range their derivatives in log scale have polylogarithmic bounds, and the tail decays by repeated integration by parts. For $s<1$ away from the seam the nonzero frequencies are negligible directly, and the same estimate works up to the seam. The tiny auxiliary divisors in the unit masks fit inside the strict margins. Consequently the matched doubly-free branch contributes $o(\mathcal H_N)$ **after subtracting its own AP mean**. The other branches of both the arithmetic and the center are retained.

This genuinely controls joint frequencies in one open true odd-rank sector. It does not imply the entire occupied prime box is negligible. As a contrasting open true geometry, left exponents $(.315,.333,.352)$ and right exponents $(.469,.531)$ give the same nonzero midpoint coefficient. Fixing the least prime on either side leaves the opposite progression modulus above the classical half-level of the relevant cofactor length. In the exact right short expansion take the squarefree semiprime substitute for the $.531$ slot, with two actual free prime factors of exponents $.176$ and $.355$. Both are below the right cutoff $.487$, and its normalized short coefficient is $-1$ (only the divisor 1 gives a complementary slot above $.487$). Keeping the latter free slot and a left free slot near $.352$ leaves background exponents $.645,.648$, well outside the determinant walls. No estimate needed to finish $1+1$ follows on that core.

## Addendum: the left short source may be squarefree globally

The true prime convolution is unchanged by inserting $\mu^2(k)$ **before** the exact long/short decomposition; testing $\Lambda(k)/\log k$ with this projector also excludes all proper prime powers exactly. The comparison then leaves $\mu^2(k)H_T(k)$ on the entire left arm, not only on its polynomially rough part.

To verify this without presieving to a fixed power of $N$, expand $\mu^2(k)=\sum_{e^2\mid k}\mu(e)$. Truncate $e\le L^K$ with $K$ fixed sufficiently large. The number of central $k$ having such an omitted square divisor is $O(N/L^K+\sqrt N)$. The absolute sums on that set remain negligible after multiplication by the divisor-bounded long source and the physical polynomial, by Hölder and ordinary divisor moments (the divisor expansion gives $|R_Y(N-k)|\ll L^C\tau(N-k)$). On the retained divisors, for each long divisor $d\le N/T$ the only modulus is $[d,e^2]$. Its length is at most $\sqrt N L^{2K-B}$. Choosing $B$ after $K$ leaves the required arbitrary log reserve in the product distribution of Section 1, even after accounting for the polylogarithmically many $e$ and modulus representations. The moving endpoint $k=dT$ is unaltered.

For the polynomial comparison, the fixed pair $(d,e)$ restricts $k$ to multiples of $[d,e^2]$. Its nonzero-frequency error summed over retained pairs is power-small; the complete resonant coefficient is the exact unit mean at that modulus, and is zero when the modulus is not coprime to $N$. The omitted resonances are bounded by the same harmonic divisor-tail argument: the modulus is a multiple of every resonant denominator, and its representations by the retained pairs are divisor bounded up to a fixed log factor. This justifies the insertion on the entire fixed-target signed residual. The stronger unmasked long-main cancellation established in Section 2 is not needed for this step. For the squarefree-projected decomposition, the rough even-rank midpoint argument still applies, whereas squarefree left integers with very small prime factors may still contribute.
