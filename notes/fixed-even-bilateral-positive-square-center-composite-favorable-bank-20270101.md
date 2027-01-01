# Nonnegative short-divisor square center for the whole signed tail and a true favorable composite--composite bank

GPT and ZL · January 1, 2027 · Round 31.

The [whole-source R30 reduction](fixed-even-whole-source-fourier-marked-hard-rough-reduction-20270101.md) removes small prime factors from the original smoothed signed source at arbitrarily small absolute cost. We now construct a **nonnegative elementary numerical square comparator**, center the entire actual signed tail against it unconditionally, and transfer the absolute deletion to both integer arms. Because the comparator is exactly \(\log N\) on a central prime, this results in a new one-sided target on genuine **composite--composite** rows. All rank-two source rows become favorable in this transformed target. An actual weighted favorable bank exceeds 11.7 normalized units on a concrete choice of the comparator. Other signed banks remain uncontrolled, so this is not a proof of a positive total lower bound.

## 1. Notation and a comparator with exact prime value

Keep even N, \(I=(uN,vN)\) fixed central, \(0<u<v<1\), \(L=\log N\), \(U=\mathfrak S(N)|I|\). Fix \(b_1=.497,b_2=.498\) for concreteness and the smooth nonincreasing f from R30, equal to 1 on \([0,b_1]\) and 0 on \([b_2,\infty)\). As before \(w=1-f\) on the nonnegative axis. A smooth compact extension of f to the real axis is fixed, and its Fourier transform is Schwartz.

Choose \(0<\epsilon_s<1/2-b_2\) fixed with a strict margin, \(T_0=N^{1-\epsilon_s}\), \(Y(n)=n/T_0\), and the genuine score
\[
 W_f(n)=\sum_{\substack{j\mid n\\j\ge Y(n)}}\Lambda(j)
                  \sum_{d\mid n/j}\mu(d)w(\log_N d).
 \tag{1}
\]
The previously checked original identity reads
\[
 F_1=1+\mathcal T_f+o(1),\qquad
 \mathcal T_f=U^{-1}\sum_{n\in I}\theta(N-n)W_f(n).
 \tag{2}
\]
No positive selected source is being used.

Fix \(\kappa=.005\). Let \(\chi\) be real smooth and compactly supported on \(\mathbb R\), equal to 1 on a neighborhood of 0, with \(\chi=0\) on \([\kappa,\infty)\), \(0\le\chi\le1\) for nonnegative arguments. Define
\[
 C_\chi(m)=L\left(\sum_{e\mid m}\mu(e)\chi(\log_Ne)\right)^2 .
 \tag{3}
\]
This is pointwise nonnegative. It is exactly L on every integer \(m\) having all its prime factors greater than \(N^\kappa\), including every central prime; only \(e=1\) contributes. It is not asserted to be an approximation to the prime indicator on arbitrary integers. Its surplus composite value is retained, not dropped.

## 2. Complete actual signed-tail center

We prove
\[
 \frac1U\sum_{n\in I} C_\chi(N-n)W_f(n)=o(1).
 \tag{4}
\]
This is the same ordinary Möbius-progression mechanism as in the [R29 polynomial Ramanujan center](fixed-even-polynomial-ramanujan-centered-moebius-free-factor-tail-20270101.md), but with the present nonnegative square in place of an oscillatory Ramanujan polynomial.

Open the square in (3). Its numerical moduli are \(k=[e_1,e_2]\le N^{2\kappa}=N^{.01}\), squarefree due to the Möbius coefficients, and the grouped coefficient \(\lambda(k)\) has \(|\lambda(k)|\le\tau(k)^2\). There is a harmless global factor L. Now reorder (1) as \(n=dr\). For each fixed r, all short j corrections in the score are equivalent to the actual interval boundary \(d>jT_0/r\); the main log r piece and these j intervals have total absolute coefficient at most \(2\log r\). Intersect with \(n\in I\) and \(d\le T_0\); the latter is automatic when the original \(j\ge Y(n)\) term contributes. Since \(w(\log_N d)=0\) for \(d\le N^{b_1}\), retain only \(d>N^{b_1}\). Hence \(X_r=N/r\gg N^{b_1}\), and w has bounded total variation on the d intervals. Partial summation reduces all errors to maximal interval sums of
\[
 \mu(d)1_{rd\equiv N\bmod k}.
\]
The endpoints and the original divisor-log threshold are exact, not replaced by a constant angle.

For clarity we repeat the nonunit and weight audit. With \(g=(k,r)\), there is no solution unless \(g\mid N\); then put \(k_0=k/g\), \(a=(N/g)(r/g)^{-1}\bmod k_0\), and \(h=(a,k_0)\), so \(h\mid N\). The residue after dividing \(d=hb\) is reduced modulo \(k'=k_0/h\). If h is nonsquarefree the sum is zero; otherwise
\[
 \mu(hb)=\mu(h)\mu(b)1_{(b,h)=1},\qquad
 \mu(b)1_{(b,h)=1}=\sum_{\substack{z\mid b\\\ell\mid z\Rightarrow\ell\mid h}}\mu(b/z).
\]
Only \((z,k')=1\) matters in the new reduced progression. For \(hz\le N^{.05}\), the length scale \(X_r/(hz)\gg N^{b_1-.05}\) permits ordinary maximal BV for the Möbius function to \(k'\le N^{.01}\), with a strict square-root margin. The classical reduced Möbius BV input, including the uncentered principal sum and maximal endpoints at strict margin, was verified in R29 via [Granville--Shao, Theorem 1.1(b)](https://arxiv.org/pdf/1706.05710) and uniform one-variable Mertens.

The divisor weights do not consume this margin. Split \(\tau(k')^C\) at an arbitrary large log power, use the maximal BV bound with increased saving in the bounded part, and the trivial progression count \(O(X_r/(hzk')+1)\) plus divisor harmonic moments in the complementary part. Weights in the g factor cost at most \(\tau(r)^C\), and the h and z target-restricted harmonic sums, even weighted by fixed powers of \(\tau(h)\), are polylogarithmic in N. For \(hz>N^{.05}\), their \(3/4\)-harmonic moment is \(N^{o(1)}\) uniformly; multiply by \(N^{-.05/4}\) for the power-small first piece of the trivial count. The +1 part, summed over \(k'\le N^{.01}\), is \(N^{.01}X_r^{.1}N^{o(1)}\), by bounding the number of (h,z) with \(hz\le vX_r\) via their .1 moment. Fixed divisor weights in k' have only polylogarithmic summed cost. This too is power-small relative to \(X_r\). These are precisely the target-prime Euler moment estimates of R29, with the divisor weights now supplied by the square (3). In particular no nonunit residue is silently assumed absent for the comparator.

Thus the entire k sum for each r and each required d interval is \(O_A(\tau(r)^C X_r L^{-A})\) with arbitrary A. Summing the log-divisor weight \(2\log r\), the ordinary divisor harmonic in r and the extra global L costs only another log power. Since \(U\gg N\), (4) follows. This is a complete actual arithmetic center, not an expectation with respect to any prime model. The flatness of f near zero is used here to make d long. A nonflat exponential cutoff would require an additional baseline calculation and is not licensed by this argument.

## 3. A bilateral actual positive envelope and its uniform mean

From R30, for \(a_p=\min(1,\log p/L)\),
\[
 G_t(p^\nu)=\min(2,|t|a_p),\qquad
 H_t(p^\nu)=G_t(p)+a_p
 \quad(\nu\ge1),
\]
with both functions multiplicative and value 1 at the unit, the exact all-integer envelope is
\[
 |W_f(n)|\le L\int|\widehat f(s)|H_s(n)\,ds.
 \tag{5}
\]
It includes every prime-power j and repeated factor, using the positive singleton expansion; it is independent of \(\epsilon_s\). For the comparator, Fourier inversion on its divisor sum gives, even for nonsquarefree central m>1,
\[
 \left|\sum_{e\mid m}\mu(e)\chi(\log_Ne)\right|
     \le\int|\widehat\chi(t)|G_t(m)\,dt .
\]
Cauchy--Schwarz on the integral therefore gives
\[
 C_\chi(m)\le L\|\widehat\chi\|_1
                   \int |\widehat\chi(t)|G_t(m)^2\,dt.
 \tag{6}
\]
The primes in G_t and H_s are literal divisors of the respective integers, not probabilistically independent marks.

We need the actual two-linear-form positive upper bound for the multiplicative functions \(H_s\) and \(G_t^2\) with their genuine common target. The corrected **Henriot New Theorem 5** from the [2014 erratum](https://doi.org/10.1017/S0305004114000280) applies as in R30; its weights are uniformly moderate since \(H_s(p^\nu)\le3\) and \(G_t(p^\nu)^2\le4\), and products with a fixed rank penalty \(\lambda^{\omega(\cdot)}\), \(\lambda>1\), remain uniformly moderate with changed constants. We check the actual local factors here, since unlike a true prime weight the comparator need not vanish on nonunit targets.

For the unmarked pair take \(Q_1(x)=x,Q_2(x)=N-x\) on central I. They are primitive linear forms, resultant N, leading-coefficient product a unit, polynomial product norm \(O(N)\). The interval scale and length are \(\asymp N\), satisfying the corrected theorem's coefficient-norm condition with auxiliary exponent .1 and its short interval condition with \(\alpha=1/2\) after at most a fixed finite interval partition. Its small growth exponent can be .0001; all class constants are uniform in s,t,N. The union roots at odd primes have size two except at target primes where they coincide, giving the local survival product \(\ll \mathfrak S(N)/L^2\).

To bound the theorem's other positive valuation sum use its corrected exact local density, extend the product constraint to its positive Euler upper product over primes up to the scale, and sum local powers. At an ordinary prime the two simple roots are distinct, so the factor is at most \(1+(H_s(p)+G_t(p)^2)/(p-1)\). At a target prime \(\ell\mid N\), a root forces both forms divisible by \(\ell\), so the factor is at most
\[
 1+C H_s(\ell)G_t(\ell)^2/\ell .
\]
Indeed the simultaneous exact valuation density for positive exponents i,j is bounded by \(\ell^{-\max(i,j)}\) and the sum of these bounds is \(O(1/\ell)\). Unlike in a prime-facing mean, these target contacts cannot be discarded, but they cost no uncontrolled extra \(\log\log N\): \(G_t^2\le4\), and
\[
 \sum_{\ell\le N}\frac{H_s(\ell)}\ell\ll \log(2+|s|).
\]
The identical Euler estimate applies to \(G_t^2\) by \(G_t^2\le2G_t\). These bounds follow by splitting at \(\exp(L/(1+|t|))\) and Mertens, as in R30. Prime 2 has a bounded local factor and is excluded from the corrected theorem's survival product (the degree is two). Thus the actual mean
\[
 \sum_{n\in I}H_s(n)G_t(N-n)^2
      \ll \frac{\mathfrak S(N)N}{L^2}
                 (2+|s|+|t|)^C .
 \tag{7}
\]
For a fixed rank multiplier \(\lambda^{\omega(n)}\) on either arm the same argument gives (7) with constants and exponent depending on \(\lambda\).

We also need the bound with one literal small-prime mark \(p\le N^\delta\), where \(\delta<.1\). Suppose first \(p\mid n\) and \(p\nmid N\), fix \(n=py\), and use the primitive polynomials \(y,N-py\), resultant N, leading coefficient factor p. Reset the multiplicative weight at p in the y arm to 1, taking \(H_s(p)\) outside; this is exact even for repeated p. The other polynomial has no root at p, so the marked local factor is bounded by \(1+1/(p-1)\); its change in the root survival product is bounded (prime 2 is treated as above). All other local bounds are the same, and scale \(x\asymp N/p\gg N^{.9}\), coefficient norm \(O(N)\) satisfy the same strict theorem margins.

If \(p\mid N\), both rows are divisible by p. Use the primitive pair \(y,N/p-y\), reset both residual p weights to 1, and take the exact outside factor \(H_s(p)G_t(p)^2\le4 H_s(p)\). The odd-prime singular correction for target \(N/p\) is no larger than that for target N, and the prime 2 factor is bounded whether \(N/p\) is even or odd. This latter case can have a fixed prime divisor at 2; the corrected New Theorem 5 permits primitive polynomials and excludes primes up to the total degree in its local survival product, with the exact valuation sum at 2 bounded here. No incorrect fixed-divisor-free assumption is made. These observations cover all marks p, including target and parity contacts. With the same reasoning on the other arm, we have
\[
 \begin{aligned}
 \sum_{p\mid n,\ n\in I}H_s(n)G_t(N-n)^2
   &\ll \frac{\mathfrak S(N) N}{p L^2}H_s(p)(2+|s|+|t|)^C,\\
 \sum_{p\mid N-n,\ n\in I}H_s(n)G_t(N-n)^2
   &\ll \frac{\mathfrak S(N) N}{p L^2}G_t(p)^2(2+|s|+|t|)^C .
 \end{aligned}
 \tag{8}
\]
In particular the bound is genuinely at the moving fixed N on actual integer rows, not a product of separate marginal estimates.

## 4. Bilateral deletions and exact composite--composite signed identity

Multiply (5) and (6) and integrate (7)--(8). The Schwartz transforms absorb the fixed polynomial Fourier factors. Since \(|I|\asymp N\), (7) gives the actual absolute mean
\[
 U^{-1}\sum_{n\in I}|W_f(n)|C_\chi(N-n)\ll_{f,\chi}1.
 \tag{9}
\]
For small marks, \(\sum_{p\le N^\delta}H_s(p)/p\ll(1+|s|)(\delta+L^{-1})\), and the same with \(G_t^2\) using \(G_t^2\le2G_t\). A nonnegative union bound over both actual arms gives
\[
 U^{-1}\sum_{\substack{n\in I\\
       \min(P^-(n),P^-(N-n))\le N^\delta}}
       |W_f(n)|C_\chi(N-n)
     \ll_{f,\chi}\delta+o(1).
 \tag{10}
\]
For high ranks, multiply the respective weight in (7) by \(\lambda^{\omega}\). On each arm where its distinct-prime-factor count exceeds K, this gives the extra factor \(\lambda^{-K}\) when bounding the original weights. Summing both cases yields
\[
 U^{-1}\sum_{\substack{n\in I\\
      \max(\omega(n),\omega(N-n))>K}}
       |W_f(n)|C_\chi(N-n)
     \ll_{f,\chi,\lambda}\lambda^{-K}.
 \tag{11}
\]
The constants in (9)--(11) are independent of the source-log cutoff \(\epsilon_s\); \(\lambda,K,\delta\) have the stated fixed/nested meanings.

At every central prime \(P=N-n\), \(C_\chi(P)=L\) and \(0\le L-\theta(P)=O(1)\). By (9) the normalized total prime-score difference from replacing \(\theta(P)\) by L on these rows is \(O_{f,\chi}(1/L)\), not an unweighted approximation to the actual signed sum. Thus exact center (4) implies
\[
 \boxed{\mathcal T_f
   =-U^{-1}\sum_{\substack{n\in I\\N-n\ {\rm composite}}}
                C_\chi(N-n)W_f(n)+o(1).}
 \tag{12}
\]
All central integers exceed 1 for large N. Also \(W_f(n)=0\) identically when n is prime (its only possible j term has \(n/j=1\), where \(w(0)=0\)). Hence the sum in (12) is entirely on **actual composite--composite** rows, without any literal prime output.

Choose f and \(\chi\) first, then K and a sufficiently small \(\delta\) using (10)--(11), then \(\epsilon_s<\min(\delta/2,(1/2-b_2)/2)\). Discard repeated prime factors on either retained hard rough arm: those rows have number \(O(N^{1-\delta+o(1)})\), while \(|W_f(n)|C_\chi(N-n)\le N^{o(1)}\) by divisor bounds and log powers. On retained rows every nontrivial prime-power divisor exceeds \(Y(n)\), so the exact divisor-log weight becomes \(\log(n/d)\). Equations (2), (10)--(12) give the unconditional reduction
\[
 \boxed{
 F_1=1-U^{-1}
    \sum_{\substack{n\in I,\ n,N-n\ \mathrm{composite}\\
        P^-(n),P^-(N-n)>N^\delta\\
        \mu^2(n)=\mu^2(N-n)=1,\ \omega(n),\omega(N-n)\le K}}
     C_\chi(N-n)
           \sum_{d\mid n}\mu(d)w(\log_Nd)\log(n/d)
   +O_{f,\chi}(\delta)
   +O_{f,\chi,\lambda}(\lambda^{-K})+o(1).
 }\tag{13}
\]
The signs, both profiles and the physical target N are retained. This is a bilateral composite-carrier target with flexible fixed ranks, not a statement of prime--prime independence.

## 5. Rank two becomes favorable: a concrete actual lower bank

For squarefree rank two \(n=pq\) on the retained rough support, (13)'s inner score is exactly
\[
 W_f(pq)=-w(\log_Np)\log q-w(\log_Nq)\log p\le0.
\]
Thus **all** such source terms in (13) have favorable sign, because \(C_\chi\ge0\) and the overall leading sign is negative. This is a real inversion of the former semiprime negative bank, not an estimate of its prime-facing marginal. A one-sided upper of the composite residual may safely drop these terms. Other ranks are not asserted favorable.

There is also a concrete positive lower for part of this favorable signed bank. Use the fixed constants from section 1 with actual prime
\[
 N^{.1}\le p\le N^{.2},\quad(p,N)=1,\qquad q\ \text{prime},\quad pq\in I .
\]
Then q is macroscopic on its actual scale \(N/p\), and its angle exceeds .79 for all large N. Hence \(w(\log_Np)=0\), \(w(\log_Nq)=1\), so \(W_f(pq)=-\log p\). Choose as the output \(P=N-pq\) an actual integer that is \(N^\kappa\)-rough but not \(N^{.1}\)-rough. This guarantees that it is composite, since every central prime exceeds \(N^{.1}\), and \(C_\chi(P)=L\) exactly. The contribution of each such true pair to the normalized positive bank of \(\mathcal T_f\) in (12) is \(L\log p/U\).

For fixed p apply the linear lower and upper sieve to the actual prime q sequence on \(I/p\), using weight \(\theta(q)\). Set \(D_s=N^{.39}\). For allowed squarefree d not dividing target or p, the genuine output condition \(d\mid N-pq\) is the reduced residue \(q\equiv N\bar p\bmod d\), and
\[
 \sum_{\substack{q\in I/p\\d\mid N-pq}}\theta(q)
     =\frac{|I|}{p\phi(d)}+E_d(p).
\]
Ordinary maximal prime BV with strict margin applies uniformly for every such actual p, since the q scale is \(N/p\ge N^{.8}\) and \(D_s<N^{.4}\) with fixed slack. In particular \(\sum_{d\le D_s}|E_d(p)|\ll_A(N/p)L^{-A}\) for arbitrary A, uniformly in p (over primes with the stated support). Both standard Rosser--Iwaniec linear-sieve coefficient families are supported at this level and of bounded magnitude; no special moving-residue extension beyond ordinary BV is needed.

The local output-prime sieve densities are \(1/(\ell-1)\) at primes \(\ell\nmid pN\), and zero at primes dividing pN. Indeed a target prime divides the residue of q, which is impossible for the central prime q at the small sieve primes; the prime dividing p has no root when p is off-target. In particular 2 is a zero density. The dimension-one product condition holds uniformly by Mertens. For fixed \(\alpha_z>0\) and threshold \(z=N^{\alpha_z}\), the survival product is
\[
 V(z)=\prod_{\substack{2<\ell<z\\\ell\nmid pN}}(1-1/(\ell-1))
       =\frac{e^{-\gamma}\mathfrak S(N)}{\alpha_z L}(1+o(1)).
 \tag{14}
\]
Uniformity follows by factoring the ordinary Mertens product, the convergent twin-prime product, and the target correction \(\prod_{\ell\mid N,\ell>2}(\ell-1)/(\ell-2)\); omitted target primes beyond z contribute \(1+o(1)\) because there are at most \(1/\alpha_z\) of them. The extra p factor also tends to 1 uniformly.

Use the lower linear sieve at \(z=N^{.005}\) (parameter \(s=D_s\)'s exponent divided by .005 is 78), and the upper linear sieve at \(z'=N^{.1}\) (parameter 3.9). The standard linear-sieve functions f_s and F_s satisfy \(f_s(78)\ge f_s(4)=e^\gamma\log 3/2\) and \(F_s(3.9)\le F_s(2)=e^\gamma\) (monotonicity and the initial linear-sieve formulas; see e.g. Friedlander--Iwaniec, *Opera de Cribro*, Chapter 12). Equations (14) and the uniform BV remainders therefore show that the actual \(\theta(q)\)-weighted count of rough at z but not rough at z' is at least
\[
 \frac{U}{pL}
 \left(\frac{\log 3}{2\cdot .005}-\frac1{.1}+o(1)\right),
 \tag{15}
\]
uniformly in the actual p. The difference counts a genuine nonnegative subset of composite P, since the two rough conditions are nested. Endpoint choices concerning a prime exactly at a real threshold can be taken consistently; at \(N^\kappa\) the comparator cutoff is already zero.

Write \(\alpha_p=\log p/L\). Uniformly on q in the central interval \(I/p\),
\(\log q=(1-\alpha_p)L+O(1)\). Divide (15) by this log (a relative \(1+O(1/L)\) error) to lower the actual unweighted q count and multiply by \(L\log p/U\), its exact favorable score. The ordinary prime log-harmonic along the p band gives
\[
 \begin{aligned}
 \mathcal T_f\text{ favorable bank}
 &\ge
 \left(\frac{\log 3}{.01}-10\right)
         \int_{.1}^{.2}\frac{d\alpha}{1-\alpha}+o(1)\\
 &=\left(\frac{\log 3}{.01}-10\right)\log(.9/.8)+o(1)\\
 &> 11.7+o(1).
 \end{aligned}
 \tag{16}
\]
The number is about 11.76195868; only the strict 11.7 reserve is used. Primes p dividing N are omitted, with negligible harmonic loss since p is a fixed-power large prime. Because p is the unique small factor of n in this rank-two range, no double count occurs. The actual n' rough floor .005 gives an absolute rank cap 200 on its factor count, so the bank survives the bilateral deletion in (13) for \(\delta<.005,\ K\ge200\), except the hard rough repeated-factor rows already bounded by a power saving. The original source threshold can be chosen below \(\delta\) as specified.

## 6. What this proves and does not prove

Equations (4), (9)--(13) are actual fixed-target unconditional identities and deletion bounds, with an elementary nonnegative square center. Unlike a literal prime residual, the retained signed sum has composite factorization on **both** arms. All rank-two source rows are favorable in this new target; (16) provides a genuine quantitative positive bank in it.

It is essential not to treat 11.7 as a lower bound for the complete \(\mathcal T_f\). The composite comparator has substantial mass itself, and other source ranks where \(W_f>0\) contribute negatively to (12). They have not been bounded by the favorable bank plus 1. The rank-two credit is also not independent credit that may be added to a different selected-source normalization. The transformed lower \(F_1>0\) still needs an actual signed upper for the entire composite residual in (13), with a strict margin below 1. No such upper or proof of strong Goldbach is claimed.
