# Nonempty opposite odd-quotient signs with a genuine reflected prime

The prime endpoint here is a genuine prime on a prescribed half. The two other endpoints being compared are **both composites**. Two quotients at the same complete integer label are needed. The argument does not assert that either quotient alone supplies all the mass. It does not force a prime pair.

## 1. The complete label and two exclusive accounts

Use the notation and order of limits of [MPP](maximal-primitive-prefix.md). Thus \(N\) is a sufficiently large fixed even target, \(L=\log N,\ \nu=\log_N,\ m+n=N\), \(J=[N/L^8,N-N/L^8]\) on integers, \(J_\pm\) its strict halves, \(B=\sqrt N/L^A\) with \(A\ge10^6\) fixed. Write
\[
 \mathfrak S=\prod_{\ell\mid N}(1-1/\ell)^{-1}
          \prod_{\ell\nmid N}(1-1/(\ell-1)^2),\qquad H=\mathfrak S N/(2L^2),
 \qquad t=\rho=\eta^{.9988},\quad \sigma=\eta^{.9995},
 \qquad Y=N^\sigma,\quad Z=N^t.
\]
Here and below Euler products are over primes. The notation \(\ll_{\rm ls}\) takes the upper limit over even \(N\) first for fixed sufficiently small \(\eta\), with the implied constant then independent of \(\eta\); a rapid error allows every positive power of \(\eta\). Fix either strict half for **n** and require n prime throughout. All exponents of m's factors use base N.

Use the labels
\[
 \mathcal L=\{s=p_0p:(s,N)=1,\quad
           .66t<\nu p_0\le.76t,\quad .85t<\nu p\le.95t\},
                                                                    \tag{1}
\]
where \(p_0,p\) are primes. There is no ordering multiplicity. For each s take the set of rows with n as specified, m squarefree with \(P^-m>Y\), and
\[
                   \prod_{\substack{\ell\mid m\\Y<\ell\le Z}}\ell=s .
\]
In particular \(s\le N^{1.71t}\). The two accounts are
\[
         u_0=m,\qquad u_1=m/p_0,\qquad
         M^*(u)=\sum_{\substack{d\mid u\\d\le\sqrt u}}\mu(d).
\]
Both quotients contain p and are greater than p. On a given row **at most one** of these two numbers \(M^*(u_i)\) is nonzero: the ranks differ by one, and the complementary pairs of divisors of a squarefree number of positive even rank give a half-sum of zero. An odd composite with largest prime above its square root likewise gives zero by summing all divisors of the remaining cofactor. At rank three the only nonzero value is \(-2\). Thus any positive value is on a central odd composite of rank at least five; any negative value is on a central odd composite of rank at least three. Central means that the largest prime is smaller than the square root.

For \(i=0,1\) write \(D_{s,i}^\pm\) for the total unnormalized units \((\pm M^*(u_i))_+\) in that account. We will show
\[
 \boxed{\displaystyle
   \sum_{s\in\mathcal L}
   \left(\frac{.186}{s}-
          \frac1H\sum_{i=0,1}\min(D_{s,i}^+,D_{s,i}^-)\right)_+
                  \ll_{\rm ls}\eta^{.043}.}                         \tag{2}
\]
In fact the negative units may be chosen from the concrete rows in §2. The matching uses the same s, the same i, and the same half for the genuine reflected prime, **not** the same prime value or location. It consumes each unit at most once.

## 2. A row calculation which does not guess parity

For \(s\in\mathcal L\), count \(U_s\) of the above rows of the form
\[
              m=p_0p r v,\qquad
     .50t<.5-\nu r\le.60t,\qquad r\text{ prime},\quad P^-v>Z.       \tag{3}
\]
Here \(v>1\); neither primality nor a specified rank of v is imposed. It is an actual integer quotient on which we retain squarefreeness. Both \(p_0,p\) exceed Y eventually, so (3) supplies exactly the prescribed complete label. If \(h=.5-\nu r\), then
\[
   \nu v-\nu r=2h-\nu p_0-\nu p+O(\log L/L)
                   \le-.31t+O(\log L/L).
\]
Consequently r is the unique largest prime and no second choice of r in (3) is possible, even when v itself is prime.

Since \(\nu m=1+O(\log L/L)\), the two quantities
\(\nu\sqrt{u_i}-\nu r\) are in \([.50,.60]t\) and \([.12,.27]t\), respectively, up to \(O(\log L/L)\). Both are positive and smaller than the exponent of **every** other prime in the corresponding quotient. The half-prefix therefore contains r alone among divisors using r. Writing \(u_i=r w_i\), it contains all proper divisors of \(w_i\) and not \(w_i\). This proves
\[
           M^*(u_i)=-1-\mu(w_i)=-1+(-1)^{\omega(u_i)}.              \tag{4}
\]
Exactly one value in (4) is \(-2\), the other is zero. More precisely it is \(i=0\) when \(\omega(v)\) is even and \(i=1\) when it is odd. In particular the two negative units per row are **not** based on treating the unknown cofactor as one more prime.

## 3. Distribution needed for the supply

We give the exact use of [GPF](giant-prime-fold.md). It is a use of the discrepancy proof in §§3–6,8 there, **not** of the statement about the signed DG sum or of any putative count of exact-rank tuples on both prime endpoints.

Set \(b=.61t,\ V=N^b,\ K=2\lceil\log(1/b)\rceil,\ \Delta=(2K+4)b,\ \alpha=b^{.999},\ \lambda=b^{.998}\). These are the GPF auxiliary parameters for the progression estimate only. Take f squarefree, prime to N, consisting either of \(p_0p\) as in (1), or of \(p_0p\ell\) with an additional prime \(V<\ell\le Z\). The allowed multiplicity in the latter indexing is at most two. Allow any coefficients \(|\theta_f|\le2\) on the entire integer f. For each f, \(U(f)\) counts the rows with n prime on the chosen half and
\[
          m=rfj,\quad r\text{ as in (3)},\quad
                    P^-j>V,\qquad \mu^2(m)=1 .
\]
Then
\[
 \boxed{\displaystyle
 \frac1H\sum_f\theta_f U(f)
    = \frac{e^{-\gamma_E}}b
       \log\frac{.5-.50t}{.5-.60t}
             \sum_f\frac{\theta_f}{f}
                  +O_{\rm ls}(t^{.99}).}                            \tag{5}
\]
In (5) one chooses either family, with zero coefficients allowed. The sign choices are before summing over r and do not depend on it. We spell out why this version follows from the proof.

First, \(\nu f\le 2.71t<\alpha\) eventually, \(P^-f>V\) and \(\sum_f1/f\ll1\) by Mertens. The main modulus rf can exceed B. No truncated \(\partial_k\)-expansion or exterior \(1/\varphi(w)\) weight is used here. Directly in the progression, let c be squarefree on primes through V outside N, with at most \(K+2j\) primes in \(V^{2^{-j-1}}<\ell\le V^{2^{-j}}\) for each \(j\ge0\). Use the even upper \(\sum_{c\mid m/(rf)}\mu(c)\), with c subject to these restrictions, so \(\nu c\le\Delta\). All primes dividing N are harmless in the roughness test: on the true side \(n\mid N\) accounts for at most \(\omega(N)\) prime rows before multiplicities; elsewhere \((m,N)=1\). We require \((r,N)=1\); its omitted principal reciprocal is \(o_t(1)\). A square above V costs \(O(N^{1-b+o(1)})\) before normalization, including divisor multiplicities.

The upper-minus-lower comparison in GPF §2 applies with \(l=rf\le N^{.5+2.21t}\): upper-sieve the opposite n to \(N^{.001}\) with the orders \(8+2j\) in its dyadic log bands, omitting primes of l. Through V outside N the two roots are distinct, at primes of N only the n-root is needed, and the primes of l omitted above V cost \(1+o_t(1)\). The price per l is
\(O(H/(bl))\exp(-c_0K\log K)\) apart from accumulated floor errors \(O(N^{.54+o(1)})\): the two sets of auxiliary indices have total exponent below .03, and the number of rf choices is \(O(N^{.5+2.21t+o(1)})\). This is rapid summed. Subtract the coprime principal term at \(q=rfc\) for every c. On the prime column \(n>q\) eventually. The principal term is the number of primes in the half, times
\[
      \sum_f \frac{\theta_f}{\varphi(f)}
           \sum_{r}\frac1{\varphi(r)}
             \sum_c\frac{\mu(c)}{\varphi(c)} .
\]
The last sum is the no-hit product at rates \(1/(\ell-1)\) through V off N up to relative \(O(\exp(-c_0K\log K))\), hence is
\((1+o_t(1)+O(\exp(-c_0K\log K)))\mathfrak S e^{-\gamma_E}/(bL)\).
The prime count is \((1+o(1))N/(2L)\), and the second sum tends to the logarithm in (5). Replacing \(\varphi(f)\) by f costs \(o_t(1)\) after normalization. In particular there is **no cancellation of the principal term** in this uncentered count.

It remains to bound the progression discrepancy
\[
   H^{-1}\sum_{f,r}\theta_f\sum_c\mu(c)
      \sum_{n\in J_\pm} P(n)
       \left(1_{rfc\mid N-n}-\frac{1_{(n,rfc)=1}}{\varphi(rfc)}\right).
                                                                    \tag{6}
\]
Here are the changes to the first estimate in GPF (11), starting **after** GPF (3). The summand there has, up to sign, precisely this discrepancy with the full c upper. Keep just one f group, no w, no Dickman weight, and the fixed r interval in (3), rather than \(BN^{-\Delta}/a\le r\le B/a\). These changes are made before estimates; no inequality for a signed subsum is inferred from a bound for its total.

* In GPF §§3–4 the only size requirements here are
\(\nu r=.5+O(t)<.5,\ \nu(rfc)=.5+O(t+\Delta)=.5+o(\lambda)\). In particular \(rfc<N^{.50025}\); at each original modulus the through-V part c is unique, and f consists entirely of primes of exponent \(\le t\), all distinct from r. The prime measurement, its opening, and all the pure n meshes and least-prime comparisons thus retain the original variation and multiplicity costs. The wall estimate GPF (5) uses reciprocal mass \(O(\Delta)\) for the giant and \(O((\alpha/b)^2)\) for the f,w groups; these become \(O(t)\) and \(O(1)\) respectively. On the true wall with \(h\le N^{.48}\) we have \(hrf<N^{.981}\); the longer rectangle still has \(N/(hf)>N^{.339}\), with \(\sqrt h\le N^{.330}\), \(N^{.501}/h\le N^{.021}\). Its number of giant dyads is \(O(1+tL)\). In particular every wall charged there is still \(O_{\rm ls}(t^{.99})\). The power and logarithmic savings for the remaining mesh errors are at fixed b. No absolute over all c is used to estimate a wall.
* In GPF §5 use \(P(r)-\Psi_C(r)\) on the new physical interval. The endpoint costs for a freed factor of r are as before, or smaller: these are just two fixed step tests. When \(r=dv'\) is opened, f stays whole in the complementary coefficient with c, and any common prime with f in the artificial r costs a square on the true line and an extra reciprocal on the principal line. The exponents of f and c are \(o(\lambda)\); hence \(x+y+\nu v'>1+9000\lambda\) and the bound \(\nu(a''c')<.5-8000\lambda\) of the collapsed switch are unchanged. It uses the same actual N, including on the smaller half. In particular no arbitrary weight of a freed position has been added. The comparison on c is still at the **product** modulus, not an lcm when the artificial r has been freed.
* In GPF §6 the geometric use of \(r\le B\) holds since \(.5tL>A\log L\) eventually. It is not necessary that \(rf\le B\). All selected groups are built from r and n; \(\theta_f\) and c stay on the unrestricted group. In GPF §8 do not apply the small-prime cut on the surviving n slots: take the three smooth variables as there, with their roughness opened by the full positive brackets. For the two-prime artificial r the two final modulus groups are its smaller prime and \(fc\) times its larger prime. Multiplicity is unchanged and the latter prime has exponent \(>.15\). The shift in the log-modulus is \(o(\lambda)\), so the margin \(1000\lambda\) of GPF (12) and the supremum over unit residue classes in Maynard III, Proposition 5.4, apply without changing the chosen target. The bound in GPF §8 did not use the four-prime count of §7.

These checks give \(O_{\rm ls}(t^{.99})\) for (6), uniformly in the single f coefficient. They use the **progression-level proof** of GPF, not a distribution statement for individual giant primes. This proves (5).

## 4. Simultaneous positive deficits

In the first family write \(U(s)\) for the looser count with \(P^-v>V\). Excluding also \(\ell\in(V,Z]\) by the first union bound gives, with every prime in the sum coprime to sN,
\[
                    U_s\ \ge\ U(s)-\sum_{V<\ell\le Z}U(s\ell)-E_s .
\]
Indeed an offending prime divides the actual cofactor v; the residual quotient is still V-rough. Squares are already excluded. Primes dividing N can matter only on the \(n\mid N\) exception, so \(\sum E_s=o_t(H)\). On multiplying by arbitrary \(0\le\theta_s\le1\), the coefficient on \(s\ell\) is a function of the integer f of absolute value at most two. Its decomposition is by selecting the factors in the two disjoint marked windows. Thus the two applications of (5) are valid even for the subset with the worst joint shortage. Also
\(\sum_{V<\ell\le Z}1/\ell=\log(1/.61)+o_t(1)\).
It follows that
\[
 \begin{split}
 \sum_s \theta_s U_s/H
    &\ge
    \frac{e^{-\gamma_E}}{.61t}\log\frac{.5-.50t}{.5-.60t}
       (1-\log(1/.61))\sum_s\frac{\theta_s}s-O_{\rm ls}(t^{.99}),\\
 \sum_{s\in\mathcal L}(.093/s-U_s/H)_+ &\ll_{\rm ls} t^{.99}.
 \end{split}                                                        \tag{7}
\]
In the second line use the limiting coefficient
\(.20e^{-\gamma_E}(1+\log .61)/.61=.09309250\ldots\).
This is an **absolute deficit sum**, not a lower bound asserted for every single label. In particular it does not require knowing the parity of v uniformly on any progression.

## 5. Two partial prefixes and a disjoint actual matching

For \(i=0,1\), take \(d_{s,0}=1,\ d_{s,1}=p_0\). In the exact identity MPP (5) for the prefix on \(m/d_{s,i}\) replace \(x\mid s\) by \(x\mid s/d_{s,i}\). On the rows of label s, precisely those divisors of m whose through-Z part is allowed by this rule divide the required quotient. The inversion on the **whole** f and the restriction \(s\mid f\) remain unchanged. In MPP (6)–(7) the same change merely restricts the last x sum; in MPP (8) its size is at most \(\tau(s)\) just as before. In particular arbitrary phases on the **whole s** are allowed, optimizing after summing the prime rows, and no phase from this choice is applied to the other rough divisor. The actual residue class is still N. Taking
\[
                X_{s,0}=B,\qquad X_{s,1}=\sqrt{N/p_0}
\]
uses only prefixes in \([N^{.1},B]\) for large N. Each unit contribution in MPP (7)–(9) has Dickman argument at least \(.09/t\). Thus it is rapid, including summation in s.

For the replacement by \(\sqrt{u_i}\), write the divisor \(dx\) with \(P^-d>Z,\ x\mid s/d_{s,i}\). The intervening d have
\[
 \frac{\sqrt{N/d_{s,i}}}{x L^{A+4}}\le d
       \le \frac{\sqrt{N/d_{s,i}}}{x}.
\]
Here \(sd\le N^{.5+1.71t}<N^{.51}\). Discard the \(n\mid N\) exception; then \((sd,N)=1\). The fixed-divisor positive bound in the proof of [HC (7)](single-primitive-band.md) is \(O(H/(\sigma sd))\). The Z-rough reciprocal mass on this log window is \(O_A(\log L/(tL))\) by the one-dimensional upper sieve on its dyads. Since \(\sum_{s\in\mathcal L}\tau(s)/s\ll1\), the total normalized error is \(o_\eta(1)\). We obtain
\[
   \frac1H\sum_{s\in\mathcal L}\sum_{i=0,1}|D_{s,i}^+-D_{s,i}^-|
                                      \ll_{\rm ls}\eta^{.043}.       \tag{8}
\]
There is no prime quotient or semiprime correction in (8); both quotients are composite, and even rank contributes zero.

Let \(B_{s,i}\) count the **negative units** supplied by (3) in account i. By (4), \(B_{s,0}+B_{s,1}=2U_s\) and \(B_{s,i}\le D_{s,i}^-\). In each account match (3) in increasing m order to positive units in increasing order. The number left is
\((B_{s,i}-D_{s,i}^+)_+\le |D_{s,i}^- - D_{s,i}^+|\).
The two accounts are disjoint at every nonzero row by parity; different s are disjoint by completeness of the label. The two endpoints of a match give distinct odd primes n and \(n'\) on the same half, with \(n\equiv n'\equiv N\bmod s\), hence \(2s\mid n-n'\). In particular they are not two virtual readings of a single prime. The count is in **integer units**; the same prime value can occur in several units from one row, but never beyond that row's own multiplicity. Equations (7)–(8) imply (2), with the numerator \(\min(B_{s,i},D_{s,i}^+)\) in place of \(\min(D_{s,i}^-,D_{s,i}^+)\) as well.

Finally Mertens gives
\[
    \lim_{N\to\infty}\sum_{s\in\mathcal L}1/s
              =\log(.76/.66)\log(.95/.85)=.01569155\ldots .
\]
Thus for all sufficiently small fixed \(\eta\) and all sufficiently large even N there are more than \(.0029H\) matched units on the chosen half. There are at least \(.00145H\) different negative rows used, and at least \(.0029 H\,2^{-2-1/t}\) different positive rows used, since each positive quotient has at most \(2+1/t\) prime factors. No claim of an optimal distinct-row bound is made.

The dichotomy between i=0 and i=1 is essential. In particular a match in i=1 is an odd rank **after** removing \(p_0\); m itself then has even rank. This conclusion cannot be inserted as a net positive increment for the unpeeled prefix. It proves neither a prime-source lower bound nor a sign for the complete Goldbach remainder.
