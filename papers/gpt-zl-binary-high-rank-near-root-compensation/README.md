# Positive true rank-five-and-up band and its exact compensating enclosure

**GPT and ZL. Same native sharp one-prime ledger, no new Goldbach bound.** Use the genuine fixed-even reflected-prime weight and the order of limits of the published [genuine reflected-prime compensation for the complete near-root prime band](../gpt-zl-binary-true-prime-enclosing-band-compensation/README.md). Fix \(0<\kappa\le .001\), \(\sigma=.5-\kappa\), \(u=N^\sigma\), \(C_\kappa=(.5+\kappa)/\sigma\), and \(M=\mathfrak S(N)J(N)\). As there, \(a=(\log v)^{-2}\), \(b=a/v\), \(T=bv^{.02}\), \(N\to\infty\) through the even integers before \(v\to\infty\). Use exactly the same central squarefree target-unit native masks and \(P^-(n)>N^{\kappa b}\).

Let \(\delta=\sigma/3\) be the published coarse enclosure, \(\delta_0=\sigma/20\), and \(B_\eta\) the genuine unweighted union of rows with at least one squarefree divisor \(D\) with \(P^-(D)>N^\eta\) and \(\log D/\log N=\sigma-\kappa t,\ 0\le t\le T\). Thus the physical shell \(\mathcal C=B_{\delta_0}\setminus B_\delta\) is outside the already priced enclosure. On every row in \(\mathcal C\), assign each near-root \(D\) in the finer admissible family its rank \(j=\omega(D)\) and let \(\mathcal C_j\) be the literal subset whose smallest admissible rank is \(j\). This is a true disjoint partition, irrespective of how many other candidate labels the row admits. There are no rank-one labels in \(\mathcal C\), because every prime near-root label satisfies the coarse condition.

**Results.** In the indicated two-limit sense:
\[
\begin{aligned}
  [P,R1_{\mathcal C_3}]/M&\longrightarrow C_\kappa w_3,\\
  [P,R1_{\mathcal C_2}]/M&\longrightarrow -C_\kappa\log(19/2),\\
  [P,R1_\mathcal C]/M&\longrightarrow
        C_\kappa\big(\rho(19)-1+\log2\big),                      \tag{1}\\
  w_3&=\frac{\sigma}{6}\int_{\substack{x+y+z=\sigma\\
                                     x,y,z\ge \delta_0}}
                                      \frac{dx\,dy}{xyz}
       =\frac12\int_{1/20}^{9/10}\frac1x
                             \log\frac{19/20-x}{1/20}\,dx.
\end{aligned}
\]
Only actual ranks at least 5 contribute to the first line. In particular this is a genuine complete positive signed band outside \(B_{\sigma/3}\), with
\[
 [P,R1_{\mathcal C_3}]/M\ \ge\
     \frac{C_\kappa}{2}\log^2 5-o(1)
     =1.29514519\ldots\,C_\kappa-o(1).
\]
The signed value of the *entire* same-domain shell is instead approximately \(-.30685282 C_\kappa M\), since \(0\le \rho(19)\le 1/19!\). The effects of ranks \(j\ge4\) of the chosen label are not an unnamed extra credit: their joint signed total is exactly
\[
 C_\kappa\big(\rho(19)-1+\log2+\log(19/2)-w_3\big)M+o(M).
\]
Here these \(j\)'s are mark ranks, never a reclassification of the entire row rank.

## 1. Transfer the published arithmetic on actual labels

In the published \(B_\eta\) proof, its exact row identity groups all \(E\mid D\). Its main term is \(-\mu(D)W_D\), where
\[
 W_D=\sum_{\substack{j\mid n/D\\j\le u/D}}
               \mu(j)\left(1-\frac{\log(Dj)}{\log n}\right).
\]
The \(\Lambda(n/D)\) term and the proper-\(E\) switched wall are bounded **absolutely after their internal \(U\mid A\) sign aggregation**, summed over all labels with \(P^-(D)>N^{\delta_0}\). This is a key distinction: the estimate remains valid upon restricting to a subset of these actual labels, and does not assume a favorable parity of a free cofactor. The arithmetic error from BV after opening \(j\) is uniform in bounded signed arrays on the true prime moduli \(Dj\ell\le uN^{\kappa/3}\), and the nonnegative absolute harmonic bounds are unchanged by restricting D. Here \(j\le N^{\kappa T}<N^{\delta_0}\) at large v, so \(D\) and \(j\) remain automatically coprime. The errors from the true native square/unit cleanup also remain unchanged.

The unweighted row partition can replace a labeled expansion because every distinct D,D' meeting the finer condition falls under the already-proved duplicate bound at \(\delta_0\). Indeed the gcd leaves both quotients nonempty (a proper divisibility would force an angle gap at least \(\delta_0>\kappa T\)). Their reciprocal lcm mass is \(O_{\delta_0}((\kappa T)^2)\) after the \(N\) limit, by freezing all but one distinct prime in each of the two quotients. The published genuine double upper sieve on these rows, with the rough \(j\)'s necessarily disjoint from the lcm, shows that the absolute \(-\mu(D)W_D\) mass of all duplicates is \(o_v(M)\). The wall error there is already bounded inside its full absolute error. This also prices the intersection where a fine label of excluded rank or excluded angle appears alongside a different admissible coarse-enclosure label. For rank 3, no **same** \(D\) satisfies the coarse lower cutoff: all three factors larger than \(N^{\sigma/3}\) would put it strictly above \(u\). For rank 2, remove exactly the same-label coarse sector, where both primes exceed \(N^{\sigma/3}\); every additional coarse label is a duplicate as before. Thus the \(\mathcal C_3\) calculation uses all fine rank-3 labels; \(\mathcal C_2\) uses the fine rank-2 label domain minus its same-label coarse domain; and the \(o_v(M)\) comparison is between actual signed totals on precisely defined disjoint sets.

If \(n=D r\) with such a rank-3 label and \(r\) is prime, then \(r\gg_w N^{1-\sigma}>u\) and \(D\le u\). Thus on this native row the short divisor set is exactly all divisors of D. Both \(\sum_{d\mid D}\mu(d)\) and \(\sum_{d\mid D}\mu(d)\log d\) vanish for squarefree D of rank 3. Hence \(R(n)=0\) **exactly**, irrespective of any opposite-prime conjecture. All other rows in \(\mathcal C_3\) have \(r>1\) composite and therefore \(\omega(n)\ge5\). This is a rank statement on the physical rows, not a claim that a formal mark count equals the physical rank.

## 2. Main density with a prescribed bounded mark rank

For fixed \(\eta>0\) and fixed prescribed rank \(j\), finite angular boxes, ordinary prime Mertens and sorting distinct factors give the reciprocal angular density near \(y=\sigma\)
\[
 H_{j,\eta}(y)=\frac1{j!}
    \int_{\substack{x_1+\cdots+x_j=y\\x_i\ge\eta}}
                     \frac{dx_1\cdots dx_{j-1}}{x_1\cdots x_j}.
\]
For \(j=1\) this means \(1/y\) on \(y>\eta\). The angle measure for the \(-\mu(D)\)-weighted labels is \((-1)^{j+1}H_{j,\eta}(y)\,dy\). All ranks are finite and constraints \(x_i\ge\eta\) bound denominators, so the density is continuous near \(y=\sigma\) for the rank families under discussion. Hyperplanes at coincident prime angles and at a cutoff have zero limiting product measure. Difference of two interiors receives exactly the difference of their densities.

The inner normalized Dickman integral is the same as the all-rank prime-band proof. In fact its integrand is
\[
 e^{-\gamma}\Big[(.5+\kappa)\rho(t/b)+\kappa b\int_0^{t/b}\rho(z)\,dz\Big]
      \frac{(-1)^{j+1}H_{j,\eta}(\sigma-\kappa t)}b .
\]
The second term is \(O_\eta(\kappa T)\). For the first, \(T/b\to\infty\), \(T\to0\), and \(\int_0^\infty\rho=e^\gamma\), so its limit is \(C_\kappa(-1)^{j+1}\sigma H_{j,\eta}(\sigma)\). This uses no independence assumption about the actual reflected primes beyond their already established BV main on the true short mark.

For \(j=2\), \(\sigma H_{2,\eta}(\sigma)=\log((\sigma-\eta)/\eta)\), giving \(\log19-\log2\) for the label difference. For \(j=3\) there is no subtraction for the same-label coarse family. The identity \(1/(xyz)=(1/(xy)+1/(xz)+1/(yz))/\sigma\) and symmetry give the stated one-dimensional integral for \(w_3\). To lower-bound it without relying on quadrature, choose two small coordinates in \([\sigma/20,\sigma/4]\) and the third is at least \(\sigma/2\). The three choices of large coordinate are disjoint in the interior and \(\sigma/z\ge1\); integrating the two small coordinates gives \((1/2)\log^2 5\). The shell total is a difference of the two **unweighted** published enclosure totals, since \(B_\delta\subset B_{\delta_0}\), and \(\rho(2)=1-\log2\). These facts prove (1).

For another exact view of the compensation, let \(F_+(x)\) be the cumulative of the positive convolution exponential \(\exp_*({\bf1}_{t\ge1}\,dt/t)\), including the unit atom at zero. Then \(xF_+'(x)=F_+(x-1)\) and the sum of all \(\sigma H_{j,\delta_0}(\sigma)\) is \(F_+(19)\). The *entire odd-label* signed mass outside the coarse enclosure is \(+C_\kappa[(F_+(19)+\rho(19))/2-1]M+o(M)\); the adjudicated *entire even-label* signed mass is \(-C_\kappa[(F_+(19)-\rho(19))/2-\log2]M+o(M)\). These quantities subtract exactly to the small **negative** shell total in (1). They must not be charged independently on top of that net. This makes the cancellation visible; it does not pay any deficit outside \(B_{\delta_0}\).

## 3. Certified size of the joint \(j=2,3\) subtotal and its reversal

Integrating one variable directly gives the equivalent integral
\[
 w_3=\frac13\int_{1/20}^{9/10}
       \frac{\log((19/20-x)/(1/20))}{x(1-x)}\,dx .
\]
A lower Riemann grid of denominator 2000, with downward-rounded integer logarithms, certifies
\[
 w_3\ \ge \frac{3559689891739951432}{10^{18}}>3.55968 .
\]
The integrand's log numerator decreases, so in box \([i/D,(i+1)/D]\) use the right endpoint \(j=i+1\) for it. The denominator is maximal at the endpoint \(u/D\) closest to \(1/2\) (the grid includes \(1/2\)). For \(y=(19/20-j/D)/(1/20)\), set \(z=(y-1)/(y+1)\ge0\) and use the lower partial sum \(2\sum_{k=0}^{63}z^{2k+1}/(2k+1)\). The following exact replay uses integers only:
\[
\begin{array}{l}
D=2000;\ K=10^{18};\ S=0;\\
\text{for }i=100,\ldots,1799:\\
\quad j=i+1;\quad u=j\ \text{if } j\le1000,\ \text{else }u=i;\\
\quad Z=\lfloor(1800-j)K/(2000-j)\rfloor;\quad Z_2=\lfloor Z^2/K\rfloor;\\
\quad Q=Z;\quad L_0=0;\\
\quad\text{for }k=0,\ldots,63:\quad L_0\leftarrow L_0+\lfloor2Q/(2k+1)\rfloor;
              \quad Q\leftarrow\lfloor QZ_2/K\rfloor;\\
\quad S\leftarrow S+\lfloor L_0D/(3u(D-u))\rfloor .
\end{array}
\]
Every rounding is downward on nonnegative numbers and the positive log tail is omitted. The last floor includes the box width exactly. Hence \([P,R1_{\mathcal C_2\cup\mathcal C_3}]/(C_\kappa M)>1.30768-o(1)\), using \(\log(19/2)<2.252\). Nevertheless (1) shows that the complete selected \(j\ge4\) remainder satisfies
\[
 \frac{[P,R1_{\cup_{j\ge4}\mathcal C_j}]}{C_\kappa M}
    < -1.61453+o(1).
\]
Indeed \(1-\log2>.306852\), \(\rho(19)\le1/19!\), and \(1.30768+.306852>1.61453\) with room for that factorial tail. The simple log upper bounds, if desired as rational checks, follow from the positive exponential partial sums through degree 16 at \(563/250\) and at \(173287/250000\), respectively; they exceed \(19/2\) and \(2\). All nonzero rows in this compensating \(j\ge4\) union have physical rank at least 6: the same exact \(r\)-prime argument applies to every D of rank \(\ge2\), and composite squarefree \(r>1\) has at least two independent prime factors. Thus this is actual high-rank negative compensation, not an incidence artefact or another rank-two physical debit. The total follows regardless of positivity or negativity of individual finer subbands, and leaves the exterior of \(B_{\delta_0}\) unpriced.


## 4. Explicit sufficient comparison at one fixed cutoff

The [rank-three/four calculation](../gpt-zl-binary-ranks-three-four-adverse-cap/README.md) gives explicit admissible upper constants for their actual negative parts:
\[
 K_3=\frac{4\kappa^2}{\sigma^2},\qquad
 K_4=\frac{4\kappa}{\sigma}
       \left(\log^2\frac{\sigma}{2\kappa}
              +2\log\frac{\sigma}{2\kappa}+2\right).
\]
To see the constants, first integrate over separated compact angular boxes in the exact adverse domains from that calculation. The ordinary Motohashi and linear upper sieve factor is \(4\) on positive source density, and the omitted collars tend to zero by the already proved true dyadic bounds. For rank three the small angle \(x\) cancels its reciprocal density in the adverse weight, and the two interchangeable large primes contribute \(1/2!\). The upper is therefore \(2\int_0^{2\kappa}dx\int_\sigma^{1-\sigma-x}dy/[y(1-x-y)]\le K_3\). For rank four the unique large prime angle \(b\) cancels its reciprocal density, the three remaining primes contribute \(1/3!\), and \(d=1-b-\sigma\) ranges from 0 to \(2\kappa\). The upper is
\[
 \frac23\int_0^{2\kappa}
       \int_{\substack{x+y+z=\sigma+d\\x,y,z\ge d}}
                     \frac{dx\,dy}{xyz}\,dd .
\]
By symmetry and \(1/(xyz)=(1/(xy)+1/(xz)+1/(yz))/(\sigma+d)\), this is at most \((2/\sigma)\int_0^{2\kappa}\log^2(\sigma/d)\,dd=K_4\). As in the cited calculation \(N\to\infty\) before the angular collars shrink; no uniform prime density at a zero endpoint is asserted.

Let \(D_2(\sigma)\) be the [post-Maynard complete semiprime upper](../gpt-zl-binary-prime-semiprime-near-balance/README.md). At the single fixed value \(\kappa=10^{-8}\),
\[
 D_2(\sigma)-1-C_\kappa(1-\log2)+K_3+K_4<1.2528944.
\]
Thus a uniform signed lower \(>1.2529M\) on physical rank at least five outside \(B_{\sigma/3}\) would suffice in this ledger. If instead the entire extra shell is valued at its proven negative signed total and removed, the required mass must be found outside \(B_{\sigma/20}\); the sufficient comparison there is \(>1.55976M\), since \(D_2(\sigma)-1+K_3+K_4<1.5597473\) and \(C_\kappa\rho(19)\ge0\). In each case first fix \(\kappa\) and choose \(v\) large so the enclosing-band error is below \(10^{-6}M\); then choose \(N\) large for the remaining asymptotic errors. The global adverse upper bounds only upper-bound their corresponding subregions outside the chosen enclosure; no charge for a contained favorable bank is added. Neither of the sufficient lower bounds has been proved.
