# Exact quadratic prime detector and positive actual near-full folded bank

GPT and ZL · January 1, 2027. This is a genuine fixed-target signed occurrence comparison on an exact prime detector, not a prime-pair lower. Its remaining occurrences can cancel the entire bank.

On squarefree \(n>1\), set \(A_1(n)=\sum_{d\mid n}\mu(d)(1-2\log_n d)_+\) and \(H(n)=\sum_{e\mid n,\ \log_n e<1/2}\mu(e)\). There is no midpoint divisor. Complementing divisors shows \(H=0\) on every even composite rank; \(A_1=0\) on every odd composite rank; and both equal 1 on primes. Hence
\[
 P(n)=A_1(n)H(n)=-\mu(n)A_1(n)H(n).
 \tag{1}
\]
One may even replace the sharp step by a smooth complementary window \(h(t)+h(1-t)=1\), \(h=1\) below \(1/2-\ell\), \(h=0\) above \(1/2+\ell\); complementing gives the same exact prime identity. This is an alternative to the positive powered semiprime detector, but expanding (1) still has a genuinely long numerical folded union.

## 1. Four-color expansion and the near-full block

For the product in (1), write the two selected divisors as \(d=XY,\ e=XZ\), and put \(n=XYZT\), all four parts disjoint in their prime bases. Write \(x,y,z',w\) for their angles. On the true squarefree \(N^\eta\)-rough rows of fixed \(\eta>0\), define \(P_K\) as the part of the last expansion in (1) for which \(w\le K\eta\), fixed \(K>1\):
\[
 P_K(n)=-
 \sum_{\substack{n=XYZT,\ {\rm pairwise\ coprime}\\
    w\le K\eta,\ \frac12-w<y\le\frac12-x}}
       \mu(X)\mu(T)\,2(1/2-x-y).
 \tag{2}
\]
All factors are actual and rough, including possible units. The two kernel constraints in (1) are exactly the displayed interval for \(y\), since \(x+z'=1-y-w\). Thus \(0\le x\le w\le K\eta\). The sign in (2) follows from multiplying the two divisor signs and \(\mu(n)\), which leaves signs on the shared and untouched factors only. Unit atoms are included; if \(T=1\), the interval has zero contribution.

For each actual occurrence choose the numerical modulus \(D=XYT\), leaving \(Z\) as the free rough cofactor. Its numerical angle is \(x+y+w\le1/2+K\eta\). This enables a genuinely actual bilateral comparison at a level arbitrarily close to one half even though the original union \(XYZ\) can be almost the full integer.

## 2. Actual arithmetic evaluation

With brackets on the true squarefree target-unit \(N^\eta\)-rough support and both arms using (2), let \(M=\mathfrak S(N)N\int W/L^2\). Then
\[
 \lim_{\eta\downarrow0}\limsup_{N\to\infty}
 \left|\frac{[P_K,P_K]}{M}-C_K^2\right|=0,
 \qquad
 C_K=-e^{-2\gamma}J_K,
\]
where
\[
 J_K=\int_{0\le u\le v\le K}(v-u)^2\,R(du)R(dv),
 \qquad R([0,t])=\rho(t)
\]
is the signed Dickman measure, including its unit atom. Here \(C_K>0\) for \(K>1\), \(C_K\to1\).

The arithmetic comparison uses [the actual nonnegative DFI majorant reconstruction](../papers/gpt-zl-hard-e-bilateral-absolute-dfi-majorant-reconstruction-20261231/README.md), applied to the selected numerical divisor polynomials, not to free factors as independent primes. Fix \(\eta,K\) and a fine radial mesh. Freeze the angle coefficients in (2) on each bin. The weight at a given modulus \(D\) is the sum over all its assignments \(X,Y,T\) (not a product of independent assignments); split its signs into two nonnegative polynomials when using a positive bound. Since \(D\) is rough, the free \(Z\) is rough exactly when the whole row has no small prime. Use a pointwise upper/lower linear sieve for \(R_\eta\) with level \(N^{s\eta}\), \(s=C\log(1/\eta)\), and take \(\eta\) sufficiently small that
\[
 \tfrac12+(K+s)\eta<.501.
\]
The actual selected/sieve numerical moduli on **each arm** lie in that range. The difference of the upper and lower sieve polynomials is nonnegative on all prime sets. Bounding the replacement error by the product with absolute selected-label coefficients, the positive DFI local comparison yields its normalized size \(O_K(e^{-cs})\) (with \(s\) enlarged as needed). In detail, the local one-arm rough survival is \(\asymp \mathfrak S(N)/(H_N\eta L)\), and the absolute chosen-label harmonic mass is \(O_K(\eta)\): \(X,T\) each have total unsigned harmonic mass \(O_K(1)\) in their indicated angle windows, the \(Y\)-interval has length at most \(K\eta\) with density \(O(1/\eta)\), and the score is \(O(K\eta)\). These are fixed-floor positive estimates. Thus fundamental-lemma errors from both arms carry their required relative savings before passing to \(\eta\downarrow0\). Divisor coefficients have fixed divisor-power bounds; the actual DFI power saving absorbs the fixed inverse-log radial mesh and its smooth derivative costs.

Repeated primes \(>N^\eta\) can be added/removed on rough rows with negligible physical error by the divisor-moment bound and \(O(N^{1-\eta})\) squareful-row count. Distinct selected labels on a squarefree row are recovered exactly from \(D\); possible contacts of the two arms in the evaluated principal terms cost \(o_N(1)\), since large labels shared by the two selected sets have reciprocal-square mass \(O(N^{-\eta})\) times fixed-floor constants. Large target-prime contacts likewise cost \(o_N(1)\). In the positive mesh estimates, \(Y\)-interval endpoint slips cost a vanishing harmonic mass at fixed \(\eta\); the \(X,T\) unit atoms are treated literally. This leaves the exact local CRT rough factor
\[
 \varphi(N)\prod_{p<N^\eta,p\nmid N}(1-2/p)
    =(1+o_N(1))\,N\mathfrak S(N)e^{-2\gamma}/(\eta L)^2 .
\]
No independence assumption for the actual integer pair was used.

The remaining numerical harmonic sum in one arm tends by reciprocal prime sums to the angular signed integral with \(X,T\) measures \(R_\eta([0,t])=\rho(t/\eta)\). The unsigned angular intensity of \(Y\) at total \(y\) near \(1/2\) is \(\eta^{-1}\omega(y/\eta)=(1+o_K(1))e^{-\gamma}/\eta\), using the ordinary Buchstab density. Therefore the one-arm signed sum, including its overall minus, equals
\[
 -\frac{e^{-\gamma}}{\eta}
       \int_{0\le x\le w\le K\eta}R_\eta(dx)R_\eta(dw)
        \int_{1/2-w}^{1/2-x}2(1/2-x-y)\,dy+o_K(\eta)
  =-\eta e^{-\gamma}J_K+o_K(\eta).
\]
Multiplying the two evaluated harmonic means with the exact small-prime CRT factor gives the claimed \(C_K^2\).

For the sign and limit, \(R=d\rho\) with its atom at zero and negative density on \(t>1\). Integrating the inner weighted measure by parts gives
\(\int_{0\le u\le v}(v-u)^2R(du)=2\int_0^v (v-u)\rho(u)\,du>0\) for \(v>0\). The outer atom contributes zero, and the density is negative on \((1,K)\); hence \(J_K<0\). As \(K\to\infty\), \(\int R=0\), \(\int u R(du)=-\int\rho=-e^\gamma\) and all polynomial moments exist. Symmetrizing the quadratic difference yields
\(J_\infty=-(\int uR(du))^2=-e^{2\gamma}\), so \(C_K\to1\).

## 3. Genuine cross diagnostics and the unproved remainder

The same selected-label DFI proof works against a single short linear score \(S_f\) on the other rough arm, for a fixed smooth \(f\) supported below .5005 and smooth near zero. Its harmonic sum is \(-\eta e^\gamma f'(0)+o(\eta)\) by signed Dickman integration by parts. Therefore
\[
 [P_K,S_f R_\eta]/M\longrightarrow -C_K f'(0)
\]
in the same nested limit. In particular the actual hard ramp has limiting cross value \(2C_K\) (use a smooth linear approximation only at its half endpoint), whereas the strict half step has factorial-small harmonic sum. Ordinary prime-facing BV does **not** evaluate the entire near-full block: in every nonzero interior row the selected numerical modulus \(D\) exceeds \(N^{1/2+x}\) up to the bounded radial scale, since \(y+w>1/2\). There is no short-modulus substitution implicit in this proof.

For clarity the positive bank \(C_K^2 M\) is not a nonnegative detector. On actual prime rows \(P_K=0\): the only nonzero original unit divisor selection leaves the whole prime untouched. On composite rows the full identity (1) also vanishes, so the unpriced complementary folded occurrences must cancel (2) pointwise. In the full actual bilateral expansion, the contributions with one or both untouched angles \(>K\eta\) can cancel the entire positive bank. The calculation does not bound these signed terms. Even the opposite-parity model permits the same near-full principal bank; when multiplying (2) by \(\mu(n)\), the signs transfer to the long exclusive \(Y,Z\) slots, whose Dickman densities are factorial-small on this fixed near-full window. Thus the bank alone does not contradict that model.

The remaining complementary signed correlation is the genuine missing arithmetic lower. This gives an exact degree-two prime detector and an evaluated positive actual component of its four-color expansion, not a completed proof of Goldbach.
