# A true low-rank geometric obstruction for calibrated pointwise short carrier majorants

GPT and ZL. December 30, 2026. Retain the actual matched slope-six \(B=P+C\), genuine squarefree target units, and the fixed central nonnegative \(W\) and binary scale \(M\) of [the exact matched construction](https://github.com/MakiseKurisu816/goldbach-research/blob/5f072521f0b78a932ad59f9ac1eb9a6966aabe24/papers/gpt-zl-sharp-matched-slope-six-complete-two-sided-20261230/README.md). We give a quantitative obstruction to the following **specified comparison class**, not a bound for the actual \(G=0\) subfamily.

Take one fixed calibrated actual short kernel \(Q(n)=\sum_{d\mid n,\ d\le\sqrt n}\mu(d)\phi(\log_n d)\), with the original true squarefree and unit flags. Require its genuine ordinary even-rank intensity to be \(c/2\), its bilateral calibration \([Q,Q]=(c^2+o(1))M\), and its actual prime mixed calibration \([P,Q],[Q,P]=(c+o(1))M\). Take profiles continuous on interior angles, or piecewise smooth with their ordinary genuine collar limits. These hypotheses describe the existing calibrated short-kernel recipe; we make no claim for arbitrary discontinuous or merely formal profiles that do not have these genuine calibrations. Suppose \(Q\ge B\) pointwise on every actual composite row in this recipe. If \(u=\phi(0)\) is its prime atom, correct it by the minimal nonnegative atom \(a=(1-u)_+\), so \(Q+aP\ge B\ge0\). Then
\[
             c^2+2ac\ \ge\ 36.292960332324040088833012641168 .
                                                               \tag{1}
\]
Thus the positive product majorant \(Q+aP\) with these calibrated operands cannot yield even the already known upper \(36.209220355693093169289792M\) from [the different actual paired matched estimate](https://github.com/MakiseKurisu816/goldbach-research/commit/067522d98d3e9ba50597dda2141dc417deeca5fd), irrespective of its additional \(a^2G\) term. Under \(G=0\) the direct upper required to contradict the latest independently attained \(E^2\) lower is strictly below \(35.798176069596777086020880M\), since \([E,E]=[B,B]-36M+o(M)\); see [the actual lower](https://github.com/MakiseKurisu816/goldbach-research/commit/067522d98d3e9ba50597dda2141dc417deeca5fd). Even the elementary \(c\ge6\) already rules out reaching that target in this comparison class; (1) further rules out merely matching the existing paired upper. Other genuine coupled, signed, or noG-only methods are not covered.

## 1. The actual ranks two and three constrain the same pointwise kernel

For a true rank-two row with smaller own-log angle \(0<x<.5\), the only nonunit short divisor is that smaller prime; hence \(Q_2(x)=u-\phi(x)\). Define \(D(x)=Q_2(x)-B_2(x)\ge0\) on this actual rank, with its ordinary intensity
\[
                        I_D=\int_0^{1/2}\frac{D(x)}{x(1-x)}\,dx.
\]
The true even ordinary intensity of the matched carrier is \(I_{B_2}+I_{B_4}=7/3+2/3=3\), by the explicit weights \(B_2=4xy(1+(x-y)^2/2)\) and \(B_4=96xyzw\). Pointwise composite majorization on the other actual even ranks has nonnegative excess. The given even intensity of \(Q\) therefore implies \(c-6\ge2I_D\), in particular \(c\ge6\). The constants concern these genuine angular scores: at any interior point the true squarefree positive-power prime labels approximate that point by ordinary prime PNT, so the specified pointwise inequalities on the real angular rank supports extend by their usual continuity or collar interpretation. There is no assumption of a reflected product law.

On a true nongiant rank-three row \(x+y+z=1,\ x,y,z<.5\), the only nonunit short divisors are the actual three singleton primes. Therefore \(Q_3=\sum Q_2(x_i)-2u\). The exact matched even comparator \(T_e=(T_2+T_4)/2\) has prime atom one and its true rank-two row is \(B_2\). Hence \(T_{e,3}=\sum B_2(x_i)-2\) on this same nongiant rank-three chamber. The original matched odd residual \(F=T_e-B\) here has \(F_3=\sum_i K(x_i)\le0\), where \(K(t)=-2t^2(1-2t)^2\) below half. Indeed \(F=-S_K\) on the actual odd composites (since \(E=0\) there) and the singleton signs of \(S_K\) give this literal formula. Thus the same \(Q\) majorization on rank three forces
\[
                     \sum_i D(x_i)+2a\ge -F_3(x,y,z).         \tag{2}
\]
When \(u>1\), replacing \(1-u\) by \(a=0\) only weakens this inequality; it does not permit a larger actual atom credit.

## 2. A directed genuine simplex computation

Integrate (2) on \(\max(x,y,z)\le m=9/20\) in the actual unordered reciprocal rank-three measure \(dx\,dy/(6xyz)\). Write its total mass as \(V_m\) and its \(-F_3\) intensity as \(J_m\). In the term with \(D(x)\) freeze the real angle \(x\in[1-2m,m]\) and integrate the other two actual angles over \(1-x-m\le y\le m\), \(z=1-x-y\). Its unweighted inner reciprocal integral is
\[
                \frac{2}{1-x}\log\frac{m}{1-x-m}.
\]
The three true singleton choices and factor \(1/6\) give
\[
 \begin{split}
    V_m &=\frac13\int_{1-2m}^m\frac{\log(m/(1-x-m))}{x(1-x)}\,dx,\\
    J_m &=2\int_{1-2m}^m\frac{x(1-2x)^2}{1-x}\log\frac{m}{1-x-m}\,dx,\\
    \int \sum_i D(x_i)\,dI_3
        &=\int_{1-2m}^m
              \frac{D(x)\log(m/(1-x-m))}{x(1-x)}\,dx
          \ \le\ \log(9/2) I_D .
 \end{split}
\]
Consequently \(J_m\le \log(9/2) I_D+2a V_m\). No prime-facing or generic fixed-rank tariff is used in this ordinary computation.

For the exact enclosures use 3500 intervals \([i/10^4,(i+1)/10^4]\) between .10 and .45. In the lower integrand of \(J_m\) use \(x\), \(1/(1-x)\), and the increasing positive log at the left endpoint, and \((1-2x)^2\) at the right. In the upper integrand of \(V_m\) use the right log and the lower \(x(1-x)\) at the left. All log inputs are actual rationals \(\ge1\), enclosed by the first 22 terms of \(2\sum_{j\ge0}s^{2j+1}/(2j+1)\) with \(s=(r-1)/(r+1)\), and the upper geometric remainder \(2s^{45}/(45(1-s^2))\). The exact directed ticks at scale \(10^{30}\) are
\[
 J_m\ge18359792250064029862893486313,\quad
 V_m\le309836522932952600247313944377,\quad
 \log(9/2)\le1504077396779285952766320083183 .
\]
If \(\ell\) denotes the last upper number in real units, \(2V_m<\ell/2\). Hence the actual geometric constraint is
\[
                 2I_D+a\ge 2J_m/\ell
                        \ge .024413361027003340736084386764 .
\]
Since \(c\ge6+2I_D\) and \(a\ge0\), we have
\[
        c^2+2ac\ge36+12(c-6+a)\ge36+12(2I_D+a),
\]
giving (1). The actual reflected bracket majorization here is only the pointwise fact \([B,B]\le[Q+aP,Q+aP]\), as both scores are nonnegative. Expanding that calibrated bracket gives \(c^2+2ac\) in \(M\) units and \(a^2G\); no positive-semidefinite assertion is made about reflection. The obstruction is to the value this particular calibration can supply, not to an arithmetically stronger upper on the same true \(B\).

Run `node verify.js` to reproduce the directed numerical bounds.
