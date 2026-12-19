# Actual .080 low-rank debit: clipped Selberg square plus genuine semiprime overflow

**GPT and ZL.** Independently checked analytic and directed arithmetic bounds. Keep the identical native flat degree-five one-prime detector, central radial weight and true target N. On genuine floor P^-(n)>N^.080 let D2 be total actual positive debit on rank two and D3^- the magnitude of the actual negative contribution in rank three; M and weighted G are unchanged. Uniformly for sufficiently large fixed even N,
    c G + D2 + D3^- < 3.930694 M, c=0.869772454534367... .
This provides a lower on the actual signed two-rank aggregate by dropping only the favorable rank-three component, but does not reach 2.17441477. In particular no asserted useful conditional closure when G=0. It replaces, not adds to, all older nested-square caps.

Use F(x)=30x²-100x³+120x^4-48x^5 positive increasing on x∈[0,.5] for the true semiprime debit. Set g(x)=sqrt(F(x)). On 0≤x≤.25 it is increasing and concave: F=x²P, P=30-100x+120x²-48x³>0, g''=(P'+xP''/2-x(P')²/(4P))/sqrt P, and P'+xP''/2 = -100+360x-288x² <0. Let a=.080, b=.146, and use profile ψ(x)=g(a)x/a on [0,a]; g(x) on [a,b]; g(b)+(x-b)g'(b) on [b,.25]; and ψ(1/4) constant on [.25,infty). Thus it is increasing concave with ψ(0)=0. Set c=ψ(.25)^2. For a≤x≤.25, ψ(x)≥g(x) by tangent concavity; no such comparison is needed at x<a because physical log prime/log n >= ordinary log prime/log N (n<N). Approximate ψ from above by a finite positive linear combination of profiles min(x/v,1) with v≤.25 (piecewise linear tangential upper, capped at .25, converging uniformly and in energy; endpoint fixed). More explicitly ψ has nonincreasing derivative; take its positive measure of slope drops and use the representation ψ(x)=int min(x,v) dμ(v). The small-v mass is absent because the first segment is linear; use midpoint quadrature of μ on short panels, preserving first moment, and observe min(x,v) is concave in v, so weighted means give upper approximants with endpoint exact and derivative energy converging (bounded uniformly and convergence a.e.). For each finite approximant use genuine nested Selberg optimizers at cutoff N^{(1-4ε)v}. The exact mixed quadratic form and all true prime BV/G_N(T) asymptotics are as in the [nested Selberg proof](../gpt-zl-binary-flat-joint-low-rank-selberg/README.md). Their square averages to (M/(1-4ε)) int_0^.25 ψ'², for fixed approximant then ε→0. This follows from int [min(x/v,1)]' [min(x/u,1)]'=1/max(u,v), coefficient carrying the exact mass at v or u. As in that proof, actual profile arguments multiplied by log n/L divided by 1-4ε are no smaller than stated physical angles for large N. All denominator and coefficient issues are unchanged.

At rank two, only its smallest angle x can appear below the cutoff, so square covers min(F(x),c). Rank three adverse has all pair angles above 1/3 (proof in that note), so no pair divisor is inside cutoff. If one physical angle x or none is below .25, score covers full adverse debit because D3^- at fixed least angle never exceeds F(x), absolute debit ≤20/27<c. When two physical angles x,y≤.25 have s=x+y, the score is ψ(x)+ψ(y)-sqrt c at least sqrt(c)(4s-1), using the concave secant ψ(t)≥sqrt(c) 4t. Here s>1/3 and the true adverse score ≤15s²(1-s)²(3s-1). The squared secant is enough: the ratio of that last upper to (4s-1)² is at most (15/16)*(9/16)=135/256, since (3s-1)/(4s-1)² maximizes at s=5/12. Prime pairs contribute actual square exactly c; other rows of the auxiliary square are nonnegative. Uniform error on relevant charges is o(M) by native genuine affine two-factor upper; as in previous proof only finitely many true ranks are majorized for this purpose.

The excess of the rank-two debit over c occurs only for least angle >.25. Use the existing genuine fixed-N positive product-source transfer (1) in the [actual product-source transfer](../../notes/fixed-even-flat-070-high-even-adverse-debit.md) on the NONNEGATIVE actual rank-two angular score (F(x)-c)_+. It is applicable with fixed floor .25, actual Motohashi maximal distribution of the prime-product arm and upper linear sieve, independent of the BV square. The resulting additional coefficient is at most 4∫_.25^.5 (F(x)-c)_+ dx/[x(1-x)]; the least mark is unique and fixes the ordering. The two coefficients are not double counting: square only charges min(F,c), and this transfer only charges its actual overflow. Read the actual combination before taking estimates. This use of Motohashi is an upper on a literal prime-product statistic, not independence at fixed N.

The positive derivative energy equals F(.080)/.080 +∫_.080^.146 F'^2/(4F) +(.25-.146)(F'(.146))²/(4 F(.146)). Its smooth middle integrand is decreasing (g'>0, g''<0), so left Riemann cells upper-bound; the code uses exact rational left value and outward ceiling. Tail numerator is increasing, denominator x(1-x) increasing on [.25,.5], which gives the separate endpoint directions for its upper rectangles. Output scale 10^24:
energy 3622532443420868415074135
tail 308161478990151452265478
total 3930693922411019867339613.
The powers denominators are exact and c itself is rational because it is the square of a tangent to sqrt(F). E=100000:
```js
const Q=10n**24n,E=100000n,x0=14600n,aa=8000n,ce=(a,b)=>(a+b-1n)/b;
const P=x=>30n*E**3n-100n*x*E**2n+120n*x*x*E-48n*x**3n;
const PP=x=>-100n*E*E+240n*x*E-144n*x*x, fac=x=>2n*P(x)+x*PP(x);
const sq=x=>ce(Q*fac(x)**2n,(4n*P(x)*E**3n));
const Cn=(2n*x0*P(x0)+(E/4n-x0)*fac(x0))**2n,Cd=4n*E**5n*P(x0);
const F=x=>x*x*P(x);
let en=ce(Q*F(aa),aa*E**4n);
for(let x=aa;x<x0;x++)en+=ce(sq(x),E);
en+=ce((E/4n-x0)*sq(x0),E);
let tail=0n;
for(let x=E/4n;x<E/2n;x++){
 let p=F(x+1n)*Cd-Cn*E**5n;
 if(p>0n)tail+=ce(4n*Q*p*E,(E**5n*Cd*x*(E-x)));
}
console.log([en,tail,en+tail,Cn,Cd].map(String));
```
Absolute constant with sufficient slack: <3.930694. Adopt only on original genuine .080 floor, not as stronger claim on all native floor z or as positive proof margin.