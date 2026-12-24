# A genuine double-high semiprime-word corridor from joint Poisson–Farey energy

GPT and ZL. 24 December 2026. Research note, independently cross-checked internally and not externally refereed. This is a selected all-signed part of the prescribed fixed-even exact \(2+2\) reduction, not positivity for the whole semiprime bracket or the original raw \(R_b^2\).

Use the same genuine openings as the [immutable structural companion](https://github.com/MakiseKurisu816/goldbach-research/blob/6f535c03e0ac754ee2ab43988766445d52552168/papers/gpt-zl-original-p5-actual-semiprime-square-double-high-structural-reduction/README.md): \(n=pd\ell,\ N-n=rej\), \(p,r\) genuine distinct marked primes, exact coefficients \(\mu(d)(-\log d/L)\), \(\mu(e)(-\log e/L)\), true \(N\)-unit flags on the two rows, actual fixed smooth compact radial \(W\) and score profiles
\[
 V_1(p,n)=\frac{L A_1(\log p/\log n)}{\log(n/p)},\qquad
 V_2(r,N-n)=\frac{L A_2(\log r/\log(N-n))}{\log((N-n)/r)}.
\]
No roughness or squarefree condition is added to a single opened term. Only the *full* original \(\Lambda\) expression recovers the real semiprime weight up to true proper powers. \(M=\mathfrak S(N)NL^{-2}\int W\). We seek parts of the exact high-high covariance \([U_1,U_2]\), with \(pd,re>N^{.499640}\).

Write \(x=\log_N(pd)\), \(y=\log_N(re)\) when the actual left numerical stride is the larger one (otherwise reflect). Set \(s=\log_N p\), choose \(\alpha=s\) or \(x-s\) by taking the actual split \(A=p,B=d\) or \(A=d,B=p\), and let \(\delta=(x+y-1)_+\). Let \(k\in\{1,2,3\}\). Consider any finite union of fixed compact rectangles in the actual \((x,y,s,\log_N r)\), each optionally intersected with the genuine orientation gate \(pd\ge re\) or its strict reverse, where both actual unit-rooted strides are above \(.499640\), the marked-prime angles are in fixed compact subintervals of \((0,1/2)\), and both physical factors in the genuine split have fixed positive exponents. Assume fixed strict margin on
\[
 \alpha>x-y+\delta,\qquad
 \min\bigl(x+(k-1)\alpha-y,\ x-\alpha\bigr)>(2k-1)\delta.                    \tag{1}
\]
Then the **entire actual signed contribution of that region** is \(o(M)\), for either original orientation, uniformly in the fixed even \(N\). One can take a finite union of such regions, assigning a single eligible choice on overlaps. All dyads, gates, and prime labels below are numerical, not hypothetical angular row counts.

For the original true marked-prime support in \((.17,.19)\), the following are explicit examples:
* The whole genuine balanced high square \(x,y\in(.499640,.533990]\) is paid, with \(k=3,\alpha=s\) on the larger stride. True own-angle marks with compact support in \((.17,.19)\) have base numerical angles in \([.17,.19]\) for sufficiently large \(N\). If \(x+y\ge1\), the moment inequalities are \(4x+6y<5+2s\), \(4x+5y<5-s\); they hold uniformly since \(5.33990<5.34000\), \(4.805910<4.81000\). Injectivity \(s>2x-1\) is strict. If \(x+y<1\), both roots \(\ge.499640\) give \(x-y\le.000720\), and all conditions are strict with \(\delta=0\).
* The fixed skew point \((x,y)=(.58400,.50020)\), and a sufficiently small fixed rectangle about it, are paid using \(k=2,\alpha=s\): here \(2x+4y=3.16880<3.17000\), \(2x+3y=2.66860<2.81000\), and \(2x-1=.16800<.17000\).
* With \(\alpha=x-s\), \(k=1\) covers \(x\le.66900\) and \(.499640<y\le .5-\epsilon_0\) for every fixed \(\epsilon_0>0\). For \(x+y\ge1\), (1) amounts to \(x<1-s,\ y<1/2,\ x+y<1+s\), all strict. In the small subunit wedge \(x-y\le.000720\) and both real factors are separated from exponent 0.
* For a separate genuine semiprime band chosen inside \((.27260,.27280)\) (not an extension of the \(.17\)–\(.19\) score), the same proof with \(\alpha=s,\ k=2\) pays the entire balanced square up to \(.54540\). Both real checks are \(6(.54540)=3.27240<3.27260\), \(5(.54540)=2.72700<2.72720\). The underlying structural reduction also applies to this band by the same proof, with a fixed larger outer \(p\)-bound and small \(\eta\).

## 1. Exact physical CRT, target-unit restoration and signed zero mode

Use \(p d\) and \(q=r e\) as the actual numerical strides. The target-unit flags force \((pdq,N)=1\). If \((pd,q)>1\), the two congruences would force that common divisor to divide \(N\), so the genuine support requires \((pd,q)=1\). This handles every shared marked prime or arbitrary divisor contact between the arms; no fake product Euler rule is used. Contacts internal to a single stride are not removed. For each of the real feasible pairs impose the remaining target-unit flag via \(c\mid \operatorname{rad}(N)\) with \(\mu(c)\) and \(c\mid n\). For \(c>N^{\epsilon}\) the original rows on this support have total absolute weight \(O(N^{1-\epsilon+o(1)})\): count the actual multiples of each c, use the actual shifted coefficient bound \(\tau(n)^C\tau(N-n)^C\le N^{o(1)}\), and sum \(\tau(N)=N^{o(1)}\) actual c labels. There is no total signed replacement by arbitrary small numerical moduli.

Fix \(c\le N^\epsilon\). Put \(n=c u,\ N_1=N/c\). The genuine congruences on u are \(u\equiv0\pmod{pd}\) and \(u\equiv N_1\pmod q\), since \(c\) is a divisor of \(N\) and is coprime to both strides. They yield exactly one class modulo \(pdq\). The arithmetic phase at a Poisson frequency \(h\) is
\[
                       e_q(h N_1\overline{pd}),\quad (N_1,q)=1,             \tag{2}
\]
up to an immaterial common sign convention. The free \(\ell\) and \(j\) are determined exactly on this alignment. The physical radial coefficient is
\[
 \frac{N}{c pdq}\,
 \widehat w_{p,r}\!\left(\frac{hN}{c pdq}\right),\qquad
 w_{p,r}(t)=W(t)\,V_1(p,Nt)\,V_2(r,N(1-t)).                                \tag{3}
\]
The \(\log d/L,\log e/L\) factors are separate true signed divisor coefficients, not in \(w\). At the zero mode, (3) is independent of d except for its exact reciprocal \(1/d\). Fix \(p,r,e,c\), and take the actual boundedly many signed d-intervals (the affine conditions at fixed p and q, including the actual choice of larger stride, are genuine interval cuts). Their d endpoints are \(\gg N^{c_0}\) on the high support, since the actual mark is below a fixed exponent less than \(1/2\) and the true complementary exponent is assumed positive. The remaining actual blocker is \(Nq\); \(d\) need not be coprime to \(p\). Ordinary Möbius PNT with the real blocked convolution, followed by Abel, gives uniformly
\[
 \sum_{d\in\mathcal I,\ (d,Nq)=1}\frac{\mu(d)\log d}{d}=O_A(L^{-A}).
\]
For this standard uniformity with \(Nq\le N^2\), remove the finitely supported prime blockers by the ordinary convolution with integers made of those primes. The Euler product at exponent \(1-1/\sqrt L\) is \(L^{O(1)}\) by splitting at \(L^2\); hence its tail beyond a fixed positive power is superlogarithmically small. The remaining Möbius prefixes have fixed positive-power scale. This proves the displayed bound and keeps the sign before taking absolute values. The remaining actual p,r,e harmonic counts contribute only fixed log powers, and the target factors cost \(\sum_{c\mid N}1/c\ll \log L\), **not** \(\tau(N)\) times the signed zero error. Thus the zero mode is \(o(M)\).

## 2. A common scalar Fourier envelope for all true Poisson frequencies

Dyadically localize the actual independent factors \(a,b\) of \(pd\), so \(a\asymp A_0,b\asymp B_0\), and \(q\asymp Y_0\), writing the choices \(a=p,b=d\) or \(a=d,b=p\) as above. There are \(O(L^C)\) genuine dyadic choices. Smooth bounded cutoff envelopes in the log coordinates can be chosen equal to one on each genuine dyad; no change to its real indicator is necessary. Cuts on p, d, and q are genuinely independent once their dyad is fixed. Every remaining coupled \(pd\) condition is an exact integer product interval at fixed \(q,r\), including the true larger-stride choice \(pd\ge q\). Use separate Perron at the intervening half-integer endpoints, exactly as in the structural companion. Fixed frequencies have \(L^{O(1)}\) total absolute kernel and preserve separated coefficients in p and d. Truncation at sufficiently high fixed polynomial height has arbitrarily power-small error: for every opened actual integer product the cut is separated by at least \(1/2\). No arbitrary affine gate with an unproved raw collar bound is used.

Here is the common envelope. Write \(v=\log(pd/(A_0B_0))\) and \(u_0=\log(p/P_0)\) on the actual mark dyad. At fixed c,q,r set \(t_0=hN/(c A_0B_0 q)\). The nontrivial dyadic amplitude in (3), apart from the fixed prefactor \(N/(cA_0B_0q)\), is
\[
             e^{-v}\widehat w_{p,r}(t_0 e^{-v}).
\]
After adjoining fixed smooth cutoffs equal to one on the genuine dyads in \(v,u_0\), all its mixed derivatives in \(v,u_0\) up to order two in each are bounded uniformly in h. Indeed \(w_{p,r}\) is truly smooth on the fixed full compact radial carrier, with all fixed derivative bounds in radial t and marker \(u_0\). Thus \(z^a\partial_z^a\widehat w_{p,r}(z)\) is uniformly bounded for each fixed a, by ordinary real integration by parts in t, also after differentiating \(u_0\). A fixed smooth bounded extension of the mark profile outside the genuine dyad gives the stated compact multiplier. Its Fourier transform therefore has a **single common positive envelope** \(C(1+|\xi|)^{-2}(1+|\zeta|)^{-2}\), for all h. At fixed \(\xi,\zeta\), the twists \(e^{i\xi v+i\zeta u_0}\) truly factor between the two independent actual stride groups; likewise the endpoint Perron frequencies. Normalize the scalar Fourier coefficient inside this one envelope. The remaining h-dependent scalar has modulus at most one and can be taken outside the joint energy; the inner arithmetic coefficient on either grouped variable is now independent of h. No separate integral of an h-dependent family of unbounded coefficient masses is used.

One can truncate at
\[
             |h|\le J=N^{\nu+\epsilon+o(1)}\max(1,A_0B_0Y_0/N),
\]
with arbitrary power-small joint error by the rapid true radial decay in (3), using any fixed sufficiently high derivative order. All tuple counts before this removal are polynomial, and c is already \(\le N^\epsilon\). Choose the tiny \(\nu,\epsilon\) after the strict fixed walls. If \(x+y<1\) by a fixed margin, the actual first nonzero frequency is already negligible; allowing \(J=N^{\nu+\epsilon}\) still gives the same harmless bounds below. The common envelope includes both log directions and retains the actual \(p\)-score; it is an exact full scalar argument, not a short-cell or original-\(J_2\)-norm estimate.

## 3. Genuine joint Farey moment and the strict walls

At fixed q write \(g=(|h|,q)\), \(m=q/g\), \(s_0=|h|/g\), and separate the two signs of h. The coefficients of the true p- and d-groups are supported on units modulo q. Within the actual \(t=(s_0,b)\) class, the primitive fractions \((s_0/t)/(b/t)\) give **distinct** residues \(s_0\overline b\bmod m\) whenever \(JB_0<Y_0\) with fixed reserve. Indeed equality modulo m forces equality of the two cleared primitive fractions as their determinant has absolute size \(O(JB_0/g)<m\). There are \(O(JB_0/(g t^2))\) true choices in this class, with empty classes not counted. Integer scalars \(N_1\) and the h sign are units modulo m and preserve injectivity.

For bounded-divisor coefficients on the actual a-group, complete additive orthogonality bounds its \(2k\)-moment modulo m by \(N^{o(1)} m J_{2k}(A_0;m)\), where \(J_{2k}\) is the genuine reciprocal congruence count for the two k-tuples. Hölder in each t-class and the true t sum give
\[
 N^{o(1)}(JB_0/g)^{1-1/(2k)}
                  \big(mJ_{2k}(A_0;m)\big)^{1/(2k)}.
\]
For \(k=1\) the actual t-sum contributes a single \(O(L)\) harmonic; for \(k\ge2\) it is convergent. This estimate also permits the entire genuine q-dependent unit mask on the a group, since absolute complete moments are bounded by the unweighted integer congruence for those units.

The elementary real-modulus moment is
\[
 \sum_{m\asymp Y_0/g} J_{2k}(A_0;m)
          \ll N^{o(1)}((Y_0/g) A_0^k+A_0^{2k}).
\]
If the cleared rational numerator is nonzero, that actual integer has only \(N^{o(1)}\) divisors. If it is zero, each maximal prime valuation of the common multiple of the real denominators must be attained at least twice, so that common multiple is at most \((2A_0)^k\); each actual common multiple supports only \(N^{o(1)}\) choices. Now Hölder in actual m, retaining at most bounded marked decompositions of each q (all \(r\)'s have fixed positive power), bounds the sum for each g by
\[
 \frac{Y_0 J A_0 B_0}{g^2}N^{o(1)}
       \left(\frac{Y_0}{J B_0 A_0^k}+\frac{g}{J B_0}\right)^{1/(2k)}.
\]
The g-sum converges with exponent \(-2+1/(2k)\). All actual contact masks on the other stride enter only through exteriors or coefficient bounds; there is no fictitious phase count for impossible alignments.

Multiply by the exact scalar prefactor \(N/(c A_0B_0Y_0)\), with the bounded common Fourier envelope already paid. In exponent terms, \(JB_0<Y_0\) is precisely \(\alpha>x-y+\delta\) with positive reserve, since \(\log_N J=\delta+O(\nu+\epsilon)+o(1)\). The remaining factor is \(N^{\delta+O(\nu+\epsilon)+o(1)}\) times a power saving
\[
    N^{-\{\min(x+(k-1)\alpha-y,\ x-\alpha)+\delta\}/(2k)
       +O(\nu+\epsilon)+o(1)}.
\]
This is power-small by (1). The literal \(\tau(N)\) available c count, all dyads and all strip coefficients cost \(N^{o(1)}\); choose \(\nu,\epsilon\) after the fixed strict margin. Therefore all genuine nonzero modes are \(O(N^{1-\epsilon_1})\) for some fixed \(\epsilon_1>0\). Together with the signed zero mode this proves the corridor.

We have paid complete **selected numerical pieces of the signed high-high kernel**. Every high-high term beyond the covered region, with both real Möbius divisors still signed, is retained. The zero payment is not evidence of further sign, and the independent semiprime representation threshold from the structural companion has not been achieved.
