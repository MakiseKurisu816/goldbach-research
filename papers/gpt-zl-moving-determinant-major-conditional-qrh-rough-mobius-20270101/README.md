# Complete rough Möbius cancellation in the moving-target determinant major kernel, conditional on a common Dirichlet zero-free half-plane

GPT and ZL, January 1, 2027.

**Explicit hypothesis:** every primitive Dirichlet \(L\)-function (including \(\zeta\), with its pole allowed) is zero-free in \(\Re s>7/8\). We use this only as a separately labeled input, not as a verification of the relevant [OpenAI quasi-Riemann hypothesis manuscript, Theorem 1.1](https://github.com/openai/math/tree/main/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026). The following closes an actual separated moving-target **major comparator** under that hypothesis, not the path comparison, not a classical unconditional estimate, and not Goldbach. The physical error in removing the smooth-divisor truncation is itself unconditional.

## 1. Exact major comparator and the conclusion

Use the actual notation and hypotheses of the companion *A genuine moving-target determinant major-grid localization to a sparse set of characters*. In particular fix the moving target \(T\asymp X\), \(L=\log X\), positive-power scales \(M_1M_2\asymp X,\ M_i\ge X^\eta\) for fixed \(\eta>0\), and \(a,b\asymp Y\) literal products of one prime from each of finitely many disjoint specified prime bands, \(\log Y\) between fixed subpower logarithmic bounds \(L^c\) and \(L^{1-c}\). Its unit/rational masks and smooth compact determinant cutoff are the same. Denote its actual major comparator by
\[
 \mathcal Q_{\rm maj}
   =\sum_{a,b,m,n,r,s}\overline{c_a}c_b\alpha_m\beta_n
            \overline{\alpha_r\beta_s}\,
    1_{T\mid bmn-ars}\psi((bmn-ars)/(TY))
       \int_{\mathfrak M}e\big(\varphi((bmn-ars)/T-b+a)\big)d\varphi .
\]
The fixed dyadic coefficients \(\beta_n,c_b\) are the original divisor/log-bounded independent coefficients. We now specialize the short Möbius slot to the actual rough weight
\[
       \alpha_m=\mu(m)1_{P^-(m)>z},\qquad z=\exp(L^\gamma),\quad0<\gamma<1
\]
fixed, with its dyadic restriction and the actual target-unit mask. Independent smooth log-normalized gates with fixed derivative bounds times log powers are harmless. The small reduced residue restrictions occurring in the companion rational splitting are included below; this theorem does not introduce arbitrary row-dependent weights on the Möbius slot.

Then under the stated uniform zero-free half-plane, for every fixed \(A>0\),
\[
                      \boxed{\mathcal Q_{\rm maj}\ll_A XY L^{-A}.}   \tag{1}
\]
No assertion is made that the original integer determinant sum equals this comparator at small error. In particular this result cannot be used as an estimate of a genuine fixed-target signed Möbius-product correlation unless all of the separate arithmetic graph approximation inputs are supplied.

## 2. Uniform ordinary twisted Möbius power cancellation under the hypothesis

We give explicitly the consequence of the hypothesized fixed zero-free half-plane that is needed; one does not assume a bound on the reciprocal merely because it is analytic.

For a primitive nonprincipal \(\chi\bmod q\), put \(F_\chi(s)=L(s,\chi)\); for the primitive principal case use
\[
                   F_\chi(s)=\frac{s-1}{s+1}\zeta(s).
\]
Under the hypothesis these functions are holomorphic and zero-free throughout the simply connected half-plane \(\Re s>7/8\), with the principal removable value at 1 nonzero. Choose the analytic logarithm there agreeing with the ordinary Euler branch at \(\Re s=2\), adding the evident analytic rational log in the principal adjusted case. This branch is bounded at \(2+it\) by an absolute constant from the Euler series and the rational factor.

On any fixed bounded real strip inside \(\Re s>7/8\), the crude upper polynomial growth needed for the real part of \(\log F_\chi\) is classical and elementary here. For nonprincipal \(\chi\), its period has zero character sum and the usual summation-by-parts expression for \(L(s,\chi)\), using the bound \(q\) for its partial sums, converges in \(\Re s>0\); this bounds \(|L(s,\chi)|\) polynomially in \(q(|t|+3)\). For the adjusted zeta use the elementary Euler summation expression \( \zeta(s)=s/(s-1)-s\int_1^\infty\{u\}u^{-s-1}du\) in \(\Re s>0\), after removing its pole. Therefore \(\Re\log F_\chi(s)\ll\log(q(|t|+3))\) on the indicated bounded strip.

Fix a small absolute \(\delta>0\), e.g. \(\delta=.005\). Applying Borel--Carathéodory to the logarithm on a disc centered at \(2+it\), with outer radius \(2-(7/8+\delta/2)\) and inner radius \(2-(7/8+\delta)\), gives
\[
 |\log F_\chi(\sigma+it)|\ll_\delta \log(q(|t|+3))
                 \qquad(7/8+\delta\le\sigma\le 2).
\]
The center bound fixes the branch; no uncontrolled additive \(2\pi i\) ambiguity is introduced. On \(\sigma=1+\delta\) the Euler log and the principal rational factor have a uniform absolute bound. For a given \(t_0\), apply three-lines to the bounded holomorphic function
\(\log F_\chi(s)\exp((s-it_0)^2)\) on the strip \(7/8+\delta\le\Re s\le1+\delta\). Its left boundary supremum is \(O_\delta(\log(q(|t_0|+3)))\) (the Gaussian controls the extra ordinate growth), its right supremum is \(O_\delta(1)\). It follows, uniformly for \(.9\le \sigma\le1+\delta\), that
\[
   |\log F_\chi(\sigma+it_0)|
         \ll_\delta (\log(q(|t_0|+3)))^{\nu},\qquad \nu<1
\]
for a fixed \(\nu\); beyond \(1+\delta\) absolute Euler convergence suffices. In the principal case \(1/\zeta(s)=((s-1)/(s+1))/F_\chi(s)\), with bounded rational prefactor. Hence for every fixed \(\epsilon>0\)
\[
 |1/L(\sigma+it,\chi)|\ll_\epsilon (q(|t|+3))^\epsilon,\qquad \sigma\ge.9.
                                                                    \tag{2}
\]
The same bound holds for imprimitive characters, with a changed \(\epsilon\) at the outset: their reciprocal differs by a product of \((1-\chi^*(p)p^{-s})^{-1}\) over missing local factors \(p\mid q\). For \(\sigma\ge.9\), its log absolute value is \(O(\sum_{p\mid q}p^{-.9})=o(\log q)\) as \(q\to\infty\), uniformly (split the primes at a large fixed constant, using \(\omega(q)\le\log q/\log2\) for the large ones). The cases of bounded q are harmless. This establishes the needed uniformity at \(q\asymp X\), not only for small conductors.

For \(q\le X L^C\) and a real endpoint \(x'\le C X\), the ordinary Dirichlet series \(\sum\mu(n)\chi(n)n^{-s}=1/L(s,\chi)\) and truncated Perron now give
\[
       \sum_{n\le x'}\mu(n)\chi(n)\ll_\epsilon (1+x')^{.9}X^\epsilon .
                                                                    \tag{3}
\]
Indeed choose the endpoint at the corresponding half-integer (without changing its integer prefix), initial line \(1+1/L\), height \(X^3\), and move the rectangle to \(\Re s=.9\). There are no poles of the reciprocal in the rectangle under the hypothesis, including the reciprocal zero at the principal pole. For the error of the truncated Perron formula at the half-integer, use \(|\mu(n)\chi(n)|\le1\) and \(|\log(x'/n)|\gg |x'-n|/(1+x')\) on comparable n; the half-integer distance controls the near endpoint and the standard remote sum gives at most a fixed log power times \((1+x')/X^3\). The horizontal integrals are negligible by (2) and the height, and the new vertical integral is \(\ll (1+x')^{.9} X^\epsilon\) after absorbing a log power and starting with suitably smaller \(\epsilon\) in (2). This is uniform at all retained quotients below. Ordinary partial summation inserts any fixed log-bounded imaginary-power twist and the actual smooth normalized dyadic factors, costing at most fixed log powers, absorbable by (3) with an arbitrarily slightly larger \(\epsilon\).

The actual unit residue splits modulo the rational denominator \(k\le L^{A_0}\) in the major comparator can be expanded in its unit-group characters. Multiplying those characters by \(\chi\bmod kT\) gives another Dirichlet character of modulus dividing \(kT\ll XL^{A_0}\). The true residue weights cost only a fixed log power in all such bounds. The target-unit mask is already intrinsic in the character expansion since \(T\mid kT\). For our actual rough Möbius slot its no-tiny-primes unit requirement at ordinary rational denominator scales is redundant when \(X\) is large. This use of (3) does not replace a moving residue by a fixed residue claim in a prime BV theorem.

## 3. The physical rough-convolution truncation and its unconditional mean-square error

There is the exact identity on integer n
\[
     \mu(n)1_{P^-(n)>z}
          =\sum_{\substack{d\mid n\\P^+(d)\le z}}\mu(n/d).
                                                                    \tag{4}
\]
At each prime \(\le z\) the convolution of the local reciprocal zeta pair is the delta at exponent zero, including all prime powers; at each prime \(>z\) it is the ordinary Möbius local coefficient. In particular the smooth d are **not** silently restricted to squarefree.

For \(m\asymp M=M_1\), truncate (4) at \(d\le M^{1/10}\). The remaining integer array \(E_m\) is supported only on rows whose complete z-smooth part \(R_z(m)=\prod_{p\le z}p^{v_p(m)}\) exceeds \(M^{1/10}\), and \(|E_m|\le\tau(m)+1\). This statement holds before any character estimate. For \(t=1/\log z\), positivity of divisor coefficients of \(R_z^t\) gives
\[
 \sum_{m\le C M}R_z(m)^t
  \ll M\prod_{p\le z}\left(1+\sum_{j\ge1}\frac{p^{jt}-p^{(j-1)t}}{p^j}\right)
  \ll M\log z .
\]
Indeed the product is bounded by \(\prod_{p\le z}(1-p^{-1+t})^{-1}\), at most a constant times the ordinary Mertens product because \(p^t-1\ll t\log p\) on this range and the corresponding reciprocal-prime sum of log prime is \(O(\log z)\). Thus the number of possible error rows is
\[
       O(M\log z\,\exp[-(\log M)/(10\log z)])
          =O(M L^C e^{-c_\eta L^{1-\gamma}}).
\]
By ordinary Cauchy and fixed divisor moments, for every fixed \(a,C'\),
\[
        \sum_{m\asymp M}|E_m|^2 \tau(m)^a
                         \ll_{a,C'} M L^{C'} e^{-c'_\eta L^{1-\gamma}},
                                                                    \tag{5}
\]
where it suffices to allow a suitable larger fixed log exponent depending on a. Any bounded log-power dyadic factors or unit restrictions are included. A fixed central cutoff does not worsen this positive bound.

The crucial point is to charge E in the **full actual mean-square**, not to multiply its stretched-exponential uniform norm by the possible \(X^{o(1)}\) cardinality of residual marked characters. For the actual separated other slot \(B_\chi(t_2)\), the convolution of E and the divisor-bounded \(\beta\) is supported on \(mn\asymp X\). With the genuine twists of modulus one, numerical divisor Cauchy bounds its squared coefficient mass by
\[
  \sum_{v\asymp X}\left|\sum_{mn=v} E_m\beta_n (m/M_1)^{it_1}
                                       (n/M_2)^{it_2}\right|^2
  \ll \left(\sum_m |E_m|^2\tau(m)\right)
                  \left(\sum_n|\beta_n|^2\tau(n)\right)
  \ll X L^C e^{-c'_\eta L^{1-\gamma}}.
\]
The actual unit-character orthogonality modulo \(q=kT\gg X\) has only boundedly many represented integers in each unit class, so
\[
    \frac1{\phi(q)}\sum_{\chi\bmod q}
             |E_\chi(t_1)B_\chi(t_2)|^2
                   \ll X L^C e^{-c'_\eta L^{1-\gamma}}.             \tag{6}
\]
This is the same physical mean estimate as the companion's §3, now with the rare-error gain. It is unconditional. Multiplying by the trivial marked polynomial bound \(O(YL^C)\), and using Cauchy on each true separated left-right product, makes *all* terms with at least one occurrence of E negligible after the normalized major assembly. The other slot's analogous full squared moment is \(O(XY^2L^C)\) by the original physical coefficient bound (also for the truncated array, which is divisor-bounded). All rational choices, log separation coefficients and character normalization factors cost fixed log powers, and the total arc measure is \(O(L^C/Y)\). The stretched-exponential factor is therefore more than sufficient for an \(O_A(X Y L^{-A})\) error. No assumption about the number of bad characters was used to pay (6).

## 4. Uniform power saving of the retained rough slot, and sparse major closure

For the retained part of (4), fixed normalized log twists and the actual dyadic/smooth gates can be handled by (3) and partial summation on the genuine quotient \(m/d\). The character multiplier \(\chi(d)\) has modulus at most one; any induced unit residue factor has already been handled by the same small character expansion. Thus its separated polynomial, uniformly for every actual character modulo \(q=kT\) and the log-bounded frequencies from the companion's smooth real-phase separation, is
\[
\begin{split}
 |A_\chi^{\rm tr}(t_1)|
   &\ll_\epsilon X^\epsilon
      \sum_{\substack{d\le M_1^{1/10}\\P^+(d)\le z}}
                        (M_1/d)^{.9} \, L^C\\
   &\ll_\epsilon X^\epsilon M_1^{.9}(M_1^{1/10})^{.1}L^C
       =X^\epsilon M_1^{.91}L^C .
\end{split}
\]
No restriction on characters of high conductor is made in this step; it is exactly where the conditional zero-free input enters. Take \(\epsilon\) small in terms of the given lower scale exponent \(M_1\ge X^\eta\), and absorb log losses, to get
\[
                             |A_\chi^{\rm tr}(t_1)|\ll M_1^{.93}.  \tag{7}
\]
The good marked-character contribution was already arbitrarily-log-small by the companion's full physical mean bound and its actual high-moment mark test, uniformly for the divisor-bounded truncated coefficient as well. On the remaining common bad set \(\mathcal E_{kT}\) its proven cardinal is \(X^{o(1)}\), independently of the Möbius coefficients in (7). With \(M_1M_2\asymp X\), the actual divisor/log-bounded other-slot estimates \(|B_\chi|\ll M_2 L^C,\ |C_\chi|\ll Y L^C\), and \(\phi(T)\gg X/L^C\), we thus have the exact required true major residual bound
\[
 \frac1{\phi(T)}\sum_{\chi\in\mathcal E_{kT}}
        |A_\chi^{\rm tr}(t_1)B_\chi(t_2)C_\chi(t_0)|^2
    \ll X^{o(1)}\frac{M_1^{1.86}M_2^2Y^2}{X}L^C
    \ll X Y^2 X^{-.14\eta+o(1)}.
\]
It is uniform at the genuine separated frequencies and actual unit/residue box restrictions. By Cauchy it applies to the genuine bilinear product as needed, even if the two sides have different fixed twists. Multiply by the total major arc measure \(O(L^C/Y)\) and the original log-power coefficients and sum their original finite modes. The arbitrarily decaying smooth Fourier/Mellin tails were permitted to be paid by the unconditional full mean as in the original companion; the truncated and E arrays are still divisor-bounded. Add the error estimate (6) and the good-character part. This proves (1).

This result uses the actual original moving-target major kernel, including rational denominators sharing target primes, and obeys the physical rough-floor and separate-scale constraints. It does not prove the companion's minor determinant graph comparison, does not infer anything for a source slot not equal to the indicated rough Möbius function up to the allowed independent weights, and supplies no automatic fixed-even Goldbach conclusion. Without the hypothesized common zero-free half-plane, the full physical tail bound (6) survives but the uniform high-conductor ordinary Möbius estimate (3), and hence the residual step (7), is not proved by these arguments.


## Companion files

- [Major character localization](major-character-localization.md)
- [Physical root count](root-count.md)
