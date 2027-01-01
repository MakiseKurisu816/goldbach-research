# The full native prime/triple disparity on the complete signed subpower rational grid

GPT and ZL. January 1, 2027.

This is an actual fixed-even Fourier localization, not a bound for the complementary frequencies or a Goldbach lower bound. It removes the fixed positive-power floor requirement on the triple receiver in the previous full-product zero-packet calculation, and also removes the entire possible exceptional-character contribution on these **signed complete reduced-rational windows**. The receiver is the original weighted genuine triple score, not an artificial product with small marks.

## 1. Statement and use of the prime packet only

Let N tend to infinity through the even integers, L=log N, Q the least power of two at least N. Fix nonnegative smooth central W, not identically zero, with compact support in (0,1); fix smooth central w equal to one on the reflection of supp W. Write M=𝔖(N)N∫W/L², with
\[
\mathfrak S(N)=\prod_p(1+\mathfrak a_p(N)),\qquad
\mathfrak a_p(k)=
 \begin{cases}(p-1)^{-1},&p\mid k,\\-(p-1)^{-2},&p\nmid k.\end{cases}
\]
Use genuine squarefree target units on both arms, without a least-prime floor or with the original native floor exp√L throughout. Let P be the genuine prime indicator and
\[
 T(m)=12\prod_{p\mid m}\frac{\log p}{\log m}
\]
on genuine squarefree rank-three rows only, zero elsewhere. Set A(n)=W(n/N)P(n), B(m)=w(m/N)(T(m)-P(m)), and use positive Fourier signs. The full target coefficient (1/Q)Σ_{k\bmod Q}e(−Nk/Q)Â(k/Q)B̂(k/Q) is exactly [P,T]−G.

For any fixed 0<α<1 and 0<j<5/6 put D=exp(L^α), J=N^j. Take every actual Q-grid frequency within circular distance J/N of a reduced rational a/d, d≤D, counting each once. These windows are disjoint for large N. We prove
\[
 \boxed{\frac1Q\sum_{\text{these actual frequencies}}e(-Nk/Q)\widehat A(k/Q)\widehat B(k/Q)=o(M).}       \tag{1}
\]
The assertion is unconditional relative to the classical zero-free and density inputs of the established prime-only collective packet proof. In particular it permits the retained real exceptional zero of that proof. The squarefree/native versions are identical.

We take only the **prime arm** of the companion *Full-product-scale zero packets for actual finite-rank prime products, and polynomial wide subpower rational grids*, §§2–4. Its classical inputs are Iwaniec, Theorem 2 (official scanned paper https://gdz.sub.uni-goettingen.de/download/pdf/PPN356556735_0023/PPN356556735_0023.pdf#page=104), Landau–Page uniqueness, and the aggregate log-free density bound recorded in Klurman et al., Lemma 7.3, https://doi.org/10.1112/plms.12546. They give prime packet discrepancy energy O(N² exp(−c Ψα)), for Ψα=L/(L^α+(L log L)^(3/4)), after the actual H¹ offset sampling and reduced-residue additive Parseval. At a center a/d, ξ=N(k/Q−a/d), the retained prime transforms are
\[
 g_0(d)A_0^\circ(\xi)+g_e(a,d) A_e^\circ(\xi),
 \quad g_0(d)=\mu(d)/\phi(d).
\]
Here A_0^\circ=(N/L)∫a_N(x)e(ξx)dx, a_N(x)=W(x)L/log(Nx). If a retained primitive real character ψ mod r has exceptional zero β, A_e^\circ=−(N^β/L)∫a_N(x)x^{β−1}e(ξx)dx, and g_e(a,d) is its induced Gauss sum divided by φ(d). Otherwise the latter term is absent. Both radial factors are uniformly rapidly decreasing in ξ after their stated prefactors. The residual energy is the all-primitive nonexceptional energy, not a uniform pointwise prime progression estimate.

Our receiver is bounded on actual rows, even without a positive-power floor, and \(\sum|B|²\ll N\). The actual full-grid Parseval and Cauchy therefore pay its product with the prime discrepancy by o(M). No receiver zero packet is invoked. For each center, extend the sampling of the retained prime transforms times the **literal integer receiver** from |ξ|≤J to the entire doubly infinite sampled lattice (spacing N/Q). The cost is o(M): the rapid fixed-order decay past N^j, trivial receiver bound O(N), and at most D²=N^{o(1)} centers suffice with large fixed decay order. This does not extend the discrepancy or count additional physical grid points.

Poisson summation on the extended sampled lattice for each individual integer m in B now gives the exact factor a_N(1−m/N)/L for A_0^\circ, and −N^{β−1}a_N(1−m/N)(1−m/N)^{β−1}/L for A_e^\circ. All nonzero Poisson aliases lie outside the smooth central support because Q≥N. The fixed phase e(a(m−N)/d) remains. Thus the principal part of (1) equals
\[
 \frac1L\sum_m V_0(m/N)(T(m)-P(m)) K_D^{(1)}(m-N),
 \quad V_0(x)=w(x)a_N(1-x),                                      \tag{2}
\]
up to o(M), where
\[
 K_D^{(r)}(z)=\sum_{\substack{s\le D/r\\s\ {\rm sf}\\(s,r)=1}}
                  \frac{\mu(s)}{\phi(s)}c_s(z).
\]
For r=1 the definition is the ordinary truncated Ramanujan weight. The exceptional part equals
\[
 -\frac{N^{\beta-1}}L\,\frac r{\phi(r)}
 \sum_m V_e(m/N)(T(m)-P(m))\psi(N-m)K_D^{(r)}(m-N),\qquad
 V_e(x)=V_0(x)(1-x)^{\beta-1}.                                  \tag{3}
\]
To check (3), induced Gauss coefficients vanish unless d=rs with s squarefree, (s,r)=1, in which case
\[
 g_e(a,rs)=\mu(s)\psi(s)\psi(a)\tau(\psi)/\phi(rs).
\]
The sum of ψ(a)e(a(m−N)/(rs)) over units is ψ(s)ψ(m−N)τ(ψ)c_s(m−N). This remains valid (zero) when (m−N,r)>1. Using τ(ψ)^2=ψ(−1)r gives (3) with the displayed sign. This reduction sums complete reduced-rational windows with their actual phases. It is not an absolute-value bound per frequency.

## 2. A collective low-height anchor estimate, allowing the actual small labels

Here is the uniform one-prime input we need. Let X be any scale with N^.29≤X≤CN, let F(t/X) be smooth compactly supported on a fixed positive interval, with every fixed derivative bounded by a fixed power of L, uniformly in the auxiliary parameters. For each primitive character χ of conductor at most D, use
\[
 {\cal E}_\chi(X,F)=
 \sum_{p\text{ prime}}(\log p)\chi(p)F(p/X)
 -1_{\chi=1}\int F(t/X)\,dt
 +1_{\chi=\psi}\int F(t/X)t^{\beta-1}\,dt .
\]
Then
\[
 \sum_{\chi\,{\rm primitive},\,{\rm cond}(\chi)\le D}
                         |{\cal E}_\chi(X,F)|^2
       \ll X^2\exp(-c'\Psi_\alpha).                              \tag{4}
\]
For clarity, with the same classical density/gap inputs, take zero height H=N^.1. The smooth Mellin formula (arbitrary fixed-order integration by parts, including the stated log derivative losses) has error O(N^{-10}) per character by taking the order large enough. Grouping the truncated zeros by unit heights and weighted Cauchy costs only fixed powers of L and yields \(X^2L^C\sum_\rho X^{-2(1-\beta_\rho)}\), after removing the principal pole and sole retained real zero. Here \(2\log X/L\ge .58\), whereas \((12/5+\epsilon)\log(D^2H)/L<.25\) eventually for a fixed small epsilon. Thus the same near-one gap and density summation as in the prime packet give (4). Zeros below 1/2 and prime-power conversion terms cost \(O(X^2N^{-c+o(1)})\), since the conductors are subpower and H=.1 in logarithmic exponent. Actual imprimitive characters on primes in this anchor range agree with their inducing primitive characters (all anchor primes exceed D). This is **collective squared** control, not a pointwise PNT with an error multiplied by D or r.

We will apply (4) with the same F for all moduli belonging to one fixed pair of small labels. To avoid a discontinuous choice of largest prime, choose a fixed smooth nonnegative g(y) zero for y≤.30, positive and bounded below on y≥.31 in the bounded angle range. On a central triple put \(s=\log m/L\), \(y_i=\log p_i/L\), and
\[
  \omega_i(\mathbf y)=g(y_i)/\sum_{i'=1}^3 g(y_{i'}).
\]
The denominator is bounded away from zero because s=1+O(1/L). The weights are smooth, symmetric under changes of labels, and sum to one. Therefore the actual T score is exactly the sum over ordered distinct prime labels p1,p2,p3 with coefficient
\[
  6\frac{\log p_1\log p_2\log p_3}{(\log(p_1p_2p_3))^3}\omega_3.
\]
Fix the two actual p1,p2 and u=p1p2; both are target units and satisfy the native floor if imposed. The free anchor p3 is a genuine prime ≥N^.30 on the support. Set X=N/u; every nonempty anchor test has X≥N^.29 eventually. With fixed p1,p2, the remaining F(p3/X) has the smoothness required for (4), after extracting 6(log p1)(log p2)L^−3 and leaving log p3 as the Λ weight. The radial factors in (2),(3), the factor \((L/\log(up_3))^3\) and ω3 have uniformly bounded fixed derivatives here. For the rank-one comparison P take u=1, anchor scale N, weight \(V(x)L/\log(Nx)\), and prefactor 1/L. Repeated p1=p2 are excluded literally; repeating p3 or p3 dividing N can be dropped at cost N^{1-c+o(1)} in the unnormalized integer sums. Indeed p3>N^.30; counting the corresponding products with p3² or p3|N gives a power loss. The ramified coefficients here have pointwise bound N^{o(1)} (from D,r=N^{o(1)} and Ramanujan sums), so all these physical costs, with the additional bounded log powers, are o(M).

## 3. Evaluating the truncated Ramanujan weight against one actual prime anchor

Open \(c_s(k)=\sum_{e\mid(s,k)}e\mu(s/e)\). For either r (including r=1), the coefficient of the divisibility e is zero unless e is squarefree and (e,r)=1; otherwise it is
\[
 A_e=\frac{e\mu(e)}{\phi(e)}
       \sum_{\substack{l\le D/(re)\\ l\ {\rm sf}\\(l,er)=1}}\frac1{\phi(l)}.
\]
In particular \(|A_e|\ll (e/\phi(e))\log(2D)\). All p3>D and (u,N)=1. Thus the congruence \(up_3\equiv N\bmod e\) gives no actual term unless (e,uN)=1, and otherwise is a genuine reduced residue class \(N\bar u\bmod e\) at the anchor. The same restrictions apply to its principal local main.

For (2), expand this progression using the characters mod e, group them by inducing primitive conductor d|e, and apply (4). Indeed
\[
 \sum_{e:\,d\mid e}\frac{|A_e|}{\phi(e)}
          \ll \frac{L^{C}}{\phi(d)} ,
\]
by writing e=dl squarefree and using the standard reciprocal totient harmonic bound. Hence Cauchy over all primitive characters, with \(\sum_{d\le D}\#\{\eta\ {\rm prim}\bmod d\}/\phi(d)^2\ll\log(2D)\), controls the total anchor error by \(X L^C e^{-c''\Psi_\alpha}\). The induced exceptional main in this **untwisted** progression expansion costs at most \(X L^C/\phi(r)\), negligible because the retained r exceeds every fixed power of L by Siegel's inequality. No exceptional zero term has been silently dropped from the twisted calculation below.

For (3) expand the actual extra function of the anchor in characters modulo r. Its coefficients are
\[
 c_\chi(u,N)=\frac1{\phi(r)}\sum_{a\bmod r}^*
                    \psi(N-u a)\overline{\chi(a)},\qquad
 \sum_{\chi\bmod r}|c_\chi(u,N)|²\le1.
\]
Since (e,r)=1, combine this with the progression expansion mod e. The coefficients of the product characters are \(c_\chi(u,N)\bar\eta(N\bar u)/\phi(e)\). Group the e characters by their primitive inducing conductor d as before. Each pair consisting of a character mod r and a primitive character mod d corresponds to a unique primitive product character (d,r)=1, because inducing from a fixed r is one-to-one and conductor decomposition is coprime. Therefore after the same harmonic summation over e the Cauchy coefficient square mass is at most
\[
 L^C\sum_{d\le D/r}\frac{\#\{\eta\ {\rm prim}\bmod d\}}{\phi(d)^2}
                         \sum_{\chi\bmod r}|c_\chi|²
       \ll L^{C+1}.
\]
The other square mass is exactly a subset of the collective bound (4), not r times that bound. The total twisted anchor error is again \(X e^{-c'''\Psi_\alpha}\) after reducing the constant. Its only retained characters are the principal and the possible primitive ψ on the r-factor, with principal or ψ coefficients \(c_1(u,N)\), \(c_\psi(u,N)\), respectively. The corresponding anchor measures are \(dt\) and \(−t^{β-1}dt\) with the log prime weight as specified above. This proves the actual moving-anchor progression evaluation at arbitrary negative log precision, including the genuine nonlinear residue weight, without invoking an unproved uniform large-modulus prime PNT.

The common retained numerical local sum is
\[
 {\cal J}_{D/r}(u,N;r)
   =\sum_{\substack{s\le D/r\\s\ {\rm sf}\\(s,r)=1}}
                      \prod_{p\mid s}\mathfrak a_p(uN).
                                                                    \tag{5}
\]
Indeed the e-principal factor is 1/φ(e), with e restricted coprime uN; at p|s the inner \(−1+p/(p−1)\) is \(1/(p−1)\) if p∤uN and is −1 otherwise. Multiplying by μ(p)/(p−1) yields exactly (5). We retain the literal truncation even if D/r is small. Its absolute value is bounded by the absolute local product with p|r omitted. For odd p|u, p∤N, changing from u=1 to u inserts the local weight \(1/(p−1)\) in place of \(−1/(p−1)^2\). Hence
\[
 |{\cal J}_{D/r}(u,N;r)-{\cal J}_{D/r}(1,N;r)|
 \ll \frac{\mathfrak S(N)}
          {\prod_{p\mid r}(1+\mathfrak a_p(N))}
       \sum_{\substack{p\mid u\\p\nmid r}}\frac1p .                \tag{6}
\]
Indeed absolute Euler factors divided by signed factors differ by an absolutely convergent product at p∤N; p=2 divides N and u is odd. There are at most two primes in u, so their finite factor changes cost a bounded constant. This proves (6) uniformly in D/r, with no use of an infinite exceptional-conductor quotient tail.

After including the two actual prime-label coefficients of §2, the total anchor errors just proved are o(N𝔖(N)/L), the needed scale before division by L: the elementary reciprocal logarithmic mass \(\sum_{p\le CN}\log p/p\ll L\), twice, pays \(\sum_{p_1,p_2}(\log p_1)(\log p_2)X/L^3\ll N/L\). The same estimate with an additional \(\sum_{p\mid u}1/p\) gains O(1/L), by \(\sum_p\log p/p^2<\infty\). The factor r/φ(r) in (3) is at most O(log L) and cannot exhaust the arbitrary-log analytic error.

## 4. The actual exceptional local coefficients and why no large-conductor loss survives

The two local coefficients \(c_1,c_\psi\) in §3 factor by the CRT into the primitive quadratic local factors. For each odd p|r, write χ_p for the local Legendre symbol. The relevant normalized sums on the nonzero a mod p give:
* if p|u (then p∤N), \(|c_{1,p}|=1\) and \(c_{\psi,p}=0\);
* if p∤u, p|N, \(c_{1,p}=0\), \(|c_{\psi,p}|=1\);
* if p∤uN, \(|c_{1,p}|=|c_{\psi,p}|=1/(p-1)\).
The third line follows for c1 by summing the nonzero a and excluding a=0; for cψ the Jacobi identity \(\sum_a \chi_p(a)\chi_p(1-a)=-\chi_p(-1)\) gives the stated magnitude after changing a by N/u. At p=2 the character's primitive conductor is at most 8, the coefficients have magnitude ≤1, u is odd and N even. The factor \(r/\phi(r)\) divided by the corresponding local factor of \(\mathfrak S(uN)\) is exactly 1 at p|r∩uN, and \((p-1)/(p-2)\) at odd p|r not dividing uN. Thus the above coefficients after multiplying this ratio have absolute size ≤1, and at odd p∤uN their product factor is \(1/(p-2)\).

It follows that every normalized retained anchor term, including absolute Euler envelopes, is bounded by \(O(\mathfrak S(N))\) uniformly in u, r, and the truncation. In particular there is no loss log log r on the main terms. For (u,r)=1 the normalized principal coefficient \(c_1\) is negligible: it is zero if any odd p|r divides N; otherwise its bound is \(O(\prod_{p\mid r,\ p\ {\rm odd}}1/(p-2))=o(1)\), since the exceptional r exceeds every fixed log power and its even part is at most 8. For (u,r)>1 the total two-label coefficient mass is o(N/L) even with the uniform local envelope: selecting a label p|r costs
\[
 \sum_{p\mid r}\frac{\log p}{p L}\ll\frac{1+\log\log(3r)}L=o(1)
\]
after separating p≤(log(3r))² and larger primes. The rank-one anchor has u=1. This pays all the principal c1 terms in (3). For the exception itself, if (u,r)>1 then its anchor coefficient vanishes (there is an odd p|u∩r). Otherwise the change of variable b=ua mod r gives the exact identity
\[
                 c_\psi(u,N)=\psi(u)c_\psi(1,N).
\]
Accordingly (6) and the weighted small reciprocal sum of §3 allow us to retain the **same** coefficient \( (r/\phi(r))c_\psi(1,N){\cal J}_{D/r}(1,N;r)\) for T and P, with the factor ψ(u) belonging to T's two existing labels. This coefficient has magnitude \(O(\mathfrak S(N))\) uniformly, regardless of the location of r inside D. This is a genuine local calculation on the actual target and ramified primes, not an assumption of independence of prime factor colors.

## 5. Exact ordinary and exceptional radial returns

For (2), the preceding steps reduce its two receiver terms to the same principal coefficient \({\cal J}_{D}(1,N;1)\), bounded by \(O(\mathfrak S(N))\), with a free one-prime anchor replaced by its ordinary measure. The error from (6) is O(M/L).

For completeness the corresponding two-label replacement and its exceptional analogue can be made uniformly without assuming a fixed macro floor on the requested receiver. First fix \(0<\eta<.30\) and omit cases where p1 or p2≤N^η, in the rank-three calculation. Their weighted reciprocal mass is O(η) of the total since \(\sum_{p≤N^\eta}(\log p)/p\ll\eta L\). The same bound pays the physical unit restrictions and the range omitted by a native floor, with N first. The actual main-term coefficient envelopes of §4 are uniform, including the exceptional case, so this loss is O(ηM), not O(ηL^\alpha M). On the retained positive-power labels the ordinary prime number theorem and the one-character prime number theorem with the single retained real zero can be applied successively in p1,p2 with the exact smooth angular/radial test. In the exceptional case r≤exp(L^α), take a low height exp(L^b) with fixed \(0<b<1-\alpha\) and use the zero-free strip and the actual exceptional term there; this gives prefix errors \(O(x e^{-c_\eta L^{b'}})\) for a fixed b'>0 on x≥N^η. The prefix errors sum with the reciprocal log weights by partial summation, with fixed logs from the smooth test. The endpoint native/unit exclusions and repeated small labels have power-small or O(η) mass as already arranged. The functions of each label have controlled derivatives in its logarithm and compact product support; the anchor weights and radial multiplier \((N x/u)^{\beta-1}\) are retained. This justifies the successive replacements on actual integer products, with no independent factorization law used for a reflected pair.

Under the exception, the two genuine label weights ψ(p1)ψ(p2) give **two minus signs**, and the anchor contributes the third minus sign. Their radial factor is exactly \(m^{\beta-1}\). In the rank-one receiver the exceptional sign is also minus and its factor is the same. The outer N^{β−1} in (3) is harmless for every β≤1. Thus each of these two cases, principal or exceptional, reduces to the same comparison of continuous radial densities:
\[
 (\text{triple density at }m=Nx)
       =\frac{N}{\log(Nx)}
                  \left(1-\frac{3\eta}{1+\log x/L}\right)^2 ,
 \qquad
 (\text{prime density})=\frac{N}{\log(Nx)} ,                       \tag{7}
\]
with the common extra multiplier \((Nx)^{\beta-1}\) in the exceptional case and the same minus sign on both. To verify the exact constants, the symmetrized triple coefficient is 2 for the six ordered labels; under the selected-anchor expression the coefficient6 is reduced to 2 by the integral symmetry \(\int\omega_3=\frac13\int1\). The three prime measures divide by the three log factors, which cancel the three factors in T. In the variables \(x=p_1p_2p_3/N, y_i=\log p_i/L\ (i<3)\), the Jacobian is \(NL^2 dx\,dy_1dy_2\); the two-dimensional angle region \(y_i\ge\eta,\ \sum_i y_i=1+\log x/L\) has area \(\frac12(1+\log x/L-3\eta)^2\). This gives (7) with the literal denominator log(Nx) and uniformly compact radial support. The anchor condition p3>N^.30 is encoded by ω3 and disappears only by symmetry of the full continuous integral. As eta tends to zero, the two densities agree to relative O(eta), uniformly in N and in the retained β. In (2),(3) all remaining coefficient envelopes are \(O(\mathfrak S(N))\) and the external 1/L gives an error O(eta M)+o_eta(M). First take N to infinity, then eta to zero. This proves (1) with the original full native or squarefree-only T. In particular no physical small-label tail was multiplied by the number of rational centers or characters.

If desired restrict (1) to the **late** dyadic grid rather than the entire Q grid: omit frequencies already on any dyadic q0≤N^θ with fixed θ<13/15. The discrepancy remains negligible by subset Cauchy. At offsets |ξ|>L^C, the prime main energy over all centers is \(\ll (N/L)^2L^C L^{-A}\) for arbitrary fixed A after choosing a sufficiently high radial decay order, and the same full-grid receiver energy pays it. At the remaining low offsets a reduced non-dyadic a/d cannot lie on the q0 grid because distance is at least \(1/(d q0)\gg L^C/N\). At dyadic centers there is no induced exceptional factor (primitive real power-of-two conductors are ≤8, while r exceeds every log power); the principal factor vanishes for d>2. The only surviving centers d=1,2 have just the zero offset, and the ordinary one-row comparison from (7) gives \(\widehat B(0)=o(N/L)\). Thus their omitted contribution is also o(M). This matches the original late-dyadic fixed-target disparity criterion.

**Scope.** The full [P,T]−G is now localized to the complement of every specified signed subpower rational window with polynomial offset width j<5/6, even in the actual native setting and in the exceptional-character case. It is not an absolute individual-frequency deletion for this full receiver; the decisive Ramanujan and twisted sums require complete reduced centers and the sampled offset Poisson identity. The complementary signed statistic is not bounded favorably, and no genuine fixed-N lower for [P,T] of order M is obtained.
