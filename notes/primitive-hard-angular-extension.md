# Reflected angular tests of bounded rank on the nonempty-label branch

This is an extension of the estimates used in [the nonempty-label consolidation](primitive-profile-consolidation.md) (PN), not an estimate of the sign of PN (3). We use the same hypotheses and the **proofs** of its inputs. The extension is on the measured integer \(r\); no additional test is being placed on the conductor or on a remaining cofactor of \(N-r\).

## 1. Admissible tests and statement

Retain all notation and order of limits of PN §1, in particular \(Z=N^\rho,\ Y=N^\sigma,\ D=B/N^\delta,\ B=\sqrt N/(\log N)^A,\ A\ge10^6\) fixed, and \(\nu=\log_N\). A basic hard test \(G\) is supported on one of \(J,J_-,J_+\) and on
\[
    r=p_1\cdots p_d,\qquad N^{.012}<p_1<\cdots<p_d,
                       \qquad 1\le d\le83
\]
with all these factors prime. It is the indicator of a Boolean combination of finitely many tests
\[
         \sum_{i=1}^d c_i\nu p_i\ \square\ a(N,\eta),
               \qquad \square\in\{<,\le,=,\ge,>\}.                    \tag{1}
\]
The list of coefficient vectors is fixed, real and independent of \(N,\eta\); the real thresholds need not be fixed. Include bounded scalar linear combinations with a fixed bound on the number and the sum of absolute values of the coefficients, allowing all 83 ranks. Then
\[
                      \boxed{\displaystyle
                 \sum_{s>1}|C_s(G)|\ll_{\rm ls}\eta^{.043}.}          \tag{2}
\]
Constants may depend on these finite lists and fixed bounds. The absolute values are on the **actual integer labels** s of the other endpoint, after summing r. This permits arbitrary bounded dual phases on s, not arbitrary phases on r, its prime factors or individual conductors.

## 2. Reduction to the primitive conductor and opening of r

In HC §§2,4–5 all tests before opening are bounded by a constant times \(1_{P^-r>N^{.012}}\). Thus HC (7) and the full band error proof apply verbatim: the upper on r there requires only \(P^-r>N^{.001}\). A nonunit exception at N now costs \(O(N^{1-.012}L)\) actual integers; the discarded final unit in HC §4 costs \(O(N^{-.012}L^2)\) in reciprocal weight at fixed r. Both are negligible with the same divisor moments before the limits. The primitive coefficient, Dickman function, entire through-Z part a and through-Y roughness are unchanged.

For HC (8) and §3 use the classical prime argument there if \(d=1\), with a fixed finite number of intervals. Otherwise use multiplicative meshes \(1+L^{-300}\) on the **genuine prime** factors, including the sorting, all (1) and the product endpoints. A constant comparison is decided exactly. For a changing comparison fix all factors except one with nonzero coefficient; that factor is in a relative \(O(L^{-300})\) interval, with the implicit constant depending only on (1). There are \(O(NL^{-300}+N^{1-.012}L^{83})\) boundary tuples: for the length term sum the other prime reciprocals in \((N^{.012},N]\), which costs \(O(1)\) for each of the fixed positions, and for rounding use the product bound for the remaining factors. Their total in HC (9) is \(o(H)\) using (10) and \(\sum_{u\le N}\tau(u)^4\ll NL^{15}\), before any absolute character sums. An equality test that can change has this same cost.

The remaining number of boxes is \(O(L^{301\cdot83})\). On each split off one true prime, putting the others together. Their scales U,V satisfy \(UV\ll N,\ U,V\ll N^{.989}\) and the coefficients are bounded by \(83!\) by unique factorization. For primitive conductors \(\le L^{40000}\) use prime Siegel–Walfisz on that one interval with saving \(L^{-100000}\) and remove at most \(\omega(j)\) primes for the induction factor j as in HC §3. For larger conductors use its displayed multiplicative large-sieve bound on the two groups: \(N/T\) saves \(L^{40000}\) up to constants and \(T\sqrt N\) saves \(L^A\) since \(T\le B\); the other two terms save a fixed power. These cover the stated mesh count, dyads, \(\sum_{j\le B}1/\varphi(j)\ll L\) and normalization. This proves HC (4) on the larger test class. The same reasoning does not use a uniform bound for arbitrary phases on a prime variable.

In MD §2.2 and all subsequent conductor pieces **except** the small-complement case of §4 below use the following opening instead of using order ten on every prime. Assign each original parent to one of the ten fixed windows
\[
                  (j-1)/10<\nu p_i\le j/10,\qquad 1\le j\le10 .
\]
On replacing this parent by an integer t with the same cuts, use \(1_{P^-t>Y}\Lambda(t)/\log t\). The newly included powers imply a square in r with base above Y, negligible before separation by HC (10) and fixed divisor moments. For \(M_0=\mu 1_{[1,N^{.101}]}\) use
\[
  \Lambda(t)=\sum_{i=1}^j(-1)^{i-1}\binom ji
      (M_0^{*i}*1^{*(i-1)}*\log)(t).                                  \tag{3}
\]
Indeed \((1_{\{1\}}-M_0*1)^{*j}\) vanishes through \(N^{j/10}\), as \(.101j>j/10\). The window tests are still tests on the products forming the **original** parents. On the full support the sum of the orders j is strictly less than \(10\nu r+d\le93\). Hence (3) produces at most **184** indexed elementary positions, units included. The product of log ratios is at most 1; the parent logs are at least \(.012L\). Each elementary position is Y-rough, and one of normalized exponent above .2 is a free logarithm or constant position before its roughness test, never a truncated Möbius position.

Freeze the original product comparisons on the smooth log meshes of MD §2.2, including the fixed order windows. These are new meshes, not the prime meshes used to prove HC (8). After substituting products for the parents, (1) still has fixed coefficients on the indexed positions. Unit positions are treated literally. On a remaining nonconstant face fix all but one participating nonunit position, which exceeds Y; its relative boundary width is \(O(L^{-T_0})\) plus rounding. Fixed divisor moments, HC (10), and the harmonic bounds over the other positions give \(o_\eta(H)\) by taking \(T_0\) sufficiently large; for example, before any prime refinement the tuple count is
\(O(NL^{184-T_0}+N^{1-\sigma}L^{184})\),
and any additional fixed divisor power can be handled by Cauchy with that power's moment. The same argument after prime refinement is at fixed \(\eta\) with a fixed length bound then. No term depending on the number of fine meshes is carried into an absolute wall price.

## 3. Signed tests and the middle- and two-large-prime walls

Apply the partition in PN §1 **without a preceding pair mask**. MD §§2–3 work with these positions as follows.

* Every subproduct and complementary crossing in the angular argument is on normalized representatives summing to 1. The assignment of the original prime factors and fixed comparisons gives a constant multiplier on each selected elementary box, with the separate logarithms handled as in MD. For Siegel–Walfisz one refines a positive-length rough group to its prime lists only on an estimate needing that refinement. A genuine prime constituent gives an interval sum, not a smooth variable. The permitted selection has not put a joint oscillatory weight on its values. At a smooth test the elementary positions used for smoothness were **already** opened by (3), never constrained to be primes, nor refined by their factors. The three-slot uses require exponents above .2; the one-slot uses are above .25, or the smooth giant at least .48. Thus they are all free in (3). The same parent cannot impose a residual prime condition on any such position.
* Use the simultaneous positive sieve price of MD §3.1 with the fixed divisor powers enlarged for at most 184 positions. Its factorial error is still rapid: the cost \(\sigma^{-C}\) for any new fixed C is absorbed by \(\exp(-K\log K/2)\). All actual sieve-depth exponents and the number of smooth positions released in a given estimate are unchanged. The projection of MD (7) uses the entire conductor first, preserving both the genuine target and the unit test; the extra cuts are on r alone. Hence MD §3.2's separated label argument is unchanged, including the full coefficients on the unrestricted modulus group. Desired logarithmic savings and \(A_*(\eta)\) in §3.3 are chosen after the new meshes; \(B_*\) is internal only, not a change to A, B or D.
* The elementary decisions of MD §§4–5, TI, TL1, TC and TO use only the normalized sum, the indicated smooth or Siegel–Walfisz slots and the stated short and long ranges. Any occurrence of a **bound on the number of positions** can be replaced by 184. For example, MD §5's first-crossing length \(60\kappa\) is a threshold on one integer's prime list, **not** a count of positions; it stays \(60\kappa\). The finitely many error terms \(O(\kappa)\) in TO's step exchanges still have absolute constants. None of the input dyadic inequalities is widened. Small support errors at the new parent cutoffs were paid before these decisions.

Here is the cost check where it matters that the number in (3) is fixed and reasonably small. On the actual two- and four-wall counts the complete part of each measured position through \(N^{.001}\) is bounded by \(N^{C_1\kappa}\) after the stated first crossings. Its reciprocal sum including multiplicities costs \(O_{\rm ls}(\kappa/\sigma)\). Use this at most 184 times; the other rough parts cost \(O(1)\), with \(O_{\rm ls}(\kappa)\) for each restricted position. The unused position, not required to be prime, is counted by the same two-root upper bound as MD (12). The costs including the full label are:
\[
\begin{array}{ll}
\text{MD §6, TC and TO two walls:}&
 \displaystyle
 \frac{\rho}{\sigma}\frac{\kappa^2}{\sigma}
                (\kappa/\sigma)^{184+6}
 \ \le\ \frac{\kappa^2}{\sigma}(\kappa/\sigma)^{191}
 =\eta^{.8258},\\[3pt]
\text{TL1, TC and TO four walls:}&
 \displaystyle
 (\rho/\sigma)^7\frac{\kappa^4}{\sigma\rho^2}
                (\kappa/\sigma)^{184}
 =\eta^{.8268}.
\end{array}
\]
The exponent arithmetic uses \(2(.9986)-.9995-191(.0009)=.8258\) and \(4(.9986)-.9995-2(.9988)-7(.0007)-184(.0009)=.8268\). These are upper bounds up to fixed constants. Thin conductor-only cases in MD §7 and TI, TL1, TC, TO are paid on the unopened column by HC (7) and MD (3); their prices do not change. This finishes all but the one-giant sector with a margin well above the required exponent.

## 4. One giant, and conclusion

For \(k=p_*h,\ 10^5\kappa<\nu h<\alpha\) use PGC with the same measured boxes. The prime-only thin price (3) there uses HC (7). In §3 its free x,y,z all exceed .25. PGF retains the fixed original masks and applies the smooth switch only to x,y and the large factor v of the inserted prefix of the conductor prime. The change in the other rough positions costs only fixed powers of \(1/\sigma\) in the positive gap estimate. The original through-Z part is still determined before that switch; opening r in (3) has not introduced any extra factor into the conductor. PGC §4's number of steps is now at most 184 and the step comparison remains \(3.5(.2232)=.7812<25/32\).

For GW and every use of LS on a pure measured-side wall, \(r=pv\) with \(p=P^-r\): at fixed v the choices of positions of p and of the other prime factors have bounded multiplicity at fixed \(\eta\), and each additional parent comparison (1) is constant, an interval test, its complement, or a point test in p. The mesh and log variation is at most a fixed power of L at the fixed parameters. This justifies removal of \(P^-r\le N^{.012}\) on the wall itself; it is **not** made on the smooth complement. After that removal at most 83 prime factors remain in the entire measured r. Assignment to 184 positions costs an absolute constant. The two independent restrictions and the unused part of exponent above .21 in GW are unaltered. Unlike the preceding wall counts there is no per-position \(\kappa/\sigma\) expense here. The normalized GW price remains
\[
        (1+R)(\rho/\sigma)^7\kappa^2\sigma^{-1}\rho^{-.95}
                      =(1+R)\eta^{.04394}
                      \ll\eta^{.043}.
\]

For \(0\le\nu h\le10^5\kappa\) instead start from the original unopened column and use *Full integer labels on the small-complement single giant*, §§2–3, and GPF §§2–6,8 there. Its low-modulus product estimate before opening uses the same prime or split-prime argument of §2 above. Here use **its separate** order 24 and \(N^{.05}\) truncation on every parent, so there are at most \(24\cdot2\cdot83\) positions. All log denominators are at least \(.012L\), all comparisons are frozen as before, and any changes in assignment multiplicities after LS are absolute constants by the same 83-prime bound. In particular this larger count is **not** used in the two- and four-wall calculation of §3. The harmonic loss in a positive sandwich is polynomial in \(1/\sigma\) and the walls of GPF §3 are charged only on the actual .012-rough integer before the giant switch. The modulus loss of the full label is unchanged:
\[
 \eta^{.99855}\frac{\chi}{\sigma}
                \frac{\rho}{\sigma}(\kappa/\sigma)^6
       \ll (1+R)\eta^{.99175}\ll\eta^{.99}.
\]
The switch here uses only the pre-refinement proof and GPF §8, not the prime regrouping of GPF §7. In particular there is no assumption that a parent composite weight is equal to a prime weight. These estimates give (2) after the finite partition and HC (4).

For instance, on the indicated **squarefree .012-rough support** one can test the sign or magnitude of \(\sum_{d'\mid r,\ d'\le B}\mu(d')-P(r)-S_B(r)\): there are only 83 possible ranks and each subset comparison is of form (1), with the signs of the selected terms determined by the subset sizes. Its absolute bound is fixed, even if large. This example does not give (2) for arbitrary unbounded-rank endpoint weights by simply changing the roughness parameter. Nor does it include a factor depending jointly on \(r\) and \(s(N-r)\) by an additional moving divisor test, or yield a sign for the empty-label remainder.
