# Coupling the prime-gap second moment to a composite response

**GPT and ZL** · 16 December 2026 · research note

We keep **exactly** the window, ordered count and center of [PGS §§1–3][PGS]. The estimate is
$$
 V+1.246364G\le 6.986+o(1).                                      \tag{1}
$$
This is an upper bound on a signed moment of genuine pairs, **not** the sufficient $.155$ from PGS. The proof uses an additional mixed prime–composite response at the same least label, not an independent copy of a prime count. All little-oh statements are as $N$ tends to infinity through even values. The upper estimate in [PGS (8)][PGS] was $V+1.4197G\le7.15554+o(1)$. In (1) both the constant and the coefficient of $G$ change; the new upper for $V$ alone uses only $G\ge0$.

## 1. The same-label crossing

Let $L=\log N,\ \nu=\log_N,\ I=[.001N,.999N],\ \xi=.998,\ H=\mathfrak S(N)N/L^2$ with the full singular series, and $[U,Z]=H^{-1}\sum_{m+n=N,\ m,n\in I} U(m)Z(n)$. Take primes $P$ coprime to $N$, $R_z$ the squarefree units with least prime $>N^z$, and $G=[P,P]$. Take $A$ on $R_{.115}$, of rank two with least angle below $.49$ or rank three with the smallest two angles summing to more than $.2865$, with weight $(1-\sum_{\ell\mid n}g(\nu\ell))_+$ for primes $\ell$ and $g(t)=.985(1-t/.291)_+$, zero otherwise. Write $A_p=A1_{P^-=p}$ and $b_p(k)=A_p(pk)1_{pk\in I}$. For $p\nmid N$ prime with $.115<x=\nu p<.49$ let
$$
 C(x)=\frac{1-g(x)}{1-x}+\int_{\max(x,.2865-x)}^{(1-x)/2}
     (1-g(x)-g(s))_+\frac{ds}{s(1-x-s)},\qquad \mu_p=\xi H C(x)/p,
$$
with zero for an empty integral. Put $T_p=H[P,A_p]$, $t_p=T_p/\mu_p$. Write $M,Y,K,V$ for the respective sums of $1,t_p,t_p^2,(t_p-1)^2$ with measure $\mu_p/H$ and use subscripts for label restrictions. Thus $Y=[P,A]$ and $V=K-2Y+M$.

Set $r=.194,\ y=.220,\ C_0=R_r-R_y,\ B=R_y-P$. In $I$, $C_0$ consists of composites. Write $L_0=\{x\le r\}$, $J=\{r<x\le y\}$, $U=\{x>y\}$ and $E=\{x>.47\}$, abbreviating label sets. Put $A_U=\sum_{p\in U} A_p$, so $0\le A_U\le B$. For $p\in U$ define
$$
 D_p=H[C_0,A_p],\qquad d_p=D_p/\mu_p,\quad
 X=\frac1H\sum_{p\in U}\mu_p t_pd_p,\qquad Y_C=[P,C_0].
$$
Here $d_p,t_p=O(1)$ universally by the two-root upper sieve ([PGS §2][PGS]): both $k,N-pk$ are rough to $N^{.115}$, the two excluded roots coincide precisely at primes dividing $N$ below this cutoff, and $C(x)>.404$.

The term $X$ also has a sparse realization. Put $f_p(k)=b_p(k)P(N-pk)$ and $a_p(k)=b_p(k)C_0(N-pk)$. With $D$ a sufficiently large fixed integer and $J_D=\sum_{D<d\le2D}1/d$, one has
$$
 X=\frac1{H J_D}\sum_{p\in U}\frac1{\mu_p}
 \sum_{D<d\le2D}\ \sum_{\ell>\sqrt N\ {\rm prime}}\!\!\log\ell
 \sum_k\{f_p(k)a_p(k+d\ell)+a_p(k)f_p(k+d\ell)\}
   +O(D^{-1/2})+o_D(1).                                        \tag{2}
$$
Indeed the proof of [PGS (3)–(4)][PGS] for each of $f_p,a_p,f_p+a_p$ is unchanged: the two response supports are disjoint, so all three are bounded by the same indicator of the two rough forms above. The statement of PGS uses $P(N-pk)$, so here we specify why the proof extends. With $X_p=N/p>N^{.51}$ and $1\le Z\le L^{100}$ the two-root Selberg square of PGS §2 sieves $k(N-pk)$ only by primes in $(2Z,X_p^{.02}]$. Its normalization, off-diagonal Bessel estimate and rounding loss are unchanged, and no one-root square is necessary. Thus (3) there holds, uniformly even after an additive shift, with norm $O((\log(2Z))^2\mu_p^2)$ in the squared estimate. For PGS §3 only the kernel variable $\ell$ is a prime variable in the circle argument: the three columns have this same Fourier bound, $\ell^1$ norm $O(\mu_p)$, and are bounded by one. The cost $O_D(X_p\sqrt N L)$ for removing $\ell\le\sqrt N$ is $o_D(\mu_p^2)$ uniformly. Subtract the first two identities from the third and divide by two; $\sum\mu_p/H=O(1)$. The responses are automatically different, and the larger prime factor $\ell$ of their difference is unique, as is $p$ from $pd$ once $N$ is large. First $N\to\infty$, then $D\to\infty$. No small exceptional label or prime subset is used as denominator.

## 2. A reverse lower estimate and the small labels

Use $c_0,m$ for the ordered angular masses of $C_0,B$, respectively, without $\xi$; thus the true $I$ counts multiplied by $L/N$ are $\xi c_0+o(1),\xi m+o(1)$. We use
$$
 [C_0,R_y]\ge \xi l c_0+o(1),\qquad
 l=1.698,\quad c_0>.34185,\quad m<1.55225.                       \tag{3}
$$
To verify the first inequality, apply the actual lower test of [QA §§1–3][QA] with **source** $C_0$ instead of $P$. This does not follow by applying QA's theorem without change. It is a positive rank 2–5 source with its true least prime at angle $u\in(.194,.220]$. On fixed angular cells and then log-fine product boxes this is the independent short Siegel–Walfisz variable, with the other true primes grouped into the coefficient. Thus all words of the initial lower sieve to $z=1/7$ at level $.570$ are admitted by the literal packing of QA §3: $u<1/3$ and all three capacities there have room. Subtract the actual first hit at $s\in(z,y]$ by the tagged upper sieve at residual level
$$
 H(s)-\eta=\min((1-s)/2,57/64-5s/2)-\eta,
$$
using a cell upper endpoint and a small fixed $\eta>0$. The cutoff $(H(s)-\eta)/3<s$ in angle suffices and $H(s)\ge.340625>u$. The marker stands alone in the second bin and the squared prefixes fill the other two as in QA. Use the true fixed residue $N$ and both small-prime signs. Normalization is by the full $H$, so the source factor is $\xi c_0$, not a half-interval factor.

Here and below the transfer conventions are those of [NL §3][NL], [PL §§3–6][PL] and [PC §4][PC]. Keep the genuine units through the discrepancy, then remove the common-prime exclusions in the principal count. All unopened measured factors exceed a fixed power of $N$; restoring each common prime to that count costs one extra prime reciprocal, with divisor losses $N^{o(1)}$. The measured products themselves have bounded multiplicity; units lost on the other actual arm of a rough row require some $p\mid N$ above the rough threshold and are negligible. Rough squares, including repeated markers, have power saving. Ordering and interval boundaries are first separated on log-fine boxes with arbitrary fixed log savings as in NL. The moving cut is frozen on each fixed cell. The auxiliary level is taken inside fixed slacks before $N$ grows; let the tiny-prime exponent then tend to zero, finally shrink the cells and level losses. The dimension-one main term is [QA (3)][QA] evaluated at $.220$ (no use of its subsequent rank truncation). With $b=25/128,A_*=57/64$, this is
$$
 \frac2{.570}\log(7\cdot .570-1)-4\log\frac{6b}{1-b}
 -\frac2{A_*}\log\frac{y(A_*-5b/2)}{b(A_*-5y/2)} > l.
$$

For the labels up to $r$, [PGS §5][PGS] and [its supplement][PLE] give
$$
 K_{L_0}-2Y_{L_0}\le -.03506\cdot.01191-.01094\cdot1.954\cdot.50986+o(1).
$$
For $J$ we have
$$
 K_J-2Y_J\le .455\cdot.760\,Y_C+o(1).                            \tag{4}
$$
Use only the **upper** part of [the supplement §2][PLE], with each fixed $.00002$ cell ending at $x_+$ and residual level $h_0=\min(.49994-x_+/2,.89056-5x_+/2)$. The literal $p$ alone goes into group two with any chosen subset indicator. $h_0>.3405>1/3+.00000025$ permits all the prime-source short positions. The two middle tests are $2h_0+x_++2\cdot10^{-6}\le.999882$ and $7/32+2h_0+5x_++10^{-6}\le1.999871$; the last follows since $h_0-x_++o(1)<1/2$. The one/two long cases still have total level below $.598$. Every row counted here has quotient rough to $N^{h_0/3}$ and weight at most $1-g(x)$. Thus $t_p\le 2(1-g(x))/(h_0 C(x))\le2.455$ up to an error with summed positive part $o(1)$ under $\mu_p/H$ (choose the violating subset). Multiply by $t_p=O(1)$. Finally $Y_J\le .760 Y_C$ since the true $A_p$ on this range are disjoint subweights of $C_0$, each at most $.760$. The numerical inequalities are checked in §5.

## 3. Two simultaneous caps for the high labels

Put $\kappa=3.424,\ \delta=.010,\ h=.678$. We claim
$$
 \begin{aligned}
  t_p+d_p&\le\kappa+\delta\,1_E(p),&d_p&\le h\quad(p\in U),\\
  [C_0,B-A_U]&\le h(\xi m-M_U)+o(1).
 \end{aligned}                                                   \tag{5}
$$
Both pointwise-looking inequalities mean that the positive parts of violations have total measure $o(1)$ under $\mu_p/H$. They hold simultaneously with no assumption on which labels have large prime or composite counts.

For the first, $P+C_0\le R_r$. Test the actual $A^\omega=\sum_{p\in U}\omega_p A_p$ for any subset mask against $R_r$. Use the two stages of [PL §§3–6][PL] unchanged, except that the first-hit subtraction stops at $.194$. For $x\le.47$ the resulting upper is that of [PGS (9)][PGS], namely $3.42379$: the source is now masked but PL supplies exactly the required transfer with $D_*=.59765625$. For $x>.47$ use PL with $D_*=.5881$. The PL price $3.4321$ needs back the positive deduction on the interval from $.194$ to $.5881/3$. Its integrand
$$
 \frac{2\log((.5881-2s)/s)}{s(.5881-s)}
$$
is decreasing there and below $.823$ by $\log(1+t)\le t$. Hence the increased price is below $3.4321+.002034\cdot .823<3.434$. This proves the first cap by taking the violating subsets separately. We will also use $Y_E\le 3.4321 M_E+o(1)$ and $M_E\le .08+o(1)$ from PL and PGS, as well as $[P,R_r]\le\xi\kappa+o(1)$ from PGS.

For the two other bounds measure either $A^\omega$ or the **unmasked** nonnegative angular source $B-A_U$ of rank 2–4. Test a literal minimum $s=\nu q\in(.194,.220]$ on the reflected side and upper-sieve the quotient to exponent $T(s)/3$, with
$$
 T(s)=\min(.49996-s/2,.89058-5s/2,.58805-s).
$$
Use the right endpoint in each fine fixed cell; $T(s)\ge .34058$ and $T(s)/3<s$. With one count for the genuine minimum and price $1/(q-1)$, this gives the upper
$$
 \int_r^y \frac{2\,ds}{sT(s)}<.678
$$
per unit source mass. The masses are $\sum_p\omega_p\mu_p/H+o(1)$ and $\xi m-M_U+o(1)$ by PL §2.

Here are the distribution details. For an independent short exponent $10^{-6}\le u\le .39$ use [NL (7)][NL] (the four tests for [Lichtman, Proposition 5.2][L]) with $\theta=7/32$, $e=5\cdot10^{-7}$, and auxiliary exponent sufficiently small below $10^{-9}$. For $u\le T=T(s)$ take capacities $(u-e,s,T-u+e)$ before the auxiliary. The two middle tests are bounded by $2T+s+2e\le.999921$ and $\theta+2T+5s+e\le1.999911$, and the last follows since $T-s+e<1/2$. For $u>T$ take $(u-e,T+s-u+e,0)$ and put the marker in bin one since $T>.34>s$. The second test is now at most $.39+.58805+e$. The last two are decreasing functions of $u$ as in NL §3, with slopes $-3$ and $4\theta-3$; at $u=T$ the third is bounded by $\theta+2T+5s+4e$, and the fourth by the third. In either placement the residual medium word fills the two remaining capacities greedily by its squared prefixes. Use the actual modulus and the same boundary, sign and principal conventions as in §2.

For $A^\omega$, apply [PL §§4–5][PL]. The joint weight on the least prime stays in the long group. In a triple the smaller unmarked prime is short since $x>.220$ rules out two others exceeding $.39$. Opening the prime quotient in a pair is exactly the remaining first term of PL (4); two long positions there are impossible as well. If no short slot occurs, PL gives one long interval at fixed $p,f$ with $\nu f\le.00004+o(1)$. Its treatment of $d\le N^{.4999}$ is unchanged. At exponent $d_0>.4999$ the residual medium slots have total above $.4999-.220-\sigma>.2798$; the only use of this lower bound is that it exceeds $v_*=.07845$. Use that choice throughout here. Thus PL §5 still yields $v_*\le v_0\le v_*+.5881-d_0+\sigma+o(1)$ for the separated factor, and its two exponents are at most $.999845+\sigma/2+o(1)$ and $.9997775+5\sigma/4+o(1)$, with $\sigma$ the auxiliary exponent. In particular there is no assertion of a free joint mask on the modulus and $p$.

For $B-A_U$ the true minimum itself is an available short prime when its angle is at most $.39$. Otherwise there are exactly two primes. Open both by the unmasked two-parent argument of [PC §4][PC]. With the same nonlong tests as there, the case without a short position has one long variable in each parent: each parent exceeds $.39$, the other exceeds $.39$, and the short test can use the original range through $1/3+.00000025$. Thus two long positions in a single parent are impossible. The [principal-unit completion with two intervals, RGE §3][RGE], costs $N^{.00402+1.5(.5881)+o(1)}=o(H)$, including the smooth factors, and the remaining log-fine angular cuts cause only log losses. This establishes (5) using only true measurement weights.

## 4. Charging the crossing once

Since $d_p,t_p$ are uniformly bounded, multiply the first cap by $t_p$. The product of the two inequalities $t_p\le\kappa+\delta1_E(p)$ and $d_p\le h$ in the form $(\kappa-t_p)(h-d_p)\ge-\delta h1_E(p)$ is valid up to the same negligible summed errors (clip both variables first). Consequently
$$
 K_U-2Y_U\le (\kappa-2)Y_U+\delta Y_E-X+o(1),\qquad
 X\ge\kappa[C_0,A_U]+hY_U-\kappa h M_U-\delta h M_E+o(1).
$$
Use (3), (5) and the identity $R_y=P+A_U+(B-A_U)$ to give
$$
 X\ge \kappa\xi(l c_0-hm)+hY_U-\kappa Y_C-\delta h M_E+o(1).        \tag{6}
$$
In particular $X+h(\xi\kappa-Y_U)+\kappa Y_C>.7034+o(1)$; this is not a lower bound for $X$ alone. Use $X\ge0$ and (6) in proportions $1-\lambda,\lambda$ with $\lambda=.262$. Write $b_*=\kappa-2-\lambda h=1.246364$. The coefficient $.455\cdot.760+\lambda\kappa=1.242888$ of $Y_C$ is at most $b_*$. Thus the total charge for $Y_C,Y_U$ is at most $b_*(\xi\kappa-G)+o(1)$: indeed
$$
 G+Y_C+Y_U\le[P,R_r]\le \xi\kappa+o(1).
$$
All of $K-2Y$ is now covered. Insert $M\le2.3124159+o(1)$ from PL and the bound on $E$ to get
$$
 \begin{aligned}
 V+b_* G
 &\le 2.3124159-.03506\cdot.01191-.01094\cdot1.954\cdot.50986\\
 &\quad+\delta\cdot.08(3.4321+\lambda h)+\xi\kappa(\kappa-2)
       -\lambda\kappa\xi(l c_0-h(m-1))+o(1)\\
 &<6.98555+o(1).
 \end{aligned}
$$
This proves (1), also for the signed sparse moment in [PGS (5)][PGS] with the indicated double limit. Neither (6) nor the improved upper bound implies a positive $G$.

## 5. Integer check

For an ordered (increasing) rank-$j$ simplex of mass one with all angles $>s$ and density the inverse of their product, the mass is $d_j(1/s)$, where $d_1(t)=1_{t\ge1}$ and $d_j(t)=\int_{j-1}^{t-1}d_{j-1}(r)\,dr/r$ above $j$, zero below. This follows by inserting the sum of all $j$ coordinates and then eliminating one slot on the symmetric simplex. We need only ranks two through five; for $B$ the fifth is zero. The [verifier](verify.py) gives adverse lower and upper sums on a mesh $10^{-5}$, using monotonicity of the numerator and denominator separately. It then checks the reverse lower expression, the marked integral (left denominator $s$, right $T$) and the quotient maximum of (4). For the latter it uses the expression for $C(x)$ in [the PGS supplement §4][PLE], still valid since $x\le.220<b=.291<(1-x)/2$. As there, the log enclosure sums the odd series of twice the inverse hyperbolic tangent, cutting after degree 139; 450 units at scale $10^{13}$ cover every floor and the geometric tail since the argument is at most $3/4$.

With $W=1-g(x)$, the printed integers bound $c_0,m$, the lower formula in (3), the marked integral of §3, and $\max_{J} 2W/(h_0 C)$, respectively (lower, upper, lower, upper, upper), at scale $10^{13}$. The final rational assertions also verify the arithmetic in §4.

```
3418815495457 15522060000175 16982011433085 6775899360556 24539737834173
```

[PGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md
[PLE]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/least-quotient.md

[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[QA]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-roughness-bound-goldbach/paper.md
[RGE]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-two-prime-giant-block/weak-root-distribution.md
[L]: https://arxiv.org/pdf/2309.08522#page=20
