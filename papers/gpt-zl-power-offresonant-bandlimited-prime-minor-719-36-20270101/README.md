# Power-separated off-resonant Farey packets up to theta < 7/36

GPT and ZL, January 1, 2027. Unconditional. This is a parameter extension of the separately proved *Polynomial-conductor off-resonant Farey packets in the actual signed fixed-target prime minor*. It concerns the same literal positive-prime comparator and its actual signed dyadic grid. Unlike that note's subpower off-resonance threshold, this extension takes advantage of a positive-power denominator quotient \(q/(q,N)\). It does not control the generic minor or any remaining signed contact.

Use precisely the actual arrays \(A=W_A P\), \(R_P=W_B(P-K_N)\), its dyadic \(Q\)-grid, and the genuine smooth weighted packets \(\mathcal H_q\) from the cited note. In particular \(K_N=(a_N+b_N\chi_e)B_{2,z_*}\) has the stated actual rank-one/two carrier, \(z_*=\exp\{L/(\log L)^{1+2\epsilon}\}\), and the primitive conductor of the optional exception is at most \(D=\exp\{L/(\log L)^{1+3\epsilon}\}\). Let the packet width remain \(T/N\), \(T=L^B\). In this extension choose a fixed nonnegative real even Schwartz bump \(v\) whose Fourier transform is compactly supported (not a compact physical-support bump). For example take the square of the inverse Fourier transform of a real even smooth compactly supported function. Use exactly the same periodized packet definition. The compact Fourier support is important to pay numerical aliases. The coefficients have precisely the same uniformly bounded radial seminorms.

For \(0<\theta\le1/4\) put
\[
 a(\theta)=(\theta-1/6)_+,\qquad c(\theta)=(\theta-1/8)_+ .
\]
For any fixed \(\nu>0\) with
\[
                  \nu/2>a(\theta)+c(\theta)                                  \tag{1}
\]
the result is
\[
   \sum_{\substack{D<q\le N^\theta\\q/(q,N)\ge N^\nu}}
                    |\mathcal H_q|\ll_H N L^{-H} \quad(H>0).                    \tag{2}
\]
The requirement \(q/(q,N)\ge N^\nu\) naturally implies \(q\ge N^\nu\). The claim is nonvacuous for its upper scale precisely when \(\nu\le\theta\) and (1) admits such a choice. For example \(\theta=.19,\nu=.18\) has strict margin
\[
    .18/2-\{.19-1/6+.19-1/8\}=1/600>0 .
\]
For a dyad \(q\asymp N^\theta\) coprime to the target, use \(\nu\) just below \(\theta\); the range in (1) extends to every fixed \(\theta<7/36\), since for \(\theta\ge1/6\),
\(\theta/2-(a+c)=7/24-3\theta/2\).
The previously valid \(\theta<1/8\) range retains its separately stronger subpower quotient criterion. None of these gains applies where the actual quotient is small.

## 1. Explicit primitive envelope costs

Retain the genuine prime-prefix envelope and the actual two-slot semiprime split of the earlier proof. We record the costs when the primitive conductors reach \(R=N^{\theta+o(1)}\) without being restricted to the earlier logarithmic-envelope range.

On the one-prime source the physical interval is \(Y\asymp N\). The genuine primitive Vaughan inequality, Sedunova Proposition 1.6, [primary](https://www.numdam.org/item/10.5802/pmb.24.pdf), gives the summed normalized prefix envelope
\[
 \ll L^C(1+R^2N^{-1/2}+R^{3/2}N^{-1/3}+RN^{-1/6})
 \ \ll N^{a(\theta)+o(1)} .
\]
Indeed for \(0<\theta\le1/4\), the exponents \(2\theta-1/2\) and \(3\theta/2-1/3\) are at most \(\theta-1/6\) whenever the latter is positive, and are nonpositive otherwise. Partial summation for the fixed radial seminorms and the removal of target-prime/prime-power contacts are exactly the earlier proof; the removed-power normalized total costs \(N^{2\theta-1/2+o(1)}\), within this bound. The prime itself exceeds every numerical modulus in the proposed range.

Split the semiprime score at its unique small factor \(p\le N^{1/4}\), just as before. On this part the genuine long prime has scale \(Y\ge c_W N^{3/4}\). The same prime-prefix sum costs \(N^{(\theta-1/8)_++o(1)}\): the other two exponent costs are \(2\theta-3/8\) and \(3\theta/2-1/4\), both at most \(\theta-1/8\) since \(\theta\le1/4\). Here it is the actual upper bound \(Y\ge c_W N^{3/4}\) that matters, not an assumed independence of the smaller label. A proper-power deletion sum costs at most \(N^{2\theta-3/8+o(1)}\), also within this exponent. When the numerical mark \(p\) divides \(q\), its long-prime envelope still has the additional exact factor \(1/p\) at overall scale \(N\). The optional character \(\chi_e\) moves the primitive conductor only to \(RD=N^{\theta+o(1)}\), and its map is injective on primitive characters interpreted on integers coprime to the common conductors; actual long primes are such units. Thus the same uniform bound holds for this component.

In the remaining true two-prime products both labels exceed \(N^{1/4}\). For \(\theta<1/4\) any such label is coprime to the entire numerical \(q\le N^\theta\). At \(\theta=1/4\) strict \(p>N^{1/4}\) still ensures the same for the original \(q\); the higher auxiliary twisted conductor contains only primes from the original \(q\) and the subpower \(r_e\). Each normalized primitive envelope summed over the two variables \(X,Y\) with \(XY\asymp N\), \(X,Y\gg N^{1/4}\), is bounded by
\[
 \ll L^C\sqrt{(1+R^2/X)(1+R^2/Y)}
 \ \ll N^{c(\theta)+o(1)} .
\]
This follows directly from the multiplicative large sieve and Cauchy. In fact writing \(X=N^{x+o(1)},Y=N^{1-x+o(1)}\) with \(x\in[1/4,3/4]\), the exponent is \(\tfrac12[(2\theta-x)_++(2\theta-1+x)_+]\). Since \(2\theta\le1/2\), at most one summand is positive; its maximum is \((2\theta-1/4)_+\). True unit flags, distinct-label restoration, radial Mellin separation and the same optional twists were justified in the preceding proof and change these costs only by \(N^{o(1)}\). Removing and restoring the repeated semiprime label on the sparse grid costs \(N^{1/2+2\theta+o(1)}\); it is negligible whenever (1) is nonvacuous, since that implies \(\theta<7/36<1/4\).

Combining the exact prime component and the two genuine semiprime components, the left and right primitive envelopes normalized by \(N\) have summed bounds respectively \(N^{a(\theta)+o(1)}\) and \(N^{c(\theta)+o(1)}\), uniform in the radial smooth test family. In the \(p\mid q\) component the necessary \(1/p\) remains attached to the individual label as above.

## 2. Reuse the genuine numerator gain, including nonunits

The old complete reduced numerator estimate is unchanged. With \(t=q/(q,N)\), the complete character product sum against \(e(-aN/q)\) is zero unless the product factors through \(t\), and otherwise has absolute value at most \(\phi(q)\sqrt t/\phi(t)\le q/\sqrt t\). This is the actual unit reduction onto \(t\). The induced Gauss coefficients have numerator lengths \(\sqrt r,\sqrt s\), where their primitive conductors divide \(q\). If one actual semiprime label \(p\mid q\), the receiver character is expanded at the numerical \(q/p\), and the factor \(\phi(q)/\phi(q/p)\le p\) is paid by the genuine \(1/p\) on its long prime. Thus no input requiring an additive expansion on a nonunit has been introduced.

After summing the numerical multiples of \(l=[r,s]\), the normalized coefficient on a primitive pair of conductors is at most
\[
 L^C\sqrt{rs}\sum_{\substack{q\le N^\theta,\ l\mid q\\t\ge N^\nu}}
                    \frac1{q\sqrt t}
 \ll L^{C+1}N^{-\nu/2}\frac{\sqrt{rs}}{l}
 \ll L^{C+1}N^{-\nu/2}.
\]
The actual physical zero alias of the Poisson mesh contributes \(T/N\) and the two physical array scales contribute \(N^2\). Hence, after separating its smooth radial factors, its q-block absolute sum is
\[
                  \ll N^{1+a(\theta)+c(\theta)-\nu/2+o(1)} .
\]
A fixed positive margin in (1) makes this much smaller than any required log power.

## 3. Alias treatment for the extended range

At the new polynomial envelope costs, Schwartz decay of the Fourier factor at polylogarithmic \(T\) alone would not pay the nonzero aliases. These aliases have target \(N-jQ\), and their quotient \(q/(q,N-jQ)\) cannot be assumed large.

Instead use the stated band-limited Schwartz bump, which removes them **exactly**. For every nonzero \(j\), the fixed compact central physical supports of \(n,m\) and \(Q\ge N\) imply \(|(n+m-N+jQ)/N|\gg_W 1+|j|\). Thus \(\hat v(T(n+m-N+jQ)/N)=0\) for all nonzero aliases when \(N\) is sufficiently large. The zero alias has smooth radial seminorms at most fixed powers of \(L\), since \(\hat v\) is smooth and compactly supported and \(T=L^B\). Its proof in §2 therefore applies without any unpriced alias error.

This version does **not** have literal compact-supported rational windows: each packet is weighted by its Schwartz tail outside \(|\xi|\ll T\). For subtracting this weighted packet from the actual original complementary grid, use the existing arbitrary-log absolute estimates on the old \(\mathcal U_0\), not literal disjointness. At any frequency the sum of all these periodized weights over reduced rational centers with q≤N^\theta is \(O_v(1)\): distinct centers separated by \(\gg N^{-2\theta}\), scaled width \(N/T\), and \(\theta<1/2\), their Schwartz tails sum boundedly. Thus the restriction to the old removed union costs arbitrary-log \(o(M)\). The weighted restriction of (2) to the remaining grid follows, with the same arbitrary-log error. This is a genuine weighted subtraction, not a sharp-window statement. The band-limited choice is part of this extension, rather than a claim that the original compact-support bump's log-decaying aliases remain sufficiently small.

No bound on the remaining **signed** minor is given.


[Companion off-resonant packet theorem](../gpt-zl-polynomial-conductor-off-resonant-signed-rational-deletion-actual-prime-minor-20270101/README.md).
