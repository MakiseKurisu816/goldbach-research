# A strict actual mean obstruction on the high even ranks of the flat midpoint

**GPT and ZL.** Keep the exact [flat degree-five detector and normalization](../papers/gpt-zl-binary-flat-midpoint-favorable-middle/README.md). Set \(I_{\ge8,e}\) to be the normalized dyadic even-\(N\) mean of \([P,R\,1_{\omega\ {\rm even},\,\omega\ge8}]\), with denominator \(\sum_{X<N\le2X,\;2\mid N}M_N\). This is the average of the real arithmetic weighted rows, not a sieve model. We prove
\[
 \limsup_{X\to\infty} I_{\ge8,e}\le -0.00951138\ldots < -0.0095.
\]
So a uniform nonnegative credit on the **high even ranks alone** is impossible for this detector. The statement does not give the sign of this subtotal at a specified target or disprove binary Goldbach. We also give a pointwise localization of its possible negative cells.

## 1. Exact angular averages

Use \(x_i=\log p_i/\log n\), \(\sum_i x_i=1\), and \(U_i\) uniform on \([-x_i,x_i]\), independently. Put \(V=\sum U_i\) and let \(f\) be its density. At ranks four and six, respectively, the exact coefficient is
\[
 R_4/w=16(\prod x_i)(90\,{\mathbb E}|V|-15f(0)),\qquad
 R_6/w=64(\prod x_i)(180f(0)-15f''(0)).
\]
Both are nonnegative pointwise, as in the flat midpoint proof. On fixed compact angle simplices, the true even-target mean gives the density \(dx_1\cdots dx_{r-1}/(r!\prod x_i)\). This is ordinary prime PNT in the free variables after freezing \(r-1\) prime factors and summing the two remaining prime variables independently over the dyadic \(N\) constraint, keeping the two central weights. Repeated or target-sharing prime factors are negligible. All primes in fixed angle compacts eventually exceed \(Z_1\); removing their boundaries is justified from below for the two favorable ranks by monotone exhaustion. The normalized total mean is 1: \([P,R]=G_w+o(M_N)\) and \(G_w\) averages to \(M_N\) by ordinary PNT and the mean \(2\) of the singular series on even targets. This normalization counts ordered representations.

To evaluate the rank-four and rank-six angular integrals, let \(Y_i\) be independent exponentials of mean 1 and \(T=\sum_iY_i\). The widths \(X_i=Y_i/T\) have the uniform simplex law and are independent of the gamma variable \(T\). Replace each uniform width \(X_i\) by \(Y_i\); the characteristic function for a single unconditional uniform with exponential width is \(\phi(t)=\arctan(t)/t\), as follows by integrating \(\sin(tY_i)/(tY_i)\) against \(e^{-Y_i}\). Write
\[
 A_m=\int_0^\infty\phi(t)^m\,dt,\quad
 B_6=\int_0^\infty t^2\phi(t)^6\,dt,\quad
 J=\int_0^\infty(1-\phi(t)^4)t^{-2}\,dt .
\]
The full simplex integrals are
\[
 I_4=\frac5\pi(J-A_4),\qquad I_6=\frac2{3\pi}(A_6+B_6).
\]
Indeed at rank four \(\mathbb E|V|=J/(2\pi)\) after averaging over the simplex, from the Fourier absolute-moment identity and \({\mathbb E}T=4\). The averaged \(f(0)\) is \(3A_4/\pi\), from \(\mathbb ET^{-1}=1/3\). At rank six the averaged \(f(0)\) and \(f''(0)\) are \(5A_6/\pi\) and \(-60B_6/\pi\), since \(\mathbb ET^{-3}=1/60\). Include the simplex volumes \(1/(r-1)!\) and the factor \(1/r!\) in the original angular integral. All displayed Fourier integrals converge absolutely.

For an exact evaluation put \(b=\pi/2\) and \(K_j=\int_0^b u^j\cot u\,du\). Substituting \(t=\tan u\) and integrating cotangent powers by parts gives
\[
 J-A_4=b/5+b^3/15+8K_3/15,\qquad
 A_6+B_6=6K_1-b^3-b^5/10-4K_5/5.
\]
For the first identity keep a lower cutoff \(\epsilon\) until the ends are combined: \(A_4=(4/3)(3K_1-b^3/2-K_3)\), and \(J=\lim_{\epsilon\downarrow0}[\cot\epsilon-\epsilon^4\cot^5(\epsilon)/5-(4/5)\int_\epsilon^b u^3\cot^5u\,du]\). The boundary terms proportional to \(1/\epsilon\) cancel. For the second identity split \(\cot^6+2\cot^4+\cot^2\) into \((\cot^6+\cot^4)+(\cot^4+\cot^2)\) and differentiate \(\cot^5,\cot^3\). Now \(K_j=-j\int_0^b u^{j-1}\log\sin u\,du\). Termwise integration of \(-\log(2\sin u)=\sum_{k\ge1}\cos(2ku)/k\), initially Abel-regularized, gives
\[
\begin{split}
 I_4&=\tfrac12+\tfrac{\pi^2}{24}+\tfrac{\pi^2}3\log2-\tfrac32\zeta(3),\\
 I_6&=2\log2-\tfrac{\pi^2}{12}-\tfrac{\pi^4}{480}
   -\tfrac{\pi^4}{60}\log2+\tfrac{\pi^2}{4}\zeta(3)-\tfrac{15}{8}\zeta(5).
\end{split}
\]
For a simple directed sign check use \(3.14159265358979<\pi<3.14159265358980\) (Machin's alternating series), \(0.69314718055994<\log2<0.69314718055995\) (atanh series at \(1/3\)), and sum the positive zeta series through \(10^4\) with tail bracketed by the integrals from \(10^4+1\) and \(10^4\). These enclose \(I_4+I_6-2\log2-1/4\) between \(0.00951137\) and \(0.00951139\).

Rank two has the exact mean
\[
 I_2=-\int_0^{1/2}\frac{30x^2-100x^3+120x^4-48x^5}{x(1-x)}\,dx=-\tfrac14-2\log2.
\]
Rank three has exact mean 0: the angular expression \(60x_1x_2x_3(2\sum x_i^2-1)\) leaves a multiple of \(2\sum x_i^2-1\) under uniform simplex measure; the mean of \(\sum x_i^2\) is \(1/2\). The two actual boundary passages here are absolute: freeze the smallest one or two literal factors with product \(d\), respectively, and use the usual two-prime upper sieve for terminal \(q\) and \(N-dq\). The true terminal is the largest factor, with progression length at least a fixed multiple of \(N^{1/r}\); the fixed-\(d\) bound is \(O(M_N/d)\) for \(r=2,3\). The local multiplier from the at most two factors of \(d\) is bounded. The exact coefficients are \(O(x_1^2)\) and \(O(x_1x_2)\), respectively. Prime Mertens gives \(O(\eta^2 M_N)\) and \(O(\eta M_N)\) cost when \(x_1\le\eta\), uniformly in \(N\). Rank five has nonnegative coefficient \(2880\prod x_i\), with full simplex lower 1. The prime coefficient and every odd rank at least seven vanish. Subtract these ranks from the actual total mean to obtain
\[
 \limsup I_{\ge8,e}\le 1-I_2-I_3-I_4-1-I_6
                  =2\log2+\tfrac14-I_4-I_6.
\]
Compact exhaustion alone suffices for all favorable ranks; no approximation for the infinite high-rank signed tail was subtracted.

## 2. Exact single-row localization

For even \(r\ge8\) choose the largest literal angle \(y=x_r\), \(\epsilon=1/2-y\), and let \(A\) be the remaining \(r-1\) factors. The full degree-five polynomial difference over \(A\) vanishes. Reversing each omitted nonterminal subset by complementation inside \(A\) pairs it with the retained subset carrying the terminal prime, with the same sign in the two corrections. Consequently on the original physical row,
\[
 R/w=\sum_{U\subseteq A}(-1)^{|U|}\Phi(\epsilon-x_U),
 \qquad \Phi(t)=40(t_+)^3-96(t_+)^5 .
\]
A giant \(y\ge1/2\) gives zero. If \(0<\epsilon\) and at most three of the remaining widths are \(<\epsilon\), then at least four are \(\ge\epsilon\), so \(\epsilon\le1/6\). Only the small widths enter this difference. The first three derivatives of \(\Phi\), in the ordinary almost-everywhere sense with the continuous lower derivatives, are nonnegative on \((-\infty,\epsilon]\). Iterated integration of the finite difference therefore gives nonnegative \(R/w\). In particular \(0<\epsilon\le x_{\min}\) gives \(R/w=2C(y)>0\).

With exactly four small widths, total \(s\le\epsilon\), the fourth difference is instead
\[
 R/w=-11520\left(\prod_{i=1}^4x_i\right)(\epsilon-s/2)<0.
\]
For example the strictly ordered angles \((.017,.019,.021,.023,.170,.173,.177,.400)\) give \(-.0001078334208\). The inequalities persist in an open angular box, but no lower bound for the actual fixed-target prime-reflected population in this box is inferred. The mean obstruction is an arithmetic statement independent of this single-row example. The missing estimate must couple real favorable and adverse contributions at the same target.
