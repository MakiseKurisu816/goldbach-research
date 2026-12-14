# Raising the roughness threshold on actual two-bin divisor tests

We use the spectral proof in [R748 §§3–5](single-giant-rosser-0748.md) and the fixed-residue distribution estimate [LS (1)](least-slot-wide-transfer.md). The estimate compares the same test on the true line \(r+bv=N\) and on one integer r. It does not assert this comparison for a prime indicator or for a prescribed complete triple.

## 1. Precise class and normalization

Use the R748 fixed even target N, \(L=\log N,\ E=e^\gamma,\ H=\mathfrak S(N)N/(2L^2)\), \(\mathcal I\) either strict half of \([N/L^8,N-N/L^8]\), and
\[
    \delta=\eta^{.999},\quad \rho=\eta^{.9988},\quad Z=N^\rho,\quad
    U=N^{.012},\quad D=\frac{\sqrt N}{L^A N^\delta},\quad A\ge10^6,
    \quad R=\log^2(1/\eta),\quad K_0=2\lceil R\rceil .
\]
Take N to infinity at fixed sufficiently small \(\eta\) first, then \(\eta\downarrow0\), with \(\delta+\rho R,\ (2K_0+6)\rho<10^{-9}\). Take primes \(b\nmid N\) on a fixed positive-length bin \(t_b=\log_Z(D/b)\in I\subset[0,R)\). Set
\[
                M_I=\frac1{E\rho}\sum_b\frac1{\varphi(b)}.
\]
A normalized error is rapid if its absolute N-limsup is \(O_j(\eta^j)\) for every fixed j.

Fix the rectangular support
\[
    x\le N^{.249},\qquad m\le N^{.499},\qquad
                P^-(xm)>U,\qquad (xm,N)=1,                            \tag{1}
\]
including the unit, with \(P^-1=\infty\). Write
\[
               f(r)=\sum_{\substack{x,m\ \text{as in (1)}\\xm\mid r}}
                                      a(x,m).
\]
The coefficient satisfies \(|a(x,m)|\le1\), and on (1) is a sum of products \(\alpha_x\beta_m\), up to pointwise \(O_\eta(N^{-20})\), with the sum of \(\|\alpha\|_\infty\|\beta\|_\infty\) bounded by \(L^{O_\eta(1)}\). Coefficients need not be real. They must be independent of b and of the remaining cofactor \(r/(xm)\). At fixed x,m the product is counted once; different splits of one product **are not merged unless their coefficients perform that merging**. For each r the total number of ordered splits with \(xm\mid r\) is at most \(3^{83}\): no more than 83 prime occurrences exceeding U can occur, and every occurrence can be assigned to x, m or the unused cofactor. This bound does not require r squarefree. Moreover
\[
       \sum_{x,m\text{ as in (1)}}\frac1{xm}
          \le\left(\prod_{U<p\le N}(1-1/p)^{-1}\right)^2\ll 1.         \tag{2}
\]
In particular both bounds are absolute, not growing with the number of separated terms.

For \(R_W(n)=\mu^2(n)1_{P^-n>W}\) the assertion is
\[
 \boxed{\displaystyle
  \frac1{H M_I}\sum_b\sum_{\substack{r\in\mathcal I\\r\equiv N\bmod b}}
       f(r)R_U(r)R_Z(N-r)
       =\frac{2L}N\sum_{r\in\mathcal I} f(r)R_U(r)
          +O\left(\frac{e^{-K_0\log K_0/2}}\rho\right)+o_\eta(1).}    \tag{3}
\]
The big-O term is rapid. Here and below \(o_\eta(1)\) tends to zero in N at fixed \(\eta\) and fixed bin. In particular the error constant on the right of (3) is not a sum of absolute Fourier costs; those costs will only be used against a power saving in N.

For example one may prescribe a fixed number of large prime positions partitioned between x and m, and their order, exponents in intervals and products above or below specified thresholds. On each side use the sorted lists of factors. For strict overall order, fix how the two lists merge, impose the adjacent comparisons and sum over the bounded number of merged strings. Inequalities between integer products or against real constants separate by the logarithmic Fourier argument in R748 §4, rounding the latter to half-integers before separation and displacing ties in the former. The same applies after clearing fixed rational powers. If several assignments satisfy the bounds and one wants just one occurrence of a *given ordered prefix*, keep the first admissible binary assignment in a fixed order and test the failure of all previous assignments by the same finite comparisons. This does not prevent two different prefixes of one r from both being counted. No condition on the least prime of the **leftover cofactor** above U is admitted in (3).

## 2. The preliminary joint calculation

For \(W=Z,U\) define
\[
 \begin{split}
   T_W &=\sum_{r\in\mathcal I} f(r)1_{P^-r>W},\\
   J_W &=\sum_b\sum_{\substack{r\in\mathcal I\\r\equiv N\bmod b}}
        f(r)1_{P^-r>W}1_{P^-((N-r)/b)>Z}.
 \end{split}
\]
We first compare \(J_Z\) to \(T_Z\). Put
\[
        \mathcal A=\sum_{x,m\text{ as in (1)}}\frac{a(x,m)}{xm},
        \qquad e_0=e^{-K_0\log K_0/2}.
\]
We claim
\[
       \frac{J_Z}{H M_I}=\frac{\mathcal A}{E\rho}
                   +O(e_0/\rho)+o_\eta(1),\qquad
       \frac{2L}N T_Z=\frac{\mathcal A}{E\rho}
                   +O(e_0/\rho)+o_\eta(1).                            \tag{4}
\]

Use even Bonferroni uppers in the bands
\((Z^{2^{-i-1}},Z^{2^{-i}}]\), of orders \(K_0+2i\), on both \(v=(N-r)/b\) and r. Test all these primes on v but omit primes of N on r; this omission is exact for the joint no-hit condition since \(b\nmid N\) and v is a unit at those primes. Denote individual band uppers by \(B_j\), and by \(C_j\) the corresponding odd truncations one degree further, indexing both arms together. Write
\[
       \mathcal U=\prod_j B_j,\qquad
       \mathcal E=\sum_j(B_j-C_j)\prod_{i\ne j}B_i .
\]
If \(\mathbf 1_{\rm good}\) is the joint no-hit indicator then
\(0\le\mathcal U-\mathbf 1_{\rm good}\le\mathcal E\), by telescoping, since all \(B_j\ge0\). Thus the signed test uses \(\mathcal U\); its error uses \(\mathcal E\) with the **whole absolute rectangle**, that is, \(a(x,m)=1\). No absolute values are taken on the expanded sieve polynomial in this last comparison. Each expansion has small divisors \(c\mid v,\ u\mid r\), squarefree and \(\le N^{(2K_0+6)\rho}\), with \((u,N)=1\) and coefficients expressible as \(O(1+\log L)\) products of bounded separate coefficients on c and u. No coprimality of c with N is imposed.

To replace the interval by smooth tests use upper and lower smooth cutoffs \(W_+,W_-\) in \(r/N\) between zero and one with support in \([L^{-9},1-L^{-9}]\), enclosing the strict interval and differing only within \(O(L^{-20})\) of its two ends. The cost against \(\mathcal U\) is bounded using \(W_+-W_-\), \(\mathcal U\) and the whole positive rectangle. For \(\mathcal E\) use \(W_+\). These functions have the scaled derivative bounds of R748 §3. Thus it suffices to restore the main term for smooth W on each of the indicated expressions.

### 2.1. Why the high-modulus calculation applies

For each term put \(q=xmu\). We have \((q,Nb)=1\) since the prime b exceeds each of x,m,u individually for sufficiently large N, even though q can exceed b. Also \((u,xm)=1\). The conditions on v are
\[
                       c\mid v,\qquad q\mid N-bv.
\]
For \(q\le N^{.49}\) use a single class modulo cq if \((q,c)=1\), and zero otherwise, with integrated main term
\[
                       \frac{N\int W}{bcq}\,1_{(c,q)=1}.              \tag{5}
\]
The number of decompositions \(q=xmu\) is at most \(3^{83}\) since u is uniquely recovered through Z and x,m have only larger primes. Hence the total rounding is \(O_\eta(N^{.99001})\). There is no need to assume q squarefree.

For larger q set \(c_N=(c,N),\ c=c_Nc_0,\ X=N/c_N,\ P=bc_0\). As c is squarefree, \((P,X)=1\). The congruence becomes
\[
                 r=q c_N t,\qquad qt\equiv X\bmod P,
                 \qquad W(r/N)=W(qt/X).
\]
Conversely these conditions on positive t in the support of W give \(v=c(X-qt)/P\) and hence the original conditions. The principal unit projection and its rounding give (5) as in R748 §3, with the same bounded split multiplicity. At fixed \(c_N\), P recovers the genuine b and c, independently of q.

Here group \(m'=mu\), so \(m'\le N^{.499+10^{-9}}\) and the through-Z part u is uniquely determined by \(m'\). The high cut \(xm'>N^{.49}\) costs one extra logarithmic Fourier separation. After retaining only dyads meeting the original cuts, smooth-weight separation gives the coefficients of R748 §5 with x odd, \((x,X)=1\) and no restriction connecting P and t. The bound (9) of that note uses precisely the two sizes in (1) and \(x m'\le N^{.748+10^{-9}}\); no prime structure of x or \(m'\) is needed in the spectral proof. The absolute costs \(L^{O_\eta(1)}\), the divisor choices \(c_N\mid N\) and all dyads are absorbed by the power saving. Approximation errors are negligible already by counting \(x,m,u,c,b,t\le N\) trivially. Thus the replacement by (5) is justified **after summation**, not for every q separately.

### 2.2. Principal terms including both roots

Since all prime factors of \(xm\) exceed U, we have \((q,c)=(u,c)\). Summing (5) over the main coefficients supplies the factor \(\mathcal A\) on the signed test or the bound (2) on its error. The joint principal expectation of \(\mathcal U\) differs by relative \(O(e_0)\) from
\[
               \prod_{\substack{p\le Z\\p\nmid N}}(1-2/p)
                \prod_{\substack{p\le Z\\p\mid N}}(1-1/p)
        =(1+o_\eta(1))\frac{\mathfrak S(N)}{E^2\rho^2 L^2}.
\]
The principal expectation of \(\mathcal E\) is \(O(e_0)\) times this product. Indeed the two roots at each nonexceptional prime are disjoint. On each band the expectation of a single \(B_j-C_j\) is bounded by \(C^h/h!\), \(h=K_0+2i+1\); a product of the two such errors at that band costs at most the product of the factorial bounds by disjointness. Use \(B_j\le 1_{\rm no\ hit}+B_j-C_j\), divide by the band no-hit probability bounded away from zero (\(2\mid N\)), and use independence between bands. For \(\mathcal E\) one factor is already an error, so the same summable factorial bound applies. The product evaluation is Mertens, with \(p\mid N,\ p>Z\) costing \(1+O(L/Z)\). Using \(\int W_\pm=1/2+o(1)\) and \(1/b=(1+o_\eta(1))/\varphi(b)\) proves the first part of (4). This calculation also shows why the tiny endpoint gaps cost \(o_\eta(1)\) after normalization.

For the one-arm sum \(T_Z\), test **all** primes through Z on r. For each \(x,m\) and small sieve divisor u the count is \(|\mathcal I|/(xmu)+O(1)\) since \((xm,u)=1\); all rounding costs are \(O(N^{.749})\). The same comparison with the whole rectangle applies. The single main product is now \(\prod_{p\le Z}(1-1/p)\sim 1/(E\rho L)\). This proves the second part of (4).

## 3. Exactly the difference of the two roughness thresholds

We now prove
\[
  \frac{J_Z-J_U}{H M_I}
          =\frac{2L}N(T_Z-T_U)+O(e_0/\rho)+o_\eta(1).                  \tag{6}
\]
At present neither of these expressions includes a squarefree weight. On both sides discard rows with \((r,N)>1\). As \(P^-r>Z\), the number of discarded r is \(O(NL/Z)\) by summing over prime divisors of N; each r has bounded absolute test and at most two b occurrences since \(b>N^{.49}\). The same estimate applies after either normalization as an \(o_\eta(1)\) error. A high power of a prime of N requires no extra assumption.

Each remaining r in the difference has the **unique least prime value**
\(Z<p=P^-r\le U\). Write \(r=p h\). A repeated p does not create a second occurrence: the exact test is \(p\le P^-h\), with equality allowed. All prime factors of \(xm\) are larger than U, so
\[
                   xm\mid r\quad\Longleftrightarrow\quad xm\mid h,
                   \qquad f(ph)=f(h).
\]
Consequently the weight for LS (1) is the single expression
\[
        f(h)1_{Z<p\le U}\,1_{p\le P^-h}\,1_{ph\in\mathcal I}
                   \quad\text{on }(ph,N)=1.
\]
For each fixed h this is constant on one interval of admissible primes and zero elsewhere. Its variation and supremum are bounded by \(O(3^{83})\) on account of (1), independently of any factorization of f into separate terms. In particular it is **not** an arbitrary p-dependent weight. Here \(P^-h\ge p>Z>\exp(L^{.005})\) for sufficiently large N at fixed \(\eta\). The LS estimate gives, writing G for these weights as a function of r,
\[
     \sum_{\substack{q\le N^{.50025}\\(q,N)=1}}
          \left|\sum_{r\equiv N\bmod q}G(r)
                        -\frac{\sum_rG(r)}{\varphi(q)}\right|
             \ll_B NL^{-B}
\]
for every fixed B, and likewise for \(|G|\). One can equally apply it to the real and imaginary parts separately.

It remains to measure the same roughness on v. For these unit rows \(p'\mid N\) implies \(p'\nmid v\). Use the same through-Z upper and error polys on v alone, omitting the primes of N, with small divisors c. The modulus \(bc<N^{.50025}\) is a unit at N and again uniquely identifies b and c. Thus the displayed estimate absorbs every remainder, including the \(O(1+\log L)\) error terms. Its principal weight on c is \(1/\varphi(c)\) since \((b,c)=1\). The upper and error expectations are the exact no-hit product plus relative \(O(e_0)\), and \(O(e_0)\) times the same product respectively. This follows from the preceding factorial proof with the rates \(1/(p'-1)\) on the allowed primes, whose minimum is 3. The no-hit product equals
\[
             \prod_{\substack{p'\le Z\\p'\nmid N}}
                 (1-1/(p'-1))
                    =(1+o_\eta(1))\frac{\mathfrak S(N)}{E\rho L}.
\]
Since \(\sum_r|G(r)|\ll N/(\rho L)\) by the one-arm through-Z upper bound, the normalized error is \(O(e_0/\rho)+o_\eta(1)\). This yields (6), with the indicated \(2L/N\) factor and no absolute cost proportional to the number of prefixes.

## 4. Returning to the exact supports

Subtract (6) from (4). Because \(b>Z\), the condition \(P^-v>Z\) is precisely \(P^-(N-r)>Z\). Reinstating both squarefree indicators on the left and the r indicator on the right costs \(o_\eta(1)\): a squared prime on either integer must exceed Z in base, and the count of such integers is \(O(N\sum_{p>Z}p^{-2})=O(N/Z)\). This includes \(b^2\mid N-r\), even though b itself is a marked prime. The same bounded multiplicity arguments apply. This proves (3).

The argument does not require the quotient \(r/(xm)\) to be prime, nor does it show one can impose that condition. For instance a restriction selecting only those \(r\) with exactly three specified prime factors involves the remaining cofactor unless their product is all of r, whereas (1) has \(xm\le N^{.748}\). Formula (3) therefore supplies arithmetic moments on bounded-rank rough rows, **not** a signed estimate on \(P-2F_{\rm last}\).
