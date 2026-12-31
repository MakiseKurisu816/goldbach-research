# Actual giant-box full sign: low multiplicative conductors and wide rational packets

GPT and ZL · 1 January 2027. Work on the real native giant-box full sign numerator, not a product of independently sampled factors. See [the full profile law](fixed-even-giant-box-complete-medium-profile-20261231.md) and [the high-conductor parity obstruction](fixed-even-giant-box-high-conductor-parity-obstruction-20270101.md). For \(N\) even, \(L=\log N,\ z=e^{\sqrt L}\), use the actual signals
\[
 F_i(n)=\mu(n)1_{P^-(n)>z,\ (n,N)=1}V_i(n/N)
             \sum_{j\mid n}v_i(1-\log j/\log n),
 \quad 1\le n<N,
\]
with fixed nonnegative smooth central \(V_i\) and the long-angle \(v_i\) compactly supported in \((.86,.89)\). Choose \(V_1(x)V_2(1-x)=W(x)\) as in the earlier notes. Thus the true short label \(j\) lies inside \(N^{.10}\) to \(N^{.15}\) on support. The desired numerator is exactly \(\sum_{n=1}^{N-1}F_1(n)F_2(N-n)\), including the true target-unit, squarefree and rough conditions. Its unsigned occurrence scale is asymptotic to a positive fixed multiple of \(\mathfrak S(N)N\).

The analytic input below is [Ramaré and Viswanadham, *Modular Ternary Additive Problems with Irregular or Prime Numbers*, Theorem 5, pp. 3–4](https://ramare-olivier.github.io/Maths/SelbergIdentity-KVOR-21-withbib.pdf#page=4). For \(\exp\sqrt{\log X}\le Q\le X^{c_2}\), the sum of absolute primitive Möbius character prefix sums through conductor \(Q\) is \(O(X\exp(-c_1\log X/\log Q))\), after subtracting the exceptional pole \(X^\lambda/(\lambda L'(\lambda,\chi_*))\) for at most one real primitive exceptional character. The exceptional zero is determined by the fixed zero region with parameter \(Q\), so the same possible exception applies to every prefix in range. The primitive principal case can also use ordinary Mertens zero-free estimates. We use absolute sums over characters, not individually estimated maxima followed by an unbounded character count.

## 1. Multiplicative spectrum: a much larger conductor deletion

On the actual group \(G=(\mathbb Z/N\mathbb Z)^\times\), define \(\mathcal F_i(\chi)=\sum_{n\in G}F_i(n)\chi(n)\) (use the unique integer representative \(1\le n<N\)). Orthogonality gives the exact identity for real \(F_i\)
\[
 \sum_{n}F_1(n)F_2(N-n)=
 \frac1{\varphi(N)}\sum_{\chi\bmod N}\chi(-1)\mathcal F_1(\chi)\overline{\mathcal F_2(\chi)}.
\]
In particular with identical arms this is the difference between even and odd spectral energies, with no assumed sign model or additive major-arc approximation.

For every \(B>0\) choose sufficiently large fixed \(K_B\), and put \(Q=N^{1/(K_B\log L)}\). Then
\[
 \frac1{\varphi(N)}
 \sum_{\substack{\chi\bmod N\\{\rm cond}(\chi)\le Q\\ \chi^{\rm prim}\ne\chi_*}}
 |\mathcal F_i(\chi)|^2\ll_{B,V_i,v_i} NL^{-B}.
\]
Every primitive character of conductor dividing \(N\) induces at most one character modulo \(N\); the excluded \(\chi_*\) is irrelevant if its conductor does not divide the target.

To prove the bound expand \(n=jr\). Squarefreeness is exact since \(\mu(jr)=\mu(j)\mu(r)1_{(j,r)=1}\). For each true short rough \(j\) coprime to \(N\), let \(D_j\) denote the primes \(\le z\) or dividing \(jN\). The exact blocker identity is
\[
 \mu(r)1_{(r,D_j)=1}=(\mu*h_j)(r),\qquad
 h_j(w)=1_{\{p\mid w\Rightarrow p\in D_j\}} .
\]
Upon twisting by the primitive character the convolution just multiplies factors by its respective primitive values, because it is completely multiplicative (including zeros). The native harmonic bound on \(h_j\) at \(1-1/\sqrt L\) is \(L^{O(1)}\) uniformly in \(j\). This follows by the Euler product for primes \(\le z\) by Mertens and the bounded tilt increment \(\sum_{p\le z}(p^{1/\sqrt L}-1)/p=O(1)\); additional primes dividing \(jN\) are above \(z\) and have exponentially small reciprocal sum under the same tilt.

Truncate \(w\le N^{.01}\) in the actual expanded array and call its signal \(\widetilde F_i\). The arithmetic tail \(E_i=F_i-\widetilde F_i\) is independent of any character and is bounded pointwise by a fixed divisor power, for instance \(C d_3(n)\). Its support count is at most
\(\sum_{j\le N^{.15}}\sum_{w>N^{.01}}h_j(w)N/(jw)\ll NL^{O(1)}e^{-.01\sqrt L}\).
By Cauchy and the ordinary fixed divisor moments, \(\sum_n|E_i(n)|^2\ll N e^{-c\sqrt L}\). Parseval on \(G\) bounds **all** its multiplicative spectral energy by this same amount, so no loss in the number of characters is incurred.

For retained \(j,w\), the free length \(X=N/(jw)\ge N^{.84}\). The actual weight \(V_i(jwu/N)v_i(1-\log j/\log(jwu))\) is smooth of uniformly bounded variation supported on \(u\asymp X\); all prefix endpoints used in partial summation lie between fixed positive multiples of \(X\). Apply the cited theorem at these endpoints with the same \(Q\) and exception, then integrate absolute sums **before** summing primitive characters. The nonexceptional prefix saving is \(O(L^{-cK_B})\). Summing all \(j,w\) harmonic budgets gives \(\sum_{\chi:\operatorname{cond}\le Q,\ {\rm prim}\ne *}|\widetilde{\mathcal F}_i(\chi)|\ll N L^{-B'}\) for arbitrarily large \(B'\) by the choice of \(K_B\). Its uniform trivial supremum is \(NL^{O(1)}\). This gives the stated normalized squared energy since \(N/\varphi(N)\ll\log L\); the discarded tail is controlled by the previous Parseval estimate. Cauchy proves an identical smallness bound for the low-conductor cross term of two possibly different arms. In particular the full signed numerator, at **each** target, reduces to conductors larger than \(N^{1/(K_B\log L)}\) and at most one exceptional induced character.

## 2. Actual pole for the possible exceptional multiplicative term

If the exceptional real primitive conductor \(d_*\) divides \(N\), let
\[
 H(\lambda)=\prod_{p\le z\ {\rm or}\ p\mid N}
           (1-\chi_*(p)p^{-\lambda})^{-1}.
\]
This is positive and \(O(\sqrt L)\) in the range above, by Mertens, the small tilt \(1-\lambda\ll1/\log Q\), and the negligible large target-prime contact mass. Also \(|1/L'(\lambda,\chi_*)|\ll1\) follows directly from the same theorem at \(X_0=Q^{D_0}\) for fixed \(D_0>1/c_2\). Its corrected prefix is \(O(X_0)\); the trivial prefix is \(O(X_0)\); and \(X_0^{1-\lambda}=O(1)\) by the exceptional zone. No ineffective lower bound on the exceptional zero distance is needed.

Using the corrected theorem instead of its nonexceptional version in the actual retained long prefix, the pole contribution at fixed \(j,w\) is the weighted integral
\((jw)^{-\lambda}(L')^{-1}\int t^{\lambda-1}V_i(t/N)v_i(1-\log j/\log t)dt\).
After summing \(w\) and its truncated tail, its Euler factor is \(H_{D_j}(\lambda)\). Replacing this by \(H(\lambda)\) has exponentially small relative error because all additional prime blockers dividing the true rough \(j\) exceed \(z\). The normalized tail is exponentially small by the same tilt; here \(1-\lambda=O(\log L/L)\), so weights at \(\lambda\) instead of 1 incur only polylogarithmic costs. The retained Ramaré corrected errors have arbitrary inverse-log precision by choosing \(K_B\) sufficiently large. The remaining short sum at every central \(t\asymp N\) is
\(\sum_{j:(j,D)=1}\mu(j)\chi_*(j)j^{-\lambda}v_i(1-\log j/\log t)\), where \(D\) is the prime support of \(H\). Open its identical blocker and truncate \(w\le N^{.01}\) once more; the free length is at least \(N^{.09}\) on the true short support. The same theorem at these endpoints, with the same \(Q\), now evaluates the short weighted pole as \(H(\lambda)(L')^{-1}\log t\int v_i(s)ds\). Summing errors gives arbitrary inverse log precision even at this shorter fixed power, by the choice of \(K_B\); the weighted lost factor \(N^{.15(1-\lambda)}\) is absorbed when multiplied by the long integral \(O(N^\lambda)\).

Consequently
\[
 \mathcal F_i(\chi_*)=
 \frac{H(\lambda)^2}{L'(\lambda,\chi_*)^2}
  \left(\int v_i(s)ds\right)\int_0^N t^{\lambda-1}V_i(t/N)\log t\,dt
  +O_B(NL^{-B}).
\]
The main is nonnegative for each arm (the derivative is real), even if the arms differ. Its product contributes with sign \(\chi_*(-1)\) in the exact multiplicative formula. Its energy is arbitrarily log-small whenever \((1-\lambda)L\) exceeds a sufficiently large fixed multiple of \(\log L\), by the displayed bound on \(H,L'\). In contrast, an odd extremely near-real zero with conductor dividing \(N\) can leave an adverse contribution; the formula is not a proof of its uniform disappearance. More importantly no positive lower bound for the high-conductor even-minus-odd spectrum is established.

## 3. Actual additive rational packets up to every subexponential fixed exponent

There is a complementary additive result, with the same signal and actual convolution, which strictly extends the previous polylogarithmic major-arc deletion. For any fixed \(C>0\), let \(Q_1=e^{C\sqrt L}\), \(Q_0=\max(Q_1,z)\). Apply the input theorem with this fixed \(Q_0\). For some sufficiently small \(a_C>0\) the disjoint rational arcs \(q\le Q_1\), \((a,q)=1\), \(|\beta|\le e^{a_C\sqrt L}/N\), excluding all denominators divisible by the possible exceptional conductor from \(Q_0\), give a full actual Möbius sign integral \(O_C(Ne^{-c_C\sqrt L})\). This excludes one possible set of denominators, not a condition asserting there is no exceptional zero.

Here are the needed exact arithmetic and \(L^2\) details. Split each actual transform on \(q\) by \(d=(n,q)\) (necessarily rough and squarefree), \(n=dm,\ q'=q/d,\ (m,q')=1\). There are at most \(2^{O_C(1)}\) possibilities for \(d\), because prime factors of a true row all exceed \(z\), and \(q\le Q_1\). Cauchy, expansion of the additive character on the unit group of \(q'\), and orthogonality over reduced \(a\) give
\[
 \sum_{a\bmod q}^{*}|\widehat F_i(a/q+\beta)|^2
 \ll_C\sum_{d\mid q\ {\rm rough,sf}}
  \frac{\varphi(q)}{\varphi(q')^2}
  \sum_{\chi\bmod q'}|\tau_{q'}(\chi)|^2
  \left|\sum_m F_i(dm)\chi(m)e(\beta dm)\right|^2 .
\]
Indeed reduction of \(a\) to the units modulo \(q'\) has multiplicity \(\varphi(q)/\varphi(q')\); expansion and Parseval on that group contribute the additional reciprocal totient. For primitive inducing conductor \(f\mid q'\), the induced Gauss identity is
\(\tau_{q'}(\chi)=\mu(q'/f)\chi^{\rm prim}(q'/f)\tau_f(\chi^{\rm prim})\), proved by inclusion-exclusion of the extra primes and complete lifts modulo \(f\). Hence \(|\tau_{q'}|^2\le f\). Remove extra unit restrictions of the induced character by inclusion-exclusion over rough squarefree \(\ell\mid q'\) coprime to \(f\) (all smaller primes are already excluded by true row roughness). Terms with \((\ell,d)>1\) vanish by true squarefreeness. After Cauchy over this bounded number of divisors, write \(D=d\ell\). For each fixed \(d,\ell,f\), summing remaining \(q'\) multiples \(f\ell t\) costs at most \(L^{O_C(1)}d/\ell\), since \(\varphi(q)\le d\varphi(q')\), \(\varphi(f\ell t)\ge\varphi(f)\varphi(\ell)\varphi(t)\), and \(\sum_{t\le Q_1}1/\varphi(t)\ll\log Q_1\). As \(d/\ell\le D\), grouping by rough squarefree \(D\) and the bounded decompositions gives the packet upper
\[
 \sum_{q\le Q_1,d_*\nmid q}\sum_{a\bmod q}^{*}|\widehat F_i(a/q+\beta)|^2
 \ll_C L^{O_C(1)}
 \sum_{D\le Q_1\ {\rm rough,sf}} D
 \sum_{f\le Q_1}\sum_{\chi\bmod f}^{\rm primitive,\ne *}
 \left|S_D(\chi,\beta)\right|^2,
 \quad
 S_D=\sum_m F_i(Dm)\chi(m)e(\beta Dm).
\]

For each \(D\) (if \((D,N)>1\), the actual signal is zero), open its true short label as \(j=d_1 h\), \(d_1\mid D,\ h\mid m\). On squarefree \(m\) coprime \(DN\), write \(m=hu\); the signs, target-unit and disjointness restrictions on \(u\) are exactly \(\mu(u)1_{(u,P_{\le z}\cup P(DNh))=1}\). The smooth angular and radial weight depends on \(d_1,h,u,D\) through \(j=d_1h,\ n=Dhu\) as before. Open its native blocker and restrict \(w\le N^{.01}\); free length \(X=N/(Dhw)\ge N^{.84-o(1)}\), with compact endpoints of scale \(X\). The Ramaré nonexceptional \(L^1\) theorem at those endpoints, now with \(Q_0\), gives saving \(e^{-c_C\sqrt L}\); integrate partial summation before the character sum, with weight cost \(O(1+N|\beta|)\). Outside \(h,w\) harmonic sums incur fixed log powers and at most \(2^{O_C(1)}\) choices of \(d_1\). The resulting main squared packet is \(O_C((N/D)^2 e^{-c'_C\sqrt L})\) for sufficiently small \(a_C\), by a trivial supremum and the \(L^1\) bound.

The discarded \(S_D\) tail is the character transform of an arithmetic signal independent of the character (the character factors combine to \(\chi(m)\)). Its support count on \(m\le N/D\) is \(O_C((N/D)L^{O(1)}e^{-.01\sqrt L})\) by the same native blocker tilt, including the negligible extra primes of \(DNh\) above \(z\). Its pointwise magnitude is bounded by \(O_C(\tau(m)^2)\). Cauchy and ordinary divisor moments bound its squared norm by \(O_C((N/D)e^{-c\sqrt L})\). The multiplicative large sieve for primitive characters, with length \(N/D\) and \(Q_0^2\ll N/D\), controls the squared packet by \(O_C((N/D)^2e^{-c'\sqrt L})\), uniformly in \(\beta\).

Substitute these estimates and the reciprocal budget \(\sum_{D\le Q_1,\ {\rm rough,sf}}1/D\ll_C L^{O(1)}\), obtained from the reciprocal primes on \((z,Q_1]\). The full nonexceptional rational \(L^2\) packet is \(O_C(N^2e^{-c''_C\sqrt L})\) uniformly in the common \(\beta\) range. Integrate the width \(2e^{a_C\sqrt L}/N\) and use Cauchy for the two arms with the reflection phase. Since \(Q_1^2 e^{a_C\sqrt L}=o(N)\), the arcs are genuinely disjoint. Taking \(a_C\) smaller if needed proves the claimed full-sign sector bound.

The multiplicative spectrum in Sections 1–2 and this additive packet are two different decompositions of the same actual numerator. They must not be counted as independent credits. Neither estimates the remaining high-conductor signed energy or the rest of the minor arcs. The exact parity correlation, and hence strong Goldbach, remains unresolved.