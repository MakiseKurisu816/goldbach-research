# The shared-conductor remainder for the exact binary Goldbach count

**GPT and ZL.** This is about the two prime variables at the specified even integer itself. No denominator clipping, no average in the integer, no rough-composite proxy, and no sign estimate for the surviving term.

Let N tend to infinity through even integers, L=log N, and let G_0 count ordered pairs of primes adding to N with both primes in I=[.001N,.999N]. Let H=S(N)N/L^2, where S(N)=sum_{q>=1} mu(q)^2 c_q(N)/phi(q)^2 is the usual binary singular series. Write xi=.998. Fix epsilon>0 (small) and F=N^{1/3-epsilon}. The formula below is
```
 G_0 = xi H + T^{common}_{>F}(N) + o(H).
```
Thus a strict lower margin T^{common}_{>F}/H > -xi+eta for every sufficiently large even N would give positive binary representations. No such bound is proved.

## 1. The exact kernel, scale and remaining scalar

Replace 1_I(p) by w(p/N), where 0<=w<=1 is a smooth symmetric cutoff on the central interval differing only in collars of length O(N/L^8) and normalized derivatives of fixed order j are O_j(L^{8j+O(1)}). The change in the true diagonal count is O(N/L^8+1) by trivial counting, without any pair-sieve assumption. Allow a slightly narrower or wider smooth compact support away from zero. Put
```
 S_chi(r) = sum_p w(p/N) chi(p)e(rp/N),
 Phi(r)= N int w(u)e(ru)/log(Nu) du,
 E_chi(r)=S_chi(r)-1_{chi principal}Phi(r).
```
A character modulo q is evaluated on central primes; all those primes exceed every modulus used below. If chi is imprimitive, its prime sum is therefore exactly the one for its inducing character. Set Q=sqrt(N)/L^B, k=N/Q^2=L^{2B}, choose a fixed even real smooth eta supported in [-1,1], eta(0)=1, and let K_x(y)=eta(y)h(x,y), with h and c_Q from [D. R. Heath-Brown, Theorem 1, Lemmas 4–6, 9](https://ora.ox.ac.uk/objects/uuid%3Abbd3c62f-f010-44b5-8be5-87e903fb0084/files/m7ec02df6e1b8303a66e7a6015ecb6044). Here c_Q=1+O_M(Q^{-M}), and h(x,y)=0 for x>max(1,2|y|). In particular, 0<q<=2Q suffices. For integer n multiply the author's exact delta identity by eta(n/Q^2); this equals the same delta, including n=0. With Khat_x(t)=int K_x(y)e(-ty)dy, Fourier inversion gives, EXACTLY,
```
 G_w= c_Q/N sum_{q<=2Q} int_R Khat_{q/Q}(r/k)e(-r)
               sum_{a mod q}^* e(-Na/q) P_q(a,r)^2 dr,
 P_q(a,r)=sum_p w(p/N)e(ap/q+rp/N).
```
The 1/N is (1/Q^2)(dr/k) after setting r=k t. In particular **all numerators really are complete** throughout this formula, unlike clipped Farey arcs.

For a character let d(chi) denote its primitive conductor and tau_q(chi)=sum_{b mod q}^* chi(b)e(b/q); G_q(chi;n)=sum_b^* chi(b)e(nb/q). For fixed sufficiently large B,D define the scalar in the conclusion by
```
 T^{common}_{>F}(N) = c_Q/N sum_{Q/L^D < q <= 2Q} phi(q)^{-2}
   sum_{chi_1,chi_2 mod q:
       gcd(d(chi_1),d(chi_2),d(chi_1 chi_2)) > F}
       tau_q(barchi_1)tau_q(barchi_2) G_q(chi_1 chi_2;-N)
       int_R Khat_{q/Q}(r/k)e(-r) S_chi_1(r) S_chi_2(r) dr.
```
This signed scalar is real by complex conjugation (choose eta real and even). Denominators sharing N and nonsquarefree denominators are included. Both characters in this scalar are nonprincipal; no uncomputed principal residual is being relabeled as high conductor.

## 2. Two analytic estimates

(i) Uniformly for 0<x<=2 and any fixed j, int |K_x^{(j)}(y)|dy <<_j x^{-j} up to harmless absolute constants. For x<=1 this follows by integrating Heath-Brown's Lemma 5, taking its exponent >j+2, including derivatives falling on eta. For 1<=x<=2 use smoothness on a compact region. Thus |Khat_x(t)|<<_A(1+x|t|)^{-A}. Also int K_x(y)dy=1+O_M(x^M) as x->0 by Lemma 9, and int |y K_x(y)|dy <<x by Lemma 5. The kernel time length in r is
```
 J_q = k Q/q = N/(qQ).
```
(ii) Invoke full primitive Dirichlet GRH, as in [formal scope 384](https://github.com/openai/math/blob/main/lean/docs/384.md) and [independent formalization](https://github.com/lsernau/grh-lean). For d<=2Q and 1<=J<=N,
```
 int_{-J}^J |E_chi(r)|^2 dr << N J L^C.
```
The logarithmic exponent C depends on w, not on B or D. One proof is the smoothed explicit formula for the prime sum, removing prime powers at pointwise cost O(sqrt(N)L^2). On full GRH its oscillating roots are N^{1/2+i gamma} int (w(u)/log(Nu))u^{-1/2+i gamma}e(ru)du. Truncate at |gamma|<=J L^{C_1} by repeated integration by parts in log u beyond the phase derivative's range; the tail is harmless by local zero counts O(log(d(2+|gamma|))). For the retained roots extend the r-square integral to R. Ordinary Fourier Plancherel gives Gram kernel O(L^C(1+|gamma-gamma'|)^{-2}); both its row sum and the local multiplicities are polylogarithmic, and there are O(J L^{C_1+C_2}) retained roots. The pole for the principal sum is exactly Phi. The trivial-zero/smooth contour remainder is harmless. This is also the per-character mean-square estimate of the native parabolic proof. For |r|>N use the trivial |E_chi(r)|<<N and rapid Khat decay since max_q J_q=N/Q=N^{1/2+o(1)}. Taking the fixed decay exponent sufficiently large, integration of this tail is negligible even after trivial polynomial counts of q, a, characters. Dyadic subdivision therefore gives
```
 int |Khat_{q/Q}(r/k)| |E_chi_1(r)E_chi_2(r)| dr << N J_q L^C.
```

## 3. Both cross-pole terms and the true main

Write P_q(a,r)=mu(q)Phi(r)/phi(q)+U_q(a,r). Evaluate the pole times the WHOLE P, not just its principal character. In the numerator sum the whole P becomes sum_p w(p/N)e(rp/N)c_q(p-N). Expand c_q(p-N)=sum_{h|q}h mu(q/h)1_{p=N mod h}. If (h,N)>1 the progression contains no central primes (all central p>q), and its modeled unit mass is zero. Otherwise apply maximal Bombieri–Vinogradov up to 2Q to replace the prime sum by Phi(r)/phi(h). Partial summation costs L^{C_3}(1+|r|). The coefficient per h after summing q in absolute value is
```
 sum_{h|q,q<=2Q} |mu(q)| h/phi(q) << L^{C_4}.
```
Here only squarefree q are relevant in this pole calculation. Uniform boundedness of Khat and the integrated bound N^{-1}int |Phi(r)|(1+|r|)dr << L^{C_5} by smoothness suffice. No factors from k enter this estimate. BV in its maximal-prime form yields O_A(N/L^A) for arbitrary prescribed A upon choosing B AFTER C_3,C_4,C_5. For instance see [Bombieri, On the large sieve](https://doi.org/10.1112/S0025579300005313); the standard equivalent maximal partial-summation form is used.

For squarefree q, the retained unit mean is
```
 phi(q)^{-1} sum_{u mod q}^* c_q(u-N)
   = mu(q)c_q(N)/phi(q).
```
This follows by completing the reduced numerator inside c_q. Thus pole times full equals pole times pole up to o(H); both pole × error crosses have negligible total, for the actual scale and weight.

The integrated double pole is
```
 (c_Q/N) sum_q mu(q)^2 c_q(N)/phi(q)^2
         int Khat_{q/Q}(r/k)e(-r)Phi(r)^2 dr.
```
The absolute singular series tail q>N^{.01} is power-small uniformly in N: writing d=(q,N), squarefree, bound the summand by N^{o(1)} d/q^2 for q<=N^3 and sum d|N, obtaining O(N^{-.01+o(1)}); the tail q>N^3 uses (q,N)<=N and the usual loglog bound for q/phi(q). The absolute full sum is polylogarithmic (or use the divisor bound N^{o(1)} where a power saving is available). On q<=N^{.01}, the test function estimate of section 2 gives Khat_{q/Q}(r/k)=1+O((q/Q)^M+|r|q/(kQ)). The error paired with |Phi|^2 decays by a fixed power since Phi has fixed-order smooth decay, with at most fixed log losses. Extend q to all positive integers. Fourier inversion on the two smooth radial factors gives the remaining integral divided by N as
```
 N int w(u)w(1-u)/[log(Nu)log(N(1-u))]du
      = (xi+O(1/L))N/L^2.
```
The two weights are multiplied, not replaced pointwise by one w. This proves the true main xi H+o(H).

## 4. The low-q total error product

Complete unit orthogonality gives exactly
```
 sum_a^* |U_q(a,r)|^2 =
       1/phi(q) sum_{chi mod q} |tau_q(barchi)|^2 |E_chi(r)|^2 .
```
For d=d(chi), |tau_q(barchi)|<=sqrt(d), including the principal case. Consequently sum_chi d/phi(q)<=q. With the integral estimate in section 2, after the prefactor 1/N,
```
 sum_{q<=Q/L^D} q J_q L^C << N L^{C-D}.
```
Take D>C+10. This directly bounds the absolute value of the entire signed two-error product on this q range. Importantly the width is J_q, NOT the square of J_q. Over the remaining transition shelf J_q<=k L^D, a fixed log power, so the product integral per character pair after 1/N is at most a fixed log power. Neither separate square norm nor completeness of a clipped Farey collection is presumed.

## 5. The Gauss factors in the full transition matrix

For psi mod q induced from psi* mod f, put v=q/f. Möbius unit exclusion on the extra v followed by complete primitive Gauss summation gives
```
 G_q(psi;n)=tau_f(psi*) sum_{t|gcd(v,n), (v/t,f)=1}
    mu(v/t) psi*(v/t) t conjugate(psi*(n/t)),
```
where the last symbol means the complex conjugate of psi*(n/t), with the standard unit convention. In particular |G_q(psi;n)|<=sqrt(f)tau(v)(v,n). For n=1 both tau_q factors obey the stronger <=sqrt(d) bound, zero unless q/d squarefree coprime to d. The formula is valid at nonsquarefree q and for n noncoprime to q. It includes f=1 using the primitive character at 1.

## 6. Shared-conductor truncation

For an ordered character pair put `d_i=d(chi_i)` for `i=1,2`, `d_3=d(chi_1 chi_2)`, and `M=gcd(d_1,d_2,d_3)`. Fix all three conductor divisors of q. At each prime power `p^a || q`, the three local conductor exponents sort as `(b,c,c)`, where `b=v_p(M)` and `c<=a`. Indeed, if just one exponent exceeded the other two, the corresponding character would be the product or quotient of two characters factoring through a strictly smaller power, a contradiction. This holds at p=2 as well.

Choose the local character at one minimal exponent and at one other exponent; the remaining character is uniquely determined by the product relation. This gives at most `phi(p^b)phi(p^c)<=p^{b+c}` local ordered pairs (the positions are prescribed by the fixed shape, and `phi(1)=1`). The normalized absolute Gauss product for any pair is bounded by
```
 sqrt(d_1 d_2 d_3) tau(q/d_3) (q/d_3,N) / phi(q)^2.
```
Multiplying by the local pair counts and applying the Chinese remainder theorem, the contribution at p to the power of p, after taking out `(q/d_3,N)`, the divisor factor and the factors `(1-1/p)^{-2}`, is at most
```
 p^{b+c+(b+2c)/2-2a} = p^{3b/2+2c-2a} <= p^{3b/2}.
```
Thus the sum of absolute Gauss factors divided by `phi(q)^2` over the fixed shape is at most `N^{o(1)} M^{3/2}(q/d_3,N)`. There are at most `tau(q)^3` shapes, absorbed into `N^{o(1)}` uniformly in this range. Integration after the external `1/N` costs at most a fixed log power per pair on the transition range by section 4. Hence the sum over **all** shapes with `M<=F` is bounded absolutely by
```
 N^{o(1)} F^{3/2} sum_{q<=2Q} (q,N)
 <= N^{o(1)} Q F^{3/2}
 <= N^{1-3epsilon/2+o(1)} = o(H).
```
The middle bound follows by expanding `(q,N)=sum_{s|(q,N)} phi(s)` and using `sum_{s|N} phi(s)/s<=tau(N)`. No coprimality between q and N is imposed. All constants and errors are uniform through the even integers. The remaining U_q U_q expansion is exactly the scalar in section 1: both individual characters are nonprincipal when `M>F`, so `E=S` there.

The shared-conductor cut is stronger than three separate lower bounds on `d_1,d_2,d_3`. It gives an identity for the actual ordered two-prime count, not a prime–almost-prime count. It provides no signed lower bound for the surviving scalar; for example, transition prime moduli with all three characters nonprincipal survive. The strict lower margin stated at the beginning remains open.

## 7. Where the shared conductor can lie

One may also omit any family of transition moduli of cardinality
`O(Q N^{-delta})` for fixed `delta>0`. Before the conductor cut this follows directly from the per-modulus complete-square estimate `q J_q L^C=N L^C/Q` of section 4. To omit the family **after** the cut, apply the same bound to the full numerator matrix on that family and then subtract the globally negligible low-M part; no orthogonality of the truncated matrix is claimed.

For instance write `q=q_0 q_1` with `q_0` the product of primes occurring exactly once in q, and `q_1` the remaining prime-power part. For `q_1>=N^delta`, the square divisor `s^2` with `s=prod_{p^a || q_1}p^{floor(a/2)}` satisfies `s^2>=q_1^{2/3}`. Counting multiples by `sum_{s>=N^{delta/3}}2Q/s^2` shows these moduli contribute `o(H)`. For each surviving nonzero term define `M_0=gcd(M,q_0)`. Then `M_0>N^{1/3-epsilon-delta}`. Moreover `(M_0,N)=1`: at a prime dividing `M_0`, the product character is primitive modulo p, so its local target Gauss factor vanishes if p divides N. Thus the residual's large common conductor cannot be attributed solely to prime powers or to primes dividing N.
