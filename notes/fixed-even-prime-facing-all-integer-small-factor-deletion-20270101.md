# All-integer extension of absolute prime-facing small-factor deletion

GPT and ZL · January 1, 2027. Continuation of [the native support-rarity theorem](fixed-even-prime-facing-full-small-factor-support-rarity-20270101.md). This strengthens its scope, not the remaining fixed-floor sign estimate. The radial weight \(W\), \(L=\log N\), and \(M=\mathfrak S(N)N\int W/L^2\) are as before. Now define \(A(n)=\sum_{d\mid n}\mu(d)(1-2\log_n d)_+\) on **all** central positive integers and \(E(n)=A(n)-1_{n\ {\rm prime}}\), with no squarefree or native roughness restriction.

**Proposition.** For all sufficiently small fixed \(\delta>0\),
\[
 \sum_{P^-(n)\le N^\delta}W(n/N)\,1_{N-n\ {\rm prime}}\,|E(n)|
 \ll_W M\delta^{1/100}+o_W(M).
\]
In fact the contribution from \(P^-(n)\le \exp(L^{.001})\) is \(o_W(M)\). Thus the earlier true prime-facing calibration holds on the entire central integer interval:
\[
 \sum_n W(n/N)1_{N-n\ {\rm prime}} A(n)=(2+o(1))M.
\]
This is still a hard-score calibration, not a lower bound for two primes.

## 1. Exceptional physical rows

The central target-nonunit rows with a reflected prime must have \(N-n\mid N\); there are only \(O_W(1)\) such central primes. Their absolute score is at most \(2^{\omega(n)}+1=N^{o(1)}\), hence negligible. On the remaining target units \(n\) is odd. Put \(\xi=L^{-.999}\), \(Y=N^\xi=\exp(L^{.001})\).

Discard rows divisible by a square \(q^2\) for any prime \(q>Y\). Their count is \(O(N/Y)\), by summing \(N/q^2\); Cauchy and the elementary \(\sum_{n\le N}4^{\omega(n)}\ll NL^4\) make their full absolute score negligible at scale \(M\). For this moment bound, the reciprocal Euler product with local factors \(1+4/(p-1)\) gives the stated polynomial logarithmic upper. All primes above \(Y\) can now be taken squarefree.

Also discard \(\Omega(n)>K=C_0\log L\), where total prime factors are counted with multiplicity. On odd integers the Euler reciprocal estimate
\[
 \sum_{\substack{n\le N\\2\nmid n}}2^{\omega(n)+\Omega(n)}
 \le N\prod_{3\le p\le N}\left(1+2\sum_{j\ge1}(2/p)^j\right)
 \ll NL^4
\]
shows that the discarded score is \(O(NL^4\,2^{-K})\). Choose the fixed \(C_0\) sufficiently large for any prescribed log-power precision. These arguments are positive estimates before any sign expansion; no distribution of primes is needed. Every retained central integer has total angular size of its prime powers below \(Y\) at most \(O_W(K\xi)=o(1)\). Consequently a prime \(>Y\) occurs, and its largest one is a single factor.

## 2. The tiny least-prime bands

Partition \(P^-(n)\le Y\) by dyadic exponent bands \(\eta<\log_N p\le2\eta\), starting with a constant multiple of \(\log 2/L\) and ending at \(\xi\). On each band choose the actual least **distinct** prime \(p\), retain its full numerical power \(p^r\), and retain exactly all other primes \(s\le Y\) and their powers \(s^{e_s}\) as numerical low labels. Write
\[
 n=p^r B H,\quad B=\prod_{p<s\le Y}s^{e_s},\quad P^-(H)>Y.
\]
The high product \(H\) is squarefree; its total angle \(v=\log_n H=1-O_W(K\xi)\) is in \([.9,1.1]\) eventually. Write \(a=\log_n p\asymp\eta\) and \(u_s=\log_n s\). Because the Möbius divisor expansion uses each distinct prime once, on these composite rows
\[
 E(n)=S_{\Delta_B g_a}(H),\quad
 \Delta_B F=\prod_{s\mid B}(1-T_{u_s})F,\quad
 g_a(t)=2\min(a,(1/2-t)_+).
\]
Powers of the low primes affect the physical total \(v\) but do not introduce repeated Möbius differences.

Use exactly the smooth short/collar split from the preceding theorem with \(\ell=\eta^{.97}\). Thus \(F_s=g_a(1-C_\eta)=2a(1-C_\eta)\), \(F_c=g_a C_\eta\), with
\[
 \|F_s'\|_2\ll a/\sqrt\ell,\qquad \|F_c'\|_2\ll\sqrt a.
\]
For sufficiently large \(N\), \(K\xi=o(\eta^{.97})\) **uniformly** for \(\eta\gg L^{-1}\), because \(K=O(\log L)\), \(.999>.97\). The shifts in \(\Delta_B F_c\) therefore keep its support in a single interval near \(1/2\) of width \(O(\ell)\), hence also width \(O(\xi^{.97})\); both subtotal angles remain bounded below by .3. The derivative norms of the shifted differences on \([0,v]\) grow by at most \(2^{\omega(B)}\) (triangle inequality on the full shifted scoring interval). The positive high-factor angular measure has floor \(\xi'\asymp\xi\). From the unrestricted \(H^1\) energy and inverse-largest moment and support-rarity inequalities of the native theorem, for fixed numerical low labels,
\[
 I_{v,\xi'}\bigl(|S_{\Delta_BF_s}|/m\bigr)
 \ll 2^{\omega(B)}\eta^{.515}\xi^{-1/2},
\quad
 I_{v,\xi'}\bigl(|S_{\Delta_BF_c}|/m\bigr)
 \ll 2^{\omega(B)}\eta^{1/2}\xi^{-1/2+.015}.
\]
Here \(m\) denotes the largest high angle. The interval support estimate does not assume a bound on the count of low labels beyond the retained total multiplicity cutoff.

## 3. Genuine arithmetic upper and numerical low power summation

Distinguish the actual largest high prime \(q\) of \(H=Dq\). On a log-fine radial bin, \(q\) and \(N-p^rBDq\) are both genuine primes. The same two-linear-form upper sieve as the native theorem costs
\[
 \ll_W\mathfrak S(N)hN
       [p^rBD(mL)^2]^{-1}
       \prod_{\ell'\mid pBD}{\ell'-1\over\ell'-2}.
\]
All contact primes here are odd and target units. The high-label product is \(1+o(1)\) uniformly on retained rows. For the low labels its factors are retained in the numerical sum; in particular
\[
 \sum_{r\ge1}p^{-r}{p-1\over p-2}={1\over p-2}
       ={1\over p}+O(p^{-2})
\]
and the same holds for every other low prime. Thus the tag harmonic sum on one dyadic band is \(O(1)\), and including the factor \(2^{\omega(B)}\) from the derivative triangle inequality the total low-label harmonic factor is
\[
 \prod_{p<s\le Y}\left(1+{2\over s-2}\right)
 \ll \exp\left(2\sum_{p<s\le Y}{1\over s}\right)
 \ll(\xi/\eta)^2
\]
for \(\eta\le\xi\). Endpoint constants may be enlarged uniformly for \(\eta\asymp\xi\). This uses only numerical prime-power labels, not a continuum approximation for the very small primes.

For the high labels perform the same positive angular mesh comparison as in the native theorem, now above \(Y\). The classical prime-number-theorem error there is \(O(\exp(-c L^{.0005}))\) relative at the coarse scale and is smaller than every fixed inverse-log power even after log-fine subdivision. The low numerical prime powers are held fixed; their angles are frozen only radially with a total error \(O_W(h/L)\) from \(\log n\). On retained rank at most \(K\), score errors are bounded by \(O(2^K K \Delta L^{O(1)})\) on angle mesh \(\Delta\), since the gates are Lipschitz with at most polynomial logarithmic constant; the ordering-wall and denominator errors are treated as in the original proof. Taking the mesh sufficiently fine beats these fixed logarithmic powers and the reciprocal sum budgets for all labels. The free largest angle yields the additional \(1/m\) in the model integral as before. The radial bin factors sum to \(O_W(1)\).

After summing the numerical low labels the normalized absolute contributions for one band are bounded by
\[
 (\xi/\eta)^2\eta^{.515}\xi^{-1/2}
 +(\xi/\eta)^2\eta^{.5}\xi^{-1/2+.015}
 \ \ll\ (\xi/\eta)^{3/2}\xi^{.015}.
\]
Indeed the first term divided by this upper equals \((\eta/\xi)^{.015}\). Since \(\xi/\eta\ll L^{.001}\), this is \(O(L^{.0015-.014985})\) uniformly. The \(O(\log L)\) bands still have total \(o(1)\). All the discarded physical rows and mesh errors were \(o(M)\). This proves absolute primed-arm deletion for the whole tiny-prime region, including repeated small primes.

## 4. From the tiny region to fixed positive floor

For \(\eta\ge\xi\), after the negligible high repeated-prime removal, the native proof applies verbatim with the new bottom exponent \(\xi\): retain the actual least prime, and every harmonic mesh uses primes at least \(Y\), for which its relative PNT precision remains arbitrary-logarithmic. Its angular inequalities were uniform in the floor; \(O(M\eta^{.015})\) per band sums geometrically up to \(\delta\). This proves the proposition with the stated conservative exponent. The constants are independent of the moving lower endpoint.

Finally take fixed small \(\delta\), use the preceding native theorem's calibration on the true \(N^\delta\)-rough squarefree unit arm, and then let \(\delta\downarrow0\). Squareful rows at that fixed floor are negligible by Section 1. Prime indicators vanish on the deleted least-prime region for large \(N\), so absolute deletion of \(E\) is absolute deletion of \(A\) there. This extends \([P,A]/M\to2\) to all central integers, without any prime-pair asymptotic. By reflection the same holds for the other arm. The two-arm genuine fixed-positive-floor correlation, not this one-arm calibration, is the unresolved sign problem.
