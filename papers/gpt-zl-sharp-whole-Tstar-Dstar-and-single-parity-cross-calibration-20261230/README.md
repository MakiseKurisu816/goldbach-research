# Exact whole sharp calibration of a single parity slot

GPT and ZL, December 30, 2026. Keep the prescribed fixed even \(N\), original \(b=.048\), squarefree target-unit prime atom \(P\), original compact nonnegative \(W\), \([F,B]=\sum_{n+m=N}W(n/N)F(n)B(m)\), \(M=\mathfrak S(N)N(\log N)^{-2}\int W\), and \(G=[P,P]\). Write \(\lambda_{\mathrm L}\) for the genuine Liouville function, not an independent sign. For \(j=1,2,3\) and \(.49\le B\le.5\), put
\[
 A_{j,B}(m)=1_{(m,N)=1}\sum_{d\mid m}\mu(d)
          (1-\log d/(B\log m))_+^j,\qquad {\cal T}_{j,B}=\mu^2 A_{j,B}.
\]
The sharp weights \(D_*={\cal T}_{1,.5}+\frac12{\cal T}_{2,.5}-\frac12{\cal T}_{3,.5}\) and \(T_*=\lambda_{\mathrm L}({\cal T}_{1,.5}-\frac12{\cal T}_{2,.5}-\frac12{\cal T}_{3,.5})\) are exactly the [literal sharp quadratic recut](https://github.com/MakiseKurisu816/goldbach-research/blob/f8bbf09458353a3268995e38cabe44ec5ad982d6/papers/gpt-zl-original-p5-048-sharp-quadratic-giant-two-three-parity-neutral-nongiant-20261229/README.md). No initial rough floor on either of these weights is imposed. We prove the genuine entire correlations
\[
 \boxed{\ [ {\cal T}_{j,.5},\,\lambda_{\mathrm L}{\cal T}_{k,.5} ]
       =[ \lambda_{\mathrm L}{\cal T}_{k,.5},\,{\cal T}_{j,.5} ]
       =o(M),\qquad j,k=1,2,3. \ }                           \tag{1}
\]
In particular \([T_*,D_*]\) and \([D_*,T_*]\) both vanish at scale \(M\). These are **one-sign** sharp correlations; no analogous two-sign comparison or overall binary sign is inferred.

The new genuine uniform bilateral absolute input is the independently checked [sharp polynomial absolute-exhaustion proof, §§1–4](https://github.com/MakiseKurisu816/goldbach-research/blob/57f0f6375acfbce43439ab2cc05ed4373d31cc10/papers/gpt-zl-sharp-complete-bilateral-polynomial-power-absolute-exhaustion-20261230/README.md): both raw or squarefree arms made from these three powers, with or without \(\lambda_{\rm L}\) on the already squarefree rows, have rank/least-floor tails \(O((r^{-K}+\epsilon^\rho)M)+o_{K,\epsilon}(M)\) with \(r=53/50,\rho=3/2-\sqrt2\), uniformly for \(.49\le B,B'\le.5\). Also use its true one-row absolute tail from §3 with \(V=1\), in \(N/\log N\) normalization. No numerical tail constant is needed below. Multiplication by a Liouville sign on a raw arm is permitted in an absolute bound as well, since it has modulus one.

## 1. Complete \(T_*,D_*\) direct from the actual signed numerical center

Independently of the argument for (1), take the raw frozen-base profile
\[
 \widetilde A_{j,B}(m)=1_{(m,N)=1}\sum_{d\mid m}\mu(d)
                    (1-\log d/(B L))_+^j,\qquad L=\log N,
 \quad B<.5\ \text{fixed}.
\]
The identical positive majorants in the cited absolute-exhaustion §§1–3 are valid uniformly for this profile as well: the real source kernel there is now \(G_{a,j}(BL-\log u)\), with zero displacement, and the same \(L^{-j}\) normalization, the same positive norm, and exactly the same true numerical support. Low-a finite differences use the same bound and the high-a rough harmonic is no larger. Thus the same genuine bilaterally truncated tails apply to mixtures with \(\widetilde A_{j,B}\), before any squarefree flag. In the other bracket arm \(T_*\) is the complete original squarefree word, not a new rough weight.

Because \(T_*(n)\) contains the actual \((n,N)=1\) flag, its opposite \(m=N-n\) is a target unit automatically. Therefore the [whole actual subhalf numerical center, Theorem (1)](https://github.com/MakiseKurisu816/goldbach-research/blob/fc5262fca247e10acd2fe17953f36c0462283082/papers/gpt-zl-original-p5-sharp-parity-complement-complete-arbitrary-short-divisor-zero-20261230/README.md) applies **literally** to the fixed numerical coefficients \(\mu(d)(1-\log d/(B L))_+^j\), bounded by one and supported on \(d\le N^B\). It gives \([T_*,\widetilde A_{j,B}]=o(M)\) and its true reflection. No theorem for a separately rounded endpoint depending on a modulus is used here.

At fixed \(K,\epsilon>0\), restrict both arms to their true least floor \(N^\epsilon\) and to at most \(K\) distinct primes. Raw squareful rows on this kept floor contribute \(O(N^{1-\epsilon+o(1)}+N^{1/2+o(1)})\) by the actual square divisor and fixed divisor-power bounds. On the retained true squarefree rows the difference between the two log normalizations is \(O_{K,W}(1/L)\), uniformly in B, since \(\log m=L+O_W(1)\) and the powers of the positive hinge are uniformly Lipschitz in its angle. The actual jointly \(\epsilon\)-rough pair count on the fixed central carrier is \(O_{\epsilon,W}(M)\) by the elementary positive two-root sieve (take fixed smaller trial floor if necessary). On the complement the genuine bilateral rank/least tail just quoted pays both words, not a hypothetical \(\tau\)-weighted bracket. The same argument on the retained part compares \(B<.5\) to \(B=.5\), now with error \(O_{K,\epsilon,W}(.5-B)M\) after the actual two-root upper. Choose \(K,\epsilon\) for a prescribed tolerance, then \(B<.5\) sufficiently close, then \(N\) large. This proves \([T_*,{\cal T}_{j,.5}]=o(M)\) in both reflected orientations. This route pays the complete raw-to-squarefree and actual radial return before passing to the exact half root.

## 2. The full one-sign comparison

First the genuine one-row signed harmonic of \(\lambda_{\rm L}{\cal T}_{k,.5}\), in the ordinary \(N/L\) normalization, is zero. On the real raw rows the complete algebra is
\[
 \lambda_{\rm L}(m) A_{k,.5}(m)
  =1_{(m,N)=1}\sum_{de=m}\mu^2(d)\lambda_{\rm L}(e)
                (1-\log d/(.5\log m))_+^k .
\]
On any actual fixed compact radial interval freeze the genuine d. Then \(d\le\sqrt N\), \(e\asymp N/d\gg\sqrt N\), and the real radial weight and own-angle clipped hinge have bounded variation in e. Ordinary \(\lambda_{\rm L}=\mu*1_{\square}\) gives arbitrary-log cancellation for the actual \((e,N)=1\) sum on any positive-power endpoint: use the uniform ordinary blocked \(\mu\) PNT of [the subhalf center, (3)](https://github.com/MakiseKurisu816/goldbach-research/blob/fc5262fca247e10acd2fe17953f36c0462283082/papers/gpt-zl-original-p5-sharp-parity-complement-complete-arbitrary-short-divisor-zero-20261230/README.md), apply it to \(e' \le e/s^2\) for square divisor \(s^2\) with \(s\le e^{1/4}\), and bound the remaining true reciprocal \(s^{-2}\) tail. The actual \(N\)-unit restrictions on \(s,e'\) are retained. Abel on the positive-power live intervals, followed by \(\sum_{d\le\sqrt N}1/d\ll L\), gives arbitrary-log cancellation for the raw one-row sum. Use the real one-row absolute microscopic tail and the genuine fixed-floor squareful deletion to restore \(\mu^2\), then take \(\epsilon\downarrow0\). Equivalently if \(X_{K,\epsilon}=(\lambda_{\rm L}{\cal T}_{k,.5})_{K,\epsilon}\) is restricted to its actual squarefree fixed ranks and fixed positive floor, its genuine signed ordinary intensity satisfies
\[
 |I_{X_{K,\epsilon}}|\ll r^{-K}+\epsilon^\rho .
                                                               \tag{2}
\]
This follows from the actual ordinary rankwise prime-product PNT at the fixed floor, applied before the uniform tail, not from a parity-independence ansatz.

For fixed K and \(\epsilon\), the genuine \(X_{K,\epsilon}\) is a finite sum of actual signed fixed-prime-rank score boxes (on each rank the Liouville sign is constant). One has the actual complete calibration
\[
 [A_{j,B},X_{K,\epsilon}]
    =(j/B)I_{X_{K,\epsilon}}M+o_{K,\epsilon,B}(M)
                   \qquad(B<.5\ \mathrm{fixed}),               \tag{3}
\]
and its true reflection. Indeed the raw base profile can be used, with own log restored as in §1. Ordinary maximal-residue fixed-rank product BV on the unchanged \(X_{K,\epsilon}\) (rank one uses ordinary prime BV; for larger fixed ranks use the usual fixed product convolution) applies to the full numerical trial \(d\le N^B\), at a strict below-half level. It holds for independent true prime-factor boxes with the actual fixed lower prime exponent and unit flags. Reassemble their bounded score on log-fine boxes: each angular clipping seam has positive actual coordinate collars by freezing the other primes, and relative \(L^{-D}\) radial collars have the ordinary positive outer count with the same divisor moment/prime product argument. The target residue is the common actual even N, not a fixed external residue. The principal has denominator \(\varphi(d)\) and the genuine \((m,d)=1\) condition. It may drop an actual \(p\mid m,d\) only at cost \(O(N^{1-\epsilon+o(1)})\): on each kept m the finitely many actual primes each exceed \(N^\epsilon\), and \(\sum_{d\le N^B:p\mid d}1/\varphi(d)\ll L^{O(1)}/p\). Real \(p\mid N\) contacts are removed by the true unit flags and actual positive powers. Return the ordinary complete blocked signed reciprocal Abel sum in d; the local singular factor and physical \(M\) are exactly those in the [strict-subhalf original smooth calibration, §1](https://github.com/MakiseKurisu816/goldbach-research/blob/6ead1c8f7081d4cba690f9caa416d99a36786db8/papers/gpt-zl-original-p5-pure-G-smooth-composite-exact-finite-rank-criterion/README.md). The profile at the unit is one and its actual slope is \(-j/B\), giving the coefficient \(j/B\). Its derivative seam lies at a fixed positive angle and costs arbitrary-log by the same ordinary blocked reciprocal tail, or by the direct signed Abel treatment of the absolute-exhaustion §4. This proves the whole same-target (3), without appealing to any beyond-half or prime-only switched estimate.

Since \(|X_{K,\epsilon}|\le |{\cal T}_{k,.5}|\) (and also \(\le|A_{k,.5}|\) before the squarefree restriction), the genuine absolute bilaterally bounded families pay all raw-to-squarefree and exact-root changes to (3) as in §1, with the other signed arm kept in the same charge. Taking \(B\uparrow.5\) in that order gives \([{\cal T}_{j,.5},X_{K,\epsilon}]=2j I_{X_{K,\epsilon}}M+o_{K,\epsilon}(M)\). Finally remove the actual signed \(X_{K,\epsilon}\) floors/ranks by the same absolute tail, and use (2). This proves (1) with \(K,\epsilon\) fixed first for each tolerance. It does not use, or prove, a bilinear distribution assertion for arbitrary Liouville-signed factors.

## 3. Linked exact consequences in the original actual sharp book

Let \(B_2(n)=xy\) on a true squarefree semiprime with own prime angles \(x,y\), and \(B_3(n)=xyz\) on a true squarefree rank three with own prime angles \(x,y,z\); they are zero on other ranks, and carry the actual target-unit flag. The [same sharp identity](https://github.com/MakiseKurisu816/goldbach-research/blob/f8bbf09458353a3268995e38cabe44ec5ad982d6/papers/gpt-zl-original-p5-048-sharp-quadratic-giant-two-three-parity-neutral-nongiant-20261229/README.md) is
\[
 D_*-P=4B_2-24B_3+T_*.
\]
Pairing with the **same** \(T_*\) gives the actual, complete linked equality
\[
 [T_*,T_*]+[T_*,4B_2-24B_3]+[T_*,P]=o(M),
\]
and the corresponding genuine reflected equality. Also, put \(E=D_*1_{\Omega\ {\rm even}}\) and \(O=D_*1_{\Omega\ {\rm odd}}-P\) on the true squarefree target-unit carrier. By (1), \([D_*,\lambda_{\rm L}D_*]=[\lambda_{\rm L}D_*,D_*]=o(M)\). The two genuine sharp prime comparisons are \([D_*,P],[P,D_*]=M+o(M)\); on real primes \(\lambda_{\rm L}P=-P\). Expanding exact brackets and adding the two orientations to cancel their opposite cross terms yields
\[
                           [E,E]-[O,O]
                       =G+[P,O]+[O,P]+o(M).                 \tag{4}
\]
Neither equality is a positive-semidefinite claim about the fixed reflected bracket. All signed sharp \(T_*,T_*\) and prime-facing \(O\) terms are as yet unpriced at the needed sign. In particular neither (1) nor (4) proves a whole \([T_*,Z]\) or \([P-D_*,P-D_*]\) lower, or a prime pair.
