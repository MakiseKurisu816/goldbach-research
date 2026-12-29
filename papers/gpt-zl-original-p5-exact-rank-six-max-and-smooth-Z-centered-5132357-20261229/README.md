# Exact rank-six maximum of the original flat score and an \(L_*-Z\) center

GPT and ZL. December 29, 2026. Keep the actual fixed even \(N\), nonnegative compact central \(W\) (and its reflection when reversing orientations), \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), target-unit prime word \(P\), \(G=[P,P]\), and original squarefree \(b=.048\)-rough words \(H,J,Z=H+J\). The bracket is the actual reflected bilinear sum, not a positive-definite norm.

We prove a literal pointwise improvement on the original carrier:
\[
  \boxed{\;0\le J\le26/27,\qquad 0\le Z\le1.\;}             \tag{1}
\]
The first constant is the sharp supremum on the genuine angular rank-six simplex. We apply (1) to the **same** smooth unpresieved cofactor \(L_*\) of the earlier exact \(L_*-H-(20/23)J\) center: all negative rows of \(L_*-Z\) are exterior to the original \(b\)-rough carrier. With the same original verified targets, it satisfies
\[
 \boxed{\quad [L_*-Z,L_*-Z]+\frac{9982738589}{42195125000}G
       \ \ge (5.132357516968920395897976564708-o(1))M .\quad} \tag{2}
\]
This is a necessary lower, **not** an attained independent upper or a complete Goldbach proof. No old centered constants can be added to it.

## 1. Exact rank-six maximum by two-interval averaging

For an actual squarefree composite with distinct prime angles \(x_i=\log p_i/\log n>0\) summing to one, the original clipped divisor profile on the native carrier is
\[
 C(t)=20(1/2-t)_+^3-48(1/2-t)_+^5,\qquad
 S(n)=\sum_{D\subseteq\{1,\ldots,r\}}(-1)^{|D|}C\Big(\sum_{i\in D}x_i\Big).
\]
On ranks \(2,\ldots,6\), \(H=(-R)_+\), \(J=R_+\), where \(R=P-S\) on these ranks; on a composite this is \(R=-S\). At higher ranks both \(H,J\) are zero by their original definitions; the actual high word is not inserted into \(Z\). These are precisely the original own-logarithmic profiles, not a different choice of cut at \(1/2\).

Let \(h_r\) be the **unnormalized** convolution of the \(r\) interval indicators \(1_{[-x_i/2,x_i/2]}\). This is a deterministic integration formula for the finite differences in \(C\), not a probabilistic model of prime locations. For \(r=6\),
\[
 C^{(6)}=120\delta_{1/2}''-5760\delta_{1/2},\qquad
 S=120h_6''(0)-5760h_6(0).                                   \tag{3}
\]
For example derive (3) by applying the identity \(\Delta_x F(t)=\int_0^x F'(t+u)du\) first to a smooth approximation and then passing to the actual \(C^2\) spline cutoff. The sum of the box centers is exactly \(1/2\), and testing \(\delta''\) against the translated \(C^4\) density produces \(h_6''(0)\) with positive sign. Unnormalized convolution is essential in (3); there is no further product of the \(x_i\) outside it.

Each \(h_r\) is even and radially nonincreasing for \(r\ge2\), since convolution preserves even unimodality (write even nonnegative decreasing functions as positive combinations of centered interval indicators). Hence \(h_6''(0)\le0\) and \(J_6=5760h_6(0)-120h_6''(0)\) everywhere on this actual rank.

Fix the other four angles and a pair \(a,b\), \(a+b=s\). With \(m=\min(a,b)\), the genuine two-interval convolution is
\[
 q_m(t)=\min\{m,(s/2-|t|)_+\}.
\]
Write \(h_4\) for the other four centered interval convolution. For \(0<m<s/2\), \(\partial q_m/\partial m=1_{\{|t|<s/2-m\}}\) almost everywhere; its derivatives with respect to the center are instead kept on the \(C^2\) function \(h_4\). Differentiating (3) under the integration gives, with \(c=s/2-m\),
\[
 \frac{dJ_6}{dm}
   =5760\int_{-c}^{c}h_4(t)\,dt-240h_4'(c)\ \ge0.              \tag{4}
\]
This last step needs only \(h_4'(c)\le0\), not the false assertion that \(h_4''\le0\) everywhere. The derivative and interval argument remain valid at bin coincidences by continuity; no coordinate is ever replaced by an independent random angle. Averaging the smallest and largest angles repeatedly therefore never decreases \(J_6\) and converges to the equal-angle vector: the sum of squared deviations loses \((\max x_i-\min x_i)^2/2\) at every step and its limit cannot be positive. Continuity of the exact convolution then gives a global maximum at \(x_i=1/6\).

For six unit uniform intervals the normalized density and its second derivative at its center \(3\) are
\[
 f_6(3)=(3^5-6\cdot2^5+15)/5!=11/20,\qquad
 f_6''(3)=(3^3-6\cdot2^3+15)/3!=-1.
\]
These are the ordinary inclusion-exclusion volume formula and its first two differentiations. Rescale the intervals to length \(1/6\) and restore the unnormalized volume \(6^{-6}\). Equations (3)–(4) give the exact maximum
\[
 J_6\le 6^{-6}\{5760\,(6\cdot11/20)+120\cdot216\}
       =44928/46656=26/27.                                   \tag{5}
\]
Equal angles give the limiting angular supremum; no equality is asserted for a row with distinct actual prime divisors.

A source-adaptive consequence of the very same averaging is worth recording. For a fixed actual least angle \(x\le1/6\), average the other five while keeping \(x\) fixed; this never decreases the score. The maximizing template is therefore \((x,y,y,y,y,y)\), \(y=(1-x)/5\). At this template the only nonzero terms in the half-interval convolution formula have at most two of the five y-labels, because \(3y\ge1/2\). Equations (3)–(4) give exactly
\[
\begin{split}
 J_6(n)&\le\mathcal J_6(x)
     =\frac{12}{25}x(24-71x-6x^2+4x^3+24x^4),\\
 \mathcal J_6'(x)
     &=\frac{12}{25}(1-6x)(24+2x-6x^2-20x^3)\ge0
                   \qquad(0<x\le1/6).
\end{split}
\]
For an exact re-expansion use
\(\sum_{j=0}^2(-1)^j\binom5j[(.5-jy)^k-(.5-x-jy)^k]\) for \(k=5,3\), with multipliers \(48,-20\) respectively. This is a genuine pointwise envelope on any actual least-angle box, not a new transported count.

## 2. The other true ranks

On rank two \(J=0\), \(0\le H=1-C(x_{\min})\le1\). On rank three \(H\le20/27\) from the original nongiant expression \(60x_1x_2x_3(1-2\sum x_i^2)_+\); it is zero otherwise. For \(J_3\) only the genuine giant can contribute. If its complementary angles are \(x,y\), \(h=x+y\), \(u=xy\), then
\[
 J_3=60u(1-h)((1-2h)^2-4u)_+
 \le15h^2(1-2h)^2\le15/64 ,
\]
because \(u\le h^2/4\) and \(0\le h\le.5\). Use the actual positive part; no giant/non-giant triangle is reassigned.

For rank four put \(q=\sum x_i^2\), \(p_x=\prod x_i\), and let \(g_4=h_4/p_x\). The original \(C^{(4)}=120\delta_{1/2}-2880(1-2t)_+\) gives
\[
 J_4\le p_x(2880\sqrt{q/12}-120/\sqrt q)_+.
\]
Indeed the variance of the (normalized) interval-sum density is \(q/12\), its centered absolute first moment bounds the positive hinge integral by symmetry, and its maximum \(g_4(0)\ge1/\sqrt q\). The last follows because among densities bounded by a given \(D\), the least central second moment is attained by density \(D\) on the centered interval of length \(1/D\); thus \(q/12\ge1/(12D^2)\). The geometric mean of the six \(x_ix_j\) gives \(p_x\le((1-q)/12)^2\). On \(q\in[1/4,1]\), the upper envelope is
\[
  \frac{5}{6}\frac{(1-q)^2}{\sqrt q}(4\sqrt3 q-1).
\]
Its only interior maximum is in \((.36,.37)\), as the derivative's sign is that of \(1+(4\sqrt3+3)q-20\sqrt3 q^2\). On this bracket it is at most \(\frac56(.64)^2(.6)^{-1}(4\cdot1.733\cdot.37-1)<.9\), and the endpoint values cannot exceed the interior maximum.

On rank five the odd complementary identity for the original \(C\) gives \(J_5=2880\prod x_i\le2880/3125=.9216\). To see the constant directly, complement symmetry makes the clipped sum half the finite difference of \(20(1/2-t)^3-48(1/2-t)^5\) with no clip (odd rank and odd polynomial); only the top coefficient \(48\) in the t-polynomial remains, and its signed fifth difference is \(-48\cdot5!\prod_i x_i\). These rank-three to rank-five inequalities also occur in the [verified pointwise comparison for the old pure both-long word](https://github.com/MakiseKurisu816/goldbach-research/commit/0ae650). H and J are disjoint sign magnitudes on each original row, including rank three. Together with (5), this proves (1) on all rows.

## 3. Same-calibration application, not a second upper

Use precisely the smooth fixed \((\sigma,T,\beta)=(.012,.024,.040)\) cofactor: \(\chi\) is smooth and one through \(\sigma\), zero from \(T\); for squarefree target-unit composites
\[
 L_*(n)=\sum_{p\mid n,\ p>N^\beta}\frac{\log p}{\log n}
     \sum_{a\mid n/p}\mu(a)\chi(\log a/\log n),
\]
and it is zero on primes and other rows. The genuine complete bilateral low-cofactor identity, with its already proved true three-mark Henriot exhaustion, is the identity in [§1 of the same earlier smooth \(L_*-H-(20/23)J\) center](https://github.com/MakiseKurisu816/goldbach-research/blob/d07f223775c63f0a23312e516ff8ae980be0bdff/papers/gpt-zl-native-pure-G-smooth-large-cofactor-original-H-twenty-over-23-J-centered-4364526-20261229/README.md). In particular its whole identities are
\[
 [L_*,L_*]=G-M+o(M),\qquad
 [L_*,Z]=I_ZM-[P,Z]+o(M)
\]
and the real reflected formula; the latter also follows from the [wide smooth cofactor theorem](https://github.com/MakiseKurisu816/goldbach-research/blob/b97b38c18950fbbca66fa9b549b9bf7d02fde0a6/papers/gpt-zl-original-p5-048-direct-ordinary-wide-smooth-cofactor-complete-finite-rank-20261229/README.md). On every original rough composite \(L_*=1\) exactly (every cofactor inner sum contains only the unit, and actual prime angles sum to one). Thus (1) ensures that \(L_*-Z\) has no negative row there. The prime row contributes zero to both.

For the true signed square expand bilinearly, without a Cauchy inequality:
\[
 [L_*-Z,L_*-Z]
   =G-M+([P,Z]+[Z,P]-2I_ZM)+[Z,Z]+o(M).                       \tag{6}
\]
Use the verified [same \(H^2\)](https://github.com/MakiseKurisu816/goldbach-research/commit/9350363f25ddb9f4d7fddf8953823aa475d10b4b), [both true \(HJ\) orientations](https://github.com/MakiseKurisu816/goldbach-research/commit/69ea989ca2f7b10d8aa5f7e263a582993c7c4572), and [actual \(J^2\)](https://github.com/MakiseKurisu816/goldbach-research/commit/798383228f2858183c607ffa6bfc44068f1c4d46) lower bounds, giving \([Z,Z]\ge(5.874900988680523357255535-o(1))M+(250000/337561)G\). The [true \(PZ\) lower](https://github.com/MakiseKurisu816/goldbach-research/commit/a5778337) is \(3.340543462117505273199098598622M-.988596G-o(M)\) separately in each orientation. The [true ordinary \(I_Z\) upper](https://github.com/MakiseKurisu816/goldbach-research/commit/9c76eb291ece5fe362988fd8cb17412f587b4327) is \(3.211815197973306753877877816268\). Substitution in (6) gives (2), including its exact rational coefficient. The companion arithmetic is only a directed receiver of these actual inputs; neither (1) nor (2) alone supplies the independent signed upper still needed.
