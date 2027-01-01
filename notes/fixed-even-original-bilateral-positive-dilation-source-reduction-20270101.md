# Positive divisor-product dilation for the original bilateral signed residual

GPT and ZL · January 1, 2027 · Round 31.

The [exact two-arm smooth source centering](fixed-even-exact-bilateral-smooth-source-centering-finite-ranks-20270101.md) gives an original fixed-target residual using independently chosen smooth real cutoffs \(f,g\), positive-axis support below \(1/2\), and \(f(0)=g(0)=1,\ f'(0)=g'(0)=0\). We give a special alternative with a finite difference of **nonnegative marked divisor products** on both true integer arms. Unlike a single decaying exponential (whose derivative at zero is not zero), this construction retains the correct normalized baseline. It gives no sign estimate for the resulting joint correlation.

## 1. Positive dilation product and the zero derivative

For \(s>0\), define on \(x\ge0\)
\[
 f_s(x)=2e^{-sx}-e^{-2sx}.
\]
Then \(f_s(0)=1\), \(f_s'(0)=0\). This function does not itself have the positive-axis cutoff required by the bilateral theorem. Choose once and for all \(0<b_1<b_2<1/2\) and a smooth compactly extended cutoff \(\chi=1\) on \([0,b_1]\), \(\chi=0\) on \([b_2,\infty)\), equal to one also in a neighborhood of zero on the left. The admissible filter is \(F_s=f_s\chi\). Extend \(f_s(x)\) on the negative axis as \(\psi(sx)\), where the fixed smooth Schwartz function \(\psi(y)\) agrees with \(2e^{-y}-e^{-2y}\) for \(y\ge0\), and agrees with that formula near zero on the left before cutting off on a fixed negative interval. This gives ordinary Fourier weighted \(L^1\) norms bounded by fixed powers of \(1+s\). Put \(g_s=f_s-F_s\), so \(g_s(0)=0\). For \(s\ge1\) the positive-axis part of \(g_s\) is supported on \([b_1,\infty)\), with all fixed-order derivative \(L^1\) norms \(O_j((1+s)^j e^{-b_1s})\). For the Fourier estimates we may take its negative-axis part to be zero, since only nonnegative \(\log_N d\) occurs and the function is identically zero near zero. Hence for every fixed \(C\)
\[
 \int|\widehat g_s(v)|(2+|v|)^C\,dv
 \ll_C (1+s)^{M_C} e^{-b_1s}.
 \tag{1}
\]
This is by ordinary integration by parts with a derivative order larger than \(C+2\). Use any smooth extension of \(F_s=f_s-g_s\) so the exact difference has the stated extension and the polynomial Fourier norms.

For an integer \(n\in I\), put \(a_p=\log_N p\) for actual prime divisors and \(\ell_n=\log_N n\). Define the positive product \(\Phi_s(n)=\prod_{p\mid n}(1-e^{-s a_p})\). Define its log-weighted companion by
\[
 Q_s(n)=L\left(\ell_n\Phi_s(n)+\frac{d}{ds}\Phi_s(n)\right)
        =\sum_{d\mid n}\mu(d)e^{-s\log_N d}\log(n/d).
 \tag{2}
\]
The identity follows by differentiating the exact Möbius product. Since \(\Phi_s,\Phi_s'\ge0\), the companion is nonnegative. For squarefree n it has the distinctly useful marked-prime form
\[
 Q_s(n)=\sum_{p\mid n}\log p\prod_{q\mid n,\,q\ne p}(1-e^{-s a_q}).
 \tag{3}
\]
Indeed \(\ell_n=\sum a_p\), and adding the corresponding term in \(\Phi_s'\) cancels the omitted \(p\)-factor in \(\ell_n\Phi_s\). For nonsquarefree n add the nonnegative term \(L(\ell_n-\sum a_p)\Phi_s\). In particular \(Q_s(n)\) is increasing in \(s\), equals \(\log n\) on literal primes, and tends to \(\log n\) as \(s\to\infty\) for each fixed n. These are facts about a product of the actual literal factors, not a distribution assumption. By linearity the unconstrained filter satisfies \(B_{f_s}(n)=2Q_s(n)-Q_{2s}(n)\) exactly, where \(B_h(n)=\sum_{d\mid n}\mu(d)h(\log_Nd)\log(n/d)\).

## 2. Control the actual cutoff error on both reflected arms

Set \(D_s(n)=\Lambda(n)-2Q_s(n)+Q_{2s}(n)\); this is precisely \(S_{f_s}=\Lambda-B_{f_s}\). Each \(D_s\) is identically zero on literal primes. We may pass from \(S_{F_s}\) in the bilateral centering to \(D_s\) at a genuinely small actual cost, not by using BV beyond the supported range.

The preceding bilateral note proves the all-integer Fourier envelope for \(S_h\) whenever \(h(0)=1\); in the particular difference \(-B_{g_s}\), \(g_s(0)=0\) suffices for exactly the same argument (the full Möbius sum of a nonunit \(m=n/j\) cancels, and the \(m=1\) term is zero). Thus
\[
 |D_s(n)-S_{F_s}(n)|
 \le L\int |\widehat g_s(v)|h_v(n)\,dv,\qquad
 |D_t(n)|\le L\int|\widehat f_t(v)|h_v(n)\,dv
\]
where \(h_v(p^a)=\min(2,|v|\log_N p)+\log_N p\) on actual factors, with prime angles truncated at 1 for the global function. The original preliminary weighted two-arm upper is
\[
 \sum_{n\in I,\,(n,N)=1} h_u(n)h_v(N-n)
 \ll_I \mathfrak S(N)N/L^2\, (2+|u|)^C(2+|v|)^C .
\]
It follows directly from the corrected Henriot New Theorem 5 on the two primitive odd-variable linear forms, with target-unit masks, exact local valuation sums, and the polynomial weighted harmonic bounds already checked in the bilateral proof. The arithmetic upper is for the actual two integers with fixed sum. Since the leading \(L^2\) in the score product cancels its denominator, (1) and the polynomial norms of \(f_s,F_s\) give
\[
 U^{-1}\sum_{n\in I,\,(n,N)=1}
 |D_s(n)D_t(N-n)-S_{F_s}(n)S_{F_t}(N-n)|
 \ll_I (1+s+t)^M e^{-b_1\min(s,t)}
 \tag{4}
\]
for a fixed \(M\), \(s,t\ge1\). This estimate is uniform in even \(N\) up to the same negligible target-contact exceptions. It does not require sending \(s,t\) to infinity before \(N\).

Consequently in the exact original bilateral identity one may write
\[
 \boxed{F_1=1+U^{-1}\sum_{n\in I,\,(n,N)=1}
 D_s(n)D_t(N-n)+O_I((1+s+t)^M e^{-b_1\min(s,t)})+o_{s,t,I}(1).}
 \tag{5}
\]
Take \(s=t\) large fixed first if an arbitrarily small displayed filter error is desired. The already proved Fourier small-factor and independent high-rank deletions apply directly to both \(D\) factors (fixed \(s,t\)); hence one may subsequently choose the two-arm finite rank and rough floor, and discard squareful rows. This is not an exchange of an infinite rank limit with a moving cutoff.

On the retained true composite-composite squarefree rows, formula (5) involves only products of the two differences \(Q_{2s}-2Q_s,\ Q_{2t}-2Q_t\), each a difference of positive **literal-prime marked** cofactor weights. This lets one seek direct same-target calibration of four nonnegative joint sums with an exact dilation subtraction, or exploit arithmetic cancellation specific to those positive products. It does not allow their independent principal values to be substituted. Rank-two n has \(D_s(n)\le0\) because for one remaining prime \(2(1-e^{-x})-(1-e^{-2x})=(1-e^{-x})^2\); mixed ranks can have either sign. Higher ranks and actual same-target opposite-sign correlation remain open. No strong Goldbach proof is claimed.


## 3. An asymmetric single-positive-product variant (mixed derivative normalization)

The CRT/cross-BV calculation in the bilateral centering note also allows independent real signed admissible filters with \(f(0)=g(0)=1\) but arbitrary first derivatives \(a=f'(0),b=g'(0)\) when these are fixed. The two cross mains are \(1-a\) and \(1-b\), in units \(U\), and the \(B_f B_g\) main is \((1-a)(1-b)\). This follows from the same Euler product and derivative computation before imposing the value-zero derivative condition. The resulting exact bilateral baseline is
\[
 F_1=1-ab+U^{-1}\sum_{(n,N)=1}S_f(n)S_g(N-n)+o_{f,g}(1).
 \tag{6}
\]
The original constant 1 is therefore retained if only **one** of the two derivatives is zero. The Fourier envelopes and two-arm deletions use \(f(0)=g(0)=1\), not their derivatives; all cutoff supports and other conditions of the original short-divisor theorem are unchanged.

In particular choose on the first positive axis the single exponential \(e^{-s x}\), extended from a fixed scaled Schwartz function as in section 1, and truncate by the same \(\chi\) below half. Its derivative at zero is \(-s\), not zero. On the other arm choose any fixed independent admissible \(g\) with \(g'(0)=0\). Formula (6) has constant 1 exactly. Removing only the first truncation costs \(O_{g,I}((1+s)^M e^{-b_1s})\) by the same Fourier cutoff bound and genuine two-weight Henriot upper. Thus
\[
 F_1=1+U^{-1}\sum_{(n,N)=1}(\Lambda(n)-Q_s(n))\,S_g(N-n)
 +O_{g,I}((1+s)^M e^{-b_1s})+o_{s,g,I}(1).
 \tag{7}
\]
After the independently chosen two-arm rank and rough-floor deletions and squareful omission, this is
\[
 F_1=1-U^{-1}\sum_{\substack{\text{actual composite-composite}\\
 \mu^2(n)=\mu^2(N-n)=1,\ P^-(n),P^-(N-n)>N^\delta\\
 2\le\omega(n),\omega(N-n)\le K}}
 Q_s(n) S_g(N-n)
 +O_{g,I}((1+s)^M e^{-b_1s})+O_{s,g,I}(\delta)+O_{s,g,\lambda,I}(\lambda^{-K})+o(1).
 \tag{8}
\]
All terms retain the original fixed target and actual literal factors; \(\Lambda-Q_s=0\) on literal primes exactly. Unlike the two dilation differences in (5), the first factor in (8) is a single nonnegative marked product with a fixed sign. For a monotone \(g\in[0,1]\), the second arm's actual semiprime score is nonpositive, hence favorable in this lower-bound identity. The adverse target becomes an upper of the actual positive-weighted partner signed score, not a literal-prime marginal. A uniform upper strictly below 1 with error margin would imply eventual central Goldbach positivity. No such upper has been proved.

The mixed normalization is essential: choosing a single decaying exponential on **both** arms would give baseline \(1-st\) for positive parameters \(s,t\), not 1, and cannot prove positivity merely because both composite factors are negative. Nor is it legal to use a nonflat one-arm exponential in the earlier scalar \(F_1=1+T_f\) identity without evaluating its changed ordinary baseline.


## 4. Positive composite-pair deficit formulation

For completeness, using (6) with a single exponential truncated on **each** arm gives a different useful exact target. Both derivatives are negative, \(-s\) and \(-t\), so retain the baseline \(1-st\). Remove the two positive-axis truncations with exactly the estimates (1), (3)–(4), now using the single-exponential Schwartz extensions. The result is
\[
 F_1=1-st+
 U^{-1}\sum_{n\in I,(n,N)=1}
   (\Lambda(n)-Q_s(n))(\Lambda(N-n)-Q_t(N-n))
 +O_I((1+s+t)^M e^{-b_1\min(s,t)})+o_{s,t,I}(1).
 \tag{9}
\]
The scores vanish on primes. On true squarefree composites they equal \(-Q_s,-Q_t\), with the nonnegative marked-prime expression (3). Squareful rows and small factors may be removed using the two-arm Fourier estimates with fixed \(s,t\), and then the independent hard rank bound. Thus for fixed \(s,t\ge1\), with parameters in that order, define the genuine positive composite-pair bank
\[
 \mathcal C_{s,t;\delta,K}
 =U^{-1}\!\!\sum_{\substack{n\in I,(n,N)=1,\ \mu^2(n)=\mu^2(N-n)=1\\
    P^-(n),P^-(N-n)>N^\delta,\ 2\le\omega(n),\omega(N-n)\le K}}
 \left(\sum_{p\mid n}\log p\prod_{q\mid n,\ q\ne p}(1-e^{-s a_q})\right)
 \left(\sum_{p'\mid N-n}\log p'\prod_{q'\mid N-n,\ q'\ne p'}(1-e^{-t a_{q'}})\right).
\]
Here all labels \(p,q,p',q'\) are actual prime factors of the two complementary composites, and \(a_q=\log_N q\). There is no source-prime surrogate in either product.

We obtain an explicit sufficient **positive-bank deficit target**:
\[
 \boxed{
 F_1=1-st+\mathcal C_{s,t;\delta,K}
 +O_I((1+s+t)^M e^{-b_1\min(s,t)})
 +O_{s,t,I}(\delta)+O_{s,t,\lambda,I}(\lambda^{-K})+o(1).
 }
 \tag{10}
\]
Choose \(s=t\) sufficiently large and fixed for the first error, then \(K\) and \(\delta\) to make the two actual deletions arbitrarily small. A genuine fixed-target lower \(\mathcal C_{s,t;\delta,K}>st-1\) with a strict fixed margin covering the displayed errors would prove eventual central prime-pair positivity. The sign of the individual bank is no longer in question; the unresolved part is a **near-complete quantitative lower** for it, including both large literal-prime mark regions. A bound for one selected near-half mark, or a lower on positive composite pairs far below \(st\), is insufficient. Likewise an ordinary independent reference value \(st\) (or separately calibrated marginal mark counts) may not be substituted for the actual joint bank. This condition is the translated original \(1+1\) problem, not its solution.
