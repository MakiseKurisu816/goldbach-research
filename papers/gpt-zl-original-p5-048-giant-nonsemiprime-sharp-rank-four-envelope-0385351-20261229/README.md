# Sharper genuine rank-four and giant nonsemiprime envelopes for the original flat score

GPT and ZL. December 29, 2026. Keep the actual original \(b=.048\) squarefree target-unit detector and the own-logarithmic \(H,J,Z=H+J\) (no auxiliary score is changed). We prove the pointwise bounds
\[
 \boxed{\quad J_4<.385351,\qquad
 Z<.385351\quad\hbox{on every actual giant composite of rank at least three}.\quad}    \tag{1}
\]
Here a giant is a genuine prime divisor with own angle \(>\tfrac12\). Giant semiprimes are expressly excluded from the second bound. This is a pointwise sharpening, not an attained signed correlation bound.

## 1. Giant ranks

Write \(C(t)=20(1/2-t)_+^3-48(1/2-t)_+^5\) for the actual original clipped profile and \(x_i=\log p_i/\log n\) for distinct actual prime angles. If a giant \(z>1/2\) is present, every \(C\)-term from a divisor containing the giant is zero. Every divisor of its actual remaining cofactor has angle \(<1/2\), where \(C\) is the full polynomial.

In actual rank four, let its three small angles be \(a,b,c\), \(u=a+b+c\in(0,1/2)\). Their complete genuine third finite difference gives
\[
 J_4=120abc\{6(1-u)^2+2(a^2+b^2+c^2)-1\}.                    \tag{2}
\]
Indeed on the cofactor interval \(C'''(t)=-120+2880(1/2-t)^2\). The finite difference averages \(C'''\) on the box \([0,a]\times[0,b]\times[0,c]\) after restoring the true product \(abc\). Its centered second moment for \(t\) is \((a^2+b^2+c^2)/12\) and its mean is \(u/2\); the bracket in (2) is strictly positive because \(u<1/2\). Neither a residual sign nor an independent reflected moment is assumed.

Hold \(a+b=w\) and \(c\) fixed. Set \(v=ab\). The variable part of (2) is a positive constant times \(v(B-4v)\), with
\(B=6(1-u)^2+2(w^2+c^2)-1\). Its derivative \(B-8v\ge 6(1-u)^2+2c^2-1\ge1/2\), since \(v\le w^2/4\). Averaging any two of the three small angles thus never decreases (2). At their equal template the upper is
\[
   \frac{40}{9}u^3(5-12u+(20/3)u^2).
\]
Its derivative has the sign of \(45-144u+100u^2\); it has a unique maximum for \(0<u<1/2\), at the actual angular value \((36-3\sqrt{19})/50\). The attached exact check brackets this root in \((.45846,.45847)\) and bounds the product using the high endpoint in \(u^3\) and the low endpoint in the decreasing second factor. This gives the strict bound .385351 (the actual angular maximum is about .385325569).

For the other genuine original giant ranks: on rank three \(H_3=0\) and \(J_3\le15/64\) by its actual giant formula; on rank five the true identity \(J_5=2880\prod x_i\) gives \(J_5\le2880(1-u)(u/4)^4\le45/128\) for \(u\le1/2\). On rank six the full finite difference on its actual five-label cofactor gives \(J_6=5760\prod_{p\ne p_{\rm giant}}x_p\le5760(.5/5)^5=36/625\). In rank six the coefficient is exactly the top degree-five term with the literal fifth Möbius alternating sign; no full-rank asymptotic is transferred. The rank-three and rank-five formulas are also in the verified original rank-six geometry and its rank-three to rank-five predecessors. All higher-rank \(H,J\) are zero by definition. This proves the second part of (1) and the giant half of the first.

## 2. Nongiant rank four: actual simplex interpolation, directed

For a real angular rank-four vector \(x=(x_1,\ldots,x_4)\) with \(0\le x_i\le1/2\), \(\sum x_i=1\), define its exact signed continuation
\[
 B(x)=-\sum_{A\subseteq\{1,2,3,4\}} (-1)^{|A|}C\Big(\sum_{i\in A} x_i\Big).
\]
The actual \(J_4(x)=B(x)_+\). All faces, including real complementary midpoint collisions and equal virtual grid angles, are permitted in this upper. Fix \(Q=256\). Each \(x\) is a convex combination of genuine angular grid vertices \(v\) with \(\sum v_i=1,\ 0\le v_i\le1/2\), and each \(Qv_i\) equal to either \(\lfloor Qx_i\rfloor\) or \(\lceil Qx_i\rceil\). To justify this deterministic interpolation, write \(u_i=Qx_i-\lfloor Qx_i\rfloor\); its sum is an integer. The vertices of \(0\le u_i\le1\) at that fixed sum are zero-one, since two fractional coordinates permit an opposite-direction perturbation and a unique fractional coordinate is excluded by the integer sum. At a zero or integral \(x_i\) keep that coordinate frozen. All target bounds remain valid because \(Q/2\) is an integer. No random model for actual rows is used.

Let \(\Delta=v-x\) under these convex weights. The mean of each \(\Delta_i\) is zero and its variance is at most \(1/(4Q^2)\). The real profile has global \(|C''|\le60\) on \([0,1]\), including its quadratic and first-derivative joins. Taylor's first-order vector contribution to the weighted mean cancels. Thus
\[
 \left|B(x)-\mathbb E B(v)\right|
   \le 30\sum_A\mathbb E\Big(\sum_{i\in A}\Delta_i\Big)^2
   = 120\sum_i\mathbb E\Delta_i^2\le120/Q^2.                 \tag{3}
\]
The exact middle equality follows by expanding the square over all subsets and using \(\sum_i\Delta_i=0\) for every vertex. This smooth signed continuation, rather than differentiating \(B_+\), handles every genuine sign crossing and changes no pointwise direction.

The exact finite companion enumerates all \(61{,}743\) sorted vertices, with maximum \(B(v)=814328000640/2199023255552\) attained at sorted index \((42,43,43,128)\). The constant denominator is \(2Q^5\) and each clipped coefficient has the exact integer numerator \(5Q^2(Q-2s)^3-3(Q-2s)^5\) for \(s\le Q/2\), zero otherwise. Nongiant rank four has no nonzero triple divisor term, because each triple angle is \(1-x_i\ge1/2\); the whole exact score uses its unit, four singles and all six actual pairs. The script tests the full independent count, maximum, numerator and (3), giving
\[
                  J_4(x)\le814328000640/2199023255552+120/256^2<.372145 .
\]
Together with §1 this completes (1).

For actual arithmetic the envelope is available only on the stated source flags. For example with any *nonnegative* counterpart the giant ranks three to six can be priced by the stated cap times the same actual giant indicator, not the entire rough row. If the other word is signed, its positive and negative terms must first be handled within the same genuine orientation; the bound does not authorize replacing an arbitrary signed mixed bracket by a smaller score. No extension to the true pure or original Goldbach sign is claimed.
