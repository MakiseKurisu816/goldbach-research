# A moving-target upper bound for the complete prime–semiprime debit

**GPT and ZL.** This note concerns an actual prime opposite an actual squarefree semiprime on each fixed even line. It does not prove binary Goldbach.

Let \(N\) be even, \(L=\log N\), \(0<\kappa<.001\) fixed, \(\sigma=1/2-\kappa\), and \(u=N^\sigma\). Use the same central smooth weight and native squarefree, unit and roughness restrictions as in the [enclosing-band calculation](../gpt-zl-binary-true-prime-enclosing-band-compensation/README.md). Write \(W(n/N)\) for the product of the two radial weights in one orientation, \(J_N\sim N L^{-2}\int W\), and \(M_N=\mathfrak S(N)J_N\) with the usual binary singular series. Write \(B_N^{(2)}\) for the nonnegative magnitude of the complete native prime–squarefree-semiprime subtotal in the one-prime ledger \([P,R]\). Then unconditionally
\[
 \limsup_{2\mid N\to\infty} B_N^{(2)}/M_N
 \le C_*+2\log((1-\sigma)/\sigma),\qquad C_*=2.564623539969\ldots .
\]
The constant \(C_*\) is defined by the explicit integral below. The sieve applies to the moving progression numerator \(N\), not an independently fixed small shift. All estimates on the majorant are uniform over sufficiently large even \(N\). The proof uses the Motohashi convolution theorem, Fouvry's moving-target bound, and two different factorizations in Lichtman's moving-target convolution bound.

## 1. Exact debit and baseline convolution bounds

For \(n=r\beta\) with distinct primes \(r<\beta\), the native exact complementary-divisor identity gives
\[
 R(n)/w(n/N)=-{\bf 1}_{r>u}\frac{\log\beta}{\log n}
             -{\bf 1}_{\beta>u}\frac{\log r}{\log n}.
\]
Here \(\beta>u\) eventually for every central product since \(u^2=o(N)\). Thus the adverse weight is exactly \(\log r/\log n\) when \(r\le u\), and 1 when \(r>u\). Discarding the native roughness screen increases this positive source. The lower angular endpoint may be removed as follows.


### Tiny smaller prime

The range \(r<N^\eta\), for fixed \(0<\eta<.05\), contributes \(O_W(\eta M_N)+o_{N;\eta}(M_N)\). For each prime \(r\nmid N\) apply ordinary weighted maximal prime BV at length \(N/r\) to the positive sequence over prime \(\beta\) and then a dimension-one upper sieve for the primality of \(N-r\beta\). At any squarefree \(d\) supported off \(Nr\), the congruence is \(\beta\equiv N\overline r\pmod d\). Sieve at \(z=(N/r)^{1/5}\), level \(D=(N/r)^{1/2}/L^B\). The product is at most a fixed multiple of \(\mathfrak S(N)/\log z\), since the only extra skipped prime is \(r\) and \((r-1)/(r-2)\leq2\) for \(r>2\); in fact \(r=2\) is excluded as \(N\) is even. The support ensures \(N-r\beta\gg_W N>z\). Replacing the radial weight by a fixed bound and full radial interval here is sufficient. With \(\log r/\log(r\beta)\ll_W\log r/L\), each main is \(\ll_W \mathfrak S(N)N\log r/(rL^3)\). The errors from prime BV are \(\ll_A (N/r)L^{-A}\) individually, uniformly in its own length, and sum to \(O_A(N L^{-A+1})\). Summation of \((\log r)/r\) over primes \(r<N^\eta\) is \(\eta L+O(1)\). Dropping the giant lower condition in a positive upper only increases \(B_N\).

### Prime-product levels and local factors in a large angle box

Fix a smaller-prime angle interval \([a,b]\subset[\eta,\sigma]\), split at .1 when appropriate. Enlarge to all \(r\) in this interval, up to \(r\leq u\), retaining all \(\beta\) with central product. Then \(r<\beta\) uniformly (since \(\sigma<.5\)), with one representation per product. Both prime factors exceed \(N^\eta\). The positive two-prime convolution has maximal-residue BV to \(N^{1/2}/L^B\) by Motohashi (1976) Theorem 1 (uniform in interval restrictions by BV/maximal SW and the proof, or his uniform angular Theorem 2 when those restrictions are used). https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf

On boxes with \(b\leq.1\), one can instead use Fouvry (1987), p.620 Corollary 2(i), uniformly in the moving target \(a_0=N\), to weighted well-factorable level
\[
 D=N^{5(1-b)/9-\epsilon}.
\]
For boxes exactly adjacent to .1, first stay a fixed arbitrarily small distance below it, then use ordinary BV in the narrow transition; this avoids the \(O(1/L)\) effect of scales in the exponent \(b\). The SW variable in Fouvry is the shorter **prime label \(r\)**, not the larger prime \(\beta\); its sequence is an interval-restricted prime indicator, optionally deleting primes dividing \(N\). For each coprime exclusion \(d_0\), at most \(\omega(d_0)+\omega(N)\) primes are deleted. For polylog \(k\), SW supplies (1.3) at length \(R\gg N^\eta\); for larger \(k\gtrsim\log^B R\), trivial \(R/k+1\) and the principal mass bound suffice with arbitrary SW exponent by choosing the boundary exponent larger and absorbing \(k/\varphi(k)\ll\log\log(3k)\) when it is needed. Thus (1.3) holds with divisor weight. Use primary Fouvry https://www.numdam.org/item/10.24033/asens.1547.pdf (contrast his fixed-small-a Cor.2(ii)). Equivalently Li–Liu https://arxiv.org/html/2606.05224v1 Lemma 3.5, explicitly used in their §5.3 for the actual moving Goldbach target. Fouvry's normalization is \(x=4RS\) for supports in \([R,2R]\), \([S,2S]\); on a central box \(N\ll_W x\). The stated \(|a_0|\leq x\) extends to every fixed \(|a_0|\leq C_Wx\): Fouvry explicitly records after (4.10), p.634, that in (C.1)–(C.2) the magnitude of \(a_0\) enters only through divisor counts and §III.6 integration-by-parts derivative bounds; divisor counts remain \(O_{\epsilon,C_W}(x^\epsilon)\) and those finitely many derivative bounds gain at worst constants in \(C_W\). For support strictly inside \((1/4,3/4)\), sufficiently fine product boxes can instead have \(4RS>N\) literally.

For the radial cut and weights in either theorem, take a disjoint rectangular grid of relative mesh \(L^{-C}\) in \(r,\beta\), refining their dyadic boxes, retaining the exact separate angular prime cuts. Each rectangle is fully separable, \((r\beta,N)=1\) is two separate restrictions, and the nonnegative smooth radial weight times log ratio may be replaced by its supremum on each cell. There are \(O(L^{2C+2})\) cells; their aggregate inflation in source mass is \(O(NL^{-C})\) because the radial weight and the log ratio vary by \(O(L^{-C})\) inside each relevant cell and each semiprime appears at most once. Base \(R,S\) are constant-factor comparable to the support sizes. For each box the discrepancy \(O_A(NL^{-A})\) may be summed over polylogarithmically many boxes. This avoids any small-interval assertion beyond ordinary maximal SW and large sieve. If using Motohashi's angular statement rather than the rectangular form, use finite angular step functions with arbitrarily fine fixed partition; on the central support angles relative to \(n\) and \(N\) differ by \(O_W(1/L)\). Apply maximal BV and partial summation to \(W(n/N)\) in each enlarged angular interval instead of freezing it into rectangles.

For any such positive source of mass \(X\), the principal term in \(n=r\beta\equiv N\pmod d\), \((d,N)=1\), is \(\varphi(d)^{-1}\sum_{(n,d)=1}c_n\). Replace by \(X/\varphi(d)\); even absolutely over the support of the sieve coefficients, this costs \(\ll NL^C N^{-\eta}\) before box or log losses, since
\[
 \sum_{\substack{d\leq D\\p\mid d}}\frac1{\varphi(d)}
 \ll\frac{\log(2D)}{p-1}
 \quad(p\mid n,\ p\geq N^\eta).
\]
Use prime set \(p\nmid N\), \(z=D^{1/2}\), to sift \(N-n\). Every original opposite prime survives. The density is \(g(p)=1/(p-1)\) off \(N\), and the standard linear sieve dimension condition is uniform: omitting primes dividing \(N\) can only improve the product ratio bound. The product is
\[
 V(z)=(1+o(1))e^{-\gamma}\mathfrak S(N)/\log z
\]
uniformly in even \(N\), by Mertens and \(\sum_{p\mid N,p>z}p^{-1}\ll (\log N)/z\). With \(s=2\), \(F(2)=e^\gamma\), and \(\log z=\frac12\log D\), the upper multiplier is \((2+o(1))\mathfrak S(N)/\log D\). In the Fouvry case use the well-factorable order-one upper-sieve decomposition into finitely many coefficients at this level, for each fixed sieve accuracy, then let that accuracy tend to zero after \(N\to\infty\); this is e.g. Li–Liu Lemma 2.5, with \((d,N)=1\) imposed in the theorem's own sum, not an arbitrary modification of the weights. In the Motohashi case the errors are absolute, and no factorability is needed.


For a fixed positive angular interval in \(t=\log r/\log N\), ordinary PNT and partial summation give the source main, after weighting but before opposite-prime sifting, proportional to
\[
 \frac{N\int_0^1 W(x)\,dx}{\log N}
 \begin{cases}
     dt/(1-t),& t\le\sigma,\\
     dt/[t(1-t)],&\sigma<t\le1/2 .
 \end{cases}                                                   \tag{2}
\]
Use the genuine constraints \(r<\beta\), \(W(n/N)\) and target units throughout. Shrinking away from \(t=1/2\) gives exact separation of the two prime supports and the endpoint is recovered by ordinary Motohashi and a last interval of arbitrarily small relative angular length; equivalently the exact endpoint differs from \(1/2\) by \(O_W(1/\log N)\). The angle-small lower endpoint is cut with the ordinary tiny-\(r\) estimate just proved above. The strict \(u\) endpoint has no leading boundary mass by the same interval argument.


## 2. Direct application of Lichtman Proposition 5.2, not his prime theorem

Use J. D. Lichtman, *Primes in arithmetic progressions to large moduli, and Goldbach beyond the square-root barrier*, [arXiv:2309.08522](https://arxiv.org/pdf/2309.08522), **Proposition 5.2** (printed p.19), with the unstarred full dyadic convolution input. This proposition is uniform in \(0<|a_0|<x^{1+\epsilon}\), not just fixed \(a_0\), and it allows a 1-bounded Siegel–Walfisz sequence in the first variable, instead of a full unpartitioned \(\Lambda\). Take \(a_0=N\), the first sequence the prime indicator \(r\) restricted to its actual interval and to \((r,N)=1\), the second the actual interval-restricted prime \(\beta\), with length product \(x\asymp_W N\). The first variable exceeds \(N^\eta\), so its prime factors exceed Lichtman's subpower cutoff. His Definition 2.1 uniform coprime exclusions hold by ordinary maximal Siegel–Walfisz on both interval endpoints plus deleting the finitely many prime divisors of the excluded integers. For super-polylogarithmic moduli, the trivial interval occupancy \(O(R/k+1)\) suffices with arbitrary requested fixed log saving by choosing the separating exponent appropriately. The bound is uniform over all relative log-mesh rectangle endpoints. Retain the true numerator \(N\) in every application.

For a level \(D\) and any one of the ordinary well-factorable order-one upper-sieve coefficients, factor it into two sequences with levels
\[
    Q_1=R x^{-\delta},\qquad Q_2=D/Q_1,
\]
where \(R\) is the first prime-variable length, and \(\delta>0\) is small in terms of the strict margins for that angular box. In Proposition 5.2 set the third sequence to the point mass at 1 (dyadic size \(\asymp1\)); the proof's third modulus sums then contain only \(q_3=1\). If keeping precisely the printed \(q_3\sim Q_3\) convention \(Q_3<q_3\le2Q_3\), take \(Q_3=1/2\); the inequalities and proof are unchanged by this unit-size factor (all third-modulus variables and their small/large factorizations are 1). The nontrivial dyadic subblocks in \(q_1,q_2\) inherit the inequalities by monotonicity of their monomials. Impose \((q_i,N)=1\) on each factor separately, which is equivalent to the original progression gate on the product. There is no assumption that arbitrary upper-sieve weights are triply factorable; the ordinary finite order-one *two*-factorable decomposition suffices. One may use e.g. the upper-bound part of Li–Liu Lemma 2.5 as in Section 1, then take its fixed accuracy parameter to zero after the \(N\) limit.

Write \(q_1\)'s upper exponent \(t+O(\delta)\), \(q_2\)'s upper exponent \(z\), \(\theta=7/32\) as in Lichtman, and \(q_3\)'s exponent 0. For the four inequalities of Proposition 5.2 the first is enforced by the shown \(x^{-\delta}\), and the other three follow, with strict margins and small enough paper-\(\epsilon,\delta\), from
\[
 2t+z<1,\qquad
 \theta+2t+5z<2,\qquad
 (2+2\theta)t+(5-2\theta)z<2 .
\]
Thus an attainable level, minus arbitrarily small fixed slack, has exponent
\[
 d_L(t)=\min\left(1-t,\ \frac{57}{160}+\frac35t\right)
       \qquad(0<t\le1/2).
\]
The bound from the third inequality, \((2+(3-4\theta)t)/(5-2\theta)\), is strictly larger than the second listed branch throughout \(0\le t\le1/2\) by elementary subtraction. In particular \(d_L(t)>1/2\) for \(t>t_1=23/96\) and \(t<1/2\); it peaks at \(t_2=103/256\), where \(d_L(t_2)=153/256\). Stay an arbitrarily small fixed angular distance from the transition and terminal points during each application; fill these gaps by Motohashi and send their lengths to zero. Prime \(r,\beta\) interval freezes can be made on a disjoint polylogarithmic rectangle grid. The fixed normalization \(x\asymp_W N\) suffices for \(a_0=N<x^{1+\epsilon}\) on every central rectangle. For fixed mesh complexity, take an arbitrarily large power of log saving in the proposition before summing rectangles and dyadic modulus blocks.

The original opposite-prime upper sieve uses \(z_{\mathrm{sift}}=D^{1/2}\), removes only primes off \(N\), and has main multiplier \(2\mathfrak S(N)/\log D\) at linear sieve argument 2, as in Section 1. When replacing its coprime source main by the single total source mass, the earlier elementary estimate applies because every source prime factor is \(\ge N^\eta\). Hence the integrands in (2) are multiplied by \(2/d_L(t)\) where \(d_L(t)>.5\), by \(4\) on the ordinary BV bands, and by \(18/[5(1-t)]\) for \(t<.1\) through the independently audited Fouvry input. This is a single upper bound on each physical band, not a subtraction of overlapping bounds.


## 3. The programmed three-factor estimate at level .524


### The exact convolution and prescribed factorization

Use disjoint sufficiently fine rectangular boxes of original prime pairs \((r,\beta)\) with angular cuts and positive radial step majorization as in Section 1. In each box let \(X\asymp_W N\) be the product scale, \(T=X^t\) the smaller prime scale (changing to \(\log r/\log N\) costs \(O(1/\log N)\)), and choose \(z=D^{1/3}\), \(D=X^{.524}\). In Lichtman https://arxiv.org/pdf/2309.08522 Proposition 5.2 the small variable is our \(r\) restricted to its own box, all of whose prime factors exceed \(X^\eta\) for a fixed \(t\)-interval bounded away from zero. Thus his roughness requirement holds. His SW hypothesis follows for the prime indicator in its rectangular box by maximal SW and trivial large-modulus counts, even with deleted primes dividing \(N\) or an auxiliary modulus (at most their number of distinct prime divisors). The other variable is the unrestricted 1-bounded \(\beta\)-box prime sequence. Prop.5.2 is uniform up to \(|a|<X^{1+\epsilon}\), so \(a=N\) at every fixed even target is valid for large \(N\). Write \(\omega=7/32\) for the spectral parameter in that proposition.

We require three modulus factors with log-\(X\) exponents \(a,b,c\ge0\); these letters denote sizes, not the actual residue. The constraints, leaving a fixed positive margin, are
\[
 a<t,\quad 2t+b+2c<1,\quad
 .219+t+a+5b+2c<2,\quad
 2\omega(t+c-b)+t+a+5b+2c<2. \tag{1}
\]
Here \(|N|^\omega<X^{.219}\) for large \(N\). The claim is not an application of a fixed-residue prime theorem.

Use the ordinary Iwaniec modified upper sieve weights (not the later modified support \(D^*\)). In Lichtman https://arxiv.org/pdf/2109.02851, Theorem 2.10, eqs. (5.14)–(5.17), each remainder coefficient is a finite weighted sum indexed by a fixed vector \((D_1,\dots,D_j)\) of large-prime size cells, times one independently supported small-tail coefficient \(\lambda^{(j)}(d_0)\) with \(d_0\le D^{\epsilon_{\rm sv}}\) and \(P^+(d_0)\le D^{\epsilon_{\rm sv}^2}\). For fixed sieve accuracy \(j\le\epsilon_{\rm sv}^{-2}\); the number and coefficients of vectors are bounded in terms of \(\epsilon_{\rm sv}\) alone. The underlying standard upper support has \(p_1^3<D\), hence largest cell exponent at most \(.524/3+o(1)<.175\), and (5.18) gives the well-support inequalities. The upper cell sizes and the small tail only inflate exponents by \(O(\epsilon_{\rm sv})\); choose this after fixing the positive slack of (1). The empty cell is included.

For \(t_1\ge .05\), use Lichtman 2309.08522 Proposition 6.1, with source scale \(A=T X^{-\delta}\) and \(\delta>0\) small (adjust to \(A<T\) with reserved exponent margin). Its applicable map \(\vartheta(t_1)\) in (6.2) is \((1+t_1)/2\ge .525\) throughout \(.05\le t_1<.175\), since the balance point at residue exponent \(1+o(1)\) is \(>.195\). Apply it to one representative of the cell with raw well level \(X^{.524+O(\epsilon_{\rm sv})}\), with theorem input parameter, for example, .5246 and reserve \(\delta\)-slack. Its three inequalities (6.3) are precisely (1), with explicit robust power savings. One partition of its index set is used for **all** representatives of that cell; size inflation by the interval exponent is harmless. For this application choose its target-uniformity exponent \(\alpha=.219/\omega\). The paper's Remark 6.2 explicitly sets \(A=TX^{-\delta}\). In (6.3) the residual power margins are respectively \(3\delta,3\delta,2\delta\); replacing \(A\) by \(T\) costs \(2\delta,\delta,(1+2\omega)\delta\), respectively, leaving positive margins in all three inequalities, and \(Q_1\le A\) already saves \(\delta\). Take \(\epsilon_{\rm sv}\ll\delta\) with \(\delta<10^{-5}\), then take the Prop.5.2 error exponent sufficiently smaller again (e.g. \(<\delta/100\)). This uses only \(t\) in a fixed compact subinterval of \((0,.33]\).

Here is a separate elementary factorization when all cell exponents are \(<.05\). Let their total be \(s\le .524\), using lower representatives. If \(s\le t-.001\), put them all into part 1: the constraints then have ample slack for \(t\le .33\). Otherwise take a greedy initial block for part 1 maximal before crossing \(t-.001\), with size \(a\ge t-.051\). For \(b=s-a-c\), the last two constraints in (1) hold when \(c\) is larger than respectively
\[
 L_1=(.219+t+5s-4a-2)/3,\quad
 L_2=((1+2\omega)t+(5-2\omega)s-(4-2\omega)a-2)/(3-4\omega).
\]
The second constraint holds when \(c<U=1-2t-s+a\). Uniformly \(U\ge.095,\ U-L_1\ge.07733,\ U-L_2>.155,\ s-a-L_1>.227,\ s-a-L_2>.30\). These follow by inserting \(s\le .524,\ a-t\ge-.051,\ \omega=7/32\); e.g. \(3(U-L_1)=4.781-8s+7(a-t)\). Take a greedy prefix of the remaining cells to reach \(\max(0,L_1,L_2)+.004\) for \(c\); overshoot is at most .05. If the remaining exponent \(s-a<.004\), take \(c=0\) and all remaining into part 2, with ample margin since \(t+a\le.66\). Both the prescribed \(a<t\) and the other constraints have fixed slack for this greedy case. The tiny independent \(d_0\) may be put into part 3 as in Lichtman's Lemma 5.3.

### Actual block convolution, coprime gates, and sieve main

A size-cell coefficient for the rough prime tuple factors as three independent subvectors on squarefree moduli. When several tuple slots are from the same interval and are put into different groups, divide by the fixed number of multinomial assignments of the primes of that interval to the groups. On squarefree moduli the result is exactly the original cell indicator. For the approximate convolution one can let repeats occur across groups; they affect only \(p^2\mid d\) for \(p\ge D^{\epsilon_{\rm sv}^2}\). With coefficient bounded by \(\tau_K(d)\) for fixed \(K\), their absolute AP discrepancy cost is \(\ll X^{1-c_{\rm sv}}\log^{O_K(1)}X+X^{.526}\log^{O_K(1)}X\) with some \(c_{\rm sv}>0\): use uniqueness of the prime product in the given angle and \(|\Delta(d)|\ll X/d+1+X/\varphi(d)\), summing \(1/p^2\) and ordinary divisor moments. The \(d_0\) primes cannot coincide with a large cell prime. With \((d,N)=1\) imposed in each group separately, apply Prop.5.2 after dyadic subdivision of each group, only \(O((\log X)^3)\) choices. Absorb every polylog loss in that theorem’s arbitrary \(A\), including the radial prime-box split. No cutoff by a product of the three **actual** group variables remains: each whole independent size cell is within the total inflated legal support by construction.

For clarity on uniformity in the target: the upper-sieve dimension condition is one-sided for original \(g(p)=1/(p-1)\) on \(p\nmid N\) and zero otherwise. If using the two-sided formulation in arXiv:2109.02851 §2.2, after the small \(D^{\epsilon_{\rm sv}^2}\)-prime split it is uniform on every large-cell interval: omitted \(p\mid N\) in this region have reciprocal sum \(\ll(\log N)D^{-\epsilon_{\rm sv}^2}\). The small-prime split uses the ordinary one-sided fundamental lemma for both majorant and minorant. Thus the ordinary Iwaniec upper main remains \(F(3)+o(1)=2e^\gamma/3+o(1)\), after sending the fixed sieve accuracy to zero at the end. As in Section 1, the principal mass omitting \((r\beta,d)>1\) is \(\varphi(d)^{-1}X_{\rm box}\) up to an aggregate power-saving error because both prime factors are \(\ge X^\eta\). Mertens yields the sought multiplier \(2\mathfrak S(N)/(.524 L)\) on the actual positive source. The native roughness row filter may be discarded for this positive upper.

## 4. The combined exact integral

As in Section 2, take \(Q_3=1\) and ordinary order-one Iwaniec well-factorable coefficients, split at \(Q_1\approx X^{t-\delta}\). Then \(Q_2\approx X^{h-t+\delta}\) for sieve level \(h\), and (1) gives exactly \(h<1-t\) and \(h<.35625+.6t\) with positive slack. The last constraint is automatic from the third since \(2\omega(2t-h)\le\omega\) for the relevant \(t\le.5\), \(h\ge.5\). For \(h\ge.5\), the requirement \(Q_2\ge1\) is automatic. If no improvement over .5, fall back to Motohashi. Fouvry input gives \(5(1-t)/9\) for \(t<.1\). Therefore use the maximum of all applicable levels, once for each angle. In the limit of angular mesh and exponent slack tending to zero, the active levels are
\[
 h(t)=
 \begin{cases}
  (5/9)(1-t),&0<t<.0568;\\
  .524,&.0568<t<.279583333333\ldots;\\
  .35625+.6t,&.279583333333\ldots<t<.40234375;\\
  1-t,&.40234375<t<.5.
 \end{cases}
\]
All uses of the three-factor cells lie within \(t\le .33\). Near zero use the original \(O(\eta)\) bound before sending \(\eta\downarrow0\); near .5 use any finite angular boundary band then send its width to zero. Normalized debit is at most
\[
 \int_0^\sigma \frac{2\,dt}{h(t)(1-t)}
 +\int_\sigma^{.5}\frac{2\,dt}{h(t)t(1-t)}.
\]
The first three pieces plus the last through .5 integrate to \(2.564623539969\ldots\) if the weights were \(t\) all the way to .5. The actual replacement for \(t>\sigma\) costs the difference \(2/[t(1-t)^2]-2/(1-t)^2=2/[t(1-t)]\). Its integral is \(2\log((1-\sigma)/\sigma)\). No gains from overlapping angular bands are added.


## 5. A sufficient target on the unpriced ranks, without double counting

In the same ledger, \([P,R]=G_W-M_N+o(M_N)\), where \(G_W\) is the actual weighted prime-pair count. For fixed \(\kappa\) and then fixed sufficiently large \(v\), write \(B_{\sigma/3}\) for the [literal enclosing region](../gpt-zl-binary-true-prime-enclosing-band-compensation/README.md). In that definition an actual marked divisor lies at an angle in \([\sigma-\kappa T,\sigma]\), with \(T=(\log v)^{-2}v^{-.98}\). Its full signed value tends to \(C_\kappa(1-\log2)M_N\) in the order \(N\to\infty\), then \(v\to\infty\), where \(C_\kappa=(1-\sigma)/\sigma\).

A central native semiprime in this region has its smaller factor in precisely that angular window: the product of both factors is near \(N\), while the larger factor is \(>u\). Its contribution has absolute bound \(O_{\kappa,W}(\kappa T)M_N+o_{N;\kappa,v}(M_N)\), by the ordinary large-angle semiprime convolution bound above. Thus the intersection is negligible in the stated order of limits. In fact it is nonpositive, so using the all-semiprime adverse upper as an upper on the debit outside this region is conservative even without discarding the overlap asymptotically.

Let \(E_{\ge 3,\mathrm{outside}}(N)\) be the *actual signed* contribution from native composite \(n\) with at least three prime factors outside \(B_{\sigma/3}\), reflected against the same actual prime. A sufficient bound, with any fixed margin \(\eta>0\) and \(v\) chosen to absorb the enclosing approximation, is
\[
 E_{\ge 3,\mathrm{outside}}(N)/M_N
 \ \ge\ C_*+2\log((1-\sigma)/\sigma)-1-C_\kappa(1-\log2)+\eta
\]
for all sufficiently large fixed even \(N\). This follows by partitioning the true signed sum into \(B_{\sigma/3}\), the nonpositive semiprimes outside it, and \(E_{\ge 3,\mathrm{outside}}\). Native primes themselves contribute zero to \(R\); squareful and nonnative corrections are already covered by the ledger's \(o(M_N)\). The threshold before the fixed safety margin tends to \(1.2577707205\ldots\) as \(\kappa\downarrow0\). This is a sufficient target, not a measured gap or a proved lower bound. No separate positive portion already contained in the enclosing region is added. Nothing here signs that unpriced remainder.
