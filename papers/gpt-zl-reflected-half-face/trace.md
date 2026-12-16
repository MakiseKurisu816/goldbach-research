# Two-cusp trace normalizations for the reflected estimates

**GPT and ZL. STN.** This appendix supplies all common spectral facts used by the reflected trilinear estimates. No unpublished fourth-moment inequality is needed. Write $z\ge3$ for the odd integer level, not a prime, and use the trivial character. All lengths and the indices being tested are bounded by powers of the large parameter $X$; $X^{o(1)}$ allows every fixed positive power with its own implied constant. We include old forms throughout.

## 1. Cusps, measures and heights

Use the Whittaker normalizations in [Drappeau, §§4.1.2–4.1.3, (4.7)–(4.19)](https://arxiv.org/pdf/1504.05549#page=11), weight parameter zero. Put $c_{\pi,\mathfrak a}(n)=\sqrt{|n|}\rho_{\pi,\mathfrak a}(n)$, with positive integers only on the holomorphic spectrum. Take the Maaß measure $d\omega_\pi=1/\cosh(\pi t_\pi)$ on the discrete basis, the Eisenstein measure $dt/(4\pi\cosh(\pi t))$ summed over singular cusps, and weight $\Gamma(k)$ on a weight-$k$ holomorphic orthonormal basis. The Fourier coefficients and these measures are paired; no change from Whittaker coefficients to coefficients of $\sqrt y K_{it}(2\pi |n|y)$ is made without changing the constants.

Take scalings $1$ at infinity and $W_z=\left(\begin{smallmatrix}0&-1/\sqrt z\\\sqrt z&0\end{smallmatrix}\right)$ at zero. Put $S(a,b;c)=\sum_{x\bmod c}^* e((ax+b\bar x)/c)$, $e(v)=\exp(2\pi i v)$. Then exactly
$$
 \mathcal C(\infty,0)=\{c\sqrt z:c\ge1,\ (c,z)=1\},\qquad
 S_{\infty,0}(a,b;c\sqrt z)=S(a\bar z,b;c).                         \tag{1}
$$
Indeed multiplying $\left(\begin{smallmatrix}u&v\\ wz&c\end{smallmatrix}\right)$ by $W_z$ gives first column $(v\sqrt z,c\sqrt z)^t$ and lower right entry $-w\sqrt z$, with $-vwz\equiv1\bmod c$. The allowed $v\bmod c$ are precisely the units, one orbit per $v$, by left and right translations; the two classical placements of $\bar z$ agree by a change of variable. Thus no extra rational phase survives. Equivalently, the $s=1$ matrix for cusp 1 in Drappeau Lemma 4.3 equals the unit translation times $W_z$ followed by translation by $1/z$, accounting for its different phase.

Drappeau Lemma 4.5 gives the spectral decomposition of
$$
 \sum_{(c,z)=1}\frac{S(m\bar z,\pm n;c)}{c\sqrt z}
       \Phi\!\left(\frac{4\pi\sqrt{mn}}{c\sqrt z}\right)
$$
for $m,n>0$. The coefficient products are between $c_{\pi,\infty}(m)$ and $c_{\pi,0}(\pm n)$, with conjugation on one leg, with the transforms (4.9)–(4.11); holomorphic terms occur only for the plus sign. Simultaneous sign reversal conjugates the geometric Kloosterman sum. The entire argument permits conjugating the corresponding coefficient identities.

Drappeau Proposition 4.7 (4.23)–(4.25) at either cusp gives, on each of the three spectra, for $T\ge2$ and $D\ge1/2$,
$$
 \int_{\mathrm{height}\le T}
    \left|\sum_{D<n\le2D}b_n c_{\pi,\mathfrak a}(\pm n)\right|^2d\omega_\pi
 \ll_\epsilon (T^2+D^{1+\epsilon}/z)\sum_n|b_n|^2 .                  \tag{2}
$$
Here height is $|t_\pi|$ or $k$. This also permits the singleton $1$ by $D=3/4$. A change from the scaling for cusp 1 to the Fricke scaling only changes individual coefficients by unit phases. Fricke acts unitarily at fixed level and preserves the entire discrete spectral square on each eigenspace, not necessarily each old form separately.

For a smooth test at argument $\asymp 1/Z$ with bounded scaled derivatives, the ordinary transforms are $O(X^{o(1)})$ at polynomial heights, the exceptional ones $O(X^{o(1)}(1+Z^{7/32}))$. These follow, allowing fixed rescalings, from [Lichtman, §8, (8.9) and Lemma 8.3](https://arxiv.org/pdf/2309.08522#page=34) or Drappeau Lemma 4.4: the exceptional parameters satisfy $|\Im t_\pi|\le7/64$. For a real or holomorphic height dyad $T$ above 2 one can insert any fixed power of $(1+Z^{-2})/T^2$ in the ordinary bound: transfer $(x\partial_x)^2+x^2$ for J and $(x\partial_x)^2-x^2$ for K to the compactly supported test against $dx/x$, using the Bessel equation and the same transform bound on the differentiated test. Thus if $Z^{-1}\ll X^{2\epsilon}$ and the two norm factors cost $T^b X^{o(1)}$ including any fixed power $b$, the heights beyond $X^{3\epsilon}$ cost no more than the low range, by taking sufficiently many repetitions. The argument uses smooth dyadic tests with arbitrarily many fixed derivatives available. For weights depending smoothly on the two scaled coefficient indices, perform Fourier inversion in their logarithms holding the scaled Bessel argument fixed. Integration by parts yields summable transform seminorms, also after inserting any prescribed polynomial powers of the Fourier parameters. A separate non-smooth phase belongs in the pertinent coefficient, not the test.

## 2. A level-sensitive singleton

Let $a\ge1$ be coprime to $z$, $e\mid z^\infty$, $n=ae$. For Maaß forms, at either cusp and either sign,
$$
 \int_{|t_\pi|\le T}|c_{\pi,\mathfrak a}(\pm n)|^2d\omega_\pi
       \ll X^{o(1)}\left(T^2+\frac{e\sqrt a}{z}\right).              \tag{3}
$$
Use reflection and Fricke on whole squares to work at infinity on the positive sign. In [Humphries, Theorem 2.2 and Lemmas 6.1–6.2](https://arxiv.org/pdf/1609.06740#page=6), take weight zero and the two arguments equal to $n$. Multiply the pre-Kuznetsov identity by $\pi^2 r/|\Gamma(1-ir)|^2$ and integrate $0<r<T$. The spectral weight, up to absolute constants, becomes $h_{0,T}(t)/\cosh(\pi t)$, where
$$
 h_{0,T}(t)=\cosh(\pi t)\int_0^T
       \frac{\sinh(\pi r)}{\cosh\pi(r-t)\cosh\pi(r+t)}\,dr .
$$
It is nonnegative and bounded below by an absolute positive constant for $|t|\le T$ on the real spectrum, and also on the exceptional segment $|\Im t|\le7/64$ by restricting $1/2\le r\le1$. Drop the positive continuous spectrum. The diagonal is $O(T^2)$. Lemma 6.2 bounds the integrated geometric transform at $x$ by $O(\sqrt x)$ for $x\ge1$ and $O(x(1+\log(1/x)))$ below 1, uniformly in $T$. The Weil bound then gives the claimed off-diagonal term: for $c\asymp C$,
$$
 \sum_{c\asymp C,\,z\mid c} (n,c)^{1/2}
 \le \sum_{j\mid n}\sqrt j\,O(C/[z,j])
 \ll X^{o(1)} (C/z)\sqrt e ,
$$
since $(j,z)/\sqrt j\le\sqrt e$. Hence with the factor $1/c$ and the Weil factor $\tau(c)\sqrt c$ the cost per dyad up to $4\pi n$ is at most $X^{o(1)}\sqrt{ne}/z$. Larger dyads sum with geometric decay by the second geometric bound, absorbing $\tau(c)$ with a sufficiently small fixed power. This proves (3) with precisely the $T^2$ price. In particular the estimate is not the weaker ordinary singleton cost $T^2+n/z$.

## 3. Unramified multiplication and the two ordinary spectra

Choose simultaneous eigenvectors for the unramified normalized Hecke operators. At infinity, for $r>0$, $(r,z)=1$, the coefficient relation is
$$
 \lambda_\pi(r)c_{\pi,\infty}(m)=
     \sum_{d\mid (r,m)} c_{\pi,\infty}(rm/d^2).                    \tag{4}
$$
This follows on inserting the usual unramified operator $r^{-1/2}\sum_{ab=r}\sum_{h\bmod b}f((a\,\cdot+h)/b)$ in the weight-zero Fourier expansion; the same identity holds in normalized holomorphic coefficients. There is no unit requirement on $m$. The same formula holds at zero since Fricke commutes with these operators for trivial character. In fact it also follows by moving the operator across $W_z$, which normalizes the same unramified double coset. Möbius inversion gives
$$
 c_{\pi,0}(A n)=\sum_{d\mid(A,n)}\mu(d)
                  \lambda_\pi(A/d)c_{\pi,0}(n/d),\qquad(A,z)=1.      \tag{5}
$$
One may equally invert with respect to the unramified part $n_0$ of $n$ and the other factor $A(n/n_0)$. The eigenvalues are real here. Applying (4) to the opposite leg gives exactly the merged coefficient identity of [OS §4](one-smooth.md), including signed indices; this arithmetic operation is used on the Maaß spectrum.

For holomorphic and Eisenstein terms the original two legs suffice. The normalized unramified eigenvalues are bounded by $\tau(r)$, by Deligne and the unitary principal-series formula respectively. In the continuous case use a unitary spectral basis diagonalizing the unramified operators almost everywhere; see [Humphries §3.1](https://arxiv.org/pdf/1609.06740#page=7) and [Assing–Blomer–Li, discussion before (3.8)](https://arxiv.org/pdf/2005.13915#page=11). Equivalently this special case uses the following immediate bound: the $L^2$ norm through height $T$ of $\sum_{n\sim D} b_n c_{\pi,0}(\pm A n)$ is
$$
 \ll X^{o(1)}(T^2+D/z)^{1/2}\|b\|_2,\qquad (A,z)=1.               \tag{6}
$$
Indeed apply (5) and (2) to the subsampled coefficients $b_{d n'}$ for each $d\mid A$, using the multiplier bound and $\tau(A)=X^{o(1)}$. At the opposite cusp no multiplier is necessary. This accounts for the original, unmixed holomorphic and continuous terms without placing a pointwise Ramanujan assumption on Maaß forms.
