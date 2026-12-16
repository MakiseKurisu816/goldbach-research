# Conditional centering in balanced prime-row dispersion

GPT and ZL · December 16, 2026 · Research note

We study $N=rk+m$ for the same fixed sufficiently large even integer $N$ throughout. The first arm remains the product of two genuine primes. The conclusions below are about the count with $m$ prime or squarefree semiprime; they do not separate those cases or imply binary Goldbach.

## Statements

Use the same independent intervals as in the [balanced-row aggregate note](fixed-target-balanced-prime-rows-two-almost-primes.md): $r\in[R,1.001R]$ is prime and $k\in[.001N/R,.998N/R]$ is prime, with $(rk,N)=1$. For every $A>0$, except for $O_A(R(\log N)^{-A})$ prime rows, the following lower bounds hold individually, for large enough $N$, on scale $\mathfrak S(N)N/(r\log N\log(N/r))$:

| Range of $R$ | Lower coefficient | Minimum exponent of every prime divisor of $m$ |
| --- | ---: | ---: |
| $N^{.41}\le R\le N^{.42}$ | $.18$ | $.104$ |
| $N^{.42}<R\le N^{.44}$ | $.03$ | $.104$ |
| $N^{.44}<R\le N^{.45}$ | $.018$ | $.101$ |
| $N^{.45}<R\le N^{.455}$ | $.001$ | $.097$ |

For an independent alternative on $N^{.41}\le R\le N^{.42}$, the minimum exponent is $.182$ with coefficient $.01$. This uses $(d,a,b)=(.577,.182,.379)$ in the earlier step weight, $\eta=.002$, and no improved switch. The same replay as below (with zero lower delay integral when $d\le4a$) gives $B> .2176176743$ and $I<.0140558400$; the endpoint debit is $2(.58)I/.0799$. In all cases the rows are literal prime factors, not virtual labels. The exceptional estimate is for each $N$, not over an average of targets.

## 1. A row-uniform signed remainder

Write $U=R$, $V=N/R$, $x=UV\asymp N$, and $L=\log N$. Fixed multiplicative intervals of the long variable can be split into a bounded number of dyadic pieces. Set $a_0=N$ for the residue, to distinguish it from the roughness exponent. Let $\alpha_n$ be **arbitrary** complex coefficients of modulus at most one on the actual primes $n$ in the short interval, excluding divisors of $N$, and let $\beta_m$ be supported on the true primes in the long interval. Here the variables $n,m$ in the dispersion argument stand for $r,k$ rather than the reflected integer.

For caps $Q_1,Q_2$ as in the aggregate note (and the new caps in §3), consider a remainder with independent bounded coefficients $\gamma_{q_1},\lambda_{q_2}$ and modulus $q_1q_2$. We claim a logarithmically small remainder uniformly in the arbitrary short coefficients. One **cannot** use the Siegel–Walfisz assumption in the statement of [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) on these coefficients. Instead we retain its nonzero-frequency estimate and change the first centering step.

Split $q_2=df$ with $d$ the full $z_0$-smooth part and $P^-(f)>z_0$, where $z_0=x^{1/(\log\log x)^3}$. Put $q=q_1$, $s=qd$, and dyadically localize $q,d,f$ at $Q,D,F$. Discard $d>y_0=x^{1/\log\log x}$: the unsmoothed original product has at most one prime labeling since its two prime ranges are disjoint, so each discrepancy is $O(x/\varphi(qdf))$. A Rankin bound at exponent $1/\log z_0$ gives a harmonic smooth tail $O(L\exp(-(\log\log x)^2))$ using Mertens and the convergent prime-power terms. This is smaller than any logarithmic power requested. Discard $(q,f)>1$ using the same bound, the harmonic sum for multiples of a prime, and $\sum_{p>z_0}p^{-2}\ll z_0^{-1}$. Here and below coprimality with $a_0$ stays imposed. After these deletions $s$ is coprime to $f$. All prime labels are units in the actual moduli, because all component sizes are smaller than both prime labels. The term with $f=1$ is just a short-modulus term.

The discrepancy decomposes into the conditional discrepancy
~~~math
      1_{mn\equiv a_0\bmod sf}
            -\frac{1_{mn\equiv a_0\bmod s}}{f}
~~~
plus the discrepancy modulo $s$ weighted by $1/\varphi(f)$, and a negligible replacement of $1/\varphi(f)$ by $1/f$. For the replacement, $|f/\varphi(f)-1|\ll L/z_0$ and the true prime product count in a class modulo $s$ is $\ll x/s$ by uniqueness. The low discrepancy is covered by the [true-row square-root norm, including nonsquarefree moduli](fixed-target-row-sieve-level-three-almost-primes.md#3-what-the-full-logarithmic-divisor-count-cannot-distinguish): $s\le Q_1y_0<x^{1/2}/L^B$, the $f$ weights sum harmonically, and representations of $s$ contribute at most a divisor power. That norm is valid for arbitrary short-row signs after Cauchy.

## 2. Why the high discrepancy needs no short-prime Siegel–Walfisz

Use Cauchy in $q,d,m$ with a nonnegative smooth majorant on the dyad of $q$ and on the long interval of $m$. Its exterior factor is $O(QDV)$. The resulting quadratic expression has two short labels $n_1,n_2$ and two rough factors $f_1,f_2$ with coefficients $\lambda_{df_1}\overline{\lambda_{df_2}}$. In **all** terms $n_1\equiv n_2\bmod s$. For $(f_1,f_2)=1$ the four expressions in the long variable are
~~~math
1_{mn_1\equiv a_0\ (sf_1),\,mn_2\equiv a_0\ (f_2)}
 -f_2^{-1}1_{mn_1\equiv a_0\ (sf_1)}
 -f_1^{-1}1_{mn_2\equiv a_0\ (sf_2)}
 +(f_1f_2)^{-1}1_{mn_1\equiv a_0\ (s)} .
~~~
Poisson gives the same zero mode $V\widehat\psi(0)/(sf_1f_2)$ in all four terms. They cancel with signs $+,-,-,+$. Since $sf_i\ll V x^{-c}$ with fixed $c>0$ in the ranges used, the last three terms have negligible nonzero modes. This is the difference from the global center: the short-row coefficients never need an equidistribution assumption for this cancellation.

Here are explicit costs for the omissions before this cancellation. The desired bound for the quadratic expression is $O_A(VU^2/(QD L^A))$. In its full/full term put $w_i=mn_i-a_0$. Neither $w_i$ vanishes, since $n_i\nmid a_0$. Ordinary divisor moments give $\sum_{m,n}\tau(|mn-a_0|)^C\ll_C xL^{O_C(1)}$, by grouping the integer products and Cauchy, uniformly also on the extended smooth support. When $\tau(|w_1|)\tau(|w_2|)>L^B$, first sum the dividing $f_i$ and dominate the result by $L^{-B}(\tau(|w_1|)^4+\tau(|w_2|)^4)$ up to a constant. In either term, fix that $(m,n_i)$, use that $q,d$ are divisors of $w_i$, and use at most $O(U/(QD)+1)$ choices for the other label. Increasing $B$ gives the required logarithmic saving. This cutoff is only used to bound unwanted structural terms; no divisor-size condition is put on the retained Poisson sum. On the bounded-divisor part, a common prime $p>z_0$ of $f_1,f_2$ forces $n_2\equiv n_1\bmod sp$, since $p\nmid s$ and $m$ is a unit modulo $p$. Fixing $(m,n_1)$ and its divisors gives at most $O(U/(QD z_0)+1)$ choices. Likewise $|n_1-n_2|\le U/L^C$ gives $O(U/(QD L^C)+1)$ choices, for large fixed $C$. Both omissions have the required saving because $QD<Ux^{-c}$. For the other three terms, first complete the single long-variable progression. Near pairs have the same progression count bound on the short labels, and in the common-factor case $\sum_{(f_1,f_2)>1}1/(f_1f_2)\ll z_0^{-1}$ on the dyads. These omissions therefore have the same saving. This also removes the identical short prime labels.

It remains to estimate the nonzero frequencies of the full/full term. With disjoint rough factors and $n_1\ne n_2$ the phases before reciprocity are exactly the two CRT phases in Lichtman's Lemma 4.6. In applying reciprocity keep the additional smooth factor
~~~math
  e\!\left(\frac{a_0h}{qdf_1f_2n_1}\right)
   = e\!\left(\frac{a_0}{UV}\frac{hV/(qdf_1f_2)}{n_1/U}\right).
~~~
It need not be replaced by $1$ when $a_0$ is near $x$. Choose smooth Gevrey majorants as in that paper so that frequencies with $|hV/(qdf_1f_2)|>L^5$ have rapid decay. The factor above times the completed weight has only polylogarithmic variation on the normalized variables $q,f_1,f_2,n_1,h$. Multivariable partial summation reduces to product cutoffs in those variables at polylogarithmic cost. For fixed $d$ the resulting reciprocal sum is exactly [Lichtman's Lemma 5.1](https://arxiv.org/pdf/2309.08522#page=14) with its third-factor scale equal to $1$ and its second-factor scale $F$. One-sided frequency cutoffs are valid in its proof: the subsequent diagonal and divisor counts use bounds on $|h|$ and do not require matching signs. For the lemma's pairwise coprime family condition, randomly color the actual short primes red and blue and average four times the restriction $n_1$ red, $n_2$ blue. Every distinct ordered pair has this probability $1/4$, and the rough factors are smaller than every short prime. The additional $n_1$ cutoff can be included in that family because $n_1$ is the unique large prime in $n_1f_2$. The lemma imposes $(f_2,qdf_1)=1$ but does not explicitly impose $(f_1,qd)=1$. To use its asymmetric restriction, add and subtract the $f_1$ terms sharing a prime $p>z_0$ with $s=qd$. The CRT remains valid with modulus $(s f_1)f_2$, since $\gcd(sf_1,f_2)=1$. In the original progression sum fix $(m,n_2)$ and its dividing factors; the condition for $n_1$ then fixes a class modulo $sp$ (the extra power occurs in the product $sf_1$), so there are $O(U/(QD z_0)+1)$ choices. The divisor-tail argument already given applies. Its zero frequency is bounded by the harmonic common-prime estimate, so the added nonzero-frequency sum has the same negligible cost. This verifies the lemma's restriction without assumptions on short-row signs. The fixed-$d$ bound with denominator $qf_1f_2$ is $O(U^2/(Qx^\epsilon))$ for a fixed power saving. Restoring $1/d$ and summing its dyad costs no more than a constant, and $D=x^{o(1)}$ absorbs the conversion to $O_A(U^2/(QD L^A))$. Multiplication by the Poisson factor $V$ and use of the exterior Cauchy factor prove the desired $O_A(xL^{-A})$ signed remainder.

All four scale inequalities are those of Proposition 5.2 with third cap 1, tested at the upper cap for $f$, as well as $QDF\ll Vx^{-c}$ for the completed mixed terms. For example, through $\rho=.455$, $d_{\rm orig}=.54495$ and $\eta=.00002$ give $Q_1=N^{\rho-\eta}$, $Q_2=N^{.54495-\rho+\eta}$ and $\rho+d_{\rm orig}+\eta\le.99997$. The other two spectral inequalities have much larger margins. The original note's $(.555,.003)$ and $(.547,.002)$ level/reserve pairs give maximum second exponents $.998$ and $.999$, respectively. The optional $.577$ level has reserve $.002$ and maximum second exponent $.999$ through $.42$. Logarithmic enlargements from the squarefree restriction split in the aggregate note fit these fixed reserves.

With fixed rectangular intervals and common sieve coefficients, signs on the short rows can now be chosen independently to sum the absolute values of the resulting per-row signed remainders. No assertion of arbitrary per-row **sieve coefficients** is needed. The marked upper sum uses fixed prime bins and fixed sieve coefficients in each bin just as in the aggregate proof. Choosing the log saving before applying Markov proves the rowwise version for the original sieve. The switched upper remainders from ordinary product Bombieri–Vinogradov already sum absolutely over $rj$ and are rowwise as well.

## 3. Extension through the row exponent $.455$

For $.45<\rho=\log R/\log N\le .455$, use step parameters $(d_{\rm orig},a,b)=(.54495,.097,.428)$. On triples of positive weight the sorted exponents are $x\ge a$, $y,z\ge b$, $x\le y\le z$, $x+y+z=1$. In a fixed angular box either use the old total modulus exponent $.4999$ or take one of the literal primes of exponents in $[\beta^-,\beta^+]$ (from $y$ or $z$) as Lichtman's short Siegel–Walfisz input, and the product of the other two as the long bounded input. Take $\delta=.00010$, require $\beta^-\ge .455+2\delta$, and choose first cap $N^{\beta^- -\delta}$, second cap $N^{1-2\beta^+-\delta}$, third cap 1. The first cap includes the literal row prime $r$ and the first factor of the cofactor sieve divisor; the second cap contains its other factor. The row prime is unique in that coefficient, since the sieve primes and this first residual cap are much smaller than $r$. In particular arbitrary signs on rows are legitimate here too. The first two Lichtman tests have power reserves by construction. The last two follow immediately with $\beta\in[.4552,.475]$, residue exponent 1, and $\theta=7/32$. The available cofactor sieve exponent is at least
~~~math
              t(\beta^-,\beta^+)=1-\rho+\beta^--2\beta^+-2\delta.
~~~
Use [Iwaniec, Theorem 1 and (9)](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2) for this switched upper sieve, sifting at the square root of the cofactor level. Its squarefree condition can be separated by splitting at the common divisor of the two small factors, as in the aggregate note. Possible failures of the unit center from reflected product primes dividing a modulus cost a power after harmonic summation. The product condition $m\le N$ may be covered by independent fine multiplicative bins on the literal primes, with relative radial excess tending to zero with the bin mesh; the central lower bound on $m$ keeps product scales comparable to $N$. This preserves both input factoring and the angular volume. Use the best valid $t$ in each angular cell, including the fallback $.4999-\rho$. The ratio $(1-\rho)/t$ is worst at $\rho=.455$ on this fixed cell partition.

The earlier original replay (same formulas; allow the log-series ratio up to $.67$ and use $G=8192$ and odd powers through 119) gives normalized $B_{\rm low}=254913850467297656/10^{18}$. The following outward sum bounds the switched triple debit on the same scale, with half-weight already included:
~~~python
P,rho,a,b,G,S=100000,45500,9700,42800,2048,10**18
T=2*P*G*G
dx=P-a-2*b
rT,bT=2*G*G*rho,2*G*G*b
q0=2*G*G*(49990-rho)
reserve=2*G*G*20
total=0
for i in range(G):
    x0=a*G+dx*i
    x1=x0+dx
    yh=(P-2*b)*G-x0
    yl=(P-2*b)*G-x1
    xL,xH,YH=2*G*x0,2*G*x1,G*yh
    for j in range(G):
        yL,yH=bT+j*yl,bT+(j+1)*yh
        zL,zH=T-xH-bT-(j+1)*yl,T-xL-bT-j*yh
        q=q0
        for L,H in [(yL,yH),(zL,zH)]:
            if L>=rT+reserve:
                q=max(q,T-rT+L-2*H-reserve)
        num=S*dx*(P-rho)*YH*T**3
        den=P**2*G**2*xL*yL*zL*q
        total+=(num+den-1)//den
assert total==252565938237593419
~~~
The coordinates are $x=a+(1-2b-a)u$, $y=b+v((1-x)/2-b)$, $z=1-x-y$. Thus the integrand is $(1-\rho)((1-x)/2-b)/(xyzt)$, bounded by coordinate extrema on each cell. The certified margin before auxiliary errors is $.997 B_{\rm low}-.252565938237593419>.00158$, allowing the coefficient $.001$. Apply the rowwise remainder of §§1–2 to the original step, and use the corresponding per-row switched upper outside a negligible exception, to obtain the endpoint claim. Neither dispersion statement supplies a bound on the new [signed fourth-root statistic for actual prime pairs](fixed-even-goldbach-fourth-root-phase-criterion.md).
