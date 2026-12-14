# A single large prime on the primitive band: folding at the three free slots

This is a signed subestimate in the notation of [MD](primitive-middle-divisor.md). It uses the switch of [GPF §§4–5](giant-prime-fold.md), but here part of the projected conductor is retained as an extra modulus group. In particular we do not restrict a result for a previously summed, signed quantity to a smaller set of divisors.

## 1. Which measurement

Use all constants, limits, the two choices of integer-label weight, and the elementary opening of MD §§1–2. Write
\[
 L=\log N,\quad \nu=\log_N,\quad
 \sigma=\eta^{.9995},\quad \rho=\eta^{.9988},\quad
 \kappa=\eta^{.9986},\quad Y=N^\sigma,\quad Z=N^\rho,
\]
\[
 R=\log^2(1/\eta),\quad K=2\lceil R\rceil,\quad
 \xi=(2K+4)\sigma,\quad \chi=\rho R+\xi=o(\kappa),\quad
 \alpha=.1+20000\kappa .
\]
The limits are first even $N\to\infty$ at fixed sufficiently small $\eta$, then $\eta\downarrow0$. A rapid error means a normalized limsup $O_j(\eta^j)$ for every fixed j. In this note the **measured integer** is n and $m=N-n$; these correspond respectively to r and n in MD. Thus the measured weight is the opening of either half-prime column or the specified lower triple there, and the other side is $\mu^2(m)1_{P^-m>Y}\partial_k(n)$.

Take the union of the shapes $(1,0),(1,1)$ in MD (15). Equivalently for $k\in\mathcal K$ take
\[
                  k=r h,\qquad r\text{ prime},\quad
                 s_0=\nu h\in I\subset[0,\alpha).                    \tag{1}
\]
Here I may be any fixed interval at the given parameters, with either endpoint convention; for joining the larger-cofactor route take $I=[10^5\kappa,\alpha)$. Indeed $\nu r>.399$ for small parameters and h has at most one prime of exponent above .066; any divisor of h is too small for MD's forbidden interval, and any divisor using r is too large. Conversely the inequalities in MD (14) give (1). We do not add a primitive pair exclusion here.

On n use the first three free positions of largest representative exponents $x\ge y\ge z$ in the **unmodified** MD opening. Assume
\[
 z>.25,\qquad g=y+z-.5\ge 1/12-100\kappa,\qquad
                  x-z>10^6\kappa\quad\text{or}\quad g>.101 .         \tag{2}
\]
The last alternatives are taken under the first two conditions. Denote the total remaining exponent by $E=1-x-y-z=.5-g-x\ge0$. All representatives are normalized as in MD §2.2. We show that the part (1)–(2) of both MD (1)–(2) costs **rapid error**, with the absolute values exactly as there. Additional restrictions on the elementary n boxes only are allowed, before their prime factors are refined; even bounded weights on these boxes are allowed. There is no roughness refinement on any of the three positions required to be smooth in an application below. In particular no fine-prime refinement from another test is carried into the complement of that test. Nor do we apply an n-only discrepancy estimate after imposing extra signed k-dependent masks. The proof also works with a fixed finite collection of additional original comparisons on h by the separated-product argument below.

## 2. One initial projection and the literal coefficient

Use MD (3) by duality. With $a$ the whole through-Z part of k and $b=k/a$, write the coefficient as $\mu(k)\mathcal H(a,b)$, suppressing all indicators of the domain. Thus
\[
 \mathcal H(a,b)=\frac{\sigma}{\rho}
   \sum_{s>1}\theta_s\frac{\mu((s,a))}{s/(s,a)}
              \sum_{j\mid s}\mu(j)\varrho(\log_Z(D/(bj)))
\]
or the single term $(\sigma/\rho)\varrho(\log_Z(D/b))$. Dickman is zero on negative arguments. Both the supremum and total variation in $\log b$ are
\[
                  \ll_{\rm ls}(\rho/\sigma)\,3^{\omega(a)}.          \tag{3}
\]
For variation use monotonicity after the single endpoint jump of each Dickman translate and the same absolute label sum as in MD (3). The bound for arbitrary label phases does not require any smoothness of those phases. On the initial, measured side replace the rough test on m by the full even bands of MD §3.1 and remove the squarefree test, at rapid cost. Keep roughness on n unchanged. Use MD (7) for this entire polynomial, then omit the outside unit condition there. Write $c$ for its sieve divisor so $(c,N)=1,\ P^+c\le Y,\ \nu c\le\xi$; the allowed c include 1 and have the stated cap $K+2j$ on each band.

We discard **only** terms with lost part $w=k/d>N^{2\chi}$, where d is the projected divisor. All these terms have $q=dc<B_*$ for the extra log cutoff of MD §3.3, by the upper bounds on k and c. The two-factor large sieve there applies to this omitted piece: q determines c, the w sum of absolute coefficients costs $O_\eta(L)$, a positive-exponent n group has the auxiliary Siegel–Walfisz property on fixed prime-list boxes, and the low-modulus principal character is absent. For this use the grouping and refinement can be done on the omitted piece alone. No $q>B_*$ constraint is inserted on what remains.

In particular the prime r survives in d. Write $h=fw$, so $d=rf$, and put
\[
 a=\prod_{\substack{p\mid fw\\p\le Z}}p,\qquad b'=rfw/a,
 \qquad \mathcal D_q(n)=1_{q\mid m}-1_{(n,q)=1}/\varphi(q).
\]
For each selected n box with its original coefficient, we have the following kernel to sum, divided by the original normalization H:
\[
   \sum_{w,f,r,c}
       \frac{-\mu(f)}{\varphi(w)}
       \mathcal H(a,b')\,P(r)\,\mu(c)\mathcal D_{rfc}(n).           \tag{4}
\]
Here $P(r)$ is primality, $fw$ is squarefree, $P^-(fw)>Y$, $w\le N^{2\chi}$, $(fwr,N)=1$, $\nu(fw)\in I$, $a\le N^{\rho R}$, $b'\le D$, and $B/N^\xi<rfw\le B N^{\rho R-\delta}$ as in MD. The redundant condition $P^-r>Y$ is imposed. The sign follows from $\mu(k)\mu(w)=-\mu(f)$ on this support. The entire c polynomial remains present. In particular
\[
         \nu(rfc)=.5+O(\chi)+o_\eta(1),\qquad
                     \nu r=.5-s_0+O(\chi)+o_\eta(1).                \tag{5}
\]

## 3. The giant prefix with frozen original labels

In (4) put
\[
 C=1-x-y+10^4\kappa,\qquad
                   \Psi_C(r)=\sum_{dv=r,\ \nu v>C}\mu(d).           \tag{6}
\]
Subtract this from $P(r)$ on the Y-rough integers r, **keeping the displayed a and $b'$ of (4)**, even when r is not prime. In particular no factor of r in the new sum is incorporated into a and the sign in (4) does not become $\mu(r)\mu(f)$. This is an extension of the coefficient away from prime r for a subtracted discrepancy term. No $(r,fw)=1$ is introduced. We prove that the subtracted sum is rapid.

Indeed $.25<C<.418$, and the selected exponents satisfy $x+y+\nu v>1+9000\kappa$ on the corresponding boxes. Use a smooth log mesh on v, in addition to the original m-independent n mesh. At fixed $d,f,w$ all the moving cutoff layers on v have reciprocal cost $O_\eta(L^{-T}+N^{-.25})$ for relative mesh $L^{-T}$. This includes the support of (6). Freeze the Dickman translates by (3): at each fixed $d,f,w$ the integrated supremum error in $\sum_v 1/v$ is bounded by a constant times this same layer cost times the total variation, by summing the variation over the boundedly overlapping cells. On the original rough integer tests the other reciprocal costs are bounded by fixed powers of L; even using all c absolutely, the progression and principal bounds cost at most $O_\eta(NL/(rf c))$ since $rfc<N^{.51}$. Thus take T sufficiently large. This change is used for the switch estimate only.

We specify the positivity needed for releasing the two selected n variables and v. At fixed nonsmooth factors and frozen boxes, split signs or constant phases separately and first sum **all** c. On the true term the weight at these variables is
\[
                 1_{(rf,N)=1}1_{rf\mid m}\,U(m/(rf)),
\]
where U is the nonnegative band upper on primes not dividing N. On the principal term it is $1_{(rf,N)=1}1_{(n,rf)=1}\bar U(n,v)/\varphi(rf)$; the independent rates of $\bar U$ are zero at $p\mid n$, $1/p$ at $p\mid v,\ p\nmid n$, and $1/(p-1)$ otherwise, for tested primes through Y. The product modulus $rf c$, not an lcm, gives this rule. These formulas extend to the freed variables. The joint upper and telescoped lower of [TW §3](trimmed-switch-wall.md), now with degrees $K+2i$ on **all** primes in the bands, compare the desired discrepancy to the two bracket discrepancies plus the principal gap. The gap is rapid as in GPF §4: the surviving principal factor is bounded by
\[
            \ll\frac{\mathfrak S(N)}{\sigma L\,rf}
                   \prod_{p\le Y,\ p\mid nv}(1+O(1/p)).
\]
The mean of the tilted three-variable error costs $(\sigma L)^{-3}\exp(-c_1 K\log K)$ on the three dyads. One can sum first over the last of the two n lengths geometrically, then the other and v with at most $O(L^2)$ choices of dyads, as in GPF §4. All other rough factors have at most polynomial-in-$1/\sigma$ reciprocal costs, including the extra $1/\varphi(w)$ and (3) by the Euler product. Pool positive partitions before this bound. The same argument works below for three freed n positions and no v, with only $O(L^2)$ choices remaining after the geometric summation. The resulting normalized costs are rapid in either case.

For the two signed bracket terms let $j_1,j_2,j_3$ be the selected sieve divisors, each with exponent $\le(2K+6)\sigma=o(\kappa)$. Write
\[
       n=c' X_1 X_2,\quad q=a'v',\qquad
          c'=n_{\rm rest}j_1j_2,\quad a'=dfc j_3 .
\]
One may require $(n_{\rm rest},N)=1$ on its original rough support, the nonunits being negligible by the large-prime divisor bound on N and fixed divisor moments. Retain $(a',N)=1$ and take $X_1$ on the shorter length. While $(v',N)=1$ is still imposed use $(c' X_1,q)=1$ on both sides of the discrepancy: it is automatic on the true term. Keep $(X_2,q)=1$ on the principal side. Expand $(v',N)=1$ by divisors $b_0\mid N$. The range $b_0>N^\kappa$ costs a power: the true m must be a multiple of $b_0$, with fixed divisor-power multiplicities and summed $1/\varphi(w)$; the principal side has the corresponding harmonic loss. For the rest put $a''=a'b_0$. There is **no** additional unit restriction on $v'/b_0$. If $(c',a'')>1$ both terms vanish; otherwise
\[
 \nu(a'' c')<.5-8000\kappa,\qquad (N,a''c')\le b_0 j_1 j_2\le N^{2\kappa}.
\]
This follows from (5) and the strict margin $x+y+\nu v>1+9000\kappa$. The remaining three smooth lengths and $N/q$ all exceed $N^{.02}$. Thus [CHS (4)](collapsed-hecke-switch.md) applies with the true N. For measured products as low as $N/L^{10}$ the check is GPF §5: with remaining n lengths $X\le T$, $H_* K_*=(c'X)^2a''/N\ll a''c'$ and $\sqrt{a'' H_* K_*}/X=a'' c'/\sqrt N$; all scale derivatives cost log powers. Sum this power saving with $1/(a''c')$, the reciprocal w weight and the fixed divisor powers. This proves the claimed subtraction.

We return to (4) with $P(r)-\Psi_C(r)$ and exact original masks. At this point remove repetitions inside r or between r and $fw$. For repetitions internal to $rf$, the extra square above Y costs $N^{1-\sigma+o(1)}$ on the true m and a reciprocal square on the principal side. For a common prime with w use the extra reciprocal through $1/\varphi(w)$; all other multiplicities at fixed parameters are logarithmic or divisor powers. Thus r can be treated as squarefree with disjoint prime factors.

## 4. Two disjoint tests, then a pointwise zero

On (2),
\[
               E<.125-4\cdot 10^5\kappa .
\]
Indeed $x=(.5+g+(x-y)+(x-z))/2$, so $E\le .25-1.5g-(x-z)/2$. Put
\[
                      s_*=\min(g,E)+10^4\kappa .
\]
Scan the set consisting of **all primes of the artificial r** (including those in $(Y,Z]$) and only the primes **above Z of f**. The entire through-Z part of f and the through-Z part of w determine a. The scan misses at most $\rho R$ of the exponent of $rf$; there is no restriction on the through-Z part of the artificial r. Select a subset with exponent $s\in[s_*,.25+3\chi]$. Both ADL and the smooth test allow this scan because Y exceeds their required lower roughness scale, and the additional upper tolerance is $o(\kappa)$. The following alternatives delete every such occurrence.

* If $s>E+100\kappa$, take the subset for the R factor of [Maynard III, Proposition 5.4](https://arxiv.org/pdf/2006.08250#page=10), the remaining projected modulus, including c, for Q. In particular $E<\min(s,(.5-s)/2)-90\kappa$. Keep the three elementary n positions of exponents $x,y,z$ **free**, without refining any of them into prime lists on this branch. Free their roughness by the three-variable brackets of §3 with all of r rough. They are genuine smooth slots in the original elementary opening since each exceeds .25. After extracting the three sieve divisors their exponents are still $>.24$; the grouped remaining product, including those divisors, has exponent $E+o(\kappa)$. With this group made before applying the proposition, [GPF §8](giant-prime-fold.md) gives arbitrary log savings. Explicitly $QR=X^{1/2+\delta'}$ with $X$ comparable to N up to log factors, $\delta'=o(\kappa)$. The remaining scale M is below both $RX^{-4|\delta'|}$ and $Q^{1/2}X^{-2|\delta'|}$ with a fixed positive power margin. The middle condition in the proof, (14.12), follows as their unshifted scales have geometric mean $R^{1/2}Q^{1/4}$. Its modulus sum allows the supremum over all unit residues at every pair. Use the actual N. Use precisely the dyadic Gevrey separation of MD §3.3, absorbing the three divisors into M, rather than applying a log saving at every choice of the three divisors. At each projected modulus the multiplicity is bounded at fixed $\eta$, after a reciprocal w sum, since c is the entire through-Y part, and the other factors have boundedly many prime divisors at fixed $\eta$.
* Otherwise $s\le E+100\kappa<.125$, and $s\ge g+10^4\kappa$. Apply [ADL (1)](all-difference-lift.md) with the selected modulus group and with the measured group complementary to y and z, of exponent $u=.5-g$. Thus $u+s>.5+9000\kappa$ after the harmless scale changes, $u<.418$ and $s<1/6$, so that the ADL exponent is at most $1.5s-.25<-.062$. The short positive-exponent group is rough and has the auxiliary Siegel–Walfisz property by MD §2.2, after ordered-list refinement on this piece only. The internal multiplier range and trace checks in MD §2.1 allow the actual N; the first frequency is absent and the second is smaller than the rough modulus group by a fixed power. Take the exponent tolerance $\kappa/10^7$ after fixing the parameters. No smooth slot is required in this test.

In these tests take a fixed first successful subset on the merged prime lists; all assignments refer to the **whole** weight $P(r)-\Psi_C(r)$, not one of its signed subterms. The choice is on the n representatives and on $r,f,w$, never on c. At fixed parameters the remaining modulus decisions are finite product and ordering inequalities. For ADL keep w fixed. Distinguish the f and r prime lists and keep their interlacing and strict order, giving the corresponding colors to positions in both modulus groups. Remove the through-Y portion c of the unrestricted group. Read a from w and the through-Z primes **colored f** in that unrestricted group alone, ignoring all primes colored r in either group. Expand the subsets in (6) on the r list. All inequalities including the chosen subset and earlier failures separate by the MD §3.2 Fourier expansion. For the Dickman term the comparison on $b'j$ is rounded on the full integer before extracting the factor j from the label sum, so the common frequency set is independent of j. Thus all label phases stay in the unrestricted modulus coefficient with the cost (3), and the selected coefficient is independent. Summing $1/\varphi(w)$ and the comparison losses costs only fixed log powers at each fixed $\eta$. On the Maynard branch the comparisons need not be separated between the two modulus coefficients; all that is required beyond their fixed-parameter multiplicity is that they be independent of the three freed n variables on the chosen box. At the principal gap estimate pool the positive partitions before dropping the restrictions as in §3.

Finally assume there is no such subset. If every scanned prime had exponent $<s_*$, a first crossing of $s_*$ would be at most $2s_*<.25$, since their total is at least $\nu(rf)-\rho R$ and (5) holds. So there is a prime of exponent $W>.25+3\chi$. It must occur in r, as $s_0<\alpha$. This prime is unique: even though $\nu(rf)>.5$ can occur, $\nu(rf)\le.5+\rho R$ by the physical upper bound.

For this W the complementary scanned exponent either lies in the tested range or is $<s_*$. The latter gives
\[
             \nu r-W< s_* -s_0+o(\kappa).
\]
On the other hand
\[
       D_*=\nu r-C
            =g+x-z-10^4\kappa-s_0+o(\kappa)<.25<W.
\]
The upper bound uses $x+y-.5=.5-z-E<.25$. Under the first alternative of (2), $D_*>s_*-s_0+o(\kappa)$ with positive slack. Under the second one the same is true since $E\le.25-1.5g$ and $g-E>.0025$. Consequently
\[
                   \nu r-W<D_*<W .
\]
The allowed d in (6) are exactly **all** divisors of r complementary to its W prime. Their Möbius sum is 1 if r consists of that prime and zero otherwise. Thus $P(r)-\Psi_C(r)=0$ pointwise on the unestimated part. This completes the proof of (1)–(2) without a main term. No vanishing is asserted here on $x-z\le10^6\kappa,\ g\le.101$ or on other elementary families, and this is not a sign on the full comparison.
