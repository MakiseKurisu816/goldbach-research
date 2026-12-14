# A nonempty quotient matching at the same target, with a prime-or-two-prime partner

The pure-prime comparison of [MPP §7](maximal-primitive-prefix.md) made no claim that either side has a positive amount. Here we prove such a claim on a specified larger test. The enlargement is on the **opposite endpoint only**. That endpoint may be a product of two primes; we cannot deduce nonemptiness when it is required to be prime. The argument is a fixed-target Chen weight and switching calculation followed by the quotient identity. No level past the ordinary half is assumed in the supply argument.

## 1. Actual source and target

Use MPP notation including \(m+n=N,\ J,J_\pm,\ L=\log N,\ \nu=\log_N,\ H=\mathfrak S(N)N/(2L^2),\ B=\sqrt N/L^A,\ A\ge10^6\) fixed. N ranges through even integers. The limit in N is first, then \(\eta\downarrow0\);
\(\sigma=\eta^{.9995},\rho=\eta^{.9988},Y=N^\sigma,Z=N^\rho,\ R=\log^2(1/\eta)\). Write
\[
 z=.115,\quad y=1/3,\quad \beta=.498,\quad
 \mathcal S=\{s\le N^{\rho R}:\ \mu^2(s)=1,\ (s,N)=1,\
                                p\mid s\ \Rightarrow\ Y<p\le Z\}.
\]
Include 1. Fix either strict half for n. On that half let
\[
      G_2(n)=1_{\mu^2(n)=1,\ P^-n>N^z,\ 1\le\omega(n)\le2}.
\]
For \(s\in\mathcal S\) let \(U_s\) be the number of rows with \(G_2(n)=1\) and \(m=sq\), q prime. Necessarily \(q>Z\), and the complete label of m in \((Y,Z]\) equals s.

For each sufficiently small fixed \(\eta\), the supply satisfies
\[
        \boxed{\displaystyle
        \sum_{s\in\mathcal S}\tau(s)\left(.075\,H/s-U_s\right)_+
                                  =o_\eta(H).}                       \tag{1}
\]
The error is a sum of actual deficits. In particular the single label \(s=1\) is included, but a uniform pointwise assertion for all other individual s is not made.

We match sources \(m=sq\) to rows \(m'=su,\ m'+n'=N\) with **the same integer s**, \(G_2(n')=1\), and
\[
 \mu^2(u)=1,\quad P^-u>Z,\quad \omega(u)\ge3\text{ odd},\quad
 P^+u<\sqrt u,\quad M^*(u)=\sum_{d\mid u,\ d\le\sqrt u}\mu(d)<0 .
\]
Each source has one unit; each target has \(-M^*(u)\) integer units. Preserve whether n is prime or has two primes. Also preserve the cells of width \(\eta^{.01}\) of \(n/N\) and, on the two-prime part, of \(\nu P^-n\) (half-open, with the last endpoint included). We show that a matching with these restrictions leaves source deficits \(D_s\) satisfying
\[
       \boxed{\displaystyle
              \sum_{s\in\mathcal S}\tau(s)D_s/H
                     \ll_{\rm ls}\eta^{.023}.}                       \tag{2}
\]
Thus the count of matched units is genuinely positive. The large-scale bounds proved below are for units, not necessarily for distinct target rows at that same large scale.

## 2. The original prime sieve and first debit

Write \(\vartheta_s=\nu s\le\rho R<.0005\) for small enough \(\eta\). Start from n of the form \(N-sq\) in the specified half, with q prime. Its length in the variable q is \((1/2+o(1))N/s\); throughout \(q\ge N/(sL^8)\). By the prime number theorem the total cardinality is
\[
              X_s=(1+o(1))\,N/(2s(1-\vartheta_s)L),
\]
uniformly on the indicated labels. Let \(S_s\) count n with no prime factor at most \(N^z\), and \(S_{s,p}\) the same count with \(p\mid n\), for primes \(N^z<p<N^y\). Let \(W_s\) count the rows in this prime-q sequence with
\[
                       n=p b c,\qquad
               N^z<p<N^y\le b<c,\quad p,b,c\ {\rm prime}.
\]
Only squarefree triples occur in \(W_s\). Then
\[
          U_s\ \ge\ S_s-\tfrac12\sum_{N^z<p<N^y}S_{s,p}
                           -\tfrac12W_s-\epsilon_s,\qquad
                   \sum_{\mathcal S}\tau(s)\epsilon_s=o_\eta(H),      \tag{3}
\]
for nonnegative errors. Indeed a squarefree n with at least three factors has at least two below \(N^y\), or just one and it is a triple counted by the last debit. The score on a prime or semiprime is at most one. Non-squarefree survivors cost at most \(O(N^{1-z})\) per s by the square tail; this suffices even after summing s with the weights.

For clarity we use the standard dimension-one linear sieve (e.g. Friedlander and Iwaniec, *Opera de Cribro*, Chapter 11). At level \(N^b\) and cutoff \(N^a\) the lower at \(b/a=4\) uses \(f(4)=2e^{\gamma_E}\log(3)/4\); for \(1\le b/a\le3\) the upper uses \(F(b/a)=2e^{\gamma_E}a/b\). The errors are a uniform \(o(1)\) in the sieve constants on the compact ratios used here and the absolute sum of the real congruence remainders through the level. The densities are \(1/(p-1)\) off sN and zero on sN. They satisfy the standard dimension-one upper product condition uniformly, by comparison with the product over all odd primes and Mertens. For each fixed cutoff exponent a used here their local product is uniformly
\[
  V_s(N^a)=\prod_{\substack{p\le N^a\\p\nmid sN}}\left(1-\frac1{p-1}\right)
            =(1+o_\eta(1))\,\mathfrak S(N)e^{-\gamma_E}/(aL).        \tag{4}
\]
Indeed the omitted s primes cost \(O(L/Y)\) in the log, and those of N above the cutoff cost \(O(L/N^a)\). There is no factor at 2 in the product since N is even. If a prime cutoff is an integer, the inclusion convention can be enforced by shifting the real cutoff by less than one without changing the indicated sieve constants.

For \(S_s\), primes of s are automatically absent from n, and a prime of N below the cutoff cannot divide n since it would divide q. The progression for a squarefree testing divisor d prime to sN is \(q\equiv N\bar s\bmod d\). Use lower level \(N^{4z}\). For \(S_{s,p}\) use upper level
\[
                         N^{\min(3z,\beta-\nu p)}
\]
on the remaining primes through \(N^z\), so the full modulus \(pd\le N^\beta\). Skip \(p\mid sN\), for which the marked count is zero. The progression density is \(1/((p-1)\varphi(d))\). Each marked modulus determines p as its unique prime above \(N^z\). Both absolute remainder sums are \(O_C((N/s)L^{-C})\) for every fixed C by ordinary Bombieri–Vinogradov with maximum over reduced residues and endpoints, applied at scale \(N/s\): \(\beta<(1-\vartheta_s)/2-.001\). The replacement of interval logarithmic integrals by the actual number \(X_s\) costs only a prime-number-theorem error times a log power.

Put \(a_0=\beta-3z=.153\). By (4) and the prime reciprocal theorem we obtain uniformly
\[
 \begin{split}
 S_s-\tfrac12\sum_p S_{s,p}
     &\ge\frac H{s(1-\vartheta_s)}(L_0-L_1-o_\eta(1)),\\
 L_0&=\frac{\log 3}{2z}>4.77657,\\
 L_1&=\frac1{3z}\log(a_0/z)
    +\frac1\beta\log\frac{y(\beta-a_0)}{a_0(\beta-y)}
      <3.87641 .                                                   \tag{5}
 \end{split}
\]
In the upper sum the two integrals are \(dt/(3zt)\) and \(dt/(t(\beta-t))\). In particular the quantity multiplying \(1/(1-\vartheta_s)\) is **positive**. For a lower bound we may replace that factor by one.

## 3. Switching the last debit, with the actual label in the modulus

Let \(\mathcal T\) be the list of all n in the given half satisfying the triple condition of \(W_s\), **without** the prime-q requirement and without the congruence at s. Write \(T=|\mathcal T|\). By fixing \(p,b\) and counting c on the resulting interval by the prime number theorem,
\[
 T\le( I_3+o(1))\,\frac N{2L},\qquad
 I_3=\int_z^y\frac{\log((1-t-y)/y)}{t(1-t)}\,dt .                     \tag{6}
\]
Indeed for \(t=\nu p,\ v=\nu b\) the upper for c uses interval length at most \(N/(2pb)\) and \(\log c=(1-t-v)L+O(\log L)\). The PNT error is uniform on the possible scales since \(c\ge N^y\) and \(pb\le N^{1-y}\). Integrate \(dv/(v(1-t-v))\) for \(y\le v\le(1-t)/2\) and then \(dt/t\). There is no additional ordering factor.

For \(n\in\mathcal T,\ n\equiv N\bmod s\), apply the upper sieve to the **integer** \((N-n)/s\), through \(N^{.2}\) off sN, with level \(N^\beta\). Its primality implies survival. The testing modulus is now \(s d\), not just d. Since \((s,d)=1\), the principal density is \(1/(\varphi(s)\varphi(d))\), subject to removing nonunits as justified below. The full modulus obeys
\[
                       sd\le N^{\beta+\rho R}<N^{.499}.             \tag{7}
\]
For these moduli the required product estimate is
\[
 \sum_{\substack{l\le N^{.499}\\(l,N)=1}}
     \left|\sum_{\substack{n\in\mathcal T\\n\equiv N\bmod l}}1
                        -\frac{T}{\varphi(l)}\right|
                                           \ll_C N L^{-C}           \tag{8}
\]
for any fixed C. Here are the details. First compare to the principal character with its unit requirement. Freeze the three genuine prime intervals and the product and ordering comparisons on multiplicative boxes of ratio \(1+L^{-P}\). The changing faces contain \(O(NL^{-P}+N^{1-z}L^3)\) tuples by varying a participating prime at fixed others, using the prime reciprocal bound for the width term. On the actual side their weight summed over moduli is at most \(\tau(N-n)\) on the original positive range; use Cauchy and the elementary second divisor moment. On the principal side one pays a log power. One may discard all boundary boxes before the character estimate, retaining only their intersection with the original range in this error estimate.

On a retained box split off p, leaving \(bc\) as the other sequence. For completeness, at primitive conductor \(D'\) in a dyadic block \([U,2U)\) above \(L^{C_1}\), the multiplicative large sieve and Cauchy give, for lengths \(X_1,X_2,\ X_1X_2\ll N\), the bound up to fixed log factors
\[
  \frac{\sqrt{X_1 X_2}}{U}
       \sqrt{(X_1+U^2)(X_2+U^2)}
  \ll N/U+N^{1-z/2}+U\sqrt N .
\]
Indeed \(X_i\ll N^{1-z}\), both coefficient sequences have bounded multiplicity, and after induction to modulus \(D'j\) the extra coprimality to j is imposed on both sequences, with \(\sum_j1/\varphi(j)\ll L\). For \(1<D'\le L^{C_1}\) use prime Siegel–Walfisz on p, removing at most \(\omega(j)\) primes for that extra condition; all lengths are of fixed positive exponent. Choose P first for the boundary, then \(C_1\) to pay for the \(O(L^{3(P+1)})\) boxes and the required savings, then the Siegel–Walfisz saving. This is the two-group proof in [HC §3](single-primitive-band.md). Finally remove the principal unit test. For each n its reciprocal totient sum on moduli sharing a prime is \(O(L\sum_{p\mid n}1/(p-1))=O(L/N^z)\), which by itself suffices. This proves (8).

For a fixed l, its possible s divide its part supported above Y. Their number and \(\tau(s)\) are bounded in terms of fixed \(\eta\); this cost is charged **only** to (8). Thus all absolute remainders in the switched sieve, summed with \(\tau(s)\), are \(o_\eta(H)\), including the error on the progression at s itself. The upper factor at ratio \(\beta/.2\) and (4) yield
\[
 \frac12 W_s\ \le\ \frac{T}{\varphi(s)}
       \frac{\mathfrak S(N)}{\beta L}(1+o_\eta(1))+E_s
 \ \le\ \left(\frac{I_3}{\beta}+o_\eta(1)\right)\frac Hs+E_s,\qquad
         E_s\ge0,\quad\sum_{\mathcal S}\tau(s)E_s=o_\eta(H).           \tag{9}
\]
Here \(s/\varphi(s)=1+o_\eta(1)\) uniformly. No lower bound at an individual large l was assumed.

For a reproducible upper, the integrand in (6) is decreasing on \([z,y]\). Use 1024 equal intervals and their left endpoints, obtaining \(I_3<.41050\), hence \(I_3/\beta<.82430\). All logs in this check and (5) can be evaluated with rational bounds: for \(x\ge1\) put \(r=(x-1)/(x+1)\); use \(2\sum_{j=0}^{39}r^{2j+1}/(2j+1)\) with error between 0 and \(2r^{81}/(81(1-r^2))\). Therefore the margin \(4.77657-3.87641-.82430=.07586\) suffices for (1) by (3), (5), (9). This proves the supply solely by ordinary distribution and the one-dimensional sieve.


## 4. The two-parent interface, and integer matching

We need the estimate MPP (16) for each of the following measured columns, **not** a deduction from its value on their union:

1. n prime in the chosen half with \(n/N\) in a fixed interval;
2. \(n=p_1p_2\) in that half with \(N^z<p_1<p_2\) prime, \(n/N\) in a fixed interval, and \(\nu p_1\) in a fixed interval.

The bound has the same exponent .043 and an absolute implicit constant uniform in the intervals (for the given fixed A). Here are the checks at the level of the MPP proof.

* Before opening, every prime of n is above \(N^{.115}\). Thus the positive count in the proof of HC (7), the through-Y polynomial comparison and the weighted estimate HC (15) are available; only roughness through \(N^{.001}\) is needed there. The true nonunit exception costs \(O(N^{1-z}L)\) before fixed divisor powers. The exterior unit removed in MPP §3 costs \(O(L^2 N^{-z})\) in reciprocal weight. The principal unit at the through-Y polynomial is automatic. The column sum is \(O(N/L)\) uniformly by the one-root upper bound. For the prime column use ordinary BV with endpoints. For the two-prime column, use the two-group argument of §3 with \(X_i\ll N^{1-z}\) and two genuine positions. For the low-conductor step at the original B, a mesh \(1+L^{-300}\) has \(O(L^{602})\) boxes, conductor split \(L^{40000}\), and \(U\sqrt N\le NL^{-A}\) in the high-conductor bound. The boundary before fixing boxes is \(O(NL^{-300}+N^{1-z}L^2)\), harmless by the second or fourth divisor moment. The same positive length bound on each parent suffices for the ordinary product test after a small-modulus projection. All powers of log in the high-range use of the separate auxiliary \(B_*\) are chosen after the meshes, not by changing B.
* In MPP §§4–5 keep the whole original parent masks. The two comparisons just added are on n alone, not on its partner or on the conductor. On each parent use the order-ten opening of [MD §2.2](primitive-middle-divisor.md) with Möbius length \(N^{.101}\), after inserting roughness through Y. There are at most 40 elementary positions in total, below the former 60. On the small-complement giant use instead the order-24 opening of [GPF](giant-prime-fold.md) on each, at most 96 positions below the former 144. The log denominators are at least \(zL\) and the products of log ratios are bounded by one. Extra powers of primes cost a power saving on the original line by the rough square tail. On the new rough elementary meshes, each changing cut confines one participating nonunit factor to relative width \(O(L^{-P})\) at fixed others, plus one integer. Its size exceeds Y, so the same fixed-parameter boundary proof applies with P sufficiently large. No factor counting meshes is charged to a wall or a principal sandwich gap.
* All later geometry in MPP is on elementary positions with exponents normalized to sum to one. Lower bounds such as .19 on an individual **large rough position** at the five-position wall come from that wall, not from a lower bound .19 on every parent. The two- and four-wall harmonic prices use no more positions than before. In the one-giant alternatives the initial parent tests are frozen before a smooth release, so there is no prime test remaining on an elementary variable needing smoothness. A prime-list refinement on a deleted box is made only for a separated estimate on that box. For the least-prime removal on n-only walls the additional cuts give only interval tests on the free prime at fixed complementary factors. After that removal the entire measured n has at most 83 prime factors, with boundedly many assignments independent of the intervals. The full-complement summation and the through-Z color rules of MPP §5 are untouched: no new mask involves any factor of the modulus. In particular each of the enlarged multipliers in MPP (4) is subject to precisely its old variation price.
* Thus MPP §7, including (15), holds for these columns. Use MPP (16) for \(s>1\). At \(s=1\), apply (15) with \(X=B\) and the replacement in MPP §6 to \(\sqrt m\). All interval thresholds above can vary with the parameters; the constants before the outer limit use only the fixed number of comparisons, never the reciprocal interval lengths.

Fix now a type and cell as in the statement. Denote the corresponding source number by \(U_{s,j}\) and the total capacities of positive and negative odd composite u of that type and cell by \(D_{s,j}^+,D_{s,j}^-\) as in MPP §7. (The index j includes both the type and the cell.) The preceding argument gives, uniformly for any one cell,
\[
          \sum_{s\in\mathcal S}\tau(s)
               |U_{s,j}+D_{s,j}^+-D_{s,j}^-|/H
                                             \ll_{\rm ls}\eta^{.043}.
\]
Pair the sources in increasing m order to the negative copies in increasing \(m'\) order in this same cell, using one target unit just once. There is no need to pair the positive composites. The number left is
\[
               (U_{s,j}-D_{s,j}^-)_+
                    \le |U_{s,j}+D_{s,j}^+-D_{s,j}^-|.
\]
There are \(O(\eta^{-.02})\) cells, disjoint at each s. At fixed \(\eta\) this is a finite sum before the limsup. The complete label rule prevents a row from occurring under two s's, and the prime and odd composite quotients are disjoint. This proves (2). It is **not** a comparison of prime and semiprime types across a cell boundary.

## 5. Size and limits of the conclusion

Let \(M_s=U_s-D_s\) denote the matched source count. For every subfamily \(\mathcal E\subset\mathcal S\), even one chosen after seeing the counts, (1)–(2) give simultaneously
\[
    \sum_{s\in\mathcal E}w_s M_s/H
       \ \ge\ .075\sum_{s\in\mathcal E}w_s/s
                      -O_{\rm ls}(\eta^{.023}),\qquad
                            0\le w_s\le\tau(s).                       \tag{10}
\]
For \(w_s=1\) or \(\tau(s)\) on the whole set, the reciprocal sums are respectively
\[
           (1+o_\eta(1))\,\rho/\sigma,\qquad
           (1+o_\eta(1))\,(\rho/\sigma)^2
\]
up to rapid errors. This follows from the Euler products with local factors \(1+1/p\) or \(1+2/p\) on \((Y,Z]\) off N. The cut \(s>N^{\rho R}\) costs at most \(e^{-R}\prod_{Y<p\le Z}(1+2e/p)\). In particular each count in (10) for these choices is at least .07 times the corresponding scale for sufficiently small fixed \(\eta\) and then all sufficiently large N. The same .07 lower factor holds for \(s=1\) alone with scale 1, or for the prime s alone with \(w_s=1\) and scale \(\log(\rho/\sigma)\). On the latter rows the original m on the source side is itself a true product of two primes, one the label s, the other the prime quotient.

For clarity, distinct targets can also be bounded below at a weaker scale. For any fixed \(a>4\) and odd \(k=\omega(u)\), complementary subsets of sizes \((k-1)/2,(k+1)/2\) give
\[
      4^k\ \ll_a\ \binom{k}{(k-1)/2}a^{(k-1)/2}
            \ \le\sum_{\substack{d\mid u\\d\le\sqrt u}}a^{\omega(d)}.
\]
Indeed every such complementary pair supplies one divisor in the sum, and the first inequality follows from the central binomial coefficient being at least \(2^k/(k+1)\). Sum over targets. The fixed positive divisor estimate in the proof of HC (7) at modulus \(sd\le\sqrt{Ns}\le N^{.51}\) costs \(O(H/(\rho sd))\) here: sieve \(u/d\) through Z and n through \(N^{.001}\). The label is prime to N; a prime of s only removes a root of size \(1/p\) and \(\sum_{p\mid s}1/p\ll L/Y\). A prime of d dividing N would divide the measured n; those rows cost \(O(N^{1-z+o(1)})\) before normalization for fixed \(\eta\). The reciprocal d price is at most \(\prod_{Z<p\le N}(1+a/p)\ll_a\rho^{-a}\). Hence the sum of squared capacities is \(O_a(H(\rho/\sigma)\rho^{-1-a})\). Cauchy's inequality with the **unweighted** count of matched sources shows that the number of distinct targets used on the full label set is
\[
                         \gg_a H(\rho/\sigma)\rho^{\,1+a}.           \tag{11}
\]
In particular no single target is being reused without limit. This weaker scale is not claimed to be optimal.

The matching only groups existing rows, not their further correlations. It does not guarantee even one matched source of the prime-n type rather than the two-prime type, even at the unit label. It cannot be added as a positive increment to MPP (13) or to the odd-rank difference there.
