# A single complete prime-modulus defect filter at a fixed even integer

**GPT and ZL.** This is an elementary exact alias filter with a known averaged calibration. It does not determine the sign of the surviving Jacobi-weighted prime traces. It is an alternative to, not a saving to be added to, the multidenominator delta-symbol transition.

Let N tend to infinity through specified even integers, L=log N, and let q be ANY prime with sqrt(N)<q<=2sqrt(N) and q not dividing N. Such primes exist for all large N by the prime number theorem. No averaging over either N or q is used in the claimed remainder. Choose a fixed real even smooth eta with support compactly inside (-1,1), eta(0)=1 and int eta=1; e.g. convolve the indicator of [-1/2,1/2] with a nonnegative even smooth function supported in [-1/10,1/10] of integral one. Use e(x)=exp(2 pi i x) and etahat(t)=int eta(s)e(-ts)ds.

Define the actual weighted prime-pair count C(N)=sum_{p+p'=N} (log p)(log p')/L^2, ordered and unrestricted in the split. For chi mod q put
```
 B_chi(t)=sum_{p<=N+q, p!=q} (log p/L) chi(p)e(tp/q).
```
Let tau_q(chi)=sum_a^* chi(a)e(a/q), G_q(chi;n)=sum_a^* chi(a)e(na/q). The complex matrix entry below is kept WITH its phases:
```
 T_q(N) = (q-1)^(-3) sum_{chi,psi mod q:
                     chi!=1, psi!=1, chi psi!=1}
        tau_q(barchi) tau_q(barpsi) G_q(chi psi;-N)
        int_R etahat(t)e(-tN/q) B_chi(t)B_psi(t) dt .
```
Thus every one of the three characters has exact primitive conductor q. The conclusion is, uniformly in the chosen q in the displayed range,
```
 C(N) = N/L^2 + T_q(N) + o(N/L^2).
```
The constant is 1 because int eta=1. It is the local mean across *nearby integers*, not the fixed-target singular series S(N), and the assertion is about the full logarithmically weighted prime-pair count, not the previous .998 hard central window. It immediately gives the sufficient test T_q(N)>-(1-epsilon)N/L^2 for any fixed epsilon>0 and sufficiently large N. The estimate necessary to pass that test is not proved. The proof need not invoke GRH.

## A. Exact filter and the local mean

Let R(m)=sum_{a+b=m} Lambda(a)Lambda(b) for positive integers. Consider the physical sum
```
 Z_q = 1/(q-1) sum_{|u|<q} eta(u/q)c_q(u) R(N+u)/L^2.
```
Since q is prime, c_q(0)=q-1, while c_q(u)=-1 at every other integer in this support. Therefore it is exactly the central weight R(N)/L^2 minus the weighted mean over 0<|u|<q, with divisor q-1. This simple identity is why an observed reduction to a single modulus must not be reported as progress on the unknown sign.

Use A. Perelli and J. Pintz, [On the exceptional set for Goldbach's problem in short intervals, Theorem 1](https://doi.org/10.1112/jlms/s2-47.1.41); the [publisher's first-page facsimile](https://londmathsoc.onlinelibrary.wiley.com/cms/asset/aab65540-7832-4b61-a7f6-eeb16f7dad05/jlms_s2-47.1.41.fp.png) displays the exact definition and range. For X^{1/3+epsilon}<=H'<=X the squared discrepancy over even m in [X,X+H'] between R_X(m) and m S(m) sums to O_A(H' X^2 log^{-A}X), for each fixed A. Its R_X is the actual Lambda-convolution with the two summands <=X. Apply with X=N-q, H'=2q, choosing e.g. epsilon=1/12. The difference to unrestricted R there is O(q L^2) uniformly, because a removed summand lies between X and X+2q and each product is O(L^2). For odd m one argument of a nonzero Lambda product must be a power of 2, whence R(m)=O(L^3), and put S(m)=0. Thus Cauchy-Schwarz bounds the error in the normalized, eta-weighted NONZERO-shift average by o(N/L^2). This is not application of an almost-all result to the specific point u=0.

For completeness the required mean of S is uniform. Write C_2=prod_{p>2}(1-1/(p-1)^2), a(d)=mu(d)^2 prod_{p|d}1/(p-2) on odd squarefree d, zero otherwise. Then
```
 S(m)=2 C_2 1_{2|m} sum_{d|m, d odd} a(d).
```
On the progression u=-N mod 2d, the smooth eta sum is q/(2d) int eta+O_eta(1). This follows by summation against the ordinary progression discrepancy, uniformly in d. For d<=2N, sum |a(d)|<<log N by Mertens' theorem; the missing tail of sum a(d)/d is O(N^{-1+o(1)}). Finally C_2 sum a(d)/d=1 by the individual factors. This proves sum_{|u|<q} eta(u/q) S(N+u)=q int eta+O(log N) uniformly in N, and omitting u=0 affects it by O(S(N))=O(log log N). Replacing N+u by N incurs o(N) in the normalized unscaled mean, since q=O(sqrt(N)). Altogether Z_q=R(N)/L^2-N/L^2+o(N/L^2).

## B. Actual prime trace and character deletions

For every m under consideration replace R(m)/L^2 by the convolution of a_p=(log p)/L on genuine primes p<=N+q, p!=q. Prime powers other than primes contribute O(sqrt(N)L^C) per shift, and removing the single prime q changes O(1) pairs. The total absolute coefficient mass of the filter is <=1+2q||eta||_infty/(q-1)=O(1); thus the replacement costs o(N/L^2). It also makes every input a unit modulo q. Let C^*(m) denote this convolution, a_p=0 outside the allowed primes. Fourier inversion of the exact eta and completion of all q-1 unit numerators now give exactly
```
 1/(q-1) sum_{x,y} a_x a_y eta((x+y-N)/q)c_q(x+y-N)
  = (q-1)^(-3) sum_{chi,psi mod q}
      tau_q(barchi)tau_q(barpsi)G_q(chi psi;-N)
        int etahat(t)e(-tN/q) B_chi(t)B_psi(t)dt .
```
Taking only the nonprincipal triple changes this value by O(N/q), with a constant depending only on eta, not on the target. Indeed, when the first character is principal, its additive coefficient is -1/(q-1); completing the other arm on actual primes gives physical kernel -c_q(y-N)/(q-1)^2, INCLUDING the overall normalization of the filter. For each y there are O(q) eligible x, and sum_{y<=N+q}|c_q(y-N)|<<N+q. The constants a_x,a_y are uniformly bounded. This costs O(N/q), and the second principal arm is identical.

For the full product-principal fiber the doubly completed physical kernel, including the outside normalization, is c_q(-N)c_q(x+y)/(q-1)^2. To verify it, expand both individual Gauss sums and sum over chi with psi=barchi; the unit equation between the two dummy residues leaves a complete sum at x+y. Here c_q(-N)=-1, by construction. In |u|<q, sum_u |c_q(N+u)|=O(q), because there are at most two multiples of q in any such interval. The number of ordered (x,y) at a fixed sum is O(N), so once more the absolute cost is O(N/q). All pairwise intersections of these three classes are the unique double-principal term, whose physical kernel is c_q(-N)/(q-1)^3; its total is O(N/q^2). Inclusion-exclusion therefore removes the full union at o(N/L^2), without assuming entrywise cancellation on a remaining partial fiber. This establishes the stated fixed-N identity.

The usefulness and the limitation are the same: one may now investigate a bilinear Jacobi sum at any one chosen prime near sqrt(N), but resolving its sign would have to distinguish the central count from its smooth interval mean. The identity does not imply that a favorable prime modulus already exists.

## C. A polylogarithmic prime modulus and positive Fourier weight (ordinary RH)

There is a genuinely smaller family of character labels if one takes the triangular offset weight eta(s)=(1-|s|)_+. Its Fourier transform is (sin(pi t)/(pi t))^2 (extended at zero), hence Fourier inversion remains absolutely convergent and the averaging multiplier itself never changes sign. This variant uses the usual RH for the Riemann zeta function, a special case of [formal result 384](https://github.com/openai/math/blob/main/lean/docs/384.md).

Choose any prime q not dividing N in [L^2 log L,2 L^2 log L]. There is one for all sufficiently large N, since the sum of logs of all primes in that interval exceeds log N. The same formula C(N)=N/L^2+T_q(N)+o(N/L^2) holds with this eta and q; there are now only O(L^4(log L)^2) ordered pairs in the explicit trace. This is a reduction of the actual conductors and label count, not a speedup for computing the trace: the archimedean oscillation e(tp/q) now has scale N/q, which is much larger. No cancellation in the surviving nonprincipal triple is deduced.

Instead of using Perelli–Pintz here, use [D. A. Goldston, Linnik's theorem on Goldbach numbers in short intervals (1990), Theorem (5)–(6)](https://doi.org/10.1017/S001708950000937X). His R_P(n) is exactly the genuine sum of (log p)(log p') over ordered prime pairs; no prime powers are present. He proves that the difference between sum_{|u|<=q}(q-|u|)R_P(N+u) and q^2N is bounded by J(N,q)+O(qN)+o(q^2N), where J is the ordinary Selberg mean square of prime counts in moving intervals of length q. The stated RH estimate of Selberg is J(N,q)<<q N L^2. Our q/L^2 tends to infinity, so the triangular mean including the center is (1+o(1))N after dividing by q^2. Removing the center from the normalized mean costs at most R_P(N)/(q L^2)<<N/q=o(N/L^2), using the trivial R_P(N)<=N L^2. Removing the single prime q likewise changes each normalized convolution by O(1). The exact alias and the principal/principal-product deletions of Section B need only q=o(N) and q/L^2 tending to infinity, so their errors are o(N/L^2) here as well. For an unconditional triangular version Goldston also records J(N,q)=o(q^2N) for q>=N^{1/6+epsilon} in the applicable range; the original square-root case in Sections A–B is already unconditional.
