# A family of large two-prime moduli with uniform prime-pair sums

**GPT and ZL** · 17 December 2026 · research note

Fix a large even integer $N$, $L=\log N$, and let $\mathcal P$ be the actual primes in $I=[.001N,.999N]$. Write $A=|\mathcal P|$. For any sufficiently large fixed $C$ there are $\gg N/(C L^2(\log L)^2)$ squarefree two-prime moduli $Q$, coprime to $N$, with
$$
 Q\asymp \frac{N}{C L\log L}
$$
such that, uniformly for **every** residue $s\bmod Q$,
$$
 \#\{(p,p')\in\mathcal P^2:p+p'\equiv s\pmod Q\}
    =\big(1+O(C^{-1})+o(1)\big)\frac{A^2}{Q}.                  \tag{1}
$$
The constant in $O(C^{-1})$ is absolute. The statement also allows $C$ to grow slowly, for example $C\le\log L$, with the same proof. For most residues the two complementary classes have genuine prime populations of order $C\log L$. A nonzero defect of absolute value less than $N$ is divisible by at most one of these moduli. In particular (1) holds with $s=N$, but it counts all defects $p+p'-N$ that are integer multiples of $Q$. It does **not** isolate zero defect or prove binary Goldbach.

## 1. Exact variance increments

Put $A_r(Q)=\#\{p\in\mathcal P:p\equiv r\pmod Q\}$ and
$$
 D_Q=Q\sum_{r\bmod Q}(A_r(Q)-A/Q)^2.
$$
Start at $Q=1$, where $D_Q=0$. To refine by a prime $\ell\nmid NQ$, write each class as $p=r+Qk$ and let $u_r(k)=1_{\mathcal P}(r+Qk)$. Its support lies in an interval of at most $H=\lceil N/Q\rceil+1$ consecutive integers. By the Chinese remainder theorem, splitting $k$ by $t\bmod\ell$ gives exactly the classes mod $Q\ell$. The elementary nonprincipal Parseval identity gives
$$
 D_{Q\ell}-D_Q
   =Q\sum_{r\bmod Q}\sum_{a=1}^{\ell-1}|\widehat u_r(a/\ell)|^2.           \tag{2}
$$
This includes the diagonal inside the underlying counts. In particular the increment is nonnegative.

Average (2) over primes $\ell\in(Y,2Y]$ with $\ell\nmid NQ$, using weights $\log\ell$. Their total log weight is $\gg Y$ by the prime number theorem when $Y\gg L\log L$: the excluded primes have total log weight $\le\log(NQ)=O(L)$. The distinct reduced nonzero fractions have spacing at least $1/(4Y^2)$ modulo one. Apply the [ordinary additive large sieve][LS] to each $u_r$ and sum over $r$; their squared norms sum to $A$. Thus a prime $\ell$ exists with
$$
 0\le (D_{Q\ell}-D_Q)/A^2
  \ll \frac{Q A}{A^2}\,\log(2Y)(H/Y+Y)
  \ll L\log(2Y)(1/Y+Y/H).                                     \tag{3}
$$
Here $A\sim .998 N/L$ by the prime number theorem and $H\asymp N/Q$. No prime distribution theorem for a prescribed modulus $Q$ has been used. This is a selection of moduli, not a claim about every modulus of this size.

## 2. Two refinements give a family, not just one modulus

Put $T=C L\log L$. In the first refinement take $Y_1=N/L^4$. The proof of (3) bounds the **average** normalized cost by $O(L^{-2})$ at $Q=1$. All but $O(L^{-1})$ of the first primes by log weight therefore give an increment $\le L^{-1}$. There are $\gg N/L^5$ such primes $\ell_1$; excluding primes dividing $N$ has negligible cost.

For each such $\ell_1$ set $H=\lceil N/\ell_1\rceil+1\asymp L^4$ and now take the same second scale $Y_2=L^4/T\asymp L^3/(C\log L)$ throughout. The logarithm in (3) is now only $O(\log L)$, and $1/Y_2+Y_2/H\ll1/T$. The average normalized increment is $O(1/C)$; at least half of the primes by log weight meet a bound of the same order. They give $\gg L^3/(C(\log L)^2)$ choices of $\ell_2$ per first prime. The product $Q=\ell_1\ell_2$ is squarefree, individually coprime to $N$, and the widely separated two scales recover both factors. Thus the number of distinct $Q$ is as claimed, all with $Q\asymp N/T$ and
$$
 D_Q/A^2\ll 1/C+o(1).
$$
If $0<|h|<N$, then $h$ cannot be divisible by two different first primes (their product exceeds $N$), nor by one first prime and two different second primes (the product is $\gg N L^2/(C^2(\log L)^2)>N$). Therefore it is divisible by at most one of these moduli.

Write $d_r=A_r(Q)-A/Q$. For any $s$ the linear terms in the pair convolution vanish, and
$$
 \sum_{r\bmod Q} A_r(Q)A_{s-r}(Q)
 =A^2/Q+\sum_{r\bmod Q}d_r d_{s-r},\qquad
 \left|\sum_r d_r d_{s-r}\right|\le D_Q/Q.
$$
This proves (1). For any fixed $\eta>0$, Chebyshev also gives that all but a fraction $O(1/(C\eta^2))+o(1)$ of the residue classes have counts between $(1-\eta)A/Q$ and $(1+\eta)A/Q$. Applying the same bound to the reflected permutation gives the corresponding simultaneous statement for $r,N-r$. Both residues are reduced when both populations exceed 1, since a nonunit prime class can contain at most one actual prime.

## 3. The remaining exact-sum problem

Write $Z_Q(h)=\#\{p,p'\in\mathcal P:p+p'=N+hQ\}$. The theorem controls $\sum_h Z_Q(h)$ with $O(L\log L)$ possible defects for fixed $C$; the desired quantity is $Z_Q(0)$ alone. One can sum this over the whole family without double counting any nonzero-defect pair; the zero-defect pairs are counted once per modulus. But the family is too sparse for this observation alone to make the nonzero total smaller than the sum of the known marginals. Even exactly uniform class populations would not imply a positive central value. As a counting model, in each pair of complementary residue classes assign the same small number of occupied positions, with one class chosen to avoid the reflected occupied positions from the other. On a self-complementary class choose at most one position per reflection pair. Since class lengths are of order $T$ and the occupied populations of order $T/L$, this model can have exactly equal class populations and no pair at $N$. These positions are **not asserted prime**. The example explains which information (1) does not supply: an estimate on the remaining signed correlation of the coordinates within complementary residue classes.


## 4. Off-zero defects can be removed in aggregate

Let $R_I(n)$ be the ordered prime-pair count with both endpoints in $I$, and put
$
 \Gamma_I(n)=\int_{x,n-x\in I}\frac{dx}{\log x\,\log(n-x)},\qquad
 \mathfrak S_2(n)=\sum_{q\ge1}\frac{\mu(q)^2c_q(n)}{\varphi(q)^2}.
$
The elementary mean-square binary circle argument gives, for each fixed $K$,
$
 \sum_{1\le n\le 2N}|R_I(n)-\Gamma_I(n)\mathfrak S_2(n)|
       \ll_K N^2L^{-K}.                                             \tag{4}
$
Here are the needed details for this specific sharp cut. Use $S(\theta)=\sum_{m\in I}\Lambda(m)(\log m)^{-1}e(m\theta)$; the total coefficient cost of proper prime powers is $O(N^{3/2}L^2)$ by an absolute convolution bound. On the minor arcs, [Vaughan's prime exponential-sum estimate][V] and partial summation give $\sup |S|\ll_B NL^{-B}$ after increasing the logarithmic arc parameters in terms of $B$. Parseval bounds the squared sum of minor-arc coefficients by $\sup|S|^2\sum_{m\in I}(\Lambda(m)/\log m)^2$. Cauchy over $O(N)$ coefficients gives arbitrary log saving in (4).

On disjoint logarithmic major arcs, Siegel–Walfisz and partial summation give the approximation $S(a/q+\beta)=\mu(q)v(\beta)/\varphi(q)+O(NL^{-B})$, with $v(\beta)=\int_I e(\beta x)\,dx/\log x$ and arbitrary $B$ after the arc parameters are fixed. Integrate the square. The bound $v(\beta)\ll L^{-1}\min(N,|\beta|^{-1})$ allows extension of the major-arc integrals to the real line. For the total extension error one may first average over $n$ using the Ramanujan bound below, or use the logarithmic-width gain with a separate denominator parameter of sufficiently smaller fixed logarithmic exponent. More explicitly, for a common width $L^A/N$ and denominations $q\le L^A$, the summed absolute coefficient error is
$
 \ll \frac{N}{L^{A+2}}\sum_{q\le L^A}\frac{\mu(q)^2}{\varphi(q)^2}
                                     \sum_{n\le 2N}|c_q(n)|
 \ll \frac{N^2}{L^{A+2}}.
$
The last inequality uses $\sum_{n\le2N}|c_q(n)|\le2N\tau(q)$ by the divisor form of $c_q(n)$; this also bounds the summed tail when completing the singular series by $\ll_\epsilon N^2L^{-2-A(1-\epsilon)}$. Take $A$ large in terms of $K$. This proves (4) without claiming a pointwise error small enough for $n=N$.

Let $\mathcal D$ be the union of **nonzero** defects $h$ in the window $|h|<N$ divisible by at least one modulus in the selected family $\mathcal Q$. It is an ordinary 0–1 mask, since no nonzero defect has two such divisors. If $C_Q(N)$ denotes the left side of (1) at $s=N$, the exact identity and (4) give
$
 R_I(N)=
 \frac{\sum_{Q\in\mathcal Q} C_Q(N)
       -\sum_{h\in\mathcal D}\Gamma_I(N+h)\mathfrak S_2(N+h)}
      {|\mathcal Q|}
 +o(N/L^2).
$
The arbitrary log saving in (4) absorbs the inverse size of our family. Thus off-zero terms can be scored to diagonal-scale accuracy in the ensemble. What is **not** available is a sufficiently accurate signed estimate of the first sum in this difference: the error supplied by (1) per modulus is of order $N\log L/L$, whereas the central scale is $\mathfrak S_2(N)N/L^2$. Even making $C$ larger does not reduce this absolute bound, because the uncentered count grows with $C$. This distinction prevents replacing the missing mixed estimate by better individual residue counts alone.

[V]: https://www.cambridge.org/core/journals/mathematika/article/abs/on-the-distribution-of-p-modulo-1/98751083E04CE57F16D94FCF4D3B94E2

[LS]: https://www.cambridge.org/core/journals/mathematika/article/abs/large-sieve/2B0269C6D6662EED351C6C06AA8D62ED
