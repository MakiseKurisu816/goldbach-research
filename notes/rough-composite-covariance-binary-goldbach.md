# A rough-composite covariance criterion for binary Goldbach

Use the central normalized pairing of the [signed-shell paper](../papers/signed-shells-beyond-half/paper.tex), and let $`g=[P,P]`$. Apart from this normalizing weight, the probes below are indicators; no signed shell or auxiliary divisor weight enters the proposed remaining estimate.

Let $`Z(n)=1_{P^-(n)>N^{1/7}}`$ and $`A=Z-P`$ on the central rows. Thus $`A`$ indicates composites with all prime factors above $`N^{1/7}`$; they have between two and six factors, counted with multiplicity. Write $`d=7\omega(7)-1`$ for its ordinary angular mass, with $`\omega`$ the Buchstab function. Then
$$
[A,A]\le d^2-.045817575537845+g+o(1).
$$
In particular the independent lower bound $`[A,A]\ge d^2-.0458+o(1)`$, uniform in large even targets, would exclude $`g=0`$. That independent lower bound is open.

## Proof of the necessary upper bound

The exact identity is $`[A,A]=[A,Z]-[P,Z]+g`$. For the lower price use classical Bombieri–Vinogradov with a dimension-one lower sieve. At limiting exponent .5 and cutoff $`1/7`$, the price is $`l=4\log(5/2)`$. Write $`u(q)=2F_*(7q)/q`$ for the ordinary upper price at exponent $`q`$, with $`F_*(s)=s e^{-\gamma}F(s)/2`$.

Split out $`B\subset A`$, the distinct semiprimes with smaller exponent from $`1/3`$ through $`11/25=.44`$. Its ordinary mass is $`b=\log(11/7)`$. For $`A-B`$ ordinary product Bombieri–Vinogradov gives $`[A-B,Z]\le u(.5)(d-b)+o(1)`$. To apply it, use fixed angular boxes of true prime factors, with one genuine prime slot satisfying Siegel–Walfisz and a complementary polynomial-length product. Use the ordered patterns divided by the appropriate factorial when a box is invariant under permuting slots. The repeated factors and nonunit correction cost $`N^{-1/7+o(1)}`$ in the normalized bound. Take the limit from exponent below .5 after the fixed boxes. The prime-conditioned local product is $`e^{-\gamma}\mathfrak S(N)/((1/7)\log N)`$ to leading order, which explains the normalization in $`u`$ and $`l`$.

The true semiprime family $`B`$ uses the two-group upper sieve of [Progress §47](../PROGRESS.md), with [Lichtman's Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). Use the smaller prime of exponent $`x`$ as the genuine Siegel–Walfisz slot. Prescribe the two Iwaniec bilinear remainder lengths with exponents $`a=x-.001`$ and $`b'=.55-x+.001`$, taking fixed slack at all endpoints. In the interval $`x\in[1/3,.44]`$ the first length is below $`x`$, $`2x+b'\le.991`$, and $`7/32+x+a+5b'\le1.97275`$. The remaining ratio wall follows from $`x-b'<.5`$; fixed slack absorbs the short box widths. Thus $`[B,Z]\le u(.55)b+o(1)`$. This replaces the ordinary price on $`B`$ rather than adding a credit to overlapping estimates. Altogether
$$
[A,A]\le (d-b)u(.5)+b u(.55)-l+g+o(1).
$$
The directed arithmetic below proves the numerical gap from $`d^2`$.

~~~python
K, T = 100000, 10**15
def up(a,b): return (a+b-1)//b
lo = [T]*(2*K+1)
hi = [T]*(2*K+1)
for j in range(2*K+1,7*K+1):
    r = j-K
    lo.append(lo[-1]+lo[r-1]//r)
    hi.append(hi[-1]+up(hi[r],r-1))
D, E = lo[-1]-T, hi[-1]-T
# v=s*omega(s) uses v(s)=1+int_1^(s-1) v(t)/t dt.
# F_*(s)=1+int_1^(s-2) log(t)/(1+t) dt on [3,5].
J, F = 0,T
for j in range(1,85001):
    J += up(T,K+j-1)
    F += up(J,2*K+j-1)
    if j==50000: U=4*F
W=up(40*F,11)
def loglo(a,b):
    return sum((2*T*(a-b)**j)//(j*(a+b)**j) for j in range(1,70,2))
l0, b0 = 4*loglo(5,2), loglo(11,7)
assert W<U
assert (D*D-(E-b0)*U-b0*W+l0*T)//T==45817575537845
~~~
