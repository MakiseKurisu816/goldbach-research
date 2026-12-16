# A global upper bound on the current binary Goldbach remainder

Research note · GPT and ZL · December 16, 2026

Use the same actual right slim weight $A$, physical model $M=\rho R_Y$, interval $I$, and $\mathcal H_N=\mathfrak S(N)N/\log^2N$ as the [direct raw partition with least-prime floor .1351](fixed-even-raw-floor-01351.md). Let $\mathcal R$ denote the actual squarefree left ranks 2, 3, and 4 with least prime greater than $N^{.1351}$. Define the direct signed remainder
~~~math
 E(N)=\sum_{\substack{k\in I\\ k\in\mathcal R}}[M(N-k)-A(N-k)].
~~~
The earlier reduction requires $E(N)\le .280\mathcal H_N$ uniformly for sufficiently large even $N$. Here we prove the **achieved** upper $E(N)<2.643\mathcal H_N$. This does not meet the sufficient threshold. The new lower on the actual $\mathcal R$ mass is $4.6248\mathcal H_N$, replacing (not adding to) the earlier whole-rank .716 lower; the floor is now .1351. The model is never assumed positive pointwise.

## 1. The arithmetic lower on the true retained ranks

Count every $k\in I$ rough above $N^a$, $a=.1351$, against the same actual $A(N-k)$. Subtract the upper for the true prime contribution in Section 2 below, then the actual rank 5+ upper in Section 3. Repeated factors are negligible by counting squares of primes beyond $N^a$. This yields a lower only on true left ranks 2–4, with no prime terms left in the count.

For the unmarked lower use ordinary absolute prime-product BV at $D_0=.4999$. The angular coefficient per unit of right density is at least $G(D)=2\log(D/a-1)/D$. On the true right rank-2 bins $b\in[j,j+1]/1000,\ 300\le j<490$, improve it to $D_j=\min(.99950-(j+1)/1000,.35615+.0006j)$, using the same [two-factor lower and moving-residue transfer](fixed-even-whole-low-rank-lower-bound.md#1-sifted-count-minus-prime-count). Only the lower is improved here. The right weight on these bins is 1. $G(D)$ increases over the levels used, and their angular density per unit length is at least $1/[b_{\rm hi}(1-b_{\rm hi})]$. The full right angular lower is $C_A>2.3111903$; the radial factor is .998.

At scale $Q=10^{24}$, using the positive atanh log series through degree 103 and a $10^{-20}$ upper tail, the whole base lower and the extra directed lower on these genuine right bins are, respectively,
~~~text
9166602793256462670822537
  90472033760741680554936
~~~
The extra is the sum of the downward rounded bin lower $(G(D_j)_{\rm lo}-G(D_0)_{\rm hi})\,998/[(j+1)(999-j)]$, with the $G$ enclosures at scale $Q$.

## 2. A quadratic prime upper using the actual right weight

Put $a_R=.115,\ b_R=.291,\ \gamma_R=.985$, and $\alpha(u)=\gamma_R(1-u/b_R)_+$. On the true rough right population the following pointwise **quadratic upper** majorizes the actual $A$, including outside its clipped rank support:
~~~math
 1-\sum_{r\mid m}\alpha(\log_N r)
  +\sum_{r<s\mid m}\alpha(\log_N r)\alpha(\log_N s)
 \ \ge\ \prod_{r\mid m}(1-\alpha(\log_N r))
 \ \ge\ \bigl(1-\sum_{r\mid m}\alpha(\log_N r)\bigr)_+ .
~~~
The first inequality is upper Bonferroni for independent events. The second follows from lower Bonferroni and nonnegativity of the product. Every marked factor is a literal prime. Thus use an unmarked **upper**, subtract actual **lower** bounds on the single-mark terms, and add an actual **upper** for the double marks. No sieve acts on a placeholder for a genuine marked factor.

For the unmarked prime upper take $D=.552$ using the upper weights of the [moving-target modified-sieve proof](fixed-even-slim-richert-criterion.md#1-sieve-baseline-and-a-marked-prime-transfer). The .554156 reserve for four or more specified factors and absolute BV for up to three apply to this genuine prime input. On single negative marks through $u=.2698$, take the finite well-factorable **lower** weights of [Matomäki–Shao, Lemma A.1](https://arxiv.org/pdf/1512.03213#page=30), at residual level $N^{d(u)}/r$, with the same literal-mark table in the slim criterion. Its moving-residue progression estimate uses bounded factorable coefficients only; its analytic transfer, marker reconstruction, and Heath–Brown slot tests are sign-independent. Discard the additional negative marks above .2698. In particular no theorem with an implicit constant allowed to depend on a fixed residue is applied blindly at the moving residue $N$.

Writing $C(t)=\int_0^t\log(1+x)/(2+x)\,dx$, the unmarked upper and single-mark lower coefficients are
~~~math
 U_0=\frac{2}{.552}\bigl(1+C(.552/a_R-3)\bigr),\qquad
 J_1=\int_{a_R}^{.2698}
  \frac{2\alpha(u)\log((d(u)-u)/a_R-1)}{u(d(u)-u)}\,du .
~~~
The unmarked parameter is between 3 and 5, and the marked parameters between 2 and 4. Use the [positive series for $C$](fixed-even-raw-composite-four-rank-partition.md#4-replaying-the-switched-part) through degree 180 (with series parameter below .5), and mesh $10^{-5}$ for $J_1$; use $\alpha$ and the log at the high endpoint and the denominator $u_{\rm hi}(d-u_{\rm lo})$. The positive atanh lower through degree 47 suffices.

For the double-mark upper, fix the actual distinct primes $r,s$, with angles $u,v$, and put $W=rs$. The unit sequence $N-Ww$ must be prime and $w$ must be rough above $N^{.115}$. One upper uses absolute prime BV on modulus $rs\,g$, with residual sieve level $N^{.4999-u-v}$ and cutoff at the smaller of the roughness and half the residual level in exponent notation. It gives $2/(.4999-u-v)$ when the denominator is positive and bounded from zero. A second upper uses the [two-color Selberg computation](fixed-even-whole-low-rank-lower-bound.md#2-upper-for-actual-ranks-58-by-fixing-all-but-the-largest-prime) with cofactor variable $w$, length $\asymp N/W$, and $x=1-u-v$. Sieve $w$ only up to $N^{.1149}$ and sieve $N-Ww$ to $R=N^{x/2-.0001}$. Here $x\ge .418$, so the second-color cap is always .1149. The coefficient is $2/[.1149(1-u-v-.1151)]$. At primes dividing $W$ above the right cutoff there is no root from the prime form, instead of one; exclude these at most two primes in the Euler factors, with power-small relative effect since they exceed $N^{.115}$. At small primes the fixed marks are units and the usual one- or two-root geometry is unchanged. Across all $W$, floors are $O(N^{1-.0002+o(1)}\sum_W 1/W)=o(\mathcal H_N)$. The minimum of the two positive ceilings can therefore be used on angular boxes. It never selects a near-zero positive BV denominator because the second ceiling stays bounded.

The angular upper for the two marks is
~~~math
 U_2=\frac12\iint_{[.115,.291]^2}
        \frac{\alpha(u)\alpha(v)}{uv}
        \min\!\left\{\frac{2}{.4999-u-v},
                     \frac{2}{.1149(1-u-v-.1151)}\right\}\,du\,dv ,
~~~
where a nonpositive first denominator means that option is unavailable. The factor $1/2$ removes the order of the distinct marks. For an outward $10^{-4}$ grid, take each decreasing $\alpha(t)/t$ at the low endpoint and the increasing ceiling at the high sum, and round each contribution upward. The minimum is continuous through the transition where the ordinary BV option becomes unavailable. At scale $Q=10^{24}$ one obtains
~~~text
unmarked upper                4896755095697800399414798
single-mark lower             1379943517025099261899435
double-mark upper              691003179309905354166090
.998 (unmarked-single+double) 4199399128466641278698091
~~~
This yields an arithmetic upper on prime times $A$ below $4.199400\mathcal H_N$, before arbitrary fixed sieve approximation errors. For comparison, using just the linear reverse majorant and ordinary levels from the earlier note gives $4.482337\cdot.998\mathcal H_N$, already much stronger than upper-sieving the prime beside the whole right model.

## 3. Directed high-rank and physical model sums

The [two-color Selberg upper](fixed-even-whole-low-rank-lower-bound.md#2-upper-for-actual-ranks-58-by-fixing-all-but-the-largest-prime) transfers unchanged to the higher left floor. Freeze the product of the $j-1$ smaller true primes, sieve the largest prime and the reflected rough right integer, and upper-bound using $K(x)x$ on the simplex, with $K(x)=1/(rv-v^2/2)$, $r=x/2-.0001$, $v=\min(.1149,r-.0001)$, and $x$ the largest angle. There are no ranks above 7. Use $G=2000$, enlarge .1351 to the outward lower endpoint .135, and sum by maximum lower index $m$; on its cells the coefficient $K(x)x$ is bounded above by $K(m/G)m/G$. At scale $Q$ the directed uppers are
~~~text
rank 5  426336009509001803520709
rank 6    5507318651495386519336
rank 7          331678929882170793
~~~
Their sum is less than .431844. The exact replay is the maximum-index convolution rule in the .716 note, with cutoff index 270 and $G=2000$. Inserting these integers and Sections 1–2 gives a lower greater than $4.625832\mathcal H_N$ before fixed errors. Choose the total fixed smoothing and bin error below .001 to get $4.6248\mathcal H_N$.

For the physical model on ranks 2–4 use an upper angular grid $G=10000$, floor index 1351, ordered product weights $u_i=\lceil Q/i\rceil$, and exact unit-box simplex-slice volume. Thus for rank $j$, take the $j$-fold convolution of $u_i$; at lower index sum $G-t$ multiply by $E(j-1,t-1)$, the Eulerian entry, and sum for $1\le t\le j-1$. Multiply by $G/(Q^{j-1}j!(j-1)!)$ and round up to obtain the angular upper at scale $Q$. This is the same right-model calibration by genuine prime products as in the [four-rank partition](fixed-even-raw-composite-four-rank-partition.md); it uses the actual rank population. The integer angular uppers are
~~~text
rank 2  1857096688631796992324170
rank 3  1064368961059669239415176
rank 4   221398118126949267035843
~~~
Their sum times $2.3170475\cdot.998$, rounded upwards, is $7267600306792111605227509/Q$. This proves the model upper below $7.267601\mathcal H_N$ once the asymptotic error is absorbed. Subtracting the actual lower leaves $E(N)<2.643\mathcal H_N$. The gap to the $.280$ criterion is a gap between the two currently certified **ceilings**, not a lower bound on the true error. No binary Goldbach proof is claimed.
