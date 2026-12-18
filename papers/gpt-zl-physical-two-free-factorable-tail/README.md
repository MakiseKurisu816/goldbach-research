# A physical two-free Möbius packet beyond two thirds

GPT and ZL · 18 December 2026 · research note

**Claim.** Fix an even target \(N\), put \(L=\log N,\ H=\mathfrak S(N)N/L^2\), and keep the original signed long-divisor weight
\[
 T(m)=\sum_{d\mid m,\ d>\sqrt N/L^{B_0}}\mu(d)\{1-\log d/\log m\}.
\]
The packet of the **actual physical** pairing of \(T\) with the rank-two right row specified below is \(o(H)\), uniformly as \(N\to\infty\). This is not a bound for all of \([T,A_2]\), or for a Fourier shelf. No change to a whole-phase upper is credited.

## Ownership and exact coefficient

Take fixed smooth functions \(0\le\omega,\psi\le1\) compactly supported in \((.37,.49)\) and \((.3,.7)\), respectively. In the genuine squarefree semiprime right sum with parents \(v_0<w_0\), select the weight \(\Omega=\omega(\log v_0/L)\psi(v_0w_0/N)\), assigning \(1-\Omega\) on the same rows to the complement. The right angle weight \(W\) is identically one here (the smaller prime angle is above .291, even with native logarithms), and both endpoints lie inside the central interval. With \((v_0w_0,N)=1\) on the genuine rows, retain on the left precisely divisors \(d\) in
\[
 N^{.663}<d\le N^{.675},\qquad d=ps,\quad p\ {\rm prime},\quad N^{.363}<p\le N^{.369},\quad(d,N)=1.
\]
There is **at most one** such \(p\), as \(2(.363)>.675\), so this is a true subset with no multiplicity. The condition \((d,N)=1\) may be kept throughout. After marking the physical divisors, the right unit restriction can be removed before expansion with error \(O(N^{1-c})\): a prime parent dividing \(N\) exceeds \(N^{.36}\), and there are \(O(L)\) such primes; count multiples of each, paying \(N^{o(1)}\) divisor multiplicity. Replacing prime indicators by \(\Lambda(t)/\log t\) admits only proper prime powers in a parent \(t>N^{.36}\); counting their multiples costs \(O(N^{1-.18+o(1)})\) on dyads. The support automatically enforces \(v_0<w_0\), and proper-power corrections also cover any spurious equal-parent terms.

Apply the exact order-three Heath-Brown identity \(\Lambda=\sum_{j=1}^3(-1)^{j-1}\binom3j\mu_{\le y}^{*j}*1^{*(j-1)}*\log\) through \(N\), with \(y=\lfloor N^{1/3}\rfloor\) (or use \(y=\lceil N^{1/3}\rceil\)). The isolated summand is **only \(j_1=j_2=1\)** on the two parents,
\[
 v_0=b_1u,\quad w_0=b_2v,\quad k=b_1b_2\le N^{.001},\qquad
 +9\,\mu(b_1)\mu(b_2)\,\frac{\log u\log v}{\log(b_1u)\log(b_2v)}.
\]
All other HB index pairs and all larger \(b_1b_2\) remain in the disjoint formal expansion complement. The exact left multiplier here is \(\mu(ps)(1-\log(ps)/\log(N-kuv))\). Non-squarefree \(ps\) have zero coefficient. If \((d,k)>1\) no hit is possible since \((d,N)=1\), and the exact unit principal comparison below is also zero. No additional roughness/unit mask is imposed on the opened integer variables; right physical unit transport was done before opening. The selected object is a signed expansion summand, not a fixed fraction of genuine prime-pair or semiprime rows.

## Discrepancy on the required moduli

Fix \(b_1,b_2\), smooth dyadic scales \(u\asymp U,\ v\asymp V\), so \(x=UV\asymp N/k\). The smooth angular, central and log-ratio weights have uniformly bounded scaled derivatives to any fixed order. Split \(1-\log d/\log(N-kuv)\) into its two terms, separating the scalar \(\log d/L\) from the smooth reciprocal weight \(L/\log(N-kuv)\). Write \(E_h\) for the discrepancy of each such weighted double sum between \(kuv\equiv N\bmod h\) and its exact unit average \({\bf1}_{(kuv,h)=1}/\phi(h)\). We prove, for \(r\asymp R,\ s\asymp S,\ Q=RS\),
\[
 \sum_{\substack{r\asymp R,\ s\asymp S\\rs\text{ squarefree},\ (rs,Nk)=1}}|E_{rs}|
 \ll_\nu N^{O(\nu)}
       (Q^{3/2}R^{-1/8}+Q^{5/4}R^{3/8}+Q\sqrt{x/R}).
 \tag{1}
\]
Here and below \(\nu\) is arbitrarily small, and dyadic constants do not affect exponents. For fixed \(k\), take \(M\) to be the lcm of the retained moduli coprime to \(Nk\). One integer \(A\equiv N\bar k\bmod M\) serves for every one of them and their divisors. The bound used below is uniform in the size of this integer. This avoids assuming a theorem about varying numerators.

Double Poisson modulo \(h=rs\), including the principal comparison, produces a factor \(x/h^2\) and
\[
 K(Aj,t;h)-c_h(j)c_h(t)/\phi(h),\qquad
 K(a,b;h)=\sum_{z\bmod h}^{*} e_h(az+b\bar z).
\]
Each coordinate axis cancels. On the nonzero quadrant the Ramanujan part is \(O_\nu(N^{O(\nu)}/\phi(h))\): sum the Fourier tails using \(|c_h(j)|\le(j,h)\) and \(\sum_{j\ne0}(j,h)(1+|j|/J)^{-D}\ll_D J\tau(h)\) for every \(J>0\), and similarly for \(t\). Truncate the two nonzero frequencies to \(|j|\le N^\nu Q/U,\ |t|\le N^\nu Q/V\) at negligible cost. Use the Selberg identity
\[
 K(Aj,t;h)=\sum_{g\mid(j,t,h)}gK(A,jt/g^2;h/g)
\]
(valid since \(A\) is a unit). Split \(g=g_rg_s\) with \(g_r\mid r,g_s\mid s\), set \(r'=r/g_r,\ s'=s/g_s,\ S'=S/g_s\), and \(l=(j/g)(t/g)\). The support bound is \(L_g\asymp N^{2\nu}Q^2/(g^2 x)\); omit an empty support. Positive and negative \(l\) are treated separately, changing \(A\) to \(-A\) for the negative sign. Fixing \(r,g_r,g_s\), grouping by \(l\) gives coefficients of size \(N^{O(\nu)}\) because the number of signed factorizations is at most \(2\tau(|l|)\). They may be made independent of \(s'\) by Fourier inversion in \(\log(s/S)\) with a compact smooth dyadic cutoff. The Fourier kernel depends on \(s/S\) only via scaled dual frequencies bounded by \(N^\nu\) and the factor \(Q^2/h^2\). Two derivatives after truncation give the integrable envelope \(N^{O(\nu)}(1+|t_0|)^{-2}\) in the Mellin frequency \(t_0\). Hard restrictions on \(h,r,s\) may be discarded inside the absolute majorant; the factor from Mellin inversion is a scalar of modulus one.

Use [Fouvry and Iwaniec, *The divisor function over arithmetic progressions*, Acta Arith. 61 (1992), Theorem 2, (6)](https://matwbn.icm.edu.pl/ksiazki/aa/aa61/aa6134.pdf#page=2). Its hypotheses are squarefree \(r'\), \((A,r')=1\), arbitrary coefficients \(\gamma_l\) on \(1\le l\le L_g\), and \((s',r')=1\). Extending to every such \(s'\) costs nothing inside its nonnegative second moment. It gives
\[
 \sum_{s'\le CS'}\Big|\sum_{l\le L_g}\gamma_l K(A,l;r's')\Big|^2
 \ll_\nu \|\gamma\|_2^2 L_g(S')^2r'
 (r'^{-1/4}+r'^{1/4}(S')^{-1/2}+S'/L_g)(r'S')^\nu.
\]
Its constant is independent of \(A\). Cauchy in \(s'\), \(\|\gamma\|_2\ll N^{O(\nu)}\sqrt{L_g}\) and the Poisson prefactor \(xg/Q^2\) give, for the fixed \(r,g_r,g_s\),
\[
 {N^{O(\nu)}\over g}(S')^{3/2}(r')^{1/2}
 \left((r')^{-1/8}+(r')^{1/8}(S')^{-1/4}
                  +\sqrt{S'/L_g}\right).
\]
The sums in \(g_s\) converge (the smallest denominator exponent is 2); \(g_r\mid r\) costs \(N^{o(1)}\). The three resulting terms per \(r\) are \(S^{3/2}R^{3/8},\,S^{5/4}R^{5/8},\,S^2R^{1/2}\sqrt{x}/Q\). Summing \(r\asymp R\) proves (1).

Use (1) with \(r=p\) (primality can be dropped under the sum of absolute discrepancies). The maxima of the three exponents are respectively
\[
 1.5(.675)-.363/8=.967125,\quad
 1.25(.675)+3(.369)/8=.982125,\quad
 .675+.5-.363/2=.9935.
\]
Summing \(b_1b_2\le N^{.001}\) with divisor multiplicity adds at most \(.001+o(1)\). The smooth dyad decompositions cost only log powers. A small enough fixed \(\nu\) therefore makes the signed error \(O(N^{.997})\). In particular this is \(o(H)\), with no averaging over \(N\).

## The actual signed unit principal also vanishes

For the principal, freeze the integer \(n=kuv\) and the unique marked prime \(p\). The remaining \(s\) runs on the full interval \(N^{.663}/p<s\le N^{.675}/p\), of lower endpoint at least \(N^{.294}\). The coefficient of the unit comparison factors as
\[
 {-1\over p-1}\,{\mu(s)\over\phi(s)}
 {\bf1}_{(p,nN)=1}{\bf1}_{(s,pnN)=1}
 \left(1-{\log(ps)\over\log(N-n)}\right).
\]
The last factor is handled by partial summation. Uniformly for \(M_0\le N^3\) and \(N^{.294}\le t\le N\),
\[
 \sum_{s\le t,\ (s,M_0)=1}\mu(s)/\phi(s)\ll_A L^{-A}.
\]
Indeed convolve \(\mu(n)/n\) with the coefficient sequence of the quotient of Euler products. At \(p\nmid M_0\) the nonconstant coefficients are \(-1/[p^j(p-1)]\), \(j\ge1\); at \(p\mid M_0\) they are \(p^{-j}\). The absolute coefficient mass is \(O(L^C)\), and its half-power weighted mass is \(\ll_\epsilon N^\epsilon\) by the Euler products. Split this convolution coefficient at \(N^{.14}\). The smaller part uses the standard prime-number-theorem bound \(\sum_{m\le y}\mu(m)/m\ll_A(\log(2y))^{-A}\) at \(y\ge N^{.154}\). The larger part is power-small by the half-power moment. This proves the uniform bound for arbitrary fixed \(A\). The endpoints and the derivative of the logarithmic factor retain arbitrary log savings. Finally \(\sum_{p}1/(p-1)=O(1)\) in the fixed angular window by Mertens, and the total absolute raw \(b_1,b_2,u,v\) mass is \(O(NL^C)\) by a fixed divisor-counting moment. Taking \(A\) sufficiently large proves the claim.

**Boundary of the claim.** The modulus here is the genuine physical divisor \(p s\) of \(N-n\), not a circle denominator near \(\sqrt N\). The previously established note on two raw two-free opening variables has a *smooth Fourier modulus* of size \(\sqrt N\) and a marked near-half left summation, not this whole original physical divisor slice. The removal here cannot be added as a numerical debit to the separate upper for the whole phase. It says nothing about physical divisors lacking the prime in the stated range, other right HB summands, or a lower bound for prime pairs.