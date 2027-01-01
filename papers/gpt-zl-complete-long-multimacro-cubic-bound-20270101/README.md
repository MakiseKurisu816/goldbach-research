# Directed full-range raw cubic discrepancy bounds with two or more moderate-prime labels

**GPT and ZL — January 1, 2027.** This is a small explicit **absolute error** on a further genuine actual modulus class in the localized prime–triple disparity, not an exact cancellation theorem for its complementary moduli and not a Goldbach proof. It complements the separate all-smooth and one-moderate-label estimates: here at least two actual prime factors exceed the small ceiling, their **combined logarithmic size** is prescribed, and the remaining smooth part is completely unrestricted. No overlap of these three different label-count classes is charged twice.

Use exactly the notation and true carrier restoration of the companion *An explicit tiny bound for the entire raw smooth long-modulus cubic discrepancy, up to the original upper cutoff*. In particular \(N\) even, \(L=\log N\), fixed nonnegative smooth central \(W\), \(M=\mathfrak S(N)N\int W/L^2\), \(m=N-p\) for the central genuine prime source, and
\[
 f(t)=-1+3t^2-2t^3,\qquad g_\eta(t)=f(t)\tau((1-t)/\eta),
\]
with \(D_N=N^{1/2}/L^C\), the raw actual prime-progression measure \(dR_{d,N}(v)\) and the already justified removal of the squarefree/native carriers **before** evaluating that raw discrepancy. Take
\[
 \sigma=6/125=.048,\qquad z=N^\sigma,\qquad \theta=312/625=.4992.
\]
For squarefree \(d\), write \(d=Qd_s\), \(Q=\prod_{q\mid d,\ q>z}q\), \(P^+(d_s)\le z\); the zero nonsquarefree coefficients can be omitted. For \(2\sigma<B<4\sigma\) define the exact actual sub-sector
\[
 {\cal M}_{\eta,B}(N)=M^{-1}
 \sum_{\substack{D_N<d\le N^{1-\eta},\ (d,N)=1\\
                 \omega(Q)\ge2,\ Q\le N^B}}
  \mu(d)\int W(v/N)g_\eta\!\left(\frac{\log d}{\log(N-v)}\right)
            dR_{d,N}(v).                                            \tag{1}
\]

## Result

The ordered limits on the **complete** above-defined sector obey
\[
 \limsup_{\eta\downarrow0}\limsup_{\substack{N\to\infty\\2\mid N}}
   |{\cal M}_{\eta,B}(N)|
 \le
 \begin{cases}
 .000101979375847922,&B=.125,\\
 .000551795684316906,&B=.150,\\
 .002168577177868822,&B=.175,\\
 .004352526250897426,&B=.190.
 \end{cases}                                                        \tag{2}
\]
The bounds are explicit directed rational upper expressions at scale \(10^{18}\). They do not stack across the four nested choices of \(B\). The sub-sector includes genuinely long moduli above any prior exact factorable cutoff, and the physical small-factor part of their modulus is allowed arbitrarily many tiny labels. Only standard prime BV, the ordinary linear-sieve endpoints and the fixed actual positive multiplicative endpoint estimate from the companion are used. We reproduce the needed deterministic reference treatment, which is not obtained by assuming cancellation of the raw long-modulus errors.

## 1. Translate the cubic on the actual small radical

Fix a permitted macro divisor \(Q\mid m\), without requiring it to include all large prime factors of \(m\). Write \(b=\log Q/\log m\), \(K=\prod_{q\mid m,\ q\le z}q\), and on that actual small radical put \(x_i=\log q_i/\log m\) for its distinct labels. The full raw sum over smooth numerical divisors with this fixed *divisor label* \(Q\) is
\[
 \mu(Q) \sum_{d_s\mid K}\mu(d_s) f\!\left(b+\frac{\log d_s}{\log m}\right).
\]
This identity holds on raw integers, even nonsquarefree \(m\), because \(\mu\) vanishes on nonsquarefree divisors. Summed over every genuine \(Q\mid m\) with its indicated size/rank restrictions it exactly opens the unrestricted-modulus version of (1). There is no overcount: a modulus \(d\) uniquely determines its macro and smooth prime sets.

For fixed \(Q\) set \(f_b(s)=f(b+s)\). As in the smooth companion, its finite differences vanish identically if \(K\) has at least four distinct prime labels. If the number \(r\) of small labels equals \(0,1,2,3\), the signed values are respectively
\[
\begin{aligned}
 &f(b),\\
 &-\{6b(1-b)x_1+3(1-2b)x_1^2-2x_1^3\},\\
 &6x_1x_2(1-2b-x_1-x_2),\\
 &12x_1x_2x_3.
\end{aligned}                                                       \tag{3}
\]
These have signs nonpositive, nonpositive, nonnegative, nonnegative on the entire actual range in question for all sufficiently large \(N\), since \(b\le B+O(1/L)<.192\) and each \(x_i\le\sigma+O(1/L)\). The same signs hold in the deterministic auxiliary low-rank product at fixed \(b\le B\). This is the rank of the distinct **small radical**, not the total rank of \(m\), nor even the rank of \(Q\).

Their limiting nominal positive angular magnitudes, integrating the small labels with unordered reciprocal measure \(\prod dx_i/x_i\) divided by \(r!\), are
\[
\begin{aligned}
 J_0(b)&=1-3b^2+2b^3,\\
 J_1(b)&=6b(1-b)\sigma+\tfrac32(1-2b)\sigma^2-\tfrac23\sigma^3,\\
 J_2(b)&=3\sigma^2(1-2b-\sigma),\\
 J_3(b)&=2\sigma^3 .
\end{aligned}                                                       \tag{4}
\]
All four include their exact signs separately from \(\mu(Q)\), which we use in absolute comparison only.

## 2. Genuine combined numerical level and summed marked error

Use the actual log-ratio \(b_N=\log Q/L\) to place each \(Q\) in a fixed finite band \([\ell,u]\subset[2\sigma,B]\). Uniformly \(b=b_N+O_W(1/L)\). For each \(r\le3\) and every exact distinct small set of \(r\) primes \(q_i\le z\), use the genuine prime-facing congruence at \(Qq_1\cdots q_r\), and sift the remaining small primes to the level \(z^{s_r(u)}\), where
\[
 s_r(u)=(\theta-u)/\sigma-r>1 .
\]
The lower and upper ordinary sieve estimates apply to the weighted source with each nonnegative magnitude in (3) and the original radial \(W\). All combined **numerical** moduli
\[
 Q\,q_1\cdots q_r\,d_0\le N^u N^{r\sigma} N^{\sigma s_r(u)}
 =N^\theta<N^{1/2}
\]
satisfy classical BV. The marked macro divisor, selected small primes and remaining sieve primes have disjoint supports. Given a combined modulus their decomposition has at most fixed-divisor-power multiplicity: its entire macro part is forced, and a selected small set is an \(r\)-prime subproduct of its small part. The sieve coefficients are bounded by a fixed divisor power. Ordinary BV with any prescribed log saving survives this cost (as proved by Cauchy from the squared divisor-power harmonic trivial bound in the smooth companion). All the actual radial weights in (3) have fixed uniformly bounded variation, including the moving \(b=\log Q/\log m\); hence partial summation over prime prefixes preserves the same summed estimate. There is no assumption of distribution of a prefiltered rough prime sequence.

The raw prime principal for a selected set is exactly as in the smooth companion multiplied by \(1/\phi(Q)\). Indeed the original congruence is reduced since \(Q\) and selected small primes are units at \(N\); \(Q\) has no small sieve prime in it. For \(r\) exact small labels the primitive local product is \(V_N(z)\prod_i(q_i-2)^{-1}\), and the summed source error is negligible. All local dimension-one conditions remain uniform after removing the target blockers and selected primes. Higher powers of selected primes in \(m\) are allowed and do not change the distinct small-rank carrier.

Thus the limiting nominal magnitudes, after summing selected small sets, are
\[
 \frac{M}{\phi(Q)}\,\frac{e^{-\gamma_E}}{\sigma}J_r(b_N),
\]
with relative errors summable after the bounded macro harmonic sum. The signed sum of these nominal values is also the deterministic full Euler principal with translated cubic \(f_b\), by the exact Bernoulli expansion in the smooth companion; the auxiliary variables there retain no information about actual prime correlations. Its signed sum uses \(-J_0-J_1+J_2+J_3\), times the real sign \(\mu(Q)\).

The actual full-score error against this full Euler principal, summed over \(Q\) in such a band, is bounded in normalized upper limit by
\[
 \frac{2}{\sigma}
 \sum_{r=0}^{3} J_r^{U}(\ell,u)
       \frac{1}{s_r(u)\prod_{j=0}^{k_r-1}(s_r(u)-1-j)}
 \ \lim_{N\to\infty}\sum_{\substack{Q\text{ permitted}\\
                         \ell\le\log Q/L<u}}\frac1{\phi(Q)},\quad
 k_r=\lfloor s_r(u)-1\rfloor .                                     \tag{5}
\]
Here \(J_r^{U}\) are the appropriate upper endpoints from (4). This is the same ordinary Dickman bound on \(F_{\rm lin}-f_{\rm lin}=2e^{\gamma_E}\rho(s-1)/s\) as in that companion. The \(q\nmid N\) target primes omitted in the small weighted harmonic sums cause \(o(1)\) uniformly; the same simple splitting at \(L^2\) and product bound for target primes applies. Formula (5) follows by taking absolute signs of each actual rank error and of \(\mu(Q)\), and summing the nonnegative nominal bounds, not by assuming a sign on the aggregate raw discrepancy.

For precision the macro reciprocal mass is the positive ordinary finite-prime-product measure at exponent \(b_N\). Reciprocal PNT on the fixed range \(q>z\) gives the limiting density
\[
 D_\sigma(t)=\frac{c_2(t/\sigma)+c_3(t/\sigma)}{t},\qquad
                 2\sigma\le t\le B<4\sigma .                       \tag{6}
\]
Here \(c_1=1\) for \(u\ge1\), and \(c_k(u)=0\) for \(u\le k\), \(c_k'(u)=c_{k-1}(u-1)/(u-1)\) for \(u>k\). This is precisely the positive \(k\)-label reciprocal convolution with \(k!\) symmetry: mark one factor to cancel a reciprocal denominator, obtaining the usual recurrence for \(u\) times the density. There are at most three macro labels because \(B<4\sigma\). The repeated-prime and excluded-target contributions have power-saving reciprocal mass by \(q>N^\sigma\). This is ordinary one-row counting of numerical divisor labels, not a statement about the arithmetic partner distribution.

In particular \(\sum_{Q\ {\rm permitted}}1/\phi(Q)=O_{\sigma,B}(1)\), so the uniform nominal and reference errors sum harmlessly. Since \(J_0\) decreases on this range, \(b(1-b)\) increases for \(b<1/2\), and \(1-2b,J_2\) decrease, an explicit cell set of rational upper endpoints is
\[
\begin{aligned}
 J_0^U&=1-3\ell^2+2\ell^3,\\
 J_1^U&=6u(1-u)\sigma+\tfrac32(1-2\ell)\sigma^2-\tfrac23\sigma^3,\\
 J_2^U&=3\sigma^2(1-2\ell-\sigma),\quad J_3^U=2\sigma^3 .
\end{aligned}
\]
The scripts below use just (5) with the actual b-band-specific numerical levels, not an averaged distribution beyond the root.

## 3. Full translated reference, including its nonzero initial derivative

We give the detail that changes from the unshifted cubic. Denote the ordinary raw smooth reciprocal cumulative by \(A_{\sigma,N}(N^t)\) and its unrestricted counterpart by \(A_N(N^t)\) as in the smooth companion. There we proved that after multiplication by \(L/\mathfrak S(N)\) the former converges uniformly on compact \(t>\sigma\) to \(v_\sigma(t)=\omega(t/\sigma)/\sigma\), is bounded there including the initial jump, and below \(\sigma\) equals the unrestricted cumulative. We also proved the exact moment
\[
 \int_1^\infty A_N(x)\frac{dx}{x}=\mathfrak S(N),\qquad
 \int_1^\infty |A_N(x)|(\log x)^k\frac{dx}{x}
       \ll_k\mathfrak S(N)(1+\log L)^k ,
\]
with uniform target-blocker error. These were deterministic Euler convolution facts, not estimates of the actual prime disparity. 

In contrast to the unshifted cubic, \(f_b'(0)=6b(1-b)\) is typically nonzero. The small-divisor initial band must therefore be paid by its exact baseline integral. For every central radial point the cutoff \(Qd_s\le D_N\) corresponds to a small-divisor log-ratio cutoff \(t_0=.5-b_N+o(1)\), uniformly in the prescribed macro range. This is bounded strictly above \(\sigma\). Partial summation of \(A_{\sigma,N}\) against \(f(b+tL/\log m)\) below \(t_0\) gives the limiting normalized small reference
\[
 -f'(b_N)+f(b_N+t_0)v_\sigma(t_0)
             -\int_0^{t_0} f'(b_N+t)v_\sigma(t)\,dt                 \tag{7}
\]
where in the limit \(t_0=.5-b_N\). In fact on \(0<t<\sigma\), make the substitution \(w=tL\); the scaled cumulative integral of the profile derivative is \(f'(b_N)\) by the first moment identity, while the error after replacing the derivative by \(f'(b_N)\) is \(O_{\sigma,B}((1+\log L)/L)\) by the absolute first moment, and the endpoint tail is negligible. On the rest of the compact range use the preceding uniform cumulative convergence. This proves (7) **uniformly** in the genuine macro log-ratios and central radial points.

The actual long \(g_\eta\)-reference on \(Qd_s>D_N\) and \(Qd_s\le N^{1-\eta}\) similarly tends to
\(\int_{t_0}^\infty g_\eta(b_N+t)\,dv_\sigma(t)\), since \(g_\eta\) already vanishes at the physical upper endpoint; radial log-ratio errors are harmless at fixed \(\eta\). The short profile is \(f_b\), as \(g_\eta=f\) below its endpoint collar.

The full deterministic Euler principal computed with (4) is the distribution \(\delta'_0+dv_\sigma\) applied to the translated cubic. One can check this algebraically without taking an infinite radial limit. Its moments through degree three are \(e^{-\gamma_E}/\sigma,\ -e^{-\gamma_E},\ e^{-\gamma_E}\sigma/2,\ e^{-\gamma_E}\sigma^2/6\) by the smooth companion's Laplace expansion (the distributional derivative at zero acts by minus the derivative). Thus on \(f_b\) the value is
\[
 \frac{e^{-\gamma_E}}{\sigma}
   \left(f(b)-\sigma f'(b)+\frac{\sigma^2}{4}f''(b)
                      +\frac{\sigma^3}{36}f'''(b)\right),
\]
exactly the signed sum of (4). Formula (7) includes the very same \(\delta'_0\) term, and hence that term cancels in comparing the full Euler principal to the short and long cutoffs. Omitting it would give an incorrect reference difference of order one.

What remains as \(\eta\downarrow0\) is just the translated deterministic upper tail \(\int_{1-b_N}^\infty f(b_N+t)v_\sigma'(t)\,dt\), uniformly bounded over the macro range. The collar below \(1-b_N\) vanishes uniformly by bounded density and the quadratic height. Put \(n_0=\lfloor(1-B)/\sigma\rfloor\). The Buchstab derivative proof in the companion gives \(\sup_{u\ge n}|\omega'(u)|\le1/n!\). With
\[
 T_B=\frac{2}{\sigma}\frac{3(B+\sigma(n_0+1))^2+2(B+\sigma(n_0+1))^3}{n_0!},
\]
this uniformly bounds the absolute translated tail. Indeed \(t\ge1-b_N\) corresponds to \(t/\sigma\ge n_0\), and on every interval \([n,n+1]\) the maximum cubic bound is \(3(B+\sigma(n+1))^2+2(B+\sigma(n+1))^3\). The ratio of successive divided-factorial terms is at most \((n+2)^3/(n+1)^4<1/2\) for \(n\ge n_0\ge16\). Twice the first term therefore suffices. Multiplying by the macro mass (6) bounds the entire deterministic tail after the signed \(\mu(Q)/\phi(Q)\) weights, without assuming cancellation between them.

## 4. Actual endpoint collar and combination

The actual upper-endpoint replacement is paid on the raw **translated** small radical. For each genuine permitted \(Q\mid m\) put \(y=\log K/\log m\); then \(b+y\le1\) since \(QK\mid m\). Complement the small actual divisors inside \(K\); exactly
\[
 \sum_{d_s\mid K}\mu(d_s)(f-g_\eta)(b+\log d_s/\log m)
 =\mu(K)\sum_{d_s\mid K}\mu(d_s)(f-g_\eta)(b+y-\log d_s/\log m).
\]
No squarefreeness of raw \(m\) is needed. It vanishes for \(b+y<1-2\eta\), otherwise the rescaled shift \(s=(1-b-y)/\eta\in[0,2]\). The fixed smooth quadratic/cubic reflected bump thus has the same damped Fourier expansion as in the companion and height \(O(\eta^2)\), with extra phase/magnitude \(e^{-s+ivs}\) bounded by one. On the actual small prime factors the absolute Euler product is that of \(|1-\exp(-(1-iv)\log q/(\eta\log m))|\), independently of \(Q\). At all larger primes the multiplicative majorant has value one. An actual \(m\le N\) has at most \(\lfloor1/\sigma\rfloor\) large distinct primes, so there are at most \(2^{\lfloor1/\sigma\rfloor}\) candidate \(Q\)'s; this is fixed and multiplies the very same positive Euler bound. The prime-facing Henriot estimate in the smooth companion therefore gives a uniform \(O_{\sigma,W,\tau}(\eta)M\) upper after taking \(N\to\infty\), using that same \(O(\eta^{-1}(1+|v|)^2)\) harmonic majorant and fixed-profile domination. It is an actual endpoint bound, separate from the deterministic principal tail.

On the true short combined moduli \(Qd_s\le D_N\), the prime progression error with the macro label restriction is \(o(M)\) by ordinary BV: the restriction is on modulus only and the radial smooth weight and literal \(\mu\) are bounded. The long actual score in (1) is thus the full translated actual \(g_\eta\)-score minus the short reference and the physical long \(g_\eta\)-reference, up to \(o(M)\). Section 4 replaces the actual \(g_\eta\)-score by the cubic score at \(O(\eta)M\); Section 3 pays the precise residual reference difference; Section 2 bounds the genuine signed cubic error after absolute macro pricing. Hence (5) summed over the finite bands, plus \(T_B\int D_\sigma\), supplies the upper in (2), with \(N\) first, \(\eta\downarrow0\) second.

## 5. Exact director

The accompanying JavaScript uses a rational mesh \(1/10000\) in \(b_N\), with endpoints \(2\sigma=.096\) through the prescribed \(B\), ordinary positive outward integer rounding, and recurrence grid \(1/100000\) for the \(c_k\)'s. For each macro band \([\ell,u]\), (6) is bounded by \((c_2(u/\sigma)+c_3(u/\sigma))/\ell\), using the upper recurrence at the ceiling grid point. The fixed actual sieve level is \((\theta-u)/\sigma-r\) and (5) uses the exact rational endpoints \(J_r^U\). The factorial tail multiplies the same directed upper total macro mass. All calculations are exact BigInt/rational operations. In units \(10^{-18}\), the receipts are
\[
\begin{array}{c|r|r|r|r}
 B &\text{macro mass upper}&\text{sieve bill upper}&
              \text{principal tail upper}&\text{total upper}\\
 .125&64785258510085429&101979375845621&2301&101979375847922\\
 .150&177199775428991675&551795684209592&107314&551795684316906\\
 .175&315439039050795276&2168577177666259&202563&2168577177868822\\
 .190&408655053517590515&4352526246769488&4127938&4352526250897426
\end{array}
\]
The companion exact factorable subtractions may already cancel part of these classes through lower upper-size caps. This present estimate is a full **absolute** bill on their entire indicated sector through the original endpoint, and must not itself be counted as an opposite-signed gain. No bound on macro part with total beyond the chosen \(B\), or on the separate one-macro or zero-macro sectors, follows from (2); those classes are handled only by their own genuine proofs. In particular the main signed discrepancy and Goldbach remain unresolved.