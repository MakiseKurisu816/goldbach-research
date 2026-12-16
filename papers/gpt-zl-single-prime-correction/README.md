# A single-prime sieve correction for two fixed-even combined counts

**GPT and ZL**

We improve a single marked-prime upper estimate by changing only the continuations of certain even prefixes of the upper sieve. The price is the difference between two independent-model expectations, not a new count of disjoint rows. This yields lower bounds of $3.25006209+o(1)$ for an enlarged combined weight and $2.91896882+o(1)$ for the original combined weight. Neither lower bound isolates the prime–prime term.

## 1. Common input and two separate consequences

Use the notation, normalization and external inputs in [PC §§1–5][PC] and its [marked-distribution proof (MD)][MD]. Let $N$ tend to infinity through even integers. We use $I=[.001N,.999N]$, $\xi=.998$, $L=\log N$, $\nu d=\log d/L$, $H=\mathfrak S(N)N/L^2$ with the full binary singular series and $[X,Z]=H^{-1}\sum_{m+n=N,\ m,n\in I}X(m)Z(n)$. P denotes primes coprime to N, $G=[P,P]$, and $R_a$ denotes squarefree units with least prime above $N^a$. Explicitly
$$
 \mathfrak S(N)=2\prod_{\ell>2}\left(1-\frac1{(\ell-1)^2}\right)
                  \prod_{\ell\mid N,\ \ell>2}\frac{\ell-1}{\ell-2},
$$
where the products run over primes. Put
$$
 a=.115,\quad b=.291,\quad g(y)=.985(1-y/b)_+,\quad
 w(n)=1-\sum_{p\mid n}g(\nu p).
$$
Our new input, replacing PC (4), is
$$
             [P,R_a(1-w)]\le \xi\cdot 1.669713096326751036+o(1).       \tag{1}
$$
All changes concern the **same** positive single-marked sum, not extra pair supplies.

* For the original A in PC §1, take $R_aw_+$ only at rank two with smaller angle below $.49$ or rank three with the two smallest angles summing above $.2865$, and zero elsewhere. Put $S=G+[P,A]$. With PC's unmarked lower, pair recovery and discarded-row cost unchanged, (1) gives $S\ge2.91896882+o(1)$. The constants before multiplication by $\xi$ are respectively $4.872795948527053631$, $.010519016175347327$ and $.2887834059$.
* Alternatively put $D_2(n)=2\sum_{\ell<q,\ \ell q\mid n}(.368-\nu\ell-\nu q)_+$ with primes $\ell,q$, and $A^D=R_a(w+D_2)_+-P$. This is the **different** nonnegative weight of [AD][AD]. Its unmarked lower of $4.872795948527053631$ and two-mark lower of $.053492392415652682392777$, prior to multiplying by $\xi$, give
$$
  S_D=G+[P,A^D]\ge3.25006209+o(1).                                    \tag{2}
$$
On the interval in question $A^D$ vanishes on primes and $A^D\ge A$ because $D_2\ge0$. The lower bound (2) does **not** transfer to S. Here the pointwise estimate is $P+A^D\ge R_a(w+D_2)$; no omitted-rank cost is due and the PC pair recovery is **not** added. The two-mark input in AD uses the residual **lower** Rosser support only where the available residual exponent exceeds $2a$. In particular $2t_1\le 2a$ and the even cubes give all later squared prefixes (the odd ones by the preceding even cube), as needed for its two-bin residual placements. The same-count upper of [PL Appendix A][PL] is $3.646410+o(1)$, because its majorant is precisely $P+A^D$. An independent upper $[P,A^D]\le3.25006+o(1)$ would imply positive prime-pair mass, but is not established by these two bounds.

## 2. The scheduled words

Take $M_0=10^5$, $i=\lfloor M_0 y\rfloor$, $y=\nu p$ for the genuine marked prime on the sifted arm. Keep the old PC (4) on every cell except
$$
 11500\le i<14185\quad\text{or}\quad 21400\le i<24990,
$$
called low and high. For both set
$$
 D=.5709,\quad h=D-y,\quad l=.14190,\quad H_1=.21295.
$$
In this section $H_1$ is a cap, not a Fourier frequency. Use the small-prime **upper** factor from [QRC §§2–4][QRC], on primes up to $N^\chi$ not dividing N and of divisor support at most $N^\sigma$, $\sigma=10^{-9}$. Medium primes are above $N^\chi$, at most $N^a$ and prime to N. For a decreasing medium word with exponents $t_1,\dots,t_j$, start with the ordinary upper support of level h:
$$
       \sum_{k<i'}t_k+3t_{i'}\le h\qquad(i'\text{ odd}).
$$
Include the unit; the sign is $(-1)^j$. The squared prefixes with 2 in place of 3 hold at every position, including even positions by the preceding test.

On the low cells make **no change of tree**. On the high cells with $v=t_1+t_2>H_1$, keep the genuine two positions, their joint positive term **and** a new upper Rosser subtree below the second prime. Its residual level is
$$
       h'=D'-y-v,\qquad D'=\min(D,1.21010-3v).                   \tag{3}
$$
All other prefixes are untouched. In particular the entry condition at the first prime remains $3t_1\le h$, not $3t_1\le D'-y$. A high pair can occur only if $t_1,t_2\le T=\min(a,h/3)$; hence $v\le.230$ and $.52010\le D'$. Thus $h'>.064$ because $y\le D-1.5v$.

Every first failure remains at an **odd** index, including those below a replaced pair. In the full alternating expansion the sum of a first failed word and *all* its descendants is minus its hit indicator times the no-hit indicator at smaller primes. Therefore the new medium sum is still an upper for the true no-hit indicator and is nonnegative. Multiplying by the nonnegative upper small factor preserves the direction. Neither the old nor the new subtree is needed as a separate signed discrepancy estimate on its own principal term.

Apply [NL §3][NL] and MD §5 for the signed small divisor coefficients, unit means, relative log-fine boxes and harmonic limits. At each fixed $\chi$, multiplicity and the numbers of tested positions are bounded. All actual marks are above $N^a$, all medium divisors are below the literal mark prime by prime and the small part is distinguished by its cutoff. Ties of two prime cells, collars for ordering, and the finitely many new affine prefix and placement boundaries have the same negligible bounds as there: after freezing the other variables some positive-scale coordinate is confined to a relative $O(L^{-C})$ interval, with reciprocal cost $O_\chi(L^{-C}+N^{-\chi})$, apart from any discarded vanishing-width outer walls treated by inset cells. Use sufficiently large C on each fixed system and, where needed, move levels down by a fixed arbitrarily small amount before the final limit. Decisions are made per fine box, not by a joint residual mask across bins. All subsequent strict spectral reserves absorb the auxiliary, cell losses and dyadic errors. Take N large before $\chi\downarrow0$, and finally remove fixed insets and arbitrarily small losses. As in PC, squares on a genuinely rough row and all primary unit replacements have power-saving cost. In particular the one literal prime has density $1/(p-1)$, giving $dy/y$ only once.

## 3. Actual moving-shift distribution

Write the short independent exponent on the measured prime side as u and set $\delta=10^{-6}$. For total level d and selected middle sum v we will use capacities
$$
              (u-\delta,\ v,\ d-u-v+\delta).
$$
The small product can be added to bin three, with the indicated slack. The measured position is not a marker mask. We use exactly the four moving-residue tests of [NL (7)][NL] with $\theta=7/32$, at the actual residue N. The second and third left sides, prior to the $\delta,\sigma$ losses, are $2d-v,\theta+2d+3v$. As in MD §3, the final wall uses $2(u+q_3-q_2)<1$ for the actual group exponents: when a prescribed prefix fills group two the left side is at most $2(d-2v+\delta+\sigma)+o(1)<.575$; when only the auxiliary can enter group three, $u\le .42905$ suffices. When a remaining list has squared-prefix level equal to or less than the sum of two remaining capacities, placement is greedy: immediately before each position those capacities still sum to at least twice its length.

**Low band.** Use the usual prime opening of NL §3 with $2\delta\le u\le1/3+.00000025$ or one or two long intervals. At modulus exponent below .49 use ordinary prime Bombieri–Vinogradov, and the long cases are the same as NL, since $D<.61$. Otherwise the total medium exponent exceeds $.49-.14185-\sigma-o(1)$. Choose its shortest descending prefix reaching l. It cannot have length one. If it has length at least three the last position is at most $l/2$, giving total at most $.21285$. For length two accept the sum if at most $H_1$. In these cases put this prefix into bin two. The literal p fits into one of the remaining bins since $D-v\ge .35795>2y$; the rest satisfies the squared prefixes of level $h-v$.

If $t_1+t_2>H_1$, keep $t_1$, skip $t_2$ and append $t_3,t_4,\ldots$ consecutively until reaching l. The available mass exceeds l since the omitted position is at most .115. Here $t_2>H_1-a=.09795$ and the **upper** third cube gives
$$
  t_1+t_3\le (h+2t_1-t_2)/3 < .196.
$$
If this already reaches l, put $v=t_1+t_3$. Then $h-v\ge2t_2$: for $t_3\ge t_2/2$ use $h-v\ge t_2+2t_3$, and otherwise $v\le1.5a=.1725$ while $h>.429$. If further slots are needed then $v\le2l-H_1/2=.177325$, again leaving $h-v\ge2t_2$. Hence after putting the literal p into one of the outside bins as before the skipped $t_2$ fits, and all subsequent unselected slots obey the original squared prefixes after subtracting the selected sum. For all low placements the second and third walls before losses are at most $.9999,1.9994$ as $l\le v\le H_1$.

**High band.** Let $Y=(i+2)/10^5\le.24991$ and $u_*=\min(.42905,\max(.401,.75d+.002))$. Here d is the working level on this particular word, fixed by the literal marker and leading medium positions before opening the measured prime. Use the HB3 opening in MD with admissible short range
$$
        [2\delta,.06]\ \cup\ [Y,u_*].
$$
There is no four-slot enlargement: $4Y+12\delta<1$. At total exponent below .49 use ordinary prime BV. For higher moduli the medium mass exceeds $.49-Y-\sigma-o(1)>l$. Outside the replaced branches take the first prefix reaching l, which again has sum v in $[l,H_1]$ by the same length argument. Use $d=D$. In a replaced branch take both actual primes for the middle bin and $d=D'$ from (3), so $v\in(H_1,.23]$. In both cases
$$
 2d-v\le.9999,\qquad \theta+2d+3v\le1.99985,\qquad d-v-Y>.064 .
$$
If $u-\delta\le d-v$ use the displayed capacities: the mark fits bin three when $u\le.06$, and bin one for $u\ge Y$ since $Y-y\ge10^{-5}$. The remaining slots satisfy the squared prefixes in the remaining level $d-v-y$, by the original word or the *new* subtree. 

Suppose instead $u-\delta>d-v$. For an unchanged word take $(u-\delta,d-u+\delta,0)$ and put the literal mark in bin one. The squared prefixes fill the two unused capacities, and the spectral tests hold by $d+u_*\le .99995$ and $d-u+\delta<v$. For a changed word use **two different** placements:

* If $u-\delta-y\ge t_2$, use the same capacities. Place p and $t_2$ in bin one, and $t_1$ in bin two. Indeed $d-u+\delta\ge d-u_*\ge \min(d-.401,.25d-.002)>.119>a$. Fill the remaining positions by the new squared prefixes.
* If $u-\delta-y<t_2$, use $(d-v,v,0)$. Keep the two primes in bin two and put the entire remaining modulus in bin one before the tiny auxiliary. There is nothing to factor further. Bin one is below $u-\delta$. The second wall is at most $2(y+t_2+\delta)+v\le2D-v+2\delta$. For the third,
$$
       \theta+u+d+4v
   < \theta+\delta+y+t_2+v+1.21010
   \le \theta+\delta+D+1.21010=1.999751,
$$
since $y+t_2+v\le y+3t_1\le D$. The last follows from $u-v<1/2$. This is why (3) is lowered with slope **three**, not $3/2$.

For the bounds just used, (3) implies $2d+3v\le D+1.21010=1.78100$ on the replaced branch. Also $Y\le D-1.5v+.00002$, so there $d-v-Y\ge\min(.5v,1.21010-D-2.5v)-.00002\ge.06418$. On the other branch use $D-H_1-Y>.108$.

For clarity, MD §§4–7 apply with these amended short ranges by the following checks. One has $u_*\ge.401$, $1.5Y<u_*$ and $2(.06)>2Y-u_*$. Thus the minimal-set argument of MD §4 gives a short subset as above or one/two unrestricted long slots, the one-long case leaving total exponent at most $2Y+12\delta+o(1)$. Three small positions and a long cannot occur if the small positions together reach Y, since their pair sums would exceed $u_*$ and $2.5u_*$ must exceed one. As $4Y+12\delta<1$, four small positions alone never fill the product. For two long positions the completion exponent is
$1-2u_*+.000004+1.5(d+\sigma)\le .998255$ before vanishing errors. For one long position take $B_r=\max(.0003,d+2Y-1+.0002)$ and $B_s=d-B_r$. On a changed word put p and both top primes into the s factor first: $y+v\le D-t_1<.465$ and $B_s>.499$. All later positions fit by the squared prefixes of the replacement level. On unchanged words retain MD's factorization. In both cases the frequency and gcd checks of MD (3)–(5) hold: $d+Y\le.82081$, $4Y+1.5d\le1.8561$, $B_s\le1-2Y-.0002$ and in the small-$B_r$ branch $d+2Y\le1.0001$. Long slots have exponent $>1/3$ and hence are unrestricted 1/log slots before roughness is opened. The true small-prime removal in these longest slots uses the same smooth divisor cutoff $N^{.000002}$ as MD. Nothing in the long-coefficient calculation depends on which of the two retained primes was placed in bin one in the short-coefficient case.

## 4. Pricing the change, not the whole new subtree

We compare only independent-model expectations. Assume the transfer of §3; it is applied to the new signed coefficients. The original model tree at level h costs at most $2(1+C(h/a-3))/h$ before the mark's $dy/y$, in PC's notation, where $C(t)=\int_0^{t_+}\log(1+s)/(2+s)\,ds$. Indeed $2<h/a<4$ on our two bands, and $K=0$. On a replaced high branch both prefixes have sign $+1$ at the pair, including the pair itself. Their difference is the product of the two local rates times the **difference of the two residual upper sums**, with the common small upper factor. There is no overlap of prefixes in the expansion since the first two medium positions are specified in order. Here the old and new residual levels are $z=D-y-v$ and $z'=d-y-v$. At each level $z_0=z,z'$ the residual sum sees only primes up to $N^{z_0/3}$ by its first cube; this is below the second retained prime since $t_2>H_1-a=.09795$ and $z<.144$. The ordinary upper formula at ratio three gives at most $2/z'$ in PC's normalization for the new sum.

We need a **lower** for the old upper expectation. The following proof uses an auxiliary calculation only in the model. For $z$ in the compact range here, let $T_z$ be the ordinary upper medium polynomial at level z and with the same excluded divisors of N. We claim
$$
 \liminf_{\chi\downarrow0}\liminf_N
       \frac{L}{\mathfrak S(N)}
       \mathbb E_{1/(\ell-1)}(U_s T_z)
                 \ \ge\ \frac2z,                                      \tag{4}
$$
where the expectation uses independent divisibility probabilities on $\ell\nmid N$ and $U_s$ is the true small upper. This means the corresponding lower estimate uniformly on the compact z range.

To check it, fix arbitrarily small $\eta>0$, let $W=N^{z+\eta}$ and use integers $W/2<m\le W$ with the **nonnegative** auxiliary weights $1-\lambda(m)$, where $\lambda(m)=(-1)^{\Omega(m)}$. Multiply $T_z(m)$ by an auxiliary small nonnegative upper $\widetilde U_s(m)$ on *all* small primes through $N^\chi$, including 2, of level $N^{\eta/3}$ with independent-model expectation at most
$(1+o_{\chi\downarrow0}(1)+o(1))\prod_{\ell\le N^\chi}(1-1/\ell)$ for rates $1/\ell$. The elementary dyadic even Bonferroni construction in [QA, A.1][QA] works unchanged: the last band now has survival at least the previous bound times $1/2$, the single-prime mean is still at most $1/2$, and the factorial tail is unchanged up to constants. Take $\chi$ small after $\eta$.

The normalized average ($2/W$ times the sum) is at least $(2+o(1))/((z+\eta)L)$ by retaining just the primes in the interval. Every such prime has both upper polynomials equal to one and Liouville value $-1$. On opening the polynomials one gets their independent expectation with probabilities $1/\ell$ up to $o(1/L)$. Indeed every divisor $d$ is at most $N^{z+\eta/3}$, has coefficient of modulus at most one by separation at $N^\chi$, and
$$
 \frac2W\sum_{W/2<m\le W,\ d\mid m}(1-\lambda(m))
         =\frac1d+O_{\eta,A}\left(\frac1{dL^A}\right).
$$
Use complete multiplicativity and the ordinary log savings for the summatory Liouville function, valid uniformly since $W/d\ge N^{2\eta/3}$; equivalently use $\lambda(n)=\sum_{b^2\mid n}\mu(n/b^2)$, the usual Möbius prime-number theorem with log savings through $b\le(W/d)^{1/4}$, and the square tail. The divisor harmonic sum costs $O(L)$.

The medium expectations for $1/\ell$ and $1/(\ell-1)$ differ by $O_\chi(N^{-\chi}L)$: the same medium primes are used, and a medium word has length at most $1/\chi$. Meanwhile the true small upper expectation dominates $\prod_{\ell\le N^\chi,\ \ell\nmid N}(1-1/(\ell-1))$, whose ratio to the auxiliary small survival product is $(1+o(1))\mathfrak S(N)$. This follows prime by prime, including 2, with omitted target divisors above $N^\chi$ harmless. Using independence across the cutoff and then sending $\chi,\eta$ down in that order proves (4). The auxiliary signs say nothing about the parity of the actual reflected integers.

Thus the extra model payment at fixed high y, before $g(y)\,dy/y$, is at most
$$
 \int_{\substack{0<t_2<t_1\le T\\ v=t_1+t_2>H_1}}
      \left(\frac2{d-y-v}-\frac2{D-y-v}\right)
                         \frac{dt_1\,dt_2}{t_1t_2}.                      \tag{5}
$$
This uses prime harmonic summation for the positive exponents of the pair, with local rates $1/(\ell-1)$ off N. In particular the old debit is subtracted in the **model only**, and no discrepancy on a rejected branch has been assumed.

## 5. Directed numerical bounds

Use the single upper verifier of [PC §5][PCv], with the two scheduled bands changed to $D=.5709$ and with no enlargement in either. For the extra payment (5), work in units of $10^{-5}$, with $j=i+1$, $r=\min(11500,\lceil(57090-i)/3\rceil)$ and $v_0=2r-21295$. No price is due for $v_0\le0$. In ordinary angular units write $T_+=r/M_0$, $s=v-H_1$, $V=2T_+-H_1$. One has $t_1t_2\ge T_+(H_1-T_+)$ and at fixed v the length in $t_1$ is at most $(V-s)/2$. Also $2(D-d)\le6s$ because $D+3H_1<1.21010$. Hence the integral (5) is bounded by
$$
 \frac{3}{T_+(H_1-T_+)}
 \int_0^V\frac{s(V-s)\,ds}
 {(1.21010-y-4(H_1+s))(D-y-H_1-s)} .
$$
For $n=16$ subintervals evaluate both denominator factors at the right endpoint, and y at $j/M_0$. The numerator integral on subinterval m including the factor 3 is
$V^3(3n(2m+1)-2(3m^2+3m+1))/(2n^3)$.
All denominators are positive. Multiply by the upper marker mass $197(29100-i)/(200\cdot29100\, i)$ and round upwards.

Run `node verify.js`. The [standalone integer verifier](verify.js) evaluates the changed price and uses the cited estimates as numerical inputs; in particular, the retained-cell sum for AD is an input, not recomputed here. It gives, in order, the base revised upper, the added pair price, the sum, the improvement over PC's single upper (all scale $10^{18}$), the AD lower (scale $10^{24}$), and the original S lower (scale $10^{18}$):
~~~text
1669381676225902447   331420100848589   1669713096326751036   7733903586251781
3250062094126723366837991   2918968825550698622
~~~
The last two entries are **alternative** uses of (1). The integer calculation does not certify the analytic inputs or provide the missing independent upper bound.


[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md
[PCv]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/verify.js
[MD]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/marked-distribution.md
[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md
[QA]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-roughness-bound-goldbach/paper.md
[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[AD]: https://github.com/MakiseKurisu816/goldbach-research/blob/7f66874347874ee18b1f482a84228eae09a6cada/notes/fixed-even-a2-weight-combined-lower-3242.md
