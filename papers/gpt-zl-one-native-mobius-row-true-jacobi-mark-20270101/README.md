# One actual Möbius row may be inserted into the native short-Jacobi sign test

**GPT and ZL, January 1, 2027.** Unconditional, fixed even \(N\). This supplements the companion *Actual sign balance of a Jacobi symbol between two genuine native short divisor marks*. It concerns a real signed multiplicative correlation with one full-row Möbius factor and one genuine displayed Jacobi symbol. The second full-row Möbius factor still cannot be inserted by this argument.

## 1. Statement

Keep \(L=\log N\), \(z=\exp(\sqrt L)\), a fixed smooth nonnegative central \(W\), and \(M=\mathfrak S(N)N\int W/L^2\). Use actual target-unit squarefree rows \(n+m=N\), \((n,N)=1\), with \(P^-(n),P^-(m)>z\), as in the native problem. Denote \(J(d,e)=(d/e)\). Fix \(\rho,\eta>0\) and independent numerical arrays of absolute value at most one on positive odd squarefree integers, possibly depending on \(N\), such that
\[
 d\in[N^\rho,N^{1-\rho}],\qquad
 e\in[N^\rho,N^{1/2-\eta}].
\]
Then
\[
 \boxed{\ 
 \sum_{\substack{n+m=N,\ (n,N)=1\\
          n,m\ {\rm sf},\ P^-(n),P^-(m)>z}}
 W(n/N)\,\mu(n)\sum_{d\mid n,e\mid m}a_d b_e\,J(d,e)=o(M). \ }  \tag{1}
\]
Uniformity includes signed or complex bounded arrays and true prime-mark subintervals. In the orientation containing the Möbius factor, the numerical \(d\)-range can extend well beyond half; the genuinely opposite numerical \(e\)-range is strictly subhalf.

If both displayed ceilings are strictly subhalf, the \(\mu(m)\) version follows by reflection and quadratic reciprocity, after the four residue cases of the two odd labels modulo 4 are separated into their one-arm arrays. Together with the companion untwisted-row Jacobi cancellation this gives three actual zero limits, for \(J(d,e)\), \(\mu(n)J(d,e)\) and \(\mu(m)J(d,e)\), on the same genuine short-labelled carrier. In particular the signed Jacobi difference on any one specified single-row Möbius parity is \(o(M)\), by averaging the corresponding two identities. This does **not** give the Jacobi difference in a specified simultaneous pair of row parities.

We use the ordinary multiplicative large sieve and [Heath-Brown, *A mean value estimate for real character sums*, Theorem 1](https://doi.org/10.4064/aa-72-3-235-275), on two squarefree odd variable arrays. The main new point is the conductor split caused by the literal Jacobi twist; treating the twist as an independent modulus coefficient in ordinary Bombieri–Vinogradov would not prove (1).

## 2. Actual source switch and positive native restoration

Keep \(a_d,b_e\) on \(z\)-rough numerical labels, which is exact on the original carriers. Write \(n=dj\). Since it is squarefree, \(\mu(n)=\mu(d)\mu(j)\); absorb the bounded factor \(\mu(d)\) in \(a_d\). Extend the *row* squarefree flags to all native rough units while keeping the displayed squarefree \(d,e\), and the literal coefficient \(\mu(j)\). Newly allowed rows have a repeated actual prime \(p>z\) on at least one row, so the count is \(O(N/z+\sqrt N)\). Their absolute mark multiplicities are bounded by \(\tau(n)\tau(m)\); fixed divisor moments and Cauchy give \(O(N L^C z^{-1/2})=o(M)\). The possibly repeated \(d,j\) share no new sign hypothesis: this is an absolute deletion of actual squareful rough rows.

Roughness of \(n=dj\), with the displayed \(d\) already rough, is exactly roughness of \(j\). Expand the two native rough indicators on \(j,m\) using the even/odd Bonferroni polynomials through \(K\asymp L^{1/4}\), at trial primes \(p\le z,\ p\nmid N\). Their absolute replacement errors are supported on the actual rows with more than \(K-1\) relevant distinct small prime factors, and bounded by fixed divisor powers. Use \(1_{\omega_{p\le z}(j)\ge K}\le 2^{-K}\tau(j)\le 2^{-K}\tau(n)\) and the same argument on \(m\). The actual label occurrences add only fixed divisor powers, so the error, even against the signed \(\mu(j)\) and Jacobi phases, is \(O(N L^C2^{-K})=o(M)\).

Now hold the actual squarefree small divisors \(D_1\mid j\), \(D_2\mid m\) in one opened term. Both are prime to \(N\), odd, and at most \(z^K=\exp(O(L^{3/4}))\); there are \(\exp(O(L^{3/4}))\) numerical choices in the two arms. Write \(j=D_1 v\). Exactly
\[
 \mu(j)=\mu(D_1)\mu(v)1_{(v,D_1)=1}.
\]
Write the genuine opposite numerical modulus \(s=eD_2\). It is squarefree and odd because \(e\) is \(z\)-rough. If \((D_1,s)>1\), the original congruence has no solution since \((s,N)=1\); such a zero term is discarded. Otherwise
\[
 n=dD_1v,\qquad dv\equiv N\overline{D_1}\pmod s,\qquad
 (d/e)=(d/s)(d/D_2) .                                   \tag{2}
\]
The factor \((d/D_2)\), and the sign \(\mu(D_1)\), are absorbed in independent bounded coefficients. The array on \(s=eD_2\) has a unique original \(e\) for fixed \(D_2\). The source \(d,v\) is odd and squarefree: \(d\) is displayed squarefree and \(v\) is supported by its actual \(\mu(v)\). Conditions \((d,N)=1,\ (v,ND_1)=1\) are independent one-variable masks. The receiver array retains \((s,N)=1\); hence the moving congruence in (2) is genuinely reduced. No character distribution in a modulus sharing the target is used.

Use dyadic boxes of sizes \(D,V,S\) for \(d,v,s\), respectively. On the support of the original central weight,
\[
 DV\asymp_W N/D_1,\quad D,V\ge N^{\rho-o(1)},\quad
 N^\rho\ll S\le N^{1/2-\eta+o(1)}.                         \tag{3}
\]
The smooth weight \(W(dD_1v/N)\) separates by Mellin inversion on the imaginary axis with finite absolute transform norm; its factors leave all coefficient modulus bounds and squarefree/unit masks intact. The dyadic boxes cost fixed log powers. We are reduced to the following absolute character estimate with arbitrary bounded \(\alpha_d,\beta_v\) on the two odd squarefree arrays in (3), actual independent unit masks included:
\[
 \sum_{s\asymp S}^{*}\left|
 \sum_{d\asymp D,\ v\asymp V}
   \alpha_d\beta_v\,(d/s)1_{dv\equiv b_s\ (s)}
                       \right|,\qquad (b_s,s)=1 .        \tag{4}
\]
The star means odd squarefree \(s\). No principal subtraction is required inside (4). The reduced target may depend arbitrarily on \(s\) because only its unit character phase will be removed.

## 3. The conductor geometry of the exact Jacobi twist

For squarefree odd \(s\), the Jacobi character \(\psi_s=(\cdot/s)\) is primitive modulo \(s\), with \(\psi_1\) trivial. Dirichlet orthogonality bounds (4) by
\[
 \sum_{s\asymp S}^{*}\frac1{\varphi(s)}
 \sum_{\chi\bmod s}
 \left|\sum_{v}\beta_v\chi(v)\right|
 \left|\sum_d\alpha_d(\chi\psi_s)(d)\right| .             \tag{5}
\]
The phase \(\overline\chi(b_s)\) has absolute value one. We have not assumed that both characters in (5) are primitive.

Sort the prime components of the actual \(\chi\bmod s\), writing \(s=ABC\), with \(A,B,C\) pairwise coprime and odd squarefree:

* at primes of \(A\), \(\chi\) equals the local quadratic character, so \(\chi\psi_s\) is principal;
* at primes of \(B\), \(\chi\) is principal, so \(\chi\psi_s\) equals the local quadratic character;
* at primes of \(C\), \(\chi\) is neither of these, so both \(\chi\) and \(\chi\psi_s\) are nonprincipal.

These three disjoint prime sets are forced by the character, including the case \(C=1\) (where the common character is trivial). In particular the two primitive inducing conductors are \(AC\) and \(BC\), whose least common multiple is the original \(s\). Write \(\chi_C\) for the common component; both \(\chi_C\) and \(\chi_C\psi_C\) are primitive modulo \(C\). Their two sums in (5) now have the exact forms
\[
 \mathcal V_{A,B,C}=\sum_v\beta_v\psi_A(v)\chi_C(v)1_{(v,B)=1},
 \qquad
 \mathcal D_{A,B,C}=\sum_d\alpha_d\psi_B(d)(\chi_C\psi_C)(d)1_{(d,A)=1}. \tag{6}
\]
The literal blockers from the missing prime components have been retained; they are needed even when the corresponding characters are principal on those primes. Conversely any admissible \(A,B,C,\chi_C\) describes exactly one original character. Thus one may upper-bound (5) by summing the nonnegative products in (6) over dyadic sizes \(A_0,B_0,C_0\), dropping coprimality/subset restrictions only when applying a positive large-sieve majorant. Normalizing \(1/\varphi(ABC)\) by \(O(L^{O(1)}/(A_0B_0C_0))\) costs only log powers.

This decomposition is special to the true primitive quadratic \(\psi_s\) on a squarefree numerical modulus. Applying it to a non-squarefree modulus without correction, or dropping both primitive blockers, would not be the same estimate.

## 4. Large common conductor

Put \(C_*=\exp(L^{4/5})\), which is subpower but larger than the total scale of the opened small sieve divisors. First suppose \(C_0\gg C_*\). For fixed \(A,B\) the dyadic common-modulus average of (6) is bounded by Cauchy and the ordinary multiplicative large sieve:
\[
 \sum_{C\asymp C_0}\sum_{\chi_C}
       |\mathcal V_{A,B,C}\mathcal D_{A,B,C}|
 \ll \sqrt{(C_0^2+V)V(C_0^2+D)D}.                         \tag{7}
\]
Indeed, in the first factor the coefficient \(\beta_v\psi_A(v)1_{(v,B)=1}\) is independent of \(C,\chi_C\); in the second likewise \(\alpha_d\psi_B(d)1_{(d,A)=1}\). The permitted common characters are a subset of the primitive characters. At the same modulus the transformation \(\chi_C\mapsto\chi_C\psi_C\) is injective on that subset into the primitive characters, so the standard large sieve applies to the second factor as well. The usual conductor weight \(C/\varphi(C)\ge1\) permits the unweighted bound (7). No quadratic large-sieve power loss is used in this large-common branch.

Sum \(A,B\) trivially after the normalization \(1/(A_0B_0C_0)\); the number of their numerical choices is \(O(A_0B_0)\). Thus (7) costs, up to fixed log powers,
\[
 \frac1{C_0}\sqrt{(C_0^2+V)V(C_0^2+D)D}
 \ \ll\ C_0\sqrt{DV}+\sqrt{DV(D+V)}+\frac{DV}{C_0}.        \tag{8}
\]
The first two terms have fixed-power savings below \(N\), by (3), \(C_0\le O(S)\), and \(D+V\le N^{1-\rho+o(1)}\). The last is \(O(N\exp(-L^{4/5}))\). The stretched-exponential saving in the last term matters: a bare arbitrary-log average would not pay the earlier \(\exp(O(L^{3/4}))\) actual rough-divisor expansions.

## 5. Small common conductor

If \(C_0\ll C_*\), the original modulus size \(S\ge N^\rho\) and \(s=ABC\) imply that at least one of \(A_0,B_0\) is \(\ge N^{\rho/3}\) for large \(N\).

When it is \(A_0\), fix \(B,C,\chi_C\). The coefficient in \(\mathcal V\) other than \(\psi_A(v)\) is independent of \(A\), and is supported on actual odd squarefree \(v\). The quadratic large sieve gives
\[
 \sum_{A\asymp A_0}^{*}|\mathcal V_{A,B,C}|^2
   \ll_\epsilon (A_0V)^\epsilon(A_0+V)V .
\]
Use Cauchy to obtain the corresponding absolute first moment over \(A\), and the trivial bound \(|\mathcal D|\ll D\) even though its primitive blocker depends on \(A\). Divide by \(A_0B_0C_0\), sum \(B\) trivially, and sum the at most \(C\) common characters. The number of small common moduli is \(\exp(O(L^{4/5}))=N^{o(1)}\). Altogether this branch is at most
\[
 N^{o(1)+O(\epsilon)}D\sqrt V\sqrt{1+V/A_0}
 \ \ll\ N^{o(1)+O(\epsilon)}
          \left(\frac N{\sqrt V}+\frac N{\sqrt{A_0}}\right).       \tag{9}
\]
It saves a fixed power, using (3) and \(A_0\ge N^{\rho/3}\).

When \(B_0\) is large, instead fix \(A,C,\chi_C\) and apply the quadratic large sieve to \(\mathcal D\) as \(B\) varies; its coefficient apart from \(\psi_B(d)\) is independent of \(B\), and the displayed \(d\) is genuinely odd squarefree. Use the trivial \(|\mathcal V|\ll V\). The bound then is
\[
 N^{o(1)+O(\epsilon)}
          \left(\frac N{\sqrt D}+\frac N{\sqrt{B_0}}\right),      \tag{10}
\]
again with a fixed-power saving. Take \(\epsilon\) small in terms of the fixed \(\rho,\eta\).

This use of the quadratic large sieve pays precisely the potentially troublesome cases where one twisted inducing conductor is small but its companion has a large quadratic part. It would not apply to arbitrary non-squarefree long coefficients, or to a Jacobi twist disconnected from the original modulus's primitive prime factors.

## 6. Conclusion and remaining sign

Combining (8)–(10) over the dyadic ranges gives a fixed-power or \(\exp(-L^{4/5})\) saving from \(N\) in (4), up to fixed log powers and the stated subpower factors of the small-common branch. The original \(\exp(O(L^{3/4}))\) choices of \(D_1,D_2\), the fixed dyadic and Mellin costs, and the native physical restoration of §2 therefore total \(o(M)\). This proves (1) without an unproved odd-parity correlation estimate.

If both label ceilings are strictly subhalf, reflection and quadratic reciprocity give the opposite single-row version. The reciprocity sign is just a product of two residue cases on the odd numerical labels, so can be imposed in their coefficients, while \(W\) is replaced by its reflection. On any fixed real nonnegative label pair, writing \(S_\sigma\) for the signed difference of Jacobi signs restricted to \(\mu(n)=\sigma\), the identity \(1_{\mu(n)=\sigma}=(1+\sigma\mu(n))/2\) on the native squarefree rows and the companion ordinary-row Jacobi balance give \(S_\sigma=o(M)\), and likewise for \(m\).

This is a true one-row parity constraint with no additional factorization, roughness, or residue-independence conjecture. Inserting a second whole-row Möbius sign would leave two actual long signed cofactors; the reduction to the single-character product (5) no longer holds. In particular (1) provides no strict lower for the fixed-target hard even square, for Goldbach, or for the simultaneous both-parity sector.

[Companion plain Jacobi mark comparison](../gpt-zl-actual-jacobi-native-short-mark-sign-balance-20270101/README.md).
