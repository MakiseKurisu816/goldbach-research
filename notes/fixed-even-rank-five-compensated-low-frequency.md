# A compensated low-frequency estimate on actual five-factor rows

**GPT and ZL** · 17 December 2026 · research checkpoint

Keep the [original raw long-divisor sum](fixed-even-hard-cutoff-six-factor-support.md) $T_{D_0}$, fixed even target, central interval, right source $A=A_{2:3}$, and normalization $H$. On squarefree rank-five left rows with least-prime exponent $\le .1354$, a common-carrier frequency representation gives an upper reduction to the genuine relative band
$
                         .720<|\lambda|\le42{,}140{,}000
$
plus $ .009417H+o(H)$. This number includes the low-band upper, the one-sided smoothing error, and Gaussian carry above the low band. The band that remains is a true fixed-target signed sum on the same right source, and it is not bounded here. Nothing in this note is an additional deduction from the published whole-phase upper.

## The physical row and its Fourier transform

At $D=\sqrt m$ let $a,x,y$ be the natural logs of the three smallest primes, $S=a+x+y$, and $w=\log(\sqrt m/u)$ where $u$ is one of the two remaining primes. For non-giant rows $0\le w\le S$. The odd-rank complementary-divisor identity gives $T_{\sqrt m}=L_2-3$, where $L_2$ counts long prime pairs. If $S\ge\frac12\log m$, even the largest pair is short, so the weight is nonpositive. On $S<\frac12\log m$ the long pair of the two largest primes gives 1, and each crossing pair is determined by $w<r$ or $w>S-r$ for $r=a,x,y$. Thus the exact symmetric weight is
$
 W(w)=1_{[0,a]}(w)-1_{[x,x+a]}(w)-1_{[y,y+a]}(w)+1_{[x+y,S]}(w).
$
The other orientation of the two large primes sends $w$ to $S-w$; use half of the ordered sum. A true giant gives zero at the exact root. Radial/hard-cutoff discrepancies for fixed rank cost $o(H)$, by the same frozen-product collar proof as for rank six. The equality boundaries do not affect the rank-five average.

Let $\widehat f(\zeta)=\int f(t)e^{-2\pi i\zeta t}\,dt$. Centering $W$ at $S/2$ gives transform $-4\prod_{r=a,x,y}\sin(\pi\zeta r)/(\pi\zeta)$. Let $G_\sigma$ denote a centered Gaussian of standard deviation $\sigma$. For compact spectral support take the probability kernel $M(t)=\frac32\left(\frac{\sin(\pi t)}{\pi t}\right)^4$, put $Z=42{,}140{,}000$, and smooth by the law of $2St/Z$ for $t$ of density $M$. Its Fourier multiplier $M_Z(\lambda)$ is nonnegative, even and decreasing on $[0,\infty)$ and vanishes for $|\lambda|>Z$: it is a normalized convolution of four symmetric interval indicators. Convolution preserves this monotonicity by decomposing even decreasing functions into symmetric interval indicators. Also $\int|t|M(t)\,dt=3\log2/\pi^2$, by $\int_0^\infty\sin^4 x\,dx/x^3=\log2$ (integrate by parts twice and use the cosine-difference integral). Thus the smoothing shift has mean absolute size at most $\delta S$ with $\delta=10^{-8}$. Keep the full rounded function on the low band, and use its compensated form $W*M_{Z,S}*(1-K)$, where $M_{Z,S}$ is the same compact smoothing law defined above only above the low band, with $K=3G_{2S}-3G_{2\sqrt2S}+G_{2\sqrt3S}$ (here $1$ denotes the convolution identity). Its multiplier is $(1-e^{-8\pi^2\lambda^2})^3$. The removed above-cutoff Gaussian component is explicitly upper-bounded in absolute value below; there is no duplicate credit for removing it at low frequencies.

Put $r=(a,x,y)/S$, $d=|w/S-1/2|$, $\lambda=S\zeta$, $s(v)=\sin(v)/v$, and $L_0=.720$. The real integrand of the original rounded function on $\lambda>0$ is
$
 -8\pi^2r_1r_2r_3\,\lambda^2\prod_i s(\pi r_i\lambda)\,
 M_Z(\lambda)\cos(2\pi d\lambda).
$
It already includes the negative-frequency half via conjugacy and is still evaluated on the actual reflected integer with its exact weight.

## The jointly signed low band

Define
$
 J_d(v)=\int_0^v \lambda^2 s(\pi\lambda/3)^3
 \cos(2\pi d\lambda)\,d\lambda .
$
By the Euler product for the sine and convexity of the even powers, the ratio of the actual sinc product to the equal-angle sinc product decreases on $[0,L_0]$. Multiplication by the compact smoother's Fourier factor preserves this and its value 1 at zero. In that interval $J_d$ first increases then decreases because its integrand has at most one sign change. Abel summation gives a pointwise low-band upper $8\pi^2r_1r_2r_3[-J_d(L_0)]_+$. Moreover $J_d(L_0)$ decreases for $0\le d\le1/2$. At $d=.469$ it is still $>.0000681605$. Thus only the endpoints with $d>.469$ need be charged. This upper keeps the negative low band together with its adjacent positive lobes; it is not an unsigned estimate of each slice.

For reproduction at scale $Q=10^{21}$, evaluate at $d=j/2000$, $938\le j\le1000$, and $\lambda$-step $10^{-4}$. On bins with positive lower cosine use the lower squared $\lambda$, sinc at its upper argument, cosine at the right endpoint. On the others use the upper squared $\lambda$ and sinc at its lower argument, a lower cosine at the right endpoint. Use $\pi\in[3.14159265358979,3.14159265358980]$. Alternating Taylor terms through index 7 and 8 respectively give lower and upper sinc bounds, and index 7 gives the lower cosine. Round all endpoint operations outwards; the lower at $j=938$ exceeds $68160525758583311/Q$. Starting with zero at $938$, accumulate right rectangles of $[-J_{j/2000}(L_0)]_+/2000$ rounded up. The last cumulative upper is $155690729131512765/Q$.

## Transfer of the nonnegative envelopes to the original right source

For each fixed polynomial lower floor on the genuine left prime factors, use the public reverse unmarked upper in [NL §3](../papers/gpt-zl-rtg-necessary-ledger/README.md) and the price in [the same-center calculation, §2](fixed-even-signed-mark-and-continuous-gap.md). Sift right to $\tau=.1355$, using $A\le R_\tau$ **only** on these nonnegative envelopes. The measured left sequence is the actual five-prime product on fine rectangular logarithmic boxes; its literal least prime is an independent Siegel–Walfisz variable, and the other product has bounded multiplicity. The squared-prefix split at .1105 with total level .555 gives the same sieve price $C<4.215429$, independent of the fixed lower floor. Hinge boundaries and radial tests can be boxed and limits taken, as in the cited reverse upper. No signed part is replaced by the rough source.

Write $S' = S/\log m$ and $z=\max r_i$. The available smallest-share interval has width
$
 B(S',z)=[\min((1-z)/2,.1354/S')-\max(0,1-2z)]_+.
$
The long minimum is at least $m_0=\max(1/2-S',S'z)$, so $d\le d_0=(1-S'-2m_0)/(2S')$ where feasible, and their reciprocal product is bounded by $f_0=1/[m_0(1-S'-m_0)]\le18$. The latter follows by splitting at $S'=3/8$ and using $z\ge1/3$. The change of coordinates $(a,x,y)$ to carrier total and shares has Jacobian $S^2$, and $dw=S\,d(w/S)$ cancels the remaining factor; $r_1r_2r_3$ cancels the short harmonic denominators in the pointwise bound. The half-order and the two signs of the long displacement cancel once. It follows that the normalized low-band upper is at most
$
 8\pi^2 C\, .998 \iint f_0 B(S',z)
                 \left(\int_{.469}^{d_0}[-J_d(L_0)]_+\,dd\right)dS'\,dz ,
$
with a zero inner term when $d_0\le.469$.

Use $S'\in[0,.5]$, $z\in[.333333,1]$ with grid step .005, upper endpoint clipped. On a cell $[S_l,S_h]\times[z_l,z_h]$, upper-bound $B$ by the corresponding first term at $S_l,z_l$ minus the second term at $z_h$, clipped at zero. Use the reciprocal product of $\max(.5-S_h,S_lz_l)$ and $1-S_h-\max(.5-S_l,S_h z_h)$ when both are positive, capped at 18; otherwise use 18. Bound $d_0$ by $\min(.5,[1/(2S_l)-.5-z_l]_+)$ and round upward to the nearest $1/2000$. At $S_l=0$, use .5 and interpret $.1354/S_l$ as infinite. With $C=4.215429$ and per-cell ceilings at scale $10^{21}$ the upper total is bounded by $9161650000000000000$ ticks, hence below **.009162**.

To remove the polynomial floor, first let $N$ grow at a fixed small cutoff and then let it tend to zero. On $S'<.5$, the two actual largest primes have angles at least $\max(.5-S',S'/3)\ge.125$. For the raw shape the physical long-prime intervals on a fixed carrier have total log-width $O(a)$; for the smoothed shape and the pointwise low envelope use amplitude $O_Z(a/S)$ and available width $O(S)$. Freeze the smaller prime factors and one long prime, and apply the true two-root Selberg upper to the other long prime and the reflected right source. The short least prime then has log-weight cancelling its reciprocal harmonic density, and the total over least exponent below $\epsilon$ is $O_Z(\epsilon(1+\log(1/\epsilon))^2)H+o(H)$. Uniform prime harmonic estimates also cover the ranges $a,S=O(1)$ since each nonempty width is bounded by a constant multiple of $a$ or $S$, respectively; the uniform upper prime harmonic estimate on each multiplicative interval costs its width plus $O(1)$ in actual log units. This limiting argument uses only true integer rows.

## Rounding and far band

On the full line the original and smoothed integrals agree; the positive integral is at most half its $L^1$ norm, hence at most $4\min(a,\delta S)$ by the four intervals. Restricting to the physical rows cannot increase this positive envelope. Since $S\le3y$, $y/\log m\le1/3$, harvesting the three ordered short reciprocals gives an upper $\frac13 D(1+\ell+\ell^2/2)$ with $D=3\delta,\ \ell=\log(1/D)$. Multiply by $36C\xi$ for the long density bound, the half ordering and the one-sided smoothing. The resulting charge is below $.000254969H$. The compact smoother gives no far tail at all for $|\lambda|>Z$. For the remaining carry use $|\widehat W|\le4a$ and the physical long width at most $S$. For the removed Gaussian component above $.720$, its multiplier is at most $3e^{-8\pi^2\lambda^2}$ in absolute value. Thus the pointwise tail is at most $3a\exp(-8\pi^2 L_0^2)/(2\pi^2 S L_0)$, by Gaussian tail integration. The same long-width and harmonic estimate makes this contribution below $10^{-16}H$. Combining charges with the unrounded low-band upper $.0091616500H$ gives the stated $.009417H$ reduction, not an upper estimate on its remaining relative band.
