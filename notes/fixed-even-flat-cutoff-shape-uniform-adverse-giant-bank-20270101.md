# Actual adverse rank-three bank forced by a flat half-cutoff in the bilateral composite center

GPT and ZL · January 1, 2027 · Round 31 supplement.

The [nonnegative bilateral square-center note](fixed-even-bilateral-positive-square-center-composite-favorable-bank-20270101.md) transformed the whole original signed tail into a sum on actual composite--composite rows. Rank two in that transformed target has favorable sign. We record a complementary **rigorous obstruction to universal pointwise favorable sign**: every admissible flat cutoff with the same fixed near-half plateau/support has an actual adverse rank-three bank. Its normalized adverse weight exceeds .036, independently of the detailed smooth transition shape. This does not bound the total adverse mass, or contradict the previously exhibited favorable bank >11.7.

## 1. The forced score shape

Use the original fixed central interval I, \(U=\mathfrak S(N)|I|\), \(L=\log N\), \(b_1=.497,b_2=.498\). Let f be any admissible fixed nonincreasing smooth cutoff with values 1 on \([0,b_1]\) and 0 on \([b_2,\infty)\), \(0\le f\le1\), and \(w=1-f\). The original smooth signed source score on the retained hard rough rows is
\[
 W_f(n)=\sum_{d\mid n}\mu(d)w(\log_Nd)\log(n/d).
\]
Use the same \(\chi\) square center with support cap \(\kappa=.005\):
\[
 C_\chi(m)=L\left(\sum_{e\mid m}\mu(e)\chi(\log_Ne)\right)^2 .
\]
On an actual integer all of whose prime factors are \(>N^{.005}\), \(C_\chi=L\). Recall that the transformed tail is
\[
 \mathcal T_f=-U^{-1}\sum_{n,N-n\ {\rm composite}}C_\chi(N-n)W_f(n)+o(1).
 \tag{1}
\]
The sign W_f>0 is therefore adverse.

Put \(F(x)=(1-x)f(x)\). For squarefree \(n=pqr\in I\) with actual prime angles
\[
 a=\log_N p\in[a_0,a_1]=[.0002,.0004],\qquad
 x=\log_N q\in[b_1-a,b_2],
\]
the third prime r has angle \(1-a-x+O(1/L)>.5015\) for all sufficiently large N. Thus every divisor containing r is outside the support of f, whereas \(f(a)=1\). Use the complete Möbius log identity \(\sum_{d\mid n}\mu(d)\log(n/d)=0\) for composite n. The exact four terms of f on the factors 1,p,q,pq then yield
\[
 W_f(n)/L = F(x)-F(x+a)-a+O(1/L)
          =: B(a,x)+O(1/L).
 \tag{2}
\]
Here the \(O(1/L)\) only accounts for \(\log_Nn=1+O(1/L)\) on the fixed central interval. The cutoff itself is kept. The original source-log threshold in (1) can be chosen below a retained rough floor \(\delta<a_0\) as in Round 30, so the complete log score on these literal factors is valid.

There is a uniform lower for the positive part of B integrated over x. Since \(F(x)=1-x\) on the plateau and \(F(x)=0\) on \([b_2,\infty)\),
\[
 \begin{aligned}
 \int_{b_1-a}^{b_2} B(a,x)_+\,dx
 &\ge \int_{b_1-a}^{b_2}(F(x)-F(x+a)-a)\,dx\\
 &=\int_{b_1-a}^{b_1} F(x)\,dx
       -\int_{b_2}^{b_2+a}F(x)\,dx-a(b_2-b_1+a)\\
 &=a(1-b_2)-a^2/2\\
 &\ge .5018a .
 \end{aligned}
 \tag{3}
\]
In particular every allowed f has some positive W_f profiles in this genuine rank-three giant sector. The inequality (3) is independent of its transition shape.

## 2. Realize the positive-score profiles on actual composite--composite rows

For each actual p,q in the above bands with \((pq,N)=1\), fix \(m=pq\). The real prime r is on \(I/m\), scale \(X=N/m\gg N^{.5016}\). On its sequence weighted by \(\theta(r)\), sieve the actual integer \(N-mr\). At every allowed squarefree d coprime to mN, \(d\mid N-mr\) is exactly the reduced moving class \(r\equiv N\bar m\bmod d\). Ordinary maximal prime BV applies uniformly for each actual pair p,q at the fixed numerical level \(D_s=N^{.24}\), with strict slack below \(\sqrt X\); the remainders sum to \(O_A(XL^{-A})\). The local densities are \(1/(\ell-1)\) at primes not dividing mN and zero at those dividing mN. In particular there is no hidden target-unit assumption on a nonzero residue: target primes would require r to be that prime, which cannot happen at the small sieve primes on this central r scale.

The ordinary dimension-one local product through \(z=N^\nu\), for fixed positive \(\nu\), is uniformly \((e^{-\gamma}+o(1))\mathfrak S(N)/(\nu L)\), as in the favorable bank proof. The two additional possible excluded primes p,q are fixed-power large and contribute \(1+o(1)\) uniformly. Large target primes beyond z also yield \(1+o(1)\). Use the lower linear sieve at \(\nu=.005\) (sieve parameter 48), and upper at \(\nu=.05\) (parameter 4.8). The explicit standard bounds \(f_{\rm lin}(48)\ge e^\gamma\log3/2\) and \(F_{\rm lin}(4.8)\le e^\gamma\) give the actual \(\theta(r)\)-weighted difference lower
\[
 \sum_{\substack{r\in I/m,\ r\ {\rm prime}\\
       P^-(N-mr)>N^{.005},\ P^-(N-mr)<N^{.05}}}\theta(r)
 \ge \frac{U}{pq L}
       \left(\frac{\log3}{.01}-20+o(1)\right).
 \tag{4}
\]
The same consistent strict or weak convention may be used for the two rough thresholds; a threshold equality has no effect on the limiting coefficient. In particular the subset counted by (4) consists of actual composite integers \(N-mr\) having \(C_\chi=L\); it does not count reflected primes. This is the same unconditional prime-sequence linear sieve as in the favorable bank proof, now with two frozen actual prime labels. The lower is uniform in them, not an unproved distribution theorem for products of primes.

Since \(\log r=(1-a-x)L+O(1)\) uniformly, convert (4) to an unweighted r count by division by this log. Weight only the true positive part of (2); the positive-part operation preserves the \(O(1/L)\) error of its normalized score. Multiplying by \(L^2 B(a,x)_+/U\), integrating the actual prime harmonic sums in p and q, and using (4) gives the following lower for the *adverse* positive-W contribution to the sum subtracted in (1):
\[
 \begin{aligned}
 &U^{-1}\sum_{\substack{p,q,r\ \mathrm{in\ the\ above\ literal\ bands}\\
                   N-pqr\ \mathrm{in\ the\ composite\ sieve\ subset}}}
                  C_\chi(N-pqr)\,(W_f(pqr))_+\\
 &\quad\ge
  \left(\frac{\log3}{.01}-20\right)
       \int_{a_0}^{a_1}\frac{da}{a}
       \int_{b_1-a}^{b_2}
        \frac{B(a,x)_+}{x(1-a-x)}\,dx+o(1).
 \end{aligned}
 \tag{5}
\]
To justify the prime harmonic step, on any fixed log-angle box \([c,d]\subset(0,1)\), the prime reciprocal measure tends to \(d\alpha/\alpha\) by partial summation and PNT. Here a and x lie in compact bands separated from zero, the endpoint \(b_1-a\) is continuous, and \(B(a,x)_+\) is continuous for fixed f. The double integral follows by log-fine rectangular approximation. The total \(O(1/L)\) score and sieve errors vanish uniformly in these fixed bands. Target primes p or q are omitted at negligible harmonic cost, since each exceeds the fixed power \(N^{a_0}\). The three ranges have disjoint actual angles, so no permutation overcount occurs.

For every a,x in these bands, \(x(1-a-x)\le(1-a)^2/4\le 1/4\). Insert (3) into (5):
\[
 \begin{aligned}
 \text{adverse positive-W weight}
 &\ge\left(\frac{\log3}{.01}-20\right)
                    4\cdot .5018\cdot .0002+o(1)\\
 &> .036+o(1).
 \end{aligned}
\]
The displayed coefficient before o(1) is approximately .0360738917163. The bound is uniform in the allowed f transition shape in its limiting coefficient (o(1) can depend on the fixed smooth f). Since \(N-pqr\) is .005-rough, its distinct-prime rank is at most 200; the bank survives the bilateral fixed-rank/floor reduction at \(K\ge200,\delta<a_0\), except the repeated-factor rows already bounded by a power saving.

## 3. Scope

This is an actual strictly adverse contribution to the transformed original signed tail, from a specific rank-three giant profile region, for any cutoff with this plateau/support. It demonstrates that universal pointwise nonpositivity of W_f on all retained composite profiles cannot be achieved merely by changing the smooth transition. The exponential cutoff with derivative nonzero at zero is outside this class and requires a separate source-baseline analysis.

The adverse bank above is only one of many sign sectors; it is compatible with both the previously proved favorable bank >11.7 and the possibility of further net positive compensation. No lower or upper sufficient for the entire signed sum, and no strong Goldbach proof, is asserted.
