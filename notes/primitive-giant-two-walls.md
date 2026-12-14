# Two independent walls against one genuine large conductor prime

This estimate retains the signed small-prime kernel at the actual target. The two wall coordinates belong to the measured integer, not to a model of the measured integer. In particular no pointwise cancellation of a row of arbitrary sign is assumed. The price below is for **two** independent restrictions; using it with only one is not justified.

## 1. The domain and statement

Use the notation, representatives and order of limits of [MD §§1–2](primitive-middle-divisor.md). Thus \(n=N-r\), the measured integer is r, and \(H=\mathfrak S(N)N/(2\log^2N)\). Write \(\nu=\log_N\), \(L=\log N\),
\[
 \sigma=\eta^{.9995},\quad \delta=\eta^{.999},\quad
 \rho=\eta^{.9988},\quad \kappa=\eta^{.9986},\quad Y=N^\sigma,\quad Z=N^\rho,
\]
\[
 R=\log^2(1/\eta),\qquad \xi=(4\lceil R\rceil+4)\sigma,\quad
 \chi=\rho R+\xi=o(\kappa),\quad \alpha=.1+20000\kappa .
\]
Take even \(N\to\infty\) first at fixed \(\eta\), then \(\eta\downarrow0\); \(\ll_{\rm ls}\) bounds the first limsup uniformly in sufficiently small \(\eta\).

Restrict MD (1) or (2), with the original choices of measured G, to all squarefree \(k\in\mathcal K\) of the form
\[
   k=p_* a c,\qquad p_*\text{ prime},\qquad \nu(ac)\in I\subset[0,\alpha),
   \quad p\mid a\ \Rightarrow\ Y<p\le Z,\quad
   p\mid c\ \Rightarrow\ \rho<\nu p\le u_* .                    \tag{1}
\]
Here I is an interval and \(.09<u_*\le\alpha\), fixed at the given parameters. In particular \(p_*\) is unique since \(\nu p_*>.399\); \(a\le N^{\rho R}\), \(b=p_* c\le D\), \((k,N)=1\), and
\(B/N^\xi<k\le B N^{\rho R-\delta}\), where \(B=\sqrt N/L^A\), \(D=B/N^\delta\). These are literal restrictions, with either convention at the ends of I. There is no further subset test on c.

Open G by the elementary Heath–Brown positions of MD §2.2, keeping the phases, logarithmic weights and original masks there. Restrict to a selection of elementary boxes depending on the **measured side alone**, with bounded multipliers. We allow the following wall criterion on its part with \(P^-r>N^{.012}\):

* In each of a fixed finite number of descriptions write \(r=gW\) as products of disjoint positions. The unused part W, which can be one position or several combined, has \(\nu W>.21\).
* Two different positions of g are nonunits; with the others of g fixed, their exponents lie in a rectangle with both widths \(O(\kappa)\). The rectangle does not require the values of the W positions. It may be obtained using the normalized sum of all exponents equal to one. The test must then imply the indicated rectangle for the actual exponents after enlarging the widths by \(o_\eta(1)\), which covers the \(O(\log L/L)\) mesh conversion in MD. No summation over the number of covering boxes in a fine mesh is allowed.

Then both normalized measurements cost
\[
                       O_{\rm ls}(\eta^{.043}).                      \tag{2}
\]
This includes arbitrary dual label phases in MD (1). For example if three original positions of normalized exponents \(x\ge y\ge z>.25\) have \(x-z\le10^6\kappa\), fix the total exponent E of all other positions. Both x and y then lie within \(10^6\kappa\) of \((1-E)/3\), and the z position is unused. This includes \(E=0\).

Here is why one can first exclude \(P^-r\le N^{.012}\) in proving (2). On this portion only, use MD §§3.1–2 for the roughness on n, projecting the **entire** sieve and omitting the outside unit test after exact principal cancellation. All the resulting \(q=de\) satisfy \(q<N^{.50025}\). The absolute coefficient per q is \(O_\eta(L)\) by MD §3.2: the sieve divisor e is its through-Y part, and the lost w has weight \(1/\varphi(w)\). The measured column is independent of q. Thus [LS (1)](least-slot-wide-transfer.md) applies with \(p=P^-r\), \(r=ph\), as in [GPF §3](giant-prime-fold.md). Indeed \(p>Y>\exp(L^{.005})\); repeated primes and nonunits with N are negligible by the original MD divisor bounds. At each h assign the least prime to its elementary position and the other prime factors to the other positions or that same position. The number of assignments is bounded at fixed parameters. Each mesh weight has variation bounded by a fixed log power in p, even after adding all \(L^{O_\eta(1)}\) selected boxes with arbitrary bounded multipliers: the non-mesh cutoffs on p are products, interval comparisons and logarithmic weights. Unit assignments and ties are decided literally. The total variation bound for LS therefore holds. Its arbitrary log savings handle this part; the preliminary replacements have rapid cost. No use is made of this projection on the remaining portion.

## 2. Keeping the small-prime sign

For the rest work on the original integer line, retaining \(\mu^2(n)1_{P^-n>Y}\) and \(P^-r>N^{.012}\). Fix \(p_*,a,r\). For either coefficient in MD §1, after duality and taking out \(\mu(k)\), all dependence on c apart from its support in (1) is through a function \(V(\nu c)\) including the physical cutoffs, with
\[
 \|V\|_\infty+\operatorname{Var}V\ll (\rho/\sigma)3^{\omega(a)}=:J_a,
 \qquad |\operatorname{conv}(\operatorname{supp}V)|\le\chi .         \tag{3}
\]
The support is in \([0,\alpha]\); the length bound follows from the two ends for k itself. The variation follows exactly as for MD (3), since each Dickman translate extended by zero at negative arguments has variation two and the cutoffs are interval tests. In particular the label phases need not vary slowly. We use \(J_a\) for the displayed positive majorant, allowing an absolute constant in inequalities.

Let \(\mathcal P\) consist of the primes \(Z<p\le N^{u_*}\) not dividing N. Write \(\mathcal F\) for the squarefree divisors of n composed of primes of \(\mathcal P\). Directly expanding each local factor of \(\mu(c)\partial_c(r)\), the sum over c is
\[
 \sum_{f\in\mathcal F}\mu(f)
       \sum_{\substack{d\ {\rm squarefree\ on}\ \mathcal P\\ (d,fr)=1}}
                \frac{V(\nu f+\nu d)}{\varphi(d)} .                 \tag{4}
\]
Here the factor on a single prime is \(1_{p\nmid r}/(p-1)-1_{p\mid n}\), not its absolute value. At fixed \(\eta\), terms with \(\nu f>.101\) have zero weight. Replacing the inner measure at \(\nu d\) through .101 by the one on all primes in the same exponent interval, and replacing \(1/\varphi(d)\) by \(1/d\), changes (4) by \(o_\eta(1)\) uniformly in r and the outside variables. Indeed the omitted primes of \(Nfr\) have reciprocal sum \(O(L/Z)\), the sum of the reciprocal squares is \(O(1/Z)\), the Euler product is bounded at fixed parameters, and \(\#\mathcal F=O_\eta(1)\).

By prime reciprocal partial summation the resulting measure has limit on \([0,.101]\)
\[
             \delta_0+g(v)\,dv
     =\exp_*\!\left(1_{\rho<v\le u_*}\,\frac{dv}{v}\right),          \tag{5}
\]
where the exponential is the sum of additive convolution powers divided by factorials. Only finitely many enter at the fixed parameters; repeated prime contributions vanish. After removing the exact atom at zero the limiting cumulative is continuous, so convergence is uniform in the endpoint, and thus against all translated tests in (3), by bounded variation. This justifies a uniform \(o_\eta(1)\), not a rate on shrinking prime intervals. It is used only inside the rough two-root count of §3.

Extend g by zero off \([0,.101]\). We need
\[
                         \|g\|_\infty+\operatorname{Var}g\ll1/\rho . \tag{6}
\]
Without the upper prime cutoff the density is \(g_\infty(v)=\omega_B(v/\rho)/\rho\), with Buchstab's function zero below one. Indeed multiplying the convolution series by v gives \(v g_\infty(v)=1_{v>\rho}+\int_0^{v-\rho}g_\infty(t)\,dt\) above the lower endpoint. Buchstab's function is bounded by one and has finite total variation: on \([1,2]\) it is \(1/t\); for \(j\ge2\), \(I_j=\int_j^{j+1}|\omega_B'|\) satisfies \(j I_j\le I_{j-1}+I_j\) by the delay equation, so the tail is summable. Since \(2u_*>.101\), the only subtraction on this range is the convolution of \(\delta_0+g_\infty(v)\,dv\) with \(1_{u_*<v\le.101}\,dv/v\). The latter density has bounded norm, integral and variation, proving (6).

Put \(d_0=\rho^{.95}\), and define
\[
  \Delta(n)=\sup_{u\in\mathbb R}
     \#\{f\in\mathcal F:\nu f\le.101,\ u\le\nu f\le u+d_0\},
 \quad T(n)=\#\{f\in\mathcal F:\nu f\le.101,\ P^-f>N^{d_0}\}.
\]
The value 1 is included when appropriate. We claim
\[
                   |(4)|\ll J_a(1+R)(\Delta(n)+T(n))+o_\eta(1).    \tag{7}
\]
For the atom in (5), simply use \(\chi<d_0\). For the continuous part set \(H_1(t)=\int V(t+v)g(v)\,dv\); (3) and (6) give
\[
 \|H_1\|_\infty+\operatorname{Var}H_1\ll J_a\chi/\rho\ll J_a(1+R)
\]
by translating g inside the convolution. With no prime of \(\mathcal P\) dividing n through \(N^{d_0}\), this suffices with T. Otherwise choose one such p. Pair each \(p\nmid f\) with \(pf\), using the original signs; the signed difference is bounded by the variation of \(H_1\) on \([\nu f,\nu f+\nu p]\). The multiplicity of these intervals at any point is bounded by \(\Delta(n)\), since \(\nu p\le d_0\). Terms starting above .101 vanish, and the function itself handles the upper cutoff, including pairs straddling that cutoff. This proves (7).

## 3. Counting the moving maximum on the genuine line

We use g below for the fixed integer in \(r=gW\), not the density of (5). After taking (7), the absolute sum over the giant prime \(p_*\) costs \(O(1)\) at each r: only boundedly many primes above \(N^{.399}\) divide n and their reciprocal sum over that interval is bounded. This also explains why the sliding maximum in (7) is needed: the location of the interval depends on that prime. Sum over a with
\[
         |\partial_a(r)|\le\sum_{\substack{v\mid a\\v\mid n}}
                                  1/\varphi(a/v).
\]
Fix a and v throughout the next calculation. Use nonnegative counting measure on W with \(N/g\ge W>N^{.21},\ P^-W>N^{.012},\ n=N-gW>0,\ P^-n>Y,\ v\mid n\). Combining positions in W costs a bounded factor: all prime factors exceed \(N^{.012}\), so their number and the number of assignments to at most 60 positions are absolutely bounded. The opening coefficients are bounded on this support. Put \(M=H/(\sigma gv)\).

For any squarefree d on \(\mathcal P\) with \(\nu d\le.202\), the mass with \(d\mid n\) is \(O(M/d)\), including \(d=1\). In fact \((v,d)=1\), \((vd,N)=1\), so either \((g,vd)>1\) and the count is zero or W lies in one residue class modulo vd. Its available length is bounded above on the progression by \(N/(gvd)+1\), where the upper length parameter \(N/(gvd)\ge N^{.007}\) whenever this g is used, since \(\nu v\le\rho R\). Sieve W through \(N^{.00001}\) and n through Y. Off \(gvd\) there are two forbidden classes at common primes, merging exactly when the prime divides N. Here g is rough through \(N^{.012}\), while primes of vd exceed Y. Omitting the primes of vd in the W sieve costs \(1+o_\eta(1)\). The ordinary two-root upper bound gives the claim: for example use the Selberg upper square through \(N^{.001}\), whose rounding is \(N^{.002+o(1)}\); the truncated normalizer is a fixed fraction of the full product by bounding the expected log of its independent divisor by \(2\cdot10^{-5}L+O(1)\) and using Markov. The comparison with the two one-root products costs \(O(\mathfrak S(N))\). This estimate absorbs also the uniform \(o_\eta(1)\) in §2 using \(d=1\).

Write \(\int\) for this counting measure. Thus \(\int T\ll_{\rm ls} M/d_0\) by the reciprocal Euler product on primes above \(N^{d_0}\). In such estimates with an N-dependent right hand side we mean the bound on the limsup of the ratio, uniformly in the other integer parameters. To count \(\Delta\) split at \(J_0=(4/3)\log(1/\rho)\) prime factors **of f**. The entire part with \(\omega(f)>J_0\) costs at most
\[
       \ll_{\rm ls} M(4/3)^{-J_0}\rho^{-4/3}
                         \ll M\rho^{-.95},                           \tag{8}
\]
since \((4/3)(1-\log(4/3))<.95\). For the smaller ranks let \(\Delta_0\) be the corresponding maximum. Its square is at most the number of ordered pairs \(f_1,f_2\) in those ranks with \(|\nu f_1-\nu f_2|\le d_0\). Weight such pairs by \(\lambda^{\omega(f_1)+\omega(f_2)-2J_0}\ge1\), \(\lambda=3/4\). The preceding count with \(d=[f_1,f_2]\) applies since this lcm has exponent at most .202. Separating the common factor (reciprocal price \(O_{\rm ls}(\rho^{-\lambda^2})\)) and dropping the remaining coprimalities gives
\[
 \int\Delta_0^2\ll_{\rm ls} M\lambda^{-2J_0}\rho^{-\lambda^2}
          \sum_{\substack{i,j\ {\rm squarefree\ on}\ \mathcal P\\
                      \nu i,\nu j\le.101,\ |\nu i-\nu j|\le d_0}}
                       \frac{\lambda^{\omega(i)+\omega(j)}}{ij}
   \ll_{\rm ls} M\lambda^{-2J_0}\rho^{-\lambda^2-2\lambda}d_0 .      \tag{9}
\]
Here is a direct check of the last \(d_0\). Up to exponent \(t\ge\rho\), the one-variable sum is \(O_{\rm ls}((t/\rho)^\lambda)\) by the Euler product. When \(\max(\nu i,\nu j)\le 4d_0\), take its square, using \(2\lambda>1\). Otherwise group the larger exponent in \([t,2t]\) dyadically, fixing the smaller variable first. The larger is confined to width at most \(2d_0\) and has weight
\[
                     O_{\rm ls}\big((d_0/t)(2t/\rho)^\lambda\big).
\]
Indeed multiply by \(\nu i=\sum_{p\mid i}\nu p\) on that larger variable, fix \(i/p\), and use \(\sum \nu p/p\le 2d_0+O(1/L)\) on the resulting prime interval. Dividing by t and summing the other variable gives a convergent geometric sum with power \(2\lambda-1>0\). Units in the common part or both reduced parts have been included.

By Cauchy and (9),
\[
    M^{-1}\int\Delta_0
     \ll_{\rm ls}\rho^{-\frac12(2\lambda+\lambda^2+
                                 (8/3)\log(1/\lambda)-.95)}
                        \ll \rho^{-.94}.
\]
Indeed the exponent is less than .9399. With (8) this proves the required \(O_{\rm ls}(M\rho^{-.95})\) bound for the integral of \(\Delta+T\).

## 4. Final cost

For each position of g the reciprocal sum over integers rough through \(N^{.012}\) is bounded, including 1. On either restricted nonunit position the length-\(O(\kappa)\) exponent window costs \(O_{\rm ls}(\kappa)\) uniformly by the dyadic upper sieve or the prime-list reciprocal sum. Thus the g cost is \(O_{\rm ls}(\kappa^2)\) with no box multiplier. The full a cost outside the factor \(\rho/\sigma\) of (3) is at most
\[
 \sum_a 3^{\omega(a)}\sum_{v\mid a}\frac1{v\varphi(a/v)}
      \le\prod_{Y<p\le Z}\left(1+\frac3p+\frac3{p-1}\right)
                   \ll_{\rm ls}(\rho/\sigma)^6 .
\]
Consequently the normalized price is
\[
 O_{\rm ls}\!\left((1+R)(\rho/\sigma)^7\,
                   \frac{\kappa^2}{\sigma}\rho^{-.95}\right)
      = O_{\rm ls}\big((1+R)\eta^{.04394}\big)
      = O_{\rm ls}(\eta^{.043}).
\]
The calculation uses the two different ends of the true half-band, including the jump in the Dickman factor. It does not estimate a sum of absolute values over all conductors: the pairing on c in (4)–(7) would not survive such a change.
