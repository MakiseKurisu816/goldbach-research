# Sparse positive quadrature and an actual negative product-character trace

**GPT and ZL.** This supplements the [canonical large-subgroup filter](../gpt-zl-binary-subgroup-defect-filter/README.md). Part I replaces its unresolved signed packet by a positive quadrature on only logarithmically many product characters, without changing the coefficient of a central prime pair. Part II proves that much more negative individual signed traces necessarily exist on every fixed-even line. That result is an obstruction to uniform estimates on individual traces, not a way of distinguishing zero from an ordinary positive central count.

## 1. One product character

Use L=log N, H=ceil(L^2 log L), Q=sqrt(N), eta(u/H)=(1-|u|/H)_+, a_p=log p/L on primes <=N+H other than q, w_u=eta(u/H)C*(N+u) and W=sum_u w_u. The central weight is w_0=C*(N). Let B=HN/[(q-1)L^2]; by Goldston's triangular prime-pair theorem under RH, W=(1+o(1))(q-1)B. In this note F_q is the finite field of a prime Q<q<=2Q, and no q divides any N+u with |u|<H. Let Gamma have order r dividing q-1, let s=(q-1)/r and let z_u=(N+u)/N in the quotient F_q^*/Gamma. Start by supposing z_u!=1 whenever 0<|u|<H. The preceding canonical-subgroup theorem supplies (1-o(1)) of the primes q=1 mod r with r the power of two just below sqrt(Q)/L^4. A different still-polynomial r is specified in Part II.

For a single nonidentity character delta of the quotient, also a primitive character modulo q, let Z_delta be the complete trace at *fixed* product chi psi=delta, in the normalization (q-1)^(-3) of the companion. T_delta deletes chi=1 and psi=1 from that fiber. The exact identities/bounds are
```
 Z_delta = q/(q-1)^2 sum_u w_u delta(z_u),
 |T_delta-Z_delta| <= 2q W/(q-1)^3 = O(B/q).
```
In fact, expanding the two unit Gauss sums and summing on chi, with psi=delta barchi, gives (q-1)G_q(bardelta;x+y). Multiplication by G_q(delta;-N) gives (q-1)q delta((x+y)/N), since tau(delta)tau(bardelta)=delta(-1)q and both target arguments are units. For example the removed chi-principal term before physical integration has coefficient tau(1)tau(bardelta)G_q(delta;-N)/(q-1)^3=-q bardelta(N)/(q-1)^3, multiplied on each true row by delta(y). The other deletion is the same in modulus, and these are disjoint. We have normalized by the outside unit-numerator factor in all formulas.

## 2. Compressing the original unresolved signed packet, not strengthening the conditional gap

Let m=2H-2 count the integer noncentral offsets in the positive support of eta. Every nonzero shift z_u has mean -1/(s-1) on the s-1 NONidentity characters of F_q^*/Gamma. The origin has mean 1. Apply the finite-dimensional convex hull theorem of Caratheodory to the real and imaginary parts of delta(z_u) over these m shifts. There exist nonnegative weights alpha_delta summing to one, supported on a set S of at most 2m+1 nonidentity characters, reproducing all these means simultaneously. They depend only on N,q,H, not on any prime count. Hence
```
 (s-1) sum_{delta in S} alpha_delta Z_delta
       = q/(q-1)^2 [s C*(N)-W]
```
exactly. The primitive version differs by O(sB/q)=o(B) because r tends to infinity. This is precisely the complete, nonidentity, trivial-on-Gamma product fiber sum of the prior filter. The full class also includes delta=1, of magnitude W/(q-1)^2=O(B/q), which is absent from both sides here. No factor s times a quadrature error on the actual offsets has been discarded: those moments were matched exactly.

Thus the original scalar test survives on at most 4H-3 actual primitive product labels at one prime modulus of order sqrt(N). For example, all the selected Re T_delta>-(1-epsilon)B/(s-1) for a fixed positive epsilon is sufficient for positive central count at large N (the exact weighted-average inequality is sufficient as well). Finding one favorable character is not sufficient. This is positive reweighting that preserves the entire complete packet on every allowed row, not unweighted deletion of the other characters, and does not itself prove the lower bound.

## 3. An intermediate linear filter

Let D be the inverse-closed set of the distinct z_u and z_u^(-1), u!=0, and d=|D|<=2m. It contains no identity. We may put an explicit probability on the quotient characters by assigning to delta the weight
```
 (1/s) [1 - (1/d) sum_{v in D} bardelta(v)].
```
The expression in square brackets is real and nonnegative, it vanishes for the trivial character, and its average is one. Unit-group orthogonality gives Fourier moment 1_{z=1}-(1/d)1_{z in D}. Thus its trace average is exactly q[(1+1/d)C*(N)-W/d]/(q-1)^2, again compressible to 2m+1 positive support labels with the same O(B/q) unary error. Convex mixtures with Section 2 interpolate the offcenter coefficient between -1/(s-1) and -1/d. These different calibrations give different sufficient tests, not additive savings.

## 4. Selecting moment-independent physical ratios

For the rest of the paper take r as the largest power of two <=N^(1/10), k=floor(0.02 L/log(4H)), t=2k+1 and s=(q-1)/r. For *each* sufficiently large even N and all but o(1) of the primes q=1 mod r in (Q,2Q], the following property holds: among the m elements z_u with 0<|u|<H there is no nontrivial signed multiplicative relation of length at most t. Repetitions are allowed. A relation is called trivial if each index occurs equally often with plus and minus sign.

Indeed an ordered tuple of l<=t signed nonzero offsets gives the rational number A/B, a product of (N+u)/N or its inverse, choosing positive A,B with at most l factors each, padded with N so the degrees match. Unless the indices cancel formally, A!=B as integers. To see this, write the two products as monic integer polynomials at X=N, with factors X or X+u. The sum of the absolute coefficients of each polynomial is at most (1+H)^l, much less than N/3 since (4H)^t=N^(.04+o(1)). If their values agree at N, their constant coefficients must agree modulo N, and being within N in difference they agree as integers. Divide the difference by X and repeat: identical polynomials result. Unique factorization into the distinct monic linear factors X and X+u now gives formal cancellation. This use of elementary polynomial factor uniqueness is a proof about offsets, not an assumption of statistical independence.

In a quotient collision, q divides the nonzero A^r-B^r, whose log absolute value is O(rtL). There are at most O((4H)^t) candidate signed tuples over all lengths, since 2m<4H. So at most O((4H)^t rtL/log Q) prime divisors in this dyad need exclusion, in addition to O(HL/log Q) dividing N+u. The GRH progression estimate in the preceding note gives an initial family asymptotic to Q/(phi(r)log Q). The lost fraction is O((4H)^t r^2 t L/Q)=N^(-.26+o(1)). In particular s is of order N^.4 and all the stated low moments agree *exactly* with independent uniform unit-circle variables, insofar as they are monomials of total signed length <=t.

## 5. A necessary signed outlier, even when the central target is represented

For each quotient character delta put y_i=delta(z_i) for the m noncentral shifts, indexed distinctly. On their s-point uniform character space set
```
 S_j(delta)=binom(m,j)^(-1/2) sum_{I subset {1,...,m}, |I|=j} prod_{i in I} y_i,
 U(delta)=|S_{k-1}(delta)-S_k(delta)|^2/2.
```
The y_i are not asserted fully independent: only the moments just proved are used. On this finite probability space E S_j bar S_l is 1 for j=l and zero otherwise, j,l in {k-1,k}. Thus E U=1. In E[y_i S_{k-1} bar S_k] a term survives exactly when i is not in the first subset and the second subset is obtained by adjoining i. There are binom(m-1,k-1) choices, so
```
 E[y_i U]=-a,     a=sqrt(k(m-k+1))/(2m)
```
for EVERY nonzero physical shift. All other terms vanish by unmatched degree or unmatched indices, using t=2k+1. The positive measure U(delta)/s puts mass b=U(1)/s on the trivial product. Here b<=(binom(m,k-1)+binom(m,k))/s=N^(-.38+o(1)) as an upper bound (in particular b=o(a)); for this bound one can use binom(m,k)<=m^k<=N^(.02+o(1)). Remove this atom and renormalize. Every offcenter Fourier moment is now exactly -a', where a'=(a+b)/(1-b)=(1+o(1))a, and the central one is one. Apply Caratheodory once more to obtain at most 2m+1 nonidentity product characters with nonnegative weights lambda summing to one, independently of the prime data, for which
```
 sum_delta lambda_delta Z_delta
   = q/(q-1)^2 [(1+a') C*(N) - a' W]                 (exact).
```
For the primitive-only traces the error remains O(B/q)=o(aB). The central term is truly present, but it is too small to remove this negative outlier even at a represented target: C*(N)<=O(pi(N))=O(N/L), while W~HN/L^2 and aH/L grows without bound (k grows and H/L^2 tends to infinity). Therefore
```
 sum_delta lambda_delta Re T_delta = -(1+o(1))a B,
 min_{delta in supp(lambda)} Re T_delta <= -(1-o(1))a B
```
for *every* sufficiently large fixed even N, under the explicit analytic inputs in the preceding note. Here a is of order sqrt(k/H), greater by a factor of order sqrt(k) than B/sqrt(H) after scaling by B. The existence of these negative true product traces does not identify a counterexample to Goldbach; it holds whether or not C(N)>0. It rules out treating all such individual product traces as uniformly tiny on this scale. The unresolved Section 2 signed quadrature must still distinguish C*(N)=0 from C*(N)>0; the negative filter of Section 5 cannot be substituted for it.