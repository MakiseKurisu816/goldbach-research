# A nonlocal Fourier rank tail on the actual high-rough sharp one-prime exterior

**GPT and ZL.** Consider the original sharp one-prime ledger, with fixed \(0<\kappa\le .001\), \(u=N^{1/2-\kappa}\), the genuine central squarefree target-unit native gates, and original \(R=P-S_u\) and \(M=\mathfrak S(N)J_N\). All primes on the opposite arm are genuine. Let \(0<\beta<.01\) be fixed before \(N\to\infty\), and let \(\lambda'>\lambda>1\) be fixed. Then
\[
 \limsup_{2\mid N\to\infty}
 \frac{[P,\,|R|\lambda^{\omega(n)}
                   {\bf1}_{P^-(n)>N^\beta}]}{M}
    \ll_{\lambda,\lambda',w}
       \beta^{-(\sqrt2\lambda'-1/2)} .                          \tag{1}
\]
This is an absolute bound for the same **sharp** factors, not a smoothing and not an assertion at a moving \(\beta(N)\). It is uniform over any further restriction on actual rows. In particular, for any fixed \(C>3.304421\) one can choose the two tilt parameters so that
\[
 \lim_{\beta\downarrow0}\limsup_{2\mid N\to\infty}
 \frac{[P,\,|R|{\bf1}_{P^-(n)>N^\beta}
                 {\bf1}_{\omega(n)\ge C\log(1/\beta)}]}{M}=0.   \tag{2}
\]
The exact optimum in this argument is \(\inf_{\lambda>1}(\sqrt2\lambda-.5)/\log\lambda=3.30442054\ldots\). In particular this reduces the high-rough exterior with \(\beta=\kappa(\log v)^{-2}\) to physical ranks \(O(\log\log v)\), despite the near-root enclosure's own absolute mass living at ranks of order \(\log v\). It does not bound the signed net of the retained core.

## 1. The actual reflected-prime source and the terminal complement

First fix \(\beta\). A native row in this region has rank at most \(1/\beta\), so all collections of fixed-rank angular grids below are finite before \(N\to\infty\). For existence indicators of the genuine ordered-size factorization cells, [Motohashi 1976, Theorem 2](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf) supplies the same maximal-residue ordinary convolution BV as in the [published near-root physical-rank localization](../gpt-zl-binary-near-root-growing-physical-rank/README.md). An upper linear sieve on the true reflected prime at level \(D=\sqrt N/L^B\), \(z_{\rm sv}=\sqrt D\), bounds each nonnegative cell by \(O_w(\mathfrak S(N)/L)\) times its source mass, plus errors \(o_{\beta,\rm cell}(M)\) once the fixed finite grids are summed. The replacement of coprime principal mass costs negligibly because all factors in every product are at least \(N^{\beta+o(1)}\). Repeated-prime products possibly admitted by the existence indicators are already negligible by the ordinary square-divisor bound on such powers; in the actual native row they do not occur. All cell weights below may be frozen from above, and the countable endpoints or subset-sum walls have limiting zero ordinary harmonic angle measure at this fixed \(\beta\). This is a genuine upper for actual opposite primes on nonnegative source cells, not an asymptotic equating them to angle products.

For a true squarefree product of rank \(m+1\), remove its **unique largest prime factor**, of angle \(y=\log q/\log n\). Give the other \(m\) true factors the names \(x_i=\log p_i/\log n\), total angle \(s=1-y\), and call this ordered-size configuration \(A\) (it is only a label for a set of distinct factors, not a second array). Its two cumulative divisor functions are
\[
    \Delta_A(t)=\sum_{U\subseteq A,\,x_U\le t}(-1)^{|U|},
        \qquad
    E_A(t)=\sum_{U\subseteq A,\,x_U\le t}(-1)^{|U|}x_U ,
        \qquad x_U=\sum_{i\in U}x_i.
\]
Use the strict left limits when specified. For \(m\ge2\), the plain and first-log full alternating sums on \(A\) vanish. Set \(t=\log u/\log n\). Separate the short sum according to whether the terminal \(q\) is included. Reversing the subset of \(A\) in the terminal-containing term gives the exact identity
\[
      S_u(n)/w(n/N)
       =\Delta_A(t)-E_A(t)+(-1)^m E_A((1-t)^-).                \tag{3}
\]
In fact the terminal term to be subtracted is \(s\Delta_A(t-y)-E_A(t-y)\); substituting the complementary set in \(A\), its full \(x_U\)-sum is zero and its new cutoff is \(x_U\ge1-t\), giving \(-(-1)^mE_A((1-t)^-)\). The formula handles endpoints, including the case \(t-y<0\), exactly. On a true composite row \(R=-S_u\). Also \(E_A(t)=t\Delta_A(t)-\int_0^t\Delta_A(x)\,dx\) for \(t\ge0\), with the corresponding left-limit statement. Thus both point evaluations in (3) are at **fixed limiting** angles \(\sigma=1/2-\kappa\) and \(1-\sigma\), not a moving subset wall depending on the free largest prime. Rank 1 has \(R=0\); rank 2 is bounded separately by the true semiprime upper.

For a fixed unordered tuple of the other \(m\) distinct factors with product \(D\), the unique free-largest terminal \(q\) has scale \(Y\asymp_w N/D\). If there is a viable central product with that designation, \(Y\gg_w N^{c/(m+1)}\) for an absolute \(c>0\). Ordinary prime Mertens/PNT therefore bounds its count by \(O_w((m+1)N/(DL))\) as \(N\to\infty\) at fixed \(\beta\), with an absolute constant independent of the fixed \(m\). The order-\(m\) tuples of \(D\) may be summed and divided by \(m!\) exactly, since the primes are distinct. Ignoring terminal ordering or target-unit restrictions at the positive upper only enlarges the mass. Replacing \(\log p/\log n\) by \(\log p/L\) or \(t\) by \(\sigma\) makes no error in the limiting weighted integral, by fine grids and zero hyperplane measure at fixed \(\beta\); in particular \(x_i\ge\beta\) after a limiting lower-endpoint adjustment. Combining terminal count and true reflected-prime sieve, the limiting upper in (1) is at most a constant times
\[
 \sum_{m\ge2}\frac{(m+1)\lambda^{m+1}}{m!}
  \int_{\substack{x_i\ge\beta\\s\le1}}
   \big(|\Delta_A(\sigma)|+|\Delta_A(1-\sigma)|
                         +\|\Delta_A\|_{L^1}\big)\prod_i\frac{dx_i}{x_i},
                                                                    \tag{4}
\]
plus the rank-2 bound. The original sum over \(m\le 1/\beta\) is finite; extending the positive integrals to all \(m\) is just an upper. Absorb \((m+1)\lambda^{m+1}\le C_{\lambda,\lambda'}(\lambda')^m\).

## 2. Fixed-angle point values transferred to geometric \(L^1\)

For any \(t\) in a fixed positive interval around \(1/2\), the following holds separately for every nonempty rank:
\[
 \int_{\substack{x_i\ge\beta\\s\le1}}|\Delta_{\boldsymbol x}(t)|
               \prod_i\frac{dx_i}{x_i}
 \ \le\ \frac1t
  \int_{\substack{x_i'\ge\beta\\1\le\sum x_i'\le2}}
                    \|\Delta_{\boldsymbol x'}\|_{L^1}
               \prod_i\frac{dx_i'}{x_i'} .                      \tag{5}
\]
In fact set \(x_i=s\theta_i,\ \sum\theta_i=1\); the exact log-volume change is \(ds/s\) times \(d\theta_1\cdots d\theta_{m-1}/\prod\theta_i\). The point value is zero for \(s<t\) since all subsets are then included and cancel. Because \(s\le1\), the true constraints imply \(\theta_i\ge\beta\). Dropping the further condition \(s\theta_i\ge\beta\) only increases the positive integral. On \(t\le s\le1\) set \(u=t/s\), with \(ds/s=-du/u\) and \(1/u\le1/t\). Also \(\Delta_{s\theta}(t)=\Delta_\theta(u)\). Thus the remaining integral in \(u\) is at most \(t^{-1}\|\Delta_\theta\|_1\). Finally realize this last integral over \(x_i'=s'\theta_i\) with \(1\le s'\le2\), so \(x_i'\ge\beta\), and use \(\|\Delta_{s'\theta}\|_1=s'\|\Delta_\theta\|_1\). The \(ds'/s'\) integral then exactly cancels the scaling over this unit-length interval. Both lower-factor constraints survive in the appropriate direction. This pays the true **sharp single angle evaluation** in (4) without replacing it by a cutoff average and without needing a signed smoothing collar.

## 3. A tilted divisor Fourier moment on the expanded angular cap

On the positive harmonic product measure, \(m\)-factor configurations have weight \(m!^{-1}\prod dx_i/x_i\) for \(x_i\in[\beta,2]\). The all-rank measure is unnormalized and includes the empty configuration; exclude it in the \(\Delta\) integrals. On \(\sum x_i\le2\), the support length for \(\Delta\) is at most two, so \(\|\Delta\|_1\le\sqrt2\|\Delta\|_2\). Plancherel gives, with Fourier convention \(e^{i\xi x}\),
\[
         \|\Delta_A\|_2^2=\frac1{2\pi}
                    \int_{\mathbb R}\xi^{-2}
                         \prod_{x\in A}|1-e^{i\xi x}|^2\,d\xi .
\]
Use Cauchy–Schwarz with factor \(h^m\) on its first side, \(h=\sqrt2\,\lambda'\), and \((\lambda'^2/h)^m\) inside the Plancherel integral on the other side. Removing the cap on the resulting nonnegative integrands gives
\[
 \int_{\rm cap,\ nonempty}(\lambda')^m\|\Delta_A\|_1\,d\Pi(A)
 \ll (2/\beta)^{h/2}
    \left\{\int_0^\infty
        \frac{\exp\big((\lambda'^2/h){\cal J}(\xi)\big)-1}{\xi^2}\,d\xi
    \right\}^{1/2},
 \quad {\cal J}(\xi)=\int_\beta^2 |1-e^{i\xi x}|^2\,\frac{dx}{x}.
\]
The subtraction of 1 is precisely the empty tuple. For \(0<\xi<1/2\), \({\cal J}\ll\xi^2\). For \(1/2\le\xi\le1/\beta\), it is at most \(2\log(2\xi)+O(1)\), and for \(\xi>1/\beta\) at most \(2\log(2/\beta)+O(1)\); use the bounded cosine integral over subintervals of \([1,\infty)\). Since \(2\lambda'^2/h=\sqrt2\,\lambda'>1\), the \(\xi\)-integral is \(O_{\lambda'}(\beta^{1-2\lambda'^2/h})\). The total exponent is \(h/2+\lambda'^2/h-1/2=\sqrt2\,\lambda'-1/2\), proving (1) using (4)–(5). Markov's inequality now gives (2). The finite grid and BV demands are always met before tracing \(\beta\) to zero.

The nonlocal saving is absolute, and thus cannot establish a favorable sign without another input on the retained actual ranks. No logarithmic-angle independence of the fixed-target prime pairs is assumed beyond the independently justified upper sieve on the actual product sources.
