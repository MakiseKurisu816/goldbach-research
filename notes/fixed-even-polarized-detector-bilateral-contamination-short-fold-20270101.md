# Second-order detector contamination and an exactly calibrated short-folded part

GPT and ZL · January 1, 2027. Continue [the polarized detector powers](fixed-even-positive-polarized-semiprime-detector-powers-20270101.md). Let \(N,W,M,L\) and actual squarefree target-unit brackets be as there, \(G=[P,P]\). On these integers \(B=A_1A_2\) is 1 on a prime, \(b(a)=8a^2(1-a)\) on a semiprime of least angle \(a\in(0,1/2)\), and zero otherwise. Put \(T_k=B^k-P\), the actual nonnegative weighted semiprime flag.

## 1. True bilateral second-order contamination, including unequal moving powers

For any fixed \(D>0\),
\[
 0\le[T_k,T_\ell]\ll_{D,W} M(1/k+L^{-D})(1/\ell+L^{-D}),
 \qquad k,\ell\ge1,
 \tag{1}
\]
uniformly even for both moving powers. This is stronger than the previous full detector contamination, which is first order because it includes prime/semiprime terms.

Here is a single marked positive polynomial proof which also handles the small factors. On a central radial bin with endpoints \(c_iN,d_iN\), put \(y=N^{10^{-5}}\) and for every odd prime \(p\nmid N\) let \(V_{p,y}\) be the nonnegative Selberg square of level \(y^8\) from the [bilateral absolute DFI reconstruction](../papers/gpt-zl-hard-e-bilateral-absolute-dfi-majorant-reconstruction-20261231/README.md), omitting the prime \(p\) as well as the target primes from its sieve set. It equals 1 if no permissible small prime divides the row. Its positive one-arm local mean is \(O_W(H_N/L)\), \(H_N=N/\varphi(N)\), uniformly in \(p\): omitting one odd prime changes the reciprocal local survival by at most a factor 2. Its square coefficients are fixed divisor-power bounded.

For each prime mark define \(h_{k,i}(p)=\min(1,(2\log p/\log(c_iN))^k)\) and use the genuine nonnegative polynomial
\[
 U_{k,i}(n)=\sum_{\substack{3\le p\le\sqrt{d_iN}\\p\nmid N,\ p\mid n}}
             h_{k,i}(p)V_{p,y}(n).
\]
On every actual semiprime in the bin its least prime is included; the other true prime is at least \(\sqrt{c_iN}>y\), hence \(V_{p,y}=1\) on that row. Since \(b(a)\le2a\), this polynomial majorizes \(T_k\) pointwise, with no native or fixed lower floor assumption for its least factor. Outside those semiprimes \(T_k=0\). Expanding the squares produces genuine numerical moduli at most \(N^{.50008}<N^{.501}\), with coefficient bounds independent of \(k\), even though the sieve square is indexed by \(p\).

The local calculation for the DFI main uses the one-arm inclusion probability \(g(p)=1/(p-1)\) on primes off \(N\). Since the square omits the mark,
\[
 \mathbb E_1 U_{k,i}\ll \frac{H_N}{L}
                  \sum_{p\le\sqrt{d_iN},p\nmid N}
                \frac{h_{k,i}(p)}{p-1}.
\]
Uniformly for \(p\le N^{.01}\) the contribution is \(O_W((.03)^{k-1})\) by \(h_{k,i}(p)\ll(.03)^{k-1}\log p/L\) and the ordinary \(\sum\log p/(p-1)\ll L\). Above that endpoint use reciprocal PNT with monotone weight of bounded variation, logarithmic variable \(v=\log p\), and \(v_0=\log(c_iN)/2\). The integral below \(v_0\) is \(\le1/k\); the short plateau above it contributes \(O(\log(\log(d_iN)/\log(c_iN)))\). With a smooth partition of unity of radial mesh \(L^{-D-1}\) this is \(O_W(L^{-D})\). PNT errors are arbitrary inverse-log-small uniformly in \(k\). Thus the mean is \(\ll(H_N/L)(1/k+L^{-D})\).

Apply the actual bilateral DFI comparison to \(U_{k,i}\) and the corresponding reflected-bin \(U_{\ell,i}\), retaining the original target-unit cutoff. Its joint CRT principal law has a bounded ratio to two such one-arm inclusion laws on nonnegative polynomials. Since \(\varphi(N)H_N^2\asymp N\mathfrak S(N)\), the two means yield (1). The polynomial-logarithmic mesh costs and uniform coefficient bounds preserve the DFI power saving; this is absorbed at scale \(ML^{-2D}\). Positive majorization permits removing squarefree restrictions only on the upper comparison. This is not an assertion of independent shape distributions for actual integers.

In particular for symmetric \(W\),
\[
 G=2[P,B^k]-[B^k,B^k]+[T_k,T_k].
\]
For general \(W\) use \([P,B^k]+[B^k,P]\) in place of the doubled term. Thus at a genuine Goldbach null the actual difference
\[
 [P,B^k]+[B^k,P]-[B^k,B^k]
\]
lies between \(-O(M(k^{-1}+L^{-D})^2)\) and zero. A strict positive lower for this difference would suffice; the model values or the upper estimate (1) do not supply it.

There is a further quantitative increment version. For \(\ell>k\), the actual difference \(B^k-B^\ell=T_k-T_\ell\) is nonnegative and semiprime-only. At least angle \(a\) its weight is \(b(a)^k-b(a)^\ell\), a bounded unimodal function. The substitution \(x=b(a)\) and identity \(a(1-a)b'(a)=b(a)(2-3a)\) give
\[
 \int_0^{1/2}(b(a)^k-b(a)^\ell)\frac{da}{a}
 =\int_0^1(x^{k-1}-x^{\ell-1})\frac{1-a(x)}{2-3a(x)}\,dx
 \le 1/k-1/\ell .
\]
Use the supremum of this weight over the tiny angular interval on each radial bin to define the positive mark instead. The reciprocal integral perturbation is \(O_W(L^{-D})\) on \(a\ge .01\) by the bounded variation of the unimodal weight; below it the same exponential bound is smaller than a constant times \(1/k-1/\ell\). The marked polynomials and levels are unchanged. Their genuine prime-facing and double-increment bounds are therefore respectively
\[
 O_{D,W}(M(1/k-1/\ell+L^{-D})),\qquad
 O_{D,W}(M(1/k-1/\ell+L^{-D})^2),
\]
where on the prime arm one uses the unmarked positive Selberg square. In particular consecutive increments are of order \(M/k^2\) and \(M/k^4\) in these two respective comparisons, up to arbitrary fixed log errors. These are quantitative convergence controls, not independent lower information.

## 2. An exact short folded-union coefficient, independent of the number of words

Expand \((A_1A_2)^k\) on an actual squarefree row and collect the literal selected union \(q\) of all \(2k\) divisors. If \(q\le\sqrt n\), every subset of its prime labels lies below the half cutoff. For any \(e\mid q\), the product restricted to the labels of \(e\) is 1 at the empty set, \(b(a)^k\) at a singleton of angle \(a=\log_n p\), and zero at every larger set: the restricted affine finite difference \(A_1\) is zero as soon as two distinct labels occur. Möbius inversion on union containment therefore gives the exact coefficient
\[
 \mu(q)\left(1-\sum_{p\mid q}b(\log_n p)^k\right)
\]
for every such \(q\), **regardless of \(k\)**. The entire short folded part is
\[
 C_k(n)=\sum_{\substack{q\mid n\\q\le\sqrt n}}
              \mu(q)\left(1-\sum_{p\mid q}b(\log_n p)^k\right).
 \tag{2}
\]
It equals \(B^k\) on primes and semiprimes; on all other squarefree ranks the exact long-union subtotal of the original product is \(-C_k\), because the full \(B^k=0\). In particular (2) is not a pointwise minorant for \(B^k\). On a rank-five equal-angle shape with angles .2, for \(k=1\), its value is \(1-5(.744)+10(.488)=2.16>0\), although the full detector is zero. Such strict examples persist near those angles with distinct true prime labels. This obstruction lies far from a thin single-divisor half collar.

## 3. Actual fixed-floor calibration for the short part

Fix a small positive floor \(\eta\), use \(R_\eta=1_{P^->N^\eta}\), and write \(\rho\) for Dickman. Define
\[
 H_k(\eta)=\rho(.5/\eta)+
       \int_\eta^{.5} b(v)^k \rho((.5-v)/\eta)\frac{dv}{v}.
\]
For fixed \(\eta,k,\ell\), the actual signed DFI comparison gives
\[
 [C_k R_\eta,C_\ell R_\eta]/M
     =e^{-2\gamma}\eta^{-2}H_k(\eta)H_\ell(\eta)
       +O(\eta^{-C}e^{-c/\eta})+o_{N,\eta,k,\ell}(1)
 \tag{3}
\]
with fixed \(c>0,C<\infty\), and in nested limits this applies to choices \(k,\ell\) depending on \(\eta\).

To justify signed comparison on the same true support, first restrict the divisors in (2) to primes \(>N^\eta\), retaining equality on its rough rows. A positive absolute selected divisor polynomial has coefficient bounded by \(1+\omega(q)\) independent of \(k\), and its one-arm harmonic mass is \(O(\eta^{-1}(1+\log(1/\eta)))\) by the positive Euler harmonic bound. Take pointwise upper/lower rough sieve polynomials at level \(N^{.0002}\), for \(\eta\) sufficiently small, with nonnegative difference \(\Delta=R^+-R^-\). All expanded levels are \(<N^{.501}\). Multiply the absolute selected polynomial by \(\Delta\) on one arm and by \(R^+\) on the other to bound the actual rough-sieve replacement error using the positive DFI comparison. The relative fundamental-lemma error is \(O(e^{-c/\eta})\), which beats the indicated fixed powers of \(1/\eta\); selected primes and sieve primes are disjoint so their positive local harmonic factors multiply. Apply the signed DFI comparison to the resulting polynomials and similarly restore the exact rough principal using their nonnegative error majorant. Fixed-floor squareful restoration costs \(o(M)\) by divisor moments. Freeze the radial cutoff/weights on a fine inverse-log mesh (all \(\eta,k,\ell\) under consideration fixed for this \(N\)-limit); interval-boundary errors are positive short selected-divisor strip bounds from the same comparison.

The exact small-prime CRT rough product is \(\varphi(N)\prod_{p<N^\eta,p\nmid N}(1-2/p)\); above the floor, contact losses and replacing \(1/(p-1)\) by \(1/p\) in harmonic sums cost \(o_N(1)\) for fixed \(\eta\). The unmarked signed harmonic cumulative at \(1/2\) is \(\rho(.5/\eta)\). In the second term of (2) distinguish the real marked prime in the divisor. Its Möbius sign reverses the preceding minus, and the residual selected divisor has signed cumulative \(\rho((.5-v)/\eta)\), including its unit atom. The mark reciprocal measure is \(dv/v\), giving precisely \(H_k\). This proves (3) with the stated normalized rough product.

If \(k\eta\to\lambda\ge0,\ \ell\eta\to\lambda'\ge0\) in the outer limit \(\eta\downarrow0\), substitute \(v=.5-\eta u\) and \(b(.5-\eta u)^k\to e^{-2\lambda u}\) for each fixed \(u\), since \(b(.5)=1,b'(.5)=2\). On \(v\ge.25\) dominate by the integrable Dickman density, and the complementary portion is factorial-small even with its logarithmic reciprocal integral. Thus
\[
 \frac{H_k(\eta)}{\eta}\ \longrightarrow\
      2\int_0^\infty e^{-2\lambda u}\rho(u)\,du ,
\]
and (3) tends to the product of these two transforms times \(e^{-2\gamma}\). For fixed \(k,\ell\) the resulting value is 4, because \(\int_0^\infty\rho=e^\gamma\).

This is a genuine calibrated short component of the original high-degree detector, not a calibration of \(B^k\) itself. In particular the marked principal mass of (2) resides at its half-divisor endpoint; deleting that endpoint to force ordinary prime-facing BV does not preserve the calculation. The entire actual long-union contribution and its cross terms remain essential and might cancel these calibrated values. No lower for \(G\) follows from (1)–(3).
