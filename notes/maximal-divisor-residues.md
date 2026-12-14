# Centered residue classes on the actual truncated divisor

This extends the *proofs* of MP (*Actual moving prefixes and the entire one-scale prime payment*) and MS (*Maximal prefixes against the actual reflected sign classes*). The new input is [TN](single-giant-twisted-nonunit.md), with the positive comparison of [AP §3](single-giant-arithmetic-profile.md). A character is attached to the **actual divisor**, not to the measured integer, and not merely to one distinguished large prime after projection. We use MP and MS's abbreviations (including AH, SPf, HC, GW, GPF, PGF and FLSG) below. No lower bound for a prime-pair count follows.

## 1. A quotient version, and the actual divisor

For a fixed even target N write
\[
 L=\log N,\quad \nu=\log_N,\quad J=[N/L^8,N-N/L^8]\cap\mathbb Z,\quad
 H=\frac{N}{2L^2}\prod_{p\mid N}(1-1/p)^{-1}
                        \prod_{p\nmid N}(1-1/(p-1)^2).
\]
Use MP's order of limits, first N tending to infinity, then the fixed positive parameter \(\eta\) tending to zero. A subscript ls bounds the first limsup uniformly for sufficiently small \(\eta\); rapid means \(O_{j,\rm ls}(\eta^j)\) for every fixed \(j>0\). Take
\[
 \begin{gathered}
  A\ge10^6\ \text{fixed},\quad B=\sqrt N/L^A,\quad
  \sigma=\eta^{.9995},\quad \rho=\eta^{.9988},\quad
  \kappa=\eta^{.9986},\quad Y=N^\sigma,\quad Z=N^\rho,\\
  R=\log^2(1/\eta),\quad K=2\lceil R\rceil,\quad F_0=N^{\rho R},
  \qquad \xi=(2K+4)\sigma,\quad \chi=\rho R+\xi=o(\kappa).
 \end{gathered}
\]
For \(r\in J\) set
\[
 m=N-r,\quad R_Y(m)=\mu^2(m)1_{P^-m>Y},\quad s(m)=\prod_{Y<p\le Z,\ p\mid m}p,
 \quad b_G=\frac L N\sum_{r\in J}G(r),\qquad
 C_s=\frac{2e^{-\gamma_E}b_G}{\rho s}.
\]
The labels s are all squarefree products through N on \((Y,Z]\), including 1. Use the mixed columns of MS §1, with their stated uniformities:

* hard: the bounded fixed finite Boolean angular tests of AH §1 on squarefree r with \(P^-r>N^{.012}\), with fixed coefficient vectors on the ordered prime exponents, on J or either strict half;
* soft: \(Y<P^-r\le N^{.012}\), \(|G|\ll\tau^{C_0}\) with fixed constant and exponent; at each \(h=r/P^-r\), the zero-extended prime function \(G(ph)1_{p\le P^-h}\) has norm (supremum plus variation) at most \(O_\eta(L^{C_\eta}\tau(h)^{C_\eta})\).

Their sum is permitted. The measured weight on r is common to all labels and divisors. In particular G may be primality on either half, or an actual sign class as in MS §2.

Fix \(C>0\). For a prime \(3\le\ell\le L^C\) and a unit u modulo it set
\[
 D_{\ell,u}(d)=1_{d\equiv u\bmod\ell}-
                       \frac{1_{(d,\ell)=1}}{\ell-1}.
\]
On each label write \(t=m/s\). Define
\[
 \mathcal E_{s,I,\ell,u}=
 \frac1H\sum_{\substack{r\in J\\s(m)=s}}G(r)R_Y(m)
                    \sum_{\substack{d\mid t\\d\in I}}\mu(d)D_{\ell,u}(d)
        -C_s1_{1\in I}D_{\ell,u}(1).
\]
In each supremum take at most \(L^C\) pairwise disjoint intervals I in \([1,B]\), with arbitrary endpoint conventions respecting disjointness on integers. We claim
\[
 \boxed{\displaystyle
 \sum_s\tau(s)\sup_{\mathcal I_s}\sum_{I\in\mathcal I_s}
    \max_{\ell}\sum_{u\bmod\ell}^{*}
          |\mathcal E_{s,I,\ell,u}|\ll_{\rm ls}\eta^{.043}.}          \tag{1}
\]
The intervals and moduli can depend on the exact s, not on occurrences of the same s. The star restricts to units. The power C is fixed before N tends to infinity. In particular (1) does not put a modulus-independent error on every divisor separately.

For the literal divisor of m let
\[
 \mathcal F_{s,I,\ell,u}=
 \frac1H\sum_{\substack{r\in J\\s(m)=s}}G(r)R_Y(m)
                     \sum_{\substack{d\mid m\\d\in I}}\mu(d)D_{\ell,u}(d)
     -C_s\sum_{\substack{x\mid s\\ x\in I}}\mu(x)D_{\ell,u}(x).
\]
Then
\[
 \boxed{\displaystyle
 \sum_s\sup_{\mathcal I_s}\sum_{I\in\mathcal I_s}
     \max_{\ell}\sum_{u\bmod\ell}^{*}|\mathcal F_{s,I,\ell,u}|
                        \ll_{\rm ls}\eta^{.043}.}                    \tag{2}
\]
Indeed \(d=x d'\) with \(x\mid s,\ d'\mid t\) uniquely on the actual squarefree support. Each x is a unit modulo every tested prime for N sufficiently large at the fixed parameters. For fixed x relabel \(u\mapsto u x^{-1}\) and use the disjoint intervals \((I/x)\cap[1,B]\) in (1); their possible endpoint at 1 is essential. Summing the resulting bound over x uses precisely \(\tau(s)\). The atom at 1 on the quotient has become a collection of atoms on the actual small divisors. The proof does not presume that a sum over all residues is small on each of many bins.

## 2. The dual norm and the unit

Choose the intervals and one allowed prime per interval, and complex phases \(|\theta_{s,I,u}|\le1\). On units put
\[
   g_{s,I}(d)=\theta_{s,I,d\bmod\ell}-
                  \frac1{\ell-1}\sum_u^*\theta_{s,I,u}
\]
and put \(g_{s,I}=0\) on nonunits. Set \(W_s(d)=\sum_I1_{d\in I}g_{s,I}(d)\). We have \(|W_s|\le2\) on **every** positive integer, including on all the artificial extensions used below. By Fourier inversion on the unit group,
\[
 W_s(d)=\sum_{\psi}U_{s,\psi}(d)\psi(d),\qquad
 \sum_\psi(\|U_{s,\psi}\|_\infty+\operatorname{Var}U_{s,\psi})
                                                    \ll L^{O_C(1)}.  \tag{3}
\]
Here the list consists of all nonprincipal characters at the indicated prime moduli, extended by zero off the units. The envelopes are linear combinations of the interval indicators with coefficients of modulus at most 1. Only the envelopes have this bounded variation; the characters are not interpolated. More precisely, for any **common** positive integer y, \(\left|\sum_\psi U_{s,\psi}(y)\psi(d)\right|\le2\) for every d: at y at most one interval contributes its table, which is centered and extended by zero. Duality requires bounding the absolute value of the single sum
\[
 \sum_s\tau(s)\left(
   H^{-1}\sum_{s(m)=s}G(r)R_Y(m)\sum_{d\mid t}\mu(d)W_s(d)
                          - C_s W_s(1)\right).                       \tag{4}
\]
No extra sum over characters is allowed when charging errors only small in \(\eta\).

We record a uniform fact for the nonprincipal characters in (3). Restrict v to squarefree integers with \(P^-v>Z,\ (v,Q)=1,\ v\le N\), with \(Q\le N^{O(1)}\); one may also impose a common upper bound on the prime factors. On any interval of v, with either weight \(\varepsilon(v)=\mu(v)\) or \(\varepsilon(v)=1\),
\[
   \sum_{v>1}\frac{\varepsilon(v)\psi(v)}{\varphi(v)}
                                       \ll_{\eta,C,D} L^{-D}         \tag{5}
\]
for every fixed D. In fact the rank is bounded at fixed parameters. Order the distinct primes, fix all but the last, and apply the prime Siegel–Walfisz theorem and partial summation with \(1/(p-1)\) on the resulting interval above Z. Here \(\ell\le L^C\le(\log Z)^{C+1}\) eventually. The excluded primes have reciprocal cost \(O(L/Z)\); the other reciprocal sums are bounded at fixed \(\eta\). This proves (5) also against translated envelopes in (3) by partial summation, with D increased first. The term \(v=1\) does **not** satisfy (5): it contributes its exact interval sample because \(\psi(1)=1\), even if \(\ell\mid N\). On actual divisors \((d,\ell)=1\) is automatic from \(P^-m>Y\); nonunits on artificial slots may not be discarded as if rare.

## 3. Soft transfer and hard inversion

For the soft part run SPf §§2–3 with this quotient test. The factor \(\tau(s)\) pays for exactly the sum over \(x\mid s\) used there. Before opening, absolute estimates for squares and common primes with N are unchanged at fixed parameters. For the large-label tail we avoid treating \(\tau(s)\) as a parameter-uniform constant or imposing the false cutoff \(xd\le B\) for all \(x\mid s\). Use
\[
 H^{-1}\!\!\sum_{\substack{r+m=N\\P^-(rm)>Y}}
                     \tau(r)^i\tau(m)^i\ll_{i,\rm ls}\sigma^{-O_i(1)}
                                                               \tag{6}
\]
for each fixed positive integer i.

For (6) list the prime factors of an integer \(z\le N\) with multiplicity and partition them into boundedly many groups of product at most \(N^{.1}\), except for at most 10 individual prime factors exceeding \(N^{.1}\). Indeed on the smaller factors take the longest successive groups fitting the bound; two successive products together exceed \(N^{.1}\), so there are at most 21 such groups. By submultiplicativity
\[
 \tau(z)^i\le 2^{10i}
          \sum_{\substack{a\mid z\\a\le N^{.1}}}\tau(a)^{21i}.
\]
For \(a\mid r,b\mid m,\ ab\le N^{.2}\) with all primes above Y, CRT requires \((a,b)\mid N\) and has density \(1/[a,b]\). In each admissible class the two-rough upper through Y costs \(O(N\mathfrak S(N)/\log^2Y)\) times that density, plus \(O(N^{(2K+6)\sigma}L^{O(1)})\) endpoints per pair, by the same upper polynomials with roots 0 and N (at 2 the roots coincide). Local root survival has the stated normalization by Mertens. Summing the endpoints is negligible. For the main terms the two-divisor Euler product with \(\tau(a)^{21i}\tau(b)^{21i}/[a,b]\) has local factors \(1+O_i(1/p)\) on \(Y<p\le N\), including the diagonal powers; it is polynomial in \(1/\sigma\). This proves (6). On \(s>F_0\), simple first crossing of \(F_0\) on m gives a rapid unweighted count by the same two-rough bound with divisor \(f\in(F_0,F_0 Z]\), since \(\sum_f 1/f\ll e^{-R} \prod_{Y<p\le Z}(1+e/p)\). Cauchy with (6) gives the required rapid tail, with no extra pointwise label cost. The model tail uses \(\sum_{s>F_0}\tau(s)/s\ll e^{-R}\prod_{Y<p\le Z}(1+2e/p)\).

For \(s\le F_0\) write \(m=st\) with \(P^-t>Z\). Open the upper and gap polynomials of SPf on t. For their through-Z divisor e the actual modulus is
\[
              q=s d e,\qquad \nu q\le .5+\rho R+(2K+6)\rho<.50025,
\]
a product even when \(p\mid(s,e)\). Its through-Z part determines \(s e\); the number of s choices times \(\tau(s)\) is bounded at fixed \(\eta\), since every prime of s exceeds Y. Thus LS (1) applies to G, and to \(|G|\) for the gap, on the unit moduli with at most \(O_\eta(L)\) coefficients per q. The same elementary square and common-prime exclusions as in SPf are valid after absolute majorization. For the principal calculation the price starts at \(1/(\varphi(s)\varphi(d))\). A tested prime outside N has hit rate \(1/p\) if it divides s and \(1/(p-1)\) otherwise. Consequently the through-Z product including \(1/\varphi(s)\) is
\[
   (1+o_\eta(1))\,\frac{\mathfrak S(N)e^{-\gamma_E}}{\rho L}
           \frac1s\prod_{p\mid s}\frac{p-1}{p-2},
       \qquad \prod_{p\mid s}\frac{p-1}{p-2}=1+O(L/Y).
\]
The factorial comparison uses \(\sum_s\tau(s)/s\ll_{\rm ls}(\rho/\sigma)^2\),
\(\sum_{\mu^2(d)=1,\ d\le B,\ P^-d>Z}1/\varphi(d)\ll_{\rm ls}1/\rho\),
and \(b_{|G|}\ll_{\rm ls}\sigma^{-O(1)}\). It uses the bound 2, not (3)'s character count. The remaining d sum, with \((d,N)=1\), is \(W_s(1)+O_{\eta,C,D}(L^{-D})\) by (5). Normalization by H gives (4) with rapid error for this column.

For the hard column work with the exact inversion of MP §§3,7. On the squarefree support,
\[
 1_{s(m)=s}\sum_{d\mid t}\mu(d)W_s(d)
  =\sum_{\substack{f d\mid m,\ s\mid f,\ d\le B\\
           p\mid f\Rightarrow p\le Z,\ P^-d>Z}}
                          \mu(fd)\mu(s)W_s(d).
\]
Outside the indicated label the left side is interpreted as zero. Restrict \(f\le F_0\) at rapid sum cost: any omitted term requires \(s(m)>F_0\), and the total absolute multiplicity, including \(\tau(s)\), costs at most a fixed divisor power on m, covered by (6). Remove common prime exceptions, including labels not prime to N, as in MS §1. On the rough line a prime dividing \(r,m,N\) exceeds Y, so even fixed divisor powers cost \(o_\eta(1)\) after normalization. On the proposed main terms the excluded labels cost \(O_\eta(L/Y)\) by the reciprocal sum.

Use the definitions
\[
 \partial_k(r)=\prod_{p\mid k}\left(1_{p\mid m}-\frac{1_{p\nmid r}}{p-1}\right),
 \qquad \Theta_G(k)=H^{-1}\sum_{r\in J}G(r)R_Y(m)\partial_k(r).
\]
Apply HC (13) on \(fd\) and omit just the exterior unit as in MP §3 and AH §2. For the forced split \(k=ab\) at Z, \(f=au,\ d=bv\), the coefficient of \(\Theta_G(k)\) before multiplication by \(\tau(s)\) is
\[
 \mu(k)\mu(s)
  \sum_{\substack{au\le F_0,\ s\mid au,\ (u,aN)=1\\
                       p\mid u\Rightarrow Y<p\le Z}}\frac{\mu(u)}{\varphi(u)}
  \sum_{\substack{v\le B/b,\ P^-v>Z\\(v,bN)=1}}
                          \frac{\mu(v)}{\varphi(v)}W_s(bv).
\]
Exactly the \(3^{\omega(au)}\) allowance of MP (6)–(8) pays the label cost since \(\sum_{s\mid au}\tau(s)=3^{\omega(au)}\) on squarefree products. The low range \(1<k\le B/N^\xi\) and the extension in u therefore have rapid cost by HC (8),(15) in AH's range, using only \(|W_s|\le2\). By (5) the last sum is \(W_s(b)+O_{\eta,C,D}(L^{-D})\), uniformly in b; the reciprocal weights and HC (15) sum the errors at fixed parameters. This step does not move any prime of b into u. The u Euler product of MP (7) now yields
\[
       \mu(k)F_a(b),\qquad
       F_a(b)=\frac{\sigma}{\rho}
          \sum_s\frac{\mu((s,a))\tau(s)}{s/(s,a)}W_s(b).              \tag{7}
\]
The labels are still prime to N; \(a=1\) is allowed. At \(k=1\) we have \(\Theta_G(1)=2e^{-\gamma_E}b_G/\sigma+\text{rapid}\) by MP (9) with MS §1, so (7) gives exactly the center in (4), up to rapid error.

## 4. The hard band and the two genuine walls

The remaining sum is over MP (3), i.e. squarefree \(k=ab>B/N^\xi\) prime to N, with \(Y<p\le Z\) on a, \(a\le F_0,\ P^-b>Z,\ b\le B\). Thus \(|\nu k-.5|<2\chi\). Write \(J_a=(\rho/\sigma)3^{\omega(a)}\). By (3), (7) and MP (8) we have
\[
 \begin{split}
   F_a(b)&=\sum_\psi F_{a,\psi}(b)\psi(b),\qquad
   \sum_\psi\big(\|F_{a,\psi}\|_\infty+\operatorname{Var}F_{a,\psi}\big)
                                   \ll L^{O_C(1)}J_a,\\
   \left|\sum_\psi F_{a,\psi}(y)\psi(b)\right|&\ll J_a
                                 \qquad(b,y\in\mathbb N).            \tag{8}
 \end{split}
\]
In the second line y is a common frozen sample, allowed to equal b. The fundamental inequality is \((\sigma/\rho)\sum_s\tau(s)/(s/(s,a))\ll_{\rm ls}J_a\). Every initial absolute estimate sees just the second line of (8). We explain where *variation* in the proof of MP (4) has to be replaced; we are not applying that statement to the oscillatory function \(F_a\).

**Projection and split moduli.** Use MP §4 with the measured-side version in MS §1. The exchanges of genuine and polynomial roughness, exclusions of common primes and squares, initial boundaries and actual walls charged by pointwise majorants use \(O(J_a)\) throughout. In the projection \(d_1\mid k,\ w=k/d_1,\ q=d_1e\) with e on primes through Y, the principal subtraction in MP (10) sums to zero before removing terms. Only its exterior unit is subsequently omitted. Keep the complete e polynomial on the branches requiring it, as in MP §§4–5. For low estimates and tests with arbitrary coefficients on the whole modulus or on a modulus pair the bounds per q are unchanged. In particular the through-Y part of q fixes e and the loss in w has the same reciprocal weight.

For the separated progression tests fix w first. As in MP §2, use the common-period numerical log expansion **only** on \(F_{a,\psi}\), with half-integer endpoints for the samples. For each frequency its a-dependent coefficient stays on the unrestricted group; the split choices are made on the primes above Z, so this group and w determine a. Multiply each modulus group by \(\psi\) of its own part of b, including the fixed part of w above Z. These are separated bounded coefficients in the same CS and ADL tests. Nothing here is attached to a short measured prime used for Siegel–Walfisz. After fixing parameters the extra log powers in (8) are charged only against arbitrary log savings, choosing the internal \(A_*\) in \(B/L^{A_*}\) after them. The original physical B is unchanged. The MS §1 use of AH's 184 positions in the first four pieces is unaltered: the two- and four-wall exponents .8258 and .8268 and the thin actual-prime cost with exponent .9916 all use pointwise bounds, not the first line of (8).

**One giant, genuine two-wall calculation.** Write \(k=p_*h,\ h=a c,\ b=p_*c\), where \(p_*\) is the unique prime of exponent \(>.399\) on this piece, \(\nu h<.1+20000\kappa\). The pure-wall bound on \(\nu h\le10^5\kappa\) in MP §5 costs \(O_{\rm ls}(\eta^{.99})\) by the second line of (8). For larger h, remove the thin branch with a prime in h of exponent above \(.1-10^4\kappa\) at the stated .9916 price. On the two-wall part of the remainder, c is unrestricted except for the prime support and total-product intervals in GW (1) with the enlarged MP band. At fixed \(p_*,a,r\) use the whole c sum, not absolute values at individual c. If the elementary measured piece needs its least-slot part removed first, use GW §1 with the coefficient before opening r, bounded on the whole q. It depends only on the modulus data, not on the free least-prime slot.

Let \(\mathcal P\) consist of primes not dividing N with \(\rho<\nu p\le.1-10^4\kappa\), and \(\mathcal F\) of their squarefree products dividing m. Inserting \(F_a(p_*c)\) in GW (4) gives
\[
   \sum_{f\in\mathcal F}\mu(f)
       \sum_{\substack{d\ {\rm squarefree\ on}\ \mathcal P\\(d,fr)=1}}
        \frac{F_a(p_* f d)}{\varphi(d)}\,1_{\rm cut}(f d).           \tag{9}
\]
Here the cut consists of the original interval restrictions on c: in particular \(p_*ac>B/N^\xi,\ p_*c\le B\). This follows from the signed local factor \(1_{p\nmid r}/(p-1)-1_{p\mid m}\). Unlike the untwisted calculation, the non-atom \(d>1\) contributes \(O_{\eta,C,D}(L^{-D})\) by (5) with \(Q=frN\), (8), and \(\psi(p_*fd)=\psi(p_*f)\psi(d)\). At fixed \(\eta\) the number of f is bounded, and so are the sums of \(|\partial_a(r)|J_a\) and \(|\partial_{p_*}(r)|\) on a single rough row: expand the product using \(1_{p\mid m}+1/(p-1)\), the bounded reciprocal sums and \(\omega(m)\le1/\sigma\). The remaining rough two-root count is \(O_\eta(H)\) by (6); even fixed log powers of measured mesh multiplicity can be absorbed by taking D larger.

The retained atom \(d=1\) is bounded by \(O(J_a\Delta(m))\), where
\[
 \Delta(m)=\sup_z\#\{f\in\mathcal F:\nu f\le.101,\ 
                                        z\le\nu f\le z+\rho^{.95}\}.
\]
Indeed the c interval has width at most \(\xi+\nu a\le\chi<\rho^{.95}\). This bound is no larger than GW (7); GW §§3–4, with the same two independent measured restrictions and without a box-count multiplier, give
\[
  O_{\rm ls}\!\left((1+R)(\rho/\sigma)^7
                      \frac{\kappa^2}{\sigma}\rho^{-.95}\right)
                            = O_{\rm ls}(\eta^{.043}).
\]
In (9) the continuous principal density has thus disappeared, but not its zero atom. The \(\ell^1\) in (1) was assembled before this calculation.

## 5. The free switch: extension, phase and color

We give the remaining checks for MP §5. Use FLSG with \(\lambda=\eta^{.99855}\) on the small complement and PGF with \(\lambda=\kappa\) on the larger one. Retain the original assignments of smooth measured slots and the angle tests of AH §4. The offsets \(O(10^5\kappa+\chi+\log L/L)\) on the first and \(O(\chi+\log L/L)\) on the second are small relative to the corresponding \(\lambda\) in the prescribed order of limits.

Write \(h=a d_0=f w\), where \(a\) is the through-Z part of the **original** h, and \(p_* f\) is the retained projected part of k. On the small complement the term missing \(p_*\) has low modulus; when \(p_*\) is present retain the full through-Y e sum. On the larger one omit only \(w>N^{2\chi}\) by MP §5's low estimate, again retaining all e on the selected part. The coefficient apart from the e sieve weight is
\[
 -\frac{\mu(f)}{\varphi(w)}
       1_{B/(hN^\xi)<p_*\le B/d_0}\,F_a(d_0p_*).
\]
The sign is taken before opening \(p_*\). In the switch to the integer z replacing that prime, use the indicated expression with \(z\) in place of \(p_*\) and **do not resplit** \(h z\) at Z. This applies equally to each occurrence in \(P(z)-\Psi_{C'}(z)\), where P is the prime indicator and
\(\Psi_{C'}(z)=\sum_{d'v=z,\ \nu v>C'}\mu(d')\)
on the through-Y rough integers of GPF §5 or PGF §3. The threshold is chosen on the measured box, not separately for different characters.

In the \(\Psi_{C'}\) term, at fixed \(h,d'\) freeze the envelope \(F_{a,\psi}(d_0 d' v)\), including its displayed interval, on a **common** grid for v. Keep \(\psi(d_0 d')\psi(v)\) exact. On a dyad of length V, the harmonic sum of envelope oscillations costs
\(O((L^{-T_1}+1/V)L^{O_C(1)}J_a)\)
by (8) and the bounded mesh overlap; take \(T_1\) sufficiently large in advance. The corresponding reciprocal sums, including the crudely opened e sum, cost only fixed log powers as in PGF §3 and AP §3. The second line of (8) retains the pointwise bound even for a frozen envelope sampled at one integer and characters evaluated at another, including on nonunits.

For clarity let \(T_0,P_0\) denote the nonnegative true and principal tests after the whole e polynomial has been summed, with the complementary coefficients majorized as in AP (7); \(D_0\) is the product of three selected roughness conditions, U the upper, E its positive gap with \(0\le U-D_0\le E\). For the frozen multiplier \(\mathcal Z(v)\), the cost of replacing \(D_0\) by U in the discrepancy is bounded by a constant times
\[
 J_a\sum E(T_0+P_0)
        \le J_a\left(\left|\sum E(T_0-P_0)\right|+2\sum E P_0\right).
\]
The last term is exactly the untwisted factorial gap majorized in FLSG or PGF. The first term uses the untwisted smooth discrepancy CHS as there, including the odd-band terms. No character count multiplies the principal gap.

Only in the upper discrepancy separate the characters. With selected divisors \(j_1,j_2,j_3\) and \(\gamma\mid N\) resolving the v-unit condition, the data are
\[
  r=c_*X_1 X_2,\quad c_*=r_{\rm rest}j_1j_2,\quad
  v=j_3\gamma v'',\qquad q=a_*v'',\quad a_*=d'f e j_3\gamma .
\]
Before this resolution \(d'f e j_3\) is prime to N. Keep \((c_*X_1,q)=1\) on both sides and \((X_2,q)=1\) on the principal side, as in AP §3. The tail \(\gamma>N^\lambda\) has the original power cost by true divisibility and principal reciprocals. Otherwise both sides vanish for \((a_*,c_*)>1\); in the remaining terms FLSG/GPF §5 and PGF §3 respectively give
\[
 a_*c_*\le N^{.5-8000\lambda},\qquad
 (a_*c_*,N)\le\gamma j_1j_2\le N^{2\lambda}.
\]
The two measured smooth lengths (shorter one first), the \(v''\) length and its complementary length \(N/(a_*\,\mathrm{length})\) exceed \(N^{.02}\). In PGF the margin is the original \(x+y+\nu v>1+9000\kappa\), and \(\nu j_i=o(\kappa)\); no added character factor changes lengths. The measured product lies in the log-expanded range allowed in TN. Thus TN (1) with the actual N applies to
\(\psi(v'')\) times the known scalar \(\psi(d_0d'j_3\gamma)\).
This scalar can vanish. No unit restriction at \(\ell\) is added on \(c_*, X_1\) or N, nor at N on \(v''\). In particular the through-Y e in \(a_*\) is not an extra factor of that scalar. The saving \(N^{-100\lambda}N/(a_*c_*)\) pays the log powers and fixed divisor multiplicities on summation with the original reciprocal w weight.

Restore the unfrozen weight with the same negligible grid error. The remaining complete-divisor cancellations in \(P(z)-\Psi_{C'}(z)\) take place at **fixed z**. In the split-modulus tests use the envelope expansion of §4, now on \(d_0 z\). On the small complement all f remains on the unrestricted group. On the larger complement scan all artificial z-primes (including through Z), but only f-primes **above Z**, as in MP §5. Fix w first; it and the f-colored primes through Z still determine a on the unrestricted group. The character of \(d_0 z\) factors over the assigned groups, including the fixed above-Z part of w and all z-primes; no character is put on a measured Siegel–Walfisz constituent. Comparisons and collisions have the original costs from (8), with no sum over characters except against arbitrary log or power savings. In the Maynard III pair test the complete coefficient is bounded directly. These are precisely the changes in AP §4 with the extra original color \(d_0\).

This completes the hard-band estimate and (4), proving (1)–(2).

## 6. One uncentered cutoff

For a single prefix per label combine (2) with MS (1). In
\[
 \frac1H\sum_{\substack{r\in J\\s(m)=s}}G(r)R_Y(m)
               \sum_{\substack{d\mid m,\ d\le X\\d\equiv u\bmod\ell}}\mu(d)
\]
the main term, in the norm \(\sum_s\sup_{1\le X\le B}\max_\ell\sum_u^*|\mathrm{error}|\)
with bound \(O_{\rm ls}(\eta^{.043})\), is
\[
 C_s\left(\frac{\sum_{x\mid s}\mu(x)
                \varrho(\log_Z(X/x))}{\ell-1}
       +\sum_{\substack{x\mid s\\x\le X}}\mu(x)D_{\ell,u}(x)\right).    \tag{10}
\]
Dickman's function is zero below zero. The uniform component costs exactly the MS error, since its factor \(1/(\ell-1)\) sums to 1. Equivalently every nonprincipal character gives the main term
\(C_s\sum_{x\mid s,\ x\le X}\mu(x)\psi(x)\),
not zero in general. For instance at \(s=1,\ X=B,\ \ell=3\), the two classes \(1,2\) have respective signed main terms \(+e^{-\gamma_E} b_G/\rho\) and \(-e^{-\gamma_E} b_G/\rho\) up to the rapid Dickman tail. This is consistent with an almost vanishing *total* signed prefix. Neither sign counts prime pairs; the atom is the divisor 1 and not the condition that a complementary integer is prime.
