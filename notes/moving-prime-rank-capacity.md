# Distinct-row capacities and a parity transition for an actual reflected prime

## 1. Counts, normalizations and scope

This note is **unconditional**. In particular it does not use the spectral or zero hypotheses of [Opposite unpeeled prime payments at a moving roughness threshold](moving-opposite-prime-payments.md) (OP). It uses only the unsigned argument of OP §4, reproduced with the relevant parameters below. There is no shift average.

Let \(N\) tend to infinity through even integers, \(L=\log N,\ T=\log L,\ \nu=\log_N,\ A\ge10^6\) fixed,
\[
 B=\sqrt N/L^A,\quad w=A T/L,\qquad
 H=\frac{\mathfrak S(N)N}{2L^2},\qquad
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                    \prod_{p\nmid N}(1-1/(p-1)^2).
\]
Here and below p in Euler products denotes a prime. Fix either strict half of \([N/L^8,N-N/L^8]\) for m. Throughout we count **distinct squarefree m**, with \(N-m\) prime in the opposite half. Write
\[
 M_B(m)=\sum_{d\mid m,\ d\le B}\mu(d),\qquad
 \lambda=1/\log 2,\qquad \alpha=\lambda(1-\log\lambda)
           =.9139286679\ldots .
\]
Write \(\mathcal D(t)\) for the rows with \(P^-m>N^t\) and \(M_B(m)\ne0\), and \(\mathcal O(t)\) for the **composite** ones with odd \(M_B(m)\). We also use \(t=0\) for no roughness condition.

* **Support and every fixed signed value.** For each fixed nonzero integer k,
\[
 \#\mathcal D(0)/H=L^{\alpha+o(1)},\qquad
 \#\{m\in\mathcal D(w):M_B(m)=k\}/H=L^{\alpha+o(1)}.                 \tag{1}
\]
In the second assertion one may require \(L^{1.1A}<P^-m\le L^{1.2A}\), and all the lower-bound rows have at least three prime factors. Thus they give the stated value for the actual composite column \(M_B-P-S_B\) as well.
* **Odd rows at moving roughness.** For every fixed \(0<b<1\), take \(t=L^{-b}\). Then
\[
 \frac{\#\mathcal D(t)}{H}\ll t^{-\alpha},\qquad
 \frac{\#\mathcal O(t)}{H}=L^{\psi(b)+o(1)},\quad
 \psi(b)=
 \begin{cases}
   2b-1,&b\le\lambda/2,\\
   \lambda(1+\log(b/\lambda)),&b\ge\lambda/2 .
 \end{cases}                                                        \tag{2}
\]
For either sign there are also at least \(H L^{b\alpha+b-1-o(1)}\) actual rows in \(\mathcal D(t)\) with \(M_B(m)=\pm1\), in particular more than \(H L^{.911}\) when \(b=.9985\).
* **A weighted deletion and typical ranks.** For \(t=L^{-b}\),
\[
 \sum_{\substack{m\in\mathcal D(t)\\ \mu(m)=+1}}|M_B(m)|
                \ll H w t^{-2}.                                     \tag{3}
\]
This is \(o(H)\) when \(b<1/2\). Among \(\mathcal O(t)\), almost all rows satisfy
\(\omega(m)=(\min(2b,\lambda)+o(1))T\). Among \(\mathcal D(0)\), almost all have \(\omega(m)=(\lambda+o(1))T\) and \(\nu P^-m=L^{-1+o(1)}\). Here almost all means outside a proportion tending to zero for each fixed positive tolerance in the constants or exponents. The same unrestricted-rank concentration holds on each fixed-value family in (1).

These are not claims of a sign for the combined payments. In particular, (3) does not remove odd-rank composites, and a small number of rows need not have small total weight.

## 2. A weighted two-root sieve and a divisor band

We spell out the upper bounds. For \(1/L\le u\le .006\) assume \(P^-m>N^u\). We can discard \(N-m\mid N\), which costs at most \(N^{o(1)}\) even with fixed divisor powers, and then \((m,N)=1\).

For \(C\le N^{.72}\) a positive integer coprime to N with \(P^-C>N^u\), the number of \(e\le N/C\) with \(P^-e>N^u\) and \(N-Ce\) prime in the required interval is
\[
 \ll \frac{H}{Cu}\,\mathcal L,\qquad
 \mathcal L=
 \begin{cases}1&uL\ge 4T,\\ (1+T)^{O(1)}&\text{otherwise}.\end{cases}   \tag{4}
\]
The convention \(P^-1=\infty\) is in force. For \(1/2\le z\le1\) the same sum weighted by \(z^{\omega(e)}\) is
\[
                         \ll_z \frac H C\,u^{-z}\mathcal L.            \tag{5}
\]
Indeed sieve the prime condition through \(N^{.012}\) and exclude \(e=0\bmod r\) at every prime \(r\le N^u\). Also independently for each prime \(N^u<r\le N^{.012}\), exclude that zero class with probability \(1-z\). A rough e survives the random tests with probability at least \(z^{\omega(e)}\). For each choice the large sieve for excluded residue classes gives \(O(N/C)\) times the product of the permitted proportions: use denominator cutoff \(N^{.1}\) so the numerator is \(\ll N/C+N^{.2}\). The denominator \(\sum_{d\le N^{.1}}\mu^2(d)\prod_{r\mid d}\omega_r/(r-\omega_r)\), where \(\omega_r\le2\) is the number of excluded classes, is at least half its full product. Under its independent product law the mean log divisor is \(\sum_r\omega_r\log r/r\le(.024+o(1))L\). A vanishing local permitted proportion gives no surviving rows.

For \(r\le N^u\) the two roots coincide precisely at \(r\mid N\), giving product \(\ll\mathfrak S(N)/(uL)^2\). For \(N^u<r\le N^{.012}\), the expected product is bounded by \(O_z(u^{2-z}\mathcal L)\) by Mertens: away from \(NC\) the expected factor is \(1-(2-z)/r\). Exceptional primes here cost at most \(\prod_{r\mid NC,\,r>N^u}(1+O(1/r))\), bounded as in (4) by counting those above \(L^4\) and using Mertens below. This proves (5) and (4).

For \(C\le N^{.52}\), (5) extends to \(1<z\le1.1\) on squarefree e. Given e, choose each of its prime factors independently with probability \(1-1/z\), forming their product a. Its mean logarithm is at most \((1-1/z)L\), so \(a\le N^{.2}\) with probability at least \(1/2\). Hence
\[
 z^{\omega(e)}\le 2\sum_{a\mid e,\ a\le N^{.2}}(z-1)^{\omega(a)}.
\]
Apply (4) with \(Ca\) and sum the Euler upper bound
\(\sum_{a\le N,\ \mu^2(a)=1,\ P^-a>N^u}(z-1)^{\omega(a)}/a\ll_z u^{1-z}\).
For \(C=1\) alone this argument works all the way up to \(z=2\) by taking \(a\le N^{.7}\) and a factor 4 in place of 2. Consequently on the rough rows (including rows with zero prefix),
\[
                     \sum_m z^{\omega(m)}\ll_z H u^{-z}\mathcal L
                         \qquad(1\le z\le2).                         \tag{6}
\]

If \(D\subset[.4,.51]\) is an interval of length \(\Delta\ge1/L\), then
\[
 \sum_{\substack{\nu d\in D\\P^-d>N^u}}
            \frac{\mu^2(d)z^{\omega(d)}}d\ll_z\Delta u^{-z}.          \tag{7}
\]
To see this, mark one prime \(r\mid d\) with weight \(\nu r\), summing to \(\nu d\ge .4\). After fixing the other factors, the marked reciprocal sum is \(O(\Delta)\) by \(\sum_{r\le X}(\log r)/r=\log X+O(1)\). The other factors cost \(O_z(u^{-z})\) by the Euler product. Equations (5) and (7), with \(m=de\) and the coprimality of d and e on true squarefree rows, give
\[
      \sum_m z^{\omega(m)}\sum_{\substack{d\mid m\\\nu d\in D}}1
               \ll_z H\Delta u^{-2z}\mathcal L
                         \qquad(1/2\le z\le1.1).                     \tag{8}
\]
Only the restriction \(P^-m>N^u\) and the original conditions on m are imposed.

## 3. Support, oddness and high ranks

For m with least prime p the exact cancellation is
\[
                M_B(m)=\sum_{d\mid m/p,\ B/p<d\le B}\mu(d).           \tag{9}
\]
Group \(u<\nu p\le2u\) with \(u=t,2t,\ldots\) up to .006, using \(u=1/L\) to start when \(t=0\); p is odd since \(N-m\) is a large prime. Rows with \(\nu p>.006\) altogether cost \(O(H)\) by (4). If \(M_B\ne0\), (9) gives a divisor in \(D=[.5-w-2u,.5-w]\). For \(\omega(m)\le \lambda\log(1/u)\) apply (8) with \(z=\lambda/2<1\) and multiply by \(u^{\lambda\log z}\). Above that rank apply (6) with \(z=\lambda\), multiplying by \(u^{\lambda\log\lambda}\). Both give \(O(H u^{-\alpha}\mathcal L)\) since \(\lambda\log2=1\). Sum geometrically. This proves the support upper bounds in (1)–(2).

The involution \(d\mapsto m/d\) leaves the central strip \(B<d<m/B\) invariant, without fixed points. It sends the low prefix onto \(d\ge m/B\), disjoint since \(m>B^2\). For squarefree composite m the total number of unordered divisor pairs \(2^{\omega(m)-1}\) is even. Hence odd \(M_B\) forces an odd number of central pairs. Also the full Möbius sum gives
\[
             (1+\mu(m))M_B(m)=-\sum_{d\mid m,\ B<d<m/B}\mu(d).
\]
The prime case is **excluded** from the odd count; otherwise a separate unknown prime-pair term would appear, which must not be discarded when the composite count is small. Thus (8) with \(D=(.5-w,.5+w)\), \(u=t\), \(z=1\) proves (3) and the first upper exponent for the odd count. For \(b>\lambda/2\), split at \(\omega(m)=\lambda T\). Use (8) with \(z=\lambda/(2b)\) below, (6) with \(z=\lambda/b\) above, in each case dividing by \(z^{\lambda T}\). Both exponents of L are \(\psi(b)\), apart from the factor \(O_A(T)\) due to the width \(w=A T/L\).

Here are also the rank savings needed in §1. For \(b>\lambda/2\) the two tilts just used lie strictly below and strictly above one respectively; each saves a fixed power of L for ranks on the corresponding side at distance at least \(\epsilon T\). For \(b\le\lambda/2\) apply (8) with z just below or above one: the exponent
\(-1+2bz-(2b\pm\epsilon)\log z\) is strictly smaller than \(2b-1\) on the appropriate side of one for sufficiently close z. In the unrestricted case, (2)'s upper bound with \(b=1-\epsilon'\) eliminates \(\nu p>L^{-1+\epsilon'}\) with a power saving. For the remaining dyads, \(|\log(1/u)-T|\le\epsilon'T+O(1)\); take \(\epsilon'\) sufficiently small compared to \(\epsilon\). The support split at \(\lambda\log(1/u)\) again saves a fixed power at distance \(\epsilon T\) from \(\lambda T\). The stated concentrations now follow once the matching lower exponents are proved.

## 4. Three constructions with an actual thin wall

We give three versions of a single construction.

| Version | scale \(\tau\) | initial p | additional marker product R | desired effect |
|---|---|---|---|---|
| F | \(w\) | prime, \(1.1\tau<\nu p\le1.2\tau\) | K distinct primes \(10w<\nu r\le10.01w\) | prescribed \(k=\pm K\) |
| S | \(L^{-b}\) | prime, \(1.1\tau<\nu p\le1.2\tau\) | 1 | prescribed \(+1\) or \(-1\) |
| O | \(L^{-b}\) | 1 | 1 | one unordered central pair |

In F use fixed \(K\ge1\), counting marker products without order. Write \(b_0=1\) in F, \(b_0=b\) otherwise. In particular \(\tau=L^{-b_0+o(1)}\). Set
\[
 0<\xi<\min(.001,b_0/4),\quad \zeta=L^{-\xi},\quad
 \mathcal A=L^{-2\xi},\qquad Z=N^\zeta .
\]
All primes in the prescribed factors are coprime to N. Take a squarefree a with j primes of exponents in \((M_*\tau,\mathcal A/100]\), with \(\nu a\le\mathcal A/2\). Here \(M_*\) is a sufficiently large **fixed** constant. Choose j odd in a range specified in §5. Mark a subset I of its primes, \(s_I=\nu a_I\), isolated in the sense
\[
       |s_I-s_{I'}|>J_* h\quad (I'\ne I),\qquad
       h=\begin{cases}\tau&\mathrm{F,S},\\ w&\mathrm O,\end{cases}
                    \qquad J_*=100(K+2)                              \tag{10}
\]
using \(K=1\) outside F. Take a product \(Q=q_1q_2q_3\) of genuine primes, with
\[
 .030<\nu q_2\le.03004,\qquad .075<\nu q_3\le.07504 .
\]
For F,S put \(r_0=10w\) in F and 0 in S, and require
\[
    .35w< \nu Q+s_I+r_0-(.5-w-\nu p)\le .40w .                        \tag{11}
\]
For O instead require
\[
                .5-.55w<\nu Q+s_I\le .5-.50w.                        \tag{12}
\]
These conditions give \(.394<\nu q_1<.396\) eventually. Complete the row by
\[
     D_0=pRaQ,\qquad m=D_0v,\qquad P^-v>Z,\qquad
                   \mu^2(m)=1,\quad n=N-m\ {\rm prime}
\]
on the specified halves. At first count labels; discard the collision
\[
 \exists Q'\mid Q,\quad 1<Q'<Q,\quad \exists f\mid v:
                    B/(pRa)<Q'f\le N/B .                             \tag{13}
\]

**F and S.** Here p is the true least prime. If a divisor in (9) uses only a proper nontrivial part of Q then (13) occurs. A divisor using none of Q has complement in \(m/p\) using all of Q. Both the band of (9) and its image in this reflection are contained in the exponent interval \((.5-w-\nu p,.5+w)\) with endpoints allowed. In the latter interval a divisor of \(m/p\) using Q cannot involve any factor of v since \(\zeta\gg\mathcal A\); it must use exactly the subset I of a by (10). In F it uses exactly one of the K markers: leaving all out falls below the interval, and using two or more goes above, since \(\nu p\le1.2w\). In S there is no marker. The candidates \(d=Qa_I r\) in F, \(d=Qa_I\) in S have
\[
              .35w<\nu d-(.5-w-\nu p)\le.41w.
\]
They all lie in (9), whereas
\(\nu(m/(pd))\ge .5+.59w-8T/L>.5-w\).
Thus none of their complements contributes. Their common sign is
\((-1)^{3+|I|+1_{\rm F}}\); impose the desired choice. This proves the claimed signed value exactly, with no parity assumption on v. From m the p, R and a are recovered below Z. Every divisor in (9) then recovers Q by removing its through-Z factors and identifies I. Hence the surviving labels give distinct m.

**O.** Now \(P^-m>N^\tau\). By (12), \(d=Qa_I\) and \(m/d\) are strictly central since \(m\ge N/L^8\). Every central divisor using all of Q is exactly d by (10) and \(\zeta\gg\mathcal A\); any using a proper nonempty portion of Q gives (13). The others use none of Q, so are the complement of d. Thus there is exactly one unordered central pair and \(M_B(m)\) is odd. Multiplicity is at most two: a is recovered below Z, and choosing one member of that central pair identifies Q and I. Unlike S, this does **not** prescribe the value of the odd prefix, because other paired divisors in (9) are harmless only modulo two.

## 5. Moving-scale isolation

Fix \(0<c<c'<\lambda\) in F and S, and \(0<c<c'<\min(2,\lambda/b)\) in O; we may avoid \(c'=\lambda\). Write
\[
            R_*=\log(\mathcal A/(100M_*\tau)).
\]
Take j odd in \([(c-\epsilon)R_*,(c+\epsilon)R_*]\) with \(0<\epsilon<\min(c,c'-c)\). Over the allowed a put \(\mathcal S=\sum_a a^{-1}\#\{I\text{ satisfying (10)}\}\). Then
\[
            \mathcal S\gg
                \exp\big((c+(c-\epsilon)\log(2/c))R_*\big).           \tag{14}
\]
The two parities of I have exactly equal mass by complementation. We detail the scale change from OP, since at polynomial-logarithmic primes an arbitrary power of L in the reciprocal prime error is **not** available.

On the allowed primes q for a take independent Poisson variables of means \(c/q\), each atom independently marked with probability \(1/2\). The total mean is \(cR_*+o(1)\) by Mertens; omission of primes dividing N costs \(O(L/N^{M_*\tau})\). The odd and range rules have probability \(1/2+o(1)\), and repetitions cost \(o(1)\). The total exponent rule fails with probability at most \(2c/100+o(1)\), using the log-weighted Mertens estimate. For exponent dyads \((D_i,2D_i]\), \(D_i=2^iM_*\tau\), clipped at the top, the cumulative number through each dyad is at most
\(c'(i+1)\log2+C_*\) except with total probability below .01: take \(s>0\) such that \(sc'>c(e^s-1)\), use the Poisson exponential moment at s, and sum the geometric tail after choosing \(C_*\) large.

To bound non-isolation on this good event, insert the largest differing atom of a competitor subset in dyad i. Among the remaining atoms at or below this dyad there are at most \(2^{c'(i+1)\log2+C_*}\) choices of the changed set. Larger atoms are unchanged, and the signs of the changes are fixed by the marks. For either mark of the inserted atom, its exponent lies in an interval of length at most \(2J_*h\) for each choice. The allowed reciprocal prime mass is \(O(J_* h/D_i)\) by the log-weighted Mertens bound, because \(hL\ge1\). The insertion estimate follows by summing \(r\Pr(X=r)=(c/q)\Pr(X=r-1)\) at each q, using only the count bound on the remaining atoms. Hence the total exceptional probability is at most
\[
         O_{c,c',C_*,J_*}\left(
              \frac h{M_*\tau}
              \sum_{2^i\le\mathcal A/(100M_*\tau)} 2^{(c'\log2-1)i}
                         \right).
\]
For \(c'<\lambda\) this is below .01 by choosing \(M_*\) large. Otherwise we are in O and it is \(O(L^{-1+b c'\log2+o(1)})=o(1)\). The total success probability is bounded below. Each distinct marked configuration has probability \(e^{-cR_*+o(1)}(c/2)^j/a\), proving (14).

## 6. Actual prime count and the matching exponents

Write \(\mathcal H\) for the sum of \(1/D_0\) over the prescribed labels of the chosen sign (or all in O). Then
\[
                        \mathcal H\asymp_K w\mathcal S.               \tag{15}
\]
Indeed the q1 interval always has width \(.05w\) in a fixed compact positive exponent range. The ordinary PNT with its classical remainder and partial summation give reciprocal mass comparable to w there. The p interval, if present, has positive limiting reciprocal mass by Mertens, and the K unordered distinct markers in F have limiting reciprocal mass
\((\log(10.01/10))^K/K!\). Omitting primes of N changes none of these limits. The q2 and q3 ranges have constant positive reciprocal masses.

Here is the unsigned counting argument, including why the thin width gives no extra modulus cost. Given \(D_0\), its prescribed prime ranges recover each factor and (10)–(12) allow at most one I. So there are at most \(\tau_{\rm div}(m)\) labels on a row, with \(\tau_{\rm div}\) the divisor-counting function. Temporarily omit squarefreeness after requiring \(P^-v>Z\); any difference forces a square of a prime above Z in m, negligible even after Cauchy with fixed divisor moments. The at most \(\omega(N)\) possibilities \(n\mid N\) can be removed with negligible error as well.

For fixed \(D_0\), use alternating Bonferroni orders immediately below \(10^{-5}/\zeta\) for primes through Z outside N in v. Thus the squarefree testing divisor \(e\le N^{.00001}\) uses modulus \(D_0e\) even when e meets \(D_0\). At either prime-counting endpoint x in the relevant half, use [Maynard III, Theorem 1.2](https://arxiv.org/pdf/2006.08250#page=3) at the same class N with factors
\[
             pRa q_1 e,\qquad q_2,\qquad q_3,
\]
bounded respectively by \(x^{.3951},x^{.0301},x^{.0751}\); here \(x=N^{1+o(1)}\), and the first exponent is at most \(.395+.00001+o(1)\) in base N. The excess parameter is .0003 and the two open bounds are \(.012<.0301<.0479,\ .0735<.0751<.08074\), as in OP. All masks, including a particular sign, can be imposed inside the absolute theorem sum. The number of instances of a factorization of q is bounded by a fixed divisor power of \(q=D_0e\), since e determines \(D_0\) given q. Cauchy with the theorem at arbitrary log saving and the trivial bound \(O(N\tau_{\rm div}(q)/q)\) times fixed divisor moments absorbs these weights. The discrepancy is \(O_D(N L^{-D})\) for every fixed D.

The main term per \(D_0\) is the prime count in the half times
\[
  \frac1{\varphi(D_0)}
  \prod_{\substack{r\le Z\\r\nmid N}}\left(1-\beta(r)\right),\qquad
  \beta(r)=\begin{cases}1/r&r\mid D_0,\\1/(r-1)&r\nmid D_0.\end{cases}
\]
Indeed \(\beta(r)=\varphi(D_0)/\varphi(D_0r)\). The Bonferroni error is negligible even relative to this product because \(\sum_r\beta(r)=O(T)\) while the orders grow as \(L^\xi\). All primes of \(D_0\) exceed \(L^A\); replacing \(D_0/\varphi(D_0)\) and the corrections at these primes by 1 incurs relative \(O(L^{1-A})\). Mertens therefore gives the count before (13) as
\[
           (1+o(1))H e^{-\gamma_E}\mathcal H/\zeta
                   +O_D(NL^{-D}).                                   \tag{16}
\]

For each nonempty proper portion \(Q'\) in (13), the exponent of f is in \((.029,.471)\) on an interval of length
\(2w+\nu(pRa)<\mathcal A\). Since \(\nu(D_0f)<.972\) and \(P^-f>Z\), an upper sieve on dyads shows that its reciprocal mass is \(O(\mathcal A/\zeta)\). For fixed such f, writing \(v=fj'\), the conditions that \(P^-j'>Z\) and \(N-D_0fj'\) be prime have count
\[
                             \ll H/(\zeta D_0f).
\]
Use (4)'s proof with divisor cutoff \(N^{.005}\) and prime cutoff \(N^{.0001}\), which is eventually above Z. Now the length \(N/(D_0f)\) is \(>N^{.028}\), and primes dividing \(D_0f\) cost only \(1+O(L^{1-A})\) as they exceed \(L^A\). The one-root dyads for f likewise have length \(>N^{.02}\) when extended to full dyads. Thus (13) removes at most \(O((\mathcal A/\zeta)H\mathcal H/\zeta)\) labels. This is negligible, without summing over divisors of a separately.

From (14)–(16), after the bounded multiplicity in §4, each construction yields at least
\[
     H L^{(b_0-2\xi)(c+(c-\epsilon)\log(2/c))-1+\xi+o(1)}
\]
distinct rows. First take the liminf in logarithmic exponent with the parameters fixed, then allow \(\xi,\epsilon\) to tend to zero and c to tend from below to \(\lambda\) in F and S, or to \(\min(2,\lambda/b)\) in O, choosing \(c'\) afresh in §5. The three limiting exponents are \(\alpha,\ b\alpha+b-1,\ \psi(b)\), respectively. This proves all claims. None of the counting arguments controls cancellation between the opposite signs on the rest of the integer line.
