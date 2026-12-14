# An exact incidence budget on the separated half-divisor cone

Continue [the positive complete-row estimate](selberg-positive-rows.md) (PR) with its notation and the **same** JL mask. We treat all factor counts together on a specified angular sector, without imposing any lower bound on the smallest prime factor. One separate result below exhibits a whole incident family with strictly negative net contribution. Nothing here permits adding overlapping families or bounding the full Goldbach remainder by the positive contribution alone.

## 1. Statement and the finite rank mechanism

For a list \(\mathbf x=(x_1,\ldots,x_r)\), \(x_j>0,\ \sum x_j=1,\ r\ge2\), write \(x_S=\sum_{j\in S}x_j\). Call it separated if no \(x_S\) belongs to \([.48,.52]\). On the separated set put
\[
 a_2(\mathbf x)=\sum_{x_S<.48}(-1)^{|S|}V_2(S),\qquad
 a_3(\mathbf x)=-\sum_{x_S<.48}(-1)^{|S|}V_3(S),                      \tag{1}
\]
where \(V_i\) are exactly PR (4). Remove the joint zero set \(a_2=a_3=0\). Let \(\mathcal E\) be any fixed permutation-invariant semialgebraic selection on each of these open simplices, intersected with this separated, nonzero set. This allows signs, equality cases, and extra fixed angular boxes. Write
\[
  d\mu=\frac{dx_1\cdots dx_{r-1}}{r!\prod_{j=1}^r x_j}
\]
and sum integrals over these ranks. On the actual integers let Z indicate **squarefree composites m coprime to N** with list \((\log_m p)_{p\mid m}\) in \(\mathcal E\); set \(A_i^\circ(m)=Z(m)a_i((\log_m p)_{p\mid m})\), zero off Z. Thus all angular decisions use endpoint logarithms, not a limiting rule at a boundary. The divisor tests themselves use the original \(\log_N\).

With \(\mathcal K,B,w,[\,\cdot,\cdot\,],P\) of PR (1), put
\[
    \mathcal I(\mathcal E)=
        \sum_{m+n=N}w(m/N)1_{Z(m)+Z(n)>0}\mathcal K(m,n).
\]
In the order of limits of PR, the signed budget is
\[
 \boxed{\displaystyle
 \mathcal I(\mathcal E)=-2B\int_{\mathcal E} a_3\,d\mu
       +[A_3^\circ-A_2^\circ,P]+[A_2^\circ,A_3^\circ]
                         +\big(O(h^2)+o_h(1)\big)B .}                 \tag{2}
\]
It does not estimate the two displayed measurements separately by a conjectured density. In particular for the full cone
\[
      \mathcal E_+=\{\mathbf x\text{ separated}:a_2\le a_3<0\},
\qquad
 \liminf_{h\downarrow0}\liminf_{2\mid N\to\infty}
      \mathcal I(\mathcal E_+)/B
          \ \ge\ 2\int_{\mathcal E_+}(-a_3)\,d\mu>1.3\cdot10^{-13}.    \tag{3}
\]
The final strict lower bound follows already by integrating the PR (2) box on the simplex, not by adding a second copy of its integer count. Both unevaluated terms have favorable sign in (3).

Here is why there is no tail in rank for this test. Every coordinate \(x_p\le .04\) is a free switch in the family \(x_S<.48\): a single toggle cannot jump across the whole forbidden interval. Thus for a monomial in PR (4) to survive (1) it must contain **every** such coordinate. There are at most three marked positions, and each occurring variable has degree at least two in every expanded monomial in which it occurs. More than three free positions therefore force both entries to vanish identically. There are at most 24 coordinates strictly above .04. In particular the nonzero set has
\[
         r\le27,\qquad |a_i|\ll\prod_{x_p\le .04}x_p^2
                                     \ll\prod_p x_p^2 .              \tag{4}
\]
The implicit constants are absolute; the second uses the bound on the other coordinates. The integrals in (2) exist absolutely. The same bound holds for the derivative if **all** inputs to the polynomials, but not the membership in the family of subsets, are scaled by a common \(v\in[.99,1]\) and differentiation is with respect to v.

With scale factor \(\nu m=1+O(1/L)\), every low subset in (1) has exponent \(<.48\) in base N and every other subset has exponent \(>.519\) for sufficiently large N. For \(h<.001\), the first list is below the u transition and has no cutoff in \(F_{i,h}\); the second is above both the u and v transitions of JL, and
\(.519+.5-.001/4>1.010\).
Thus, in both directions, \(\Psi=u\otimes u\) exactly whenever Z holds at one end. By PR (4) and the last assertion of (4),
\[
                    ZL_i=A_i^\circ+O(G_\pi/L)                     \tag{5}
\]
on the weight support, where \(L_i=R_i^*-H_i\) as in PR and \(G_\pi\) may use either logarithm on this marked support. The comparison with \(G_\pi\) uses \(\sin(\pi x/2)\ge x\) on \([0,1]\), and \(r\le27\).

## 2. Complete-row test against the low lcm

Set \(D_i=Z(H_i-T_i)\). Then
\[
  [D_i,L_j]=\big(b_j d_i(h)+o_h(1)\big)B,\qquad
  d_i(h)=-\int_{\mathcal E}a_i\,d\mu+O(h^2),                         \tag{6}
\]
with the same \(b_2=2,\ b_3=O(h^5)\) as in PR. We provide details because the selected endpoint need not have all prime factors above any fixed power, and the phase on its largest prime need not separate from the others.

First replace \(1_{m\equiv N\bmod k}\) by \(1_{(m,k)=1}/\varphi(k)\) against \(w(m/N)D_i(m)\) for \(k\le N^{.5-h/8},\ (k,N)=1\). At fixed h the weight is bounded by a fixed constant using (4) and the rank bound, and the same truncation of \(\tau(k)^2\) as in PR §3 reduces to arbitrary logarithmic savings in the sum over k of absolute discrepancies. Write \(m=p b\) with p its unique largest prime. On this support
\[
       p\gg N^{1/27},\qquad p\le N^{1-h},\qquad b\ge N^h/4.          \tag{7}
\]
Indeed if \(p>N^{1-h}\), the divisors not using p are too small to contribute to H, and those using p are outside its support; the composite m cannot be one of the allowed T columns either. The lower bound follows by the maximum coordinate. Use dyads \(p\asymp U,\ b\asymp V\), \(UV\asymp N\).

For each fixed b, all angular decisions at \(x_j=(\log p_j)/\log(pb)\) have bounded variation in p, uniformly at fixed h. After clearing the positive denominator every polynomial test has bounded degree in \(\log p\), including any equality test; an identically zero polynomial causes no problem. There are only finitely many tests since \(r\le27\). The cuts on subset sums, the rank conditions, the inequality \(p>P^+b\) and the ratio support obey the same bound. The analytic weights contributing to \(H_i,T_i\) have bounded variation at fixed h by smoothness and the bound on the number of subsets; w contributes its ordinary variation. Keep \(p\nmid N\) as a common prime restriction. Consequently the resulting coefficient has supremum plus variation \(O_{h,\mathcal E,w}(1)\) along the primes for each b. There is **no** hypothesis that this variation separates multiplicatively in b.

For conductor \(q\le L^C\), apply Siegel–Walfisz and partial summation for every b at fixed k, losing \(O(L)\) possible primes of kN, and sum as in JL §5. For \(q\asymp Q>L^C,\ k=qt\), keep \((p,t)=(b,t)=1\) as separate tests. Write each b-dependent prime weight as a sum of prefix indicators with total absolute coefficient bounded by its supremum plus variation. Resolve the prefixes into disjoint dyadic tree blocks in index order on the fixed prime list, with at most one block at each level for each prefix. For each level, if \(c_{J,b}\) is the resulting coefficient on block J, then
\[
          \sum_J\sum_{b\asymp V}|c_{J,b}|^2
                 \le \sum_{b\asymp V}\Big(\sum_J |c_{J,b}|\Big)^2
                 \ll_{h,\mathcal E,w} V .
\]
The blocks of one level are disjoint so the corresponding prime squared norm summed over J is at most \(O(U)\). Cauchy over blocks and primitive characters together, followed by the multiplicative large sieve on each block (using length \(O(U)\) on the prime side), gives the same
\[
             L^{O(1)}\left(N/Q+N/\sqrt{\min(U,V)}+\sqrt N Q\right)
\]
as in JL §5, after the \(O(L)\) levels and the \(\sum_t1/\varphi(t)\) harmonic cost. By (7) and the fixed gap in \(k\le N^{.5-h/8}\) this has the required saving on choosing C. This proves the replacement.

We next retain the principal unit rather than removing it by an absolute sum over k. For each marked m, the same three-variable product as in JL §4 gives **uniformly**
\[
 \sum_{(k,Nm)=1}\frac{A_j(k)}{\varphi(k)}(1-u(\nu k))
       =\frac{\mathfrak S(Nm)}{L}\big(b_j+o_h(1)\big).                \tag{8}
\]
Here the base for all logarithms remains N. Indeed \(Nm\le N^2\), so the additional local error bound
\(O(L^{-1/2}\sum_{p\mid Nm}(\log p)/p)=o(1)\) for the frequencies up to \(\sqrt L\) is uniform, by splitting at \(L^2\); the large-frequency bound is unchanged. Since \(2\mid N\) and the marked m is coprime to N,
\[
           \frac{\mathfrak S(Nm)}{\mathfrak S(N)}
            =\prod_{p\mid m}\frac{p-1}{p-2}\le 2^{27}.             \tag{9}
\]
This ratio tends uniformly to one on any fixed minimum-exponent truncation.

For the remaining real average a single small factor suffices to pay for every deleted tail. With \(x_{\min}=\min x_j\), one has \(|D_i|\ll x_{\min}^2\) uniformly. In fact \(R_i^*\) on the marked support pairs the two binary choices of whether the smallest prime divides d and e, respectively, into mixed differences of step \(\nu p_{\min}\). All mixed derivatives of order \((1,1)\) of \(F_{i,h}\) are bounded independently of h because its vanishing power is at least four. The rank bound, (4)–(5) and the factor \(x_{\min}^2\) in each T give the assertion. On \(u_0/2<x_{\min}\le u_0\) the normalized absolute mass
\[
         \frac LN\sum_{m}w(m/N)|D_i(m)|
                    \ll u_0^2(1+|\log u_0|)^{26}                    \tag{10}
\]
is understood here with the sum restricted to this band. Indeed sum the largest prime last at cost \(O(N/(b L))\) by its lower exponent in (7); the other primes all have \(\nu p\ge u_0/4\) and their reciprocal sums are \(O(1+|\log u_0|)\), also when \(u_0 L\) is bounded. This works uniformly over all nonempty dyadic bands. The analogous simplex estimate follows by using a largest coordinate as the dependent coordinate. Thus (8)–(9) can be averaged, removing the factor in (9) after first keeping \(x_{\min}\) fixed away from zero.

On \(x_{\min}\ge\gamma>0\) fixed, evaluate the weighted m count by the prime number theorem as in PR §3, then send \(\gamma\downarrow0\) using (10). The limit of \(L\sum w(m/N)D_i(m)/(NI)\) is the integral \(d_i(h)\) of the simplex version of \(H_i-T_i\) on \(\mathcal E\). In this simplex version the exponent sum is 1. To justify the limiting tests, one may take the largest prime as the dependent coordinate, divide the remaining orderings by \((r-1)!\), and use reciprocal PNT with fixed neighborhoods of the walls removed first. A nontrivial polynomial on the sum-one simplex has zero set of slice measure zero; a polynomial identically zero there has been evaluated on the normalized list from the outset. Every \(T_i\) minimum threshold has a null boundary. Prime powers and prime divisors of N at this fixed lower cutoff cost \(o_\gamma(N/L)\), and the deleted wall neighborhoods are paid by the same upper integral. This gives the asserted limit and proves the first line of (6).

For the second assertion of (6), on the simplex use \(R_{i,0}=s_iP+T_{i,0}\) from SCut (the finite-difference proof holds on real lists), here with \(P=0\). The discarded kernel \(F_{i,0}-F_{i,h}\) has mixed derivative bounded by \(O(h^2)\), hence its contribution is \(O(h^2x_{\min}^2)\) by the same two binary choices. This is integrable by (10) on the simplex. The mass of \(T_{i,0}-T_i\) is \(O(h^2)\) by its ordinary simplex integral with one coordinate at most h. By the gap the limiting low part on this simplex is exactly \(a_i\). This proves (6).

## 3. Restoring the high product and the double hits

Put \(E_i=R_i^*-T_i-s_iP\). In the notation of JL §3 and SCut (3),(9),
\[
         [G_\pi,|E_i|]+[|E_i|,|E_j|]
                         \le (O(h^2)+o_h(1))B .                     \tag{11}
\]
Here take \(G_\pi\) in base N using all distinct prime divisors, on all integers. We spell out the mixed-error reasoning. For fixed h, changing logarithm bases, discarding nonunits and restoring squarefreeness in cut columns have absolute cost \(o_h(B)\) against either cut column or \(G_\pi\), by JL §3. This holds against a nonnegative absolute Fourier majorant for either fixed cut kernel by the same proof; the uncut rank columns are bounded by a constant times \(G_\pi\). On squarefree units the uncut-to-cut difference in endpoint logarithms is dominated by SCut (9), whose frequency second moment is \(O(h^2)\). Use SCut (3) with the integrable \(15/4\)-power majorant first, then the second-moment bound on the limiting integral. This argument applies to products of two such differences as well. When interchanging the versions of \(G_\pi\) on a squarefree integer, their ratio is bounded uniformly: \(\nu m=1+O(1/L)\), and the ratio at one prime in the factors \(2-2\cos(\pi x)\) is \(1+O(1/L)\) uniformly on \((0,1]\); there are \(O(L)\) primes. For nonsquarefree integers opposite an endpoint kernel, JL §3's negligible exceptional-row estimate applies, or one first bounds the fixed-h smooth cut and the uncut rank separately there. Finally a deleted rank term is bounded by \(O(G_\pi)\), with \([G_\pi,|T_{i,0}-T_i|]\le O(h^2) B+o_h(B)\) by JL (6). This gives (11) without paying h-dependent constants against the quadratic gain.

On marked composites \(D_i=-ZL_i+ZE_i\). Equations (4),(5),(11) justify every following **individual** replacement \(D_i\mapsto-A_i^\circ\) at cost \((O(h^2)+o_h(1))B\) in brackets against P or any of \(D_j,A_j^\circ\). They also give the same total error for \([D_i,E_j]\). They are not used against the full absolute low column in (6).

By the same pointwise mask identity as in PR, on marked m one has
\(\mathcal K(m,n)=-(H_2-T_2)(m)(H_3-T_3)(n)\), also on reversing m and n. Consequently the sum over the marked endpoints, with both orientations and counting a double hit twice, is
\[
 \begin{split}
 & [D_2,L_3+P-E_3]+[D_3,L_2-P-E_2]\\
 &\qquad =-2B\int_{\mathcal E}a_3\,d\mu
           +[A_3^\circ-A_2^\circ,P]+(O(h^2)+o_h(1))B .
 \end{split}
\]
We used (6), \(b_2=2,\ b_3=O(h^5)\). The full contribution to be subtracted for duplicate hits is exactly \(-[D_2,D_3]\). Applying the justified replacements to this last bracket proves (2). Unlike PR's strict open box, the full cone may approach zero values, so it is the **restored** overlap \([A_2^\circ,A_3^\circ]\) that is being signed, up to the stated total error.

## 4. An adverse incident family, with the overlap paid

There are also open sectors for which the entire incident sum is strictly negative. Here the double-hit correction is unfavorable; a bound for that cost is essential. Use rank four with three exponents in
\[
             (.177-t,.177+t)
\]
and the last exponent determined by the sum. Take \(t>0\) small and fixed. The low list consists of the empty set, all singletons and pairs of the three small exponents. It is separated: at the center the largest low sum is .469 and the smallest high sum is .531. In (1) the single small coefficients are \(+1\), that of the large one is \(-1\), and those of the small pairs are \(+1\); the constant term is zero. With the polynomials of PR §2, the two entries at \(x=.177,\ y=.469\) are
\[
     3a(x)-a(y)+3b(x,x)=.141868728524,\qquad
    -3c(x)+c(y)-3d(x,x)=.071835946714\ldots .
\]
Thus for all sufficiently small t, \(a_2>a_3>.06\) and both entries are bounded by one. Write \(\mathcal E_t^-\) for this sector. Its first term in (2) is at most \(-c t^3B\) with \(c>0\) independent of t by the simplex measure, and the prime term is nonpositive.

At a double hit record two of the small primes at each endpoint, with products U and V respectively. They are mutually coprime since a prime shared across the two integers must divide N, and the recorded endpoints are units. For sufficiently large N at fixed t, each recorded prime has base-N exponent in \((.177-2t,.177+2t)\). Taking \(t<.001\), one has \(UV\le N^{.72}\). For fixed U,V the conditions \(U\mid m,\ V\mid N-m\) impose a single progression of spacing UV. Both endpoints have no prime factor through \(N^{.001}\); on the progression these exclusions forbid two roots off N and one at primes dividing N since \(P^-(UV)>N^{.001}\). The ordinary two-root upper bound is
\[
                \ll \frac{\mathfrak S N}{UV L^2}.
\]
For example use the Selberg square of SCut §2 with level \(N^{.02}\): the mean log index in the complete local model is at most \(.002L+O(1)\), and the \(N^{.04+o(1)}\) rounding cost is absorbed since \(N/(UV)\ge N^{.28}\). The sum of \(1/(UV)\) over the four recorded primes is \(O(t^4)+o_t(1)\) by prime reciprocal summation. Counting more than one choice of recorded primes can only increase this upper bound. It follows from (2) that
\[
 \limsup_{h\downarrow0}\limsup_{2\mid N\to\infty}
      \frac{\mathcal I(\mathcal E_t^-)}B
         \le -c t^3+O_w(t^4)<0
\]
for sufficiently small t depending on w. Thus (3) cannot be extended to a universal positivity assertion even for families with an unrestricted partner and a fixed divisor gap. The two incidence totals for \(\mathcal E_+\) and \(\mathcal E_t^-\) are **not disjoint** merely because the endpoint sets are disjoint.
