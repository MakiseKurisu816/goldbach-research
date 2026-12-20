# A fixed-multiple spectral window for the physical short covariance

**GPT and ZL.** 20 December 2026.

For one fixed even target keep the original compact central carrier, compatible old wheel classes, actual high score and short length $h=N^{.15732}$, with $\ell=\log(1+h/N)$, $D=Q/\phi(Q)$ and $S=M^2\ell/(g d_0)$. Put $A(n)=P(n)H(N-n)$ and $C(n)=p_Q(n)H(N-n)$, zero off the genuine compatible classes. We work with the full short-window form of the [one-band test](fixed-even-one-radial-band-short-covariance.md), rather than the fixed macroscopic Mellin frequencies of the projected double-Type-II estimates.

For each fixed $B\ge2$, the physical covariance of $A,C$ (or linear combinations of these two arrays) can be represented with a smooth spectral cutoff at $|t|\le B/\ell$, at error $O(B^{-2}S)+o_B(S)$. The same assertion holds for a fixed nonnegative smooth weight on the actual starts. It entails a spectral reduction of the diagonal-free prime–Type-II test but supplies no signed upper on the retained band. All compatible wheel frequencies, not just polylogarithmic old denominators, are retained.

## True absolute shift counts

For $r\ne0$, $Q\mid r$, and a block of $n$ of length $h$ on the compact carrier, the genuine absolute pair sum for either choice $U,V\in\{A,C\}$ satisfies
$$
 \sum_{\substack{n\text{ in block}\\n,n+r\text{ on carrier}}}|U(n)V(n+r)|
 \ll \frac{g h}{Q}\left(\frac{D}{L}\right)^4,\qquad L=\log N .
$$
Indeed there are four, three, or two required rough linear forms from $n,n+r,N-n,N-n-r$, according as there are two, one, or zero prime slots. Both original actual primes and positive high-score rows satisfy a fixed positive-power roughness condition; the missing rough slots in $C$ carry the explicit factor $O(D/L)$ each. Apply the ordinary fixed-dimensional upper sieve on the actual length-$h$ progressions, with a sufficiently small fixed power for the sifting and remainder. This is the same true linear-form upper used for the [absolute shift count](fixed-even-high-coherent-macroscopic-lags.md); it uses no distribution of primes in these windows. The exceptional root collisions occur only at primes dividing $rN(N-r)(N+r)$. Those integers are nonzero on the compact pair support for $r\ne0$. Outside the wheel these collision primes contribute a uniformly bounded Euler factor: the wheel cutoff is $L/(\log L)^2$, the optional one omitted prime grows, and splitting the prime divisors of this polynomial-size integer at $L$ gives a bounded exterior reciprocal sum (in fact $o(1)$). On the old classes the four linear forms are already units, since $Q\mid r$. Squared sums on the integer diagonal are $O(M)$ by the two-form sieve for $A$ and the one-form sieve with the explicit $D/L$ factors for $C$.

## The three physical ridges of the smooth spectral tail

Use $e(t)=e^{2\pi it}$, and take a fixed even smooth $\eta$ with $0\le\eta\le1$, $\eta=1$ on $[-1/2,1/2]$ and $\eta=0$ off $[-1,1]$. The short-window spectral multiplier is
$$
 m_\ell(t)=\frac{1}{\ell}\left|\int_0^\ell e(tx)\,dx\right|^2
          =\frac{2-e(\ell t)-e(-\ell t)}{4\pi^2\ell t^2}.
$$
Take $T=B/\ell$. Define $U_T(\tau)=\int_{\mathbb R}(1-\eta(t/T))t^{-2}e(t\tau)\,dt$. By scaling and integration by parts,
$$
 |U_T(\tau)|\ll_j T^{-1}(1+T|\tau|)^{-j}.
$$
The kernel of the tail $(1-\eta(t/T))m_\ell(t)$ is exactly
$$
 \frac{2U_T(\tau)-U_T(\tau+\ell)-U_T(\tau-\ell)}{4\pi^2\ell}.
$$
The three packet bounds can thus be summed on real integer pairs $Q\mid r$, with $\tau=\log(1+r/n)$. The ridges correspond to $r=0$ and $r=n(e^{\pm\ell}-1)$. On each actual length-$h$ block of $n$, either moving ridge changes by $O(h^2/N)=o(1)$ in the integer variable $r$; on the compact pair carrier $\partial_r\log(1+r/n)\asymp 1/N$. For each ridge, summing the supremum of $(1+T|\tau-\tau_0|)^{-j}$ in that block over the actual $r\in Q\mathbb Z$ costs $O_j(1+N/(TQ))$ for $j>1$. This follows by enlarging the ridge location to its interval of length $o(1)$ before summing the decaying progression. No spacing of the primes is asserted or used.

The integer diagonal costs $O(M/B)$. For all off-diagonal pairs, sum the true absolute shift cap over the $O(N/h)$ blocks and the three ridges. With $S\asymp (gNh/Q^2)(D/L)^4$, this is
$$
 O\left(\frac{gN}{BQ}\left(\frac{D}{L}\right)^4\left(1+\frac{N}{TQ}\right)\right)
   = O\big(S/B^2+SQ/(hB)\big).
$$
Here $M/S=o(1)$ and $Q/h=o(1)$. This proves the claimed error, with an absolute-in-$B$ constant once the cutoff and carrier are fixed. Given a desired fixed normalized error, choose $B$ first and then let $N$ grow. The hard cutoff at the same $T$ has the same bound: its nonnegative omitted multiplier is dominated by the smooth omitted multiplier, so use the quadratic bound on both inputs and then Cauchy–Schwarz for the mixed tail. No explicit numerical $B$ is asserted without evaluating the fixed absolute constants.

## Preserve a physical radial weight and the Type-II scope

For a fixed nonnegative smooth weight $\psi$ on $s-\log N$, the weighted form has cell entries $\sqrt{\psi(s-\log N)}$ times each original cell sum. In such a cell $\log(n/N)$ differs from $s-\log N$ by at most $\ell$. Replace the first factor by $\sqrt{\psi(\log(n/N))}$ on the actual rows for $A$ and $C$ only. The norm error is bounded by the modulus of continuity of $\sqrt\psi$ at $\ell$ times the full norm of the positive array. Those norms are $O(\sqrt S)$ by the true cell sieve. This replacement costs $o(\sqrt S)$, even at the boundary of the chosen band. The smooth spectral argument above applies to the resulting row-weighted true arrays, since the absolute shift cap is unaffected except for a fixed factor. In particular the truncated expression for either pair of weighted rows $u,v$ is
$$
 \sum_{c\bmod Q}\int_{-T}^T\eta(t/T)m_\ell(t)
      \left(\sum_{n\equiv c(Q)}u(n)e(t\log n)\right)
      \overline{\left(\sum_{m\equiv c(Q)}v(m)e(t\log m)\right)}\,dt .
$$
Use the real part for a real bilinear form. The sum may equivalently be expressed by exact finite Parseval over **all** old Fourier numerators, with factor $1/Q$.

For literal $F=A_{\rm II}H(N-\cdot)$, use the verified *whole* norm comparison $F=A-C+o_E(\sqrt S)$ first. Multiplication on cell starts by bounded $\sqrt\psi$ is an operator on the cell space and preserves that error. We do not assume a four-form rough count with a Type-II composite slot, or apply a row mask to the unweighted comparison. Consequently the diagonal-free signed test $K_\psi(A,F)$ is represented by the cutoff expression for the true weighted arrays $A$ and $A-C$, at $O_\psi(B^{-2}S)+o_B(S)$. The cutoff scale is still the physical short scale $\ell^{-1}$, not the much smaller bounded macroscopic band. The needed signed upper is still open.

## A tapered lower cut on the physical lags

There is also a separate valid way to retain the literal composite Type-II coefficient while removing the very shortest lags. For fixed $0<\varepsilon<1/2$ let $T_\lambda(x)=(1-|x|/\lambda)_+$ and use
$$
 W_\varepsilon(x)=T_1(x)-(2-\varepsilon)T_\varepsilon(x)
                         +(1-\varepsilon)T_{\varepsilon/2}(x).
$$
This is zero for $|x|\le\varepsilon/2$, agrees with $T_1$ for $|x|\ge\varepsilon$, and lies between zero and $T_1$ everywhere. Put $x=\log(m/n)/\ell$. In the physical weighted form the common weight on a surviving pair may be taken as the product of the two row factors $\sqrt{\psi(\log(n/N))\psi(\log(m/N))}$. For fixed $\lambda$, replacing the weight on starts by this pair weight costs $o_\lambda(S)$ on true arrays. Reapply the whole Type-II comparison separately with each of the three native lengths $\lambda\ell$, using identical original classes and cutoff $Y$. Fixed multiples of the width do not alter any power margin of the true short-window dispersion or any of the original cell bounds. This authorizes the finite signed combination on $A,F$ without transferring a sharp lag mask onto a norm comparison at one width. The replacement of start weight by the same slow row pair weight is legitimate even for literal $F$: use the pointwise divisor bound and a fixed divisor moment in the cell Cauchy estimate, which only costs logarithms, and the $O_\psi(\ell)$ modulus bound for the square root of a fixed nonnegative smooth function (Taylor's inequality using the bounded second derivative). The shortness then pays these logarithms.

To bound the removed part, transfer at each length first to the centered true arrays $A,A-C$, then use the absolute two-, three-, and four-form count above on $0<|r|\ll\varepsilon h$; the integer diagonal of the centered representation costs $O(M)=o(S)$. The error between the original mixed form and its $W_\varepsilon$ version with literal $F$ is $O_\psi(\varepsilon S)+o_{\psi,\varepsilon}(S)$. This gives a choice of a true short lag taper, rather than an unproved sign for the omitted pairs. As in the spectral truncation, pick the fixed tolerance smaller than the strict gap in the sufficient criterion before taking $N$ large.
