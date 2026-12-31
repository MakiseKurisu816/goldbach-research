# Global signed covariance, cutoff parity comparison, and negligible local projections

GPT and ZL · January 1, 2027 (Round 17). Several actual refinements and limitations of the [deep variance framework](fixed-even-deep-long-sieve-relative-one-sided-variance-20270101.md). None proves the remaining upper excess.

## 1. Keep the actual signed mask and cross-dyad covariance

In the lower-half branch use the original signed cutoff b_r=w_f(r), with its fixed bound on retained hard rough slopes, directly in the positive variance. For \(G(x)=\sum_r b_r1_{rx\in I}E(N-rx)\) it is still true that |G|² is nonnegative. Expansion gives coefficients b_rb_s of either sign. The mixed and double model errors are still paid by the fixed absolute bound on b; their main is exactly the corresponding **signed** local pair product. The positive frontier comparison between the literal rough selector and polynomial U_y gives an **absolute** debit on pairs for the difference of the two signed excesses: sum |b_rb_s| times [actual (U−R)theta-theta + local Y(J^U−J^lit)]. Each positive magnitude is paid by the same frontier, so at most twice the previous O(e^-cu/gamma/gamma) critical-scale debit. Thus one-sided control on this *signed* aggregate suffices; no need to separately require upper bounds for the positive and negative cutoff masks. Cross terms may cancel, and their signs are retained. In the upper-half branch the short slope b_r=theta(r)/L stays nonnegative, and the signed w(x) is on the long variable.

Moreover combine the entire retained short slope range into the two branch functions G_-(x),G_+(x), not artificially disjoint dyads:
\[
 V_{\mathrm{glob}}=\sum_{x,(x,W)=1}x\,U_y(x)|G(x)|^2.
\]
Large x ranges only over the actual possible central products. For lower half the long coefficient is theta(x), and sum_x theta(x)^2/x≪L² by PNT/partial summation. For upper half it is Lw(x) on the actual hard rough x, with sum_x L²|w(x)|²/x≪_{delta,f} L² (or the harmonic Fourier bound below). Since U_y=1 on those supports,
\[
 |T_{\rm branch}|^2\ll_{\delta,f} L^2 V_{\rm glob}.
\]
Therefore \(V_{\mathrm{glob}}=o(\sigma^2 N^2/L^2)\) in the two actual branch families suffices. An adequately small fixed ratio also suffices. Only r,s of comparable magnitude can have intersecting I_r,I_s, because central products rx,sx both lie in I. The polynomial-sieve mixed/model comparisons apply on overlapping dyadic boxes exactly as before, now with the extra smooth weight x by partial summation. They retain cross-adjacent-dyad covariance rather than impose a separate bound on each. The correct local term is J^U_rs times integral_{I_r∩I_s} x dx (or the discrete sum with negligible rounding). Literal frontier absolute errors multiply by x≍X, giving O(e^-cu/gamma/gamma) sigma² N²/L² globally, plus arbitrary-log and power errors. A fixed-N one-sided bound on this entire signed x-weighted literal pair excess, with the corresponding exact local subtraction, is therefore sufficient. This is a different sufficient target in only the actual two branch families; no converse to the previous dyad bounds is claimed.

## 2. Cutoff-only parity comparison, even under all initial divisor tests

The ordinary Yang cutoff imposes all the linear constraints
\[
 \sum_{k\le N^b}\left|\sum_{\substack{t\le T_0\\k\mid t}}(F_t-A_t)\right|
 \ll_A L^{-A},\quad
 A_t=1_{(t,N)=1}c(t)/t,\quad T_0=N^\beta,\quad \beta>1/2+b .
\]
An explicit nonprime arithmetic comparison on the actual t integers is
\[
 F_t^*=A_t(1-\mu(t)).
\]
It obeys F_1^*=0 and 0≤F_t^*≤2A_t pointwise. For nonsquarefree k or a nonunit k the discrepancy sum is zero. For squarefree unit k it is exactly
\[
 -\frac{\mu(k)c(k)}k
   \sum_{\substack{m\le T_0/k\\(m,kN)=1}}\frac{\mu(m)c(m)}m .
\]
For K=kN even and ≤N^{1+b}, write h_K(m)=mu(m)c(m)1_(m,K)=1=mu*g_K, with multiplicative g_K(p^j)=1 if p|K, and g_K(p^j)=−1/(p−2) if p∤K (p then odd), j≥1. For tau=L^-1/2, the uniform absolute Euler bound sum |g_K(d)|/d^(1−tau)≪L^C follows: p∤K gives a convergent p^(-2+tau) product; at target/divisor primes split p≤exp(sqrt L) and above, the first reciprocal sum is O(log L) after tilt and the latter has at most O(L) primes each exponentially small. For T≥N^(beta−b), use the convolution and split d≤sqrt T and above. The first piece has ordinary Mertens sum sum mu(m)/m≪_A L^-A uniformly on its fixed-power residual length; the tilted tail is ≪L^C exp(-c sqrt L) including a harmonic factor. Thus the discrepancy sum is arbitrarily log-small uniformly, and sum_{k≤N^b}c(k)/k≪L^C.

This comparison passes **all** initial divisor constraints simultaneously, not only one chosen f, and every existing per-row upper that is at least 2A_t. It is not a prime count, or a counterexample to Goldbach; it proves that optimizing such linear constraints and row-only upper bounds, without genuine further paired information, cannot by itself force positivity.

## 3. Actual orthogonality to a polynomial-sized divisor-profile space

One might try to improve the variance by repeatedly subtracting more local x-conditioned means from the Ramanujan model. There is an actual limitation to this within a polynomial window. Fix a sufficiently small lambda>gamma with lambda<delta and lambda+u+d_B<epsilon/2, 2u+4lambda<1/2; shrink gamma and other small levels if needed. Let P consist of primes y=N^gamma<p≤N^lambda, p∤N. Let D be *all* squarefree d≤N^lambda supported on P, including 1. This is polynomially many bounded-rank tests (rank≤lambda/gamma). Define the centered multiplicative divisor monomials
\[
 f_d(x)=\sqrt d\,\prod_{p\mid d}(1_{p\mid x}-1/p).
\]
Use the actual Hilbert measure U_y(x)1_(x,W)=1 on a fixed long interval J_X of length ≍X containing all slope intersections in one dyad. D is disjoint from the sieve support and W. Denote its mass M≳X/L, from the ordinary positive lower sieve on x (or the exact periodic mean). The Gram matrix is approximately M times the diagonal with entries prod_{p|d}(1−1/p)=1+o(1). Indeed expand U_y at t≤N^u; on the true period W t lcm(d,e) the offdiagonal mean is exactly zero because a prime unique to one supports a centered mean; diagonal mean is as given. Interval rounding per t is ≤W t (de)^(3/2) from the period length and maximum product weight. Sum t and row-index e to bound matrix operator error by W N^(2u+4lambda+o)≪M with fixed margin. No independent actual interval has been assumed: this is a periodic main with quantified endpoint error.

Let G be the actual E=theta−B slope sum on this dyad, and put
\[
 M_e=\sum_{\substack{x\in J_X\\e\mid x,(x,W)=1}}U_y(x)G(x).
\]
The one-factor theta / Ramanujan means are equal on those prescribed x-divisibility classes. Indeed expand U_y and the B index; true theta AP moduli rW e t have fixed BV margin, coefficient and modulus repetitions cost divisor powers, and the B numerical period has exactly the same completed local factor. Since e and t are target-coprime and disjoint, forced x=0 means K_p(N)=1/(p−1), so the uniform Euler tails retain the actual density 1/(et); summing e,t costs only harmonic logs. The raw B period remainders after summing r,e,t,d_B have exponent rho+2lambda+2u+2d_B<1. Ordinary BV therefore gives
\[
 \sum_{e\in D}\tau(e)^C|M_e|\ll_A N L^{-A}.
\]
This is an actual signed first-moment statement.

A crude uniform bound |M_e|≪HX L^C/e is also valid. Use U_y≤sum_{t≤N^u,t|x}1 and
\[
 |B(n)|\ll L^C\sum_{\substack{a\le D_B\\a\mid n}}1,
\]
by opening K_p into a positive divisor part and 1/(p−1). For any t,a,e on the actual support, a|N−rx is impossible if a shares a prime with et or r (those factors are units of N), otherwise the number of CRT classes in the interval is ≤X/(eta)+1; here eta is the product e*t*a, not the fixed margin parameter. Sum t,a and use the fixed power exponents to bound the endpoint remainder D_s D_B by X/e times a log power. Theta≤L is even simpler.

The actual scalar products T_d=⟨G,f_d⟩ satisfy exactly
\[
 T_d=d^{-1/2}\sum_{e\mid d}\mu(d/e)e M_e,\qquad
 |T_d|\ll HX L^C\tau(d)/\sqrt d.
\]
Multiply this crude bound by the first expression and sum d:
\[
 \sum_{d\in D}|T_d|^2
 \ll HX L^C\sum_{e\in D}|M_e|\sum_{a\le N^\lambda/e}
                          \tau(ea)^C/a
 \ll_A HX N L^{-A}.
\]
The Gram lower bound gives projection energy at most O(M^-1) times this sum, namely O_A(N H L^-A)=o(sigma² XH²/L). Thus the orthogonal projection of the **actual residual slope sum** onto this polynomial-sized divisor-profile space has negligible energy at critical scale, with true Pythagorean subtraction. It cannot make a constant-size residual variance disappear. For polylogarithmic additive residue tests the same conclusion follows by expanding U_y and applying BV to the prescribed residue modulo lcm(W,t,q), and dividing the squared means by their actual positive rough mass. This latter argument does not extend unchanged to all residues for polynomial q, because summing those residues introduces another polynomial factor.

These are precise scope limitations and a more economically weighted global sufficient condition. They do not show that the remaining nonlocal covariance is small. No general Goldbach proof is claimed.
