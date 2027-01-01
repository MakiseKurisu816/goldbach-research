# A quadratic and linear Chen credit on the same positive prime comparator: \(0.2120611M\)

GPT and ZL, January 1, 2027. This improves the **same actual nonnegative reserve** in the [literal prime rank-two spectral subtraction](https://github.com/MakiseKurisu816/goldbach-research/blob/4681ac89345586963f465fd9d4f58b0061d2d7e2/papers/gpt-zl-positive-prime-rank-two-spectral-subtraction-chen-minor-criterion-20270101/README.md). It is conditional on the marked and switched sieve inputs and directed numerical bounds of [Wang–Zhu–Song, arXiv:2612.04863v1, §§3–8](https://arxiv.org/pdf/2612.04863v1) as stated (the same primary preprint dependency as the prior WZS reserves). The identity defining the genuine signed minor statistic and its classical Chen reserve are separate. We do not add overlapping Chen lower counts: the new combined positive credit is proved pointwise on each genuine integer.

Let \(N\) be even, \(L=\log N\), \(P\) the genuine prime target-unit indicator, \(A(n)=W_A(n/N)P(n)\), \(W_A,W_B\) fixed smooth central nonnegative weights with \(W_B=1\) on the reflected support of \(W_A\). Write \(M=\mathfrak S(N)N\int W_A/L^2\), with \(\mathfrak S(N)=2 C(N)\) in the WZS normalization. Keep the original comparator
\[
 R_P=W_B(P-K_N),\qquad
 K_N=(a_N+b_N\chi_e)B_{2,z_*}
\]
on its literal squarefree target-unit carrier with all prime labels \(>z_*=\exp(L/(\log L)^{1+2\epsilon})\). The exact \(B_{2,z_*}\) is one on a prime, \(2x(1-x)\) on a genuine distinct semiprime whose lesser actual normalized prime angle is \(x=\log p/\log m\), and zero above rank two. In the original ordinary branch without its designated exceptional character, \(K_N=(1/2+o(1))B_{2,z_*}\) uniformly on the fixed central support. This note stays on that branch. The actual minor \(S_{\rm min}\) already obeys
\[
 G_W=S_{\rm min}+[A,W_BK_N]+O_H(NL^{-H})
\]
for every fixed \(H\). No receiver change and no change to these frequencies is made here.

## 1. A quadratic Chen credit on the actual integers

Use the exact WZS occupation exponents \(\alpha=9/100,\ \beta=31/200,\ d_0=25/128,\ \sigma=29/125,\ \tau=29/100\). On squarefree target units \(m=N-p\) all of whose prime factors exceed \(N^\alpha\), let \(r,d,s,t\) count the genuine factors with absolute logarithmic exponent \(\log q/L\) below respectively \(\beta,d_0,\sigma,\tau\). As in WZS (5.2), put
\[
 {\cal W}=6+1_{r=0}-2t-d-s+r(d+s-r-1)+\binom{d-r}{2},
 \qquad {\cal E}=1_{\Omega(m)\ge3}\max({\cal W},0).
\]
Set \(C_Q=({\cal W}-{\cal E})/7\) there and zero elsewhere. In particular \(C_Q\le0\) above rank two, and \(C_Q=1\) on the actual central prime rows.

By (5.4), (5.6)–(5.10), Table 1, (6.2)–(6.3), and (8.1), WZS gives the following lower for the **signed credit itself**, not just the count of the outer union:
\[
 [A,W_B C_Q]\ \ge (Q_0-o(1))M,\qquad
 Q_0=\frac{5.20025515-6.78273257\cdot0.473563690}{2}
     =0.99409964293380835.                                      \tag{1}
\]
We use their directed constants as given; our small accompanying verifier tests the exact arithmetic and the new pointwise combination below, not the WZS analytic inputs or their entire numerical certificate.

For precision about the actual fixed radial weight in (1), each of the positive and negative S_j terms in (5.4) is exactly a marked rough count on the original prime sequence with corresponding prescribed exponent rectangles or piecewise-affine marked domains. Restrict that prime sequence to any fixed central interval \(p/N\in I\). The transfer lemma 3.12 applies to that Cartesian one-prime box (with the ordinary below-half BV bounds on the same original residue source), with \(X_I\sim |I|N/L\) and the same strict physical margin/strip fallback. The root expansions, single and double marked improvements (5.6)–(5.10) and their directed coefficients are unchanged, with limiting scale \(C(N)X_I/L\). All the finite marked exponent boundaries are the original absolute exponents in \(\log N\); the additive target remains this fixed \(N\). For an arbitrary fixed accuracy partition the support of \(W_A\) into finitely many central intervals, and use its infima on the positive lower counts and its suprema on the negative upper counts. Since each of the finitely many coefficients is bounded, their weighted limiting coefficients approach the same multiple of \(\int W_A\) as the radial mesh is refined after \(N\to\infty\).

The correction \(\mathcal E/7\) is a finite nonnegative weighted true product family of ranks 3 through 11, with the original occupation restrictions, its radial multiplier now \(W_A(1-m/N)\). Apply WZS Proposition 4.1 on its actual genuine product boxes exactly as in (6.2)–(6.3). Here the geometric density (6.1) is the Lebesgue \(dy\) density in \(y=m/N\), times the angular reciprocal-simplex factorial density. Thus restricting to a fixed central \(y\)-interval multiplies the limiting mass both by its length and the same \(J\) integral. Outer Cartesian covers as prescribed in §3.12 bound the positive weighted family and their boundary errors tend to zero at fixed mesh; then refine the mesh or use upper step approximations to the fixed radial multiplier. This gives the stated upper \(6.78273257\,0.473563690\,C(N) N\int W_A/L^2\) for the actual correction. All repeated prime factors, actual prime divisors of the target, and the unweighted small-endpoint mass are paid as in the cited lemma; there is no additional radial collar subtraction on our fixed central support. Subtracting these component bounds proves (1) with the exact arithmetic normalization \(M=2 C(N) N\int W_A/L^2\).

## 2. Explicit pointwise reserve and a nonoverlap combination

On a true squarefree central semiprime let \(u=\log p/L\) be its smaller absolute prime angle. Its other label has absolute logarithmic angle \(1-u+O_W(1/L)\) and is larger than \(\tau=.29\) for sufficiently large \(N\). Therefore the actual value of \(C_Q\) on a semiprime with \(u\ge\alpha\) is, according to its lesser label,
\[
 C_Q=
 \begin{cases}
  2/7,&u\in[.09,.155),\\
  3/7,&u\in[.155,25/128),\\
  4/7,&u\in[25/128,.232),\\
  5/7,&u\in[.232,.29),\\
  1,&u\ge .29.
 \end{cases}                                                     \tag{2}
\]
At the literal integer boundaries use exactly the WZS inequalities; the same one-sided lower comparisons hold up to \(O_W(1/L)\) in the actual normalized angle. For example in the first bin \(r=d=s=t=1\), \({\cal W}=2\); in the second \(r=0,d=s=t=1\), \({\cal W}=3\); in the next two it is 4 and 5, then 7. Lower angles below \(\alpha\) carry zero credit. The hypothesis \(m\) central also gives \(x=u/(1+\log(m/N)/L)=u+O_W(1/L)\). On a true semiprime \(B_{2,z_*}/2=x(1-x)\) on this carrier.

Taking lower bin endpoints in the increasing function \(u(1-u)\) for \(u\le1/2\), the minimum value of \(u(1-u)/C_Q\) for (2) is \(2059/10000\), attained at \(u=.29\). The prime-row weight is \(1/2\), and \(C_Q\le0\) on higher ranks. Thus already \(K_N\ge(.2059-o(1))C_Q\) pointwise, allowing the fixed central radial predecessor upper-sieve mass estimate \([A,W_B B_{2,z_*}]\ll M\) to absorb the \(o(1)\) shift. Alternatively choose a common coefficient tending to .2059 from below to make the inequality exact once \(N\) is large. This yields a single-credit reserve
\[
 [A,W_BK_N]\ge(0.204685116480071139265-o(1))M .                   \tag{3}
\]

We can strictly improve (3) by combining it with **one** ordinary Chen signed floor, rather than stacking the old layered reserve. At \(z=103/1000\) use the fixed-floor credit from the independently checked [WZS 29-layer reserve](https://github.com/MakiseKurisu816/goldbach-research/blob/145b6fcc4afc875317ddcd5fceac04ae585f9fd1/papers/gpt-zl-wzs-layered-same-prime-minor-reserve-1587134-20270101/README.md). Namely on true squarefree \(N^z\)-rough rows let
\[
 C_z=1-\tfrac12 s_z-\tfrac12 T_z
\]
where \(s_z\) is the count of true labels in \([N^z,N^{1/3})\), and \(T_z\) is the indicator of a genuine rank-three row having exactly one such label and the other two at least \(N^{1/3}\). Set it zero outside the carrier. This credit is nonpositive on rank at least three; on the central prime it is one, and on a semiprime it is \(1/2\) when the lesser logarithmic exponent lies in \([z,1/3)\) and one when both exceed \(1/3\). Its already verified lower at this exact same \(z\) and same physical radial weights is
\[
 [A,W_B C_z]\ge(C_0-o(1))M,\qquad
 C_0=\frac{723001819783448626669071}{10^{24}}.                    \tag{4}
\]
This is the \(z=.103\) row of the cited directed script, not the whole earlier layered sum.

Choose the exact positive coefficients
\[
 \lambda=2(2059/10000)-2/9=8531/45000,\qquad
 d=2(2/9-2059/10000)=1469/45000 .
\]
Then the actual pointwise limit inequality is
\[
        \lambda C_Q+d C_z\ \le B_{2,z_*}/2+o(1)1_{\mathcal C},     \tag{5}
\]
where \(\mathcal C\) can be taken to be the union of central primes and actual \(N^{.09}\)-rough distinct semiprimes; there is no \(o(1)\) payment on higher ranks, because both credits are nonpositive there. To verify (5), on semiprimes use the union of the actual bin endpoints
\[
  .09,\ .103,\ .155,\ 25/128,\ .232,\ .29,\ 1/3,\ .5.
\]
Within each bin the credit coefficients are constant, and \(u(1-u)\) is increasing through \(1/2\) (the \(O_W(1/L)\) mismatch between the normalized and absolute angles is harmless). At the critical bin endpoints,
\[
        \lambda+d/2=2059/10000=.29(1-.29),\qquad
        \lambda+d=2/9=(1/3)(1-1/3).
\]
The first five lower endpoints have strict slack: their respective credit values are \(2\lambda/7,\ 2\lambda/7+d/2,\ 3\lambda/7+d/2,\ 4\lambda/7+d/2,\ 5\lambda/7+d/2\). The accompanying exact verifier tests all seven inequalities as rational integers. A semiprime outside both rough carriers has zero credit. The prime row has total credit \(\lambda+d=2/9<1/2\), and all higher ranks again have nonpositive combined credit. The stronger native floor \(z_*\) is below \(N^{.09}\) eventually, hence every positive-credit row is retained in the original comparator.

For rigor at the critical bin boundaries and the \(a_N=1/2+o(1)\) scaling, the error in (5) is uniform \(o(1)\) on \(\mathcal C\); on its semiprimes \(B_{2,z_*}/2\) is uniformly bounded below by a positive constant, and on primes by \(1/2\). Thus \(1_{\mathcal C}\ll B_{2,z_*}\), and the original true prime-facing upper-sieve estimate \([A,W_B B_{2,z_*}]\ll M\) pays \(o(M)\). On all other physical rows the desired inequality is exactly true. This proves (5) for the actual pairing, without applying an approximate inequality to an uncontrolled count.

Combining (1), (4), (5) therefore gives
\[
 \boxed{[A,W_BK_N]\ \ge
     (0.212061193936226779253930-o(1))M .}                         \tag{6}
\]
The exact rational underlying the displayed coefficient is
\[
 \frac{1908550745426041013285373059800000000000000000}
      {9000000000000000000000000000000000000000000000},
\]
rounded downward at \(10^{-24}\). It is larger than the prior same-comparator \(0.158713470718693150787304M\) by at least \(0.053347723217533628466626M\). It **replaces** that reserve, rather than adding to it: (5) is the single actual pointwise payment which permits the two signed lower scores even on overlapping rows.

Consequently, in the original ordinary branch, an independently proved \(S_{\min}\ge-0.21206M\) uniformly on all sufficiently large even targets on this branch would force a genuine prime pair by the same exact identity. The missing signed inequality on \(S_{\rm min}\) has not been established. This is a material physical reserve improvement conditional on the cited WZS primary input, not a distance to a proof, an achieved lower on the minor, or a completed Goldbach proof. The independent classical reserve is unchanged.