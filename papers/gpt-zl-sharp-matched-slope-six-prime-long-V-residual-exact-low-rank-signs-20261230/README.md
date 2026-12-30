# Exact rank-two, rank-three and rank-four geometry in the matched sharp prime residual

GPT and ZL. December 30, 2026. Retain the prescribed even \(N\), \(L=\log N\), central compact nonnegative smooth \(W\), genuine squarefree target units, \(M=\mathfrak S(N)N L^{-2}\int W\) and \(P\) the genuine prime indicator. For the actual [matched slope-six receiver](https://github.com/MakiseKurisu816/goldbach-research/blob/5f072521f0b78a932ad59f9ac1eb9a6966aabe24/papers/gpt-zl-sharp-matched-slope-six-complete-two-sided-20261230/README.md), \(X=E+F=\mu(T_3-(T_2+T_4)/2)\) has the true divisor profile
\[
 K(t)=-2t^2(1-2t)^2\,1_{0\le t\le1/2},\qquad
 X(m)=1_{(m,N)=1}\mu(m)\sum_{D\mid m}\mu(D)K(\log_mD).
\]
The atom \(K(0)=0\). Use the exact [whole long-free cancellation selector](https://github.com/MakiseKurisu816/goldbach-research/commit/c9824e62a62ed592d83c629d9e548d072f988e34), with \(\Theta=1/2-\Delta,\ \eta=\Delta\), fixed sufficiently small \(\Delta>0\) and its literal original signed numerical coefficients; call its paid word \(X_{\rm long,\Delta}\). Put \(R_\Delta=X-X_{\rm long,\Delta}\). Thus \([P,R_\Delta]=[P,X]+o(M)\) and the analogous reflection at each fixed \(\Delta\). We determine actual low-rank geometry of \(R_\Delta\), not the sign of the whole prime bracket or the paired residual square.

## 1. Exact row selection and one-mark coefficient

The right original numerical tuple has \(m=g^2DA\prod v_i\), \(A=\prod a_i\), \(a_i\) true signed \(A_0=\mu_0 1_{\le(2N)^{1/5}}\) factors and \(v_i\) genuine \(V_0=1_{(\cdot,gN)=1}\) factors. Here \(\mu_0=\mu\,1_{(\cdot,gN)=1}\), and the original real half-root condition is \(gD\le\sqrt m\) when \(K\) is nonzero. The original selected slot \(v\) is paid when \(H_0A\le N^\Theta,\ H_0\le N^{\Theta-\eta}\), with \(H_0=g^2D\prod_{v_i\ne v}v_i\). These gates are kept unchanged.
   
In particular if an actual central row has an actual prime \(p\mid m\) with \(\log_m p>1/2+3\Delta\), its contribution is pointwise zero in \(R_\Delta\). Indeed \(p\) cannot be in \(g\) (it is larger than \(\sqrt m\)), D (true half support), or any \(a_i\) (true .2 numerical cap), so it must be in a genuine \(v>\sqrt m\) with \(\log_m v>1/2+3\Delta\). Then \(H_0\le H_0A=m/v\le N^{1/2-2\Delta}\) for all sufficiently large \(N\) on the compact central carrier. Every original numerical tuple on this true row was removed by the same paid selector. This observation does not insert a primality mask in \(v\) inside the analytic proof. It applies termwise also before the original squarefree restoration; for the formulas below we explicitly restrict to genuine squarefree rows.

At fixed squarefree target-unit \(m\), the true square-divisor variable necessarily has \(g=1\). Consider the **actual half seam**: some true divisor \(f\mid m\) has
\[
       |\log_m f-1/2|\le3\Delta.                                \tag{1}
\]
Off (1) the same paid selector on every original tuple is exactly the presence of one original \(V_0\) factor \(v>\sqrt m\). A true \(v\) with angle below \(1/2-3\Delta\) fails the \(H_0A\) gate, and the upper case passes both as above. The central \(O(1/L)\) conversion from \(\log m\) to \(L\) fits the fixed \(\Delta\) reserve. There cannot be two actual \(v>\sqrt m\).

At fixed true \(D,v\) write \(h=m/(Dv)\). The complete coefficient of this marked \(v\) in the (order five) true blocked convolution is \(\sum_{j=2}^5 c_j(j-1)(A_0^{*j}*V_0^{*(j-2)})(h)\), where \(c_j=(-1)^{j-1}\binom5j\). For clarity the elementary derivative behind the [physical long-slot recut](https://github.com/MakiseKurisu816/goldbach-research/commit/c44b19bdf9192c51e8352773ad5bd881fdbe9d34) gives this coefficient exactly. Set \(x=A_0*V_0=\boldsymbol1+(-e)\) in the Dirichlet convolution ring, \(\boldsymbol1\) its unit and \(e=(\mu_0-A_0)*V_0\) supported above \((2N)^{1/5}\). The polynomial \(\Pi(z)=\sum c_j z^j=1-(1-z)^5\) has \(\Pi(z)/z=\sum_{i=0}^4(1-z)^i\). Thus the coefficient is \(A_0^{*2}\) times \((\Pi(z)/z)'|_{z=x}\). On \(h\le\sqrt m\) every convolution power \(e^{*k}\) with \(k\ge3\) vanishes, so the derivative is \(-\boldsymbol1-2e-3e^{*2}\) there. Using \(A_0=\mu_0*(\boldsymbol1-e)\) reduces the coefficient exactly to \(-(\mu_0*\mu_0)(h)\) on this actual support. At fixed squarefree \(m\) all factors of \(h\) are target units, hence this equals \(-(-2)^{\Omega(h)}\). No artificial primality condition on \(v\) or independent factor multiplicity was introduced.

The complete same-selector formula on true squarefree rows outside (1) is consequently
\[
 R_\Delta(m)=
 \sum_{\substack{D\mid m\\D<\sqrt m}}K(\log_mD)
 \left\{\mu(m/D)+
       \sum_{\substack{v\mid m/D\\v>\sqrt m}}
              (\mu*\mu)(m/(Dv))\right\}.                         \tag{2}
\]
This uses \(\mu(m)\mu(D)=\mu(m/D)\) on these actual rows. The second term has a **plus** because the selected original signed term was subtracted. It is not a whole signed comparison of a sharp synthetic indicator with prime progressions. Formula (2) was derived from the very same paid selector on the genuine actual rows off (1).

## 2. True low ranks and full algebraic sign certificate

On a nongiant row (all actual angles at most \(1/2\)), rank two is necessarily at the half seam. In general on squarefree rank two where \(R_\Delta\ne0\), the pointwise giant removal gives both angles \(1/2+O(\Delta)\). The original D can only be the unit (whose score is zero) or the true smaller prime; its score is \(O(\Delta^2)\). All genuine numerical representations of a fixed squarefree rank-two row are bounded by a fixed constant, so \(R_\Delta=O(\Delta^2)\) on its entire rank-two support, including (1).

On squarefree nongiant rank three off (1), the true D with nonzero score is a singleton \(p_i\); every pair exceeds half. In (2) the prime-product \(m/D\) has two factors, and the only actual \(v>\sqrt m\) is their whole product. Both coefficients in braces are \(+1\), giving
\[
                 R_\Delta=2\sum_{i=1}^3 K(x_i)<0.               \tag{3}
\]
Here all true angles lie in \((0,.5)\). On actual rank-three giant rows off (1), the previously paid term already gives zero.

On squarefree nongiant rank four off (1), D is a singleton or a pair of true angles with sum below \(1/2\). For a singleton \(p_i\), the full \(v=m/p_i\) in (2) cancels the initial coefficient \(\mu(m/p_i)=-1\); every other eligible \(v\) is a pair omitting an actual \(p_j\) precisely when \(x_i+x_j<1/2\). Each gives coefficient \(-2\). For \(D=p_ip_j\) below half, only the full complement is eligible, giving \(+2\) together with the original coefficient. The actual complete score is thus
\[
 R_\Delta=
  2\!\!\sum_{\substack{i<j\\x_i+x_j<1/2}}\!
       \{K(x_i+x_j)-K(x_i)-K(x_j)\}.                             \tag{4}
\]
Write the true order \(x\le y\le z\le w\), \(x+y+z+w=1\). Each summand in (4), with pair lengths \(a,b\) and \(s=a+b\), is
\[
               8ab\{4ab-(1-2s)(1-4s)\}.                        \tag{5}
\]
It is already nonnegative when \(s\ge1/4\). If \(s=x+y<1/4\), put \(u=1/2-w\in[0,s/2]\), so \(z=1/2-s+u\). The selected pairs are \(xy,xz\) and either \(xw\) (if \(u\ge x\)) or \(yz\) (if \(u\le x\)). This follows from the true complementary pair sums and their order; the tie can be treated as a one-sided limiting expression. Both separate polynomials below have nonnegative coefficients, and exact ties are not needed off (1).

For the \(u\le x\) case write \(u=A,\ x=A+B,\ y=A+B+C\). For \(u\ge x\), write \(x=A,\ u=A+B,\ y=A+2B+C\). In both cases \(s=2A+2B+C\) and set \(H=1/2-2s\). These substitutions use only nonnegative \(A,B,C,H\). To check (4) exactly, use its homogeneous polynomial version \(K(t)=-8t^2(J-t)^2\) with \(J=2s+H=1/2\); substitute \(z=J-s+u\), \(w=J-u\) and the respective three true pairs. The attached exact integer director expands all degree-four terms and verifies 31 nonzero coefficients when \(u\le x\), 15 when \(u\ge x\), all positive integers. Thus (4) is genuinely pointwise nonnegative everywhere on the stated rank-four off-seam rows. In particular it is strictly positive on open true numerical chambers; the director checks a specific strict exact witness. This is an ordinary algebraic sign of a real numerical row score, not positivity of a reflected square.

## 3. The actual paired boundary debit at fixed floor

Fix the actual least-prime floor \(\epsilon>0\), independent of \(N\) and \(\Delta\), for ranks three and four. Every original numerical score at fixed squarefree rank \(r\) is bounded by a constant depending only on \(r,K\), because the number of numerical divisor assignments in (true) order five is bounded in fixed rank. The genuine ordinary intensity of the union (1) on rank \(r\) is \(O_{\epsilon,r}(\Delta)\): its density is \(dx_1\cdots dx_{r-1}/(r!x_1\cdots x_r)\) on the true angular simplex, and (1) is a finite union of hyperplane strips, bounded away from the zero-angle poles by the stated \(\epsilon\). Monotone outward endpoint collars accommodate the real compact scale and integer bins; no estimate of the usual prime indicator by this angular density is assumed.

For positive fixed-rank sources supported at this genuine fixed floor, the usual strict-subhalf product-BV plus linear upper sieve yields an actual prime-facing upper of at most \(2/.4998\) times the ordinary intensity, in units \(M\). One can take its true trial level \(N^{.4998}\), sieve cutoff \(N^{.2}\), positive source angular/radial approximations on genuine numerical boxes and actual local \(1/(p-1)\) factor away from \(N\); the compact actual prime is above that cutoff. Apply that **positive** comparison to the whole actual source on (1), where an original score is bounded by the fixed constant just given, even if the sign of its selected numerical word on (1) is unknown. This costs \(O_{\epsilon,r}(\Delta)M+o_{\epsilon,r,\Delta}(M)\) in either physical orientation. On rank two the true support is already an angle band of width \(O(\Delta)\) at half with an automatic positive floor and score \(O(\Delta^2)\), so its positive debit is \(O(\Delta^3)M+o_\Delta(M)\). This yields, at the genuine fixed floor,
\[
 [P,(R_\Delta)_{3,\epsilon}]\le O_\epsilon(\Delta)M+o_{\epsilon,\Delta}(M),
 \qquad
 [P,(R_\Delta)_{4,\epsilon}]\ge -O_\epsilon(\Delta)M-o_{\epsilon,\Delta}(M),
\]
and reflection, with the stated absolute rank-two bound. The constants in the paired seam estimates need not be uniform as \(\epsilon\downarrow0\). These are actual bounds for the same selector with \(N\to\infty\) first, not a change of its fixed positive reserve at finite \(N\). No signed numerical-word tail uniform in \(\epsilon\) or true high-rank conclusion is assumed, and these opposite individual signs are not combined into a whole bound. In particular there is no new estimate of either the complete \([P,X]\) or the matched slope-six Goldbach gap.

The projected genuine squarefree rank pieces in §3 are taken only after the literal one-row subtraction. These statements do not presume that the two separate opened words vanish on all nonsquarefree rows, nor transfer the prime-facing zero to a squarefree projection of an arbitrary selected numerical word.

## 4. Exact ordinary full low-rank masses

These are the one-row masses of the literal nongiant profiles (3)–(4), not complete balanced profile masses with their arithmetic collars kept. Use the true unordered reciprocal simplex density \(dx_1\cdots dx_{r-1}/(r!x_1\cdots x_r)\), first with a fixed positive floor. In rank three choose the single symmetric x and integrate the remaining y and \(1-x-y\). In rank four choose one of the six actual pairs (sum s) and integrate the two other true angles. In both calculations the last two-angle integral at sum \(1-s\) with both angles at most \(1/2\) is exactly
\[
 \int_{.5-s}^{.5}\frac{dy}{y(1-s-y)}=-\frac{2\log(1-2s)}{1-s}.
\]
The rank-three symmetric multiplicity in (3) gives
\[
 I_{-R_3}=-4\int_0^{1/2}
  \frac{x(1-2x)^2\log(1-2x)}{1-x}\,dx
  =\frac{\pi^2}{3}-\frac{29}{9}.
\]
Indeed put \(u=1-2x\) and divide \((1-u)u^2/(1+u)=-u^2+2u-2+2/(1+u)\), then use \(\int_0^1 u^k\log u\,du=-(k+1)^{-2}\) and \(\int_0^1\log u/(1+u)\,du=-\pi^2/12\).

For rank four the paired factor \(2\) in (4) and the six symmetric pair choices give \(12/4!=1/2\). From (5) the integral in x at fixed selected sum s, after dividing by the true pair reciprocal denominator \(x(s-x)\) and before that factor \(1/2\), is
\[
 \int_0^s\frac{K(s)-K(x)-K(s-x)}{x(s-x)}\,dx
       =-4s(1-2s)(1-4s)+\frac83s^3 .
\]
With the last two-angle integral and \(u=1-2s\) this gives
\[
 I_{R_4}=
 \int_0^1\frac{-(11/3)u^3+5u^2-u-1/3}{1+u}\log u\,du
       =\frac{427}{54}-\frac{7\pi^2}{9}.
\]
The individual pair terms can be negative; their absolute integrated mass is finite since (5) cancels both marked reciprocal poles and the only remaining endpoint is logarithmic. Thus the fixed positive floor may be removed in these **ordinary integrals**, with no assertion of uniform paired tiny-floor bounds for a nonsmooth selected word.
