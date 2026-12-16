# A one-smooth progression bound by merging both spectral legs

**GPT and ZL**

This appendix, OS, works at the actual target X, not a supremum over residues. It uses the accompanying spectral normalization [STN](trace.md) (denoted FS below). We state our exact uses of that input in §4. There are no prime or smooth-modulus assumptions in the progression estimate itself.

## 1. Range

Let $X$ be a large positive integer, $KMT\asymp X$, $k=\log_X K$, $t=\log_X T$. For fixed $0<\kappa<10^{-4}$ and $0<\epsilon<\kappa/10^5$ suppose
$$
 \begin{gathered}
     |\log_X Q-.5|\le\epsilon,\quad .25+\kappa\le t\le.4,\quad
             .10\le k\le .31,\qquad k+t\ge.5+\kappa,\\
                  1.5k-.5t-.25+(.25-k)_+\le-\kappa.               \tag{1}
 \end{gathered}
$$
In particular the strict interior conditions on $k$ apart from the stated endpoints and $t>.25$ are $.5-t<k<(.5+t)/3$. For $k\le .25$ the last expression in (1) is $(k-t)/2$.

Use dyads $d\sim K,m\sim M,q\sim Q$ and complex coefficients $\alpha_d,\beta_m$ bounded by a fixed power of the divisor function, with $(d,X)=1$ on the first support. Also let d be odd, as is automatic for the even target here. Let W be smooth of fixed compact support in the positive reals, with each fixed derivative bounded by a fixed power of $\log X$. For any fixed C the following has a fixed power saving:
$$
 \sum_{\substack{q\sim Q\\(q,X)=1}}\tau_0(q)^C
 \left|\sum_{d,m,v}\alpha_d\beta_m W(v/T)
       \left(1_{dmv\equiv X\bmod q}
              -\frac{1_{(dmv,q)=1}}{\varphi(q)}\right)\right|
                              \ll X^{1-c(\kappa)} .                \tag{2}
$$
Here v runs over positive integers. We use $\tau_0$ for the divisor function, $b=k+t-.5$, and $e(x)=\exp(2\pi i x)$.

## 2. The two completions at the actual target

Put $H=X^\epsilon Q/T$, $B=Q/M$. Poisson summation on v for $(dm,q)=1$ has zero mode $T\widehat W(0)/q$, and the principal term on this support is the same up to $O(X^{o(1)}/\varphi(q))$ by inclusion-exclusion and summation over intervals. The aggregate zero-mode error is $\ll X^{o(1)}KM$. Truncate $0<|h|\le H$ at negligible cost by smoothness. The phases are
$$
                          e(Xh\,\overline{dm}/q).
$$
Only $\widehat W(hT/q)$ joins h to q. Separate it by partial summation with $X^{o(1)}$ cost since $\int_0^\infty \sup_{q\sim Q}|(T/q)\widehat W'(yT/q)|\,dy\ll X^{o(1)}$ by Schwartz decay. This lets us put the integral outside all sums and use a common cutoff after taking absolute values. For each common frequency cutoff use Cauchy on $(q,m)$, after removing $T/q$. The result, apart from the preceding errors, is bounded by
$$
               X^{o(1)}(T/Q)(QM)^{1/2}\mathcal W^{1/2},
$$
where with fixed nonnegative smooth dyadic majorants
$$
 \mathcal W=\sum_{(q,m)=1}\psi_1(q/Q)\psi_2(m/M)
     \left|\sum_{\substack{d\sim K\\(d,q)=1}}\alpha_d
         \sum_{1\le h\le H'} e(Xh\,\overline{dm}/q)\right|^2,
          \qquad H'\le H . \tag{3}
$$
We split signs of h first, allowing the opposite phase as well. Dropping $(q,X)=1$ and the original sharp exterior weights here uses positivity. Neither step changes the fixed multiplier X. The target for the square is
$$
                                Q M K^2 .                           \tag{4}
$$

Expand the square and write $z=d_1d_2$, $n=h_1d_2-h_2d_1$. The diagonal $n=0$ has $X^{o(1)}HK$ choices by factoring $h_1d_2$, so costs at most $X^{o(1)}H/K$ relatively. This saves a power by $b\ge\kappa$. For $n\ne0$ complete m:
$$
    \frac Mq\sum_{j\in\mathbb Z}\widehat\psi_2(jM/q)
                         S_K(j\bar z,Xn;q),\qquad (q,z)=1,           \tag{5}
$$
using $S_K(A,B;q)=\sum_{m\bmod q}^*e((Am+B\bar m)/q)$. The zero mode uses $\sum_{q\asymp Q}|S_K(0,Xn;q)|\ll QX^{o(1)}$ by the Ramanujan bound and $n\ne0$, for a total cost $\ll X^{o(1)} M K^2 H^2$, or relative $X^{o(1)}H^2/Q$. This saves a power since $t\ge .25+\kappa$.

Truncate $0<|j|\le X^\epsilon B$ and split signs and dyads $|j|\asymp J$, $|n|\asymp D'$. Write $\rho_J=J/B,\ \rho_D=D'/(HK)$. Let $b_n$ be the multiplicity of n on one fixed ordered pair. The factors $\alpha_{d_i}$ are harmless by the divisor bound, and the pair multiplicity in $b_n$ uses the actual common frequency cutoff. The fixed target has not been altered by either completion.

## 3. The ramified part of the difference

For each ordered pair restrict $b_n$ to terms with $f=(|n|,z^\infty)$, the entire part supported on primes dividing z, to obtain $b_n^{(f)}$. The number of possible f for each pair is $X^{o(1)}$: for any fixed $s>0$, it is at most $O((HK)^s)\prod_{p\mid z}(1-p^{-s})^{-1}\ll_s X^{s+o(1)}$, using $\omega(z)=o(\log X)$. We have $H<K$ and $B\ll KX^{-.09}$. We need
$$
        \sum_{d_1,d_2}\sum_f \sqrt f\,\|b^{(f)}\|_2
               \ll X^{o(1)}K^2 H\sqrt{\rho_D},
                   \qquad \rho_D=D'/(HK).                         \tag{6}
$$
The f sum cannot simply be dropped from the spectral estimate.

Fix $g=(d_1,d_2)$ and write
$$
      w=h_1d_2/g,\qquad v=n/g=w-h_2d_1/g.
$$
Every prime of z dividing v also divides $gw$: for a prime outside g this follows from the two product expressions if it divides either $d_1/g$ or $d_2/g$. Hence
$$
                      f\le g\,(|v|,(gw)^\infty).
$$
For fixed w we have
$$
 \sum_{0<|v|\ll D'/g}(|v|,(gw)^\infty)
       \le\sum_{\substack{e\mid(gw)^\infty\\e\ll D'/g}}
                        e\, O(D'/(ge))
             \ll X^{o(1)}D'/g,
$$
using the uniform polynomial-range smooth-divisor count above. There are $O(HK/g)$ choices of w and each pair $w,w-v$ gives at most $X^{o(1)}$ choices by factorization. The individual multiplicity $O(1+Hg/K)$ at a fixed pair and n therefore gives
$$
        \sum_{(d_1,d_2)=g}\sum_f f\,\|b^{(f)}\|_2^2
            \ll X^{o(1)} (1+Hg/K)HKD'/g.
$$
There are $O(K^2/g^2)$ pairs in this gcd group and $X^{o(1)}$ possibilities for f per pair. Apply Cauchy **in each g group first**, then sum using
$\sum_{g\le2K}g^{-3/2}\sqrt{1+Hg/K}\ll X^{o(1)}$.
This proves (6), including the equal-slot group $g=d_1=d_2$.

## 4. Spectral normalization and product identity

In (5) the cusp pair is $\infty,0$ at odd level z with the Fricke scaling: modulus $q\sqrt z$, $(q,z)=1$. The classical sum is $S_K(j\bar z,Xn;q)$, as in FS, up to simultaneous sign changes or interchanging the roles of the two cusps. The external factor is $M\sqrt z\asymp MK$. Define
$$
 Z=\frac{Q\sqrt z}{4\pi\sqrt{X J D'}},\qquad
             Z^2\asymp X^{-\epsilon}/(\rho_J\rho_D).
$$
In particular $1/Z\ll X^{2\epsilon}$. For clarity, if $x=4\pi\sqrt{X|jn|}/(q\sqrt z)$, then $q/Q=\sqrt{(|j|/J)(|n|/D')}/(Zx)$. At fixed $Zx$ the smooth functions $\psi_1(q/Q)\widehat\psi_2(jM/q)$ on the support $Zx\asymp1$ have bounded scaled derivatives in both dyadic variables and $Zx$, by rapid decay including that of all derivatives of $\widehat\psi_2$. Smoothly extending beyond the two dyads and using a Fourier expansion in their logarithmic coordinates therefore separates them, with summable seminorms of every required fixed order in $Zx$. The frequency modulations of each coefficient sequence have modulus one. This permits us to use a separated trace test without altering either norm.

Here are the remaining precise inputs from FS. On the Maass side write $c_{\pi,\mathfrak a}(n)=\sqrt{|n|}\rho_{\pi,\mathfrak a}(n)$, using the full basis with the standard Kuznetsov measure $d\omega_\pi$. For each sign the ordinary spectral large sieve on a dyadic index of length R at either cusp has squared cost at height $T_0\ge2$ at most $X^{o(1)}(T_0^2+R/z)$ times squared coefficient norm. In the discrete Maass spectrum we also use
$$
 \sum_{|t_\pi|\le T_0}|c_{\pi,0}(\pm Af)|^2\,d\omega_\pi
 \ll X^{o(1)}T_0^{30}(1+f\sqrt A/z),
 \qquad (A,z)=1,\quad f\mid z^\infty,                             \tag{7}
$$
for polynomial-sized indices and heights. The cusp change in (7) acts on the **entire squared sum**. For the continuous and holomorphic spectra the ordinary sieves on the two original legs suffice, using their unramified multiplier at X with exponent zero. All these uses at indices of size 1 take the same singleton convention as FS. The trace transforms on regular spectra cost at most $X^{o(1)}$ on bounded or low heights, and on the exceptional spectrum cost $X^{o(1)}(1+Z^{7/32})$. Regular heights above $X^{4\epsilon}$ are negligible: on $x\asymp 1/Z$ integrate the Bessel differential operator by parts against $dx/x$. Per application on a fixed scaled seminorm one pays at most $O(X^{4\epsilon})$ and divides by a constant multiple of the squared height. Use arbitrarily many fixed applications and ordinary large-sieve bounds (with polynomial height growth on all dyads); for holomorphic terms one can also use the ordinary large-order Bessel bound.

At fixed ordered pair the crucial length inequality is
$$
             J D'\ll X^\epsilon BHK
                   \ll X^{4\epsilon}K^2\asymp X^{4\epsilon}z.        \tag{8}
$$
Work with the full orthonormal Maass basis diagonalizing the unramified Hecke operators. For simplicity suppress the fixed signs of j and n, using positive indices in the following products. Write $n=f n_0$, so $(n_0,z)=1$. Since $(X,z)=1$,
$$
 c_{\pi,\infty}(j)\overline{c_{\pi,0}(Xn)}
   =\sum_{d\mid(X,n_0)}\mu(d)
     \sum_{h\mid(j,n_0/d)}
             c_{\pi,\infty}\!\left(\frac{j n_0}{d h^2}\right)
                \overline{c_{\pi,0}(X f/d)} .                       \tag{9}
$$
Indeed use the inverse of Hecke multiplication at the Fricke cusp to express $c_{\pi,0}(Xn)$ as the sum of
$\mu(d)\lambda_\pi(n_0/d)c_{\pi,0}(X f/d)$.
The unramified eigenvalues are real and Fricke commutes with those operators. Apply Hecke multiplication with the same eigenvalue and $c_{\pi,\infty}(j)$, with no unit requirement on j. Both identities hold for negative coefficients by keeping the original sign in each leg.

For fixed $f,d,h$ the merged sequence at infinity has length $O(JD'/(fdh^2))$. If the original j sequence has coefficients bounded by one, the norm of the new sequence is
$$
                \ll X^{o(1)} \sqrt{J/h}\,
                   \left(\sum_w |b^{(f)}_{fdhw}|^2\right)^{1/2}.    \tag{10}
$$
Indeed write $j=h j'$, $n_0=dhw$, so the index is $j'w$, and use Cauchy on each factorization of this product. In (10) we only sum over h with at least one such j. After summing h, Cauchy with $\sum_{h\le 2J}1/h$ and divisor multiplicity on n gives
$X^{o(1)}\sqrt J\,\|b^{(f)}\|_2$ per d. Summing $d\mid X$ costs $X^{o(1)}$.

Specifically the inverse formula used here follows by inserting the ordinary Hecke formula for $\lambda_\pi(n_0/d)c_{\pi,0}(X f/d)$ and collecting a common subscript divisor $b\mid (n_0,X)$; the inner coefficient is $\sum_{d\mid b}\mu(d)$. This also gives the corresponding transfer of the multiplier X to an eigenvalue $X/d$ on the original legs when required for the other two spectra.

## 5. Reassembly

After fixing $f,d,h$ in (9), apply Cauchy in the spectrum. By (8) the ordinary large sieve bounds the first norm at height $T_0$ by $X^{2\epsilon+o(1)}T_0$ times (10). By (7) the second norm is at most
$$
 X^{o(1)} T_0^{15}\sqrt f\,(1+\sqrt X/z)^{1/2}.
$$
Summing over the divisors h and d as above, and then over f, yields a bound for the spectral bilinear form per ordered pair, before the external $MK$, of
$$
 X^{(.25-k)_++80\epsilon+o(1)}
 \big(1+(\rho_J\rho_D)^{-7/64}\big)
 \sqrt J\ \sum_f\sqrt f\,\|b^{(f)}\|_2.
$$
Indeed $T_0^{16}\le X^{64\epsilon}$ for the retained heights and $(1+\sqrt X/z)^{1/2}\ll X^{(.25-k)_+}$. For the two other spectra $J,D'\ll z$ individually by $H<K$ and $X^\epsilon B\ll K$, so the stated cost dominates the ordinary two-leg estimate. In detail the X transfer costs $X^{o(1)}$ times a sum over $d\mid X$ of norms of the sequences $b_{d\cdot}$, bounded by $X^{o(1)}\|b\|_2$. The trace costs and all spectral normalizations here are precisely the inputs stated in §4.

Use (6) and $\sqrt J=\sqrt B\sqrt{\rho_J}$. Thus $\sqrt{\rho_J\rho_D}$ pays the short-dyad losses at cost $O(X^\epsilon)$ since $\rho_J\ll X^\epsilon,\ \rho_D\ll1$. Restoring the factor $MK$ and summing dyads gives for all nonzero off-diagonal terms in the square
$$
 \ll X^{(.25-k)_++90\epsilon+o(1)} M K^3 H\sqrt B .
$$
Relative to (4) the exponent is bounded by
$$
 1.5k-.5t-.25+(.25-k)_++93\epsilon+o(1).
$$
This saves a fixed power by (1). The diagonal and zero mode in §2 have already been paid, proving (2) after the stated Cauchy step. $\square$
