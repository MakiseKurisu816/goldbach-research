# Maximal prefixes against the actual reflected sign classes

This note combines four estimates by their proofs. MP denotes [the moving-prefix estimate](maximal-primitive-prefix.md), AH denotes [the hard angular tests](primitive-hard-angular-extension.md), SPf denotes [the soft-prefix estimate](maximal-soft-prefix.md), and HC denotes [the primitive-band identity](single-primitive-band.md). The distinction between the two endpoints is essential.

## 1. Maximal statement for a mixed column

Use the parameters of MP §§1–2. Thus \(N\) is even, \(L=\log N,\ \nu=\log_N,\ H=\mathfrak S(N)N/(2L^2),\ J=[N/L^8,N-N/L^8]\) on integers,
\[
 A\ge10^6\text{ fixed},\quad B=\sqrt N/L^A,\quad
 \sigma=\eta^{.9995},\quad \rho=\eta^{.9988},\quad
 Y=N^\sigma,\qquad Z=N^\rho .
\]
The limit is first in N, then in sufficiently small positive \(\eta\) tending to zero. A subscript ls bounds the first limsup. For \(r\in J,\ m=N-r\), write
\[
 R_Y(m)=\mu^2(m)1_{P^-m>Y},\qquad s(m)=\prod_{p\le Z,\ p\mid m}p,\qquad
 M_X(m)=\sum_{d\mid m,\ d\le X}\mu(d).
\]
Set \(C_s(G;X)=H^{-1}\sum_{r\in J}G(r)R_Y(m)1_{s(m)=s}M_X(m)\),
\(b_G=(L/N)\sum_{r\in J}G(r)\), and
\(A_s(v)=\sum_{x\mid s}\mu(x)\varrho(v-\log_Z x)\)
with Dickman's function extended by zero below zero.

Suppose G is the sum of

1. a hard column allowed by AH §1: bounded fixed finite Boolean angular tests on squarefree integers with \(P^-r>N^{.012}\), on J or either strict half, with fixed coefficient vectors on the ordered prime exponents, and
2. a soft column of SPf §1: \(Y<P^-r\le N^{.012}\), bounded by a fixed power of the divisor function times a fixed constant, and at fixed quotient \(h=r/P^-r\) having at most log-power times divisor-power variation in the least prime, with the latter variation bound allowed to depend on the fixed \(\eta\).

The same tests, with their stated bounds, must hold on all labels of m. Then, including the unit label,
\[
 \boxed{\displaystyle
 \sum_s\sup_{1\le X\le B}
   \left|C_s(G;X)-\frac{2e^{-\gamma_E}b_G}{\rho s}A_s(\log_Z X)\right|
                                      \ll_{\rm ls}\eta^{.043}.}        \tag{1}
\]
The labels s run over all squarefree products through N of primes in \((Y,Z]\); common primes with N are permitted at negligible cost. In particular
\[
                      \sum_s\sup_{N^{.1}\le X\le B}
                       |C_s(G;X)|\ll_{\rm ls}\eta^{.043}.             \tag{2}
\]
No assertion beyond B is made for the hybrid column.

### Why the maximal and angular arguments are compatible

For the soft part these claims follow from SPf (1), with a rapid error. For the hard part a fixed-X statement alone would not suffice. Instead use the following changes in MP's argument, keeping the same enlarged band \(\mathcal K^+\), including \(a=1\).

* In MP §3 apply AH §2 to the genuine unopened factors. This supplies HC (7), (8), (15) for the full band, the same negligible exceptional sets with \(.012\) replacing \(.19\) and the product estimate below B used in MP (9). In particular the principal unit for indices through Y is automatic, and \(b_{|G|}=O(1)\) by the one-root upper sieve through \(N^{.012}\). Thus MP (5)–(9), including its \(k=1\) term, apply to this G. For clarity about (9), the preliminary prime meshes in AH §2 have a negligible boundary also for the principal mean. With any through-Y polynomial on the opposite side their boundary price is bounded by the count with the divisor weight \(\tau(N-r)\), already covered by AH's fourth moment. There is no need to assert an absolute character-sum estimate with an unsmoothed boundary weight.
* It remains to justify the estimate MP (4), on the enlarged band \(b\le B\) for the forced \(k=ab\). The weight \(F_a(b)\) there is an arbitrary sequence in b with supremum plus variation \(\ll(\rho/\sigma)3^{\omega(a)}\). In the two- and three-way separated progression estimates use MP §2's common-period expansion at **fixed a**, keeping all the frequency coefficients depending on a on the unrestricted modulus part. The additional angular tests of AH are on the measured r-mesh alone and do not require another split of this coefficient. Conversely no phase from \(F_a\) is put on a measured constituent. The bound \(|\nu k-.5|<2\chi\), with \(\chi=\rho\log^2(1/\eta)+(4\lceil\log^2(1/\eta)\rceil+4)\sigma\), and the projected loss \(<2\chi\) in MP §4 continue to justify every modulus range used by AH. The wall estimates before projection need only the same pointwise envelope. In particular no lower bound on the through-Z part enters their Euler products.
* On MP §4's first four pieces use AH §§2–3 with its 184-position maximum, not the old 60-position bound. The two- and four-wall exponents are therefore .8258 and .8268. On the two one-giant pieces of MP §5 use AH §4: on the small supplement the 24th-order opening is independent of that 184-position calculation; the complementary physical interval for the giant has width \(\xi+\nu a\le\chi\), with \(F_a\) frozen by its variation before a smooth release. The larger supplement retains the full h interval and prime cutoff. In the true two-wall calculation the sum over the whole residual product c has the coefficient \(F_a(p_*c)\) times interval tests, still of variation \(O((\rho/\sigma)3^{\omega(a)})\) at fixed \(a,p_*\), and supported on a common exponent interval of width at most \(\chi\). The zero atom is retained. In the three-free-position fold the artificial prime list is tested without including any of it in a. Neither operation uses information inside an r parent left subject to a prime restriction. Thus the .04394 exponent before the log loss and the weaker .043 bound are unchanged.

This proves the required version of MP (4). Apply it to MP (7) summed over s with a separate maximizing phase and cutoff on each label, as in MP (8). This gives (1); the Dickman tail on \(s\le N^{\rho\log^2(1/\eta)}\) and the exponential reciprocal tail on the remaining labels give (2). Both estimates use the same individual choices of thresholds for the two pieces of G, not two independent choices on occurrences of a label.

## 2. The exact sign classes

For \(t\in J\) write
\[
 \mathcal M(t)=R_Y(t)M_B(t),\qquad V(t)=\mathcal M(t)-P(t)-S_B(t),
 \qquad V_+(t)=\max(V(t),0),\quad V_-(t)=\max(-V(t),0),
\]
where P indicates primality and \(S_B\) the product of two distinct primes above B. The functions \(\mathcal M,V,V_+,V_-\), the original WP left \(U=V_+\) and right \(U=V\) **restricted throughout to** \(P^->Y\) on the respective strict halves, are admissible. So too are \(R_Y\) times the indicators of the three signs of V, absolute values, and any fixed positive integer powers of these weights. Indeed on the hard part the condition \(d\mid r,\ d\le B\) is one of finitely many subset comparisons at each rank, with no limit-dependent rank count. On the soft part use SPf §1's exact identity at \(r=ph\) and the isolated prime contacts \(p\mid h\). The bound on the number of changes is a divisor power at fixed h. No restriction can be imposed on individual r's in a class merely because that class is admissible.

For example, for every such G, on including the unit label and summing all labels, (2) gives
\[
 \frac1H\sum_{r\in J}G(r)V_-(N-r)
 =
 \frac1H\sum_{r\in J}G(r)
       \{V_+(N-r)+P(N-r)+S_B(N-r)\}
                  +O_{\rm ls}(\eta^{.043}).                          \tag{3}
\]
More strongly this identity holds with the error in summed absolute value over the exact labels \(s(N-r)\), by (2) at \(X=B\). Equality of the signed balance is not a lower bound on the prime term. In particular the unknown cross terms in (3) have not been replaced by independent products.

One may replace B by \(\sqrt m\) **in the measured prefix on m** in (2) at its upper endpoint. On fixed \(\eta\), the factor \(|G|\) is bounded by a constant depending only on \(\eta\) and the fixed test bounds, since r is Y-rough. Mark \(d\mid m,\ B<d\le\sqrt N,\ P^-d>Y\). For \((m,N)=1\) the two-root upper sieve gives \(O(H/(\sigma^2d))\) possible r with both endpoints Y-rough; the common-prime exceptions are negligible by \(Y\to\infty\). The harmonic mass of the marked d is \(O(A\log L/(\sigma L))\). Summing costs \(o_\eta(H)\), also in label norm. This short endpoint replacement does not justify arbitrary occurrence-dependent changes of cutoff lower down, nor a two-variable test of the original signed strips.

## 3. The actual product on the restricted WP line

Use [WP](two-sided-profile-erasure.md) §1, but restrict **both** arguments to \(P^->Y\). With the definitions of §2, write \(U_-(m)=V_+(m)1_{J_-}(m)\) and \(U_+(n)=V(n)1_{J_+}(n)\); these subscripts denote the **halves**, not positive and negative parts. For \(m\in J_-,\, n=N-m\in J_+\), brackets denote the unnormalized sum over this orientation. Let \(L_s(n)=1_{s(n)=s}\) use the **through-Z** product of §1, not WP's earlier through-Y product. Then
\[
 \boxed{\displaystyle
 \sum_s\sup_{Y\le z\le N^{.012}}\frac1H
  \left|[\,1_{P^->z}U_-,L_s U_+\,]
       +1_{s=1}[\,1_{P^->z}U_-,P\,]\right|
                           \ll_{\rm ls}\eta^{.043}.}                  \tag{4}
\]
The prime payment in (4) is for the **nonnegative** part \(U_-\), not WP's negative-part payment. In particular
\[
       [1_{P^->Z}U_-,1_{P^->Z}U_+]
                 =-[1_{P^->Z}U_-,P]+O_{\rm ls}(H\eta^{.043}).        \tag{5}
\]
There is no arbitrary phase on the measured integer m.

To justify the placement of the supremum, use (2) at B with r in that formula standing for m here, and with its prefix on n. In its hard contribution the extra lower bound z changes no rows. In SPf one may insert on the soft column a different interval on the free least prime for each modulus q in LS (1) (*A fixed-target distribution estimate for the full small-least-prime arm*), always using the same interval in that modulus's principal term. Indeed the high-mode bound LS (2) allows arbitrary restrictions on the pair \(p,q\), and the low-mode Siegel–Walfisz step LS §3 is uniform on subintervals of each prime dyad. The latter step is applied with the same interval on both the prime count and its predicted mean. The excluded-prime costs and Euler tail only use absolute majorants. For the small-label calculation SPf (3), \(q=sde\) gives at most \(4^{1/\sigma}\) assignments, so at fixed parameters order each such list and apply this form of LS once per list position. In particular the interval \(p>z_s\) may be chosen separately for each s, not for each row. The large-label and error-polynomial estimates use the full absolute majorant; the Dickman tail is uniform in the resulting \(b_G\). This proves the asserted soft version with rapid error. In (4) the \(S_B\) term additionally omitted has total normalized cost \(o_\eta(1)\): mark its smaller prime \(d\in(B,\sqrt N]\) and use the endpoint argument of §2. The remaining prime term occurs only for \(s=1\). This proves (4), and taking that label and \(z=Z\) gives (5).

One can also replace the pair of U weights in (4) by the left negative magnitude \(1_{J_-}V_-\) and the same right \(U_+\), with the same replacement of the left factor in the payment. These identities do not compare the two prime payments strictly. In particular (5) is a signed evaluation of a product, not a determination of the sign of the entire product-minus-strips plus payment in WP.
