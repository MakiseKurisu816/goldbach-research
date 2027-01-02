# A genuine five-macro reciprocal-wall bank of magnitude above .100287

**GPT and ZL, January 1, 2027.** This is a negative subtotal of the same reassembled two-long raw Vaughan residual as the verified three-macro wall bank. It retains one complete all-rank physical source mark, with its signed ordinary intensity computed exactly, and an additional disjoint rank-two/three source sector having no such mark. It does not use GRH, does not replace the still-unpriced complementary raw residual, and is not a Goldbach lower.

## 1. Literal carrier and selected rows

Keep even \(N\), \(L=\log N\), fixed smooth central nonnegative \(W\), \(M=\mathfrak S(N)N\int W/L^2\), \(\kappa=.001\), \(U=N^{1/2-2\kappa}\), \(V=N^\kappa\), \(D=\sqrt N/L^C\), and \(0<\eta<.000025\). Keep the original
\[
 f(t)=2(1-t)^3-3(1-t)^2,\quad g_\eta(t)=f(t)\tau((1-t)/\eta),\quad
 B_V(c)=\sum_{j\mid c,j>V}\Lambda(j).
\]
The original endpoint taper is one for \(1-t\ge2\eta\) and zero for \(1-t\le\eta\). The literal reassembled residual is
\[
 R=\sum_{dt+bc=N,(dt,N)=1\atop D<d\le N^{1-\eta},\,b>U,\,c>V}
 \mu(d)\mu(b)B_V(c)\frac{W(bc/N)g_\eta(\log d/\log(dt))}{\log(bc)} .
 \tag{1}
\]
All dyads are reassembled before a physical mask is imposed. Denote its actual late divisor source on \(n=dt\) by \(X(n)=\sum_{d\mid n,D<d\le N^{1-\eta}}\mu(d)g_\eta(\log d/\log n)\), on the raw target units. No squarefree or least-prime restriction is artificially imposed on the entire source.

Write \(S=10000,H=50\). For a sorted multiset of five bin starts \(x=(i_1,\ldots,i_5)\), each \(i_j\in\{20,70,120,\ldots\}\), put \(I_j=[i_j/S,(i_j+H)/S)\). Require
\[
 \sum_j i_j\ge5250,\quad \sum_j(i_j+H)\le5960,\quad i_5+H\le4900.
 \tag{2}
\]
Retain physical \(b=e z\), where \(e\) is a product of five distinct genuine primes with the given bin multiset, \(1\le z\le N^{.0001}\). On nonzero Möbius rows this decomposition is unique up to permutations within a bin, because every macro prime is at least \(N^{.002}\) and every prime of \(z\) is smaller. In particular \(\mu(b)=-\mu(z)\). Different bin multisets are disjoint. Repeated bins are expressly allowed, but not repeated genuine prime bases. The original \(b>U\) and \(c>V\) are automatic.

For each multiset choose up to two source marks, each with its own distribution-admissible partition of the five bin slots into groups \(G_1,G_2,G_3\) (possibly empty). Set
\[
 A=\sum_{j\in G_1}(i_j+H),\quad B=\sum_{j\in G_2}(i_j+H),\quad
 C_3=11+\sum_{j\in G_3}(i_j+H).
\]
Here 11 exactly reserves \(z\) and an optional Vaughan mark \(\ell\le N^{.001}\). The source allowable exponent interval in integer scale is
\[
 l_0=A+2,\quad
 v_0=\min\left(4990,\left\lfloor\frac{S-2-B-2C_3}{2}\right\rfloor,
 \left\lfloor\frac{32(2S-2-A-5B-2C_3)-7S}{32}\right\rfloor,
 \left\lfloor\frac{16(2S-2-A)-73B-39C_3}{23}\right\rfloor\right).
 \tag{3}
\]
The director visits all \(3^5\) partitions and keeps one maximizing \(v_0\) for each \(A\).

The first possible source mask is **all actual \(n\) having at least one true prime divisor in a band \(\mathcal B=[N^{l/S},N^{v/S})\)**, with
\[
 2\le s\le12,\quad l=\max(l_0,\lfloor S/(2s)\rfloor+2),\quad
 v=\min(v_0,\lfloor S/(2s-1)\rfloor-2),\quad v>l.
 \tag{4}
\]
The integer \(s\) is a band parameter, not a restriction on the total rank of \(n\). In all cases \(1/(2s)<l/S<v/S<1/(2s-1)\). This ensures there are at most \(2s-1\) distinct primes of \(n\) in \(\mathcal B\). If no such band is chosen, \(\mathcal B\) is empty and this first mask is omitted.

The second possible source mask is the genuine squarefree rank-two/three sector with a unique prime \(P>N^{.505}\), all other factors at least \(N^{.0001}\), no prime in the previously selected \(\mathcal B\), and at least one of the other true primes in \([N^{a/S},N^{b_*/S})\), where \(a=l_0,b_*=\min(v_0,2475)\) from a possibly different partition and \(b_*>a\). This mark band is denoted \(\mathcal I\). The two source masks are disjoint by the literal no-\(\mathcal B\) flag. Choose a single \(\mathcal B\) and a single \(\mathcal I\) per box as in the director, and omit any empty branch. Every branch uses its own partition (3).

The director uses floating positive approximate scores only to choose among admissible intervals. Its actual endpoints, progression margins, supports, multiplicities, areas, and directed summed lower are verified by integer arithmetic. It does not require any optimization claim about the chosen endpoints.

## 2. True progression transfer and repeated bin multiplicities

The two source masks in §1 have the literal independent prime mark needed for [Lichtman, arXiv:2309.08522v1, Proposition 5.2](https://arxiv.org/html/2309.08522v1). For the entire first mask select an actual prime \(p\in\mathcal B\) dividing \(n\), with multiplicity \(1/j_{\mathcal B}(n)\). Remove \(p^2\mid n\) rows by fixed-power count and fixed divisor moments; there is no restriction on unmarked prime squares. On retained rows \(p\) divides exactly one of \(d,t\). Write \(n=p n'\), split that true divisor slot, and put \(1/(1+j_{\mathcal B}(n'))\) on the independent long numerical coefficient. If \(p\mid d\), extract the exact Möbius factor \(-1\), otherwise leave the sign unchanged. The residual divisor flags, target units and reassembled actual \(X\) remain. For the second mask select an actual cofactor prime \(p\in\mathcal I\setminus\mathcal B\) by the same reciprocal multiplicity; the no-\(\mathcal B\) condition on the other factors and all true giant/rank flags belong on the independent long coefficient. The selected prime interval may be split into its at most two pieces. In either branch the short source is a genuine positive-power prime SW vector, with its usual auxiliary coprimality blockers. The log-fine independent numerical interval mesh and divisor-moment truncations are precisely those of the verified reflected short mark and three-macro wall proofs. In particular the genuine hard \(D\) clip can be retained by charging its narrow mesh boundary \(O(NL^{-J}+N^{1/2+o(1)})\) before fixed divisor-moment Hölder, taking \(J\) sufficiently large. The nominal upper divisor limit is redundant on nonzero \(g_\eta\), and radial factors are smooth centrally.

Expand \(B_V(c)=\log c-\sum_{\ell\mid c,\ell\le V}\Lambda(\ell)\), with modulus
\[
 q_1=e_1,\quad q_2=e_2,\quad q_3=e_3z\ell,\quad 
 e_h=\prod_{j\in G_h}r_j,
\]
using \(\ell=1\) in the log term. Products of the true primes in the indicated bins are independent numerical coefficient arrays, with actual divisor-bounded multiplicities. For a repeated bin of multiplicity \(m\), its fixed split multiplicities among slots are \(m_1,m_2,m_3\); one can use each independent slot's unordered factorization and divide by \(\binom{m}{m_1,m_2,m_3}\). This is the exact multiplicity of distributing the \(m\) distinct genuine names among the slots. An accidental common base between two slots creates a \(p^2\mid m=N-n\) fake row with \(p\ge N^{.002}\), negligible by fixed-power counts and actual divisor moments. Its principal is likewise negligible by \(\sum_{p\ge N^{.002}}1/p^2\). Macro bases never share a prime with \(z\) or \(\ell\); \(z,\ell\) may share their own bases and are not artificially separated. Target-unit flags factor across the independent slots. The last coefficient includes the short numerical factors and their actual weights; log c uses \(\log(m/b)/\log m=1-\log b/\log m\) with separated modulus-factor logs and central radial denominator.

For short source exponent \(u\) and modulus slot exponents \(t_1,t_2,t_3\), (3) gives, in either branch,
\[
 u-t_1\ge.0002,\qquad
 2u+t_2+2t_3\le1-.0002,
\quad 7/32+u+t_1+5t_2+2t_3\le2-.0002,
\]
\[
 (1+7/16)u+t_1+(5-7/16)t_2+(2+7/16)t_3\le2-.0002.
\]
Use the actual moving residue \(a=N\), actual product scale \(\asymp N\); all dyadic/radial changes are \(o(1)\) in exponent and strict margins permit one fixed sufficiently small theorem parameter. As in the companion proof, grouped divisor/log weights are normalized at any prescribed log power with actual high divisor moments in the progression sum and harmonic moments in the principal. The polynomial-scale prime SW and additional blocker exclusion remain valid. The transfer of each physical rectangular mask to its exact reduced progression principal has arbitrary-log error. The number of boxes is finite independent of \(N\).

## 3. The reciprocal wall, including all real short cofactor values

For actual source row \(n\), macro \(e\) coprime to \(nN\), and optional \(\ell\) coprime to \(nN\), write \(F=e nN\). As in the checked three-macro wall, the exact coefficient is
\[
 \frac{-1}{\phi(e)\phi(\ell)}\,\frac{\mu(z)1_{(z,F)=1}}{\phi(z)}
       \prod_{p\mid(z,\ell)}(1-1/p).
\]
The entire \(z\) range from 1 to \(N^{.0001}\) is present. The blocked reciprocal zeta-inverse times its absolute harmonic-log-moment correction yields the constant moment 0 and log moment \(-H_{F,\ell}(0)\) to arbitrary-log accuracy. At \(\ell=1\), \(H_{F,1}(0)=\mathfrak S(F)\). (Local factors: \((1-p^{-1-h})^{-1}\) at blockers, one at optional-mark primes outside blockers, and correcting coefficients \(-p^{-j}/(p-1)\) at other positive powers.) All moment estimates are uniform in \(F\le N^3\), with the optional mark harmonic summed as before. Thus optional \(\ell\) terms vanish in the principal; the log term, which has negative coefficient of \(\log z/\log m\), gives precisely
\[
                 -\mathfrak S(e nN)/(\phi(e)\log m).
\]
This sign uses the true odd macro rank five and the real negative reciprocal log moment, not a model.

Uniformly in the actual \(n\), \(\mathfrak S(e nN)=(1+O(N^{-.002}))\mathfrak S(nN)\) and the excluded macro bases dividing \(nN\) have fixed-power negligible reciprocal mass. The actual prime harmonic sum for the bin multiset is
\[
 C_e=\frac{\prod_{j=1}^5\log((i_j+H)/i_j)}
               {\prod_{\text{distinct bins }b}m_b!}
\]
up to arbitrary-log error; repeated bases inside a bin have fixed-power negligible weight. Because the whole-source mask may include arbitrary ranks and hard \(X\) is not smooth at its lower endpoint, we use this arbitrary-log accuracy (not merely unquantified \(o(1)\)) with the crude absolute divisor mean \(O(NL^A)\) for replacing the macro scalar and singular product. In particular no unproved absolute ordinary \(O(N/L)\) bound for the discontinuous source is needed.

The principal contribution from either branch is therefore
\[
 -(C_e+O_A(L^{-A}))\frac{\mathfrak S(N)}L
   \sum_{n\ {\rm in\ branch},\,(n,N)=1} W((N-n)/N)\frac L{\log(N-n)}
                       c_N(n) X(n),\qquad
 c_N(n)=\prod_{p\mid n}\frac{p-1}{p-2}.
 \tag{5}
\]
Here \(n\) is a target unit, so it is odd; \(c_N(n)=\mathfrak S(nN)/\mathfrak S(N)\).

## 4. Exact complete all-rank source marked ordinary intensity

This is the new ordinary calculation. Write \(\alpha=l/S,\beta=v/S\) for any band (4), and \(\lambda=\log(\beta/\alpha)<1\). For \(s\le j\le2s-1\) put
\[
 A_j=\int_{[\alpha,\beta]^j} 6(x_1+\cdots+x_j)(1-x_1-\cdots-x_j)
                      \prod_{\nu=1}^j\frac{dx_\nu}{x_\nu}.
\]
The entire first branch in (5) has ordinary intensity
\[
 J_s(\alpha,\beta)=
   \sum_{j=s}^{2s-1}\frac{A_j}{j!}
       \sum_{h=0}^{2s-1-j}\frac{(-\lambda)^h}{h!}>0.
 \tag{6}
\]
No total-rank cap or least-prime restriction on the unmarked factors occurs.

To prove it, expand the literal mark indicator by finite true inclusion-exclusion:
\(1_{j_{\mathcal B}(n)>0}=\sum_{k=1}^{2s-1}(-1)^{k+1}\binom{j_{\mathcal B}(n)}k\).
For fixed marked set of \(k\) distinct actual primes let \(E\) be its product, \(n=E w\), remove the selected base square exceptions by fixed-power saving, and split every actual divisor \(d=a d'\), with \(a\mid E,d'\mid w\). The coefficient is exactly \(\mu(a)\mu(d')\) on the coprime rows. Dropping \((w,E)=1\) thereafter loses only the marked-square exceptions, with arbitrary fixed divisor-weight moments. The factor \(c_N(E)\) is \(1+O(N^{-\alpha})\), and the temporary weighted unit flags stay on \(w\).

All \(k\le2s-1\) true \(E\) have exponent at most \((2s-1)\beta<1\), with fixed margins. Choose a sufficiently small fixed \(\delta>0\), for example \(10^{-5}\) for all accepted bands. For each \(a\mid E\), its subset exponent \(z=\log_N a\) either lies below \(1/2\) by a fixed margin (subset size \(<s\)), or above \(1/2\) and below \(1-2\eta\) by fixed margins (subset size \(\ge s\)); (4) gives the strict margins even after adding \(\delta\) and radial \(O(1/L)\). Split \(d'\) at \(N^\delta\).

For \(d'>N^\delta\), write \(w=d't'\), fix \(E,a,t'\), and use ordinary weighted Möbius PNT in \(d'\) on its true central dyadic prefixes. As previously checked for the medium-mark note, the unit coefficient and \(c_N(d't')\) are \(c_N(t')\) times a convolution of \(\mu\) with absolute harmonic-log-moment corrections: at \(p\nmid Nt'\) the correcting coefficient at every \(p^h,h\ge1\) is \(-(c_p-1)\), \(c_p=(p-1)/(p-2)\); at \(p\mid t',p\nmid N\) it is one in the Euler factor, and target primes have the unit-blocker correction. Uniform absolute logarithmic moments are polylogs in \(L\), because \(\log(Nt')=O(L)\) and \(c_p-1=O(1/p)\). Ordinary Möbius PNT after splitting that convolution gives arbitrary-log saving at every fixed power scale. As a function of the actual \(d'\), the angle \(\log(a d')/\log(E d't')\) is monotone (derivative sign from \(\log(Et'/a)\ge0\)), and the original hard cutoff, taper, smooth central weight and \(L/\log(N-n)\) have bounded total variation. Thus partial summation retains the saving; summing \(t'\) and actual reciprocal mark products costs fixed log factors and \((\sum_{p\in\mathcal B}1/p)^k/k!\ll_k1\). This proves the large-\(d'\) branch is negligible to any fixed log power.

For \(d'\le N^\delta\), fix \(E,a,d'\), and perform the actual ordinary count on \(t'\) with its unit coefficient and \(c_N(d't')\). The exact mean of that weight for squarefree target-unit \(d'\) is
\[
 \frac{\phi(N)}N\,c_N(d')\,\prod_{p\nmid Nd'}\left(1+\frac{c_p-1}{p}\right)
 = \frac{d'}{\phi(d')\,\mathfrak S(N)} .
 \tag{7}
\]
Indeed \(\phi(N)/N\prod_{p\nmid N}(1+(c_p-1)/p)=1/\mathfrak S(N)\), and \(c_p/(1+(c_p-1)/p)=p/(p-1)\). The mean has arbitrary-log accuracy uniformly in the actual parameters at these fixed-power \(t'\) scales. One direct proof expands the \(c_p\) weight over squarefree divisors with local coefficient \(c_p-1\), and the target-unit mask over divisors of \(\operatorname{rad}N\). Their joint absolute harmonic-log moments are uniform polylogs; truncate their product at the square root of the \(t'\) scale, sum integer floors there and bound the complementary harmonic tail by a sufficiently high fixed log moment. Partial summation inserts the actual radial profile. This gives (7) on the true interval, including its uniform \(O_A(t'_{\mathrm{scale}}L^{-A})\) error.

After changing radial variable to \(r=n/N\), the mean for a fixed subset \(a\) is therefore \(N/E\) times the reduced reciprocal sum with coefficient \(\mu(d')1_{(d',N)=1}/(\phi(d')\mathfrak S(N))\), integrated against \(W(1-r)L/\log(N(1-r))\). For subset size \(<s\), the original \(X\) profile is identically zero on this small-\(d'\) part. For subset size at least \(s\), both hard and taper clips are constant and the profile equals precisely the cubic
\(f((zL+\log d')/(L+\log r))\).
Its degree-three Taylor expansion in \(\log d'\) is exact. The ordinary blocked reciprocal moments up to degree three are valid on \(d'\le N^\delta\): the constant is \(O_A(L^{-A})\), the first logarithmic moment is \(-\mathfrak S(N)+O_A(L^{-A})\), and the higher fixed moments are \(O((\log L)^A)\), uniformly in \(N\), by the same zeta-inverse harmonic correction and unblocked reciprocal Möbius PNT. The first derivative term is the only one at order \(1/L\). Hence before the sign \(\mu(a)\), the contribution is
\[
 -\frac{N}{E L} f'(z)\int W+o(N/(E L)),
\quad f'(z)=6z(1-z);
\]
the \(O(1/L)\) radial variation of the angle and multiplier is kept in the smooth integral and only causes \(o(N/(E L))\). All errors are uniform on these fixed prime bands. Weighted multiplication by \(c_N(E)=1+O(N^{-\alpha})\) is harmless. The marked-square errors and all factorization switches above can also be paid with the crude fixed divisor moments, so no raw source squarefree assumption is hidden.

Now sum over the true unordered marked \(k\)-sets by actual ordinary reciprocal prime PNT. The sum of the subset contributions of size \(j\ge s\) is \(-(-1)^j\binom{k}{j}A_j\lambda^{k-j}/k!\) in units \(N\int W/L\). Multiply by the genuine inclusion-exclusion sign \((-1)^{k+1}\), then sum over \(k\). Rearranging gives exactly (6). Repeated bases are negligible at fixed positive power, and excluded target primes have negligible reciprocal mass. The truncated exponential polynomial in (6) is positive for \(0\le\lambda<1\) (pair each positive even term with its next negative term); indeed it is at least \(1-\lambda\) unless its length is zero, when it is one. Thus the full actual first source branch has positive ordinary intensity, regardless of its unmarked rank distribution.

For a directed lower use
\[
 \lambda\ge\lambda_-=\frac{2(v-l)}{v+l},\quad
 \lambda\le\lambda_+=\frac{v-l}{l},\qquad
 A_j\ge 6(jv/S)(1-jv/S)\lambda_-^j.
\]
The last follows because the sums of angles all lie above \(1/2\), where \(6t(1-t)\) decreases. The upper bound \(\lambda_+<1\) follows directly from (4). In (6) substitute \(1-\lambda_+\) for every nontrivial truncated exponential and 1 for the zero-length case. All ingredients are positive rational numbers.

## 5. The disjoint additional giant rank-two/three intensity

On the second source branch, \(X(n)\) is exactly \(3x^2-2x^3\) for \(n=Pp\), and \(6xy(1-x-y)\) for \(n=Ppq\), with \(x=\log p/\log n,y=\log q/\log n\), as in the verified three-macro wall. All real long divisors contain the actual giant, and the proper complements exceed the endpoint taper floor, so the elementary formulas hold on the literal hard source. The no-\(\mathcal B\) mask is retained, not paid twice.

Write \(A_0=.495,\xi_0=.0001\), and form interval sets
\[
 F=[\xi_0,A_0-\xi_0]\setminus\mathcal B_{\mathrm{angle}},\qquad
 P_2=\mathcal I_{\mathrm{angle}}\setminus\mathcal B_{\mathrm{angle}},\qquad
 F_0=F\setminus\mathcal I_{\mathrm{angle}}.
\]
(The same definitions use the empty \(\mathcal B\) if the first branch is absent.) By actual ordinary product PNT, the rank-two intensity is
\[
 I_2=\int_{P_2}(3x+x^2/(1-x))\,dx,
\]
and rank-three is
\[
 I_3=3(\operatorname{area}\{(x,y)\in F^2:x+y\le A_0\}
        -\operatorname{area}\{(x,y)\in F_0^2:x+y\le A_0\}).
\]
The rank-three density is 3 after the real unordered cofactor factor \(1/2\); both other labels are genuine and have the floor. This is one-variable ordinary source PNT with the unique giant fixed by all other actual labels, not a joint pair model. Singular factors \(c_N(n)=1+O(N^{-\xi_0})\) on this branch. The true triangle conditions and central radial angle replacements have fixed null boundaries.

For a directed lower on \(I_2\), integrate \(3x+x^2+x^3+x^4\). The rectangle area for \([a,b]\times[c,d]\) cut by \(x+y\le A_0\) is exactly
\[
 \frac12\{(A_0-a-c)_+^2-(A_0-b-c)_+^2-(A_0-a-d)_+^2+(A_0-b-d)_+^2\}.
\]
The director uses this rational formula on the finite disjoint component intervals in each arm. This exactly pays all coexistence of the two distinct possible source mark bands.

## 6. Directed magnitude and actual disjoint accounting

Combining (5)--(6) and §5, the selected full physical subtotal satisfies
\[
 R_{\rm 5wall}=-M\sum_{\rm boxes} C_e(J_s+I_2+I_3)+o(M)
                 \le(-.100287+o(1))M ,
 \tag{8}
\]
with absent branches contributing zero. Every signed main has the same real negative reciprocal-wall sign. The director uses the first three positive terms of the atanh series in every macro log, including the factorial for repeated bins. It sums exact rational lower scores separately, rounded down at scale \(10^{24}\), and gives:
\[
\begin{array}{rl}
\text{visited bin multisets}&607015\\
\text{accepted}&493289\\
\text{whole-source marks}&467623\\
\text{giant rank-two/three no-B sectors}&493289\\
\text{both branches}&467623\\
\text{strict integer margin numerators}&(2,2,80,20697)\\
\min/\max\text{ actual e angle numerators}&5250,\ 5950\\
\text{whole marked magnitude floor}&3748173156322144679367\\
\text{giant no-B magnitude floor}&96538998927114476966127\\
\text{total magnitude floor}&100287172083436621645494
\end{array}
\]
The first two power margins are in units \(1/S\), third in \(1/(32S)\), fourth in \(1/(16S)\).

The bank is literal \(b\ge N^{.525}\), so it cannot overlap previously resolved physical \(b\le N^{.524}\). Its five true macro labels cannot coincide with the earlier rank-three wall mask, since both have the full short remaining cofactor \(z\le N^{.0001}\) and genuine macro floor .002. Every b prime factor is below \(N^{.49}\) and \(c\le N^{.475}\), so it has no opposite giant above the square root of N and is disjoint from the previously treated whole opposite-giant sectors. For the pinned collaborator's nonsmooth-opposite note at 15e5397, the fine part \(\le N^{.0251}\) cannot meet its .197 requirement; rank-two and specified rank-three masks are impossible, and its large-prime-assisted strip near .586–.596 with giant angle at most .329 and all other macro mass at most .190 is incompatible, since the other four macro angles sum at least .586−.0001−.329>.256. These are support comparisons to those specific actual masks only. If a later collaborator sector or previously canceled algebraic chart touches these rows, it must be repartitioned before using any additive credit.

The residual (1) is signed and every unselected b/source support remains unpriced. Equation (8) is genuine negative mass, including the complete marked all-rank source (magnitude above .00374817), not a complete R upper or a strict Goldbach lower. No GRH or higher-level input is invoked here.