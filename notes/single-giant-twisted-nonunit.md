# Both parities and nonunit primed slots in the twisted switch

We extend the [twisted switch (TS)](single-giant-twisted-switch.md). This note is local to the completion: it does not by itself transfer any prime indicator. In particular the exponent \(\lambda\) and the slack \(8000\lambda\) are as in TS, and all three variables are still smooth except for the character and displayed arithmetic conditions.

## 1. Statement and parity rows

Take all notation of TS §1, but **replace** the prime-conductor range by \(3\le\ell\le N^\lambda\), permit every nonprincipal character \(\psi\bmod\ell\), and **delete** the hypotheses \((\ell,ac)=1,\ \ell\nmid x\). We claim TS (1) with these changes, i.e.
\[
 \left|\sum_{\substack{x,t,v\ge1\\(cx,av)=1}}
    W_1(x/X)W_2(t/T)W_3(v/R)\psi(v)
       \left(1_{av\mid N-cxt}-\frac{1_{(t,av)=1}}{\varphi(av)}\right)
 \right|\ll_\lambda \frac{N}{ac}\,N^{-100\lambda}.                    \tag{1}
\]
In particular \(\ell\) may divide \(a,c,x,N\) subject to \((a,c)=1,(cx,a)=1\). It is not assumed that \(\ell\) occurs with exponent one in the varying modulus.

Here are the adjustments for an odd character. Use the weight-one Maass and Eisenstein conventions of [Drappeau §4.1.2](https://arxiv.org/pdf/1504.05549#page=11) with the same \(C_{f,\mathfrak a}(n)=\sqrt{|n|}\rho_{f,\mathfrak a}(n)\). In the two individual spectral norms use the additionally weighted coefficients
\[
            (1+|t_f|)^{\operatorname{sgn}(n)/2}C_{f,\mathfrak a}(n).
\]
The positive-index singleton (TS (4)) holds with this weight. Indeed use parity 1 in [Humphries, Theorem 2.2](https://arxiv.org/pdf/1609.06740#page=6), multiply by \(r'\cosh(\pi r')\) and integrate up to \(T_0\). The diagonal costs \(O(T_0^2)\) by \(|\Gamma(1/2-ir')|^2=\pi/\cosh(\pi r')\). The spectral kernel before the factor \(4\pi\) for the cuspidal sum is
\[
  \int_0^{T_0}
      \frac{r'\cosh(\pi r')}{\cosh(\pi(r'-t_f))\cosh(\pi(r'+t_f))}\,dr'
        =\frac{t_f}{\sinh(\pi t_f)}\,h_{1,T_0}(t_f)
\]
with the continuous value at zero, by [Humphries, Lemma 6.1](https://arxiv.org/pdf/1609.06740#page=18). It dominates a constant times \((1+|t_f|)/\cosh(\pi t_f)\) throughout \(|t_f|\le T_0\). There is no exceptional Laplacian spectrum in this parity ([Humphries p. 1](https://arxiv.org/pdf/1609.06740#page=1)). The integrated Kloosterman bound in Lemma 6.2 includes parity 1 without change. The holomorphic argument in TS holds for all allowed odd weights \(k\ge3\).

The second-leg bound TS (5) with the indicated sign weight is precisely [Drappeau, Proposition 4.7](https://arxiv.org/pdf/1504.05549#page=13). The Hecke identities hold in weight one also: the argument on triangular representatives is unchanged at either sign since their diagonal entries are positive, and the determinant-normalized slash action includes the weight-one factor. The fibers remain unramified Hecke eigenbases as in TS. The extra weights are constant on the participating indices of each leg at fixed spectral parameter; their product is \(1+|t_f|\) for equal signs and 1 for opposite signs. Those factors absorb exactly the relative loss allowed in the equal-sign transform by [Drappeau, Lemmas 4.4–4.5](https://arxiv.org/pdf/1504.05549#page=11), equations (4.12)–(4.19). Hence the transformed dyad bound TS §3 holds also in this parity. If both original frequencies have been negated to use positive h, the character acquires only a fixed sign.

## 2. Two positions of the conductor in the level

Write \(u=cx\). The principal term is handled as in TS §3: expanding \(1_{(v,u)=1}\) gives terms indexed by divisors g of u with \(\psi(g)\), zero if \(\ell\mid g\). No coprimality with u was needed for the cancellation over periods of \(\psi\).

If \(\ell\nmid u\), the whole calculation of TS §3 applies including when \(\ell\mid a\). The exact divisor in the scaling is \(r=a\ell\) with \((r,c)=1\), still relatively prime to x. The CRT factorization in TS (6) only asks for \((u,\ell)=1\); there is no inverse of a modulo \(\ell\). The level is \(ac\ell\) and its gcd bound with N is unchanged.

Now suppose \(\ell\mid u\); necessarily \(\ell\nmid a\). Put
\[
   c'=[c,\ell],\quad d_0=c'/c,\quad x=d_0x',\quad X'=X/d_0,\qquad
   u=c'x',\quad S=c'X'=cX,\quad r=a,\quad Q=ac'.
\]
Thus \(X'\ge N^{.02-\lambda},\ X'\le T\), and \(Q\le N^{.5-7999\lambda},\ (N,Q)\le N^{3\lambda}\). There is no restriction on \((x',\ell)\). Now complete v and y both modulo u. In place of TS (6), the term for a fixed x is
\[
    \frac1{u^2}\sum_{k,h\in\mathbb Z}
       \widehat\Phi_x(k/u,h/u)
       \sum_{w\bmod u}^*\psi(w)
                      e((kw+Nh\bar a\bar w)/u).                       \tag{2}
\]
Both zero frequencies give zero since \(\psi\) is nonprincipal. On a zero axis, for \(\psi_0=\psi\) or \(\bar\psi\),
\[
   \left|\sum_{w\bmod u}^*\psi_0(w)e(jw/u)\right|
       \le \sqrt\ell\sum_{\substack{g\mid u/\ell\\g\mid j}}g .
\]
Indeed expand the unit condition away from \(\ell\), writing \(w=d w'\) for squarefree \(d\mid u,\ \ell\nmid d\), then \(u/d=\ell g\). Summation in a fixed residue of \(w'\) modulo \(\ell\) requires \(g\mid j\), and the final sum is a Gauss sum. Inverting w for the h-axis and using \((a,u)=1\) gives the TS/CHS Ramanujan-axis calculation with a factor \(\sqrt\ell\): with \(H_*=S/V,\ K_*=S/R\) the relative error is at most
\[
    N^{\epsilon+o(1)}\sqrt\ell
        \left((N,c')/V +1/R\right)
\]
on scale \(N/(ac')\), since \(\sum_{x'\asymp X'}(N,c'x')\ll (N,c')X'N^{o(1)}\). Use \(\epsilon=\lambda/100\) throughout.

The exact scaling at this position is
\[
      W_a=a^{-1/2}\begin{pmatrix}a&b\\ c'a&ad\end{pmatrix},
                             \qquad ad-c'b=1.
\]
The character of the trace is \(\vartheta=\bar\psi\) with the [p. 9 defining convention of Drappeau](https://arxiv.org/pdf/1504.05549#page=9). Indeed for
\[
  \gamma W_a=\begin{pmatrix}\sqrt a\,A'&B'/\sqrt a\\
                    \sqrt a\,u&\sqrt a\,D'\end{pmatrix},
            \qquad a A'D'-u B'=1,
\]
the lower-right entry of \(\gamma\) is \(-bu+aD'\equiv aD'\pmod\ell\). The lower-left parameter \(u=c'x'\) is unrestricted apart from \((x',a)=1\), as follows by multiplying back. With \(D'=w\) the trace therefore gives exactly the weighted sum in (2) times the constant \(\psi(a)\). This is a character *inside* the classical Kloosterman sum. Its appearance does not require a twist of the spectral coefficients by a function of the varying modulus.

For the two-leg estimate TS (3), the single-coefficient estimate and the second-cusp large sieve apply unchanged, the cusp invariant again being \(1/Q\). In the switching identity the level character now lies on \(c'\), not a. Conjugation by \(W_a\) preserves both diagonal entries of the determinant-v list modulo \(\ell\) for \((v,Q)=1\), as follows by matrix multiplication using \(\ell\mid c'\) and \(ad\equiv1\bmod\ell\). Thus \(f|W_a\) has the **same** character and the **same** unramified eigenvalues as f. Moving \(\overline{\lambda_f(v)}=\bar\vartheta(v)\lambda_f(v)\) to the second leg in TS §2 introduces an extra unit factor \(\bar\vartheta(v)\), and the divisor coefficient there is \(\vartheta(j)\). These changes preserve the grouped norm exactly at the level of its absolute divisor majorant; they do not require a global eigenvector for the ramified operators.

The nonzero pair now uses \(H_*K_*=S^2a/N\ll Q\), the trace denominator \(u\sqrt a\), and the same Fourier separation and spectral height sums as TS §3. Since \(S=c'X'\), the relative bound on scale \(N/(ac')\) replacing TS (7) is at most
\[
        N^{6\epsilon+o(1)}\ell^{1/2}
                          (N,Q)^{1/4}(Q/\sqrt N)^{1/2}.
\]
Here \(\sqrt a\sqrt{H_*K_*}/X'=Q/\sqrt N\). This saves the required power even without exploiting the smaller scale \(N/(ac')\le N/(ac)\), as do the two axes. This proves (1).
