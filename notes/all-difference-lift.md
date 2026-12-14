# Summing the retained differences before the trace

The [composite short-slots note](composite-short-slots.md), abbreviated CS, kept the congruence but estimated each nonzero difference quotient f separately. We can do better. At a fixed modulus slot t, the completed phases as f varies reduce by reciprocity to **distinct frequencies modulo a divisor of t**. We also use the Hecke collapse from [OSM](one-smooth-merged.md) with an exceptional-spectrum bound at a single coefficient; the latter takes account of the whole range of the internal multiplier, not only a residue of size X.

## 1. A wider two-slot estimate

Use CS §1 and its (1) for separated one-bounded coefficients, with the same roughness and Siegel–Walfisz hypotheses. In particular the two modulus slots are $`q\sim Q`$ (unrestricted) and $`t\sim S`$ (rough through $`z_0`$), the short sequence is at U and $`UV\asymp X`$. Write $`u=\log_X U,\ s=\log_X S`$. Let $`0<\kappa<10^{-4}`$ and $`0<\epsilon<\kappa/10^5`$. The conclusion CS (1) holds for

~~~math
 \begin{gathered}
 |\log_X(QS)-.5|\le\epsilon,\qquad u+s\ge.5+\kappa,\qquad
                          u\le.5-\kappa,\\
 E(u,s):=2.5s-.5+\tfrac12(2u+s-1)_+
                           +\tfrac12(.5-3s)_+\le-\kappa .            \tag{1}
 \end{gathered}
~~~
In particular, with strict inequalities understood to have suitable fixed margins, this covers **all** $`s<1/6`$ and $`.5-s<u<.5`$. For $`1/6\le s<.2`$ the extra restriction is $`u+3s<1`$. Indeed in the first range $`E\le1.5s-.25`$ and in the second $`E=\max(2.5s-.5,u+3s-1)`$.

## 2. Weighted single-coefficient bound

Let $`W`$ be an odd level, character trivial. Write $`c_{\pi,\mathfrak a}(n)=\sqrt{|n|}\rho_{\pi,\mathfrak a}(n)`$ with the Whittaker normalization and $`d\omega_\pi=1/\cosh(\pi t_\pi)`$ as in [H4 §3](hecke-fourth-lift.md). Take a Maass basis orthonormal on the full cuspidal space, including old forms. All sizes in the following argument are bounded by fixed powers of X, and $`X^{o(1)}`$ allows each arbitrarily small fixed power with its own constant. Suppose $`a_0`$ is a positive integer coprime to W, $`e\mid W^\infty`$, $`e\le W`$, $`Y\ge1`$. For an Atkin–Lehner cusp $`\mathfrak a`$ (in particular infinity), and $`\tau_\pi=|\Im t_\pi|`$,

~~~math
 \sum_{\rm exc} Y^{2\tau_\pi}|c_{\pi,\mathfrak a}(\pm a_0e)|^2\,d\omega_\pi
         \ll X^{o(1)}\left(1+\frac{e\sqrt{a_0Y}}W\right).             \tag{2}
~~~
A change of orthonormal basis by the normalizer preserves the entire square sum in each eigenspace. It suffices to use infinity and positive indices (use parity there).

Put $`n=a_0e`$. First recall the ordinary positive pre-trace bound at infinity, **retaining** the continuous spectrum,

~~~math
 \sum_{|t_\pi|\le T}|c_{\pi,\infty}(n)|^2d\omega_\pi
    +\int_{\rm cont,\ |t|\le T}|c_{\pi,\infty}(n)|^2d\omega_\pi
    \ll X^{o(1)}(T^2+e\sqrt{a_0}/W),\qquad T\ge2 .                  \tag{3}
~~~
This is the [Humphries pre-Kuznetsov identity](https://arxiv.org/pdf/1609.06740#page=6) with the positive integrated weight of [Lemmas 6.1–6.2](https://arxiv.org/pdf/1609.06740#page=18) as in H4 (7); the gcd estimate at $`e a_0`$ is in [OST §3](one-smooth-trilinear.md). On any dyad $`c\asymp C`$ of multiples of W the bound used is

~~~math
 \sum_{c\asymp C,\,W\mid c}\sqrt{(n,c)}
       \le \sum_{j\mid n}\sqrt j\,O(C/[W,j])
              \ll X^{o(1)}(C/W)\sqrt e ,
~~~
since $`(j,W)/\sqrt j\le\sqrt{(j,W)}`$. The continuous measure in (3) includes the usual constant of the trace formula. All estimates with unrestricted spectral heights allow an extra $`T^{o(1)}`$.

Apply [Drappeau, Lemma 4.5, (4.13)](https://arxiv.org/pdf/1504.05549#page=12) at infinity and $`(n,n)`$ with test $`\phi(xY)`$, where $`\phi`$ is a fixed nonnegative smooth bump supported in $`[c_0,2c_0]`$, $`c_0=2^{-12}`$, normalized by $`\int\phi(y)\,dy/y=1`$. Its geometric side is

~~~math
       \ll X^{o(1)}\frac{\sqrt{nY}\sqrt e}{W}
                  =X^{o(1)}\frac{e\sqrt{a_0Y}}W
~~~
by Weil on $`c\asymp nY`$ and the preceding gcd calculation. The contributions of real Maass parameters and Eisenstein series are $`O(X^{o(1)}(1+e\sqrt{a_0}/W))`$ by (3) and [Drappeau (4.12)](https://arxiv.org/pdf/1504.05549#page=11); the real transform is $`\ll(1+\log Y)(1+|t|)^{-3}`$. For holomorphic forms, the normalized coefficient at $`a_0e`$ is that at e times the unramified eigenvalue at $`a_0`$, of size at most $`\tau(a_0)`$. Hence the ordinary large sieve [Drappeau, Proposition 4.7](https://arxiv.org/pdf/1504.05549#page=14) at the single index $`e\le W`$ and the same transform decay give $`O(X^{o(1)})`$. For index 1 one can use the indices 2 and 4 at the odd level, by $`\lambda(2)^2-\lambda(4)=1`$.

The exceptional transform at $`t=i\tau`$, $`0<\tau\le7/64`$, is positive and $`\gg Y^{2\tau}`$, with a uniform constant. Indeed [Drappeau (4.10)](https://arxiv.org/pdf/1504.05549#page=11) uses the difference $`J_{-2\tau}(x)-J_{2\tau}(x)`$ divided by $`\sin(\pi\tau)`$, times a positive constant. Uniformly for $`|v|\le7/32`$ write $`J_v(x)=(x/2)^v B_v(x)`$; on this small interval $`B_v(x)`$ is bounded above and below by positive constants and $`\partial_v B_v(x)`$ is bounded, directly by the convergent Bessel series. Explicitly $`B_v(x)\Gamma(1+v)`$ has constant term 1 and its terms of order $`j\ge1`$ are bounded in modulus by $`(x^2/3)^j/(j!)^2`$, with at most an extra $`2j`$ for a derivative. The log derivative of the gamma factor has modulus below 2 on $`[3/4,5/4]`$, by monotonicity of the digamma between $`1/2`$ and $`3/2`$ and its standard values there. Thus $`\partial_v\log J_v(x)\le-1`$ throughout $`0<x\le 2c_0`$. Then $`J_{2\tau}/J_{-2\tau}\le e^{-4\tau}`$, giving the lower bound even as $`\tau\downarrow0`$. This proves (2).

## 3. Joining f before applying the trace

Use CS §§2–3 through (4), with the [LC](levelwise-congruence-lift.md) conventions. Nothing before the nonzero dual sum needs the spectral inequality of CS (2). In particular $`F\asymp U/Q,\ H\asymp QS^2(\log X)^5/V`$, $`F,H<S/2`$, and

~~~math
  FH\asymp U^2S^2(\log X)^5/X,\qquad
  F,H\le X^{u+s-.5+2\epsilon}.
~~~
The internal multiplier has $`1\le A=|a|\le X^{1+\epsilon}`$. Retain the restriction $`f\gg F/(\log X)^{C_0}`$, which follows from $`|i-j|>U/(\log X)^{C_0}`$ in [L, Proposition 4.5](https://arxiv.org/pdf/2309.08522#page=12) and $`q\asymp Q`$ before the first Cauchy. Increase $`C_0`$ by 1 if needed. At the stage of PC (6) the h and p cutoffs can be common to all f: PC §2 used integrals over **common endpoints**, then Cauchy with the resulting bounded exterior coefficients. What remains is a sum of nonnegative squares. There is no need to take absolute values separately in f after completing k.

Fix t and $`d\mid t`$, put $`t_1=t/d`$. As in CS we have retained only squarefree t, so $`(d,t_1)=1`$. Let $`f\asymp P`$, $`d\mid f`$, $`(f,t_1)=1`$, with $`F/(\log X)^{O(1)}\ll P\ll F`$ and $`d\ll P`$. As earlier $`z=pp'`$, $`\Delta=hp'-h'p`$, $`0<n=|\Delta|\asymp D'\ll HS`$, $`(A,zt)=1`$, $`(z,t)=1`$. Introduce

~~~math
   0<|m|\asymp M\ll X^\epsilon P S/d,\quad
      \rho_M=\frac{Md}{P S},\qquad \rho_D=\frac{D'}{HS},
      \qquad W=zt\asymp S^3 .
~~~
The phase in CS (4) is

~~~math
          e(mb/f)=e(m/(ft_1))\,e(-m\bar f/t_1),
~~~
where $`b\equiv\overline{t_1}\bmod f`$. Pull out $`d/(PS)`$, leaving the smooth factor of (4) including the i cutoff and $`e(m/(ft_1))`$. It has bounded scaled derivatives in $`i/U,m/M,f/P`$: the Fourier transform there is rapidly decreasing with argument $`mU/(fit_1)`$, so all powers of $`m/(ft_1)`$ incurred by differentiating the extra slow phase are harmless.

Use LC §§2–3 with the coprime pair $`(dz,t_1)`$ and the same trace convention as CS. The modulus is $`it_1\sqrt{dz}`$ with $`(i,dz)=1`$, and the external trace factor is $`Ut_1\sqrt{dz}\asymp US^2/\sqrt d`$. The cusp opposite infinity may be taken to have Atkin–Lehner scaling: for $`R_0=dz`$ choose $`b_0,c_1`$ with $`R_0 c_1-b_0t_1=1`$, so

~~~math
     \frac1{\sqrt{R_0}}
         \begin{pmatrix}R_0&b_0\\ W&R_0c_1\end{pmatrix}
~~~
is a determinant-one normalizer sending infinity to $`1/t_1`$. Changing the scaling at that cusp by a translation contributes only a unit phase in n. Include it and the cusp phase of LC §2 on the n side **before** using Hecke. None depends on f at fixed $`d,t,z`$ and $`n,A`$.

Set

~~~math
 Z=\frac{Ut_1\sqrt{dz}}{4\pi\sqrt{A M D'}},\qquad
 Z^2\ll X^{o(1)}\frac{X}{A\rho_M\rho_D},\qquad Z^{-1}\ll X^{2\epsilon}.
~~~
Use Fourier separation in the scaled logarithms of f,m,n as in LC §2, keeping the Bessel variable times Z fixed. It costs summable seminorms by the preceding derivative bounds. The only remaining m,f sum at fixed Fourier parameters is a unit rotation in m of

~~~math
       a_m^*=\sum_{\substack{f\asymp P,\ d\mid f\\(f,t_1)=1}}
                            w_f e(-m\bar f/t_1),\qquad |w_f|\le1 ,
~~~
with unused f set to zero. The classes $`\bar f\bmod t_1`$ have multiplicity $`O(1)`$ since $`(d,t_1)=1`$ and the range of $`f/d`$ has length $`O(P/d)=O(t_1)`$. By orthogonality over full periods and a nonnegative completion for the last period, and alternatively the pointwise bound,

~~~math
 \|a^*\|_2^2\ll\min\{(M+S/d)P/d,\ M(P/d)^2\}
 \ll \frac{P^2 S}{d^2}
                 \left(\rho_M+\min\{1/P,\rho_M P\}\right).
~~~
Consequently

~~~math
               \|a^*\|_2\ll X^\epsilon\frac{P\sqrt S}{d}
                                                 \rho_M^{1/4}.       \tag{4}
~~~
The $`\rho_M^{1/4}`$ is needed for very short intervals; an estimate at $`M\asymp PS/d`$ alone does not suffice.

## 4. The merged product and its ramified cost

Fix an ordered pair $`p,p'\sim S`$ and a t as above. The n coefficients $`b_n`$ collect the $`h,h'`$ with $`hp'-h'p=\pm n`$, including all unit phases and individual weights. Work with a simultaneous basis for the unramified Hecke operators. Write $`e=(n,W^\infty)`$ for the full prime-power part of n on primes dividing W, $`n=e n_0`$, and $`b^{(e)}`$ for the corresponding restriction. The identity of OSM (5), at the normalizer cusp $`\mathfrak a`$ of §3, is

~~~math
 c_{\pi,\infty}(m)\overline{c_{\pi,\mathfrak a}(A n)}
   =\sum_{c\mid(A,n_0)}\mu(c)
      \sum_{j\mid(m,n_0/c)}
        c_{\pi,\infty}\!\left(\frac{m n_0}{c j^2}\right)
                  \overline{c_{\pi,\mathfrak a}(A e/c)} .            \tag{5}
~~~
Fixed signs are kept on the respective indices. This uses unramified multiplication by $`n_0/c`$, real eigenvalues and their commutation with the exact-divisor normalizer, by the same Hecke inversion proved in [OSM (5)](one-smooth-merged.md), with $`X,f,d,h`$ there replaced by $`A,e,c,j`$ here. No unit assumption is imposed on m.

The merged sequence on the first leg has length $`O(M D'/(ecj^2))`$ and norm at most

~~~math
               X^{o(1)}\|a^*_{j\cdot}\|_2\ \|b^{(e)}_{ecj\cdot}\|_2
~~~
by factoring $`(m/j)(n_0/(cj))`$ and Cauchy for each product. Summing j by Cauchy and divisor multiplicity **on both sides** gives $`X^{o(1)}\|a^*\|_2\|b^{(e)}\|_2`$. There are $`X^{o(1)}`$ choices of $`c\mid A`$. The ordinary spectral large sieve through height $`T\ge2`$ on this first leg costs, in norm, at most

~~~math
        X^{o(1)}T(1+ M D'/W)^{1/2}
                  \ll X^{4\epsilon+o(1)}T (1+ FH/S)^{1/2}
~~~
times the sequence norm. Here we retained the loss from the merged product length, since it need not be shorter than W.

For the real spectrum use (3) at the normalizer cusp in (5), by unitary change of basis on a whole spectral square. For the exceptional transform use

~~~math
 1+Z^{2\tau_\pi}\ll X^{o(1)}
            \big(1+(\rho_M\rho_D)^{-\vartheta/2}\big)Y^{\tau_\pi},
 \qquad Y=\max(1,X/A),\qquad 2\tau_\pi\le\vartheta=7/32 .
~~~
Put the entire $`Y^{\tau_\pi}`$ on the second leg before Cauchy. By (2) with $`a_0=A/c`$ and $`e\le D'\cdot O(1)\le W`$, its norm costs at most

~~~math
             X^{\epsilon+o(1)}\sqrt e\,(1+\sqrt X/S^3)^{1/2}
~~~
on the exceptional spectrum; on a real spectral range use the same bound times T. The real heights are summed with the transform bounds of LC §3: low heights through $`X^{3\epsilon}`$ cost at most $`X^{6\epsilon+o(1)}`$, and larger dyads converge. For the holomorphic and continuous spectra use the original two sequences separately as in [H4 §4](hecke-fourth-lift.md). Since $`(A,W)=1`$, their multiplier costs $`X^{o(1)}`$ at exponent zero, and $`M,D'\ll W`$ separately. In particular the bounds above suffice for these spectra too.

It remains to pay the factor $`\sqrt e`$ for the true difference, including primes of t. For every fixed t,

~~~math
 \sum_{p,p'}\sum_e\sqrt e\,\|b^{(e)}\|_2
                 \ll X^{o(1)} S^2 H \sqrt{\rho_D}.                  \tag{6}
~~~
Indeed fix $`g=(p,p')`$ and put $`w=hp'/g`$, $`v=\Delta/g=w-h'p/g\ne0`$. Every prime of $`pp'`$ dividing v divides $`gw`$, by the two expressions when the prime is not in g. Hence $`e\le g\,(|v|,(tgw)^\infty)`$. For each w,

~~~math
       \sum_{0<|v|\ll D'/g} (|v|,(tgw)^\infty)
         \ll\sum_{\substack{b\mid(tgw)^\infty\\ b\ll D'/g}}
                  b\,\frac{D'}{g b}
         \ll X^{o(1)}D'/g.
~~~
There are $`X^{o(1)}`$ such b, uniformly by the Euler-product estimate of OST §3. There are $`O(HS/g)`$ choices for w; given $`w,v`$ the factorization costs $`X^{o(1)}`$. At fixed $`p,p',n`$ the multiplicity is $`O(1+Hg/S)`$. Thus the sum of $`e\|b^{(e)}\|_2^2`$ in this gcd group is $`\ll X^{o(1)}(1+Hg/S)HSD'/g`$. Use at most $`O(S^2/g^2)`$ pairs in this group and $`X^{o(1)}`$ possible e per pair, then sum using $`\sum_{g\le 2S}g^{-3/2}\sqrt{1+Hg/S}\ll X^{o(1)}`$. This proves (6).

## 5. Reassembly

The three factors from §3, including (4), multiply to at most

~~~math
           \frac{d}{PS}\,\frac{US^2}{\sqrt d}\,
                       X^\epsilon\frac{P\sqrt S}{d}\rho_M^{1/4}
                 \le X^\epsilon U S^{3/2}\rho_M^{1/4}.
~~~
There are $`O(S)`$ choices for t and $`X^{o(1)}`$ divisors d per t. Apply (6) at fixed t and d. The dyad factors
$`\rho_M^{1/4}\rho_D^{1/2}(1+(\rho_M\rho_D)^{-\vartheta/2})`$
are $`O(X^\epsilon)`$. Altogether the nonzero, off-diagonal part of PC (6) is

~~~math
      \ll X^{18\epsilon+o(1)} U S^{9/2}H
                        (1+FH/S)^{1/2}(1+\sqrt X/S^3)^{1/2}.
~~~
Relative to $`U^2S^3`$ this has exponent at most $`E(u,s)+24\epsilon+o(1)`$. The diagonal and the zero frequency are those of CS §3, with relative exponents $`u-.5+2\epsilon+o(1)`$ and $`u+2s-1+4\epsilon+o(1)`$. Here (1) forces $`s<.2`$. Thus every term saves a power even after PC (5), which proves the assertion by L, Proposition 4.5.

This is an estimate on separated factors, not on arbitrary joint moduli. The gain is a range of discrepancy boxes. It does not compute an unresolved signed remainder or by itself prove complete single-high coverage.

