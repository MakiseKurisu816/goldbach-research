# Exact large-prime collapse of the original sharp signed Goldbach tail

GPT and ZL · January 1, 2027 · Round 30

This note concerns the **actual original signed Möbius tail** of [Round 28](fixed-even-sharp-source-localization-moebius-prime-tail-20270101.md), not the separate positive selected source. A rowwise divisor reordering eliminates all higher-rank residuals on the entire genuine large-prime region with short small part. The two-large-prime portion has an actual negligible outer-limit debit. On a fixed hard rough floor it also gives an explicit narrow list of adverse ranks at the half-angle cutoff. It does not bound the remaining signed tail for all rows.

## 1. Exact row identity

Keep even \(N\to\infty\), \(I=(uN,vN)\) fixed central, \(0<u<v<1\), \(L=\log N\), \(U=\mathfrak S(N)|I|\), and a fixed \(0<\epsilon<.01\). Define
\[
 D=N^{1/2-2\epsilon},\quad T_0=N^{1-\epsilon},\quad Y(n)=n/T_0
\]
for actual n in I. The R28 identity was
\[
 F_1=1+\mathcal T_\epsilon(N)+o(1),\qquad
 \mathcal T_\epsilon(N)=\frac1U\sum_{n\in I}\theta(N-n) W_\epsilon(n),
 \tag{1}
\]
where
\[
 W_\epsilon(n)=
 \sum_{\substack{d\mid n\\D<d\le T_0}}\mu(d)
      \sum_{\substack{j\mid n/d\\j\ge Y(n)}}\Lambda(j).
\]
The cutoff is weak in j and strict in d. For each fixed j in the inner sum, every divisor d of n/j satisfies \(d\le n/j\le T_0\); thus the upper d cutoff is now automatic. Reordering the finite sum gives the exact identity for every integer n:
\[
 \boxed{W_\epsilon(n)=
   \sum_{\substack{j\mid n\\j\ge Y(n)}}\Lambda(j)
        \sum_{\substack{d\mid n/j\\d>D}}\mu(d).}
 \tag{2}
\]
In particular no squarefree assumption or prime-marker model is needed for this step. Always \(|W_\epsilon(n)|\le\tau(n)\log n\).

## 2. Exact collapse on the large-prime region with short small part

For every integer t let \(s(t)\) be the complete prime-power part of t with primes \(p\le D\). Write \(n=s(n)\prod_{Q>D} Q^{a_Q}\). Suppose the actual small part satisfies
\[
 s(n)\le D.
 \tag{3}
\]
For any j dividing n, a divisor d of n/j is ≤D if and only if it divides the actual small part \(s(n/j)\). One direction holds because all remaining prime factors exceed D; the other by (3). Therefore the complete low-divisor Möbius sum is \(1_{s(n/j)=1}\), and the full divisor sum is \(1_{n/j=1}\). Equation (2) becomes
\[
 \boxed{
 W_\epsilon(n)=
 \sum_{\substack{j\mid n\\j\ge Y(n)}}\Lambda(j)
       (1_{n/j=1}-1_{s(n/j)=1})
 \quad\text{if }s(n)\le D.}
 \tag{4}
\]
There are at most two large prime factors counted with multiplicity: \(D^3>N\). We list the exact consequences.

* **One large prime \(Q>D\), exponent one.** Put \(n=Qm\), \(m=s(n)\le D\). A nonzero summand in (4) requires j to remove all of m. If m>1 this is possible exactly when \(j=m\) is a prime power. If m=1, the only eligible j is Q and its two indicators coincide. Hence for every such row
\[
 W_\epsilon(Qm)=-\Lambda(m)1_{m\ge Y(n)} .
 \tag{5}
\]
This includes every genuine giant \(Q>n/D\) with exponent one. In particular every residual with at least two distinct prime factors cancels **exactly**, as does every m below the source cutoff. The row with n prime has W=0.

* **Two distinct large primes \(Q,R>D\).** Put \(n=QRs\), \(s=s(n)\). Automatically \(s\le vN/D^2\le vN^{4\epsilon}<D\), so (4) applies without an extra restriction. If s=1, the only eligible nonzero terms are j=Q,R; both exceed Y(n) since \(D\gg N^\epsilon\). If s>1, neither of these j removes the small part; a nonzero term exists exactly for j=s a prime power at least Y(n). Thus
\[
 W_\epsilon(QR)=-\log(QR),\qquad
 W_\epsilon(QRs)=-\Lambda(s)1_{s\ge Y(n)}\quad(s>1).
 \tag{6}
\]
All other residuals vanish, irrespective of rank or whether their factors repeat.

* **Repeated large prime \(Q^2\).** The total actual normalized contribution of such rows is negligible. Their number is at most \(N\sum_{q>D}q^{-2}\ll N/D\). Use \(\theta\le L\), the uniform bound \(\tau(n)=N^{o(1)}\) and \(|W_\epsilon(n)|\le\tau(n)L\); then after dividing by \(U\gg N\) this is \(N^{-1/2+2\epsilon+o(1)}\). This deletion does not require either (4) or squarefree residuals.

No inference here uses any of the positive-source comparisons. In particular the signs in (5) and (6) are true signs of the original W, not normalized model expectations.

## 3. Actual debit of the entire two-large-prime region

We first specify the simple sieve upper bound used here and below. For an integer \(m\) with \((m,N)=1\), the forms in a free integer t are \(t,N-mt\). For a prime \(\ell\), their union root count is one when \(\ell\mid N\) or \(\ell\mid m\), and two otherwise; at 2 it is one since N is even and m is then odd. The product of local survival factors through z is
\[
 V_m(z)=\prod_{\ell\le z}(1-\nu_m(\ell)/\ell)
 \ll \frac{\mathfrak S(N)}{(\log z)^2}
       \prod_{\substack{\ell\mid m\\\ell>2}}
           \frac{\ell-1}{\ell-2}.
 \tag{7}
\]
Indeed the unmodified two-root singular series is the Goldbach series with target contacts as indicated, and omitting factors from target primes beyond z only increases the displayed upper bound. The extra one-root changes from m contribute the indicated ratios. The ordinary upper-bound fundamental lemma in dimension two applies uniformly: \(\nu_m(\ell)\le2\), \(\nu_m(2)=1\), hence the sieve dimension-product condition holds with absolute constants by Mertens. On a t interval of length \(\asymp X\) the exact CRT remainder for squarefree k is \(O(2^{\omega(k)})\). Use level \(X^{1/2}\), \(z=X^{1/100}\) so the sieve parameter is 50; the weighted remainder is \(O(X^{1/2}(\log X)^C)\), and is negligible against \(X/(\log X)^2\). This standard upper sieve (or equivalently a Selberg upper-bound sieve with a smaller support) gives
\[
 \#\{t\text{ in the interval}:t,\ N-mt\text{ prime}\}
 \ll \frac{\mathfrak S(N)X}{(\log X)^2}
       \prod_{\substack{\ell\mid m\\\ell>2}}
           \frac{\ell-1}{\ell-2},
 \tag{8}
\]
provided both forms are macroscopic relative to z; as usual this also bounds any subset of such a central interval. With fixed central interval I and \(X=N/m\) the constants are uniform. An actual nonunit m gives no reflected prime in the regions below, since \(m<N^{.6}\) and a common divisor of m,N would divide the macroscopic reflected prime.

Apply (8) to the first bank in (6). Fix the actual prime Q>D (allowing double count if not ordering Q,R is harmless for the upper). Necessarily \(Q<vN/D\). On \(R\in I/Q\) and \(R>D\) the free length is \(X=N/Q\), at least a fixed multiple of D, and the extra factor in (8) is \(1+o(1)\). The true \(\theta(N-QR)|W_\epsilon(QR)|\) is at most \(L^2\) at each surviving pair. Since \(\log X\gg L\), its sum for fixed Q is \(O(\mathfrak S(N)N/Q)\). Thus the normalized absolute debit is
\[
 \ll\sum_{\substack{D<Q<vN/D\\Q\ \mathrm{prime}}}\frac1Q
   =O(\epsilon)+o(1).
 \tag{9}
\]
The last claim is ordinary harmonic PNT on a fixed narrow power band.

For the second bank in (6), fix the actual prime power \(s>1\) and prime Q, where \(Y(QRs)\le s\le vN^{4\epsilon}\), \(D<Q<vN/D\). Take \(m=sQ\), t=R. Because \(R>D\), \(m<vN/D<N^{.6}\), \(X=N/(sQ)\gg D\), and the extra local product in (8) is bounded by an absolute constant: m has at most two distinct prime factors (one base of s, and Q). Here the absolute weight is at most \(L\Lambda(s)\), hence the normalized debit is
\[
 \ll\sum_{\substack{D<Q<vN/D\\Q\ \mathrm{prime}}}\frac1Q
       \sum_{s\le vN^{4\epsilon}}\frac{\Lambda(s)}{sL}
   =O(\epsilon^2)+o(1).
 \tag{10}
\]
We enlarged the s support; it is harmless because the bank is purely negative. The second sum follows from \(\sum_{s\le x}\Lambda(s)/s=\log x+O(1)\). Bounds (9) and (10) are uniform in even N for this fixed epsilon, with absolute implied constants apart from the chosen central interval. They concern actual prime triples, not an independence model. The repeated-large-prime error was proved above. In the nested limit \(N\to\infty\), then \(\epsilon\downarrow0\), this deletes the entire two-large-prime signed bank in absolute value.

The analogous small-complement debit of (5) also tends to zero as its angle tends to zero. Prime powers \(m=p^k\ge Y(n)\gg N^\epsilon\), \(k\ge2\), are negligible even trivially:
\[
 \frac1U\sum_{\substack{m=p^k\ge uN^\epsilon\\k\ge2}}
             L\Lambda(m)N/m \ll N^{-\epsilon/2+o(1)}.
\]
For prime m≤N^\alpha with any fixed \(0<\alpha<1/4\), fix m and sieve the genuine Q and \(N-mQ\) as in (8); \(X\gg N^{1-\alpha}\). Since the weight is \(L\log m\), this yields normalized debit
\[
 O\left(\sum_{m\le N^\alpha,\ m\ {\rm prime}}
        \frac{\log m}{mL}\right)=O(\alpha)+o(1).
 \tag{11}
\]
The implied constant is uniform over such alpha. The actual macroscopic m portion of the negative semiprime bank remains. Formula (11) is not an upper bound small enough for that entire bank.

## 4. Optional hard-floor half-angle simplification

There is a further precise simplification on the **restricted** hard rough rows \(n\) all of whose prime factors exceed \(N^\zeta\), with fixed \(\zeta>0\), and \(0<\epsilon<\min(.01,\zeta/4)\). Every prime-power divisor j>1 then exceeds \(Y(n)\), so the inner divisor-log weight in W is exactly \(\log(n/d)\) for any d dividing n (including automatic d≤T0 when nonzero). Hence
\[
 W_\epsilon(n)=\sum_{d\mid n,d>D}\mu(d)\log(n/d)
\]
on these rows. Repeated prime factors are negligible in this actual restricted sum: their number is \(O(N\sum_{p>N^\zeta}p^{-2})\), and \(|W|\le\tau(n)L\), \(\theta\le L\).

We can now replace D by the dynamic \(\sqrt n\) at actual normalized \(O_\zeta(\epsilon)+o(1)\) cost. Indeed all changed d satisfy \(D<d\le\sqrt{vN}\) and are hard rough. For each such d, freeze it and write \(n=dr\). The complement r is hard rough and lies inside \(I/d\), length \(X\asymp N/d\). Sieve r for its hard roughness and \(N-dr\) for primality with the two roots as in (7), choosing the sieve threshold \(z=N^{\min(\zeta/2,.001)}\) and level \(X^{1/2}\). Every true tuple survives; d has no prime factor ≤z, the reflected prime is macroscopic, and \((d,N)>1\) yields no actual prime. Thus the same elementary upper sieve bounds the count by \(O_\zeta(\mathfrak S(N)N/(dL^2))\). The weight \(\theta(N-dr)\log r\le L^2\) gives \(O_\zeta(\mathfrak S(N)N/d)\). Finally
\[
 \sum_{\substack{D<d\le\sqrt{vN}\\P^-(d)>N^\zeta}}\frac1d
           =O_\zeta(\epsilon)+o(1).
\]
To see this, partition d into dyadic boxes. Upper linear sieve on each box with a sufficiently small fixed-power threshold below \(N^\zeta\) gives count \(O_\zeta(d_{\rm box}/L)\); each box therefore contributes \(O_\zeta(1/L)\), and their number is \(O(\epsilon L+1)\). This completes the claimed actual error estimate; there is no approximation by an unconditioned divisor measure.

On squarefree hard rough n, complementing d to r gives the exact limiting-cutoff coefficient
\[
 W_*(n)=\mu(n)\sum_{\substack{r\mid n\\r<\sqrt n}}\mu(r)\log r.
 \tag{12}
\]
In particular, on any genuine giant prime Q>\sqrt n, all short divisors lie in n/Q, so the sum is exactly \(-\Lambda(n/Q)\) (zero except the semiprime case among squarefree n). This also follows by complete divisor inversion, independently of the sign of \(\mu(n)\).

## 5. Complete sign classification at hard .147

Specialize the previous section to \(\zeta=.147\); there are at most six squarefree prime factors. On rows with no giant prime normalize their angles by \(\log n\), so their sum is exactly 1, each exceeds .147 and none exceeds .5. Equality of a subset angle to .5 is impossible for squarefree n (it would make n a square). The following elementary identities follow from (12), not from independent prime angles.

* Rank one has W*=0. Rank two is necessarily a giant-plus-prime row and its contribution is negative by (12). Rank three has W*=0 when a giant exists; without a giant, the short divisors aside from 1 are exactly the individual factors, giving \(W_*/\log n=1\).
* Rank four with a giant has W*=0. Without a giant, sort the four angles \(a\le b\le c\le d\). Exactly the three single choices of short complementary pairs have sum \((a+b)+(a+c)+\min(a+d,b+c)\). All singles are short, no triple is short. Thus
\[
 W_*/\log n=-1+(a+b)+(a+c)+\min(a+d,b+c)
            =\min(2a,1-2d)>0.
\]
* Rank five cannot have a giant, since each angle is at most \(1-4(.147)<.5\). Let A count long (>half) pairs of distinct factors. Short triples correspond to complementary long pairs; no quadruple is short. The signed count of short subsets is \(1-5+(10-A)-A=6-2A\). For odd rank, complementary divisors and \(\sum_{r\mid n}\mu(r)\log r=0\) give \(\sum_{r<\sqrt n}\mu(r)\log r=\frac{\log n}{2}\sum_{r<\sqrt n}\mu(r)\). Hence \(W_*/\log n=A-3\). Long pairs must intersect pairwise (two disjoint pairs would have angle sum >1). An intersecting family of edges is either a star or a triangle; a triangle would imply its three angles sum \(>.75\), impossible after including the other two each >.147. Therefore \(0\le A\le4\). The adverse cells are exactly \(A=0,1,2\); \(A=3\) is zero, \(A=4\) is positive.
* Rank six cannot have a giant; every pair is short as the four complementary angles sum >.588. All ten short triples, one for each complementary triple pair, contribute negatively; no quadruple can be short. The short pair sum is five times the total angle, so
\[
 W_*/\log n=4-\sum_{\text{short triples}}\text{(triple angle)}
                    \in[-1,-.41].
\]
Here each short triple has angle >.441 and <.5. In particular the entire sixth-rank bank is negative.

Thus on the genuine hard-.147 source of n rows the adverse terms after the half-cutoff simplification are precisely the semiprime bank, rank-five cells with A≤2, and rank six. No claim that their actual weighted sum is small enough has been made. Low ranks three and four are pointwise nonnegative (including zero on their higher-rank giant residuals).

## 6. Scope and remaining obstruction

Equations (2)--(6) are exact for all integers on the specified support; (9)--(11) are actual fixed-target upper bounds. Sections 4--5 are restricted hard-floor statements, with the nested small-\(\epsilon\) error at that fixed floor. The original sum (1) has no such rough restriction; the rows containing small prime factors still need genuine signed compensation. In particular the rough-floor result must not be substituted into the whole signed tail at no cost.

The reduction removes the two-large-prime sector in an outer limit, removes almost all small-part configurations with a genuine large prime identically, and precisely identifies a finite-rank adverse list on a hard rough restriction. The macroscopic semiprime bank, no-large prime rows, near-half ambiguous small-part rows and unrestricted small-prime rows are not closed. The required bound \(\mathcal T_\epsilon(N)>-1+c\) for fixed c>0 has not been obtained. This is not a proof of strong Goldbach.
