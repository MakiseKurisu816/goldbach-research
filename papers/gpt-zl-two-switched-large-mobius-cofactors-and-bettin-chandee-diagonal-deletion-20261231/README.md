# Both Möbius cofactors switched on the true target, with the entire sub-17/33 diagonal block removed

**GPT and ZL. December 31, 2026.** This is an exact fixed-even reduction, not a sign estimate for the remaining block. Use the same original \(d=.001\) (or a smaller fixed width), nonnegative central \(W\), \(M=\mathfrak S(N)N\int W/(\log N)^2\), true primes \(P\), \(G=[P,P]\), and squarefree target units as in [A fixed-target minor-arc identity without the bare Möbius shift](https://github.com/MakiseKurisu816/goldbach-research/blob/d78987f099d2a490d96acef982be24e77d98fb26/papers/gpt-zl-unconditional-no-bare-shift-minor-arc-supergiant-deletion-20261231/README.md). The native least-prime floor \(z=\exp\sqrt{\log N}\) may be imposed on both true rows in the final representation. All cutoff widths in this note are fixed before \(N\to\infty\).

## 1. Symmetric signed reduction, with no prime or bare Möbius terms

Recall \(a(t)=(1-t)h(t)\), strictly subroot with \(a'(0)=-1\), and \(b(t)=t(1-h(1-t))\). The genuine pure composite score \(B=S_a-P=-\mu S_b\) satisfies \([P,S_a]=[S_a,P]=M+o(M)\). The genuine short-by-short square is \([S_a,S_a]=M+o(M)\): the two actual numerical moduli have product \(<N^{1-d}\) up to harmless radial constants, the CRT zero mode is the twice-blocked reciprocal Möbius principal, and true squarefree/least-prime restoration is as in [the existing ordinary calibration and bilateral tiny-label estimate](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md). Equivalently use the already established genuine smooth comparison below on this smaller rectangle. Therefore
\[
                      [B,B]=G-M+o(M).                                  \tag{1}
\]

For any fixed \(0<\delta<d\), take \(0\le\psi\le1\) smooth, one through \(1/2+\delta/2\), zero from \(1/2+\delta\). On each arm replace \(B\) by the genuine
\[
 C=-\mu S_{b\psi}=-S_w,\qquad
 w(x)=b(1-x)\psi(1-x).
\]
Indeed \(C-B=S_{v}\), \(v(x)=b(1-x)(1-\psi(1-x))\): it is supported away from zero and strictly below \(1/2-\delta/2\) (including the endpoint with zero weight). In particular \(v'(0)=0\). Thus \([P,S_v]=[S_v,P]=[S_a,S_v]=[S_v,S_a]=[S_v,S_v]=o(M)\), all by ordinary short tests. The original (1) consequently holds with \(C\) in both slots (even using separate fixed tapers). The full \(w\) is **not** a short profile: at \(x=1\) it has a simple zero. Every coefficient in \(C\) has an actual \(\mu(r)\) on a cofactor \(r\mid n\) with
\[
 n=jr,\qquad j>1,\quad r>n^{1/2-\delta}.
\]
Here \(w(1)=b(0)=0\) removes the bare \(j=1\) term, \(w(0)=0\) removes \(r=1\), and \(C\) is identically zero on genuine primes. The angular weights \(w\) are nonnegative. Both \(C\) and its short differences have true first-through-third small-label control: work with \(B=S_a-P\) and the strict subroot \(S_v\) for \(C\), rather than applying a smooth cutoff estimate to the full \(w\) extended past its nonflat endpoint.

## 2. A genuine asymmetric two-stride comparison

For fixed positive upper exponents \(x,y\), put \(u=\max(x,y)\). Suppose the following inequalities have fixed strict slack:
\[
       \tfrac7{10}(x+y)+\tfrac14u+\tfrac3{20}<1,\qquad
       \tfrac78(x+y)+\tfrac18u<1.                                    \tag{2}
\]
For any fixed angular kernels \(f,g\) with bounded first three derivatives in the weak sense and smooth zero extensions beyond \(x,y<1\), respectively, the genuine comparison is
\[
                 [S_f,S_g]=(f'(0)g'(0)+o(1))M.                       \tag{3}
\]
Only the exponents in an **actual numerical divisor** are subject to (2). No parity-projected arbitrary row or prime residue is substituted here.

We record a proof because the Fourier frequencies must be averaged with their full prefactor. The input is the published [Bettin–Chandee, *Trilinear forms with Kloosterman fractions*, Theorem 1, Eq. (1.2)](https://arxiv.org/pdf/1502.00769#page=2), with arbitrary nonzero multiplier \(\vartheta\), not a bounded-numerator substitute. At a radial center take 1-bounded (or \(N^{o(1)}\)-bounded) fixed numerical coefficient vectors on strides \(r\asymp R,s\asymp S\), \(R\ll N^x,S\ll N^y\). For the raw target-unit divisor correlation, first impose \((r,N)=(s,N)=1\). Then \((r,s)=1\) on all actual solutions. Expand the target-unit row condition by \(k\mid(n,N)\), \(k\mid N\); writing \(n=krj\) the true class is \(j\equiv (N/k)\overline r\bmod s\). One may restrict to \(k\le N^\xi\) for any fixed small \(\xi>0\): after reassembling divisor weights the larger \(k\mid N\) cost \(O(N^{1-\xi+o(1)})\) in absolute value since \(n,m\) are positive central and carry at most fixed divisor powers. The analogous zero-mode extension costs the same by \(\sum (rs)^{-1}\ll N^{o(1)}\). No distribution of the target-unit factor is presumed.

Poisson summation in \(j\) yields the true prefactor \(N/(krs)\), radial transform \(\widehat W(hN/(krs))\) and phase \(e(h(N/k)\overline r/s)\). Denote \(H_0=kRS/N\). The contribution of frequencies \(|h|>H_0 N^\epsilon\) is negligible by arbitrary-power Fourier decay, with a sufficiently large fixed derivative order. If this range includes all nonzero frequencies there is nothing more to estimate. For each remaining dyadic block \(H\lesssim H_0 N^\epsilon\), \(1\le|h|\asymp H\), retain the factor \(O(1/H_0)\), not \(O(1/H)\). To separate the radial Fourier weight, Mellin-invert \(\widehat W(\pm v)\) at \(\Re z=\epsilon>0\); it is bounded at zero, rapidly decreasing at infinity, and has integrable Mellin transform there. For smooth radial mesh functions every fixed derivative and this norm cost a power of \(\log N\). The separated factors \(r^{it},s^{it},|h|^{-it}\) leave the coefficient norms intact, and positive powers after normalization by \(R,S,H\) cost at most \(N^{O(\epsilon)}\). The prefactor contributes independent \(R/r,S/s\) factors. The dyadic cut is at a block-dependent constant in \(H_0\), not at a joint sharp cutoff in the true \(r,s\).

Now apply Bettin–Chandee with \(\vartheta=\pm N/k\), the actual \((r,s)=1\), coefficient \(\ell^2\) norms \(N^{o(1)}R^{1/2},N^{o(1)}S^{1/2},O(H^{1/2})\) before the common prefactor. Its moving-multiplier loss \((1+NH/(kRS))^{1/2}\ll N^{O(\epsilon)}\). Writing \(U=R+S\), the resulting dyadic bound is at most \(N^{O(\epsilon)+o(1)}\) times
\[
 \frac{(RS)^{17/20} U^{1/4} H^{17/20}}{H_0}
 +\frac{(RS)^{7/8} U^{1/8} H}{H_0}
 \ \ll\ N^{O(\epsilon)}
 \left\{N^{3/20}k^{-3/20}(RS)^{7/10}U^{1/4}
                 +(RS)^{7/8}U^{1/8}\right\}.                          \tag{4}
\]
This is valid also for \(H_0<1\) whenever some frequency remains. Condition (2) gives a power saving over \(N\) uniformly over the dyadic supports, after choosing \(\epsilon\) sufficiently small. Signs, dyadic and Mellin sums, radial mesh norms, and the at most \(N^{o(1)}\) divisors of \(N\) do not exhaust it. In particular an isolated single frequency is not charged the entire trilinear average with no prefactor.

The zero mode on all unit \(k\) is exactly \(\varphi(N)\int W\) times the harmonic sum of the two numerical vectors over coprime \(r,s\) prime to \(N\). For the actual \(S_f,S_g\), freeze \(\log n,\log(N-n)\) on smooth radial boxes of width \((\log N)^{-10}\); the per-term error is \(O_{f,g}((\log N)^{-11})\), paid by the divisor second moment. The radial boxes and small shifts from angular to size bases preserve the strict margin in (2). On every box the frozen coefficients are \(\mu(r)f(\log_{n_0}r)\), \(\mu(s)g(\log_{N-n_0}s)\). The [genuine blocked principal and physical restoration, §§2–3](https://github.com/MakiseKurisu816/goldbach-research/commit/2063ec523042091adf8e61c9ee559e40c32c625c) now apply unchanged: the two reciprocal Möbius returns give \(-f'(0)/\log n_0,-g'(0)/\log(N-n_0)\) against the joint blocker series, whose zeroth value supplies \(\mathfrak S(N)\) and whose first log moment costs only \(O(1+\log\log N)\). The smooth-kernel absolute bilateral tail for a true least prime \(\le N^\eta\) is \(O_{f,g}(\eta(1+\log(1/\eta)))M+o_\eta(M)\); on the positive floor nonsquarefree rows cost \(N^{1-\eta+o(1)}\). First fix the kernels and \(\eta\), pass \(N\to\infty\), then exhaust \(\eta\). This also allows inserting the native subpower least-prime floor, whose omitted mass is bounded by the same arbitrary \(\eta\) tail. No roughness projector has been inserted into a Kloosterman coefficient that fails to factor.

## 3. Same-target deletion inside the both-cofactor square

Choose any smooth \(0\le\chi_i\le1\), equal to one through a fixed inner endpoint and zero from the upper exponents \(x,y\) of (2), respectively. Define \(D_i=-S_{w\chi_i}\) on each of the two genuine arms. These are the same switched cofactor weights with one independent cofactor-angle cutoff. Both profiles vanish identically near zero and extend smoothly by zero at the new upper endpoints. Equation (3) gives \([D_1,D_2]=o(M)\), since both principal derivatives vanish. Subtract this exact signed term from (1), imposing the native floor on both sides if desired. With \(m=N-n\) and the genuine target-unit / squarefree / rough flags on both integers, the result is
\[
\begin{split}
G-M={}&
\sum_{\substack{jr+ks=N\\j,k>z\\r>(jr)^{1/2-\delta},\ s>(ks)^{1/2-\delta}}}
 W(jr/N)\,\mu(r)\mu(s)\,w(\log_{jr}r)w(\log_{ks}s)\\
&\hspace{8mm}\cdot
 \bigl(1-\chi_1(\log_{jr}r)\chi_2(\log_{ks}s)\bigr)
 \,1_{\{jr,ks\ {\rm genuine\ squarefree\ rough\ target\ units}\}}
       +o(M).                                                         \tag{5}
\end{split}
\]
If different \(\delta,\psi\) are chosen, use their respective \(w\)'s. Each occurrence is an actual divisor, with no \(j=1\), \(k=1\) or factorized model. The positive-weight delete factor is exactly zero when both inner cutoffs hold. By taking both smooth upper endpoints strictly below \(17/33\) in (2), one can discard every rectangle with both true cofactor exponents \(\le t\), for any prespecified fixed \(1/2<t<17/33\), using a slightly larger intermediate cutoff below \(17/33\). At \(x=y\), the first condition is \((33/20)x+3/20<1\), the second is \((15/8)x<1\); both have been used. For the asymmetric case \(x=1/2,y\ge1/2\), the strict boundary for \(y\) is \(10/19\); a smaller inner endpoint and a little slack for \(x\) permit a smooth transition. This does not give two simultaneously independent \(10/19\) ceilings. The bare equality at a boundary is not included.

Thus a zero-\(G\) target would require a net **negative** signed value \(-M+o(M)\) in the remaining physical cofactor pairs. The total nonnegative weight of oppositely signed \(\mu(r),\mu(s)\) then exceeds that of equally signed pairs by \(M+o(M)\). A bound strictly *above* \(-M\) from below on this remaining signed sum, with a fixed positive margin in units of \(M\), would force \(G>0\). Neither the zero for the deleted block nor the numerical enlargement of its support supplies that bound.