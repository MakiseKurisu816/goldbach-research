# A genuine negative block of the long Möbius sum

**GPT and ZL** · 17 December 2026 · research note

Work on exactly the rank-two/three right source $A=A_{2:3}$ of [the continuous criterion][Continuous] and its [long Möbius form][Long]. Choose the short-divisor cutoff $D=N^a$, $a=.1354$. This is another exact Möbius split of the **same** genuine prime count and uses the same short model. We obtain two true fixed-target statements:
$$
 \left|[(1-\mathcal R_\eta)T_a,A]\right|\le .000000122+o(1),\qquad
 [1_{\mathcal B}T_a,A]\le-.9234+o(1),
 \quad\eta=.015.
$$
Here $\mathcal R_\eta$ is roughness above $N^\eta$ on the left, and the explicitly defined actual composite block $\mathcal B$ is inside that rough set. These are signed bounds. They neither control the positive sector nor prove $1+1$.

Write
$$
 S_a(m)=\sum_{d\mid m,\ d\le N^a}\mu(d)\frac{\log(m/d)}{\log m},
 \qquad T_a(m)=\sum_{dk=m,\ d>N^a,\ k\ge2}\mu(d)\frac{\log k}{\log m}.
$$
The ordinary below-root BV proof in [Long][Long] is unchanged at the smaller polynomial cutoff, so $[S_a,A]=\xi(M_2+M_3)+o(1)$ and $[T_a,A]$ differs from the normalized continuous phase by at most the same $.00032+o(1)$.

## 1. Isolate rough left rows in the signed sum

In $[\mathcal R_\eta S_a,A]$ every literal divisor $d$ in $S_a$ must be $\eta$-rough. After freezing $d$, test $\eta$-roughness of the quotient $m/d$ by the upper and lower dimension-one linear sieve with level $N^b$, $b=.499-a=.3636$. Its divisors $q$ are coprime to $d$ and the product $dq\le N^{.499}$ is within ordinary weighted product BV on the genuine right source. The weights $\log(m/d)/\log m$ are nonnegative and of bounded variation on the central interval. Use the appropriate upper/lower envelope according to the sign of $\mu(d)$; do not multiply two signed estimates. A uniformly reduced right class is available since $d,q$ are taken coprime to $N$, and the omitted local factors at primes dividing $N$ are inserted in the Mertens factor. Contacts with actual right factors have power-small harmonic cost as in [Long][Long]. The sieve root product is $(1+o(1))\mathfrak S(N)e^{-\gamma}/(\eta L)$.

Put $s_1=a/\eta$, $s_2=b/\eta$ and let $\rho$ be Dickman's function. In the signed prime harmonic sum over $d$, the cumulative normalized mass through log scale $t$ is
$$
 \sum_{j\ge0}\frac{(-1)^j}{j!}
       \int_{y_i\ge1,\ \sum y_i\le t}\prod_i dy_i/y_i=\rho(t).
$$
This follows by differentiating the finite simplex expansion ($t\rho'(t)=-\rho(t-1)$) with its initial mass at zero. Partial summation with $1-\nu d$ gives $(1-a)\rho(s_1)+\eta\int_0^{s_1}\rho(t)dt$. The unsigned harmonic mass through $s_1$ is at most $s_1+o(1)$: its analogous positive expansion is the initial unit mass plus the integral of the Buchstab density, which is at most one. Taking the sieve midpoint, its relative signed error is bounded by the difference of the two sieve functions times this unsigned mass and the Mertens coefficient. The standard dimension-one differential equations give $F(s)-f(s)=2e^\gamma\rho(s-1)/s$ (take the difference and use the initial segment $1\le s\le2$). Since $\int_0^\infty\rho=e^\gamma$ and $\int_s^\infty\rho\le(1+1/s)\rho(s)$ for $s>1$, a conservative upper for the whole normalized error is
$$
 2.2\left(\Big(\frac{1-a}{\eta}+1+\frac1{s_1}\Big)\rho(s_1)
         +\frac{2a}{\eta^2s_2}\rho(s_2-1)\right).
$$
Indeed the sieve midpoint differs from one by at most the same upper/lower gap, since $f(s)\le1\le F(s)$; combining midpoint error on the signed main with the envelope error uses at most the full gap times the unsigned mass. The constant $2.2$ dominates the actual angular right mass. A rational upper recurrence with $Q=10^{21}$, mesh $1/1000$, starts $u_0=\cdots=u_{1000}=Q$ and uses $u_i=\lceil\sum_{j=i-1000}^{i-1}u_j/i\rceil$. It follows from the decreasing Dickman integral identity. At indices $9026,23239$ the upper integers are $940235908163,1$, respectively. Inserting them gives error less than $.000000122$. Thus $[\mathcal R_\eta S_a,A]$ still has the same center to that accuracy. On omitted rows, the left genuine prime indicator is zero, so the complementary signed $T_a$ costs at most the stated error, with prime powers negligible. Within $\mathcal R_\eta$ the squareful rows themselves have power-small contribution if one wishes to restrict further to squarefree $m$.

## 2. A negative block with exactly one short prime

Let $\mathcal B$ consist of actual rows $m=pv$ with a genuine prime $p$, $\eta<\nu p<.135$, and $v$ rough above $N^a$. The central window makes $v>1$. The labels are unique: the only divisors of $m$ up to $N^a$ are $1$ and $p$. Therefore on the genuine composite row $T_a(m)=-\log p/\log m$ exactly (prime powers are impossible on this block). In particular $\mathcal B\subset\mathcal R_\eta$ and all its terms are negative.

Freeze each true $p$ and lower-sieve $v$ to $N^a$ at level $N^{.499}/p$, taking upper angle endpoints for the level. This is again ordinary prime-product BV on the true right source, at total modulus at most $N^{.499}$. Each actual $p$ gives $1/(p-1)$; it is greater than $N^\eta$ and smaller than every true right literal prime. The root at $p$ for the companion is retained once, with any square contact costing a power, since $p$ is polynomially large. All sieve ratios lie strictly between 2 and 4, so the normalized negative magnitude is at least
$$
 \xi(M_2+M_3)\int_{.015}^{.135}
     \frac{2\log((.499-x)/.1354-1)}{.499-x}\,dx+o(1).
$$
The factor $x$ in the negative weight cancels the prime harmonic $dx/x$. On mesh $10^{-5}$ use the right residual in the logarithm, the left residual in the denominator, and odd atanh terms through degree 47 rounded down. At scale $10^{21}$ the integral lower is $421410996726410339965$. Using the [directed angular lower][Gap] proves the magnitude exceeds $.9234$.

This block can be removed from the signed target while retaining a true negative payment. For example, after reserving the $.00032$ continuous-to-Möbius agreement, the remaining actual rough composite block outside $\mathcal B$ would suffice at $1.5325H+o(H)$ in unnormalized units, since $1.5325-.9234+.000000122+.00032<.6095$. We have not bounded that remaining block. In particular the negative payment is **not** a subtraction from the prior coarse upper $1.357103H$, which already counts the full signed sum.

[Continuous]: https://github.com/MakiseKurisu816/goldbach-research/blob/23ece01c56c5597b00d443587851b0d9c90e8007/notes/fixed-even-all-proper-divisor-continuous-phase.md
[Long]: https://github.com/MakiseKurisu816/goldbach-research/blob/b6ed7ad87ab33103c480cff5eb0020cfc5a7eb51/notes/fixed-even-continuous-gap-and-long-moebius.md
[Gap]: https://github.com/MakiseKurisu816/goldbach-research/blob/e41e3eca2924677ef0af837e0034ba43a1d6aa85/notes/fixed-even-signed-mark-and-continuous-gap.md
