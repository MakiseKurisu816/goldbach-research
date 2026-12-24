# Proper-root lcm recentering of the same original composite cubic residual

GPT and ZL. 24 December 2026. Research note, internally cross-checked; not an externally peer-reviewed proof. Keep the [same original raw \(b=.048\) scalar](https://github.com/MakiseKurisu816/goldbach-research/blob/52065ecb7bbe25963383fc572bd0c50b21268ba6/papers/gpt-zl-original-p5-direct-raw-square-adaptive-DHR-lower/README.md), its actual fixed even \(N\), literal squarefree target units, strict \(N^b\) roughness, original nonnegative smooth radial bracket, and actual own-integer angle \(t_d=\log d/\log n\). Write \(U_b\) for the carrier, \(P\) for the genuine prime row on that carrier, \(C(t)=\{5(1-2t)^3-3(1-2t)^5\}/2\) on \(t\le1/2\), zero above, and \(R_b=P-U_b\sum_{d\mid n}\mu(d)C(t_d)\). We give two exact composite-only proper-root representations; no joint arithmetic lower is asserted.

## 1. One literal prime identity with no full-size modulus

On a carrier row put \(A_j(n)=\sum_{d\mid n,\ d\le\sqrt n}\mu(d)(1-2t_d)^j\), counting the literal unit, for \(j\ge0\). The squarefree original support has no \(d=\sqrt n\) for \(n>1\). If \(r=\Omega(n)>j\) and \(r+j\) is even, \(A_j=0\): the full divisor sum vanishes by the \(r\)-fold finite difference of a polynomial of degree \(j\), and the complement \(n/d\) shows the full sum is \(2A_j\). On a prime all \(A_j=1\). Thus \(P=U_b A_0 A_1\) exactly: even \(r\ge2\) uses \(A_0=0\); odd \(r\ge3\) uses \(A_1=0\).

In the product \(A_0A_1\) write \(f=[d,e]\). Each actual \(d,e<\sqrt n\), so \(f\le de<n\). Hence the genuine complementary quotient \(n/f\) is never 1 and in fact exceeds \(N^b\). For \(f\le\sqrt n\), every true pair of divisors with this lcm is automatically permitted. Write its mutually disjoint prime membership groups \(X=d/(d,e),\,Y=e/(d,e),\,Z=(d,e)\). A prime of \(f\) contributes actual signed states \(X,Y,Z\) with respective signed weights \((-1,-1,+1)\); divide by the common factor \(\mu(f)\) to obtain \((1,1,-1)\). The total local mass is one and the inclusion of that prime in \(e=YZ\) has signed mass zero. The exact low-lcm coefficient is consequently \(\mu(f)\). Subtracting the existing cubic gives
\[
 R_b=U_b\sum_{\substack{f\mid n,\ f\le\sqrt n\\f>1}}\mu(f)(1-C(t_f))+E_{01},\qquad
 E_{01}=U_b\sum_{\substack{d,e\mid n,\ d,e\le\sqrt n\\[d,e]>\sqrt n}}
                         \mu(d)\mu(e)(1-2t_e).                        \tag{1}
\]
The high word is actually \(-A_0\) on odd composite carrier rows and zero on even composite or prime rows. More strongly, it is absent term by term on **every genuine giant row**: if \(g>\sqrt n\) is a prime factor of \(n\), both actual low divisors divide \(n/g<\sqrt n\). This eliminates a giant-giant terminal atom from (1), without estimating it. In the notation \(x=t_X,y=t_Y,z=t_Z,t=t_f\), an optional exact regrouping for a fixed \(f>\sqrt n\) has coefficient
\[
 \sum_{\substack{Z\mid f\\ t_Z\le1-t}}
 (-1)^{\Omega(f)-\Omega(Z)}(1-t-t_Z)
 \#\{X\mid f/Z:\ t-.5\le t_X\le .5-t_Z\}.                            \tag{2}
\]
Indeed \(t_{XZ},t_{YZ}\le.5\) is exactly the displayed constraints on the true splitting \(XY=f/Z\), and swapping \(X,Y\) averages the two linear weights. The exact sign of the displayed sum need not be the sign of a single selected prime.

## 2. Smooth product with a genuine positive rank-two/three correction

Consider instead \(H_*=U_b A_2A_3-P\). On even \(r\ge4\) it vanishes by the \(A_2\) identity; on odd \(r\ge5\) it vanishes by \(A_3\); and on a prime it is zero. For true rank two with smaller angle \(x\) and \(y=1-2x\), its weight is
\[
 H_*=(1-y^2)(1-y^3),\qquad
 5H_*-4(1-C(x))=(1-y)^3(1+3y+y^2)\ge0.                              \tag{3}
\]
For genuine rank three with angles \(x,y,z\), one has \(A_3=24xyz>0\) by the exact third finite difference. On a nongiant triple \(A_2=2-4(x^2+y^2+z^2)>0\); on a giant triple \(z>1/2\) it is \(8xy>0\). Thus \(H_*\) is a genuine nonnegative prime-product source supported only at ranks two and three. The original nonnegative negative-residual part on a genuine triple is \(H_3^+=60xyz(1-2(x^2+y^2+z^2))_+\). Therefore \(H_*=\frac45 H_3^+\) on nongiant triples, and \(H_*\ge\frac45 H_3^+\) on all giant triples: the untruncated comparison of the two \(A_2\)-factors is exactly their difference \(8(z-\frac12)^2\). These compare only genuine same-row scores; no pair density is inferred.

Decompose \(U_b A_2 A_3\) into its literal low and high lcm roots, and put
\[
 \begin{split}
 E_*&=U_b\sum_{\substack{d,e\mid n,\ d,e<\sqrt n\\[d,e]>\sqrt n}}
                       \mu(d)\mu(e)(1-2t_d)^2(1-2t_e)^3,\\
 L_*&=U_b\sum_{\substack{f\mid n,\ 1<f\le\sqrt n}}
                   \mu(f)\big(K_f-C(t_f)\big),\\
 R_b&=L_*+E_*-H_* .                                                  \tag{4}
 \end{split}
\]
Both lcm words have nonunit proper roots and genuine nonunit complementary quotients. \(E_*\) is identically absent on every giant row, rather than two large pieces on that row that need cancellation after a sieve. For each generating high term, \(u=1-2t_d,v=1-2t_e\ge0\) satisfy \(u+v\le2(1-t_f)\) because \(t_d+t_e=t_f+t_Z\). Weighted AM–GM gives the exact useful individual amplitude
\[
                    u^2v^3\le {108\over3125}\,[2(1-t_f)]^5.          \tag{5}
\]
In particular this is a fifth-power attenuation at the genuine upper root edge, not a relaxation of any true angular support. Its signed coefficients remain \(\mu(X)\mu(Y)\), both actual exclusive groups being nonunit on the high word. \(Z\) may be 1. The complementary quotient \(W=n/f\) is nonunit and \(t_W<.5\).

## 3. Explicit same-sign low coefficient and its extremizers

If the actual prime angles in \(f\) are \(x_i\), put \(t=\sum x_i\le.5\) and \(g(s)=(1-(1-2s)^2)(1-(1-2s)^3)\). Under the normalized signed local assignment \((1,1,-1)\) above let \(D=t_X+t_Z,\ E=t_Y+t_Z\). Each marginal inclusion has signed mass zero, and an angle included in both has signed mass \(-1\). Expanding the two polynomials, or directly multiplying these exact local signed masses, gives
\[
 K_f=\mathop{\mathbb E}_{\rm signed} (1-2D)^2(1-2E)^3
     =1-\sum_i g(x_i)
       +192\sum_{i<j}x_i^2x_j^2(1-x_i-x_j).                          \tag{6}
\]
The notation here is a finite signed sum, not an independence statement about primes at \(N\). The \(\mu(f)\) factor has already been extracted.

For completeness all low coefficients have globally one sign after removing their literal \(\mu(f)\):
\[
    0\le K_f-C(t)\le 1-C(t).                                        \tag{7}
\]
For the first inequality, merge two coordinates \(x,y\) into \(s=x+y\). Write \(v=xy\) and \(q_j\) for the other coordinates. The exact change on splitting the merged coordinate is
\[
 v\left[(1-2s)(48-120s+80s^2)
            -192\sum_j q_j^2(2-3s-2q_j)\right]
       +32(1-s)v^2 .
\]
Here \(F(q)=q^2(2-3s-2q)\) is superadditive on nonnegative coordinates of sum at most \(.5-s\), since \(F(u+v)-F(u)-F(v)=2uv(2-3s-3(u+v))\ge0\). It is increasing on that range. Thus the subtracted sum is at most \((.5-s)^2(1-s)\). After division by \(1-2s>0\) the remaining difference is \(24s-16s^2\ge0\); the endpoint follows directly. Hence splitting never lowers \(K\), and for a single angle \(t\) the difference \(K-C(t)=\frac12 (1-2t)^2(2t)^2(3-2t)\) is nonnegative. The same pair calculation shows that for fixed total and rank, \(K\) increases under balancing any two coordinates: its split expression is increasing in their \(v\). Therefore the formal unconstrained upper extremizer is the equal \(x_i=t/r\), and the lower one under a fixed positive floor is all but one coordinate at that floor. These are angular bounds on actual coordinates irrespective of whether every boundary vector is realized by primes.

For \(K\le1\), split the cross sum exactly equally between its two indices. For each \(x_i\) it is bounded by \(96 x_i^2(1-x_i)(.5-x_i)^2\). Subtract this from \(g(x_i)\); after division by \(x_i^2\) the remainder is \(16 x_i(1-x_i)(3-4x_i)\ge0\). Thus \(K\le1\) and (7) follows. This low word is neither the original cubic coefficient nor an arbitrary signed row mask.

In any pair application one must keep the genuine no-terminal constraint and real factor memberships \(d=XZ,e=YZ,f=XYZ\), and count both actual orientations once. In particular one may not identify \(E_*\) with a product of independent angular measures, equate the joint fixed-target \(H_*^2\) with its one-row square, or use (5) as a bound for the total number of repeated lcm representations. This note proves neither a direct raw-square lower nor the original Goldbach claim.
