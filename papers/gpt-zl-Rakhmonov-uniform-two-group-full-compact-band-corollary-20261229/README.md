# Two true prime factors: the compact source band for the moving-target two-group estimate

GPT and ZL, December 29, 2026. Research note, independently cross-checked. Keep the two original prime intervals \(I_1,I_2\), actual fixed even \(N\), compact-relative hypotheses of [Rakhmonov, arXiv:2612.33502v1, Theorem 1](https://arxiv.org/html/2612.33502v1), and actual squarefree target-unit moduli \(qr\). This is a parameter corollary of [the separate-determinant-extrema estimate](https://github.com/MakiseKurisu816/goldbach-research/blob/3a2c83f01d49fd4633f685e745ec59e3d395157d/papers/gpt-zl-Rakhmonov-uniform-two-group-separate-determinant-extrema-0583266-20261229/README.md), not a claim for arbitrary weights on \(qr\) or for a single prime.

Fix a compact band \(\mathcal C\subset(1/4,1/2)\), and put \(M=N^\alpha,\ K=N^{1-\alpha}\), with \(\alpha\in\mathcal C\). For fixed sufficiently small \(\epsilon,\eta>0\), let
\[
 b_*(\alpha)=\min\{1/6,\,1-2\alpha\},\qquad
 Q'\le N^{b_*(\alpha)-\epsilon},\qquad R'\le M N^{-\eta}.
\]
For all separately bounded arrays \(\lambda_q,\nu_r\) on these true dyads, the entire empirical difference
\[
\sum_{\substack{q\sim Q',\,r\sim R'\\\mu^2(qr)=1,\ (qr,N)=1}}\!
 \lambda_q\nu_r
 \left\{\sum_{\substack{p_1\in I_1,\,p_2\in I_2\\p_1p_2\equiv N\bmod qr}}1
 -\frac{1}{\varphi(qr)}
  \sum_{\substack{p_1\in I_1,\,p_2\in I_2\\(p_1p_2,qr)=1}}1\right\}
 \ll_A N(\log N)^{-A}
\]
holds uniformly on the compact band, for every fixed \(A>0\). The first interval has width at most \(M/4\), and the product upper stays strictly below \(N\) under the same fixed compact margins as in the primary theorem. The corresponding sufficient profile for the product of the two available caps is
\[
 \alpha+b_*(\alpha)=\min\{\alpha+1/6,\,1-\alpha\},
\]
before the fixed reserves. The actual individual group caps, not only their product, are required.

## Verification of the expanded range

Write \(q_0=\log_N Q'\), \(r_0=\log_N R'\), \(k_0=1-\alpha\). For the two nonzero terms in the separate-determinant-extrema estimate (10), the eighth-power exponent walls are
\[
 6q_0<1,\qquad
 4q_0+r_0+\tfrac12-\alpha-2k_0
       +2\vartheta(k_0-q_0-r_0)<0,\qquad \vartheta=7/64 .
\]
Here \(q_0+r_0\le k_0-\epsilon-\eta\), so this is the correct sign of the exceptional term. The second wall increases in both \(q_0,r_0\); setting \(r_0=\alpha\) gives the sufficient third cap
\[
 B_3(\alpha)=
 \frac{3/2-2\vartheta-(2-4\vartheta)\alpha}{4-2\vartheta}.
\]
It equals \(1/6=1-2\alpha\) at \(\alpha=5/12\). Its slope is strictly between \(-2\) and \(0\), so it lies above the minimum of the other two caps everywhere: to the left compare with \(1/6\), and to the right with \(1-2\alpha\). Thus choosing \(q_0\le b_*(\alpha)-\epsilon\) saves \(6\epsilon\) and \((4-2\vartheta)\epsilon\) in the two walls respectively.

The elementary removal, empirical Barban–Davenport–Halberstam estimates, rational determinant zero and cross errors retain their actual supports: each group is strictly below \(M\) and \(Q'R'< K\) with fixed reserves. If \(Q'R'\le M\), the ordinary distribution step in [the primary §§3.1–3.2](https://arxiv.org/html/2612.33502v1#S3) pays the box. Otherwise \(R'>M/Q'\), hence \(R'>N^{\alpha-q_0}\) with exponent at least \(1/12\); this keeps the actual completing dyads of the spectral proof larger than the corresponding subpower integrality floor. The true dual length in its §2 is at most \(A_0^3 M/R'\) up to the original arbitrarily small powers, and consequently below \(N^{4q_0+\mathrm{soft}}\le N^{2/3+\mathrm{soft}}\); equal indices of size at least \(N\) cannot occur. Its product-length bound and Cauchy multiplicity both use only \(Q'R'/K\) with fixed slack. The \(j=0,\ \Delta\ne0\) return has relative exponent
\[
 r_0/2+3q_0/4-\alpha/4-k_0/2
 \le 3(\alpha+q_0)/4-1/2\le-1/16 .
\]

The only inherited division needing adjustment is \(\ell=0\) in [Rakhmonov §3.3](https://arxiv.org/html/2612.33502v1#S3.SS3). For \(R'\le M^{1/2}\) use its first, trivial branch *before* imposing the paper's old global cap: the relative bound is \(N^{-1/2+o(1)}Q'R'\), with exponent at most \(-1/2+1/6+1/4=-1/12\). For \(R'>M^{1/2}\) use the second, prime-modulus completion branch: the relative bound is \((Q'^2R'/(KM^{1/2}))^{1/2}N^{o(1)}\). Its squared exponent is at most \(2q_0+(3/2)\alpha-1\), which is \(\le-1/24\) by \(q_0\le1/6\) for \(\alpha\le5/12\), and by \(q_0\le1-2\alpha\) for \(\alpha\ge5/12\). The prime inverse and exclusion of \(p_1\mid hN\) in this branch still hold because the same \(q_0+r_0<k_0\) gives \(H_g\ll Q'N^{-c}\), and the literal \(p_1\) is a target unit at scale \(M\).

Choose all inherited smooth projection powers and spectral heights after these strict margins. This proves the genuine two-group return on every actual dyad, uniformly on \(\mathcal C\). In particular any fixed closed source subband of \([1/3,1/2)\) is available with the displayed group profile. A finite cover by fixed compact-relative prime boxes and partial summation of bounded smooth radial weights retain the estimate; a particular sieve application still has to realize its two weighted groups and its empirical main on the actual support. No whole binary-prime correlation or original signed raw-square bound follows from the corollary.