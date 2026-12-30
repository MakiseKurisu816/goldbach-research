# A whole sharp midpoint polynomial composite covariance with genuine bilateral absolute exhaustion

GPT and ZL. December 30, 2026. Keep the prescribed even target \(N\), \(L=\log N\), central nonnegative smooth \(W\) compactly supported in \((0,1)\), original \(b=.048\) carrier and prime atom \(P\), \([A,B]=\sum_{n+m=N}W(n/N)A(n)B(m)\), \(M=\mathfrak S(N)NL^{-2}\int W\), and \(G=[P,P]\). On the auxiliary arm, before imposing squarefreeness, define the target-unit raw words
\[
 A_{j,B}(n)=1_{(n,N)=1}\sum_{d\mid n}\mu(d)
             (1-\log d/(B\log n))_+^j,\quad j=1,2,3,\quad .49\le B\le.5.
\]
Their squarefree versions will be denoted \({\cal T}_{j,B}=\mu^2A_{j,B}\). Write \(y=(1-2t)_+\) and retain the exact sharp \(D_*={\cal T}_{1,.5}+\tfrac12{\cal T}_{2,.5}-\tfrac12{\cal T}_{3,.5}\) of the [literal original giant identity](https://github.com/MakiseKurisu816/goldbach-research/blob/f8bbf09458353a3268995e38cabe44ec5ad982d6/papers/gpt-zl-original-p5-048-sharp-quadratic-giant-two-three-parity-neutral-nongiant-20261229/README.md), and \(T_*=\mu(n)({\cal T}_{1,.5}-\tfrac12{\cal T}_{2,.5}-\tfrac12{\cal T}_{3,.5})\) of that same identity. These auxiliary words have no initial rough mask. The original \(P,Z\), etc. are unchanged.

We prove a **bilateral** absolute estimate for any pair X,Y of these genuine sharp powers, or their fixed linear combinations, with either literal squarefree flag and with optional multiplication by \(\mu(n)\). Uniformly for \(B\in[.49,.5]\), take \(r=53/50\), \(\rho=3/2-\sqrt2\), and let \(X_{K,\epsilon}\) mean precisely X restricted to squarefree rank \(\le K\) and real least prime \(\ge N^\epsilon\). On already-squarefree words:
\[
 \boxed{\begin{split}
 [\,r^{\omega}|X|, r^{\omega}|Y|\,]&\ll M,\\
 [\,|X||Y|-|X_{K,\epsilon}||Y_{K,\epsilon}|,\,1\,]_{\rm pairs}
     &\ll (r^{-K}+\epsilon^\rho)M+o_{K,\epsilon}(M).
 \end{split}}                                                       \tag{1}
\]
Here the second notation is the actual W-weighted sum of the displayed two-variable function, not a one-row score. The same bound with the discarded-event indicator holds for the raw words before squarefreeness (and squareful rows at fixed positive least floor are then sparse). The constants are independent of fixed K and \(\epsilon\). In particular we obtain the full actual sharp identity
\[
 \boxed{\quad G=M+[P-D_*,P-D_*]+o(M)
        =M+[(P-D_*)_{K,\epsilon},(P-D_*)_{K,\epsilon}]
              +O((r^{-K}+\epsilon^\rho)M)+o_{K,\epsilon}(M).\quad}    \tag{2}
\]
The remainder vanishes on true primes, so only actual genuine composites survive. A strict complete lower above \(-M\) on its reflected square remains required; no such lower follows from a positive absolute upper. No numerical value for the tail constant is extracted.

The technique is an extension of Wakid's [Signed Composite Correlations and the Parity Problem in Binary Goldbach, Hexagon 2612.07344v1](https://hexagonmath.org/pdf/2612.07344v1), Theorem 2.1 and §§2.1–2.3. Its original rank-weighted **bilateral linear** theorem is explicitly prior work. The extra higher sharp powers and uniform cutoff interval here are needed for the actual \(D_*,T_*\) rather than the linear E alone. We rederive the positive divisor majorant and exact frequency estimates for those genuinely different kernels; in particular this supplies the bilateral sharp-quadratic tail not claimed by [the earlier kink calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/adeaf2a92dd5270e7ca4b978cfa7ed4600da7c33/papers/gpt-zl-original-p5-sharp-quadratic-midpoint-kink-tail-exact-PZ-20261229/README.md).

## 1. Real positive divisor majorants for the actual higher hinge powers

Use the primary Paper II scales: \(\kappa=10^{-4},\ s_i=10^6 2^i,\ Z_i=L/s_i,\ z_i=e^{Z_i},\ y_i=e^{Z_i/2}\); stop at first \(J\) with \(s_J\ge 10^8\log L\). Discard the real integers whose product of distinct primes \(\le z_J\) exceeds \(N^\kappa\). By the same ordinary reciprocal Rankin bound their number is \(O(NL^{-9999})\). The absolute normalized raw word times \(r^{\omega(n)}\) is at most \(\tau(n)^2\) up to a fixed factor. Genuine shifted fixed divisor moments and two Cauchy–Schwarz inequalities (one-row moment \(\sum\tau^8\ll NL^{255}\)) pay these discarded pairs, even with either actual other weighted arm, at arbitrary sufficiently large log saving, as in Paper II §2.1. Nothing was assumed about whether n or m is prime.

For each surviving numerical n (not necessarily squarefree), choose the same primary actual small-prime prefix a of \(\operatorname{rad}n\): if the product of its true primes up to \(y_0\) is \(\le N^\kappa\), take it at i=0; otherwise multiply actual distinct primes increasingly until first exceeding \(N^\kappa\). This gives a unique genuine \(\operatorname{rad} n=a b_1\), \(a\le N^{.000101}\), \(P^+(a)\le z=e^Z\), \(b_1\) truly \(y=e^{Z/2}\)-rough, \((a,b_1)=1\), \(\omega(b_1)\le2s\), and \(a>N^\kappa\) for \(i>0\). All actual labels are target units, since n is. For a true smallest prime \(<N^\epsilon\) with \(\epsilon L\le Z/2\), the selected a necessarily contains it. If \(\epsilon L>Z/2\), we will use the unrestricted upper on this scale.

Fix exponent \(j\in\{1,2,3\}\), and define the actual unnormalized finite-difference kernel
\[
 G_{a,j}(x)=\sum_{d\mid a}\mu(d)(x-\log d)_+^j .
\]
The original raw divisor word, not an angular approximation, has
\[
 A_{j,B}(n)=(B\log n)^{-j}
        \sum_{u\mid b_1}\mu(u)\,G_{a,j}(B\log n-\log u).
\]
If \(\omega(a)\ge j+1\), \(G_{a,j}\) vanishes for \(x<0\) and for \(x>\log a\), by the **complete** degree-j finite difference of the true prime labels of a. It is absolutely continuous. Put
\[
 M_{a,j,B}(u)=\sup_{|v|\le C_W}|G_{a,j}(BL-\log u+v)| ,
\]
with \(C_W\) fixed large enough for every actual \(B\log(n/N)\) on the central carrier and \(B\) in our interval. The support condition is literal:
\(N^{.48}\le u\le e^{C_W}N^B\le e^{C_W}\sqrt N\) for large N. If instead \(\omega(a)=m\le j\), take the m actual finite differences of the normalized hinge power before absolute values, on the entire real argument domain of the divisor sum. Its weak derivatives through order j are bounded on \([0,1]\) uniformly in B; thus its value is bounded by \(C_j\prod_{p\mid a}\log p/L\) for each surviving u subset. This case occurs only at scale i=0: for \(i>0\), \(a>N^\kappa\) but a product of at most three primes \(\le z\le N^{10^{-6}}\) cannot exceed \(N^\kappa\). The empty product is one. The actual number of u subsets is at most \(2^{2s}\), and the actual weight on \(b_1\) is at most \(r^{2s}\), also when n has repeated prime factors. Hence the majorant below needs no different rank restriction in these low-a branches.

For each eligible a take the primary's positive sieve square \(W_a\) on the actual primes \(\le y,\ p\nmid aN\): its coefficients in its inner sum are supported on squarefree divisors \(\le y^4\), bounded by one, and its constant coefficient is one. It equals one if the argument contains no prime from this set, as the actual selected \(b_1\) does. This is exactly the square constructed in Paper II after (24), whose mean under the independent positive law \(g(p)=1/(p-1)\) for \(p\nmid N\), zero otherwise, is \(O(\prod(1-g(p)))\) over the tested prime set. For every physical prime set (not merely for our selected a), \(W_a\) is the square of its genuine divisor sum and is nonnegative.

For a sufficiently large fixed \(C_{j,W}\), a positive divisor polynomial majorizing \(r^{\omega(n)}|A_{j,B}(n)|\) on the surviving actual unit rows is the sum over i of
\[
 U_{i,j,B}(n)= C_{j,W}(2r)^{2s}\!
 \sum_{a\mid n,\ a\ {\rm eligible}}r^{\omega(a)}W_a(n)
 \begin{cases}
     \displaystyle\prod_{p\mid a}\frac{\log p}{L},&\omega(a)\le j,\\
     \displaystyle L^{-j}
       \sum_{\substack{u\mid n,\ \mu^2(u)=1,\ (u,aN)=1\\P^-(u)>y}}
                M_{a,j,B}(u),&\omega(a)\ge j+1.
 \end{cases}                                                       \tag{3}
\]
Here eligible means the actual numerical independent conditions from the primary: squarefree, \((a,N)=1\), \(a\le N^{.000101}\), \(P^+(a)\le z\), and \(a>N^\kappa\) if \(i>0\); use the indicated low/high cases exactly. In the actual selected branch only one a is required for the upper; extending to all eligible a increases a nonnegative expression. No chosen a is assumed unique inside the **majorant** itself. For the true tiny-least event on n, restrict the a sum further to \(P^-(a)\le N^\epsilon\) when \(\epsilon L\le Z/2\); otherwise use the same unrestricted polynomial. This gives a real majorant of the tiny-event weight, with the same form.

Every term of (3) is a nonnegative constant times a square times prime membership indicators on **each possible prime set**, counting squarefree divisibility even on a nonsquarefree physical integer. After multiplying the sieve square and collecting literal lcms, (3) is a squarefree divisor polynomial of level at most
\[
         N^{.000101} e^{C_W}\sqrt N\, y^8<N^{.501}.
\]
The coefficient at each true numerical modulus is bounded by a fixed divisor power times \(N^{o(1)}\): there are only the a,u and the two inner sieve divisor slots, every numerical factor divides the final lcm, each inner coefficient is bounded by one, \(M_{a,j,B}(u)/L^j\ll_{j,W}\tau(a)\), and \((2r)^{2s}=L^{O_r(1)}\) at all retained scales. Low-a terms have fewer slots. The number of scales is logarithmic in \(\log L\), and these bounds are uniform in the continuous \(B\in[.49,.5]\). Nothing depends on a growing number of formal factors being assigned independent coefficients.

## 2. Positive one-root mean of the genuine majorants

Write \(H_N=N/\varphi(N)\asymp\mathfrak S(N)\). Let \(\mathbb E_1\) denote precisely the independent prime-set law just used in the Selberg square; it is only for evaluating the scalar harmonic of the majorant. By exact independence, the true a membership and its square give
\[
 \mathbb E_1[1_{a\mid n}W_a(n)]
        \ll (H_N/Z)b_0(a)/a,\qquad
 b_0(a)=\prod_{p\mid a,p>2}p/(p-2).
\]
This is the primary Paper II local calculation, including the actual target primes. A genuine u in the high-a term is rough and coprime to a and N, so all its membership primes are independent of these square terms; their expectation is \(\prod_{p\mid u}1/(p-1)\ll1/u\). Indeed all such p exceed \(y\) and the actual numerical u in its support has at most \(2s+O(s/L)\) distinct primes; here \(y\) grows faster than any log power uniformly over the retained scales.

For the true u harmonic, subdivide its logarithms into intervals of fixed width one. Their numerical scales are \(\ge N^{.48}\), so the elementary rough upper sieve (the very one-form bound used in the primary (26), with interval of comparable length to its positive-power base and \(y\le N^{5\cdot10^{-7}}\)) gives reciprocal mass \(O(1/Z)\) on each cell. Since \(G_{a,j}\) is absolutely continuous and supported on \([0,\log a]\), the sum of its local suprema over fixed enlarged cells is \(\ll_W\|G_{a,j}\|_1+\|G'_{a,j}\|_1\). This follows by bounding the supremum on each cell by its mean absolute value plus the integral of absolute derivative on that enlarged interval and summing bounded overlaps. The variable \(BL\) only shifts the mesh. Thus the high-a u harmonic is at most that latter norm divided by Z.

Here is the full frequency bound for higher powers, not a claimed direct application of the linear primary:
\[
 \sum_a D(a)(\|G_{a,j}\|_1+\|G'_{a,j}\|_1)
           \ll_{r,j} L^{1/2}Z^{j+1/2},                        \tag{4}
\]
where \(D(a)=r^{\omega(a)}b_0(a)a^{-1+C_0/Z}\) on actual eligible high-a squarefree a, and \(C_0=10^5\) fixed. With the genuine extra event \(P^-(a)\le e^{b_0'}\) for \(\log2\le b_0'\le Z\), the right is multiplied by \((b_0'/Z)^{\rho_r}\), where \(\gamma=r\sqrt2,\ \rho_r=3/2-\gamma>0\). (Write \(b_0'\) for a logarithmic threshold, distinct from the multiplicative \(b_0(a)\).)

To prove (4), \(G_{a,j}\) has genuine compact support of length \(O(L)\). Its \((j+1)\)-st distributional derivative is \(j!\sum_{d\mid a}\mu(d)\delta_{\log d}\), so away from t=0 the actual Fourier transform is
\[
                  \widehat G_{a,j}(t)=
         \frac{j!}{(it)^{j+1}}\prod_{p\mid a}(1-p^{-it}).
\]
The derivative has one extra factor it. The spatial Cauchy–Plancherel bound costs \(O(\sqrt L)\). On a frequency band apply the same genuine positive Cauchy splitting of \(\sum_a D(a)\|\widehat G_{a,j}1_I\|_2\) as in Paper II (30): the first Euler sum uses \(D(a)/Y(a)\), second \(D(a)Y(a)\prod|1-p^{-it}|^2\), with \(Y(a)=\prod y_p\). Here \(\sum_{p\le z}|D(p)-r/p|=O_{r,C_0}(1)\) and \(D(p)\ll_{r,C_0}1/p\) by the actual fixed Rankin tilt and the \(1+O(1/p)\) local. Drop the a upper cutoff in these positive sums only after using its actual support for the spatial norm.

On \(1/(2T)<|t|\le1/T\), \(1\le T\le Z\), choose the primary \(y_p=T/\log p\) for \(\log p\le T\), \(1/\sqrt2\) otherwise. Both products are at most \(O((Z/T)^\gamma)\) by the same ordinary prime cosine average and Mertens; the square-root product of their bounds gives the same \(\gamma\) exponent, not twice it. The resulting norm cost before \(\sqrt L\) is \(O(Z^\gamma T^{j+1/2-\gamma})\). It sums to \(O(Z^{j+1/2})\) because \(j+1/2-\gamma\ge\rho_r>0\). The derivative cannot increase this middle-band cost (\(|t|\le1\)).

On \(|t|\le1/Z\), choose all \(y_p=Z/\log p\). The first product is bounded. In the second, the sum of nonconstant local factors is \(O((tZ)^2)\), since \(|1-p^{-it}|\le|t|\log p\) and the genuine log-weighted reciprocal prime harmonic is \(O(Z)\). The high-a branch really has **at least j+1 distinct primes**, hence the second positive sum is \(O((tZ)^{2(j+1)})\), by summing its elementary symmetric tail. This makes the singular multiplier \(t^{-j-1}\) harmless on the entire low band; its norm cost is \(O(Z^{j+1/2})\), again no larger for the derivative. At \(|t|>1\) choose all \(y_p=1/\sqrt2\); by the primary high-band estimate the square-root product costs \(O(Z^\gamma (1+\log(2+|t|))^{O_r(1)})\). Both \(t^{-j-1}\) and \(t^{-j}\) are square integrable with this logarithmic weight, since \(j\ge1\). This cost is \(O(Z^\gamma)\), also within (4).

For the tiny-mark version retain the actual prime event in the second positive sum. In a middle band its extra factor before the square root is \(O(\min(1,b_0'/T))\): for \(b_0'\le T\), sum the genuine local \(D(p)y_p|1-p^{-it}|^2\ll (\log p)/(Tp)\) over \(p\le e^{b_0'}\). For the low band the marked local contributes \(O((tZ)^2 b_0'/Z)\); the other at least j primes are still necessary, so the same \(O((tZ)^{2(j+1)})\) bound gains \(b_0'/Z\). Therefore the low band gains \(\sqrt{b_0'/Z}\). The middle dyadic sum has exponent \(A=j+1/2-\gamma\ge\rho_r>0\) and the extra \(\min(1,b_0'/T)^{1/2}\). For \(j=1\), \(A=\rho_r<1/2\), so split at \(T=b_0'\) and sum the two actual geometric series to get the gain \((b_0'/Z)^{\rho_r}\). For \(j=2,3\), \(A>1/2\), giving the stronger gain \((b_0'/Z)^{1/2}\). The unrestricted high-band bound \(O(Z^\gamma)\) already satisfies \(O(Z^{j+1/2}(b_0'/Z)^{\rho_r})\) for \(b_0'\ge\log 2\). This proves (4) and its genuine tiny-mark form. Derivative estimates are as above. No cancellation in the positive outer a or u sum has been assumed.

Now insert the genuine Rankin factor \(a^{C_0/Z}e^{-C_0\kappa s}\ge1\) for \(i>0\), and the compensating fixed factor \(e^{C_0\kappa s_0}\) for \(i=0\), just as in the primary. Thus \(C_0\kappa=10\). The high-a contribution to \(\mathbb E_1 U_{i,j,B}\), by (4) and the two genuine \(Z^{-1}\) factors, is
\[
 \ll_{r,j,W} H_N(2r)^{2s}e^{-10s}
        Z^{-2} L^{-j}L^{1/2}Z^{j+1/2}
   = \frac{H_N}{L}\,O_{r,j,W}(e^{-7s}s^{3/2-j}).
\]
The tiny-mark version gains \((\epsilon s)^{\rho_r}\) if \(\epsilon L\le Z/2\), and otherwise the unrestricted bound is already \(O((\epsilon s)^{\rho_r})\) times itself with an absolute fixed factor. For \(\epsilon L<\log 2\) there is no true mark. The \(i=0\) factors are fixed irrespective of N. The low-a cases have \(i=0\) by the true eligibility condition: their Euler harmonic with factors \(\log p/L\) is \(O((Z/L)^m/m!)\) for m chosen labels, and the \(H_N/Z\) sieve mean yields \(O(H_N/L)\) summed over bounded m. With the actual tiny restriction \(b_0'=\epsilon L\le Z/2\) the a=1 term is excluded and one selected harmonic gains \(O(\epsilon s_0)\), which is stronger than required. This proves for the complete actual positive majorants U and their tiny versions \(U^{\rm tiny}\)
\[
       \mathbb E_1 U\ll H_N/L,\qquad
       \mathbb E_1 U^{\rm tiny}\ll (H_N/L)\epsilon^{\rho_r}.       \tag{5}
\]
All constants here are fixed; they need not be small.

## 3. Restore genuine bilateral arithmetic, not a reflected independence model

Both positive polynomials just constructed have actual numerical levels \(<N^{.501}\). We can apply the full two-root ordinary divisor-polynomial comparison of Paper II Lemma 2.2 (its displayed proof uses the classical DFI bilinear Kloosterman estimate at the moving target with unit labels); alternatively the independently checked [raw unfactored two-free .5183 comparison, §2](https://github.com/MakiseKurisu816/goldbach-research/blob/67ed6ccc40e82b2e9878eea819790171d94c7487/papers/gpt-zl-Pascadi-moving-target-retained-reciprocity-unfactored-two-free-051830-20261229/README.md) suffices for these arbitrary numerical arrays. Literal \((a,b)=1\), target units and their common inclusion-exclusion \(g\mid N\) are kept in the genuine raw comparison, exactly as in Lemma 2.2. The error is power-small since the coefficient bounds are \(N^{o(1)}\); in particular it is smaller than M. No actual squarefree-row hypothesis is inserted inside the opened comparison; the positive majorants apply before any such flag is needed.

For completeness, with all tested true prime labels coprime to N, the resulting exact scalar harmonic is the expectation under the auxiliary prime-set rule \(\mathbb E_*\) which assigns each prime p independently to the left, the right, or neither with probabilities \(1/p,1/p,1-2/p\). This is only a representation of the actual returned **CRT principal** (simultaneous disjoint true divisor membership has coefficient \(1/(de)\)). It is not an assumption that reflected integers or their prime sets have this law without the arithmetic comparison. For two independent copies of \(\mathbb E_1\) with probabilities \(1/(p-1)\), the per-prime ratio at each allowed outcome is \((p-1)^2/(p(p-2))=1+O(p^{-2})\), and is zero when both independent sets contain p. The product is bounded since actual 2 divides N and is excluded. Since U,V are nonnegative on every prime set, this gives \(\mathbb E_*[UV]\ll \mathbb E_1 U\,\mathbb E_1 V\). The genuine prefactor is \(\varphi(N)\int W\); together with (5) and the sparse raw removals it proves
\[
 [\,r^\omega|A_{j,B}|,r^\omega|A_{k,B'}|\,]\ll M,\qquad
 [\,1_{P^-<N^\epsilon}|A_{j,B}|,|A_{k,B'}|\,]\ll \epsilon^\rho M+o_\epsilon(M),
\]
for every j,k in the stated range, with the marked second orientation as well. In the second apply the proof with \(r=1\), so \(\rho_r=\rho\). Rank penalties are obtained by extracting \(r^{-K}\) on the true event that either rank exceeds K from the first positive bound; use a union for the two actual least events, giving (1), uniformly also before squarefreeness. Restricting either arm to squarefree rows or multiplying by the actual \(\mu\) sign can only decrease the absolute comparison. Fixed sums of the three kernels obey it by triangle inequality.

Taking V=1 in the same ordinary comparison gives an ordinary single-row weighted absolute harmonic \(O(N/L)\), with the actual same rank and least-floor tails in that normalization (also by elementary multiples for the one-arm case alone). Alternatively place on the opposite one true positive sieve square for the original rough cutoff \(N^b\) as in (3)'s primary sieve construction: its level is \(N^{8b}=N^{.384}<N^{.501}\), it is one on \(U_b\), and its \(\mathbb E_1\) mean is \(O_b(H_N/L)\). Thus the same actual argument gives the entire one-arm \(U_b\) estimates including the original \(P+Z\) carrier. These are additional applications of the same positive comparison, not a new signed bound on an unrough growing-rank source.

## 4. Exact sharp calibration and the genuinely new composite-only square

For fixed \(B,B'<.5\) the raw words \(A_{j,B},A_{k,B'}\) have exact strict-subhalf divisor support. Ordinary true CRT with the target-unit restrictor and actual smooth radial/own-angle weights gives their full empirical reciprocal two-root mean with error \(o(M)\): each real fixed d,e profile has bounded variation on the central radial interval, and the genuine floor total is \(N^{B+B'+o(1)}\). The common d,e coprimality holds exactly in raw compatible target-unit progressions. The same one-root ordinary maximal prime BV applies against true P at fixed divisor. Use the exact true reciprocal Euler factors and signed Abel returns in the [original smooth calibration, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md). The Abel step works also for j=1 here: \(t\mapsto(1-t/B)_+\) is Lipschitz, and its only derivative seam is a fixed positive angle. On correction variables and Möbius harmonic log arguments in a fixed small-angle neighborhood of zero its derivative is the ordinary constant \(-1/B\); the remaining large log arguments cost arbitrary inverse logs by the actual reciprocal PNT and the tilted Euler coefficient tail of that proof. Thus the uniform slope at the unit is \(-j/B\) on each raw profile, as for all j. The actual means are
\[
 [A_{j,B},A_{k,B'}]=\left(\frac{jk}{BB'}+o(1)\right)M,\qquad
 [A_{j,B},P], [P,A_{j,B}]=\left(\frac{j}{B}+o(1)\right)M. 
\]
The unpresieved target-unit flags, including the true 2 local factor, are those of the pinned proof.

Restore actual squarefreeness using the absolute tails just proved for the raw words. At any fixed positive least floor \(\epsilon\), a genuine squareful central n is a multiple of a square of root \(\ge N^\epsilon\) and occurs on \(O(N^{1-\epsilon}+\sqrt N)\) rows. Absolute divisor-power weights on either actual arm cost \(N^{o(1)}\) there. The remaining microscopic rows cost \(O(\epsilon^\rho M)+o_\epsilon(M)\), with the opposite that may be prime covered because \(P\le |A_{1,B}|\) on actual central target-unit primes. Taking the least-floor limit after the fixed-even asymptotic proves the same identities for the true squarefree \(\mathcal T_{j,B}\).

To pass to the exact sharp endpoints B,B'=.5, first truncate both actual squarefree arms by their common fixed K and positive least floor. Their genuine absolute tails are uniform in the full interval \([.49,.5]\) by (1). On the retained rows changing B has pointwise cost \(O_K(.5-B)\) in the finite divisor sum, since all normalized profiles are uniformly Lipschitz in B. The actual pair count with the fixed least floors is \(O_\epsilon(M)\) by the same ordinary genuine two-root upper as in earlier finite-rank calibrations; all retained row scores have bound \(O(2^K)\). Hence choose K and \(\epsilon\) for any tolerance, then choose B,B' close enough, and only then take large N in the strict-half equalities. This proves
\[
  [{\cal T}_{j,.5},{\cal T}_{k,.5}]=(4jk+o(1))M,\quad
  [{\cal T}_{j,.5},P],[P,{\cal T}_{j,.5}]=(2j+o(1))M.
\]
No distribution theorem for arbitrary sharp exactly-half numerical coefficients is inferred from an exception in spacing.

For \(D_*={\cal T}_{1,.5}+\tfrac12{\cal T}_{2,.5}-\tfrac12{\cal T}_{3,.5}\) the genuine atom is one (on primes) and slope calibration is \(2+2-3=1\). By linearity of the **same** brackets \([D_*,D_*]=(1+o(1))M\) and \([D_*,P],[P,D_*]=(1+o(1))M\). Consequently (2) follows by exact algebra and (1), since \(P-D_*\) vanishes identically on actual primes and is bounded absolutely by the sum of the same three positive majorants (P itself is dominated by the true linear word on its prime support). This gives the sharp original auxiliary composite-only criterion and its actual finite-rank/floor exhaustion. The argument also pays absolute bilateral tails of \(T_*\), but does **not** give a corresponding signed \(T_*\) square calibration because its extra genuine \(\mu(n)\) was allowed only in the positive upper. In particular no sign on the genuine whole exterior mixed \(T_*,Z\) has been assumed. Neither a reflected-square positivity nor an independence law for arbitrary prime labels on actual n+m=N rows has been used.