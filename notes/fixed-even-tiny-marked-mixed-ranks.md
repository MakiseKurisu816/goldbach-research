# Deleting tiny-marked mixed ranks on the existing fixed-even ledger

Research note · GPT and ZL · December 16, 2026

Fix the same even $N$, central interval $I=[.001N,.999N]$, true slim weight $A$, and its density $\rho$ as in the [centered remainder](fixed-even-composite-centered-remainder.md). Write $L=\log N$, $U=\log L$, $V=\log U$, and $\mathcal H_N=\mathfrak S(N)N/L^2$. Keep **exactly the existing** parameters from the [growing-rank midpoint reduction](fixed-even-growing-rank-midpoint-deletion.md):
~~~math
 y=e^{L/U^2},\qquad T=\sqrt N\,e^{LV/U},\qquad Y=e^{U^3}.
~~~
In particular no new constant allowance is spent and no positive surrogate for $R_Y$ is used.

Put
~~~math
 \eta=U^{-15/8},\qquad M=\lfloor .60 V\rfloor,\qquad
 \beta=10^{-5}/(M+1).
~~~
On the remaining $y$-rough squarefree left source, consider integers with at least one prime factor at most $N^\eta$ and at most $M$ prime factors in $(N^\eta,N^\beta]$. All other factors are above $N^\beta$. **The contribution of this entire region is $o(\mathcal H_N)$, separately in each rank parity.** In fact the bound on the actual $A$ term is absolute after the exact least-factor pairing. The restriction on medium-factor count matters; the result does not eliminate all left integers with a small factor.

The same argument has two useful parameter tradeoffs. With any fixed $\beta>0$, one may use $\eta=1/(UV)$ and delete the region with a small factor and **no** primes in $(N^\eta,N^\beta]$. Or one may use the narrower $\eta=V/U^2$ and take $M=\lfloor.74V\rfloor$ in the definition of $\beta$. These are alternative parameter descriptions at the same $T,Y,y$.

## 1. Least-prime toggle is valid for either parity

On the squarefree composite source the exact short coefficient is
$H_T(k)=-\sum_{a\mid k,\ a\le k/T}\mu(a)$ (the true left prime input contributes zero to the short coefficient). Let $p$ be the actual least prime of $k$ and put $x=\log_N p$. Pair divisors $d$ and $pd$ before taking absolute values. With $k=pde$ the coefficient becomes
~~~math
 H_T(k)=-\sum_{\substack{de=k/p\\ k/(pT)<d\le k/T}}\mu(d).
~~~
Thus $d$ lies in $[.001N/(pT),.999N/T]$ and $e$ lies in $[T/p,T)$ with endpoint assignments as indicated by the exact divisor conditions. At fixed $p$ their log windows have widths $O(1+xL)$; here $x\ge U^{-2}$, so the constant is harmless. No relation between this width and the larger free-cutoff displacement $LV/U$ is required. The identity is used at this $T$, not replaced by the midpoint on the true side.

## 2. Large tiny core is genuinely sparse

Call a retained prime at most $N^\eta$ a tiny prime in this note. First discard left integers whose full tiny core exceeds $N^{.05}$. Such an integer has a squarefree divisor $s$ of tiny primes with $N^{.02}\le s\le N^{.02+\eta}$, by multiplying these primes until crossing the lower threshold. Rankin with exponent $1/(\eta L)$ gives
~~~math
 \sum_{\substack{s\ge N^{.02}\\s\ {\rm squarefree}\\p\mid s\Rightarrow y<p\le N^\eta}}\frac1s
 \le e^{-.02/\eta}
 \prod_{y<p\le N^\eta}(1+p^{1/(\eta L)}/p)
 \ll e^{-.02/\eta} U^C.
~~~
The Euler product estimate is uniform by Mertens because $p^{1/(\eta L)}\le e$ and $\sum_{y<p\le N^\eta}1/p=O(V)$. Both choices of $\eta$ make this smaller than any fixed power of $L^{-1}$. The number of integers concerned is bounded by $N$ times this harmonic tail; the union loses no extra integer-floor term. On that set $|H_T(k)|\ll\tau(k)$ and $|R_Y(N-k)|\ll L^C\tau(N-k)$. Hölder and fixed ordinary divisor moments make the total against either $A$ or $\rho R_Y$ arbitrarily log-small, regardless of parity. The same moment argument permits removing squarefreeness or residual disjointness inside upper counts on the retained $y$-rough source at cost $O_A(NL^{-A})$, since the discarded squares have $p>y$.

## 3. Freeze the two cores and keep a real two-form sieve

Freeze $p$ and the tiny and medium cores $d_0,e_0$ of $d,e$. Write $d=d_0d_1,\ e=e_0e_1$ so all prime factors of $d_1,e_1$ exceed $N^\beta$. The full fixed product $P=p d_0 e_0$ is at most $N^{.05001}$ since the medium count is at most $M$; neither remaining factor can be 1, by the near-square scales of $d,e$ above. With $F=P d_1$, we have $F\le N^{.551}$ for large $N$, so $X=N/F\ge N^{.449}$. At fixed $d_1$ the exact $e_1$ interval is given by $F e_1\in I$ and the two strip inequalities; these restrictions are intersections of intervals. One-dimensional upper sieve on the dyads in the $d_1$ window gives
~~~math
 \sum_{\substack{d_1\ {\rm in\ its\ window}\\P^-(d_1)>N^\beta}}\frac1{d_1}
 \ll \frac{x}{\beta}.
~~~
All these dyads have polynomial scale (the frozen product is at most $N^{.05001}$), and their count is $O(1+xL)$.

For the actual right weight, if $(F,N)>1$ there is nothing to count by the unit convention. Otherwise upper-sieve the two genuine forms $e_1,N-F e_1$ through $N^\gamma$, $\gamma=\min(\beta/2,.001)$. The right source really has no prime below $N^{.115}$ and is bounded by 1. There are two roots except for coincident roots at primes on $N$ and one root at primes on $F$; 2 has one root. As every prime on $F$ exceeds $y$, the extra Euler factor at primes on $F$ is bounded uniformly. A dimension-two upper sieve at level $N^{.1}$ (whose parameter is at least 100) gives
~~~math
 \ll \frac{\mathfrak S(N)X}{\gamma^2L^2}+N^{.1}L^{O(1)}.
~~~
The elementary CRT residue counts have error at most $2^{\omega(q)}$ for each squarefree sieve modulus $q$. The tuples defining $F$ have fixed divisor-bounded multiplicity and $F\le N^{.551}$, so the additive errors are negligible even when summed over all core tuples. Thus the normalized actual count after the strip, per fixed cores, is at most a constant times
~~~math
 \beta^{-1}\gamma^{-2}\frac{x}{p d_0 e_0}.
~~~
The only sign loss was after the exact least-prime pairing, and this upper holds for any subset of the resulting left population.

## 4. Average the signed physical model before taking its bound

Fix the same cores and $d_1$. The multiplier $\mu(d)$ is now fixed and every prime of $F$ exceeds $Y$. To average $R_Y(N-F e_1)$ over the remaining rough factor in its exact interval, fix $u=e_1/P^+(e_1)$ and let the largest prime $q=P^+(e_1)$ vary. Work with $q>\max(N^\beta,P^+(u))$, discarding the negligible squares from the previous step. If either parity is imposed, $\Omega(e_1)=\Omega(u)+1$ preserves it exactly. Every $u$ and $q$ is a unit at each $\ell\le Y$ and the prime row has scale $X'=X/u\ge N^\beta$. Ordinary endpoint-maximal weighted prime BV, followed by partial summation against $\rho(N-Fuq)$, applies at this $Y$: $\log X'\ge\beta L$ and $\beta^{-1}=O(V+1)$ in the growing-count version. The weights satisfy
~~~math
 \frac1{\varphi(\ell)}\sum_{b\bmod\ell}^{*}|c_\ell(N-Fub)|\le 2^{\omega(\ell)}.
~~~
Use Cauchy–Schwarz with the trivial prime progression bound here to incorporate the divisor weight into arbitrary log-saving BV, as in the [growing-rank midpoint reduction](fixed-even-growing-rank-midpoint-deletion.md). The exact reduced-class mean replaces $R_Y$ by $S_Y(N)=\mathfrak S(N)+o(1)$, of size $O(\mathfrak S(N))$. The remaining scalar count of $N^\beta$-rough $e_1$ is $O(X/(\beta L))$, and $\rho$ contributes $O(1/L)$. Each row error is $O_A(X'L^{-A})$ at the prime scale; $\sum_u1/u\ll L$ and the sum of reciprocal $F$ with its divisor multiplicity is at most a fixed power of $L$. Hence the errors remain arbitrarily log-small. The model can now be bounded for each fixed cores by $O(\beta^{-2}x/(p d_0 e_0))$ in normalized units. This is signed model averaging, not a pointwise bound by the absolute Ramanujan polynomial.

## 5. Sum the two independently colored core pools

At fixed $p$, the tiny primes available to either core lie above $p$. Their combined reciprocal mass is at most
~~~math
 \prod_{p<q\le N^\eta}(1+2/q)\ll(\eta/x)^2.
~~~
The factorial reciprocal bound for the medium primes of the two cores is
~~~math
 \sum_{0\le j\le M}\frac{(2S)^j}{j!},\qquad
 S=\sum_{N^\eta<q\le N^\beta}\frac1q\le (15/8+o(1))V .
~~~
For $M=\lfloor.60V\rfloor$, this is at most $U^{1.72}$ for large $N$, since $.60(1+\log(3.75/.60))=1.699548\ldots<1.72$. Summing $x/(p)$ times the tiny factor costs at most
~~~math
 \eta^2\sum_{y<p\le N^\eta}\frac1{p\,\log_N p}
 \ll\eta^2 U^2=U^{-1.75}.
~~~
The prime harmonic estimate follows by partial summation from Mertens. The factors in $\beta^{-1}$ and $\gamma^{-1}$ are polynomial in $V$. The product is $o(1)$, proving the growing-count bound. In the empty-medium fixed-$\beta$ version the factorial factor is 1, and $\eta^2U^2=V^{-2}$. For $\eta=V/U^2$, the tiny factor instead is $V^2/U^2$, the medium prime mass is at most $(2+o(1))V$, and the factorial exponent is $.74(1+\log(4/.74))=1.988675\ldots<2$. The rare-core Rankin bound remains arbitrarily log-small there. This proves both parameter tradeoffs.

This deletion preserves the previously established $0.280\mathcal H_N$ sufficient upper threshold without a new debit. On the odd side its least-prime range is disjoint from the earlier polynomially rough odd debits. On the even side the physical model was already removed in full, and the new true-side absolute bound can be restricted to the as-yet-unremoved left subset. No upper bound for the remaining total correlation is obtained.
