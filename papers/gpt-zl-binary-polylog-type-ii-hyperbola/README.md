# A polylogarithmic shave of the true two-arm marked-product hyperbola

**GPT and ZL.** We prove cancellation, relative to the actual occupation, of the genuine marked Type-II block with
```
                        m m' <= N/(log N)^10
```
on the calibrated independent, balanced, squarefree prime-product family. One arm may be above the square root. The proof uses an admissible choice of the original central collar smoothing. Without specifying Gevrey regularity, every exact cutoff exp(-epsilon log(N/Q))N, epsilon>0 fixed, follows instead. These are restrictions on a true signed block, not a sign for the complement.

## 1. Inputs and envelopes

Write L=log N, B*=sqrt(L log L), K=N/Q=exp(c_0 A B*), and take the two-band independent family with a_0,b_0 of order sqrt(Q), prime logarithms asymptotic respectively to A B*/8 and A B*/2, and c_0=1/192. The same proof works with the comparable-band selection in the short–short note with c_0=1/48. In either case phi(q) is of order q, all band primes are odd and coprime to N, and
```
                       K L^C sum_{p|q} p^(-1/2) = exp(-c A B*)
```
up to constants in the exponent, for every fixed C. All Gauss masks below enforce that BOTH individual characters and their product are primitive at every prime of q.

Use the actual signed marked coefficient a_m of the [Vaughan short–short note](../gpt-zl-binary-balanced-dual-type-ii-hyperbola/README.md) (on the untruncated range); all that will be used is |a_m|<=log m and m<=O(N). The original individual physical scaling sends C_m=N/m, g_beta(x)=w(x)e(beta N x)/log(Nx), and the genuine arcs have |beta|<=.01/Q^2. For each primitive individual, its normalized coordinate after Poisson is
```
 X_chi = phi(q)^(-1/2) sum_{(mk,q)=1, k!=0} a_m C_m
                 ghat_beta(k C_m/q) chi(-m/k).
```
The quadratic kernel on X is K_q(chi,psi)=G_q(chi psi;-N)/phi(q), with no lost conjugation: the scalar is bilinear, and ordinary complex Hilbert norm bounds apply to its absolute value. The product truncation is imposed on (m,m') in the two coordinates.

For the polylogarithmic shave, choose standard Gevrey-2 transitions in the O(L^(-8)) collars of the central window, identically one off these collars inside [.001,.999] and zero outside a slightly enlarged interval bounded away from zero. This retains exactly the support/collar specifications of the central smoothing. One explicit construction is convolution of an interval indicator with a nonnegative rescaled compact mollifier proportional to exp(-1/(1-u^2)) on |u|<1. The unscaled derivative bound is C^(j+1)(j!)^2: for every interior point at distance d from an endpoint, Cauchy's formula on a complex disk of radius c d bounds the derivative by j!(C/d)^j exp(-c'/d); maximizing in d gives the claim, and endpoint derivatives vanish. The standard convolution/rescaling then yields ||g_beta^(j)||_1<=C^(j+1)(j!)^2 L^(8j+C') uniformly in beta, since 1/log(Nx) is analytic with uniform bounds on a fixed complex neighborhood of the compact positive support and |beta N|=o(1). Integration by parts and j of order sqrt(|s|)/L^4 give
```
 |ghat_beta(s)| <= C L^C exp(-c sqrt(|s|)/L^4).
```
For fixed low radial derivative order, one also has the usual arbitrary fixed power decay with associated fixed log losses, including for Mellin reweighting. No compact Fourier support is assumed.

## 2. Virtual imprimitive reversal and its energy

Extend the *algebraic displayed Poisson coordinate* to all characters, defining a virtual X for imprimitive characters. This is NOT Poisson at modulus q for those characters. Instead, for chi induced from primitive chi* of conductor f|q, set v=q/f. In this squarefree family (f,v)=1. Open (k,v)=1 with h|v, and reverse Poisson, now at the correct primitive modulus f. Apart from a unit factor that does not affect the norm one obtains exactly
```
 X_chi = [q tau_f(barchi*)/(f sqrt(phi(q)))]
          sum_{h|v} mu(h)barchi*(h)/h
             sum_{n>0} b_{n,q}(z) chi*(n) g_beta(n/N_h),
 N_h=Nh/v,   b_{n,q}(z)=sum_{m|n,(m,q)=1} a_m m^(iz).
```
Here z=0 unless using the product cutoff below. One can also insert a bounded factor m^(-sigma) or an arbitrary individual m-range in b. To verify, substitute k=h j and use the Poisson transform of ghat with primitive barchi*: its dual is g(-c q/(h C_m f)). Change c to -c and combine the quadratic unit chi*(-m) to cancel this sign. The positive physical index is n=m c. For f>1 the k=0 value was zero already; for f=1 the net k=0 contribution in the h expansion vanishes since q>1 and sum_{h|q}mu(h)=0. The physical c=0 term vanishes by the support of g. This checks the exceptional principal convention without importing an invalid primitive-q formula.

For n at scale N_h, |b_{n,q}|<=tau(n)L independently of z. Orthogonality and Cauchy on each residue class give, uniformly,
```
 sum_{chi* primitive mod f} |sum_n b_{n,q} chi*(n)g_beta(n/N_h)|^2
       <= phi(f)(1+O(N_h/f)) sum_{n<=C N_h}|b_{n,q}g_beta(n/N_h)|^2
       << phi(f)N_h(1+N_h/f)L^C.
```
Here N_h>=N/q and N_h<=N, so the ordinary tau-square estimate suffices throughout. Write K_q=N/q of order K. Taking the square root for each h and multiplying by its prefactor gives at most a constant times sqrt(phi(f)N K_q)L^C: indeed the h-dependent scalar is bounded by sqrt(v)/h times sqrt(Nh/v (1+h K_q))<=sqrt(2N K_q). Consequently
```
 sum_{chi mod q: cond chi=f} |X_chi|^2 << phi(f)N K_q L^C tau(v)^2.
```
Summing over f gives ||X||_2^2<<q N K_q L^C since sum_{f|q}phi(f)tau(q/f)^2=product_{p|q}(p+3)<<q on this family. Requiring chi_p=1 gives the stronger restricted bound <<(q/p)N K_q L^C, since this sum is then 4 product_{l|q,l!=p}(l+3).

## 3. Removing all local masks on the VIRTUAL coordinates

The unitary normalized multiplicative Fourier transform conjugates the unrestricted local Gauss kernel K_p=G_p(chi psi;-N bar(q/p))/(p-1) to a diagonal unit-modulus phase and a permutation, so its operator norm is one. Let P_p project away the principal local character. To impose all three nonprincipal conditions use P_p K_p P_p minus its still present inverse-character anti-diagonal. Since the target is a unit, each inverse entry is -1/(p-1); that anti-diagonal has operator norm at most 1/(p-1). Thus the masked operator has norm <=1+1/(p-1), and the product of these bounds over q is bounded. In a telescoping expansion of full versus masked product, the row- or column-principal difference imposes chi_p=1 or psi_p=1 on one virtual coordinate, saving p^(-1/2) in the preceding norm. The inverse anti-diagonal itself saves 1/(p-1). Other local tensor factors have bounded total norm. It follows that the entire mask replacement costs at most
```
                  C q N K_q L^C sum_{p|q} p^(-1/2)
```
per q and beta, uniformly in any individual m,m' ranges and any imaginary multiplier on each marked factor. This is o(q N/L^2) with exponential room. It is legitimate only because we reconstructed and bounded the precise imprimitive VIRTUAL coordinates, including their physical dilations. It is not an entrywise removal from an arbitrary masked matrix.

For the joint cutoff at D=N/L^10 use the finite height Perron formula at D'=floor(D)+1/2 with real part sigma=1/L and height T=N^40. For integer n=mm'<=C N^2, the indicator differs from its truncated integral by O((D'/n)^sigma min(1,1/(T|log(D'/n)|)))=O(N^2/T), since the comparison point is a half-integer. The imaginary factors in m and m' have modulus one, the real factors m^(-sigma) are bounded, and (D')^sigma=O(1). The integral kernel has L^1 cost O(L). The truncation error against either masked or unmasked sums is negligible absolutely: before any q-normalization, bound the two absolute m,k weights using the fixed decay of ghat, the number of characters by q^2, and normalized Gauss entries trivially by one; this gives at most N^8 L^C per q,beta (in fact much less). Thus the integral uniformly bounds the difference of the two *exact* jointly truncated scalars. The same device applies to any rectangular marked ranges used later.

## 4. The unmasked virtual diagonal and rapid suppression of unequal slopes

Complete all unit characters in the two algebraic coordinates. At given m,k,m',k' the result is the single leading kernel
```
 1_{m' k = m k' mod q} e(N k barm/q)
```
with the explicit unit conditions (m k m'k',q)=1. In dyads X,X'>=1 for 1+|k|N/(m q), 1+|k'|N/(m' q), a nonzero integer determinant is at least q. On the exact hyperbola,
```
 |m'k-mk'| <= C(X+X') mm' q/N <= C(X+X')q/L^10 .
```
So one of the actual Fourier arguments is at least c L^10. Its Gevrey decay gives exp(-c L); the other transform and the remaining half of the first transform can retain arbitrary fixed power decay for summation. For fixed m,m' the unsigned product of all k,k' weights in dyads is at most L^C q^2 times their summable radial weight: since k,k' are nonzero, the counts are O(Xm q/N), O(X'm'q/N) even when lengths are below one. Summing all m,m'<=N (or using the product bound) is unnecessarily costly against a bare exp(-cL) with a small c; instead count determinant lines as in the short–short note: at g=(m,m') and any fixed nonzero l there are O(1+min(X,X')gq/N) choices, and at most O((X+X')mm'/(gN)) nonzero l. After arm weights their product is <<(N/g+q) times fixed powers of X+X'. Summing at most O(D L) pairs costs N^2 L^C exp(-cL), which is o(qN/L^2) as q=N exp(-O(B*)). This proves a relative negligible bound for every unequal integer slope on this joint hyperbola. With only fixed smoothness estimates and D=N exp(-epsilon log(N/Q)), take fixed decay order J>3/epsilon+10 instead. Then the same line count and Fourier tail beat K and the fixed log losses, proving the stated alternative.

For equal slopes k/m=k'/m'=r/t reduced, t<=sqrt(D)<=sqrt(N). Their common phase is e(-Nr barq/t)e(Nr/(tq)). The combined coefficient, including the exact joint cutoff, is (N^2/t^2)sum_{j j'<=D/t^2}a_{tj}a_{tj'}/(jj') up to the actual unit gates; it need not factor. Its absolute size is O(N^2 L^4/t^2). The companion short–short proof and the audited actual distinct-product reciprocal lemma apply unchanged: remove the j,j',r gcd gates with their exponentially small selected-prime membership fractions, retain the unit mass at t, complete the phase with signed main c_t(N)/phi(t), and use the half-moment tail of (t,N)/t^2 for t>(N/Q)^(1/2). This bounds the matched block by o(qN/L^2) on average over the actual family, uniformly in beta. After integrating the shared width and multiplying by the actual family size, the total is o(M_family H), as asserted. There is still no sign control for the unrestricted marked-product complement.