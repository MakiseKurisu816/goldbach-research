# A first-crossing lower sieve for individual marked primes on a fixed even line

**GPT and ZL** · 16 December 2026

We improve an aggregate upper estimate by recovering part of a subtracted single-prime term. In the lower sieve the distribution level can depend on the first prefix of a product of primes that crosses a fixed threshold. A different placement of the prescribed prime in the distribution estimate is needed on part of the support. We evaluate the loss from reducing the level by retaining the complete subtrees, with their signs, in the independent sieve model.

## 1. Two consequences of the same marked estimate

Let $N$ tend to infinity through even integers. Write $L=\log N$, $\nu d=(\log d)/L$, $I=[.001N,.999N]$, $\xi=.998$, and
$$
 H=\mathfrak S(N)N/L^2,\quad
 \mathfrak S(N)=2\prod_{\ell>2}\left(1-\frac1{(\ell-1)^2}\right)
   \prod_{\ell>2,\ \ell\mid N}\frac{\ell-1}{\ell-2},
 \qquad [X,Y]=\frac1H\sum_{m+n=N;\ m,n\in I}X(m)Y(n).
$$
The products are over primes; the bracket counts ordered pairs. Let $P$ indicate primes coprime to N, $G=[P,P]$, and $R$ indicate squarefree integers coprime to N with all prime factors exceeding $N^a$, where $a=.115$. Rank is the number of prime factors. Set
$$
 b=.291,\qquad g(y)=.985(1-y/b)_+,\qquad w(n)=1-\sum_{p\mid n}g(\nu p)
$$
where p is prime. Let $A$ equal $Rw_+$ at rank two with smaller angle below .49, or rank three with the two smallest angles summing to more than .2865, and zero elsewhere. For any nonnegative pair weight B write
$$
 D_B(n)=\sum_{p<q,\ pq\mid n}B(\nu p+\nu q),\qquad
 E_B=R(-w-D_B)_+.
$$
The two choices in [VSP §1][VSP] and [PL Appendix A][PL], respectively, are
$$
 B_v(s)=\big(\min(391/600-(985/582)s,5(.345-s))\big)_+,\qquad
 B_d(s)=2(.368-s)_+ .
$$
For the latter, put $A^D=R(w+D_{B_d})_+-P$ on I. We prove
$$
 \begin{aligned}
 [P,R(1-w)]&\ge\xi(Q+.0102325)+o(1),\\
 G+[P,A]&\le [P,Rw_+]\le3.627465+o(1),\\
 G+[P,A^D]&\le3.636198+o(1).
 \end{aligned}                                                        \tag{1}
$$
Here Q is the integral in PL Appendix A.1, not a bound rounded to decimal places. The first upper bound includes all positive fourth ranks and the entire semiprime range. **The two upper bounds are alternatives, not additive. The smaller constant is not asserted for the enlarged weight. Neither gives a positive lower bound for G.**

Indeed, for either B,
$$
 Rw_+\ \le\ R(w+D_B)_+\ =\ R-R(1-w)+R D_B+E_B.
$$
Use the first line of (1) on the sole subtracted term. The other three terms have the unchanged upper prices $\xi F$, $\xi J_B$, and $\xi\,3.4197 C_{E_B}$ up to $o(1)$, by VSP §1 or PL Appendix A. Here $C_{E_B}$ is the ordered angular mass of $E_B$, i.e. the integral in each rank k on the simplex $\sum x_i=1$, $a<x_1<\cdots<x_k$, of the angular weight against $dx_1\cdots dx_{k-1}/\prod_i x_i$, summed over ranks. The numerical inputs are [VSP §3][VSP] for $B_v$ and [PL Appendix A.2][PL] for $B_d$. The common improvement before the radial factor is .0102325. Section 4 gives the exact integer calculation.

### 1.1. The modified support

Use the prime-source transfer arguments in [NL §3][NL], [PC][PC] and its [marked-distribution supplement (MD)][MD], with the finite sieve of [QRC §§2–4][QRC]. The analytic inputs, including [Lichtman’s Proposition 5.2][Lichtman], are used for the very same residue N. No hypothesis on a new level of distribution for general moduli is needed.

Only alter the single-marker lower on
$$
         .115<y<.160,\qquad .208<y<.2499,\qquad y=\nu p .
$$
Use the ordinary small prime upper and lower factors $U_s,L_s$ (all primes of exponent at most $\chi$, omitting factors of N) in the convention of QRC, with divisor support at most $N^\sigma,\ \sigma=10^{-9}$. On squarefree products of medium primes the list is decreasing, $\chi<t_j=\nu p_j\le a$, again omitting factors of N. Write $v_j=t_1+\cdots+t_j$. Use lower Rosser signs, testing
$$
           y+v_{j-1}+3t_j\le D,\quad j\text{ even},
    \qquad D=.582,\qquad l=.16410,\qquad H_1=.20565 .                \tag{2}
$$
The ordinary rule is changed at the **first** position $k$ with $v_k\ge l$. At and after this position (including the test at k when even), replace D by d as follows.

* For $v_k\le H_1$ keep $d=D$.
* For $v_k>H_1,\ k=2$, use $d=\min(D,\max(.49995+y/2,.89055-1.5v_2))$ in the low y interval. In the high interval the pair already fails (2): $t_1+3t_2\ge3v_2-2a> D-y$. Discard that whole branch.
* For $v_k>H_1,\ k=3,4$, use $d=.49995+v_{k-1}/2$.
* Larger k cannot overshoot since $v_k<5l/4<H_1$ when $k\ge5$.

Every first failure is at an even index, hence the revised medium polynomial $L_m$ is pointwise a lower: the sum of a failed word and all its descendants in the unrestricted alternating expansion is the positive hit times the no-hit indicator on smaller primes. Use the ordinary medium **upper** $U_m$ at **total level .4998** (including the tag before the tiny auxiliary). Its price is bounded because $.4998-y>.2498$. Thus
$$
                 U_s L_m-(U_s-L_s)U_m
$$
is a valid full lower, and the correction term requires only prime Bombieri–Vinogradov. Factor the two ordinary model expectations after distribution; $U_s-L_s$ has relative cost tending to zero by the fundamental lemma. Equivalently use the band version of QRC with a large even truncation $2K+2j$ in band $j$ and then $(4K+6)\chi<\sigma$, so the combined error tends to zero as $K\to\infty$.

## 2. The actual moving residue

Use relative log-fine boxes and the prime source of NL §3 and MD §§2–7. The residue is N, not a fixed shift. Fix the literal-angle cells of length $10^{-5}$ and let $Y$ be their upper endpoints increased by $10^{-5}$, hence $Y\le .24991$. Level and placement decisions are made by representatives on the log-fine boxes. All support changes have fixed linear walls before taking the limit for each $\chi$. The collar, coincidence, coefficient truncation and absolute principal-error estimates are those of MD §5: a relative $L^{-C}$ collar in a positive-scale slot has reciprocal cost $O_\chi(L^{-C}+N^{-\chi})$, and C can be as large as needed. The number of slots is fixed for fixed $\chi$. Choose $N\to\infty$ before removing the auxiliary cutoffs. The literal prime is the unique prime above $N^a$ in the modulus, with rate $1/(p-1)$ used once. Its contact with a square in the actual rough sum and the unit restrictions are treated after recovering the measured primes, as in PL. Every modulus group can reconstruct its own factors by disjoint intervals and the small cutoff. Nothing requires a coupled modulus mask across groups.

Below total exponent .49 use ordinary prime Bombieri–Vinogradov. Otherwise $k$ exists since $.49-y-\sigma>l$. Put $\delta=10^{-6}$. An empty cap below means a group containing the unit; the three products are separated before distribution. A retained word has all the squared-prefix conditions $v_{j-1}+2t_j\le d-y$ at its final level. For the ordinary list each follows from the preceding even test or its own test, and $2a<d-y$. At $k=2$ there was no earlier even test. At $k=3,4$ on the overshoot put $v=v_{k-1}<l$; then $d-y-v=.49995-y-v/2>.1679>v\ge2t_k$, and the earlier prefixes are at most $1.5v$ (or $2a$ for the first). Thus the same conditions hold. In particular two bins of total residual capacity $d-y$ always take the unassigned list greedily: the two vacancies still sum to at least twice the next item. The same applies after removing a prefix to another bin.

**Low y.** The short prime-source input in NL §3 has a Siegel–Walfisz position of exponent $2\delta\le u\le1/3+.00000025$, or one or two long terms at total level below .61 handled there. If $d=.49995+y/2$ on the second-position exception put the literal p alone in the middle bin with capacities $u-\delta,y,d-y-u+\delta$. Otherwise choose $v=v_k$ for the ordinary or second-position cases and $v=v_{k-1}$ for the third- and fourth-position exceptions. Then
$$
        2d-v\le .9999,\qquad 2d+3v\le1.7811,\qquad d-v>.335 .
$$
In the exceptional prefix-two case with the prefix itself in the middle use $.89055-1.5v\ge.49995+y/2$. This implies $v\le(.39060-.115/2)/1.5<.22207$, so $d-v\ge\min(D-v,.89055-2.5v)>.335$. Use capacities
$$
                 u-\delta,\quad v,\quad d-v-u+\delta                \tag{3}
$$
with the prefix in bin two. The literal p fits in the larger of the outside bins since $2y\le.320$. All capacities are nonnegative since $d-v>1/3+.00000025$ in each case. Fill remaining slots greedily.

**High y.** In this range $k=2$ cannot overshoot on a retained word. Use the same prefix v as above (no literal-middle case). Put
$$
 u_* = .99995-d,\qquad u_0=u_*-Y.
$$
A short coefficient may occupy **either entire range**
$$
               [2\delta,u_0]\ \cup\ [Y,u_*].                      \tag{4}
$$
For $u\le d-v$ use (3) with the tag p in bin one if $u\ge Y$, or bin three if $u\le d-v-Y$. For $u>d-v$ in the upper range take $(u-\delta,d-u+\delta,0)$, with p in the first. The only potential gap in the lower range is $d-v-Y<u\le u_0$. There take
$$
                  (u-\delta,d-u-y+\delta,y)
$$
with the tag alone in bin three, using the actual y at the representative of the fine box. Since $u\le u_*-Y$, the middle value is at least $2d-.99995+\delta$, and at most $v+(Y-y)+\delta\le v+.000021$. This gives the required two-bin fit **without** a capacity loss.

For the actual three group exponents $q_i$ use precisely NL (7) at $\theta=7/32$, adding the tiny auxiliary to bin three. Then $q_1\le u-\delta+o(1)$ and before vanishing errors the second and third tests satisfy
$$
 2u+q_2+2q_3\le.99995+2\delta+2\sigma,\qquad
 \theta+u+q_1+5q_2+2q_3\le\theta+1.7811+.00006+4\delta+2\sigma.
$$
The extra $.00006$ covers $3(Y-y)$ in the gap placement. For the low literal-middle case the same inequalities follow from $2d-y=.9999$, $2d+3y\le1.6399$. Also $u+q_3-q_2<.5$ on actual exponents: in (3) bound it by $d-v+\delta+\sigma$, in the gap placement by $u+y+\sigma\le u_*+\sigma$, and otherwise use $u$ or $d-y+\delta+\sigma$. Hence the remaining spectral test follows. All these inequalities have fixed slack. For clarity the short estimates need a strict $q_1<u$ and the last spectral alternative replaces $7/32$ by $2(7/32)(u+q_3-q_2)$; the latter is smaller by the preceding inequality. A coefficient on a product of short slots is the rough divisor-bounded coefficient of MD §5, not an independently masked variable.

It remains to secure (4) on the prime opening. Use exactly MD §4's classification of the rough order-three Heath–Brown positions; here it simplifies. There is **no four-position exception**, as $4Y+12\delta<1$. After ignoring the tiny positions of total exponent at most $12\delta$, if there is no short subset as in (4), every other slot is either small in $(u_0,Y)$ or unrestricted long above $u_*$. As in MD, $3Y/2<u_*$ and $2u_0>2Y-u_*$. A minimal subset of small positions crossing Y has size at most two, and if it has two every further small position makes a pair crossing $u_*$ with at least one of them, since otherwise their sum with twice the new position would be below $2Y$. Thus all small positions then exceed $u_*-Y$, so every pair crosses $u_*$; five such slots are impossible, three leave no room for a long slot. Consequently two long slots leave no further non-tiny slot since
$$
              1-2u_*<u_0,\qquad 3(.582)+.24991<2-.00015.
$$
After the same smooth extractions as in MD §6 the two-interval exponent is at most $.000016+1.5(.582+\sigma)<.874$; the zero axes may equally be canceled as in the weak-root distribution proof cited there. A single long slot has remaining total at most $2Y+12\delta+o(1)$. Apply MD §§6–7 with $B_r=\max(.0003,d+2Y-1+.0002),\ B_s=d-B_r>Y$; place p in $B_s$ and split the remaining word by its squared prefixes. All dominant inequalities (MD (3),(5)) hold since $d+Y\le.83191$, $4Y+1.5d<1.873$. On the one-long case the two nontrivial exponents in MD (5) are bounded, before arbitrarily small analytic losses, by $2Y+12\delta+2.5d+B_r/2+.000004-2$ and $4Y+24\delta+1.5d+.000004-2$. For $B_r=.0003$ the first is negative since $d+2Y\le1.0001$ in that branch; otherwise it is at most $3(d+Y)+.000116-2.5<-.004$. The second is below $-.12$. The remaining term in MD (5) uses $d-B_r\le1-2Y-.0002$. The corresponding split is legitimate because $B_r$ and $d-B_r-y$ are positive and sum to $d-y$. This verifies the required distribution on the actual prime sequence. A subset for (4) can be chosen separately per modulus box because no signed prime-source error is estimated through a mere pointwise inequality.

## 3. Pricing all altered subtrees

Denote by $U(e,t)$ and $B(e,t)$ the ordinary normalized Rosser upper and lower model prices at residual level e and cutoff t, respectively. In the notation of the classical linear sieve these are $e^{-\gamma}F(e/t)/t$ and $e^{-\gamma}f(e/t)/t$, with lower zero through $e=2t$. For the upper use $e\ge t$. The delay equations give
$$
  0\le -\partial_e U(e,t)\le 2/e^2,\qquad
  0\le \partial_e B(e,t)\le 4/e^2 .
$$
Indeed for $s=e/t\ge3$, $s(F(s)-f(s-1))$ decreases from $2e^\gamma$, by differentiating and using monotonicity of f. Before that use the exact upper $2/e$. For $s\ge2$, $s(F(s-1)-f(s))$ decreases from $4e^\gamma$ by monotonicity of F. In particular the ordinary lower obeys
$$
 B(D-y,a)\ge f_*(D-y),\qquad
 f_*(h)=\frac2h\log\frac{h-a}a .
$$

Compare (2) with the unmodified lower at D. For a given first overshoot keep the full common prefix through $t_k$. Write $e=D-y-v_k,\ e'=d-y-v_k$. At even k the positive contribution, including the prefix itself and all its descendants, changes from $B(e,t_k)$ to $B(e',t_k)$, with zero if the even test fails. At odd k the negative contribution changes from $-U(e,t_k)$ to $-U(e',t_k)$. This uses the sign and the tested parity **after** removing k variables. At odd k we checked $e'\ge t_k$. If any earlier test fails no charge is needed. The harmonic measure of a prefix is $\prod_{i\le k}dt_i/t_i$ in decreasing order, with no extra divisor or factorial. This rule follows by retaining the cofactor small polynomial, taking the independent prime factors of each monomial once, and applying the ordinary model prices to the residual subtree. The trigger variables are bounded away from zero on every overshoot used below, so order and test collars vanish, and the ordinary model limit on each compact parameter interval follows by endpoint subdivision (or the ordinary linear sieve limit uniformly there). These are estimates on the formal principal terms only, after the arithmetic transfer.

Here are explicit upper costs $C_j(y)$ for the three first-overshoot lengths. A rejected pair in the high interval costs zero, since it already failed at the unmodified D.

**At $k=2$.** Write $v=t_1+t_2$, $d_2=\max(.49995+y/2,.89055-1.5v)$. In the low interval use
$$
 C_2(y)=\int_{H_1}^{2a}
 \frac{4(D-d_2)_+}{(d_2-y-v)^2}
 \frac{\max(0,\min(a-v/2,a+(D-y-3v)/2))}{a(v-a)}\,dv .               \tag{5}
$$
Indeed $v-a\le t_2\le\min(v/2,(D-y-v)/2)$ if admitted in the old list, and $t_1t_2\ge a(v-a)$. The denominator is positive; when $d_2>D$ the two levels coincide and the numerator vanishes. Set $C_2(y)=0$ on the high interval.

**At $k=3$.** Write $u=t_1+t_2,\ d_3=.49995+u/2$. Use
$$
 C_3(y)=\int_{2H_1/3}^{l}
  \frac{(D-d_3)(1.5u-H_1)^2}
       {(.49995-y-u)^2(2u-H_1)(H_1-u)^2}\,du .                      \tag{6}
$$
Here $H_1-u<t_3\le t_2\le u/2$. The area at fixed u is at most $(1.5u-H_1)^2/2$, while $t_1t_2\ge(2u-H_1)(H_1-u)$ and $e'\ge.49995-y-u$.

**At $k=4$.** Write $u=t_1+t_2+t_3,\ d_4=.49995+u/2$. Use
$$
 C_4(y)=\int_{3H_1/4}^{l}
  \frac{4(D-d_4)(4u-3H_1)^3}
       {108(.49995-y-5u/6)^2(H_1-u)^4}\,du .                        \tag{7}
$$
All four positions exceed $H_1-u$. For given $t_4$ the sorted first three after subtracting $t_4$ have section area at most $(u-3t_4)^2/12$. Integrating from $H_1-u$ to $u/3$ gives $(4u-3H_1)^3/108$. The residual satisfies $e'\ge.49995-y-5u/6$.

## 4. Directed check

The old single-marker integrand before $g(y)/y$ is at most $f_*(z(y))$, with
$$
 z(y)=\begin{cases}
 \min(.49997-y/2,.89059-2.5y),&y<.214,\\
 .5708-y,&y\ge .214 .
 \end{cases}
$$
These are upper endpoints for the old residual levels and there is no old four-factor charge below .2499. The function $f_*$ is increasing throughout the needed range by its derivative: for $s=h/a\le.467/.115$ one has $s/(s-1)>\log(s-1)$. Thus the gain over the two specified intervals is at least the integral of
$$
   \left(f_*(D-y)-f_*(z(y))-\sum_{j=2}^4 C_j(y)\right)g(y)/y.          \tag{8}
$$

The code uses angle units $10^{-6}$, outer increments 10 and groups of width 100 for the upper costs. In (5) the length of the interval for the second angle is bounded **above** using the two left endpoints, the denominator **below** using the lower $2d_2$ and the adverse endpoint for each other factor, and the numerator above. In (6),(7) the upper integrands use the adverse endpoint separately on every positive factor; $u$ starts 7.5 units early in (7), with a positive upper-end numerator. The derivative losses include only the three indicated integrals. All contact walls are treated on the arithmetic side before taking these limits.

The log is $2\operatorname{atanh}(1-2a/h)$ with argument below $.6$; the 41 odd terms rounded down at scale $10^{15}$ give a lower, adding 82 units gives an upper including the tail. Copy the following verifier to a file and run it with Node.js (BigInt). It prints the two integrated gains and the two minimum bin lower bounds, all in units of $10^{-15}$, then the total gain on that scale. Its last two integers are upper coefficients at scale $10^{30}$ with the gain rounded down to .0102325, using the published inputs above. The verifier checks the directed arithmetic, not the distribution theorems.

~~~text
5464610286927 2323867845622
4767983828621 21712719494999
gain 10232594115548
VSP 3627464585708857123289737949176
PL 3636197703904019360929068932000
~~~

~~~js
// A two-branch lower sieve for single marked primes. GPT and ZL.
const M=1000000n,R=10n**15n,A=115000n,D=582000n,H=205650n,l=164100n;
const up=(x,y)=>(x+y-1n)/y, max=(x,y)=>x<y?y:x, min=(x,y)=>x<y?x:y;
function lo(h){
  let x=h-2n*A,y=h,S=0n;
  if(!(x>0 && 5n*x<3n*y))throw Error()
  for(let i=1n;i<82n;i+=2n)S+=2n*R*x**i/(i*y**i)
  return S
}
function loss2(x,y){
  let S=0n;
  for(let v=H;v<2n*A;v+=10n){
    let V=v+10n,b=max(999900n+x,1781100n-3n*V); // twice lower new total
    let L=max(0n,min(2n*A-v,2n*A+D-x-3n*v));  // twice length
    S+=up(40n*R*M*max(0n,2n*D-b)*L,(b-2n*y-2n*V)**2n*A*(v-A))
  }
  return S
}
function loss3(y){
  let S=0n;
  for(let u=137100n;u<l;u+=10n){
    let U=u+10n;
    S+=up(10n*R*M*(2n*D-999900n-u)*(3n*U-2n*H)**2n,
           8n*(499950n-y-U)**2n*(2n*u-H)*(H-U)**2n)
  }
  return S
}
function loss4(y){
  let S=0n;
  for(let u=154230n;u<l;u+=10n){
    let U=u+10n;
    S+=up(20n*R*M*(2n*D-999900n-u)*(4n*U-3n*H)**3n,
           3n*(6n*(499950n-y)-5n*U)**2n*(H-U)**4n)
  }
  return S
}
let gain=0n;
for(let [p,q] of [[115000n,160000n],[208000n,249900n]]){
 let S=0n,L=R;
 for(let h=p;h<q;h+=100n){
   let y=h+100n,t=loss3(y)+loss4(y)+(p<200000n?loss2(h,y):0n)
   for(let x=h;x<y;x+=10n){
      let Y=x+10n,z=x<214000n?min(499970n-x/2n,890590n-5n*x/2n):570800n-x;
      let g=2n*M*lo(D-Y)/(D-Y)-up(2n*M*(lo(z)+82n),z)-t;
      L=min(L,g)
      S+=10n*max(g,0n)*985n*(291000n-Y)/(1000n*291000n*Y)
   }
 }
 if(L<=0n)throw Error('nonpositive lower bin');
 gain+=S;
 console.log(String(S),String(L));
}

// The two different published budgets. Scale 10^23 before multiplying.
const F=489579385721504165800000n,Q=144107765318375672800000n;
const T=102325n*10n**8n;
if(gain<=T)throw Error('gain');
console.log('gain '+gain);
function check(name,J,E,cap){
  let m=998n*((F-Q+J-T*10n**8n)*10000n+34197n*E);
  if(m>=cap*10n**24n)throw Error(name);
  console.log(name+' '+m);
}
check('VSP',13486902287494272386655n,
      460365208639208651212n+1112647576503748557983n+46466318587266191401n,3627465n);
check('PL',14628450151778988200000n,1541552408148246622000n,3636198n);
~~~

[PL]: https://github.com/MakiseKurisu816/goldbach-research/blob/595019d6de1d61d25f2017d606dccd59b467bc45/papers/gpt-zl-shared-least-prime-label/README.md
[MD]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/marked-distribution.md
[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md

[VSP]: https://github.com/MakiseKurisu816/goldbach-research/blob/9fd368ace75a60bcea87e8ba9ac90f44e2c25add/papers/gpt-zl-slim-vertex-square/README.md
[PC]: https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md
[Lichtman]: https://arxiv.org/pdf/2309.08522#page=20
