# An upper sieve with two even-prefix corrections on the fixed prime line

**GPT and ZL** · 16 December 2026

An upper linear sieve on the reflected prime sequence for a fixed even integer can retain total level .578 outside two explicit classes of prime-factor prefixes. We reduce the level only after the fourth or sixth prime in these classes. Keeping all signs in the two resulting subtrees bounds the extra cost by less than .000116. We combine this estimate with an earlier marked lower sieve. The resulting two bounds are for sums containing the prime-pair term, not for that term in isolation.

## 1. Statement and support

Use [NL §3][NL], [QRC §§2–4][QRC], [PL Appendix A][PL] and [VSP §§1,3][VSP], and the first-crossing **marked lower** estimate in [RLM §§1,4][RLM]. Our new estimate is **unmarked**. For a large even N put $\nu d=\log d/\log N$, $I=[.001N,.999N]$, $\xi=.998$, $H=\mathfrak S(N)N/(\log N)^2$ with the Goldbach singular series
$$
 \mathfrak S(N)=2\prod_{p>2}\left(1-\frac1{(p-1)^2}\right)\prod_{p>2,\ p\mid N}\frac{p-1}{p-2}
$$
(products over primes), and $[X,Y]=H^{-1}\sum_{m+n=N;\ m,n\in I}X(m)Y(n)$. Let P denote primes coprime to N and R the squarefree units modulo N with least prime exponent above $a=.115$. We obtain
$$
 [P,R]\le \xi\cdot 4.890293088101529918+o(1).                          \tag{1}
$$
The decimal in (1) is an upper endpoint, not a conjectured asymptotic.

For $w=1-\sum_{p\mid n}.985(1-\nu p/.291)_+$ and $D_2=2\sum_{p<q,\ pq\mid n}(.368-\nu p-\nu q)_+$, both sums over primes, it follows that
$$
 [P,Rw_+]\le3.621975+o(1),\qquad
 [P,R(w+D_2)_+]\le3.630708+o(1).                                      \tag{2}
$$
These are alternatives, not additive. Both contain the same $[P,P]$ with coefficient 1 and neither is a lower bound for it. Here the first bounds $[P,P]+[P,A]$, where A is $Rw_+$ on products of two primes with least angle below .49, or three primes with the two least angles summing above .2865, and zero otherwise. The second estimates $[P,P]+[P,A^D]$ for $A^D=R(w+D_2)_+-P$ on I, exactly. To see (2), write $D_B=\sum_{p<q,\ pq\mid n}B(\nu p+\nu q)$ and use
$$
 R(w+D_B)_+=R-R(1-w)+R D_B+R(-w-D_B)_+ .
$$
This expression dominates $Rw_+$ for $B(s)=(\min(391/600-(985/582)s,5(.345-s)))_+$ as in VSP; for the second take $B(s)=2(.368-s)_+$ as in PL. Now apply RLM without changing a marked or corrective term, replacing **only** the price $4.895793857215041658$ for the positive unmarked term by (1) before multiplying by $\xi$. In particular the different pair weights of VSP and PL still have their separate charges. The final code starts at the two respective *unrounded* RLM certificate endpoints.

Take the small upper factor as in QRC with exponent cutoff $\chi$ and support $\le N^\sigma$ where $\sigma=10^{-9}$. Use the medium Rosser upper sieve on lists of distinct primes in decreasing order, with exponents $\chi<t_i\le a$; omit primes dividing N from both sieves. Put
$$
 D=.578,\qquad l=.15610,\qquad h=.20835,\qquad
 v_i=t_1+\cdots+t_i,\quad v_0=0.
$$
Use the ordinary odd tests $v_{i-1}+3t_i\le D$. Change the level for tests **strictly after** one of these disjoint even prefixes:

* At length four, if $t_1+t_4>h$, put $x=t_1$, $y=t_4$. Use $d=.49995+x/2$ if $3x+2y\le .49995+x/2$; otherwise use $d=.4998$.
* At length six, if $v=v_2<l$ and $v+t_6>h$, use $d=.49995+v/2$.

Otherwise use $d=D$. The first condition implies $v_2>h$, so the triggers cannot overlap. At a first failed test the whole discarded subtree, evaluated on the actual integer, is a negative hit times the indicator of no smaller hits. Consequently the medium polynomial is a pointwise upper bound and nonnegative. Multiply it by the nonnegative small upper factor. For a reflected prime coprime to N all excluded nonunit divisibility tests are vacuous; we need only an upper bound, so nonsquarefree survivors need not be subtracted.

## 2. Transfer at the true residue

We give the placement details to use the [NL §3][NL] transfer. The ordinary upper tests imply $v_{j-1}+2t_j\le D$ for all j, using the preceding odd test at untested even positions. After changing level the analogous bound holds for the later positions by the same argument. The length-four trigger itself has $v_4\le.46$; the length-six trigger has $v_6\le3v<.4683$. Thus for $d=.4998$ the **entire** product has medium exponent at most .4998. In this case and whenever the medium exponent is at most .49 use ordinary prime Bombieri–Vinogradov, including the small factor.

Otherwise use the order-three Heath–Brown prime opening of NL §3 and QRC §3.3. The one- and two-long cases there are unchanged: the total modulus exponent is below .61, and the remaining factor in the two-long case is below exponent .000009. The one-long multiplier is inverted only for a unit. These are the applications of [Lichtman, Lemma 3.4 and Proposition 3.2][L], respectively. Proper prime powers cost $N^{1/2+o(1)}$ by the divisor bound on the nonzero difference. For a short Siegel–Walfisz position of exponent $2\delta\le u\le1/3+.00000025$ take $\delta=10^{-6}$. We exhibit a middle group of exponent V leaving two bins of capacities
$$
             u-\delta,\qquad d-V-u+\delta                              \tag{3}
$$
for the remaining medium entries, putting the small part into the latter bin in addition. The greedy assignment is valid if at each remaining entry twice its exponent plus the preceding remaining exponents is at most $d-V$.

First suppose $d=D$. Seek $l\le V\le h$. Take the first prefix reaching l if it fits h. A crossing at length at least four always fits since $4l/3<h$. The only failures possible are the following:

* If $v_2>h$, keep $t_1$, skip $t_2$, and skip $t_3$ only if $t_1+t_3>h$. The first retained pair fits, since $t_1+t_4\le h$ and there are at least five slots. If the retained pair has not reached l, append consecutive entries until l is attained. The available sum exceeds $.49-2a>l$. Since $t_1>h/2$ the final exponent sum on appending is below $2l-h/2<h$.
* If $v=v_2<l$ and $v+t_3>h$, then $v>2h/3$. Keep v and skip the next entries until one fits the upper limit h together with v. There are at least seven entries, since six would give at most $3v<.4683$; we skip at most the third through fifth, as $v+t_6\le h$. If necessary append until reaching l. The available sum is above $.49-3l/2>l$ and on appending the final sum is below $2l-2h/3<h$.

At a skipped position the remaining-list squared-prefix cost is at most $3a$ or $4l/2$, respectively, both below $D-h$. After the last selected index it is the original squared-prefix cost minus V.

On the length-four correction with $d=.49995+x/2$ use $V=x$ alone. Through the fourth entry the original squared tests cost at most .46 up to the third, then at most $3x+2y\le d$. On the length-six correction use $V=v$; through that position the original squared tests cost at most $3.5v<d$ (and the very first costs at most $2v$). Subsequent squared tests hold at d. In both cases $d-V\ge .4219$ so both capacities (3) are positive, as also in the unmodified case.

Writing $q_i$ for the three actual group exponents, $q_2=V$, $q_1\le u-\delta$, $q_3\le d-V-u+\delta+\sigma$. For $d=D$ we have $2d-V\le.9999$ and $\theta+2d+3V\le1.9998$ with $\theta=7/32$; on a correction $2d-V=.9999$ and $2d+3V\le1.6243$. Hence $2u+q_2+2q_3<1-8\sigma$ and $\theta+u+q_1+5q_2+2q_3<2-15\sigma$. Also $u+q_3-q_2<.5$, so the last spectral test is weaker. Thus [Lichtman Proposition 5.2][Lichtman] applies at the actual shift N, as in NL (7). At fixed $\chi$ the selection is made on log-fine boxes with the original tests, endpoints and ordering isolated by negligible collars as in QRC §§3.2–3.3. The groups are recovered by their disjoint prime intervals and the small part by its cutoff. Assign each box once, without summing over all feasible assignments. We use this for the signed polynomial, not for errors absolute over individual moduli. Take $N\to\infty$ before $\chi\downarrow0$. The principal terms have factor $1/(p-1)$ at each tested prime and the ordinary QRC normalization including $\mathfrak S(N)$.

## 3. Model and integer certificate

Write $U(e,t)=e^{-\gamma}F(e/t)/t$ for the ordinary normalized upper model with residual level e and cutoff t. It is $2/e$ for $1\le e/t\le3$. This expression extends to $0<e/t<1$ here: the first odd test permits no first prime above exponent $e/3$, so the polynomial is exactly the ordinary upper polynomial at cutoff $e/3$. For all $e>0$ we have $0\le-\partial_e U(e,t)\le 2/e^2$ by the delay equations as in RLM §3: for $s\ge3$ the quantity $s(F(s)-f(s-1))$ decreases from $2e^\gamma$. Direct integration gives
$$
 U(D,a)=\frac2D\left(1+C(233/115)+C_2(3/115)\right),\quad
 C(z)=\int_0^z\frac{\log(1+x)}{2+x}\,dx,\qquad
 C_2(z)=\int_0^z\frac1{4+x}\int_0^x\frac{C(t)}{3+t}\,dt\,dx
 \le z^4/576
$$
using $C(t)\le t^2/4$ in the last bound. This is a formal comparison price; we need no arithmetic transfer of the unmodified whole level.

At an admitted trigger of even length k, retain the **entire** prefix subtree, including its root, with its signs. At the principal-term level it changes by
$$
 \big(U(d-v_k,t_k)-U(D-v_k,t_k)\big)\prod_{i\le k}dt_i/t_i
$$
on the decreasing simplex. This follows by applying the ordinary independent small and medium prime model to the remaining positions. There is no factorial for the already ordered prefix. All trigger angles are bounded away from zero and residual levels are uniformly positive, so the compact parameter subdivision and limiting order of RLM §3 apply. Failed earlier tests need no charge.

In the first case $v_4\ge3h-2a$ and $D-v_4<3t_4$. Both prices are $2/e$ at their respective e; in particular $d-v_4\ge.0398$. Bound $v_4$ above by $3x+y$, integrate the two intermediate ordered angles and charge at most
$$
 B_4=\int_{h/2}^a\int_{h-x}^{x}
 \frac{2(D-d)}{(d-3x-y)(D-3x-y)}
 \frac{\log^2(x/y)}{2}\frac{dy\,dx}{xy}.
$$
In the second case $d-v_6\ge.49995-2.5v$, $2(D-d)=l-v$. Change $t_1$ to v, bound $1/t_1\le1/(h-v)$ and retain the ordering of the five other angles between $h-v$ and $v/2$. By the derivative bound their total charge is at most
$$
 \int_{2h/3}^l\frac{l-v}{(.49995-2.5v)^2}
 \frac{\log^5(v/(2(h-v)))}{120(h-v)}\,dv
 \ \le\ B_6:=\frac{(l-2h/3)^2(3l-2h)^5}{5040(h-l)(.49995-2.5l)^2(2(h-l))^5}.
$$
Here use $\log r\le r-1$ and integrate $(l-v)(v-2h/3)^5$ exactly.

## 4. Reproduction

The following JavaScript uses scale $10^{18}$. For C use $10^4$ midpoint panels; the second derivative of the integrand has absolute value at most 2 on the interval by differentiation. The odd log series through degree 69 has remainder below $10^{-18}$ at argument at most .51. For $B_4$ extend to full cells of side $.000025$; with x,y lower and X,Y upper endpoints use $3X+Y$ and $\log(X/y)\le(X-y)(1/X+1/y)/2$. The program variable d is twice a lower level on the cell; if the good inequality is uncertain use the ordinary BV level. The first line reports C, the uncorrected U, the two upper charges, and the total upper endpoint, respectively
$$
 413261392681051812,\quad4890177832128303855,\quad112515700025879,\quad2740273200184,\quad4890293088101529918.
$$
The final outputs have scale $10^{30}$ and are $3621974818133572406769737949176$ and $3630707936328734644409068932000$, respectively.

```js
const M=10n**6n,R=10n**18n,D=578000n,L=156100n,H=208350n,T=115000n
function up(n,d){if(n<0n||d<=0n)throw Error();return (n+d-1n)/d}
function log1(n,d){
 let a=n,b=n+2n*d,s=0n
 if(100n*a>51n*b)throw Error()
 for(let h=1n;h<70n;h+=2n)s+=up(2n*R*a**h,h*b**h)
 return s+1n
}
let N=10000n,C=0n
for(let i=0n;i<N;i++){
 let n=233n*(2n*i+1n),d=230n*N
 C+=up(466n*log1(n,d),2n*d+n)
}
C+=up(233n**3n*R,12n*115n**3n*N*N)
let U=up(2n*M*(R+C+up(3n**4n*R,576n*115n**4n)),D)
let h=25n,B=0n
for(let x=H/2n;x<T;x+=h){
 let X=x+h
 for(let y=H-X;y<X;y+=h){
  let Y=y+h,V=3n*X+Y,d=5n*X+4n*Y<=999900n?999900n+x:999600n
  B+=up(h*h*R*M*(2n*D-d)*(X-y)**2n*(X+y)**2n,
        4n*(d-2n*V)*(D-V)*X**2n*y**3n*x)
 }
}
let E=up(M*R*(L-2n*H/3n)**2n*(3n*L-2n*H)**5n,
  5040n*(H-L)*(499950n-5n*L/2n)**2n*(2n*(H-L))**5n)
console.log([C,U,B,E,U+B+E].map(String).join(' '))

const Z=4895793857215041658n-(U+B+E)
for(let [m,cap] of [
 [3627464585708857123289737949176n,3621975n],
 [3636197703904019360929068932000n,3630708n]
]){
 let n=m-998n*Z*10n**9n
 if(n>=cap*10n**24n)throw Error('cap')
 console.log(String(n))
}
```

[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md
[VSP]: https://github.com/MakiseKurisu816/goldbach-research/blob/9fd368ace75a60bcea87e8ba9ac90f44e2c25add/papers/gpt-zl-slim-vertex-square/README.md
[Lichtman]: https://arxiv.org/pdf/2309.08522#page=20
[RLM]: https://github.com/MakiseKurisu816/goldbach-research/blob/251ca76400403dae9aeaba22dee5221f791b6505/papers/gpt-zl-first-crossing-marked/README.md
[L]: https://arxiv.org/pdf/2309.08522
