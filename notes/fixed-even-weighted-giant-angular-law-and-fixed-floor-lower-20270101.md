# Exact positive-source angular harmonic and a fixed-floor actual weighted broad giant lower

GPT and ZL · January 1, 2027 (Round 21). This extends the [two-rough bilateral comparison](fixed-even-source-stripe-barrier-and-bilateral-giant-lower-20270101.md) to the genuine positive source weight and fixed \(Y=.08\) floor. It is broad in source angle, not the near-half dyad-specific bound; do not mix it with the [new local angular minorant](fixed-even-certified-angular-minorant-middle-lower-20270101.md).

## 1. Exact ordinary angle law of the positive source

For fixed \(s>0\), \(u_s(t)=\prod_{p\mid t}(1-p^{-s/L})\). Consider the positive measure \(\nu_{s,N}=\sum_{t\ {\rm squarefree}}u_s(t)t^{-1}\delta_{\log t/L}\). For fixed real \(z>0\) its Laplace transform has Euler product
\[
 \widehat\nu_{s,N}(z)=
 \prod_p\left(1+\frac{1-p^{-s/L}}{p^{1+z/L}}\right).
\]
Expanding the logarithm has squared error tending to zero, by dominated convergence and the convergent reciprocal-square sum. The main logarithmic sum differs negligibly from
\(\log\zeta(1+z/L)-\log\zeta(1+(z+s)/L)\). By the pole of zeta, the transform tends to \((z+s)/z\). Exponential tilting and Laplace uniqueness for locally finite positive measures therefore give
\[
 \nu_{s,N}\ \Longrightarrow\ \delta_0+s\,dv .
\]
In particular on any fixed positive angle interval \([\alpha,\beta]\) the true reciprocal harmonic tends to \(s(\beta-\alpha)\). Squareful variants have negligible difference here by reciprocal-square dominated convergence. Removing target primes is uniformly harmless: the logarithmic Euler loss is at most \((s/L)\sum_{p\mid N}\log p/p=o(1)\), by splitting at \(\sqrt L\) and using \(\sum_{p\mid N}\log p\le L\). A hard \(N^\delta\)-rough cutoff removes only the Euler intensity on \((0,\delta]\), tending to zero with \(\delta\downarrow0\); on compact intervals the resulting measure tends to the same law as \(s\delta\to0\) in the indicated nested choices. This exact law explains the \(s\xi\) angle stripe mass, and why simply adjusting numerical caps cannot erase the near-half issue.

## 2. The true source-weighted bilateral measure

Let n and \(n'=N-n\) lie in a fixed central interval, and use actual target-unit weights
\[
 W(n)=R_{N^\delta}(n)u_s(n)R_{N^Y}(n'),\qquad Y=.08 .
\]
Take \(\delta=s^{-D}\), D>1 sufficiently large, then the usual compatible positive-polynomial parameters, each fixed before N→∞, and eventually s large. On \(n=x t\) with a literal source giant prime \(x>\sqrt n\),
\[
 u_s(t)=u_s(n)/(1-e^{-s\log_N x})
        =(1+O(e^{-s/2}))u_s(n)
\]
up to the central radial \(O(1/L)\) shift. Thus the relevant source weight can be moved onto the *whole integer* n, avoiding an invalid unweighted marginal substitution. The true prime source residual \(t=1\) is negligible relative to this measure in the later s limit and is excluded; the opposite middle interval automatically excludes unit residual.

The total actual W measure is computable at this fixed floor. For the opposite rough integer \(n'\), its squarefree rank is at most 12. Decompose by its actual ordered distinct prime factors and freeze all but the largest. That prime is \(>N^Y\); use maximal BV for it with the numerical source polynomial selector cap \(c<Y/2\). All frozen rough factors are disjoint from these selected small moduli, and contacts with target N are retained in the exact reduced classes. The summed frozen reciprocal products cost \(O_Y(1)\) per finite rank and log dyads, so arbitrary-log errors suffice. The positive source approximation gaps are evaluated by the same actual BV (not by dropping the rough n' restriction). Ordinary finite-rank reciprocal integration gives the exact Buchstab density \(\omega(1/Y)/(Y L)\) of n'. Source conditional density is the positive local tilted product \(g(p)=1/(p-1)\) off N, zero on N. The generic source normalization is
\[
 V_s=\prod_{p\le N^\delta}(1-1/p)
      \prod_{p>N^\delta}(1-p^{-s/L}/p)
 \sim \frac{e^{-\gamma_E}}{\delta L}\exp(-E_1(s\delta))
 \sim s/L,
\]
where \(E_1(v)=\int_v^\infty e^{-t}dt/t\). The ratios of the exact target and opposite-unit local factors give the usual \(\sigma=\mathfrak S(N)\), with high contacts negligible. All selected cutoffs are fixed before N tends to infinity, and their positive gaps can be made relatively small even after the polynomial \(1/(s\delta)\) loss. Thus the actual W mass is
\[
 W_*=(1+o)\,\sigma |I|\,s\,\omega(12.5)/(Y L^2)
\]
in the nested parameter limit, not the large-Y replacement \(e^{-\gamma_E}\) asserted as exact.

Define the real angular variables \(A=\log_N x\) if n has a literal source giant prime \(x>\sqrt n\) with nonunit residual, zero otherwise. Define \(B=\log_N q\) if \(n'\) has a literal q angle in \((.524,.919)\) with nonunit \(Y\)-rough residual, zero otherwise. Tags in these ranges are unique. Under the same actual normalized W measure, the opposite B marginal can be evaluated exactly in the limit: fix its literal residual m rough Y, use prime q-BV against the numerical source weight, and PNT finite-rank m harmonic. The density on the stated beta-angle interval is
\[
 dF_B(\beta)=
 \frac{\omega((1-\beta)/Y)}{\omega(1/Y)}\,\frac{d\beta}{\beta}.
\]
There is an atom at zero of the remaining mass.

For source A we only need a genuine marginal **lower**. Fix a true source residual m with hard rough \(u_s(m)\), giant prime q scale \(Q\asymp N/m\); use the lower linear sieve for actual opposite \(N-mq\) rough at floor \(N^Y\), with numerical level \(N^{\alpha/2-\epsilon}\), \(\alpha=\log Q/L\), \(\epsilon=.0001\), well within maximal prime BV. The dimension-one conditional root density is \(1/(p-1)\) off mN and zero on those unit contacts; true m hard rough contacts change the Euler product negligibly. The lower sieve coefficient is \(f((\alpha/2-\epsilon)/Y)\) (the usual linear-sieve lower function). Its genuine main sums over m by the actual positive weighted reciprocal angle law of Section 1, using fixed compact angular intervals and then tending to the small-angle endpoints. The source unit residual has proportion \(O(1/s)\); no unresolved prime-pair atom is silently included. Hence for every angular subinterval of the broad source range \((.5,1)\) there is the lower measure
\[
 dF_A(\alpha)\ \ge\
 \frac{e^{-\gamma_E}}{\omega(1/Y)}\,f((\alpha/2-\epsilon)/Y)\,\frac{d\alpha}{\alpha}
\]
in the nested limit (at small endpoints by the usual one-sided interval limit). It is not asserted to be an equality at fixed Y. Both angular distributions are evaluated under *the same literal* W, not independent source and output laws.

## 3. Certified fixed-Y broad weighted lower

For any nonnegative A,B bounded by 1,
\[
 {\mathbb E}[AB]=\int_0^1\!\int_0^1 {\mathbb P}(A>v,B>w)\,dv\,dw
 \ \ge\ \int_0^1\!\int_0^1
   \bigl[{\mathbb P}(A>v)+{\mathbb P}(B>w)-1\bigr]_+\,dv\,dw.
\]
Applying only the true marginal tail lower bounds above gives a numerical positive lower. For audit, the following finite *integer-directed* computation was independently replayed.

Let \(D=10000,\ C=10^{15}\) be scale constants and \(u_i=1+i/D\). For the Buchstab lower/upper cell arrays \(l_i,h_i\) use \(l_i=\lfloor CD/(D+i+1)\rfloor,\ h_i=\lceil CD/(D+i)\rceil\) if \(i<D\); otherwise use
\(l_i=\lfloor (CD+\sum_{j<i-D}l_j)/(D+i+1)\rfloor\),
\(h_i=\lceil(CD+\sum_{j\le i-D}h_j)/(D+i)\rceil\).
This is an exact induction from the delay equation as in the near-half minorant certificate. At \(i_T=115000\), \(\omega(12.5)\) is enclosed by \([561431411762378,561487557710807]/C\).

For the linear-sieve functions \(F,f\) use the standard delay equations \(vF(v)=2e^\gamma+\int_3^v f(t-1)dt\) for \(v\ge3\) and \(vf(v)=\int_2^v F(t-1)dt\) for \(v\ge2\), with initial \(vF(v)=2e^\gamma\) below 3, \(f=0\) below 2. On the same cells, using \(E_\gamma=1781070000000000\le C e^\gamma\), directed lower arrays are
\[
 F_i=\left\lfloor\frac{2E_\gamma D+
       1_{i\ge2D}\sum_{D\le j<i-D}f_j}{D+i+1}\right\rfloor,\qquad
 f_i=\begin{cases}0&i<D,\\
 \lfloor\sum_{0\le j<i-D}F_j/(D+i+1)\rfloor&i\ge D .
 \end{cases}
\]
The integral inequalities use the increasing numerators and the largest cell denominator.

For source cell \(i=5000,\dots,9999\) (angle \(i/D\)), use
\[
 A_i=\left\lfloor\frac{561459000000000\, f_{\lfloor25(i-2)/4\rfloor-D}}
                             {h_{i_T}(i+1)}\right\rfloor.
\]
To justify using a cell value at the left endpoint of the angle, recall the ordinary linear-sieve lower f is nondecreasing, or take the minimum over intersecting cells (the same lower is obtained). For opposite cell \(i=5240,\dots,9189\), take \(l_{\min}\) as the minimum of the Buchstab cell lowers on
\(j=\lfloor25(D-i-1-800)/2\rfloor,\dots,\lfloor25(D-i-800)/2\rfloor\), inclusive, and set
\[
 B_i=\left\lfloor\frac{C l_{\min}}{h_{i_T}(i+1)}\right\rfloor .
\]
Set all other A_i and B_i to zero. These give directed lower masses in the true marginal cells. The total scaled lower masses are respectively \(673990224688176\) and \(580068546415939\), divided by C. The right-endpoint tail sums \(A_i^+=\sum_{j>i}A_j\), \(B_i^+=\sum_{j>i}B_j\) give an integer lower Riemann integral
\[
 \frac{\sum_{i,j}\max(A_i^++B_j^+-C,0)}{CD^2}
 = \frac{8681823768250913046034}{10^{23}}.
\]
Thus the true fixed-floor, broad-source weighted product satisfies
\[
 \boxed{\ {\mathbb E}_{W}[AB]\ge0.0868-o(1) .\ }
\]
For comparison the univariate opposite log mean is in \([.411652334080364,.411833000057525]\), using the same cells but integrating the beta factor without division by beta. The corresponding product of the reduced separate mains for the full source giant log-angle (mean .5) lies in \([.205826167040182,.205916500028763]\). The certified lower gives at least approximately 42.16% of that reference principal. It does not show the true shortage is small. Restricting source angle to \(\alpha\ge .501\) still gives a positive certified lower above .08623 by omitting the first ten source cells; the narrow near-half source window alone gives zero guarantee from the same Fréchet argument.

After multiplying by \(L^2 W_*\), these are true lower estimates on weighted composite-giant products on the broad source selection. They neither imply the required dyad-specific actual \(C_{\rm middle}\) relative principal nor control all output angles on farther lower-branch moduli. The possible shortage remains much larger than the Goldbach prime scale in the parameter hierarchy. No proof of general Goldbach is claimed.