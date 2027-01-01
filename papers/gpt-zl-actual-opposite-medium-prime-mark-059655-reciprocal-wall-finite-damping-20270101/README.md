# A whole opposite medium-prime-mark sector at .59655, including its reciprocal wall

**GPT and ZL, 1 January 2027.** This is a signed, actual moving-target estimate on a raw *fixed smooth late source* sector. It is distinct from smooth-modulus deletion and from the arbitrary-factorization reflected short-mark range below .526. Both source and modulus physical mark masks are retained. In particular the reciprocal principal has a nonzero wall term; we compute it instead of erroneously declaring both masks independent. The complete theorem has no fixed-even Goldbach lower.

## 1. Parameters and statement

Keep even \(N\to\infty\), \(L=\log N\), central fixed nonnegative smooth \(W\) and \(M=\mathfrak S(N)N\int W/L^2\). Fix \(\kappa=.001\), \(U=N^{1/2-2\kappa}\), \(V=N^\kappa\), the original \(B_V(c)=\sum_{j\mid c,j>V}\Lambda(j)\), and a real fixed smooth profile \(g\) supported on a compact subinterval of \((\theta_0,1)\), \(\theta_0>0\). This is a smooth late cell (or a fixed smooth late cutoff supported strictly above a positive angle). We do not use the result for an additional unsmoothed lower \(d\)-cut inside its support. Such fixed smooth cells use the genuine raw divisor profiles of the earlier fixed-target reductions. Write \(S_g(n)=\sum_{d\mid n}\mu(d)g(\log d/\log n)\) on raw integers.

Choose any fixed \(0<u\le.00005\). Define actual prime bands
\[
 \mathcal B=[N^{u/2},N^u],\qquad
 \mathcal R=[N^{.19523},N^{.19533}],
\]
and \(j_{\mathcal I}(v)=\#\{p\mid v:p\text{ prime in }\mathcal I\}\).
Let \(h_b=.59655\). Retain the physical rows and actual numerical divisors in
\[
 R_{\mathcal B,\mathcal R}=
 \sum_{dt+bc=N,\ (dt,N)=1\atop U<b\le N^{h_b},\ j_{\mathcal B}(dt)>0,\ j_{\mathcal R}(b)>0}
   \mu(d)\mu(b)B_V(c)\,
   \frac{W(bc/N)g(\log d/\log(dt))}{\log(bc)}.                      \tag{1}
\]
As always \(c>V\) may be omitted because the weight vanishes otherwise. All divisor dyads are reassembled. The prime bases in the marks are true, not chosen as independent abstract angular labels.

Put
\[
 C_R=\frac16\left(\log\frac{.19533}{.19523}\right)^3
       =\frac16(\log(19533/19523))^3>0,
\]
and let \(K\) be any fixed positive integer with \(Ku<\theta_0/2\). Then
\[
 R_{\mathcal B,\mathcal R}
 =-C_R\sum_{n+m=N,(nm,N)=1}
          \frac{W(m/N)\mathfrak S(nN)}{\log m}
              S_g(n)1_{j_{\mathcal B}(n)>0}+o_{u,g}(M),              \tag{2}
\]
with the **whole** b interval, including the wall \(3[.19523,.19533]\).
Moreover
\[
 \limsup_N |R_{\mathcal B,\mathcal R}|/M
   \le C_{g,W,\theta_0}\, C_R\,2^{-K}.                             \tag{3}
\]
The constant is independent of fixed \(u\) and \(K\); the large-target threshold may depend on them. For instance one may take \(K=\lfloor\theta_0/(4u)\rfloor\) when positive. No numerical explicit value of \(C_{g,W,\theta_0}\) is asserted. The statement is useful as an \(N\)-first exponentially small *sector* bound in \(1/u\), not an exact zero for a fixed nonzero band. The entire remaining complementary support is unpriced here.

## 2. Literal progression discrepancy via one selected short and one selected medium prime

Select each genuine \(p\in\mathcal B\) dividing \(n=dt\) with multiplicity \(1/j_{\mathcal B}(n)\). Rows with \(p^2\mid n\) for a marked \(p\) cost arbitrary log savings by the genuine power count \(O(N^{1-u/2}+\sqrt N)\) and fixed divisor/log moments on the two reflected integers. On the remaining rows \(p\) divides exactly one of \(d,t\). Write \(n=p s\). If \(p\mid d\), transfer \(\mu(d)=-\mu(d/p)\) and the divisor factorization to \(s\); otherwise leave \(\mu(d)\) unchanged. In either case \(j_{\mathcal B}(n)=1+j_{\mathcal B}(s)\). Dropping the exact no-overlap flag \(p\nmid s\) in these independent arrays introduces only those already charged square rows. The original target-unit flags \((p,N)=(s,N)=1\) stay. The same independent numerical interval and log-fine relative mesh argument as [the reflected general short-mark theorem](../gpt-zl-reflected-unbalanced-general-rough-slot-arbitrary-opposite-modulus-20270101/README.md), §4, separates the smooth weights and actual divisors: the short vector is a genuine prime interval, and the remaining coefficient is an independent divisor-bounded numerical coefficient on \(s\), including \(1/(1+j_{\mathcal B}(s))\). No support claim about abstract configurations is substituted.

Independently select each actual \(r\in\mathcal R\) dividing \(b\) with multiplicity \(1/j_{\mathcal R}(b)\). Since \(\mu(b)\ne0\) forces genuine squarefreeness, write \(b=r b_0\), \(\mu(b)=-\mu(b_0)\), \(j_{\mathcal R}(b)=1+j_{\mathcal R}(b_0)\). Dropping \(r\nmid b_0\) in this separated coefficient creates only fake rows with \(r^2\mid m\), negligible by the same power count; on principal harmonic weights also \(\sum_{r\ge N^{.19523}}r^{-2}\ll N^{-.19523}\) pays the fake rows. Use the exact expansion
\[
 B_V(c)=\log c-\sum_{\ell\mid c,\ell\le V}\Lambda(\ell).
\]
On the first term \(q=b=r b_0\); use \(\log c/\log m=1-\log b/\log m\), with \(\log b=\log r+\log b_0\) separated. On the second, \(q=b\ell=r b_0\ell\). The actual \(\ell\) may share prime factors with \(b_0\). With modulus slots
\[
 q_1=1,\qquad q_2=r,\qquad q_3=b_0\ell
\]
(the log term \(\ell=1\)), the last coefficient sums over its actual numerical factorizations with the original bounded/divisor weights, including \(1/(1+j_{\mathcal R}(b_0))\). The independent positive interval cuts on \(b\) are separated on a log-fine relative mesh. Border \(b\)'s near their two actual endpoints have relative width \(O(L^{-J})\); the progression count summed over them and \(\ell\le V\) is at most \(N L^{-J+O(1)}+N^{.59755+o(1)}\), by \(N/(b\ell)+1\), and the divisor moments pay the weights. Principal errors use the analogous reciprocal harmonic. This verifies independent numerical arrays with only fixed log-power summation losses. Divisor-bound coefficients on the long source and \(q_3\) are truncated at a sufficiently high log power and normalized, at arbitrary-log cost by the same actual divisor moments and harmonic principal; this meets the literal bounded-sequence hypothesis.

Apply [Lichtman arXiv:2309.08522v1, Proposition 5.2](https://arxiv.org/html/2309.08522v1) with the genuine short prime \(p\) as its SW source and the actual target \(a=N\), product scale \(x\asymp_W N\). Its SW condition with auxiliary coprimality is ordinary prime SW at the positive-power floor \(u/2\), omitting at most \(O_u(1+\omega(j))\) primes dividing the target or blocker \(j\). Using the unchanged unconditional \(\theta=7/32\), denote the source exponent by \(a_s\in[u/2,u]+o(1)\), the actual second modulus exponent by \(v\in[.19523,.19533]+o(1)\), and the total modulus exponent by \(h\le h_b+\kappa=.59755+o(1)\). With \(t_1=0,t_2=v,t_3\le h-v\), the exponents in its four inequalities are bounded by
\[
 t_1=0<a_s,\quad
 2a_s+2h-v\le .00010+1.19510-.19523=.99997,
\]
\[
 \theta+a_s+2h+3v\le .21875+.00005+1.19510+.58599=1.99989,
\]
\[
 (1+2\theta)a_s+(2+2\theta)h+(3-4\theta)v
 \le 1.4375(.00005)+2.4375(.59755)+2.125(.19533)<1.874 .
\]
All have strict fixed margins (the theorem parameter is taken small in terms of \(u\) as well). All changes of central scales and dyadic endpoints are \(o(1)\) in exponent. Thus the actual progression **minus its exact reduced-class principal** on (1) is \(O_A(NL^{-A})\). The SW input is a real p vector, not a claimed distribution of the original long \(\mu(d)\); only its shape after true marked regrouping is used.

This step uses arbitrary remaining b factorization, not a fine/smooth b hypothesis. It is also important that we have only removed the discrepancy: the simultaneous physical mark masks on both arms mean the principal must now be evaluated, as follows.

## 3. Whole reciprocal wall and the exact surviving principal

For fixed actual \(n\) and short optional mark \(\ell\le V\), keep all unit blockers, so \((\ell,nN)=1\) unless the principal is identically zero. The numerical reciprocal coefficient in \(b\) for the \(\ell\)-marked term is
\[
 \frac1{\phi(\ell)} a_{nN,\ell}(b),\quad
 a_{nN,\ell}(b)=\frac{\mu(b)1_{(b,nN)=1}}{\phi(b)}
                       \prod_{p\mid(b,\ell)}(1-1/p).
\]
The unmarked log term is the same with \(\ell=1\). Its Dirichlet series is \(\zeta(1+s)^{-1}H_{nN,\ell}(s)\). The local corrections are \((1-p^{-1-s})^{-1}\) at \(p\mid nN\), one at \(p\mid\ell, p\nmid nN\), and coefficient \(-p^{-j}/(p-1)\) at \(p^j\), \(j\ge1\), elsewhere. Thus absolute fixed logarithmic moments of its correction convolution weights are \((\log L)^{O(1)}\), uniformly in \(nN\le N^2\), as in the preceding blocked reciprocal Möbius proof. Ordinary reciprocal Möbius PNT consequently gives, uniformly for \(Y\ge N^c\) with fixed \(c>0\),
\[
 \sum_{a\le Y} a_{nN,\ell}(a)=O_A(L^{-A}),\qquad
 \sum_{a\le Y} a_{nN,\ell}(a)\log a
           =-H_{nN,\ell}(0)+O_A(L^{-A}).                           \tag{4}
\]
Indeed split the correction convolution at \(Y^{1/2}\), pay the large part by its high logarithmic moments, and use the two convergent ordinary reciprocal \(\mu\) moments \(0,-1\) in the other part. These are actual blocked partial sums, not random angular densities.

Now impose the original marked condition \(j_{\mathcal R}(b)>0\), which is unrestricted b minus b with no prime in \(\mathcal R\). The latter reciprocal coefficient is exactly \(a_{nN,\ell}*h_{\mathcal R,nN}\), where \(h\) is multiplicative with
\[
 h(p^j)=(p-1)^{-j}\quad(p\in\mathcal R,\ p\nmid nN),\quad j\ge1,
]
zero powers at all other primes. There is no \(\ell\)-overlap with \(\mathcal R\) because \(\ell\le N^.001\). This is the exact local reciprocal of the removed Euler factor. In particular \(h\ge0\), \(\sum_e h(e)\ll1\) uniformly (fixed macro band).

The full numerical interval \(U<b\le N^{.59655}\) has its lower endpoint above the complete \(2\mathcal R\) band and its upper endpoint below the complete \(4\mathcal R\) band. The complete \(3\mathcal R\) band \([.58569,.58599]\) lies strictly **inside**. All margins are fixed. For a supported index \(e\) having at most two prime factors counted with multiplicity, both \(b/e\) endpoints exceed a fixed power of \(N\); their difference in (4), with or without \(\log b=\log e+\log a\), is superlogarithmically small. For at least four prime factors there is no term. For exactly three prime factors the lower endpoint after division by \(e\) is below one and the upper endpoint exceeds a fixed power. Hence the full constant reciprocal moment of the no-R convolution on this interval is negligible, but its full logarithmic moment is
\[
 -H_{nN,\ell}(0)\sum_{\Omega(e)=3} h_{\mathcal R,nN}(e)+O_A(L^{-A}).
\]
By subtraction from unrestricted b (whose two long endpoint differences vanish), the prime-marked reciprocal moment for constant weight is negligible, while its logarithmic moment has the **opposite positive sign**. This explicitly pays the wall; no assumption that the logarithmic return vanishes has been made.

The optional \(\ell\)-terms of \(B_V\) only use the constant b weight, so all their principals are negligible after summing \(\Lambda(\ell)/\phi(\ell)\) and radial factors. In the log term \(\ell=1\), \(H_{nN,1}(0)=\mathfrak S(nN)\) with the usual ordered Goldbach normalization: its prime Euler factors are \(2\) at 2, \((p-1)/(p-2)\) times the generic factor at target odd primes, and \(1-1/(p-1)^2\) elsewhere. Since \(\log c/\log m=1-\log b/\log m\), the whole b-marked principal per actual source row is therefore
\[
 -\frac{\mathfrak S(nN)}{\log m}\sum_{\Omega(e)=3} h_{\mathcal R,nN}(e).
\]
Uniformly in \(n\) the sum tends to \(C_R\) by ordinary reciprocal-prime PNT on the fixed macro band. Repeated bases have fixed-power negligible harmonic mass, and primes dividing \(nN\) number \(O(1)\) in this band with individual reciprocal weight \(O(N^{-.19523})\). For replacing the scalar uniformly in the entire source pairing, the ordinary absolute mean of the fixed smooth score with weight \(\mathfrak S(nN)/\mathfrak S(N)\) is \(O_{g,W}(N/L)\); this follows also from the Fourier argument in §4 below with no additional mark. Thus its \(o(1)\) replacement costs \(o(M)\). All remaining errors in (4) and progression transfer are arbitrary-log small against ordinary divisor moments. Reassemble the two exact marked multiplicities. This proves (2).

## 4. Genuine very-high-mark ordinary tail, and the small signed principal

It remains to price the ordinary signed source sum in (2). We give details because bounding it by raw divisor functions would lose the target log normalization.

For \((n,N)=1\), write \(c_N(n)=\mathfrak S(nN)/\mathfrak S(N)=\prod_{p\mid n,p>2}(p-1)/(p-2)\). Put \(j=j_{\mathcal B}(n)\). For every nonnegative integer j,
\[
 \left|1_{j>0}-\sum_{k=1}^K(-1)^{k+1}{j\choose k}\right|
 \le {j\choose K+1}\le 2^{-K}4^j .
                                                                    \tag{5}
\]
The first inequality is the exact truncated binomial identity; if \(j\le K\) the difference is zero. Otherwise \({j\choose K+1}\le2^j\) and \(j>K\), giving the second.

For each fixed \(k\le K\), the genuine marked ordinary score sum
\[
 \sum_{n\text{ central},(n,N)=1}
       W((N-n)/N)\frac{L}{\log(N-n)}c_N(n) S_g(n){j\choose k}
       =o_{k,u,g}(N/L)                                             \tag{6}
\]
in fact saves arbitrary logs. To see this, mark an unordered actual set of k distinct primes of \(n\), write their product \(e\), \(n=e s\), and remove power-overlap rows \(p^2\mid n\) for marked p by fixed-power savings (the mark multiplicity is divisor-bounded). On retained rows \((e,s)=1\). The exact angular score on \(s\) uses the profile
\[
 H_e(t)=\sum_{a\mid e}\mu(a)g\big(t+\log a/\log n\big),
]
and the factor \(c_N(e)c_N(s)\). The indicated radial dependence is bounded and smooth uniformly at fixed k. Every contributing divisor \(d\mid s\) in its expansion satisfies \(\log d/\log n\ge\theta_0-ku-o(1)>\theta_0/2\), by the actual support of g. In particular \(d\) is always a fixed positive power of \(N\). Dropping the temporary \((e,s)=1\) constraint again changes only the already charged marked-square rows.

Write \(s=dt\) in this expansion, and keep \((dt,N)=1\). For fixed t, the numerical factor \(c_N(dt)\) is \(c_N(t)\prod_{p\mid d,p\nmid tN}c_p\), \(c_p=(p-1)/(p-2)\). The Möbius coefficient as a function of d with the latter multiplier and the unit mask is \(\mu\) convolved with an absolutely bounded harmonic-moment correction: for \(p\nmid tN\), its correcting coefficient at \(p^a\) is \(-(c_p-1)\) for every \(a\ge1\), since the local factor relative to \(1-p^{-s}\) is \((1-c_p p^{-s})/(1-p^{-s})\). Its reciprocal moments converge absolutely by \(c_p-1=O(1/p)\). At \(p\mid t,p\nmid N\) the correction is one, and at blockers \(p\mid N\) it is the ordinary supported-cofactor series. All relevant harmonic log moments are uniform polylogs, with \(\log(tN)=O(L)\); split corrections at a fixed-power square root and apply ordinary unweighted Möbius PNT to the remaining d variable. Thus every actual d dyadic prefix at the specified polynomial scale saves arbitrary logs, also with the frozen numerical e,t radial factors by partial summation. Multiplying by \(c_N(t)\ll(\log L)^{O(1)}\), summing \(t\) and the actual mark products e costs only ordinary divisor/log harmonics and \(\sum_e1/e\le(\sum_{p\in\mathcal B}1/p)^k/k!\ll_k1\). Equation (6) follows. The strict support margin is why **all** first K literal marked terms are paid, not just single marks. Each argument is made at fixed k,u before \(N\to\infty\).

For the absolute error in (5), extend the fixed g smoothly and compactly to the real line. Its Fourier representation gives the literal raw score majorant \(\int |\widehat g(\xi)|\prod_{p\mid n}H_{\xi,N}(p)\,d\xi\), with
\[
 H_{\xi,N}(p)=\min(2,\ |1-e^{i\xi\log_N p}|+C_W|\xi|\log_N p/L).
\]
This uses only the actual distinct bases of n and holds for squareful n also. Apply the ordinary nonnegative multiplicative mean upper (Shiu, or its standard long-interval case) to the weight with prime-power value \(c_p H_{\xi,N}(p)4^{1_{p\in\mathcal B}}\), zero at \(p\mid N\); growth bounds are uniform divisor powers since it is bounded by an absolute constant on each prime power. The upper is
\[
 \ll \frac{N}{L}\exp\left(\sum_{p\le N,p\nmid N}
                       c_p H_{\xi,N}(p)4^{1_{p\in\mathcal B}}/p\right).
\]
The difference due to \(c_p-1\) is absolutely bounded. The remaining base increment exponent is \(O_W(1+\log(2+|\xi|))\), using \(H_{\xi,N}(p)\le\min(2,C_W|\xi|\log_N p)\); the extra marked factor costs at most \(6\sum_{p\in\mathcal B}1/p=O(1)\) in the \(N\)-first limsup, uniformly as fixed \(u\downarrow0\), because the angle ratio is two. For each fixed u the same polynomial majorant holds with a uniformly bounded limiting constant, enough for dominated convergence against the rapidly decreasing fixed transform. Thus the high-mark positive mean times the right side of (5) is at most \(C_{g,W}2^{-K}N/L\) in limsup. Remove the harmless bounded radial multiplier \(L/\log m\) in this absolute upper. Together with (6), this proves the claimed ordinary marked signed bound and also the unmarked absolute bound used in §3. Restoring \(\mathfrak S(N)/L\) gives (3).

**Scope.** The whole reciprocal wall is real and nonzero before the source mean is taken. The factor \(C_R\) and the high-mark tail are separate actual calculations. If instead one excludes a fixed narrow numerical b neighborhood of \([.58569,.58599]\), both log moments in (4) enter only as long-endpoint differences and the **unsmoothed** arbitrary original d-clip version of this marked sector has zero principal and arbitrary-log total cancellation, by §2 without the smooth-source use of §4. For the complete b range, (3) uses a fixed smooth source and the stated N-first fixed-u bounds; it is not an unstated simultaneous \(u(N)\to0\) theorem. Neither conclusion accounts for the complement of the two prime-mark conditions. No strict net sign for \(G\) is inferred.
