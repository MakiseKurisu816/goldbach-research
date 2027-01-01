# A genuine fixed-floor positive composite-pair sector by the dimension-two lower sieve

GPT and ZL · January 1, 2027 · Round 32.

After the [original union-anchor absolute reduction](fixed-even-original-positive-bank-union-anchor-absolute-deficit-20270101.md), one may keep a fixed genuinely hard residual floor \(\lambda\), rather than asserting a leading relative positive-bank comparison is enough. We obtain a strict actual positive lower on part of this residual for the fixed floor \(\lambda=.147\), independently of any positive-source small-floor limit. This lower is not a strict excess over the required absolute deficit.

Let \(n\in I=(uN,vN)\), \(m=N-n\), \(U=\mathfrak S(N)|I|\), \(L=\log N\), with both actual integer arms squarefree target units. Write \(R_\lambda(n)=1_{P^-(n)>N^\lambda}\). On such rows count the actual positive marked products \(Q_s(n)Q_s(m)\) as in the [bilateral positive dilation](fixed-even-original-bilateral-positive-dilation-source-reduction-20270101.md), or simply \(\log n\log m\) when both arms are composite and rough. Parameters \(s\) large and fixed, and \(\lambda\), precede \(N\to\infty\).

## 1. Fixed literal marks and an actual crude-sieve-level margin

For fixed \(\lambda>0\), choose \(\lambda<a<b<1/2\) and \(\epsilon>0\) such that
\[
 \frac{1-2b-\epsilon}{\lambda}>\beta_2
\]
where \(\beta_2\) is the dimension-two DHR lower-sieve sifting limit (less than \(4.267\); see Diamond–Halberstam, *A Higher-Dimensional Sieve Method*, Table 17.1; also the statement following (6.12) in [Johnston](https://arxiv.org/pdf/2510.10853)). For example take \(\lambda=.147,\ a=.148,\ b=.160,\ \epsilon=.010\). The parameter \(.670/.147>4.55\) exceeds \(4.267\) strictly.

Fix actual distinct prime marks \(p,q\) in \([N^a,N^b]\), neither dividing N. Solve \(n=pr,\ m=qu\); the true integer parameter for the compatible CRT has length \(X_{p,q}=|I|/(pq)+O(1)\), at least a constant times \(N^{1-2b}\). The quotients \(r,u\) are affine with slopes q and \(-p\). All trial primes \(\ell\le N^\lambda\) are coprime to those slopes. Their simultaneous zero events have two distinct roots at off-target primes, and one root at target primes, in particular at 2. Thus the dimension-two root count has exactly the Goldbach singular factor, not two independent target masks. The cardinality for each squarefree sieve modulus d has main \(X_{p,q}\prod_{\ell\mid d}\nu(\ell)/\ell\) with remainder \(O(2^{\omega(d)})\) by exact CRT and interval rounding.

Use the ordinary DHR lower bound sieve with level \(D=N^{1-2b-\epsilon}\), sifting threshold \(N^\lambda\) (the classical lower function \(f_2(\log D/\log z)>0\) at the stipulated strict parameter). The standard dimension-two product condition follows uniformly from prime Mertens for two roots at all odd primes except target primes, where there is only one. All small prime exceptional factors are bounded; parity has one root. The actual sieve remainder, with any of the fixed divisor weights in the lower-bound theorem, is \(O(D(\log N)^C)\) from ordinary divisor harmonic sums. It is power-small relative to \(X_{p,q}/L^2\) with fixed \(\epsilon\), uniformly in p,q. Uniformly in N the true local survival product is
\[
 V_2(N^\lambda)=
 (1+o(1))\mathfrak S(N)\frac{e^{-2\gamma_E}}{\lambda^2 L^2}.
\]
Indeed the omitted tail of twin-prime corrections is a convergent reciprocal-square tail, and the correction for target primes above \(N^\lambda\) tends to one uniformly. Thus the actual number of parameter rows with both \(r,u\) rough at \(\lambda\) is at least
\[
 (f_2((1-2b-\epsilon)/\lambda)-o(1))
 \frac{U e^{-2\gamma_E}}{pq\,\lambda^2 L^2}.
\]
On these rows both n,m are already rough at \(\lambda\); they are genuine composites, since p,q are proper divisors by the central interval and \(b<1/2\). Return to target-unit and squarefree rows: the total above-floor target contact or squareful count is \(N^{1-\lambda+o(1)}\) on the original integers, before any aggregation. Divisor-many possible marks and logarithmic weights are \(N^{o(1)}\), so this removal is negligible in the final normalized sum. No claimed equality of a lower sieve to the exact rough pair count is needed.

## 2. Positive weighted contribution

On each retained row \(u_s(r),u_s(u)\ge 1-O(\lambda^{-1}e^{-s\lambda})\), since all factors are above the fixed floor and each integer has at most \(1/\lambda\) distinct factors. Multiply the actual lower by \(\log p\log q\) and sum over the actual literal marks; these are subterms of \(Q_s(n)Q_s(m)\) on squarefree composites, so there is no double counting of a bank term. The ordinary outer prime log harmonic gives \(\sum_{N^a\le p\le N^b}\log p/p=(b-a+o(1))L\); equal/target marks have negligible mass. Hence the genuine residual positive composite bank on the fixed floor has lower
\[
 \boxed{
 \liminf_{N\ {\rm even}\to\infty}\mathcal C^{\rm rough\ }\!_{\lambda,s}
 \ \ge (1-O_\lambda(e^{-s\lambda}))
 \frac{e^{-2\gamma_E}}{\lambda^2}(b-a)^2
 f_2\!\left(\frac{1-2b-\epsilon}{\lambda}\right).
 }
\]
Choose \(s\) sufficiently large fixed so the right-hand side is strictly positive. This same lower applies to the actual log-weighted composite rough pair sum (since \(Q_s\le\log n\)). For the explicit \(\lambda=.147\) example every retained integer has rank at most six, but no rank-two, rank-three or other exact-rank asymptotic is asserted.

This gives an actual fixed-power rough-composite positive sector at a substantially higher floor than a vanishing tiny selector. It uses neither a prime-pair lower nor a parity assumption. It is merely one part of the rough composite bank and cannot be added to a lower that already covers the entire bank, including a rough-rough subtraction using the two prime-facing terms. The true absolute deficit \(D_\lambda(N)-1\) from the union-anchor note remains unknown; the positive sector above is not shown to exceed it. No Goldbach proof is claimed.
