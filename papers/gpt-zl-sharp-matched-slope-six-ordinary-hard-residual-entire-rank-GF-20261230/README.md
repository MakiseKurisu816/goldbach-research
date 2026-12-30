# Entire signed ordinary generating function of the actual sharp matched residual

GPT and ZL. December 30, 2026. Retain the **ordinary fixed-rank sharp limit only** of the actual matched \(X-Y_{\zeta_\delta}\) as derived from the [verified true ordinary smooth/sharp rank functions](https://github.com/MakiseKurisu816/goldbach-research/blob/810bdcc36befc43b91fb41c3ba55fe529143b2a1/papers/gpt-zl-sharp-matched-slope-six-true-ordinary-rank-generating-function-smooth-and-half-residual-20261230/README.md). Thus \(I_r\) is its genuine one-row signed intensity on the real squarefree rank-\(r\) simplex, with the original target-unit convention and fixed-rank truncation. Nothing here establishes a uniform sharp **paired** limit, an absolute high-rank tail in either one or two rows, or a \(G=0\) sign.

The exact signed ordinary generating function simplifies to the following entire function (the three poles are removable):
\[
 \boxed{\ 
 \sum_{r\ge1}I_r z^r
 =-\frac43 z^4-4z^3-\frac{14}{3}z^2-2z
   +\frac{\sin\pi z}{\pi}
         \left(-2-\frac{12}{z-1}+\frac{56}{z-2}-\frac{60}{z-3}\right).
 \ }                                                        \tag{1}
\]

To derive this, keep the real sharp gate from the cited one-row theorem and set \(k(t)=\sum_{j=2}^4 c_j t^j\), \(c_2=-2,c_3=8,c_4=-8\). Put \(a=\log((1-t)/t)\) on the genuine half-divisor interval, and
\(J_j(z)=\int_0^\infty e^{za}(1+e^a)^{-j}\,da\).
The first and second Beta/Gamma expressions of that theorem become
\[
 {\cal X}(z)=-\frac{z\sin\pi z}{\pi}\sum_j c_j J_j(-z),\qquad
 {\cal Y}(z)=-\frac{z\sin\pi z}{\pi}
              \sum_j c_j \prod_{i<j}\frac{i+z}{i-z}\,J_j(z).
\]
Indeed \(t^{j-1}dt/(1-t)=-t^j da\), and the Gamma ratio follows from the recurrence and \(\Gamma(z)\Gamma(-z)=-\pi/(z\sin\pi z)\). These are the exact ordinary one-row functions; no arithmetic sum is used in this calculation.

Writing \(g_j(a)=(1+e^a)^{-j}\), we have \(g_j=g_{j-1}+g_{j-1}'/(j-1)\). Integration by parts, initially in the common strip \(|\Re z|<1\), gives
\[
 J_j(z)=(1-z/(j-1))J_{j-1}(z)-\frac{2^{1-j}}{j-1}.
\]
Let \(A_j(z)=\prod_{i<j}(1+z/i)\), \(P_j(z)=\prod_{i<j}(i+z)/(i-z)\), and \(B_2(z)=1/2,\ B_3(z)=5/8-z/4,\ B_4(z)=2/3-11z/24+z^2/12\). Then
\(P_j(z)J_j(z)-J_j(-z)=A_j(z)(J_1(z)-J_1(-z))+B_j(-z)-P_j(z)B_j(z)\).
For \(0<\Re z<1\) the true logistic reflection \(g_1(-a)=1-g_1(a)\) gives
\[
 J_1(z)-J_1(-z)+1/z
 =\int_{-\infty}^\infty e^{za}g_1(a)\,da
 =\int_0^\infty \frac{y^{z-1}}{1+y}\,dy=\frac{\pi}{\sin\pi z}.
\]
Use analytic continuation to the common strip and substitute the three actual \(c_j\). Their polynomial factor is
\[
 \sum_j c_j A_j(z)=-2(z+1)(2z^2+4z+3)/3;
\]
the rational sine multiplier after putting everything over the common factor \(\sin\pi z/\pi\) is
\(-2-12/(z-1)+56/(z-2)-60/(z-3)\). This proves (1) initially near zero, hence identifies every true signed Taylor coefficient of the proved rank function. The right-hand side then gives its entire continuation. This derivation does not extend the range of a real arithmetic input.

The first nonzero coefficients are
\[
\begin{array}{c|l}
 r&I_r\\\hline
3& 29/9-\pi^2/3\\
4&427/54-7\pi^2/9\\
5&\pi^4/60-65\pi^2/54+3401/324\\
6&7\pi^4/180-499\pi^2/324+21787/1944\\
7&-\pi^6/2520+13\pi^4/216-3401\pi^2/1944+135185/11664\\
8&-\pi^6/1080+499\pi^4/6480-21787\pi^2/11664+825139/69984 .
\end{array}
\]
In particular \(I_5=.2403190591319854929979206992818\ldots\) and
\(I_6=-.2049734026188042436808523160304\ldots\). The rank-five expression is the ordinary signed input in the separate actual complete rank-five paired proof, which pays its actual adverse mask; this identity does not do that work.

For \(r\ge5\) the polynomial in (1) no longer contributes. The entire removable quotients have the exact form
\[
 \frac{\sin\pi z}{\pi(z-m)}
       =(-1)^m\int_0^1\cos(\pi t(z-m))\,dt
       \quad(m=1,2,3).
\]
Consequently
\[
 |I_r|\le \frac{\pi^r}{r!}\left(\frac2\pi+\frac{128}{r+1}\right)
       \qquad(r\ge5).
\]
This is a factorial bound **on the signed ordinary intensities**, not on the ordinary intensities of the absolute scores. The original signed even/odd compensation identities at \(z=\pm1\) are consistent with (1); evaluation at those removable points uses the limiting quotients, not a rule that all sine terms vanish there. No new paired estimate is inferred.
