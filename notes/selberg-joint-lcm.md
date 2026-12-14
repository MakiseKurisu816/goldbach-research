# A two-ended high-lcm remainder with no prime endpoint

This is an arithmetic reduction for every sufficiently large even target. It evaluates a smooth low part of the **actual** product of two divisor tests, including unequal modulus sizes and joint levels through a little beyond the target. The remaining four terms involve only genuine composite–composite rows. Their signed sum is **not** estimated here. There is no appeal to a predicted asymptotic for prime pairs.

## 1. Columns and statement

Use the notation of [the same-cutoff two-arm estimate](selberg-same-cut.md) (SCut). Take even \(N\), \(L=\log N\), \(\nu d=\log d/L\), and a fixed smooth nonnegative symmetric weight \(w(t)=w(1-t)\) supported on \([1/4,3/4]\), with \(I=\int w>0\). Write
\[
  \mathfrak S=\prod_{p\mid N}(1-1/p)^{-1}\!
        \prod_{p\nmid N}(1-1/(p-1)^2),\quad B=\mathfrak S NI/L^2,\qquad
  [F,G]=\sum_{m+n=N}w(m/N)F(m)G(n).
\]
Use \(P=1_{\rm prime},\,g=[P,P]\). Take \(0<h<.01\) fixed, **first** letting \(N\to\infty\), then \(h\downarrow0\). A normalized error \(O(h^2)+o_h(1)\) is bounded in limsup by a constant times \(h^2\), with the constant independent of h. Use the same smooth \(\chi\) as in SCut, zero through 1 and one from 2 on, between zero and one elsewhere. Put
\[
 \begin{gathered}
 a=1-y-z,\qquad F_{2,h}(y,z)=a^4\chi(a/h),\qquad
 F_{3,h}(y,z)=-\left(15(y-z)^2a^4+a^6\right)\chi(a/h),\\
 A_i(k)=\sum_{[d,e]=k}\mu(d)\mu(e)F_{i,h}(\nu d,\nu e),\qquad
 R_i^*(m)=1_{(m,N)=1}\sum_{k\mid m}A_i(k),\\
 T_i(m)=c_i\,1_{\mu^2(m)=1,\ \omega(m)=i,\ P^-m>N^h}
                 \prod_{p\mid m}(\log_m p)^2,\qquad c_2=12,\quad c_3=720.
 \end{gathered}                                                       \tag{1}
\]
The square brackets on d,e in a subscript mean least common multiple. In particular \(A_i\) is supported on squarefree \(k<N^{1-h}\) and is \(O(3^{\omega(k)})\). Unlike the original SCut columns, \(R_i^*\) need not vanish on nonsquarefree m and uses \(\nu\), not \(\log_m\).

Take smooth nondecreasing functions \(u,v,z\) rising from zero to one on the respective closed intervals
\[
  [1/2-h/4,1/2-h/8],\qquad [.514,.515],\qquad [1.009,1.010],
\]
constant on each exterior ray. Define
\[
 \begin{split}
 \Psi(x,y)&=u(x)u(y)\big(1-(1-v(x))(1-v(y))\big)z(x+y),\\
 H_i(m)&=1_{(m,N)=1}\sum_{k\mid m}A_i(k)u(\nu k),\\
 M_{ij}&=\sum_{\substack{m+n=N\\(m,N)=1}} w(m/N)
           \sum_{k\mid m,\ l\mid n} A_i(k)A_j(l)\Psi(\nu k,\nu l).
 \end{split}                                                          \tag{2}
\]
In particular \(M_{ij}\) is not in general \([H_i,H_j]\). We prove
\[
 \boxed{\quad
 g=2B+[H_2,T_3]+[T_2,H_3]-[T_2,T_3]-M_{23}
                 +\big(O(h^2)+o_h(1)\big)B .\quad}                    \tag{3}
\]
Each H or M arm has a divisor \(k>N^{1/2-h/4}\) strictly less than \(N^{1-h}<N/4\), so the endpoint is composite. Each T arm is composite by definition. In M both lcm indices exceed that lower cutoff, at least one exceeds \(N^{.514}\), and their product exceeds \(N^{1.009}\). The T arms have no such lcm requirement. All restrictions refer to the actual two integers summing to N.

A sufficient input is that for arbitrarily small fixed h the normalized liminf of the four signed terms in (3) is at least \(-2+\epsilon_0\) for a single \(\epsilon_0>0\). This input is not obtained. In particular the constant 2 on its own is not a positive lower bound for \(g/B\).

## 2. A separated two-lcm estimate, including the common frequencies

Use arbitrary separated coefficients \(a_k,b_l\) supported on squarefree indices prime to N, bounded by fixed powers of the divisor function. Work on dyads \(k\asymp D,\ l\asymp E\), with \(D,E\le N^{1-h}\). Smoothly separated fixed multipliers in \(\nu k,\nu l\) are allowed, as explained below. We claim
\[
 \sum_{\substack{m+n=N\\(m,N)=1}} w(m/N)
            \sum_{k\mid m}a_k\sum_{l\mid n}b_l
    =NI\frac{\varphi(N)}N\sum_{(k,l)=1}\frac{a_k b_l}{kl}
                   +O_h(N^{1-c_h})                                  \tag{4}
\]
for some \(c_h>0\) whenever either
\[
       \min(D,E)\ll N^{1/2-h/8}
       \qquad\text{or}\qquad
       \max(D,E)\ll N^{.515}.
\]
The constants may depend on w and the fixed divisor bounds. These regions together include all dyads meeting \(kl\le N^{1.010}\): if the larger size exceeds \(N^{.515}\), the smaller is \(O(N^{.495})\).

Open \((m,N)=1\) with \(r\mid N\) of weight \(\mu(r)\), divide both endpoints by r, and put \(X=N/r,\ Z=DE\). The divisibilities are unchanged since \((kl,N)=1\); a common factor of k and l is impossible. For each compatible pair Poisson on the scaled first endpoint divided by k gives precisely
\[
   \frac{X}{kl}\sum_{j\in\mathbb Z}
        \widehat w\!\left(\frac{jX}{kl}\right)
          e\!\left(\frac{jX\bar k}{l}\right),\qquad
   e(x)=e^{2\pi i x},\quad \widehat w(y)=\int w(t)e(-yt)dt .
\]
The zero mode gives (4). Split signs and use dyads \(|j|\asymp J\ge1\); rapid decay permits \(J\ll N^\varepsilon Z/X\), with negligible tail, for any sufficiently small fixed \(\varepsilon>0\). After extracting \(X/Z\) the smooth weight separates by Fourier inversion in the three logarithms normalized to the dyads. Its transform has bounded \(L^1\) norm uniformly, by compact cutoffs equal to one on the dyads and the boundedness of every \((y\partial_y)^a\widehat w(y)\). This also applies to fixed smooth masks of \(\nu k,\nu l\), with constants depending on h. Thus the extra phases of k and l may be absorbed into their coefficients, and those of j into bounded \(c_j\). No independence in the pair \(k,l\) is assumed beyond this separation.

For the second size region apply [Bettin–Chandee, Theorem 1 (1.2)](https://arxiv.org/pdf/1502.00769#page=2) with multiplier \(\pm X\), just as in §2 of *Past the square-root witness cutoff: actual short gain versus a full-level model ceiling*. Writing \(V=\max(D,E)\), the contribution is
\[
 \ll N^{O(\varepsilon)+o(1)}\frac{X}{Z}\sqrt{JZ}
   \left((JZ)^{7/20}V^{1/4}+(JZ)^{3/8}(JV)^{1/8}\right)
 \ll N^{O(\varepsilon)+o(1)}
    \left(X^{.15}Z^{.70}V^{.25}+ Z^{.875}V^{.125}\right).
\]
Here \(1+JX/Z\ll N^\varepsilon\). The two exponents before slack are at most .99975 and .965625. A bounded index may instead use the first size argument below.

For the first region take \(D\ge E\), using symmetry if necessary. Terms with \(r>N^\varepsilon\) can be paid directly before Poisson: both the original progression count, summed with the coefficients by counting the divisor weights of the two actual endpoints, and its main term are \(O(XN^{o(1)})\) per r. Otherwise \(J\ll N^{2\varepsilon}DE/N\ll E\) for \(2\varepsilon<h\). For simplicity take the positive j dyad; the negative sign changes nothing. Set
\[
 B_l(k)=1_{(k,l)=1}\sum_{j\asymp J}c_j e(jX\bar k/l),
 \qquad \widehat B_l(b)=l^{-1}\sum_{k\bmod l}B_l(k)e(-bk/l).
\]
For every factorization \(l=qt\), including \(q=1\), we claim
\[
                  \sum_{a\bmod q}|\widehat B_l(at)|^2
                           \ll N^{o(1)}J/t .                          \tag{5}
\]
Indeed \((q,t)=1\) since l is squarefree. The t component of the Fourier transform at \(at\bmod l\) supplies the Ramanujan sum
\(c_t^{\rm Ram}(j)=\sum_{s\mid(t,j)}s\mu(t/s)\), since X is prime to t. The q component is the normalized transform of
\[
  1_{(k,q)=1}\frac1t\sum_{s\mid t}s\mu(t/s)
                \sum_{j'\,:\, sj'\asymp J} c_{sj'}e(sj'X\bar t\bar k/q).
\]
For each s apply Parseval in a, change the unit k to its inverse and enlarge the mean square to all residue classes in that inverse variable. Since \(sX\bar t\) is a unit modulo q, collisions are just \(j'_1\equiv j'_2\bmod q\). Cauchy over \(s\mid t\) gives the upper bound
\[
       \frac{\tau(t)}{t^2}
       \sum_{\substack{s\mid t\\s\ll J}} s^2\frac{O(J)}s
                     \left(1+O(J/(sq))\right)
               \ll N^{o(1)}\frac Jt ,
\]
using \(J\ll qt\). This proves (5) also for the constant frequency. The j with common factors of t must be grouped **before** this collision estimate.

Now reduce every numerator \(b/l=a/q\) to lowest terms. For t on a dyad \(t\asymp T\), the squared coefficient norm after merging equal reduced fractions satisfies
\[
 \sum_{q}\sum_{a\bmod q}^{*}
   \left|\sum_{\substack{t\asymp T\\qt\asymp E}}
       b_{qt}\widehat B_{qt}(at)\right|^2
 \ll N^{o(1)}\,T\sum_{qt\asymp E,\ t\asymp T}\frac Jt
 \ll N^{o(1)} EJ .
\]
Only the allowed l occur. The dyads in t cost logarithms. Distinct reduced fractions with denominators \(O(E)\) have circular spacing \(\gg E^{-2}\). Expanding the square and summing the off-diagonal geometric progressions in spacing order gives the additive large sieve bound \(O(D+E^2\log(2E))\) times that squared norm. Cauchy in k now bounds the original contribution by
\[
 \ll N^{o(1)}\frac XZ\sqrt{D(D+E^2)EJ}
 \ll N^{O(\varepsilon)+o(1)}\sqrt{N(D+E^2)} .
\]
There is a fixed power saving for sufficiently small \(\varepsilon=\varepsilon(h)>0\), including after summing the dyads and all \(r\mid N\). This proves (4).

## 3. Transferring to fixed logarithms and removing square pollution

Here is a detail needed to use (4) with (1). Write
\[
 G_{\alpha}(m)=\prod_{p\mid m}(2-2\cos(\alpha\nu p)),
\]
on **all** integers, using distinct prime divisors. The first bound SCut (3) still holds for these G, and its second bound holds at fixed frequencies. In fact the proof in SCut §§2–3 applies with no cell variation, sorting only distinct prime divisors. Off primes selected into the two small parts, exactly the same forbidden classes are necessary; the sieve never requires squarefreeness at the selected primes.

We need the following marked version. For fixed frequencies and a prime \(p\le N^{.01}\), imposing \(p^j\mid m\), \(j=1,2\), gives
\[
 B^{-1}\!\!\sum_{\substack{m+n=N\\p^j\mid m}}
          w(m/N)G_{\alpha}(m)G_{\beta}(n)
 \ll_w \langle\alpha\rangle^2\langle\beta\rangle^2
                 \frac{2-2\cos(\alpha\nu p)}{p^j},                   \tag{6}
\]
once N is sufficiently large in terms of the frequencies, where \(\langle x\rangle=1+|x|\). Remove p from both sorted lists before running that proof, charging the n factor by at most 4 whether or not \(p\mid n\). Insert \(p^j\) into the progression modulus \(b=[s,s']\), now coprime to p. Its new size is at most \(N^{.04}\), and deleting p from the sieve changes the density by at most an absolute factor. The Selberg-square rounding \(O(N^{.2+o(1)})\) per progression is still absorbed by the individual upper bound. The remaining Rankin and Euler estimates are identical, with p absent. This proves (6).

Consequently, for fixed frequencies, the rows with \((m,N)>1\) or \(m,n\) not both squarefree contribute \(o(B)\). For primes above \(N^{.01}\) use the elementary count \(O(N^{.99}L+N^{1/2})\) and the divisor bound. For small primes in the square test use \(\sum_p(2-2\cos(\alpha\nu p))/p^2=o_\alpha(1)\) by domination. For \(p\mid N\) use \(2-2\cos(\alpha\nu p)\ll_\alpha(\log L/L)^2\) through \(L^2\) and the elementary reciprocal tail above \(L^2\).

For fixed h, Fourier inversion of a smooth compact extension of \(F_{i,h}\) off \([0,1]^2\) bounds its divisor expression by an integral of \(G_\alpha\) against a positive rapidly decaying density. Indeed each transformed product of two divisor sums is bounded in absolute value by half the sum of their squared moduli. This also works with \(F_{i,h}(y/\nu m,z/\nu m)\), since \(\nu m=1+O(1/L)\). The difference of the two compact extensions has every fixed derivative \(O_h(1/L)\), so its majorizing density has this additional factor. The uniform \(15/4\)-power majorant of SCut (3) justifies integration and dominated convergence for the exceptional rows above. Thus in every product of two SCut R columns at cutoff h, replacement by \(R_i^*\) costs \(o_h(B)\) in absolute error. This conclusion also holds against P or either rank column, since on their supports \(P,E,O\ll G_\pi\) in the present normalization: \(\sin(\pi x/2)\ge x\) for \(0\le x\le1\) and \(\nu m\) stays above \(1/2\).

Finally removing a prime factor \(p\le N^h\) from the allowed ranks costs \(O(h^2 B)\) in limsup against the uncut P, E, O columns. This follows from (6) at \(\alpha=\beta=\pi\) and \(\sum_{p\le N^h}(\log p)^2/p\ll (hL)^2\). Against a *cut* SCut column first subtract its uncut value by SCut (9) and (3), at cost \(O(h^2 B)\) in limsup. No h-dependent Fourier constants of a fixed smooth cutoff are used to purchase this last uniform error.

## 4. The lcm main terms, including the diagonal derivatives

Write
\[
 b_i=\int_0^\infty \partial_y\partial_z F_{i,h}(r,r)\,dr .
\]
Then
\[
 b_2=2,\qquad b_3=-15\int_0^1 t^4(1-\chi(t/h))\,dt=O(h^5).           \tag{7}
\]
Indeed, writing \(A(t)=t^4\chi(t/h),\, D(t)=t^6\chi(t/h)\), the mixed derivatives on the diagonal are respectively \(A''(1-2r)\) and \(30A(1-2r)-D''(1-2r)\). The first integral is \(A'(1)/2\); the second is \(15\int_0^1 A(t)\,dt-D'(1)/2\). In particular the second constant is negative at every fixed h, not exactly zero.

The two arithmetic main terms needed below are
\[
 \begin{split}
 \frac{L^2\varphi(N)}{N\mathfrak S}
     \sum_{\substack{(kl,N)=1\\(k,l)=1}}
       \frac{A_i(k)A_j(l)}{kl}(1-\Psi(\nu k,\nu l))
       &= b_i b_j+o_h(1),\\
 \frac L{\mathfrak S}\sum_{(k,N)=1}
       \frac{A_i(k)}{\varphi(k)}(1-u(\nu k))
       &= b_i+o_h(1).
 \end{split}                                                         \tag{8}
\]
We give the calculation because using ordinary prime densities directly at the two lcm indices need not give these constants.

In the first line split a squarefree lcm k into three disjoint factors from d only, e only and both d and e. Their logarithmic coordinates are \(x,y,r\), respectively, with prime signs \(-,-,+\). Use corresponding primed coordinates on the other arm. The compact test on the nonnegative orthant is
\[
 \mathcal F= F_{i,h}(x+r,y+r)F_{j,h}(x'+r',y'+r')
              (1-\Psi(x+y+r,x'+y'+r')).
\]
Extend smoothly with compact support to real six-space, by multiplying the same formula by fixed smooth cutoffs. Represent it by Fourier inversion as an integral of \(\exp(-\sum s_a t_a)\), with \(t=(x,y,r,x',y',r')\), \(s_a=1+i\alpha_a\); the transform weight is rapidly decreasing, by applying inversion to \(e^{\sum t_a}\mathcal F(t)\). For that exponential the unnormalized Euler product has local factors 1 at \(p\mid N\) and
\[
             1+\frac1p\sum_{a=1}^6 \varepsilon_a p^{-s_a/L},
       \qquad (\varepsilon_1,\ldots,\varepsilon_6)=(-1,-1,1,-1,-1,1)
\]
otherwise. Both the product and the absolute expansion are bounded by \(O(L^6)\), justifying the exchange. Divide the product by
\(\prod_a\zeta(1+s_a/L)^{\varepsilon_a}\). For \(\max|\alpha_a|\le\sqrt L\) the remaining product is
\[
                  (1+o(1))\mathfrak S N/\varphi(N)
\]
uniformly. Off N the factors differ from 1 by \(O(p^{-2})\), with limiting values \((1-2/p)/(1-1/p)^2\); the limiting factors are strictly positive since \(2\mid N\). On N their limiting values are \((1-1/p)^{-2}\), and the total relative error is \(O(L^{-1/2}\sum_{p\mid N}(\log p)/p)=o(1)\), by splitting at \(L^2\). The zeta factors now use their Laurent expansion. After normalization the limiting multiplier is
\[
                  \frac{s_1s_2s_4s_5}{s_3s_6}.
\]
The Laurent bounds give polynomial domination in this range, and beyond it the rapid transform decay absorbs the crude \(O(L^6)\) and normalization. Inverting, the value is
\[
 \int_{r,r'\ge0}
     (\partial_x\partial_y\partial_{x'}\partial_{y'}\mathcal F)
                           (0,0,r,0,0,r')\,dr\,dr' .
\]
There are **no omitted derivatives of the mask**: every surviving derivative of either F is confined to \(r,r'\le(1-h)/2\), whereas u is identically zero in a neighborhood of this region. Thus the first value in (8) is the indicated product. This claim need not hold for a general cutoff varying along those diagonals.

For the second line the test is \(F_{i,h}(x+r,y+r)(1-u(x+y+r))\). Use only the three variables with local denominator \(p-1\) instead of p. The corresponding quotient by the three zeta factors has local limit \((1-1/(p-1))/(1-1/p)\) for \(p\nmid N\) and \((1-1/p)^{-1}\) for \(p\mid N\). It is therefore asymptotic to \(\mathfrak S\), and the multiplier after normalization is \(s_1s_2/s_3\). Again the cutoff is identically one on the relevant diagonal, proving (8).

By (4) with the smooth mask \(1-\Psi\) and the first line of (8), it follows that
\[
                  [R_i^*,R_j^*]=M_{ij}+(b_i b_j+o_h(1))B.            \tag{9}
\]
Indeed a point of the complementary mask lies in the union of \(\min(\nu k,\nu l)\le.5-h/8\), \(\max(\nu k,\nu l)\le.515\), and \(\nu(kl)\le1.010\). Use the whole mask on each dyad meeting this union, not independent copies on its overlapping pieces.

## 5. The real fixed-rank legs

For \(j=2,3\) let
\[
 d_j=\frac{c_j}{j!}
       \int_{\substack{x_a>h,\ \sum_{a=1}^j x_a=1}}
                       \prod_{a=1}^j x_a\,dx_1\cdots dx_{j-1}
           =1+O(h^2),
\]
since the unrestricted simplex integral is \(1/(2j-1)!\). Then
\[
          [R_i^*,T_j]=[H_i,T_j]+(b_i d_j+o_h(1))B.                    \tag{10}
\]
Here only a classical below-square-root argument on the rank column is required. We give details, in particular because the factors on the rank side are actual primes and can have unequal lengths.

All \(k\) in the complementary arm have \(k\le K=N^{.5-h/8}\). In actual rows nonunits at N on the rank arm cost \(O_h(N^{1-h+o(1)})\) by counting multiples of \(p\mid N,\ p>N^h\) and using the divisor bound. We may replace the distinct prime condition by ordered lists with repetitions, dividing by \(j!\): the extra integers with \(p^2\mid m\) for \(p>N^h\) cost \(O_h(N^{1-h+o(1)})\) even with these divisibility weights; the prospective principal terms have the same negligible loss by reciprocal summation. Use \(w(t)\) on the rank side by symmetry.

To replace \(1_{m\equiv N\bmod k}\) on that side by \(1_{(m,k)=1}/\varphi(k)\), it suffices to use the unweighted sum of absolute discrepancies over k with arbitrary powers of log saving. Indeed \(|A_i(k)|\ll \tau(k)^2\); discarding \(\tau(k)^2>L^M\) costs \(O(NL^{-M}\sum_{k\le K}\tau(k)^4/\varphi(k))\) by the trivial counts, which is enough for fixed large M. The remaining weights cost \(O(L^M)\).

Separate the smooth ratio \(w(m/N)/(\nu m)^{2j}\) on prime dyads by Fourier inversion in \(\log(m/N)\); use a smooth extension from the support, with uniformly rapidly decaying transform. The single-prime factors include \((\nu p)^2\). Keep one prime \(a\asymp U\) and group the other primes as \(b\asymp V\). The resulting coefficients are separately bounded, since j is fixed, and \(UV\asymp N,\ \min(U,V)\gg N^h\). The number of dyad boxes costs log powers. Transform frequencies above a sufficiently large fixed log power can be discarded by absolute counting with arbitrary log savings.

Expand the discrepancy in nonprincipal characters. For conductor \(q\le L^C\) use the classical Siegel–Walfisz estimate on the free prime a, by partial summation also with the transform phase. Extra coprimality with k omits \(O(L)\) possible primes. The reciprocal sum over multiples of q of \(1/\varphi(k)\) is \(O(L/\varphi(q))\) since \(\varphi(qt)\ge\varphi(q)\varphi(t)\). Thus small-conductor errors are arbitrarily small in log powers for any fixed C. For \(q\asymp Q>L^C\), write \(k=qt\), fix t temporarily and put the remaining tests \((a,t)=(b,t)=1\) into the coefficients. The primitive character large sieve and Cauchy give, with the weight \(1/\varphi(q)\),
\[
 \ll L^{O(1)}Q^{-1}
     \sqrt{(Q^2+U)U(Q^2+V)V}
 \ll L^{O(1)}
      \left(N/Q+N/\sqrt{\min(U,V)}+\sqrt N Q\right).
\]
For example the large sieve follows directly from the reduced-fraction inequality in §2 by the primitive Gauss expansion and character orthogonality. The remaining \(1/\varphi(t)\) costs \(O(L)\). Taking C sufficiently large proves the replacement with the claimed savings since \(Q\le K\).

In the principal terms remove \((m,k)=1\) at negligible cost. For each k the number of affected m is \(O(N\sum_{p\mid k,\ p>N^h}1/p)\), and \(\sum_{k\le K}|A_i(k)|/\varphi(k)\) is at most a log power. Finally
\[
          \sum_m w(m/N)T_j(m)
                =(d_j+o_h(1))\,NI/L
\]
by the prime number theorem: integrating the last prime at fixed product of the others gives the factor \(N/L\) times the reciprocal product and the final exponent \(1-\sum_{a<j}x_a\), while the other primes contribute \(x_a\,dx_a\) by reciprocal summation. The fixed h keeps all prime exponents bounded away from zero; an arbitrarily thin fixed strip at the last-exponent boundary is negligible after taking the N limit by the same upper integral. Multiplying by the **signed** second line of (8), not the absolute reciprocal cost, gives (10).

## 6. The two orientations and what remains unknown

With \(s_2=1,\ s_3=-1\), the endpoint identities in SCut give \(s_i(R_{i,0}-T_{i,0})=P\), where \(T_{i,0}\) is (1) with no roughness restriction. Its estimate (2), or the same majorant argument with one rank kept fixed, and §3 above give
\[
       g=s_i s_j[R_i^*-T_i,R_j^*-T_j]
                   +\big(O(h^2)+o_h(1)\big)B .
\]
There is no use here of an estimate for g itself. Inserting (9)–(10) gives
\[
 \begin{split}
 g={}&s_i s_j\left\{M_{ij}-[H_i,T_j]-[T_i,H_j]+[T_i,T_j]\right.\\
     &\hspace{38mm}\left. +(b_i b_j-b_i d_j-d_i b_j)B\right\}
               +\big(O(h^2)+o_h(1)\big)B.                            \tag{11}
 \end{split}
\]
For \(i=2,j=3\) the signed scalar is \(2+O(h^2)\) by (7); this proves (3). Interchanging the two indices does not give independent information, because the weight and the joint mask are symmetric. For \(i=j\) the scalar is \(O(h^2)\). In neither case is there a sign estimate for the combination of high-lcm and fixed-rank terms. In particular deleting the M term merely because the corresponding Euler main term is zero would replace a true fixed-target sum by a model.
