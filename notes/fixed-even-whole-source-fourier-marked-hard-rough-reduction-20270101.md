# Whole-source hard rough reduction by a marked Fourier bound on the actual smooth signed tail

GPT and ZL · January 1, 2027 · Round 30 supplement.

We remove in actual normalized absolute value all rows having a sufficiently small prime factor, after smoothing the **original signed** source cutoff of [Round 28](fixed-even-sharp-source-localization-moebius-prime-tail-20270101.md). Unlike the sharp-cutoff hard-floor simplification in the [other Round 30 note](fixed-even-sharp-tail-large-prime-collapse-hard-rank-signs-20270101.md), the parameter order here allows the original source cutoff to be chosen *after* the retained rough floor. The error is \(O_f(\delta)\), independent of the source-prime cutoff parameter once the latter lies inside its valid range. This is not a lower bound for the remaining hard rough signed tail.

## 1. Fix the cutoff function first

Let \(N\to\infty\) through even integers, \(I=(uN,vN)\) fixed central, \(0<u<v<1\), \(L=\log N\), and \(U=\mathfrak S(N)|I|\), as before. Fix constants
\[
 0<b_1<b_2<1/2
\]
with \(b_1,b_2\) near half if desired (for example .497, .498). Fix a smooth nonincreasing cutoff f on the nonnegative real axis, \(f=1\) on \([0,b_1]\), \(f=0\) on \([b_2,\infty)\), and \(0\le f\le1\). Extend it smoothly to a compactly supported function on \(\mathbb R\), without changing its nonnegative-axis values. Put \(w(x)=1-f(x)\) on the nonnegative axis. Use the Fourier convention \(f(x)=\int_{\mathbb R}\widehat f(t)e^{itx}\,dt\); thus \(\widehat f\) is Schwartz.

Separately choose a fixed \(0<\epsilon_s<1/2-b_2\), with a positive strict margin in that inequality, and put
\[
 T_0=N^{1-\epsilon_s},\qquad Y(n)=n/T_0 .
\]
The original divisor average in [Yang, Lemma 3.1](https://hexagonmath.org/pdf/2612.07812v1), checked in Round 28, applies with cutoff \(D=N^b\) for every \(b\in[b_1,b_2]\). Its largest numerical modulus is \(\le N^{b_2+\epsilon_s}\), below half with strict slack; the remaining ordinary harmonic length \(T_0/N^b\) is at least \(N^{1-\epsilon_s-b_2}\) of fixed positive power. The signed Mertens cancellation for its ordinary baseline is uniform for these b, since every lower convolution endpoint is bounded below by the fixed power \(N^{b_1}\); the original prime-power switch costs \(N^{-\epsilon_s/2+o(1)}\). These are the same arguments already given in R28, with the indicated uniform endpoints.

Represent \(f(\log_N d)=\int_{b_1}^{b_2}(-f'(b))1_{d\le N^b}\,db\). The weights are nonnegative and integrate to 1. Integrate the sharp identity of R28 over b; all errors just discussed are uniform on this compact interval, for the fixed \(\epsilon_s\). Reordering the exact divisor-log weight as in R30 yields
\[
 F_1=1+\frac1U\sum_{n\in I}\theta(N-n) W_f(n)+o(1),
 \tag{1}
\]
\[
 W_f(n)=\sum_{\substack{j\mid n\\j\ge Y(n)}}\Lambda(j)
                  \sum_{d\mid n/j}\mu(d)w(\log_N d).
 \tag{2}
\]
This is the original actual signed source identity; no positive-source measure or periodic prime-correlation hypothesis enters. The upper cutoff \(d\le T_0\) follows automatically from \(d\mid n/j\) and \(j\ge Y(n)\). In particular (2) is exact for all integer n on I, including repeated prime factors and every admissible prime power j. We keep that exact cutoff throughout the estimate.

## 2. An all-integer positive multiplicative envelope, including the marked prime itself

For a prime p put \(a_p=\min(1,\log p/L)\) and \(g_t(p)=\min(2,|t|a_p)\). The extra truncation in \(a_p\) above N merely gives a globally defined moderate multiplicative function; it has no effect for actual divisors of n in I.

For each contributing j in (2), write \(m=n/j\). If \(m=1\), the inner term is zero because \(w(0)=0\). If \(m>1\), complete Möbius cancellation gives
\[
 \sum_{d\mid m}\mu(d)w(\log_Nd)
 =-\int_{\mathbb R}\widehat f(t)
             \prod_{p\mid m}(1-e^{it a_p})\,dt ,
 \tag{3}
\]
where the factors are once per distinct prime, even for nonsquarefree m. Its absolute value is at most the integral of \(|\widehat f(t)|\prod_{p\mid m}g_t(p)\).

It is important not to discard the j marker or introduce a factor depending adversely on its lower cutoff. Write the actual \(n=\prod p^{e_p}\); since \(\Lambda(j)\) vanishes unless \(j=p^k\), split such j between \(k<e_p\) and \(k=e_p\). In the first case m retains every distinct prime of n, and their summed weight divided by L is no larger than
\[
 \sum_{p\mid n}(e_p-1)a_p\le \log n/L\le1.
\]
In the second case m loses exactly p, and at most one such j occurs per p, with weight \(\Lambda(p^{e_p})/L=a_p\). Enlarging the nonnegative bounds by allowing all these values regardless of the exact threshold gives
\[
 \frac{|W_f(n)|}{L}
 \le \int |\widehat f(t)|
   \left\{\prod_{p\mid n}g_t(p)
           +\sum_{p\mid n}a_p\prod_{\substack{q\mid n\\q\ne p}}g_t(q)
   \right\}dt .
\]
Both the zero-marker term and every singleton term appear in the positive expansion of \(\prod_{p\mid n}(g_t(p)+a_p)\). Thus define the nonnegative multiplicative \(h_t\) by
\[
 h_t(p^\nu)=g_t(p)+a_p \quad(\nu\ge1),\qquad h_t(1)=1 .
\]
We obtain the clean exact-row upper envelope
\[
 \boxed{|W_f(n)|\le L\int_{\mathbb R}|\widehat f(t)|h_t(n)\,dt .}
 \tag{4}
\]
This includes p=j, all repeated factors, and all prime-power j. No squarefree assumption, no reset of the whole high-angle prime range, and no lower-source-cutoff constant is involved. Since \(h_t(p^\nu)\le3\) for every p,\(\nu\), these functions belong to a uniformly moderate multiplicative class, independent of t and N.

## 3. Uniform actual marked-prime weighted upper bound

We prove for every fixed \(0<\delta<.1\), uniformly for \(t\in\mathbb R\) and every prime \(p\le N^\delta\) with \((p,N)=1\), that
\[
 \sum_{\substack{n\in I\\p\mid n}}
       \theta(N-n)h_t(n)1_{(n,N)=1}
 \ll \frac{\mathfrak S(N) N}{p L}\,h_t(p)\,(2+|t|)^C .
 \tag{5}
\]
The constants are absolute (apart from the fixed central interval); in particular they do not depend on \(\epsilon_s\), f, p, t, or \(\delta<.1\). We provide the discriminant check explicitly.

First, at an actual reflected central prime, n is odd since N is even and \(N-n\gg N\). If \((n,N)>1\), that macroscopic reflected prime divides N; only \(O(1)\) such n exist, and their total contribution to (1) is negligible by the crude bound \(|W_f(n)|\le\tau(n)\log n=N^{o(1)}\). Thus it is legitimate to impose the target-unit mask in the entire main calculation. Marks p=2 or p dividing N are absent from these rows.

For an off-target mark p, put \(n=p(2z+1)\) on the odd rows; then the two primitive linear polynomials in z are
\[
 Q_1(z)=2z+1,\qquad Q_2(z)=N-p(2z+1).
\]
The actual z interval has length and scale \(\asymp N/p\), and is contained in a fixed finite union of intervals with \(x^\alpha<y\le x\), \(x\asymp N/p\), say \(\alpha=1/2\). The coefficients and product norm of the Q_i are \(O(N)\), the resultant is \(2N\), and the leading-coefficient product is \(-4p\). The polynomials are primitive: \((2p,N-p)=1\) for this odd p off the even target. They are distinct irreducible linear forms. The bad primes for leading coefficients or cross-resultants are contained in \(2pN\). Both values are odd.

Reset the local weight at the marked prime in the residual function: let \(h_{t,p}(q^\nu)=h_t(q^\nu)\) for \(q\ne p\), and \(h_{t,p}(p^\nu)=1\), with an additional zero mask at every prime dividing N. Then \(h_t(n)1_{(n,N)=1}=h_t(p)h_{t,p}(Q_1(z))\). This exact factorization holds regardless of whether p also divides \(Q_1(z)\). Let the other nonnegative multiplicative weight be
\[
 R(q)=1_{P^-(q)>N^{.1}}1_{(q,N)=1}
\]
(with \(R(1)=1\)). On the actual target-unit rows, \(\theta(Q_2(z))\le L R(Q_2(z))\). Both residual weights are uniformly moderate (\(h_{t,p}(q^\nu)\le3\), \(R(q^\nu)\le1\)); their product is in the fixed class required by Henriot, for any fixed sufficiently small auxiliary growth exponent.

Apply the unconditional upper theorem of [Henriot, Nair--Tenenbaum bounds uniform with respect to the discriminant](https://arxiv.org/pdf/1102.1643), in the corrected form **New Theorem 5** of the [2014 erratum, pp. 375--377](https://doi.org/10.1017/S0305004114000280). In particular we use its exact local valuation-density sum and not an uncorrected discriminant lower theorem. Its short-interval and coefficient-norm conditions hold with \(\alpha=1/2,\delta_H=.1\) and a fixed small growth exponent \(e_H<\alpha/(50g(g+1/\delta_H))\), \(g=2\). Indeed \(x\asymp N/p\gg N^{.9}\), whereas \(\|Q_1Q_2\|^{\delta_H}=O(N^{.1})\). All these constants, and the growth-class bounds, are uniform as p and t vary.

Here is the actual specialization of the positive upper bound. The local product from the theorem is \(\prod_{2<\ell\le x}(1-\nu(\ell)/\ell)\), where \(\nu(\ell)\) is the number of union roots of the two forms. It has one root at every target prime \(\ell\mid N,\ell>2\) (two forms coincide there), one root at the marked prime p (the other form is a nonzero constant modulo p), and two roots at all other odd primes. Consequently
\[
 \prod_{2<\ell\le x}(1-\nu(\ell)/\ell)
 \ll \frac{\mathfrak S(N)}{L^2}
\]
by Mertens and \(\log x\asymp L\). The extra factor from the marked prime is at most \((p-1)/(p-2)\le2\). The theorem excludes primes up to the degree 2 in this product, consistent with the parity restriction. This is the Goldbach singular series, not an extra uncontrolled factor from target primes.

For completeness check the remaining positive valuation sum in that theorem. Drop its product constraint \(n_1n_2\le x\) after placing all primes occurring in either variable at \(\ell\le x\), producing a nonnegative Euler product. The corrected local function counts the exact designated p-adic valuation(s) modulo \(\ell^{1+\max(\nu_1,\nu_2)}\), with the other form nondivisible if its designated valuation is zero. At an ordinary prime \(\ell\nmid2pN\), the two simple roots are distinct, so both valuations cannot be positive, and the density of either designated valuation \(\nu\ge1\) is at most \(\ell^{-\nu}\). That local factor is at most
\[
 1+\frac{h_{t,p}(\ell)+R(\ell)}{\ell-1}.
\]
At every target prime \(\ell\mid N\), the explicit weight masks make **all positive-valuation terms zero**, including simultaneous-root terms; its remaining factor is 1. At the off-target marked prime p, the only possible root comes from \(Q_1\), which has a unit leading coefficient there and hence the same density bound; the reset weight gives factor at most \(1+1/(p-1)\). At 2 both forms are odd so its factor is 1. This checks all leading-coefficient and resultant contacts, including the correction addressed by the erratum. No coarse \(\prod_{\ell\mid N}(1+C/\ell)\) factor is inserted.

The product of the rough output increments is \(O(1)\), since they vanish at primes \(\ell\le N^{.1}\) and \(\sum_{N^{.1}<\ell\le N}1/(\ell-1)=O(1)\). The first-arm increments obey
\[
 \prod_{\ell\le x}\left(1+\frac{h_t(\ell)}{\ell-1}\right)
 \ll (2+|t|)^C .
 \tag{6}
\]
Indeed \(\sum_{\ell\le N}a_\ell/(\ell-1)\ll1\) by the prime log harmonic. For \(T=1+|t|\le L\), split at \(e^{L/T}\): below it \(\min(2,|t|\log\ell/L)\le T\log\ell/L\), with bounded harmonic sum after multiplication by \(T/L\); above it use 2 and Mertens to get \(O(\log(2T))\). If \(T>L\), the full sum of \(2/(\ell-1)\) is already \(O(\log(2T))\). These estimates are uniform in N and t, and the marked-prime reset is an additional bounded factor only. This proves (6).

The corrected Henriot upper bound is therefore \(O(\mathfrak S(N)N/(p L^2)(2+|t|)^C)\) for the actual two nonnegative residual weights. Multiply by \(L h_t(p)\) for the true reflected-prime weight and exact mark. This gives (5), with all parameters checked.

## 4. Remove all actual small-factor rows in absolute value

Sum (5) over primes \(p\le N^\delta\). The union bound is legitimate because the envelope and weights are nonnegative; multiple marks only overcount. Also
\[
 \sum_{p\le N^\delta}\frac{h_t(p)}p
 \le (1+|t|)\frac1L\sum_{p\le N^\delta}\frac{\log p}{p}
 \ll (1+|t|)(\delta+L^{-1}).
\]
Combine with (4), integrate over t, and use the Schwartz decay of \(\widehat f\). After dividing by \(U=\mathfrak S(N)|I|\asymp\mathfrak S(N)N\), this gives
\[
 \boxed{
 \frac1U\sum_{\substack{n\in I\\P^-(n)\le N^\delta}}
      \theta(N-n)|W_f(n)|
 \ll_f \delta+o(1).}
 \tag{7}
\]
The \(O(1)\) exceptional rows where the reflected prime divides N were handled separately. Every actual row, including repeated small prime factors, has been accounted for. The constant is independent of \(\epsilon_s\). This is an absolute actual prime-facing error bound for the signed original source; it is not a statement about an independent or harmonic model.

In particular the older, weaker proposed finite-difference argument deleting rows with many subexponential small primes is unnecessary here: (7) removes the *union of all small-prime marked rows*, even those containing only one such factor and even where that factor is the source-log marker j.

## 5. Hard rough signed reduction with source-independent order of choices

Fix f as in section 1 first. For any desired prescribed positive absolute error, choose the fixed rough-floor exponent \(\delta>0\) sufficiently small using (7). Only **then** choose the original source parameter
\[
 0<\epsilon_s<\min(\delta/2,(1/2-b_2)/2).
\]
This is allowed by section 1, and does not worsen the bound (7). In particular we are no longer forced to put the retained floor below the source-log threshold.

On all retained rows \(P^-(n)>N^\delta\), every nontrivial prime-power divisor of \(n/d\) exceeds \(Y(n)\), so the exact J in (2) reduces to the complete divisor logarithm. Thus
\[
 W_f(n)=\sum_{d\mid n}\mu(d)w(\log_N d)\log(n/d)
\]
on those actual rows. Prime-power repeats there can be discarded in actual normalized absolute value, since their count is \(O(N\sum_{p>N^\delta}p^{-2})\), and \(\theta\le L,\ |W_f|\le\tau(n)L\). Therefore we have proved the following unconditional reduction:
\[
 \boxed{
 \begin{aligned}
 F_1={}&1+\frac1U
 \sum_{\substack{n\in I\\P^-(n)>N^\delta\\\mu^2(n)=1}}
       \theta(N-n)
       \sum_{d\mid n}\mu(d)w(\log_Nd)\log(n/d)\\
 &\hspace{5mm}+O_f(\delta)+o(1),
 \end{aligned}}
 \tag{8}
\]
for the stated fixed parameter order and uniformly in even N. The finite residual prime rank is at most \(1/\delta\), independent of N. In particular the retained score no longer involves the literal j cutoff or source-prime marker.

On squarefree retained n the score may equivalently be written
\[
 \mu(n)\sum_{r\mid n}\mu(r)\log r\,
                   w(\log_N n-\log_N r).
\]
No smooth weights have been transferred from the unrelated selected positive source. The error \(O_f(\delta)\) is an actual signed-tail debit differentiated from it.

The limitation is crucial: the constant in (7)--(8) depends on the chosen smooth cutoff f and can grow rapidly when its transition becomes extremely narrow. One cannot assert that a fixed large floor such as .147 is attainable at negligible error, nor exchange limits to replace the fixed f by the dynamic sharp half cutoff at no cost. The other Round 30 hard-.147 sign result is a separate restricted statement. To deduce eventual Goldbach positivity from (8) one would still need a lower bound for this true finite-rank signed residual strictly above \(-1\), with enough strict margin to absorb the actual \(O_f(\delta)\) debit. No such bound has been proved here. This is not a proof of any new strong Goldbach range.
