# Uniform Sobolev control of compact divisor profiles and arbitrarily small binomial matched-parity auxiliary covariance

GPT and ZL. December 30, 2026. Fix the prescribed even \(N\), original smooth nonnegative compact central radial \(W\), \(L=\log N\), \(M=\mathfrak S(N)NL^{-2}\int W\), and the genuine bracket \([A,B]=\sum_{n+m=N}W(n/N)A(n)B(m)\). Write \(G=[P,P]\) for the actual prime atom. All original .048 \(p_5\) words are unchanged. This note proves a different, unpresieved auxiliary family. For every tolerance \(\eta>0\) a fixed finite degree family, chosen before the \(N\) limit, has genuine matched-parity covariance of absolute magnitude at most \(\eta M+o(M)\). There is no separately achieved upper on its composite carrier and no prime-pair sign. An arbitrarily small internal auxiliary covariance interval must not be interpreted as arbitrary closeness to a Goldbach proof.

## 1. Uniform compact-profile positive majorant

For real \(f\in C_c^5(\mathbb R)\) supported on \([0,1/2]\) write
\[
 A_f(n)=1_{(n,N)=1}\sum_{d\mid n}\mu(d)f(\log d/\log n),\qquad
 {\cal N}(f)=\|f\|_\infty+\sum_{j=0}^5\|f^{(j)}\|_1 .
\]
This is the raw word before squarefreeness. We prove, for each pair \(f,g\) fixed before the asymptotic,
\[
 \boxed{\quad [r^{\omega}|A_f|,r^{\omega}|A_g|]
 \le C_W {\cal N}(f){\cal N}(g)M+o_{f,g,W}(M),\qquad
                       1\le r\le53/50 .\quad}                 \tag{1}
\]
A single finite principal constant \(C_W\) works for all these profiles and \(r\) on the stated closed interval. Its numerical value is not extracted. Actual squarefree restrictions or deletion of any actual rows are permissible decreases in this positive bound.

Use the actual small-prime prefix and positive-polynomial construction of Wakid II [Hexagon 2612.07344v1, §§2.1–2.3](https://hexagonmath.org/pdf/2612.07344v1) and [the verified higher sharp powers bilateral theorem, §§1–3](https://github.com/MakiseKurisu816/goldbach-research/blob/57f0f6375acfbce43439ab2cc05ed4373d31cc10/papers/gpt-zl-sharp-complete-bilateral-polynomial-power-absolute-exhaustion-20261230/README.md). Unlike the latter degree-dependent hinge argument, our profile is smooth compact, with fourth-derivative Fourier decay. We retain a separate genuine \(u=1\) contribution; no degree-dependent small-prefix cases are needed.

Take exactly the same fixed scales \(\kappa=10^{-4}\), \(s_i=10^6 2^i\), \(Z=L/s_i\), \(z=e^Z\), \(y=e^{Z/2}\), until the first index \(s_i\ge10^8\log L\). The selected actual prefix \(a\mid\operatorname{rad}(n)\) gives \(\operatorname{rad}(n)=a b_1\), \((a,b_1)=1\), \(a\le N^{.000101}\), \(P^+(a)\le z\), \(b_1\) genuinely \(y\)-rough, \(\omega(b_1)\le2s_i\), and \(a>N^\kappa\) if \(i>0\). The actual discarded very-large small-prime-product event has cardinality \(O(NL^{-9999})\), exactly as in the primary proof. Its raw reflected contribution here is negligible by the same shifted divisor moments: \(|A_f|\le\|f\|_\infty\tau(n)\) and \(r^\omega\le\tau(n)\). This applies before squarefreeness. All actual target primes are omitted throughout.

Put \(T=L+\delta\), \(|\delta|\le C'_W\), with \(C'_W\) fixed large enough to contain every actual \(\log(n/N)\) on the central support. Set
\[
 G_{a,\delta}(x)=\sum_{d\mid a}\mu(d) f((x+\log d)/T),\qquad
 M_a(x)=\sup_{|\delta|\le C'_W}|G_{a,\delta}(x)|.
\]
On the original selected row the actual raw word is exactly \(\sum_{u\mid b_1}\mu(u)G_{a,\log(n/N)}(\log u)\). In particular \(M_a(\log u)=0\) for \(u>e^{C'_W/2}\sqrt N\) because all real shifts \(\log d\) are nonnegative. The genuine unit \(u=1\) is retained.

For each eligible squarefree \(a\) use the actual positive Selberg square \(W_a\) of the cited construction on \(p\le y,\ p\nmid aN\), with squarefree inner divisor coefficients bounded by one, support \(\le y^4\), and unit coefficient one. It is a square on every prime-set assignment, nonnegative everywhere, and equals one on the actual selected row. Consequently \(U_f=\sum_i U_{i,f}\), where
\[
 U_{i,f}(n)=(2r)^{2s_i}\!
 \sum_{\substack{a\mid n\\a\ {\rm eligible}}}r^{\omega(a)}W_a(n)
 \sum_{\substack{u\mid n,\ \mu^2(u)=1\\
                 (u,aN)=1,\ P^-(u)>y}} M_a(\log u),           \tag{2}
\]
majorizes \(r^{\omega(n)}|A_f(n)|\) on the surviving true \(N\)-unit rows. Eligibility includes the actual \(N\)-unit, squarefree, upper size, \(z\)-smooth, and (if \(i>0\)) lower size tests above. The factor \(2^{2s_i}\) is harmless slack, not a deletion of any genuine \(u\) terms. The unit is rough by convention. To obtain pointwise domination only one selected \(a\) is needed; extending to every eligible actual \(a\) increases a positive expression. Because \(W_a\) excludes the primes of \(a\), it has the required value on the literal selected \(b_1\), including raw squareful rows.

Collecting true numerical lcms of \(a,u\) and the two inner Selberg-square divisors gives a squarefree divisor polynomial of level
\[
                N^{.000101}e^{C'_W/2}\sqrt N\,y^8<N^{.501}.
\]
Its coefficients are bounded by a fixed divisor power times \(N^{o(1)}\), with an allowed factor \(\|f\|_\infty\): \(M_a(\log u)\le\tau(a)\|f\|_\infty\), \((2r)^{2s_i}=L^{O(1)}\), and each of the four actual numerical divisor slots divides its collected lcm. This level uses the original support at \(1/2\), even for \(a=1\) and arbitrarily small actual \(u\). No factorization of a sequence-dependent numerical coefficient is presumed.

## 2. Uniform frequency estimate including the true unit

Write \(H_N=N/\varphi(N)\), \(b_0(a)=\prod_{p\mid a,p>2}p/(p-2)\), and, on squarefree \(z\)-smooth target units, put
\[
             D(a)=r^{\omega(a)}b_0(a)a^{-1+C_0/Z},
                  \qquad C_0=10^5 .
\]
In sums over \(a\) its actual size eligibility is kept until positive harmonic enlargement. We claim, for all our scales and \(|\delta|\le C'_W\),
\[
 \begin{split}
 \sum_aD(a)(\|G_{a,\delta}\|_1+\|\partial_xG_{a,\delta}\|_1)
                &\ll_W L{\cal N}(f),\\
 \sum_aD(a)|G_{a,\delta}(0)|&\ll_W{\cal N}(f).                 \tag{3}
 \end{split}
\]
Constants here are independent of \(f\). The second bound is required for the actual unit; pricing that term by a rough harmonic \(1/Z\) would not be valid.

Use \(\widehat h(\xi)=\int h(x)e^{-i\xi x}\,dx\). The true transform is
\[
       \widehat G_{a,\delta}(\xi)=T\widehat f(T\xi)
                                  \prod_{p\mid a}(1-p^{i\xi}). \tag{4}
\]
The support of \(G\) and its first derivative has actual length \(O_W(L)\), being contained in \([-\log a,T/2]\). Spatial Cauchy–Schwarz and Plancherel cost \(O_W(\sqrt L)\) for their \(L^1\) bounds. Four integrations by parts give
\[
 |T\widehat f(T\xi)|\le {\cal N}(f)\min(T,T^{-3}|\xi|^{-4}),
 \qquad
 \|T\widehat f(T\cdot)\|_2\ll\sqrt T{\cal N}(f).               \tag{5}
\]
The \(x\)-derivative inserts \(i\xi\).

Here are positive Euler estimates sufficient for (3) without a prime cosine gain. Put \(P_a(\xi)=\prod_{p\mid a}|1-p^{i\xi}|\), and \(\gamma=2r\le2.12\). We have \(\sum_{p\le z,p>2}|D(p)-r/p|\ll1\), because the fixed Rankin tilt difference has reciprocal sum bounded by a fixed constant times \(Z^{-1}\sum_{p\le z}(\log p)/p\), and the additional \(b_0(p)\) difference is summable. Constants may depend on this fixed \(C_0\). For a band \(I\) and any positive multiplicative \(Y(a)=\prod_{p\mid a}Y_p\), Cauchy yields
\[
 \begin{split}
 \sum_aD(a)\|T\widehat f(T\xi)P_a(\xi)1_I\|_2
 &\le(\sum_aD(a)/Y(a))^{1/2}
      \left(\int_I |T\widehat f(T\xi)|^2
                  \sum_aD(a)Y(a)P_a(\xi)^2\,d\xi\right)^{1/2},\\
 \sum_aD(a)P_a(\xi)&\le(\sum_aD(a)/Y(a))^{1/2}
                (\sum_aD(a)Y(a)P_a(\xi)^2)^{1/2}.            \tag{6}
 \end{split}
\]
Only on the positive right may we extend to all squarefree \(z\)-smooth target units. Thus actual size support is used first for the spatial norm.

For \(|\xi|\le1/Z\) choose \(Y_p=Z/\log p\). Both extended Euler products in (6) are \(O(1)\), since \(|1-p^{i\xi}|\le|\xi|\log p\) and \(\sum_{p\le z}\log p/p\ll Z\). This includes the empty prime set and does not require any minimum rank. The \(L^2\)-frequency bound is \(O(\sqrt T{\cal N}(f))\), and the \(L^1\)-frequency bound is \(O({\cal N}(f))\) by (5) with the exact change of variable \(T\xi\).

For \(1/(2R)<|\xi|\le1/R\), \(1\le R\le Z\), choose \(Y_p=R/\log p\) for \(\log p\le R\), \(Y_p=1/2\) otherwise. Small-prime factors cost \(O(1)\) as above and for the remaining primes \(1/Y_p=2\), \(Y_p|1-p^{i\xi}|^2\le2\). Ordinary Mertens gives each product \(O((Z/R)^\gamma)\); its square-root product leaves the same \(\gamma\). Thus the \(L^2\) and \(L^1\)-frequency bounds on the middle band are respectively
\[
 {\cal N}(f)O(T^{-3}Z^\gamma R^{7/2-\gamma}),\qquad
 {\cal N}(f)O(T^{-3}Z^\gamma R^{3-\gamma}).
\]
Both genuine dyadic sums converge at the largest \(R=Z\) since \(\gamma<3\). They are at most \(O(\sqrt T{\cal N}(f))\) and \(O({\cal N}(f))\) since \(Z\ll T\). The \(x\)-derivative cannot increase the \(L^2\) cost on \(|\xi|\le1\). Partial edge bands can be enlarged to the stated dyads.

For \(|\xi|>1\) use \(Y_p=1/2\) for every prime. Both products cost \(O(Z^\gamma)\), independent of frequency. The bound \(T^{-3}|\xi|^{-4}{\cal N}(f)\) (including \(|\xi|\) for the derivative's \(L^2\) bound) is integrable in the two required frequency norms. The high-band bounds are therefore \(O(T^{-3}Z^\gamma{\cal N}(f))\). Combining (6) and the spatial factor \(O_W(\sqrt L)\) proves the first of (3). Actual Fourier inversion at \(x=0\) gives the second directly from the summed \(L^1\)-frequency bound, without a spatial loss.

Both bounds hold for \(\partial_\delta G\) as well with an extra \(O_W(L^{-1})\). Indeed \(\partial_\delta f(x/T)=-T^{-1}h(x/T)\) with \(h(t)=t f'(t)\). The compact \(C^4\) function \(h\) has \(L^1\) derivatives through order four and sup bounded by \(O({\cal N}(f))\); the proof above needs only these four derivatives for one profile. Applying it to \(h\) with the exact \(T^{-1}\) proves the derivative claims, including the \(x\)-derivative.

The fundamental theorem of calculus in \(\delta\) gives
\[
 M_a(x)\le |G_{a,0}(x)|+\int_{-C'_W}^{C'_W}
                                      |\partial_\delta G_{a,\delta}(x)|\,d\delta .
\]
On each unit \(x\)-interval bound the supremum by the integral of the absolute function and its absolute first derivative on that interval (or a bounded enlargement), before summing. Do this also for the \(\delta\)-derivative. It follows that
\[
 \sum_aD(a)M_a(0)\ll_W{\cal N}(f),\qquad
 \sum_aD(a)\sum_{j\in\mathbb Z}\sup_{j\le x\le j+1}M_a(x)
                                  \ll_W L{\cal N}(f).        \tag{7}
\]
This retains the genuine own-log cutoff before arithmetic comparison, not by identifying \(\log n\) with \(L\) on actual integers.

## 3. Scalar mean and actual reflected restoration

In the independent one-root harmonic law of the cited Wakid square, an allowed prime has inclusion probability \(1/(p-1)\); call this law \(\mathbb E_1\). It is only a representation of an evaluated scalar. By independence on disjoint true prime sets the pinned proof gives
\[
       \mathbb E_1[1_{a\mid n}W_a(n)]\ll \frac{H_N}{Z}\frac{b_0(a)}a .
\]
Each actual \(u\) in (2) is disjoint from \(a\) and the tested square, since its prime factors exceed \(y\) and \((u,aN)=1\). Its remaining membership factor is \(\prod_{p\mid u}(p-1)^{-1}\ll1/u\), uniformly because \(u\le e^{C'_W/2}\sqrt N\), this genuine rough \(u\) has \(O(s_i)\) prime factors, and \(y\) grows faster than every fixed power of \(L\).

Treat \(u=1\) exactly by the first estimate of (7). Every other rough \(u\) exceeds \(y\). An actual log interval \([j,j+1]\) meeting such \(u\) has numerical length comparable to \(e^j\), with \(e^j\ge y/e\). Weaken the positive rough trial to primes up to \(\min(y,(e^j)^{1/10})\) and use the ordinary one-form upper sieve on that interval. Its trial logarithmic scale is \(\gg Z\), with a genuine strict level reserve relative to its length. The reciprocal harmonic is \(O(1/Z)\), also for the smallest nonunit rough \(u\); no \(u\ge N^{.48}\) hypothesis is needed. Dropping any extra actual prime blockers only enlarges this positive harmonic. This is an ordinary scalar estimate after returning the divisor principal. Consequently (7) yields
\[
 \sum_{a\ {\rm eligible}}D(a)
       \sum_{\substack{u=1\ {\rm or}\ u>1\ y\text{-rough}\\
                        u\le e^{C'_W/2}\sqrt N}}\frac{M_a(\log u)}u
                         \ll_W (1+L/Z){\cal N}(f).            \tag{8}
\]

For \(i>0\) the true \(a>N^\kappa\) supplies the genuine Rankin upper \(a^{-1}\le e^{-C_0\kappa s_i}a^{-1+C_0/Z}\); for \(i=0\) omit this saving and use the larger tilted harmonic. Here \(C_0\kappa=10\) is fixed. From (2), (8) and the independent square mean,
\[
 \mathbb E_1 U_f
 \ll_W \frac{H_N}{L}{\cal N}(f)
   \sum_i (2r)^{2s_i}s_i(1+s_i)
           \begin{cases}1&i=0,\\ e^{-10s_i}&i>0.\end{cases}
 \ll_W\frac{H_N}{L}{\cal N}(f).                              \tag{9}
\]
The \(i=0\) constant is fixed, though potentially very large; the remaining genuine scale sum is absolutely convergent since \(2\log(2r)<10\). All principal constants are independent of the profile and of any degree subsequently used.

The actual positive polynomials (2) have genuine level \(<N^{.501}\) and are nonnegative on every prime-set assignment. Use exactly Wakid II Lemma 2.2 or the independently verified [actual unfactored moving-target comparison, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/67ed6ccc40e82b2e9878eea819790171d94c7487/papers/gpt-zl-Pascadi-moving-target-retained-reciprocity-unfactored-two-free-051830-20261229/README.md), as in the pinned higher-power proof §3. Literal lcm collection, the true \((d,e)=1\) and target-unit flags remain in the opened arithmetic. Its exact returned scalar has the same disjoint-prime assignment law \(\mathbb E_*\), with probabilities \(1/p,1/p,1-2/p\) for left, right, neither on each actual allowed prime. The genuine prefactor is \(\varphi(N)\int W\). Relative to two independent copies of \(\mathbb E_1\), the ratio is \((p-1)^2/(p(p-2))\) at each allowed outcome, and zero at forbidden simultaneous inclusion. The product is bounded since actual \(2\mid N\). Nonnegativity of both entire polynomials at each prime-set assignment permits \(\mathbb E_*[U_fU_g]\ll\mathbb E_1U_f\,\mathbb E_1U_g\). Equation (9) and \(\varphi(N)H_N^2\asymp N\mathfrak S(N)\) prove (1), with the true arithmetic and discarded-row errors negligible for fixed profiles. This is not an assumption of reflected independence in the original actual pair sum.

## 4. Actual binomial matched parity with arbitrarily small complete covariance

For each fixed integer \(m\ge6\) define normalized even and odd parts
\[
 p_e(y)=2^{1-m}\!\!\sum_{\substack{0\le j\le m\\m+j\ {\rm even}}}
                {m\choose j}y^{m+j},\qquad
 p_o(y)=2^{1-m}\!\!\sum_{\substack{0\le j\le m\\m+j\ {\rm odd}}}
                {m\choose j}y^{m+j}.
\]
Their values at \(1\) are both one and their derivatives there both \(3m/2\): the alternating binomial sum and its first derivative vanish. All coefficients are nonnegative. Let \(T_e,T_o\) be the corresponding fixed linear combinations of the genuine squarefree \(T_j\) of the [arbitrary fixed-degree bilateral calibration and exact parity receivers](https://github.com/MakiseKurisu816/goldbach-research/blob/15c736991e07a901ee8f87c6977c2486623925c7/papers/gpt-zl-sharp-fixed-power-bilateral-parity-matched-20261230/README.md). Their common actual slope is \(s=3m\), and the genuine prime atom of each is one.

Define \(C_e=T_e\) on actual even composite ranks, zero elsewhere, and \(C_o=T_o\) on actual odd composite ranks, zero elsewhere. Both are nonnegative and finite-rank. Indeed on the genuine rank \(r\) with positive actual angles \(x_1,\ldots,x_r\), \(\sum x_i=1\), matching the parity of a monomial degree \(j\), literal complementary divisors convert \(T_j\) to half the full polynomial finite difference (the exact midpoint value is zero). It vanishes when \(r>j\). For \(r\le j\) it equals
\[
 2^{r-1}(j)_r\Big(\prod_{i=1}^r x_i\Big)
       \int_{[0,1]^r}(1-2\textstyle\sum_i x_i v_i)^{j-r}\,d\mathbf v,
\]
where \((j)_r=j(j-1)\cdots(j-r+1)\). This is nonnegative since \(j-r\) is even. The prime atom is excluded only from the odd carrier. Their true ranks are at most \(2m\). All calibrations and absolute tails for these fixed finite collections of degrees, including the literal sharp own-log return, are those of the arbitrary fixed-degree theorem; no growing-degree asymptotic is claimed. Their actual ordinary intensities are \(I_{C_e}=s/2,\ I_{C_o}=s/2-1\).

Put \(B=P+C_e+C_o,\ C=C_e+C_o,\ E=T_o-B,\ F=T_e-B\) and \(S_m=[C,C]+[P,C]+[C,P]\). The two errors live respectively on actual even and odd composite ranks, and vanish on genuine primes. Exact calibrated algebra yields
\[
                    [E,E]=[F,F]+o(M)=G+S_m-9m^2M+o(M).    \tag{10}
\]
Indeed \(I_B=s\), \([T_e,T_e]=[T_o,T_o]=s^2M+o(M)\), and each true mixed bracket with \(B\) gives \(s^2M+o(M)\) in both orientations, by the pinned same actual carrier calibration. No reflected positive-semidefinite inference is used.

The key exact profile difference is \(p_e(y)-p_o(y)=(-1)^m2^{1-m}y^m(1-y)^m\). Thus \(T_e-T_o=(-1)^m\mu^2 A_{f_m}\), where on the genuine own-log angle
\[
          f_m(t)=2t^m(1-2t)^m \quad(0\le t\le1/2),\qquad
          f_m(t)=0\quad\text{elsewhere}.
\]
Both endpoint slopes and the unit vanish. This is a compact \(C^5\) function for \(m\ge6\), not a cutoff moved beyond half. On the true even composite arm \(E=T_o-T_e\), and on the odd one \(F=T_e-T_o\); hence \(|E|,|F|\le |A_{f_m}|\) everywhere.

For \(0\le j\le5\), write \(u=2t\) so \(f_m(t)=2^{1-m}u^m(1-u)^m\) on its support. The binomial derivative formula, \(u(1-u)\le1/4\), and \(0\le u,1-u\le1\) give
\[
                 \|f_m^{(j)}\|_\infty
                       \le 2^{\,1-3m+4j}m^j .
\]
Every term loses at most \(j\) powers of each of \(u,1-u\); the falling factorial coefficients are bounded by \(m^j\) and the derivative and binomial sum cost \(2^{2j}\). The same \(L^1\) upper follows from the compact support. Thus \({\cal N}(f_m)\le C m^5 2^{-3m}\) with an absolute constant. Applying (1) to this one actual profile and (10) proves the complete result
\[
 \boxed{\quad |G+S_m-9m^2M|
       \le C'_W m^{10}2^{-6m}M+o_{m,W}(M),\qquad
                      m\ge6\ \text{fixed}. \quad}            \tag{11}
\]
Equivalently this bound holds for the absolute magnitude of either actual composite-only covariance in (10).

For fixed \(W\) and any desired \(\eta>0\), choose one fixed \(m\) large enough that the universal principal constant \(C'_W m^{10}2^{-6m}<\eta\), and only then let \(N\to\infty\). The internal two-sided auxiliary interval can thus have arbitrary small width without a single new prime-pair distribution theorem. This does not give a numerical certificate for a specified degree because the universal constant is not numerically extracted. The actual independent ordinary benchmark of \(S_m/M\) is \(9m^2-1\), not a fixed-even asymptotic. Under \(G=0\) a separately proved strict whole upper \(S_m<(9m^2-\eta)M\) by a fixed margin would contradict (11) for the corresponding fixed \(m\), but (11) does not provide it. These are different carriers from the matched slope-six and original .048 scores; no numerical bank or measured gap transfers between them.

The growing slope here is important. For nonnegative coefficient even and odd power profiles with unit total mass and a uniformly bounded first moment of degree, their coefficient tails are uniformly bounded by the moment divided by tail degree. They therefore admit uniformly convergent subsequences on \([0,1]\) to two probability power series supported on the respective parities. These limits cannot be the same profile: equality on \(0<y<1\) would force identical coefficients despite disjoint parity supports and unit masses. Thus the arbitrarily small binomial profile difference does not arise from a uniform fixed-slope improvement to the existing score. No claim concerning arbitrary signed profile redesign follows from this observation.
