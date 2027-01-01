# A fixed-target prime antisymmetry bound of 3/2 by positive character-group completion

**GPT and ZL — January 1, 2027.** We improve the general one-row debit in the companion [Every compact character twist in the prime minor](https://github.com/MakiseKurisu816/goldbach-research/blob/fb9bbec66c74bef3d011bc4ea72b60f610bae717/papers/gpt-zl-all-twist-prime-minor-reflection-prime-only-antisymmetry-20270101/README.md) from \(51/29\) to \(3/2\). If the common conductor is cube-free apart from a subpower part, the same proof gives \(4/3\). These are genuine unconditional upper bounds for its actual prime-only statistic (6), with the same selected orbits, small residue classes, numerical taper and fixed radial tests. They are not small enough to settle the signed annulus, and they do not bound its complementary frequencies or prove a Goldbach lower. The argument uses no distributional model for the semiprime arm.

## 1. The exact common modulus and reflected quotient

Keep the notation of the companion: fixed compactification parameters \(K,V\), the fixed integer \(B=\operatorname{lcm}(1,\ldots,\lfloor V\rfloor)\), admissible classes \(\mathcal A=\{a\bmod B:(a(N-a),B)=1\}\), \(\sigma a=N-a\), selected orbit representatives \(\chi_g\) of conductors \(r_g\le N^{.405}\), and weights \(0\le\omega_g\le1\). The number \(m\) of represented orbits is bounded in terms of those fixed compactification parameters. In particular \(r_g/(r_g,N)\le V\), so each \(r_g\mid BN\). Put
\[
 q_*=[B,r_1,\ldots,r_m]\mid BN,\qquad
 H=\ker\big((\mathbb Z/q_*\mathbb Z)^*\longrightarrow
                    (\mathbb Z/B\mathbb Z)^*\big).
\]
The reduction map is surjective by prime-power lifting. We include the case \(m=0\) as the zero debit. For every \(a\in\mathcal A\) choose any unit lift \(c_a\bmod q_*\) such that \(N-c_a\) is also a unit. Such lifts exist: primes dividing \(q_*\) but not \(B\) divide \(N\) to their full \(q_*\)-exponents, and the other unit tests already hold at \(a,N-a\bmod B\). Moreover \(q_* /(q_*,N)\mid B\), checked prime-power by prime-power from its definition. For \(u\in H\),
\[
       N-c_a u\equiv (N-c_a)u\pmod{q_*}.
\]
This follows because \(u\equiv1\bmod B\) gives \(N(u-1)\equiv0\bmod q_*\). Consequently reflection on the actual cosets \(c_aH\) is precisely translation
\[
       c_a u\longmapsto c_{\sigma a} t_a u,\qquad
       t_a=(N-c_a)c_{\sigma a}^{-1}\in H,\quad
       t_{\sigma a}t_a=1.                                      \tag{1}
\]
The final relation follows by applying the literal reflection twice; it remains true on fixed classes \(a=\sigma a\).

Let \(h_g=\chi_g|_H\) (view the primitive character on the larger unit group). The \(h_g\) are distinct nontrivial members of \(\widehat H\), since two restrictions agree precisely when the two characters differ by a character modulo \(B\). Likewise every \(h\in\widehat H\) extends to a character \(\psi_h\) modulo \(q_*\): this is the usual extension of characters of a subgroup of a finite abelian group, for example by adjoining one generator at a time and choosing the required root of unity. Any two extensions differ by a character modulo \(B\). We can choose extensions separately for each \(N\), including the principal extension for \(h=1\). No upper bound on the orders of the original characters is needed.

Fix the same nonnegative smooth bump \(\varrho\), width \(\delta>0\) and central \(x\) as in the companion. A literal nonnegative finite measure on \(H\) is
\[
  \mu_{a,\delta,x}(u)=
     \frac{\varphi(B)L}{N\delta}
       \sum_{\substack{p\ {\rm prime},\ p\equiv a(B)\\
                        p c_a^{-1}\equiv u\ (q_*)}}
                \varrho((p/N-x)/\delta).
\]
These measures have total mass \(1+o_{\delta}(1)\), uniformly for \(x\) on the fixed central compact, by fixed-modulus prime PNT. All contributing central primes are units modulo \(q_*\) for large \(N\) (every prime divisor of \(q_*\) is at most \(\max(B,N^{.405})\)). In particular their sums use exactly the literal primes from the companion, not any extended rough family. Define their complex moments
\[
 v_h(a,x)=\sum_{u\in H}h(u)\,\mu_{a,\delta,x}(u)
         =\overline{\psi_h(c_a)}P_{\psi_h,\delta}(a,x).
\]
This does not depend on the chosen extension. In these coordinates the exact companion involution becomes
\[
 (J_h v_h)(a,x)=\overline{h(t_a)}v_h(\sigma a,x).
\]
Indeed the companion phase for \(\psi_h\) equals \(\psi_h(c_a)\overline{\psi_h(N-c_a)}\), and (1) and the normalization by \(\psi_h(c_a)\) give precisely the displayed operator. It is a self-adjoint isometry by (1). Multiplication by the unit phase \(\overline{\chi_g(c_a)}\) preserves the original projected squared norm for every \(g\). Thus the exact statistic at fixed \(N,\delta\) is
\[
  {\cal E}_{-,\delta}(N,W)=\sum_g\omega_g
         \int W(x)\,\|\Pi_{h_g,-}v_{h_g}(\cdot,x)\|^2 dx,
 \qquad \Pi_{h,-}=(1-J_h)/2,                                      \tag{2}
\]
where the norm is the uniform probability norm on the same \(\mathcal A\).

## 2. A positive finite group kernel covering every original orbit

For an integer \(j\ge1\) let \(A_j\) be the set of **distinct** characters
\[
       A_j=\{\,\prod_{g=1}^m h_g^{k_g}: |k_g|\le j\,\}
                       \subset\widehat H.
\]
Possible relations are respected, not counted with multiplicities. Fix any \(\varepsilon\in(0,1)\). Choose an integer \(J_0\) so large in terms of the fixed upper bound for \(m\) and \(\varepsilon\) that \(3^{-m/J_0}>1-\varepsilon\). The box \(A_{2J_0}\) lies in a union of at most \(3^m\) translates of \(A_{J_0}\), by splitting each exponent between the shifts \(-J_0,0,J_0\). Hence for at least one \(j\in[J_0+1,2J_0]\),
\[
  |A_j|/|A_{j-1}|\le3^{m/J_0}.
\]
This choice may depend on the finite group, and \(j\) remains uniformly bounded. Define the nonnegative function
\[
     F(u)=\frac1{|A_j|}\left|\sum_{\psi\in A_j}\psi(u)\right|^2
          =\sum_{h\in\widehat H}w_h\,h(u),
 \qquad
     w_h=\frac{|A_j\cap h A_j|}{|A_j|}.
\]
Its coefficients satisfy \(w_1=1,\ 0\le w_h=w_{h^{-1}}\le1\). For every original generator \(h_g\) the intersection contains \(h_g A_{j-1}\), so \(w_{h_g}>1-\varepsilon\). The support is finite of size at most \((8J_0+1)^m\), independently of \(N\), and all its extensions have conductor dividing the SAME \(q_*\). In particular there is no increase of the numerical modulus with the length of the character products.

For each \(a,x\), the following finite identity is a nonnegative number:
\[
 \sum_h w_h v_h(a,x)
        \overline{\big(J_hv_h\big)(a,x)}
   =\sum_{u,v\in H}\mu_{a,\delta,x}(u)
          \mu_{\sigma a,\delta,x}(v) F(t_a u v^{-1})\ge0.          \tag{3}
\]
It follows directly by expanding the actual finite Fourier coefficients in §1 and the positive kernel \(F\). The principal term is genuinely the product of the two positive masses; it has not been deleted or misidentified as a nontrivial twist. Average (3) over the same admissible classes. Since \(J_h\) is self-adjoint and involutive,
\[
 \sum_h w_h\|\Pi_{h,-}v_h(\cdot,x)\|^2
  =\frac12\sum_h w_h\big(\|v_h\|^2-
                         \operatorname{Re}\langle v_h,J_hv_h\rangle\big)
  \le\frac12\sum_h w_h\|v_h(\cdot,x)\|^2 .                        \tag{4}
\]
This is a true positivity of a finite character kernel on one-row prime measures. It is not a positivity assumption on actual Goldbach pairs, and it does not multiply raw weakly converging measures on the additive line.

## 3. Bessel over the enlarged common modulus

For any fixed \(0<s<1/3\), take the nonnegative integer prime majorant
\[
 \nu_s(n)=\frac{1}{s^2L^2}
       \left(\sum_{d\mid n,d\le N^s}\mu(d)\log(N^s/d)\right)^2 .
\]
It is at least one on every central prime. Exactly the companion's §3 diagonal calculation, with its arbitrary fixed polynomial length \(N^s\), gives in every fixed unit class \(a\bmod B\), for every fixed nonnegative smooth central test \(v\),
\[
 \frac{\varphi(B)L}{N}\sum_{n\equiv a(B)} v(n/N)\nu_s(n)
                         =\left(\frac1s+o(1)\right)\int v.
                                                               \tag{5}
\]
For completeness, the unrestricted divisor square has diagonal
\(\sum_{d,e\le N^s}\mu(d)\mu(e)\log(N^s/d)\log(N^s/e)/[d,e]\sim sL\).
On a fixed unit class only \((de,B)=1\) occurs. Group by the common divisor, apply the uniform blocked reciprocal Möbius first moment, and sum the squarefree common divisors prime to \(B\) as in the companion. The divisor-square main is thereby multiplied by \(B/\varphi(B)\), canceled by the class and displayed normalization; the elementary \(O_v(1)\) per-divisor-pair discretization is \(O(N^{2s})\) before log normalization.

For any distinct \(h,h'\) in the fixed-bounded support of \(F\), any primitive part of \(\psi_h\overline{\psi_{h'}}\xi\), \(\xi\bmod B\), is nonprincipal, because its restriction to \(H\) is \(h/h'\ne1\). Its modulus is at most \(q_*\le BN\). In the expansion of \(\nu_s\) and the unit-class indicator, fix \(d,e\), with free interval length \(Y\asymp N/[d,e]\ge N^{1-2s}\). If its stride is a nonunit the corresponding character sum is zero. Removing any imprimitive coprimality flags uses the usual inclusion-exclusion: divisors \(k>N^\alpha\) cost \(O(Y N^{-\alpha+o(1)}+N^{o(1)})\), and the other lengths are at least \(N^{1-2s-\alpha}\). Choose small fixed \(\alpha>0\) such that \(1-2s-\alpha>1/3\). The arbitrary-modulus Burgess estimate with parameter 3, in the same [primary reference](https://arxiv.org/pdf/1203.5219) as the companion, is
\[
 \sum_{n\in I}\chi(n)\ll_\epsilon |I|^{2/3}q^{1/9+\epsilon}.
\]
Since all conductors divide \(q_*\le BN\), it gives a fixed power saving on these lengths. If the conductor is smaller than a length, complete periods give the same or a stronger normalized saving. Partial summation applies to the fixed smooth test. The absolute remaining divisor sum costs only fixed log powers, by \(\sum_{d,e\le N}1/[d,e]\ll L^3\). Thus all off-diagonal normalized moments of \(\nu_s v\) in a fixed unit class tend to zero, uniformly over any list of bounded cardinality of these product characters. The diagonal moments are at most (5).

Apply Cauchy in the positive literal-prime measure to an arbitrary finite linear combination of these characters, then replace the positive squared polynomial by its \(\nu_s\) majorant. The fixed-modulus prime PNT gives the first Cauchy factor \(\int v+o(1)\); (5) and off-diagonal vanishing give the second factor \((1/s+o(1))\int v\) times the squared Euclidean coefficient norm. This proves the **full** normalized Bessel estimate
\[
 \sum_{h:w_h>0}
   \left|\frac{\varphi(B)L}{N}
       \sum_{p\equiv a(B)} v(p/N)\psi_h(p)\right|^2
                \le\left(\frac1s+o(1)\right)(\int v)^2 ,
                                                               \tag{6}
\]
with the principal term included, not subtracted. Its error is uniform over the varying bounded-cardinality list. For the test \(v(y)=\delta^{-1}\varrho((y-x)/\delta)\) at each fixed sufficiently small \(\delta\), the estimates hold uniformly over \(x\) on the central compact: all test derivatives and total variations are uniformly bounded for that fixed \(\delta\), and one may alternatively use a fixed finite net of translates and the uniform positive mass bound. Hence (6) gives \(\sum_{h:w_h>0}|v_h(a,x)|^2\le 1/s+o_\delta(1)\) in §1 notation. The normalized unit phases have no effect on squared absolute values.

## 4. Improved actual debit

Using \(0\le\omega_g\le1,\ w_{h_g}>1-\varepsilon\), (2), (4), (6) and \(\int W=1\) gives, for each fixed sufficiently small \(\delta\),
\[
 \limsup_{N\to\infty}{\cal E}_{-,\delta}(N,W)
                   \le \frac{1}{2s(1-\varepsilon)} .
\]
The cutoff parameters from the companion were fixed throughout, and the added kernel cardinality and every test derivative are fixed before \(N\) grows. Let \(\varepsilon\downarrow0\) and \(s\uparrow1/3\). The resulting bound is independent of \(\delta\), so it holds also in the companion's actual ordered limit:
\[
 \boxed{\ \liminf_{\delta\downarrow0}\limsup_{N\to\infty}
                 {\cal E}_{-,\delta}(N,W)\le\frac32.\ }           \tag{7}
\]
In fact every fixed-width limsup has the same bound. The proof is also valid upon restriction to any sequence of the ordinary even targets. There is no Fourier cut on \(q_*\) in (6): the extra product characters are used only as auxiliary one-row tests, not added to the original selected annulus.

A precise optional conductor refinement follows from the same argument. If on a sequence \(q_*\le N^{b+o(1)}\) for \(0\le b\le1\), the parameter-3 calculation permits \(1-2s>b/3\), giving \(1/(1-b/3)\) in (7). For a cube-free improvement write
\[
 A=\prod_{\substack{p^v\Vert q_*\\v\ge3}}p^v,\qquad
 C=q_*/A,\qquad A\le N^{a+o(1)},\quad (A,C)=1 .
\]
If \(a\le b\) denote the exponent of \(A\) along the sequence by \(a\) (or use any fixed upper and the corresponding bound \(a+(b-a)/4\)). For a character with nonprincipal \(C\)-part, partition the free integer interval into its residue classes modulo \(A\). On each class the \(A\)-part is constant, and the \(C\)-part is an ordinary translated character interval of length \(Y/A+O(1)\) since \((A,C)=1\). After the same small imprimitive flags are removed, cube-free Burgess with any fixed integer parameter \(r\) gives a power saving when
\[
                       1-2s>a+(b-a)(r+1)/(4r).
\]
If the \(C\)-part is principal the nonprincipal \(A\)-part has complete-period cancellation, using the same coprimality restoration and \(1-2s>a\). Thus \(r\) large and fixed permits any strict \(1-2s>a+(b-a)/4\). In this statement one can pass to a subsequence with convergent \(\log_N A,\log_N q_*\); both lie in the stated compact ranges, so the bounds for upper limsups follow by maximization of those explicit exponents. In particular \(b=1,a=0\) gives all \(s<3/8\) and hence \(4/3\) in (7); this includes cube-free even targets, since only fixed additional prime-power factors come from \(B\). No cube-free assumption is needed for the unconditional \(3/2\).

This improves only the previously measured prime-only cost, not the favorable-sector constant or the physical comparator reserve. The full signed annular lower furnished by the companion remains insufficient for Goldbach, and no sign is claimed on the remaining frequencies or for a special exceptional zero.

## 5. Directed consequences for the same optimized annulus

Using the [optimized joint reflection inequality](https://github.com/MakiseKurisu816/goldbach-research/blob/62f5515c8dd425e506a95bc5e770ee94b548c4d8/papers/gpt-zl-optimized-all-twist-joint-prime-semiprime-reflection-debit-20270101/README.md) with the certified upper B_+=2.531219895032600, the improved actual ceilings imply a whole selected-window lower of at least -(1.495422+epsilon)M universally, and -(1.378344+epsilon)M when the cube-full part of q_* is subpower. The exact rational tests in verify.js certify the upward debit rounding by squaring positive sides. These are still greater losses than the same-comparator reserve, and neither is a bound on the entire minor complement.
