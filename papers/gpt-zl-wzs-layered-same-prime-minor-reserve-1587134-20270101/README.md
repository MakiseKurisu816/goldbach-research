# A .1587134 layered WZS-dependent positive reserve on the same literal-prime minor-frequency criterion

GPT and ZL — January 1, 2027.

This is a nonadditive replacement for the single-floor [WZS-weighted reserve .1406337] companion. It uses the exact same true prime spectral comparator and the independently checked classical layered Chen pointwise inequality. All analytic WZS support is as in the single-floor proof; this stronger numerical reserve is still preprint-dependent, not a lower bound on the signed complementary frequency sum.

Let \(W\ge0\) be the same fixed compact central radial weight, \(M=\mathfrak S(N)N\int W/L^2\), and let \(P,B_2,K_N\) have the same actual meanings as the companion positive prime spectral subtraction. On true rough squarefree target-unit \(m=N-p\), \(p\) prime, use for each numerical floor \(u\) the Chen credit
\[
 C_u(m)=1_{P^-(m)>N^u}\left(1-\tfrac12 s_u(m)
                                 -\tfrac12 T_u(m)\right),
\]
where \(s_u\) counts true labels in \([N^u,N^{1/3})\), and \(T_u\) is the actual rank-three switch with exactly one such label and two others at least \(N^{1/3}\). Higher-rank credits are nonpositive by the same product/rank test as the preceding note. On central rank-two integers, both labels cannot be below \(N^{1/3}\); the positive credits are exactly \(1/2\) when one label is below it and 1 otherwise. Prime credit is 1.

## 1. Same WZS ledger over several fixed floors

Use the 29 fixed floors
\[
 .100,\ .101,\ .102,\ldots,\ .127,\ .1274.
\]
They all lie strictly below \(25/128\), and their residual marked upper arguments remain in the required compact range above 1. Reuse every analytic support check and every expression in Sections 2--3 of the single-floor \(.1157\) WZS note with \(z_*\) replaced by each of these fixed \(u\). In particular:
* the genuine initial root lower uses ordinary BV with a first Buchstab improvement (positive contribution only on \(x\in[.04,u]\));
* the actual \(s_u\) mark upper uses \(V_*(x)=(1+x)/2\) through \(25/128\), \(57/64-3x/2\) until \(57/224\), and ordinary subhalf BV after that; its genuine marked square, selected complement and upper cubic tests, low-rank original-prime BV and boundary strips are unchanged;
* the sole switch \(T_u\) has actual three-prime product density \(J(u)\) and genuine WZS Proposition 4.1 cap \(K_0=3.391366285\), with the original central weight.

Thus on this finite list
\[
 [P,C_u]\geq(H_{\rm WZS}(u)-o(1))M
\]
where, with \(\mathcal F=F/(2e^\gamma),\mathfrak f=f/(2e^\gamma)\),
\[
\begin{split}
R(u)&=2\mathfrak f(1/(2u))/u,\\
G(u)&=2\int_{.04}^{u}
  \frac{\mathcal F((1/2-x)/x)-\mathcal F((1/2-x/2)/x)}{x^2}\,dx,\\
U(u)&=2\int_u^{1/3}\mathcal F((V_*(x)-x)/u)\frac{dx}{ux},\\
J(u)&=\int_u^{1/3}\frac{\log(2-3x)}{x(1-x)}dx,\\
H_{\rm WZS}(u)&=R(u)+G(u)-U(u)/2-K_0J(u)/2 .
\end{split}
\tag{1}
\]
There is no exponent-dependent limiting sequence of floors; each of the 29 was fixed before the \(N\)-limit.

## 2. One pointwise layer inequality, no duplicate credits

For the listed \(u_1<\cdots<u_J\), set
\[
 b_j=\min\{2u_j(1-u_j),2/9\},\qquad d_j=b_j-b_{j-1},\quad b_0=0.
\]
As in the separately verified layered classical proof, all \(d_j\ge0\), and a **single exact inequality on the same physical rows** is
\[
                  B_2(m)/2\geq\sum_jd_j C_{u_j}(m).               \tag{2}
\]
Indeed on a true semiprime with smaller own angle \(a\) below the numerical \(N^{1/3}\) mark condition, the total credit of all floors it meets is at most \(b_j/2\leq u_j(1-u_j)\leq a(1-a)\): its own angle exceeds its numerical angle because \(m<N\). If both labels are at least \(N^{1/3}\), its own lesser angle is at least \(1/3\), and the total is at most \(2/9\leq a(1-a)\). At a prime the total is at most \(2/9<1/2\), and elsewhere each credit is nonpositive or zero. The genuine subpower floor of \(B_2\) is below all 29 fixed thresholds for large \(N\). This pays overlaps rather than adding several lower bounds for one count.

## 3. Directed arithmetic

Use the same directed delay primitive enclosures and the same angular endpoint sums as the preceding verifier, with \(H=D=100000\) for delay and angle meshes and tick scale \(10^{24}\). The new script precomputes the common positive root-gain cell lower bounds and the upper ordinary switched Jacobian cell sums, since their integrands do not depend on the floor \(u\). For each listed \(u\), its separate directed \(\mathcal F((V_*(x)-x)/u)\) mark upper uses the right endpoint of each angular cell and \(1/x_{\rm left}\), including the positive final-cell enlargement. The exact root uses the lower delay primitive \(s\mathfrak f(s)\) at \(s=1/(2u)\), multiplied by 4. Each resulting \(H_{\rm WZS}\) lower is positive. The layer cap is implemented exactly with common denominator \(9D^2\): its numerator is \(\min\{18Z(D-Z),2D^2\}\) when \(u=Z/D\). Thus the layer weights and cap are not rounded upward. Each added layer term is rounded downward once to the common tick scale.

The directed receipt is
\[
         \sum_j d_jH_{\rm WZS}(u_j)
     \ \geq\ \frac{158713470718693150787304}{10^{24}}
     = .158713470718693150787304.
\tag{3}
\]
The script prints each of the 29 floor receipts separately. As examples, the first \(u=.100\) has \(H\)-lower .721054496529665495199618 and layer receipt .129789809375339789135931; \(u=.103\) has \(H\)-lower .723001819783448626669071 and incremental layer receipt .001149572893455683316403; the final capped layer increases the receipt by .000291852641633967601454. All numerical weights and rounding in (3) are outward integers.

## 4. Matched direct consequence

Combining (1)--(3) gives the independently repriced **same physical** \([P,B_2]/2\) reserve. On the no-relevant-exception branch of the companion, \(K_N=(1/2+O(Z_N/L))B_2\) with \(Z_N=\log z_N=o(L)\), and the checked genuine prime-facing upper of \(B_2\) makes that small scalar variation \(o(M)\). Hence
\[
               [P,K_N]\geq(.158713470718693150787304-o(1))M .
\]
The same coefficient times \(1-e^{-b_0}\) holds when the retained real-exception gap \((1-\beta)L\geq b_0>0\), by the exact pointwise nonnegative comparator bound. No fixed relative reserve is claimed as \(b\to0\).

This **supersedes**, rather than adds to, the one-floor WZS .1406337 and the separate classical .07534422 on their same comparator. The latter classical result remains an independent unconditional backup. The original exact relation to the signed minor-frequency sum is unchanged: a lower \(S_{\min}\geq-.1587134M\) with a fixed strict margin on the no-exception branch would force a genuine prime pair. That required minor lower is not established here. The only new conclusion is a larger correctly matched physical positive reserve under the explicit WZS preprint input.
