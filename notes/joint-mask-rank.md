# A high real-rank obstruction on genuine reflected prime entries

The following concerns an ordinary bounded matrix completion, not tensor subrank, sign rank or the existence of a pair of primes. It is an application of a signed cancellation estimate against **arbitrary low-rank masks**, on actual entries of the integer reflection. In the lower count the measured endpoint is composite and has a small prime factor. No lower bound for a prime–prime count is asserted.

## 1. Statement

Write $a=.008$, take even N sufficiently large, and use
\[
  L=\log N,\quad B=\sqrt N/L^A,\quad
  J=[N/L^8,N-N/L^8],\quad J_\pm=J\cap\{m:\ \pm(m-N/2)>0\}
\]
on integers at the original fixed $A\ge10^6$. Use $H=\mathfrak S(N)N/(2L^2)$ with the full binary singular series of [JL](joint-label-prefix.md). Form a rectangular array with rows $h\le N,\ P^-h>N^a$ and columns prime p in $(N^{.007},N^a]$. On the domain
\[
   \mathcal D=\{(h,p):ph\in J_-\}
\]
give it the entry $\mathcal P(h,p)=1_{\mathbb P}(N-ph)$. Write $n=N-ph$. Each entry in this domain is measured on a different actual row $m+n=N$, since $p=P^-(ph)$.

For every fixed $0<\epsilon<.001$, there exists $c_\epsilon>0$ such that for all sufficiently large even N and **every** complex matrix W on the rectangle satisfying
\[
       \max_{h,p}|W(h,p)|\le1,\qquad
                     \operatorname{rank}_{\mathbb C} W\le N^{a-\epsilon},
\]
one has
\[
 \boxed{\displaystyle
   \sum_{(h,p)\in\mathcal D}|\mathcal P(h,p)-W(h,p)|^2
                                    \ge c_\epsilon H .}              \tag{1}
\]
The same lower bound up to a factor 2 holds in absolute first power. In particular the minimum ordinary real or complex rank over **bounded** exact completions has exponent $a+o(1)$, the exponent of the number of columns. The proof first bounds all entries on the parameter rectangle. Section 7 removes any condition on **unobserved** entries, by finding the obstruction on fully observed rectangles. It does not allow arbitrary unbounded approximants on the entries used for the error.

In fact (1) holds upon restricting the sum to a subset where n is squarefree, has no prime through a fixed power $N^{\rho(\epsilon)}$, and has a **nonzero** Möbius divisor prefix at B. For real $0\le W\le1$ the subset can be reduced further to n prime or having *negative* prefix. The argument does not show that this rank can be added to any diagonal capacity in a Goldbach comparison.

## 2. A maximal signed estimate in the two integer labels

Retain all notation and scales of JL, including
\[
 \sigma=\eta^{.9995},\quad\rho=\eta^{.9988},\quad
 Y=N^\sigma,\quad Z=N^\rho,\quad R=\log^2(1/\eta).
\]
The order is fixed $\epsilon$, then fixed sufficiently small $\eta$, then $N\to\infty$, followed by $\eta\downarrow0$ when stated. A rapid error in units H means that the first absolute limsup is $O_{j,\epsilon}(\eta^j)$ for every fixed $j>0$.

Restrict columns for now to $N^{a-\epsilon/2}<p\le N^a$. Use $m=ph\in J_-$ and $n=N-m$, with
\[
    s(n)=\prod_{Y<r\le Z,\ r\mid n,\ r\ {\rm prime}}r,\qquad
    M(n;X)=\mu^2(n)1_{P^-n>Y}\sum_{d\mid n,\ d\le X}\mu(d).
\]
For each squarefree band integer $s\le N$ including 1 take an arbitrary complex mask $W_s(h,p)$, bounded by 1 on the full rectangle, of rank at most $N^{a-\epsilon}$. The masks need have no common basis. For $G_{h,s}(p)$ as in JL §1, including the constant 1, we claim uniformly
\[
 \boxed{\displaystyle
 H^{-1}\sum_{h,s}\sup_{\mathcal I,\ N^{.1}\le X\le B}
   \left|\sum_{p\in\mathcal I}G_{h,s}(p) W_s(h,p)
                         1_{s(n)=s} M(n;X)\right|
                                  \ll_{{\rm ls},j,\epsilon,C}\eta^j .} \tag{2}
\]
The restriction of p to the present window is understood. A phase per pair $(h,s)$ and its independently selected p interval can be included in G. In particular even a rank-one mask can contain an arbitrary phase of p for each s; the variation assumption applies to G, **not** to this phase. No corresponding assertion with a prime-count main term on arbitrary low-rank masks is made for short X.

The tail proof of JL §3 is unchanged: every bound there is by the absolute envelope and the measured least prime is now larger. Cut at $s\le N^{\rho R}$, pay nonunits and squares as there, and use JL (7)–(8) to keep the full even-band sieve for the last roughness test. The error of this replacement has the same rapid upper bound by taking the absolute envelope $C\tau(h)$, discarding all x and $d'$ signs and extending the price to $xd'\le B$. The envelope satisfies the variation hypothesis of JL (2). For this use of JL one may take $u=.0006$ and impose $P^-h>N^a$ and the actual p interval in the weight. No progression estimate is being applied to an arbitrary rank mask in this error term.

After this replacement write $d$ for JL's $d'$, and e for the complete auxiliary sieve index. The moduli are now
\[
     q=s e d,\qquad P^-d>Z,\quad P^+e\le Z,\qquad
     \nu(se)\le \rho(R+4\lceil R\rceil+6)=o(1)
                         \quad(\eta\downarrow0),
\]
where $\nu=\log_N$. We require $(q,Np)=1$. This is automatic on actual rows with $(ph,N)=1$. Take $\eta$ small enough that $\nu(se)<.00005$ and $\rho R<\epsilon/16$. Thus $q\le Q=N^{.50025}$. Crucially s and e need not be coprime, but $d$ and $se$ are coprime.

## 3. A different low-frequency projection

Let $K=\lfloor N^{.0085}\rfloor$. Separate the progression indicator into the low part
\[
    \mathcal L_{p,q}(h)
        =1_{se\mid N-ph}\frac1d
            \sum_{\substack{k\mid d\\k\le K}}c_k(N-ph)               \tag{3}
\]
and its remainder $\mathcal D_{p,q}(h)$, with $c_k$ the Ramanujan sum. The full small modulus **se** is retained, not estimated separately by absolute values of its sieve coefficients. At a given q this projection depends only on its prime factors through Z and on the complementary part d.

For the low part, reassemble the sieve exactly. At a fixed $h,p,s$ with $s\mid n$ the condition on e is $e\mid n/s$, independent of d. Also $(e,Np)=1$ is automatic: n is a unit at N, and p exceeds Z. Thus (3) gives the nonnegative even upper polynomial $U(n/s)$ of JL §4, multiplied by a sum over $x\mid s$ with signs $\mu(x)$ of
\[
 \sum_{\substack{k\le K,\ P^-k>Z\\(k,Np)=1}}
      \frac{\mu(k)c_k(n)}k
 \sum_{\substack{j\le X/(xk),\ P^-j>Z\\(j,Npk)=1}}\frac{\mu(j)}j .
                                                                    \tag{4}
\]
This is an exact rearrangement of the signed d sum. At fixed $\eta$ the inner sum is $\varrho(\log_Z(X/(xk)))+o_\eta(1)$ uniformly by JL (9); the reciprocal cost of extra excluded primes of pk is $O(L/Z)$ times a fixed-$\eta$ constant. All arguments are at least $.09/\rho$ since $X\ge N^{.1}$. For the outer absolute sum use $|c_r(n)|=1$ or $r-1$ at each prime r according as $r\nmid n$ or $r\mid n$. Prime Mertens and the bound on the number of prime divisors of n above Z give
\[
       \sum_{k\le K,\ P^-k>Z}\frac{|\mu(k)c_k(n)|}k
                   \ll \rho^{-1}2^{1/\rho}.
\]
The Dickman bound at $.09/\rho$ absorbs this entire quantity to every fixed power of $\eta$. Here it matters that the exponent in the power of 2 is $1/\rho$, **not** $1/\sigma$.

To bound the remaining positive envelope one may now use JL (2) with **no d and no rank mask**. Namely
\[
 \sum_{\substack{p,h,\ (ph,N)=1\\ph\in J_-}}
  \tau(h)\sum_{\substack{s\le N^{\rho R}\\s\mid n}}\tau(s)U(n/s)
                         \ll H\,\sigma^{-O(1)} .                    \tag{5}
\]
Here s still runs only over the stipulated squarefree band products and p,h over the rectangle. Expand the full upper polynomial, using $q=se$, auxiliary index 1, measured weight $\tau(h)$ and the $\tau(s)$ multiplier in the coefficient of JL (2); again $u=.0006$ is available. The summed progression error is negligible. As in JL §4 the principal factor per s is $\ll \mathfrak S(N)/(s\rho L)$ including the correct $1/r$ local density when $r\mid s$. The remaining $\tau(s)/s$ sum is bounded by the band Euler product; the measured mass costs $\ll N/L$ by the one-root sieve through $N^{.007}$ and $\tau(h)\le 2^{1/a}$. This proves (5). In taking this envelope one discards $W_s$ and interval cuts *after* estimating (4) pointwise. This proves the rapid low-frequency estimate without a variation bound in p for $W_s$.

## 4. High modes and the square-root rank cost

On a prime dyad $(U,2U]$ in the restricted window, $U\ge N^{a-\epsilon/2}/2,\ U\le N^a$, write $H_1=N/U$. As in LS §2 use a fixed nonnegative smooth compactly supported majorant of $[0,1]$ for $h/H_1$ when extending the square. For any $|z_{p,q}|\le1$ on the admissible p,q with $p\nmid N$ and $(q,Np)=1$,
\[
 \sum_{1\le h\le H_1}
     \left|\sum_{p,q}z_{p,q}\mathcal D_{p,q}(h)\right|^2
 \ll H_1 U^2 N^{o(1)}\big(U^{-1}+N^{-.0085}\big).                 \tag{6}
\]
Here and below fixed powers arbitrarily small in comparison with $\epsilon$ are allowed in $N^{o(1)}$. Three checks distinguish this from the power of LS (2).

* Since $(se,d)=1$, the complete expansion of the low modes of (3) is $q^{-1}\sum_{b\mid se,\ k\mid d,\ k\le K} c_{bk}(N-ph)$. Every such reduced denominator is $\le N^{.00855}$; every remaining denominator is $>K$. The distance argument in LS §2 applies because $H_1/(Q N^{.00855})\ge N^{.4832}$. For distinct p and v the nonconstant Poisson frequencies with a low mode are therefore negligible. The matched frequencies of the high remainder cost $\ll H_1 U^2 L^3/K$ by the same absolute bound, since they are a subset of reduced denominators above K.
* The full–full nonconstant term is unchanged, with the dyadic estimate in LS (4) now at most
\[
   N^{.00035+.50025+.95(.50025+.008)+o(1)}
        =N^{.9834375+o(1)}
\]
per p,v and gcd choice. There are at most $\tau(|p-v|)$ gcd choices. Since $H_1\ge N^{.992}$, the relative power is $-.0085625$, sufficient for (6).
* On the diagonal, for $y=N-ph\ne0$ we have
\[
 \sum_q |\mathcal L_{p,q}(h)|
  \le \sum_{q\le Q}\frac1q\sum_{b\mid q}|c_b(y)|
  \ll L\sum_{b\le Q}\frac1b\sum_{\substack{j\mid b\\j\mid y}}j
  \ll L^2\tau(|y|).
\]
This saves the crude factor $K^2$ in the second moment. The full indicators cost at most $\tau(|y|)$ as well. The case $y=0$ is absent since $p\nmid N$. Apply LS (3) to obtain $O(H_1 U L^7)$ for this diagonal. These estimates prove (6).

For clarity, suppose a scalar array $T_{h,p}$ satisfies
\[
        \sum_h\left|\sum_p T_{h,p} z_p\right|^2\le E
                 \quad\text{whenever}\quad \max_p |z_p|\le1 .
\]
For any real or complex array W of ordinary rank $r\ge1$ with entries bounded in modulus by 1,
\[
       \sum_h\left|\sum_p T_{h,p} W(h,p)\right|^2
                        \ll r \log(2+\#\{p\})\, E .                 \tag{7}
\]
Indeed write $W(h,p)=a_h^*b_p$ in dimension r with the $b_p$ spanning. Choose a probability vector $\lambda$ maximizing the determinant of $M=\sum_p\lambda_p b_pb_p^*$. This is positive definite. The derivative of $\log\det$ towards each $b_pb_p^*$ gives $b_p^*M^{-1}b_p\le r$. Also $a_h^* M a_h=\sum_p\lambda_p|W(h,p)|^2\le1$. Therefore the left side of (7) is at most $\sum_h\|\sum_p T_{h,p}M^{-1/2} b_p\|^2$. Use independent random signs $\delta_i$ to write each squared norm as the expected squared absolute inner product with $\delta$. The result is at most $E\,\mathbb E\max_p|\delta^*M^{-1/2}b_p|^2\ll Er\log(2+\#\{p\})$ by the elementary subgaussian bound for sign sums, applied to real and imaginary parts and integrated after the union bound. This proves (7); the zero-rank case is automatic. The entrywise bound on **the full rectangle** was used in the determinant normalization. It would not suffice merely to know a bound on the observed entries.

Use the two finite Fourier expansions in JL §2 for the measured step weight (including the optimizing interval and phase) and for $1_{xd\le X_{hs}}$. For fixed s and each frequency pair the resulting T is a sum over q of $\mathcal D_{p,q}(h)$ with coefficients of modulus $N^{o(1)}$ independent of h. Thus (6) supplies E for (7), after a factor $N^{o(1)}$. Cauchy in h costs $H_1^{1/2}N^{o(1)}$, including the measured variation and the two harmonic sums of Fourier envelopes. Restricting the rows and columns of W cannot increase rank; outside the original h range use zero rows if necessary. The resulting cost per s on the dyad is at most
\[
  N^{1+o(1)} N^{(a-\epsilon)/2}
    (N^{-a+\epsilon/2}+N^{-.0085})^{1/2}
      \ll N^{1-\epsilon/4+o(1)} .
\]
There are at most $N^{\rho R}\le N^{\epsilon/16}$ retained s and $O(L)$ dyads, so this proves (2). Nothing in this argument replaced the shift N by an average or averaged over the optimizing masks.

## 5. A lower count on the very same domain

Put $b=a-\epsilon/2$. Count p in $(N^b,N^a]$, excluding $p\mid N$, and primes $n\in J_+$ with $p\mid N-n$ and $P^-((N-n)/p)>N^a$. Their corresponding h are exactly permitted rows. There is no multiplicity on m. Denote the count by T. We claim
\[
              \liminf_{2\mid N\to\infty}\frac{T}{H}
                 \ge \frac{e^{-\gamma_E}}{2a}\log(a/b)>0 .           \tag{8}
\]
This is an ordinary positive lower sieve for one genuine prime n; it places no prime test on h.

Here are details with room in the level. For the sieve of $h=(N-n)/p$ use the bands of JL §4 through $N^a$, with even orders $16+2i$ for $i\ge0$. Keep all primes through a sufficiently large fixed $W_0$ by exact inclusion-exclusion, deleting them from those bands. By prime Mertens the sum of $1/(r-1)$ for primes r in any remaining band is below 1: use the full interval $(\sqrt v,v]$ for the upper bound when $v>W_0$, choosing $W_0$ large enough. If $r\mid N$ it is never forbidden on the prime n, since $n>N/2>r$. In each remaining band count using the product of even upper polynomials **minus** the sum of single elementary errors times the other uppers as in JL (8), a pointwise lower bound. All auxiliary e have exponent at most
\[
        a\sum_{i\ge0}(17+2i)2^{-i}+o(1)=38a+o(1).
\]
Each actual progression is $n\equiv N\bmod pe$, including $p^2$ when $p\mid e$. Thus $pe\le N^{.312+o(1)}$, and its coefficient after summing is bounded by a fixed divisor power times $O(L)$. Ordinary Bombieri–Vinogradov at the true residue with the endpoints of $J_+$, and the divisor-weight argument of JL §2, give an error $o(H)$. Every q retained for this application is coprime to N; factors $r\mid N$ were omitted from the sieve.

The principal factor per p relative to $\int_{J_+}dt/\log t$ is at least half
\[
       \frac{1}{\varphi(p)}
       (1-1/p)
       \prod_{\substack{r\le N^a\\ r\nmid N,\ r\ne p}}
                      (1-1/(r-1))
       =(1+o(1))\,\frac{e^{-\gamma_E}\mathfrak S(N)}{p a L}.
\]
Indeed the local conditional density at p is $1/p$. On the retained bands the survival is at least $e^{-2}$ on each since the local densities are at most $1/2$ and sum to at most 1. The total relative elementary errors are at most $\sum_{i\ge0} e^2/(17+2i)!<.01$ before the bounded factor from the other upper products (at most the exponential of this sum). Small primes were treated exactly. Mertens gives the displayed asymptotic for the full survival. Finally $\int_{J_+}dt/\log t\sim N/(2L)$ and $\sum_p1/p=\log(a/b)+o(1)$ in the window even after omitting divisors of N. This proves (8).

## 6. Rank and approximation

Use only $s=1$ in (2), take $X=B,\ G=1$, and put
\[
     M_Z(n)=\mu^2(n)1_{P^-n>Z}\sum_{d\mid n,\ d\le B}\mu(d).
\]
All following sums are over the restricted columns and $\mathcal D$. Since $M_Z=1$ on primes and $P^-n>Z$ is precisely the empty band on the Y-rough support, we have
\[
      \sum \mathcal P(h,p)M_Z(n)\ \ge T,\qquad
                \left|\sum W(h,p)M_Z(n)\right|\ll_{{\rm ls},j,\epsilon}
                                      \eta^j H .
\]
These are correlations against **the same signed weight on the same integer pairs**. Fix $\eta=\eta(\epsilon)$ sufficiently small, and then N sufficiently large. In view of (8), their difference has absolute value $\gg_\epsilon H$. On the other hand
\[
     \sum_{\mathcal D}|M_Z(n)|^2
          \ll H\rho^{-5}.                                           \tag{9}
\]
Indeed each m occurs once and both endpoints are Z-rough when $M_Z\ne0$. Majorize by $\tau_4(n)$ and use the proof of JL (6) with $t=1$ and cutoff Z: leave the largest of four factors unused, sieve it and m through Z, at cost $\ll H/(g\rho^2)$ per product g of the other three. All prime factors of g exceed Z; hence $\sum_g\tau_3(g)/g\ll\rho^{-3}$. Primes of N do not invalidate the sieve: roots coincide there, and all primes of g exceed Z.

Cauchy with (9) proves (1) even on the announced smaller domain. For $0\le W\le1$, the rows on which n is composite and $M_Z(n)>0$ make a **nonpositive** contribution to $\sum(\mathcal P-W)M_Z$. Deleting those rows preserves its positive lower bound. This proves the additional assertion about the negative prefix. Boundedness also gives $|\mathcal P-W|^2\le2|\mathcal P-W|$ pointwise. The trivial rank upper bound is the column count. The statement is uniform for each fixed exponent loss, not a claim about a particular error term when $\epsilon$ varies with N.

On a measured sign magnitude as in JL §5, (2) at $X=B$ likewise gives its signed companion (JL (10)) with these low-rank masks inserted, the balanced semiprimes remaining an absolute error. For nonnegative masks the prime debt has its original sign. This says that a large class of structured selections cannot extract positive net mass there. The prime lower count (8) used the **unweighted** measured endpoint: it is not a lower count for an odd rank or either sign at that endpoint. All h on this domain exceed 1; in particular (8) never counts a prime pair.

## 7. Fully specified rectangles and the actual negative sign bit

There is a way to remove the unobserved-entry qualification and also get a second genuine carrier. Starting at $U_0=N^{.007}$ take $U_j=2^j U_0$ while $U_j<N^a$. Intersect the columns with $(U_j,2U_j]$ and the rows with
\[
                        N/(8U_j)\le h\le N/(5U_j).
\]
Let $\mathcal R_j$ be these rectangles, and $\mathcal R$ their union. The column sets and also the row sets are disjoint. Every entry is observed, since $N/8<ph\le 2N/5$. Alongside the prime matrix define the binary matrix
\[
 \mathcal B(h,p)=1_{\{V_B(N-ph)<0\}},\qquad
 V_B(n)=\mu^2(n)\sum_{d\mid n,\ d\le B}\mu(d)-P(n)-S_B(n).
\]
Here $S_B$ indicates products of two distinct primes both above B. This is the **original** negative sign bit, not a continuous model.

For $\mathcal F$ equal to either $\mathcal P$ or $\mathcal B$, every choice of complex $W_j$ on these fully specified rectangles, each bounded in modulus by 1 and each of rank $\le N^{a-\epsilon}$, satisfies
\[
       \sum_j\sum_{\mathcal R_j}|\mathcal F-W_j|^2\gg_\epsilon H .    \tag{10}
\]
In particular, for each of the two arrays
\[
                       \max_j\operatorname{rank}
                      (\mathcal F|_{\mathcal R_j})=N^{a+o(1)} .       \tag{11}
\]
The maximizing j need not be the same for both. Every exact completion of the partially specified array must have at least this rank, regardless of its values elsewhere. The same bounded-approximation claim applies if the full array has low rank and only its restrictions to the rectangles are bounded.

To prove this, in (2) replace $\epsilon$ by $\epsilon/2$, so the tested lower endpoint of p is $N^{b'}$ with $b'=a-\epsilon/4$. Write $\mathcal R'$ for $\mathcal R$ restricted to these columns. Extend the $W_j$ by zero and add them, discarding columns below this endpoint. The resulting bounded matrix has rank at most $O(L)N^{a-\epsilon}\le N^{a-\epsilon/2}$. The indicator of $\mathcal R'$ itself has rank $O(L)$. Thus (2) with $s=1$ makes both correlations with $M_Z$ rapid in units H.

The true count of primes n in $\mathcal R'$ still satisfies
\[
           \liminf_{2\mid N\to\infty}
                 H^{-1}\sum_{\mathcal R'}\mathcal P
                   \ge \frac{3e^{-\gamma_E}}{40a}\log(a/b')>0 .
\]
Indeed for each p in dyad j the interval for n is
$[N-pN/(5U_j),\,N-pN/(8U_j)]\subset [.6N,.875N]$, of length at least $3N/40$. Apply §5 with these p-dependent endpoints, allowed by the maximum over endpoints in Bombieri–Vinogradov. The lower factor $1/2$ and the normalization in H give the stated constant. The reciprocal sum uses **all** primes between $N^{b'}$ and $N^a$ except the divisors of N, including the two possible partial dyads.

It follows on $\mathcal R'$ that $\sum M_Z=o_{\rm ls}(H)$ as $\eta\downarrow0$ but $\sum M_Z^+\gg_\epsilon H$ since primes have prefix 1. Here $M_Z^\pm=\max(\pm M_Z,0)$. Hence also $\sum M_Z^-\gg_\epsilon H$ for small fixed $\eta$ and large N. On the support of $M_Z$, the two prime and balanced-semiprime columns have prefix 1 and $V_B=0$, and otherwise $V_B=M_Z$. Consequently $\mathcal B M_Z=-M_Z^-$ pointwise on $\mathcal R'$, including the rows of zero weight. We have a correlation of size $\gg_\epsilon H$ for either array against exactly the same signed weight, whereas the approximation's correlation is rapid. Apply (9) and Cauchy once more to prove (10). Testing only the negative sign bit requires no roughness in its definition; the roughness is in the dual weight.
 
This high-rank requirement is a quantitative obstruction to a bounded low-rank selection of the measured rows. It is not an assertion about the rank after restricting to one prescribed sign of $V_B(ph)$, and it supplies no sign for a product of the two actual composite arms.
