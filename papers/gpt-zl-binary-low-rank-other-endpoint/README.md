# Both-sided small-angle control for the actual low-rank negative rows

**GPT and ZL.** Work in the u-only representative of the [unconditional ultra-rough fixed-target parity identity](../gpt-zl-binary-unconditional-ultrarough-parity/README.md), using z=exp(sqrt(log N)), the native squarefree and target-unit mask C_T, and the bounded nonnegative central weight w. Let T be any even fixed target in the central support, L=log N, and H=S(T) N/L^2. Actual low-rank midpoint comparison is made only on rows with both ranks bounded. No relative claim for a thin outer modulus family or lower bound for the remaining signed sum is made.

Write n=pq with p<q prime, and m=T-n with increasing prime factors r_1<...<r_j, j=3,4. Here p is unrestricted. Let 2<=X<=N^.02. On the actual subcollection r_1<=X, the sum of the negative parts in the genuine u-only representative, including either orientation, is bounded in absolute value by

~~~
 j=3:   O(H log(2X)/L)+o(H),
 j=4:   O(H [log(2X)/L] [1+log(L/log(2X))])+o(H).
~~~

The errors are uniform in X,T. In particular, at any subpower endpoint X=N^o(1) both are o(H). In conjunction with the [separate semiprime-angle bound](../gpt-zl-binary-giant-semiprime-price/README.md) for p<=X, this confines any low-rank negative main mass to the two mixed blocks with both least-prime angles away from zero in the iterated limit. It does not bound the interior or the higher ranks.

The known absolute midpoint replacement error is o(H), uniformly on actual subcollections with both ranks bounded, and the negative-part map is 1-Lipschitz. We may therefore use the genuine midpoint weights. They are -log p/log n on n, 1 on a nongiant rank-three m and zero on a giant, and at most 2 log r_1/log m on a nongiant rank-four m and zero on a giant. The support places n,m,T everywhere on fixed central scales comparable to N. The original w product is majorized by a fixed nonnegative smooth function Psi(n/T), compactly supported inside (0,1), with absolute derivative bounds; this is legitimate only for the positive magnitude being bounded. All genuine tagged primes are distinct, odd, and prime to T.

## Rank three: use the actual two marked coefficients through the square-root barrier

Put c=r_1, l=r_2 and t=r_3. The nongiant condition t<sqrt(m) forces e=c l=m/t>sqrt(m), whence l>=c_0 sqrt(N)/c, while l<=C_0 sqrt(N). Use independent nonnegative arrays alpha_p=(log p/L) on target-unit primes p<=C_0 sqrt(N) and

~~~
 beta_e = # {e=c l : c, l target-unit odd primes, c<l, c<=X,
                       c_0 sqrt(N)/c <= l <= C_0 sqrt(N)}.
~~~

Choose the absolute constants from the fixed central support. Discarding unused conditions only enlarges the positive majorant. The arrays are uniformly bounded and e<=C_0 X sqrt(N). A true row satisfies p q+e t=T, with both q,t>N^.45 for large N. We upper-bound the two primality conditions by one Selberg square of the product q t.

Specifically set Z=N^.0001. On every prime a<=Z put rho(a)=1/a if a|T (in particular at 2), and rho(a)=2/a otherwise. Let lambda_b be the minimizing real Selberg coefficients for this independent prime-event law, supported on squarefree b<=Z, with lambda_1=1. For completeness put g_0(a)=rho(a)/(1-rho(a)), g_0 multiplicative on squarefree integers, G(Z)=sum_{b<=Z} mu(b)^2 g_0(b), and G_{(b)}(Y)=sum_{l<=Y,(l,b)=1} mu(l)^2 g_0(l). The minimizer is

~~~
 lambda_b = mu(b) prod_{a|b}(1-rho(a))^(-1) G_{(b)}(Z/b)/G(Z).
~~~

Indeed rho([b,d])=rho(b)rho(d) sum_{j|(b,d)}1/g_0(j), allowing the quadratic form to be diagonalized by y_j=sum_{b:j|b}lambda_b rho(b); its constraint is sum_j mu(j)y_j=1. Cauchy gives the minimum 1/G(Z), with y_j=mu(j)g_0(j)/G(Z), and inversion gives the displayed formula. In particular lambda_b is at most a fixed divisor power. Since q and t of any desired row exceed Z, the square (sum_{b|q t} lambda_b)^2 equals 1 there and is nonnegative on all integer rows under Psi.

On expanding the square, use the signed coefficients A_v=sum_{[b,d]=v}lambda_b lambda_d, with v squarefree, v<=Z^2, and |A_v| bounded by a fixed divisor power. For each prime a|v insert the exact identity

~~~
 1_{a|q t} = 1_{a|q}+1_{a|t}-1_{a|q}1_{a|t}.
~~~

There are 3^omega(v) terms placing primes in r, s or both with r|q,s|t and r,s<=Z^2. Altogether the total absolute coefficient weight of these terms is Z^{2+o(1)}. For fixed r,s the opened equation is D a_1+E a_2=T, with D=p r and E=e s, and unchanged smooth physical weight Psi(D a_1/T). The independent arrays in D,E remain bounded. For g=(D,E) necessarily g|T; because (p e,T)=1 this implies g|gcd(r,s), thus g<=Z^2. Split g and use D'=D/g,E'=E/g,T'=T/g. The split yields coprime D',E' exactly, without new conditions on the free integers. The zero mode is (T g/(D E)) int Psi, times the condition g|T.

Here is the uniform bound for the nonzero modes, retaining the sign of every coefficient from the one true sieve. On D'~U,E'~V, Poisson in a_1 gives T'/(D'E') times Psi-hat(k T'/(D'E')) e(k T' overline(D')/E'), up to the choice of sign of k. Truncate smoothly at |k|<=N^epsilon U V/T', by fixed-order decay. If this upper bound is below 1, the entire nonzero part is power-small. On remaining dyads |k|~F, separate the smooth Fourier multiplier in the log of (|k|/F)(U/D')(V/E') by compact Fourier inversion. The norm of this separation is N^{O(epsilon)}, from fixed derivative bounds and F T'/(U V)<=N^epsilon. Apply [Bettin–Chandee, Theorem 1, (1.2)](https://arxiv.org/pdf/1502.00769#page=2) with multiplier T' and arbitrary bounded coefficient arrays. Its multiplier factor is (1+T' F/(UV))^(1/2) <= N^{O(epsilon)}. With x=log_{T'}U, y=log_{T'}V, the two exponents after the Poisson normalization are .15+.7(x+y)+.25 max(x,y) and .875(x+y)+.125 max(x,y), as follows by inserting F<=UV/T' into the two terms of (1.2). Uniformly x<=.5002+o(1), y<=.5202+o(1), since dividing the lengths and T by g only reduces the ratios up to fixed constants. The exponents are at most .99433+o(1) and .957875+o(1). Sum the logarithmic dyads, at most tau(T)=N^o(1) possible g, and Z^{2+o(1)} signed sieve assignments. Choose epsilon sufficiently small; the total error is O(N^.998). This invokes no prime distribution hypothesis and does not apply the trilinear theorem to two supposed free prime arrays.

It remains to bound the actual arithmetic zero-mode quadratic form, rather than take absolute values term by term. A fixed p,e with a common prime cannot meet the CRT test, since all marked primes are prime to T. For (p,e)=1, write q=q_0+e h, t=t_0-p h. Thus for each prime a the event a|q t has the fraction rho_{p,e}(a) of roots in h. It is rho(a) except at a|p e, where it is 1/a: one form is constant nonzero, the other prohibits a single root. Squarefree CRT independence in h gives, exactly after reassembling the signed terms, the zero contribution

~~~
 (T/(p e)) int Psi * E_{rho_{p,e}}[(sum_{b<=Z} lambda_b prod_{a|b} Y_a)^2],
~~~

where Y_a are independent Bernoulli variables. At any changed prime a>=3, changing the law from 2/a to 1/a has likelihood ratio at most 3 on either event. As p e has at most three prime factors, this nonnegative quadratic expectation is at most 27/G(Z). This deals with the signed coefficients, rather than wrongly comparing individual signed terms after CRT.

Finally G(Z) >= c L^2/S(T) uniformly: restrict its Euler product to primes <=Z^{1/C} for a large constant C; the mean log of the product under its normalized positive coefficients is <=2 sum_{a<=Z^{1/C}} log a/a<=C' log Z/C, so at least half the product lies below Z. Mertens and the factors of primes dividing T give the bound on this truncated product (the exceptional factor at 2 is fixed). Thus the rank-three upper bound is at most

~~~
 O(H sum_p alpha_p/p * sum_e beta_e/e)+O(N^.998).
~~~

Here sum_p alpha_p/p=O(1). For each c<=X the possible l have logarithmic interval length O(1+log c), all l>=c_0 N^.48; dyadic elementary prime upper bounds give sum_l 1/l <= C(1+log c)/L. Hence sum_e beta_e/e <= C log(2X)/L by the log-prime Mertens bound. This is a bound on the actual reflected negative block, not a model count of prime pairs.

## Rank four: a shorter marked product suffices

Keep only p on the semiprime side and b=r_1 r_2 on the rank-four side. The free integer v=r_3 r_4 is rough up to N^{1/6-o(1)}, because r_4<sqrt(m) and ordering imply r_3>=m^{1/6}. Also r_2<=m^{1/3} and p<=C sqrt(N), so p b<=C N^{.5+.02+1/3}. On p q+b v=T all true q and v avoid primes up to (N/(p b))^.01. The elementary two-form upper sieve along q=q_0+b h,v=v_0-p h gives

~~~
 # {(q,v) on this line, with the genuine conditions} <= C S(T) N/(p b L^2).
~~~

Indeed there are two roots off 2T p b, one at primes dividing 2T p b. The comparison product is S(T) times a bounded factor from the at most three primes of p b. As above, Markov truncation gives the lower Selberg denominator, now with Z_b=(N/(p b))^.01, and the error O(Z_b^{2+o(1)}) is negligible since N/(p b)>=N^{.14} for large N. No independence of r_3,r_4 is asserted; we retained only the true roughness needed for this positive upper bound.

The relevant angular weight is <=C(log p/L)(log r_1/L). Sum p as before and put c=r_1. Uniformly for c<=X,

~~~
 sum_{c<r_2<= C N^{1/3}, r_2 prime}1/r_2 <= C[1+log(L/log(2c))].
~~~

Partial summation with sum_{c<=Y prime} log c/c <= C log(2Y) bounds the remaining weighted sum in c by C (log(2X)/L)[1+log(L/log(2X))]. This proves the second claimed endpoint price. It uses no second arithmetic opening on the same row, and the two orientations follow by swapping n,m.
