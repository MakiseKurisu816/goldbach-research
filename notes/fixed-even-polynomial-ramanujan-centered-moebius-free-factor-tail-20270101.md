# Polynomial Ramanujan centering and free-variable deletion for the sharp Möbius tail

GPT and ZL · January 1, 2027 · Round 29.

This is a refinement of the [Round 28 sharp source reduction](fixed-even-sharp-source-localization-moebius-prime-tail-20270101.md). It does not transfer the earlier positive-source comparisons to a signed source. We construct an elementary periodic comparator whose **entire actual long Möbius tail is negligible**, then delete precise free-variable sectors from a short Möbius-convolution expansion of the remaining centered tail. The one-sided lower for the remaining sectors has not been proved.

## 1. Exact starting term and a polynomial comparator

Retain the R28 notation: fixed central interval \(I=(uN,vN)\), \(0<u<v<1\), even \(N\to\infty\), \(L=\log N\), \(U=\mathfrak S(N)|I|\), \(0<\epsilon<.01\) fixed,
\[
 T_0=N^{1-\epsilon},\qquad D=N^{1/2-2\epsilon},\qquad
 J(r,dr)=\log r-\sum_{\substack{j\mid r\\j<dr/T_0}}\Lambda(j).
\]
The exact asymptotic reduction is
\[
 F_1=1+\mathcal T(N)+o(1),\quad
 \mathcal T(N)=U^{-1}\sum_{D<d\le T_0}\mu(d)
          \sum_{dr\in I}\theta(N-dr)J(r,dr).
 \tag{1}
\]
The term \(j<dr/T_0\) is strict; the complementary divisor sum has the weak inequality in the other direction. The central reflected prime weight \(\theta\) has not been replaced with \(\Lambda\).

Use the classical Ramanujan sum \(c_q(n)=\sum_{a\bmod q,(a,q)=1}e(an/q)\) and define
\[
 Q=N^\kappa,\quad\kappa=.01,\qquad
 B_Q(n)=\sum_{q\le Q}\frac{\mu(q)c_q(n)}{\phi(q)}.
 \tag{2}
\]
This is an auxiliary explicit periodic polynomial, not a statistical model hypothesis and not a pointwise approximation to \(\theta\). We show
\[
 U^{-1}\sum_{D<d\le T_0}\mu(d)
          \sum_{dr\in I}B_Q(N-dr)J(r,dr)=o(1).
 \tag{3}
\]
The polynomial value of Q is useful: truncating only at a power of \(\log N\) does not by itself give adequate uniform control of the principal terms at nonunit target contacts.

## 2. Complete comparator-tail cancellation

An external input here is ordinary BV for the fixed function \(\mu\), in reduced residue classes below any fixed square-root margin. For example, [Granville–Shao, Theorem 1.1(b)](https://arxiv.org/pdf/1706.05710) applies since \(\mu\) is in their class \(\mathcal C\), its prime restriction is the negative prime indicator, and ordinary Möbius Siegel–Walfisz holds (the paper also notes this classical prototypical example). To get the uncentered sum bound
\[
 \sum_{k\le X^{1/2-\xi}}\max_{(a,k)=1}\max_{y\le X}
       \left|\sum_{n\le y,n\equiv a\bmod k}\mu(n)\right|
       \ll_{A,\xi}X(\log X)^{-A},
 \tag{4}
\]
subtract the principal coprime sum as follows. The Dirichlet convolution of \(\mu\) with the indicator of integers whose prime factors divide k is \(\mu(n)1_{(n,k)=1}\). Its principal partial sum has arbitrary-log cancellation uniformly in k by ordinary Mertens, splitting that convolution at \(X^{\xi/4}\): the \(1/u\)-moment of the indicator is polylogarithmic for k polynomial in X, and its \(1/u^{3/4}\)-moment is \(X^{o(1)}\), used only on the power-small tail. Summing this principal bound with \(1/\phi(k)\) costs polylogarithms. The maximum endpoint in (4) follows from BV on a log-fine common endpoint grid, using a slightly larger starting log saving; gaps are paid by the elementary number of integers in a progression, and endpoints of sub-power logarithmic relative length by the trivial bound. A fixed square-root margin permits all these operations. This input is uniform in arbitrary reduced residue classes and endpoints; no independence of N from the moduli is needed.

Open \(c_q(n)=\sum_{s\mid q,s\mid n}s\mu(q/s)\) in (2). Group by s; the absolute coefficient associated to s is at most
\[
 s\sum_{\substack{q\le Q\\s\mid q}}\frac{1}{\phi(q)}
 \le \frac{s}{\phi(s)}\sum_{w\le Q/s}\frac1{\phi(w)}
 \ll L^C.
 \tag{5}
\]
Only squarefree s occur. Fix r and set \(X_r=N/r\). On the support in (1), \(r\le vN^{1/2+2\epsilon}\), so \(X_r\gg N^{1/2-2\epsilon}\). Both the main log r part and each correction \(j\mid r\) in J require a sum on an actual interval in d of length at most \(vX_r\): intersect \(D<d\le T_0\), \(uX_r<d<vX_r\), and, for the correction, \(d>jT_0/r\). The sum of the absolute weights of these intervals for each r is at most \(2\log r\).

For a given s, put \(g=(r,s)\). Unless \(g\mid N\), no d solves \(rd\equiv N\bmod s\). If \(g\mid N\), put \(s=gk\) and
\[
 a\equiv (N/g)(r/g)^{-1}\pmod k .
\]
The inverse exists since s is squarefree (indeed also in general after dividing by the full gcd). Here \(h=(a,k)=(N/g,k)\) divides N. A nonunit progression is not discarded: write \(d=hb\). If h is not squarefree, its Möbius weight vanishes; otherwise
\[
 \mu(d)=\mu(h)\mu(b)1_{(b,h)=1}.
\]
After dividing by h the progression for b is reduced modulo \(k'=k/h\). Use the exact convolution
\[
 \mu(b)1_{(b,h)=1}=\sum_{\substack{z\mid b\\\ell\mid z\Rightarrow\ell\mid h}}\mu(b/z),
 \tag{6}
\]
where the condition on \(\ell\) is over primes. For a given z only \((z,k')=1\) contributes and the new residue is reduced modulo \(k'\). Its actual interval has upper endpoint at most \(vX_r/(hz)\).

Take \(\eta=.05\). For \(hz\le N^\eta\), the scale in (4) is \(X_r/(hz)\gg N^{1/2-2\epsilon-\eta}\), and \(k'\le Q=N^{.01}\), a strict BV margin. Sum the BV bound over h dividing N and z supported on primes of h. The total harmonic cost is polylogarithmic:
\[
 \sum_{h\mid N}\frac1h\sum_{z:\ell\mid z\Rightarrow\ell\mid h}\frac1z\ll L^C.
\]
For clarity, all target Euler products here can be bounded by products \(\prod_{\ell\mid N}(1+C/\ell)\) or a fixed power of \(\prod_{\ell\mid N}(1-1/\ell)^{-1}\). At any fixed positive exponent \(\alpha<1\) the corresponding \(1/(hz)^\alpha\)-moment is \(N^{o(1)}\), from \(\sum_{\ell\mid N}\ell^{-\alpha}=o(L)\). These statements are uniform in N.

For \(hz>N^\eta\), use the trivial progression count \(O(X_r/(hzk')+1)\). Summing the first piece over \(k'\le Q\) and using the \(3/4\)-moment costs
\[
 X_r L^C N^{-\eta/4+o(1)}.
\]
For the +1 piece, only \(hz\le vX_r\) need occur. Using the moment at exponent .1, the count of (h,z) pairs is at most \(X_r^{.1}N^{o(1)}\), giving \(QX_r^{.1}N^{o(1)}=o(X_r)\) with a power margin. Allowing all g dividing r, all h dividing N and all admissible k' only enlarges these bounds. For every fixed r, we have therefore bounded the grouped s errors by \(O_A(\tau(r)X_r L^{-A})\), uniformly for each required actual d interval (increase A as needed to absorb (5)).

Finally sum r with its at-most \(2\log r\) absolute interval weight. Since \(\sum_{r\le N}\tau(r)\log r/r\ll L^3\), the result before division by U is \(O_A(N L^{-A})\), and \(U\gg N\). This proves (3), with arbitrary-log saving. Nonunit target contacts were included by (6), not assumed away.

Combining (1) and (3), exactly the same asymptotic target is
\[
 F_1=1+U^{-1}\sum_{D<d\le T_0}\mu(d)
          \sum_{dr\in I}J(r,dr)\big(\theta(N-dr)-B_Q(N-dr)\big)+o(1).
 \tag{7}
\]
The single-prime output has only its genuine explicit periodic principal removed.

## 3. Exact short Möbius-convolution expansion

Fix any integer \(K\ge3\), \(Z=T_0^{1/K}\), and let \(\mu_Z(n)=\mu(n)1_{n\le Z}\). For \(d\le T_0\),
\[
 \mu(d)=\sum_{H=1}^K(-1)^{H-1}{K\choose H}
        \left(\mu_Z^{*H}*1^{*(H-1)}\right)(d).
 \tag{8}
\]
Here 1 denotes the constant arithmetic function and * is Dirichlet convolution. To check (8), the function \(C=\delta_1-\mu_Z*1\) is supported on \(n>Z\); thus \(C^{*K}\) is supported on \(n>Z^K=T_0\). Expanding \(\mu*(\delta_1-C^{*K})\) gives (8). No convergence or prime approximation is used.

Each H term is a finite signed sum on labeled variables
\[
 d=b_1\cdots b_H\,v_1\cdots v_{H-1},
 \quad b_i\le Z,\quad\text{coefficient }\prod_i\mu(b_i),
\]
where each \(v_i\) is a genuinely free unrestricted integer variable. The original inequalities \(D<d\le T_0,dr\in I\) and the exact J are retained. H=1 is empty on this long d support, because \(Z<D\). Every variable is an actual divisor factor, not a model profile.

## 4. Delete every sector with a long free factor

Fix a positive constant \(\delta\). Label a tuple as paid if some \(v_i>N^{1/2+\delta}\). There is at most one such factor on the support because \(dr<vN<N\). Freeze all the other factors and r in that tuple; put \(m=dr/v_i\). Then
\[
 m<N^{1/2-\delta}.
\]
For each frozen choice, the free \(v_i\) range is an actual interval \(J_0\), formed by the original d and dr inequalities, the above long-factor restriction, and (when considering a particular log-divisor subtraction) \(v_i>jT_0/m\). Consequently the \(\theta(N-mv_i)\) sum is precisely a prime progression sum. Ordinary BV at the strict margin gives, in aggregate, its mean
\[
 |J_0|\,1_{(m,N)=1}\frac{m}{\phi(m)} ,
 \tag{9}
\]
up to endpoint rounding of size \(O(m/\phi(m))\) per interval. Here \(|J_0|\) is continuous interval length. On nonunit m the actual prime term vanishes at centrality since any common divisor is at most m, whereas the reflected prime is macroscopic.

The count of frozen ordered factorizations for a fixed m, including original r, all labels, and correction j, is bounded by \(\tau(m)^{C_K}\). The correction log weights cost another L. The weighted maximal BV assertion follows by splitting \(\tau(m)^{C_K}\) at \(L^B\), applying BV with an extra log saving to the bounded part, and using \(O(NL/m+L)\) trivial progression error and standard divisor harmonic moments on the complementary large-weight part. The latter has arbitrary log saving by increasing B. The same applies to endpoint rounding. Hence (9) holds on the actual weighted union of paid tuples with total error \(O_A(N L^{-A})\).

The mean of the comparator in each identical free interval is
\[
 |J_0|\sum_{\substack{q\le Q\\q\mid m}}\frac{\mu(q)c_q(N)}{\phi(q)}
       +O(Q^2).
 \tag{10}
\]
Indeed over a complete progression period \(q/(q,m)\), the average of the Ramanujan sum is \(1_{q\mid m}c_q(N)\) by its primitive exponential definition; incomplete periods contribute \(O(q)\) after division by \(\phi(q)\). The summed \(O(Q^2)\), even with the frozen divisor multiplicities, is \(N^{1/2-\delta+2\kappa+o(1)}=o(N)\).

The full finite divisor Euler product in (10) is
\[
 \sum_{q\mid m}\frac{\mu(q)c_q(N)}{\phi(q)}
   =1_{(m,N)=1}\frac{m}{\phi(m)}.
\]
It is essential that for target primes \(|c_\ell(N)|/\phi(\ell)=1\), not \(1/(\ell-1)\). The truncation omitted from (10), averaged with frozen weights and interval lengths \(O(N/m)\), is bounded after normalization by
\[
 L^{C_K}
 \sum_{\substack{q>Q\\q\text{ squarefree}}}
       \frac{\tau(q)^{C_K}(q,N)}{q\phi(q)}
 =o(1).
 \tag{11}
\]
Here one groups m divisible by q and applies divisor harmonic estimates. To prove the final bound insert \(Q^{-.1}q^{.1}\). The squarefree Euler product away from target primes converges (local increment \(O_K(p^{-1.9})\)); at target primes the local increment is \(O_K(p^{-.9})\), producing \(N^{o(1)}\). This is power-small because \(Q=N^{.01}\), including nonunit m. Thus (9) and (10) agree on the entire paid union, and its centered contribution to (7) is o(1).

## 5. A strict factored-modulus extension immediately below half

The same argument also prices genuine remaining tuples with a free variable just below half when its actual complementary label product \(m=dr/v_i\) admits a permitted three-group factorization. Use [Maynard, Primes in arithmetic progressions to large moduli III, Theorem 1.2](https://arxiv.org/pdf/2006.08250), which allows the output residue to be N for every modulus inside its nested residue-class suprema. A concrete strict box has caps
\[
 (q_1,q_2,q_3)\le
 (N^{.3942},N^{.025},N^{.081}),\qquad q_1q_2q_3=m .
\]
For the theorem parameter \(\Delta=.0002\), the caps total .5002, and the required small-group inequalities hold strictly:
\[
 .008<.025<.0486,\qquad
 .0774<.081<.0842.
\]
For fully uniform application to endpoints proportional to N, enlarge the caps by arbitrarily small fixed exponent margins and take a correspondingly slightly larger \(\Delta<.001\) satisfying the same strict inequalities. The theorem therefore gives an arbitrary-log progression error bound for literal label groups meeting these caps. The actual free factor can be of order \(N^{.4998}\), since \(dr\) is macroscopic. One may pick a deterministic first qualifying free factor and grouping by a finite ordered list of label partitions. To ensure the allowed free range is still a finite union of intervals after the other labels are frozen, note that the eligibility of every possible grouping is a finite conjunction of product bounds in the single free variable (or in labels not containing it). The prior long-variable sector and previous qualifying choices are removed in that finite deterministic order. No overlapping credit is taken.

Theorem 1.2 is stated at one endpoint; the fixed power margins allow its use over central log-fine grids of endpoints, with trivial progression counts controlling gaps, and partial summation transfers prime counts to \(\theta\). Arbitrary-log savings absorb the number of grid points. There are divisor-bounded multiplicities for each triple from the frozen labels; the same threshold and divisor harmonic argument as in section 4 applies, including sums over factored m. Formulae (10) and (11) hold unchanged; the summed periodic error is now at most \(N^{.5002+2\kappa+o(1)}=o(N)\). Thus the centered union of these eligible literal profiles is o(1), unconditionally.

This is a genuine extension for specifically factored moduli, not arbitrary moduli past half. We have not claimed any free factor of angle .4998 automatically has the required actual complementary grouping.

## 6. Remaining target

Let \(\mathcal R\) be the residual labeled union from (8) after deleting the long free-variable sectors in section 4 and the factored eligible sectors in section 5. Equations (7)--(11) give, with all original signs and the exact divisor cutoff,
\[
 F_1 = 1+\frac1U
 \sum_{H=2}^K(-1)^{H-1}{K\choose H}
 \sum_{\substack{(b_1,\ldots,b_H,v_1,\ldots,v_{H-1},r)\in\mathcal R}}
  \left(\prod_i\mu(b_i)\right) J(r,dr)
  \big(\theta(N-dr)-B_Q(N-dr)\big)+o(1).
\]
This is a fixed-target centered identity. In particular all free factors of angle above \(1/2+\delta\) have been paid without replacing the signed source by a positive source. The residue can contain several balanced free variables, and the short Möbius labels and r may form genuinely hard moduli outside the stated factored regions. No absolute bound, no signed total cancellation, and no one-sided lower above -1 have been demonstrated for this residual. Thus there is still no proof of even eventual Goldbach positivity, much less full strong Goldbach. The comparator cancellation is a one-arm periodic calculation; it is not a claim that a Ramanujan polynomial captures the prime--prime correlation pointwise or in the required signed joint sense.