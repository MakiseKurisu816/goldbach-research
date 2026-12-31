# Unique literal near-half prime and its adverse residual profile

GPT and ZL · January 1, 2027 (Round 18). An unconditional narrowing of the actual remaining Type II source, and a direct one-sided sufficient condition for the ordinary binary isolation. It uses [the numerical CRT Vaughan center](fixed-even-two-output-numerical-crt-and-vaughan-center-20270101.md) and the [nonnegative cutoff isolation](fixed-even-positive-cutoff-and-literal-modulus-anomaly-20270101.md). No joint sign estimate on the final residual is claimed.

## 1. Asymmetric smooth Vaughan cutoffs

Keep ordinary short slopes r, long x, fixed margin r≤N^(.5-epsilon), central n=N-rx. The output rough floor is Z_0=exp(L^(1-kappa)), 0<kappa<1 fixed, which does not change actual central primes. Let eta>0 tiny fixed relative to epsilon and the other ordinary cutoff margins, and take
\[
 b=1/2-\eta,\quad a=\eta/2,\quad V=N^b,\qquad
 h(d)=f(\log d/(aL)),
\]
where f is smooth, 0≤f≤1, equal to 1 on [0,1/2], zero on [1,infty). Write mu_s=mu h, mu_l=mu(1-h), Lambda_s=Lambda 1_{ell≤V}. Vaughan's exact convolution identity at central n>V, with this smooth d split, gives
\[
 R_{Z_0}(n)\Lambda(n)
 =R_{Z_0}(n)\left[
 \sum_{d\mid n}\mu(d)h(d)\log(n/d)
 -\sum_{\substack{d\ell\mid n\\\ell\le V}}\mu(d)h(d)\Lambda(\ell)
 \right]
 +T_{\eta}(n),
\]
\[
 T_\eta(n)=R_{Z_0}(n)\sum_{\substack{d\ell\mid n\\\ell>V}}
                  \mu(d)(1-h(d))\Lambda(\ell).
\]
Indeed use log=1*Lambda and mu_l*1=delta−mu_s*1. The omitted Lambda_s(n) is zero on the central interval. All selected Type I products have exponent at most a+b=.5−eta/2. Expand the exact output rough blocker with cap N^omega, choose omega and the deep x sieve exponent u small relative to eta. The true numerical CRT of Round 17 applies to the entire rectangle because max{2(a+b+omega),a+b+omega+rho}+u<1 with strict slack. The Type I harmonic is still c_Z0+O_A(L^-A): both the rough signed moment and its log derivative with h follow by partial summation from the previous uniform Mertens identities at fixed-power endpoints, since h=1 below N^(a/2). In particular h has no variation at subpower angles; the term M_Z(h) times the large small-Lambda harmonic up to V disappears. The genuine mixed and paired model centering proof is unchanged: all selected d,ell factors exceed Z0 and the output local product and harmonic exceptional errors are the same. Thus for the actual deep measure U_y,
\[
 V_y(T_I-B)=o(\sigma^2 XH^2/L)
\]
at fixed eta (B is the Ramanujan model of Round 16–17). We do not need to remove another short product bank: every T_eta selected product already exceeds N^(b+a/2), near half. The precise complementary formula below is sharper than treating that product alone.

Prime powers and nonsquarefree R_Z0 outputs are negligible by actual counting N sum_{p>Z0}p^-2 and fixed divisor moments, as in Round 17. Work on the remaining squarefree central n. Since ell>V, every contributing Lambda factor is a **literal prime q>V**. There are at most two such primes, since b>1/3. Write m=n/q and
\[
 w_h(m)=\sum_{d\mid m}\mu(d)h(d).
\]
For composite n, m>1, and the complete divisor mu-sum vanishes, so
\[
 T_\eta(n)=-R_{Z_0}(n)
               \sum_{\substack{q\mid n,\ q>V\\q\ {\rm prime}}}
                       \log q\,w_h(n/q).
 \tag{1}
\]
On a true prime n the exact T_eta is zero (do not extend the composite formula to m=1 in that case). If a composite residual m≤N^(a/2), h=1 on all divisors, hence its summand in (1) is zero. This also excludes a literal q endpoint so high that the remaining nonunit residual is below N^(a/2).

## 2. Entire two-tag bank can be paid in the original linear correlation

If n=pq m with two distinct literal p,q>V, both exceed N^a, so neither can occur in a divisor retained by h. Consequently
\[
 T_\eta(n)=-R_{Z_0}(n)\log(pq)\,w_h(m),
 \qquad m\le N^{2\eta}.
\]
This includes the literal semiprime m=1. We remove **all** such rows using the actual original linear correlation, not by claiming a small deep variance for an omitted bank.

The harmonic budget of this smooth cutoff is uniform in decreasing eta:
\[
 \sum_{m\le N^{2\eta}}\frac{|w_h(m)|}{m}\ll_f1 .
\]
For the Fourier formula at angle log m/(aL), open the product of |1−exp(i s log p/(aL))| at the distinct prime factors. Its positive reciprocal Euler product is bounded by the exponential of
\[
 \sum_{p\le N^{2\eta}}\frac{\min(2,|s|\log p/(aL))}{p-1}
 \ll \log(2+|s|)+O(1+\log(2\eta/a)).
\]
Here 2eta/a=4 is fixed, and PNT/partial summation provide a uniform fixed-parameter asymptotic; the usual absolute polynomial bound handles Fourier tails. Integrating the fixed smooth f gives the asserted bound, without an inverse power of eta. Restricting to the actual native rough m or omitting target primes only decreases it.

For the actual dyad, choose q the smaller tag, N^b<q≤sqrt N. Fix literal r,m,q. If (r,mq)>1 the actual residue is impossible (r is target-unit), and mq itself is target-unit on the retained x domain. Otherwise
\[
 x\equiv N/r\pmod {mq},\qquad p=(N-rx)/(mq)
\]
is an affine form in the progression parameter. The long variable x is actual prime or fixed hard-rough in the original weighted isolation; p is a true prime. The progression has length at least \(X/(mq)\gg N^{\epsilon-2\eta-o(1)}\). Choose eta≪epsilon and a positive sieve trial floor of sufficiently small fixed power independent of decreasing eta, below the actual long rough floor if appropriate. A genuine two-form positive sieve in this parameter gives
\[
 \#\{x\ \text{on actual long support},p\ {\rm prime}\}
 \ll_{\epsilon,\delta}\frac{\sigma X}{mqL^2}.
\]
The forms are primitive because r,mq are coprime target units and their determinant is N; if a local obstruction exists the count is zero. For a root at a prime dividing one slope only, the standard local factor has inflation at most 1+C/p. The actual r is hard rough and mq is native Z_0-rough; their large factor reciprocals have negligible sum. The two-form upper and its raw interval remainder are uniform because this parameter length retains a fixed power margin. Thus this is an actual count, not a product of two prime marginals.

In the source isolation write b_r for the normalized short weight, bounded at fixed cutoff, and c_x for the actual long weight with |c_x|≪L (either theta(x) or Lw(x)). The amplitude of the omitted output is at most L|w_h(m)|. Summing the preceding genuine upper, the weighted absolute dyad debit is
\[
 \ll \sigma XH
       \left(\sum_{N^b<q\le\sqrt N,\ q\ {\rm prime}}\frac1q\right)
       \left(\sum_{m\le N^{2\eta}}\frac{|w_h(m)|}{m}\right)
 \ll_{\epsilon,\delta,f}\eta\,\sigma N/L +o(\sigma N/L).
\]
The first harmonic is log(1/(2b))+o=O(eta). Its constants and the preceding interval margins do not deteriorate as eta decreases. Summing O(L) dyads costs O(eta sigma N), which can be made arbitrarily small by eta→0 **after** the original isolation's fixed cut parameters and then N→infty at each eta. This avoids any loss from needing the deep variance parameter gamma to shrink with eta.

We have thus reduced the original Goldbach isolation to a single-output signed correlation, at scale sigma N globally, with the remaining actual output
\[
 \boxed{\ 
 G_\eta(n)=-R_{Z_0}(n)1_{\{n\ {\rm composite},\
 q>N^{1/2-\eta}\ {\rm unique\ prime\ factor}\}}
       \log q\,w_h(n/q).
 \ }
\]
Here q is literal and unique; n/q>N^(a/2) when the term is nonzero. Indeed the complete TI center changes the original linear isolation by o(sigma N) via Cauchy on the actual long support; the two-tag bank just deleted costs O(eta sigma N). It suffices to upper-bound the actual remaining signed correlation with the real short and long weights by a sufficiently small constant, or o(sigma N), with nested parameters. No lower or small variance for that remaining function has been obtained. Both tags were not approximated by independent divisors. A unique q in [N^b,sqrt N] cannot automatically be discarded: its residual may be of order sqrt N, and the absolute reciprocal w_h harmonic over this longer range is not uniformly small (indeed there is a barrier below).

## 3. Only actual adverse small-prime profiles matter for an upper

Use the positive weights u_s from Round 17's isolation if desired (this sacrifices its lower slope exponent as stated there). They may be used with the original Ramanujan mixed model, whose actual first mean on the retained hard rough slope is the same normalized A_t, and the preceding Type I center. Thus both real short and long weights can be nonnegative, while a null target demands a positive total of order sigma N.

On such weights, every remaining output with w_h(m)≥0 has G_eta≤0, so may be dropped for the one-sided upper. A potential positive debit must have w_h(m)<0. On the squarefree residual define its complete small profile
\[
 P=\prod_{p\mid m,\ p\le N^a}p,\qquad
 w_h(m)=\sum_{d\mid P}\mu(d)f(\log d/(aL))=w_h(P).
\]
This is an exact dependence on the literal full profile, regardless of the larger free residual. If P=1 the weight is 1; if P has one prime the weight is 1-h(p)≥0. If 1<P≤N^(a/2), the sum is zero. Hence every adverse row has a unique actual q>N^(.5−eta), plus **at least two distinct small residual primes in its true profile with total product >N^(a/2)**. The hard-power rough output bank carrying no such small factors, although nonnegligible for absolute covariance, is now benign for the one-sided signed correlation. This is a genuine smaller adverse support, not a claim that it has small mass.

## 4. Harmonic obstruction to simply smoothing away the adverse profiles

For the native subpower floor Z_0 and fixed a, set P over squarefree products of primes Z_0<p≤N^a (all such products, without a size cap). Exactly
\[
 \sum_P\frac{w_h(P)}P
 =\prod_{Z_0<p\le N^a}(1+1/p)
   \sum_{\substack{d\le N^a\\P^-(d)>Z_0}}
       \mu(d)h(d)\prod_{p\mid d}(p+1)^{-1}.
\]
Replace (p+1)^-1 by p^-1 at superlog cost since every selected prime exceeds Z0. The smooth rough Mertens main used in Type I is arbitrarily log-small. The Euler prefactor has only log-power size. Thus the full signed profile harmonic mass is o(1). But P=1 has weight +1, so the total *negative* harmonic mass is at least 1−o(1), for every such flat smooth cutoff. This is an algebraic harmonic statement, not a physical joint-profile lower bound.

A related stronger harmonic obstruction on long residuals follows directly from convolution. Fix T>a independent of a, let
\[
 H_{Z_0}(X)=\sum_{k\le X}R_{Z_0}(k)/k.
\]
Since R_Z0=1*(mu 1_{P^+≤Z0}), the ordinary harmonic sum and smooth reciprocal Rankin tail give, uniformly at fixed-power X,
\[
 H_{Z_0}(X)=V_{Z_0}\log X+C_{Z_0}+O_A(L^{-A}),\quad
 V_{Z_0}=\prod_{p\le Z_0}(1-1/p),
\]
where \(C_{Z_0}=V_{Z_0}(\gamma_E+\sum_{p\le Z_0}\log p/(p-1))\) is independent of X. For example the rounding error from harmonic sums and smooth divisors ≤X is paid by their count divided by X, bounded via the same tilt; the tail after X is superlog. Open w_h:
\[
 \sum_{m\le N^T}\frac{R_{Z_0}(m)w_h(m)}m
 =\sum_{d\le N^a}\frac{\mu(d)h(d)R_{Z_0}(d)}d H_{Z_0}(N^T/d)
 =1+o(1).
\]
Here the ordinary mass kills the log N^T and constant terms, and the derivative mass is c_Z0=1/V_Z0. Squareful rough m have negligible reciprocal weighted tail by sum_{p>Z0}1/p² and fixed divisor Euler weights. Yet m=1 contributes 1 and actual prime m∈(N^a,N^T] have w_h(m)=1 with harmonic log(T/a)+o(1). It follows that the negative harmonic mass through N^T is at least log(T/a)−o(1). Smooth flat cutoff optimization alone therefore does not make the entire adverse residual harmonic small as a decreases.

The favorable unique giant reduction is compatible with these obstructions: it removes many nonpositive arithmetic rows but still requires an actual bound/cancellation for the true adverse small-profile rows against the given r*x structure. No general Goldbach proof is claimed.
