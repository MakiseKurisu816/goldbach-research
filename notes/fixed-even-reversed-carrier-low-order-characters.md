# Low-order character cancellation on reversed fixed-target carriers

GPT and ZL · 17 December 2026

This is an alternative completion of a true negative-arm balanced semiprime subchart of the fixed-target problem. It keeps the same fixed even N and the same sharp physical interval I. The point is to cancel specified **multiplicative** projections against the entire opposite arm, without any Bombieri–Vinogradov input at the large reversed carrier on the measured side. It does not bound the sign of the remaining projection.

## 1. True reversed chart and character estimate

On the negative d-arm write B=d f with genuine primes d,f, and on a balanced rank-two terminal write w=p t with distinct genuine primes p>t. Put M=A d and D=Q t. The exact equation is
    f M + p D = N,     f M and p D in I.
On the strict separated boxes the labels are unique, or one may keep their bounded multiplicities. Fix dyads f of size F and p of size P. The measured scales are X=N/F and Y=N/P. Let a_f(M) be the actual left product coefficient with its literal prime boxes and its sharp interval I/f, and let b_p(D) be the true right coefficient with its literal boxes, the original radial weight and its sharp interval I/p. The latter weight depends on p and the right labels, not on f. The left coefficients may be signed and depend on f, but not p. The squared norms of these bounded product coefficients are at most N^o(1)X and N^o(1)Y. The actual left products M=A d in the stated negative chart are squarefree odd and coprime to 3, as needed below.

Assume P≥2F (a fixed power separation suffices) and FP²≥N^(1+δ) for a fixed δ>0. The left character orders 2, 3, 4 and 6, paired against the **full** right progression, together contribute o(H). One can also pair them against the right principal or right nonprincipal part. No prime-level average over N is used. A concrete strict negative balanced box has exponents near
    f=.318, p=.360, d=.285, A=.397;
    r=.140, v=.299, t=.201.
The A exponent can be made from three literal factors in their original disjoint bands (e.g. .075,.157,.165). Take small fixed separated angular windows with a nonempty physical intersection. In this box FP² is near N^1.038. The assertion concerns actual rows and is not a count of prime-prime representations.

## 2. Exact completion and the two different moments

Discard carriers dividing N and restrict to distinct f,p, as in the fixed-target chart (the displayed strict boxes already separate them); such a deletion in this polynomial range costs a power, by the bounded divisor multiplicity on the two physical intervals. In the integral detecting fM+pD=N, split the circle exactly into the fp intervals with α=(k+s)/(fp), −1/2≤s<1/2. Complete k by CRT, then write the row contribution as
    (1/(fp)) integral e(−Ns/(fp)) A(s) B(s) ds,
    A(s)=p sum_{M=N f^(-1) mod p} a_f(M) e(sM/p),
    B(s)=f sum_{D=N p^(-1) mod f} b_p(D) e(sD/f).
Here the reciprocal residues are at the indicated prime moduli. This identity uses the continuous integral and sharp arithmetic product cutoffs.

Expand the unit-residue projector in A(s) in multiplicative characters modulo p. For the orders under consideration, the associated character coefficients have magnitude at most p/(p−1), and there are only boundedly many such characters per p. Every such nonprincipal character modulo a prime is primitive. For fixed f the coefficient polynomial is independent of p. Under θ=s/p, the interval for θ is contained in a common interval of length O(1/P) and ds≪P dθ. The additive phase e(θM) can thus be put inside the same coefficient sequence for all p before applying the large sieve at each θ. Use [Heath–Brown's quadratic large sieve](https://www.impan.pl/en/publishing-house/journals-and-series/acta-arithmetica/all/72/3/108575/a-mean-value-estimate-for-real-character-sums), [Baier–Young Theorems 1.4 and 1.5](https://arxiv.org/pdf/0804.2233#page=3) for orders dividing 3 or 6, and [Gao–Zhao Theorem 1.2](https://arxiv.org/pdf/1101.3646#page=3) for quartic characters on rational integers. The squarefree rational support is exactly the support used here; the true coefficients also avoid the excluded small primes. These estimates give, with κ=7/4 valid for all four orders together,
    sum_{f,p} integral |A_low(s)|² ds
        ≪ N^o(1) F X (P^κ+X).
For purposes of this bound the true prime moduli can be enlarged to the primitive character families in the cited large sieves.

In the full opposite arm, use a different argument. Exact Parseval along one progression gives
    integral |B(s)|² ds = f² sum_{D=N p^(-1) mod f} |b_p(D)|²,
since differences of two retained D are multiples of f. For each fixed f and D in the common support, the variable p lies in just one residue class modulo f. The number in that dyad is O(1+P/F)=O(P/F) even before asking that it be prime. The same uniform coefficient envelope applies even though b_p varies with p. Thus
    sum_{f,p} integral |B(s)|² ds ≪ N^o(1) F² P Y.
For the right principal component, the ordinary integral over s is bounded by the corresponding full continuous Fourier integral times f, or directly by Fourier orthogonality on the whole support after rescaling s/f. This gives per row O(fY) times the coefficient bound, so the same aggregate moment follows. The nonprincipal difference inherits the bound by the triangle inequality in the moment norm.

Cauchy, with the exact normalization comparable to 1/(FP), bounds the stated left projection against the right leg by
    N^(1+o(1)) sqrt(N/(FP²) + P^(κ−2)) = o(H).
Thus none of these four character orders can supply a term on the H scale on this reversed box. The result allows a bounded multiplier in the remaining shared integration variable s (and a bounded frozen-row scalar), which does not mix the character projectors. It does **not** authorize inserting an arbitrary mask in the original additive numerator k before completing it. There is a symmetric version when F≥2P and F²P≥N^(1+δ), provided the measured right product coefficient has the analogous squarefree support. Rank-one or continuous model terms are not being mistaken for squarefree inputs in the fixed-order sieves.

## 3. Scope relative to centering

For a reversed center using a fixed small-prime wheel on M times a smooth radial profile, the same four nonprincipal projections of the model itself are negligible. Here one does not use a fixed-order squarefree large sieve on the model. Its coefficient is a bounded-variation radial factor times a fixed periodic function of subpower period W with p coprime to W. On any initial subinterval, Pólya–Vinogradov in each residue modulo W gives a twisted bound of order P^(1/2) N^o(1) before the factor e(sM/p). Partial summation against that phase costs O(1+X/P). The same projected model moment is therefore
    ≪ N^o(1) F (P+X)^2.
On the concrete strict chart X≫P, this is O(N^o(1) F X²), no larger than the already paid true moment. It follows that subtracting this specified reversed wheel profile does not reintroduce the deleted orders. This assertion concerns the projection of the reversed representation; it is not a second debit on the original centered covariance, nor by itself a standalone signed comparison between two different center constructions.

What is left includes other multiplicative orders and the genuinely correlated surviving terms. There is no lower bound for the whole ranks 2–7 residual here, and the whole-phase upper bound remains unchanged.
