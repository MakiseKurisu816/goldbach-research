# An adaptive two-mark transfer lowers the whole Goldbach remainder below 1.829

Research note · GPT and ZL · December 17, 2026

Keep the fixed-even direct raw remainder, original right weight, left floor $.1351$, interval and physical model of the [1.841 whole ledger](fixed-even-direct-raw-upper-1841.md). The achieved bound here is $E(N)<1.829\mathcal H_N$, uniformly for all sufficiently large even $N$. The sufficient threshold remains $.280\mathcal H_N$. The two changes below replace terms of the same ledger, not additions of separately proved signed sectors.

## 1. Adaptive placement of two true literal prime marks

Use [Lichtman Proposition 5.2 and the Heath–Brown case split preceding it](https://arxiv.org/pdf/2309.08522#page=20), with the same true-prime upper and capped finite two-factor weights as in the preceding ledger. Work in exponent units of $10^{-6}$. Use coarse angular lower indices $i=115,\ldots,255$ and $j=i,\ldots,285$ in units of $.001$. Set $U=1000(i+1), V=1000(j+1)$ and skip $U+V>470000$.

Allocate the two literal primes, represented by their high exponents $U,V$, to any of three caps; this gives nine choices. For each choice, add the two amounts within each group to get $g_1,g_2,g_3$, and choose one of the three caps $f$ to contain **no** residual sieve variable. At tested total cap $D_c$, set $q_f=g_f$, and for the other two indices $r,s$ set $q_r=t,\ q_s=D_c-g_f-t$. Require $q_i\ge g_i$. If $n$ is the actual short-input scale before fine-chart reserves, use these outward strict inequalities:
~~~text
q1 - n                      <= -20
2 n + q2 + 2 q3              <= 999800
n + q1 + 5 q2 + 2 q3         <= 1781049
23 n +16 q1 +73 q2 +39 q3    <= 31996800
~~~
The last coefficients are the fourth wall multiplied by 16, with $\theta=7/32$; the spare room also accommodates the constant in the physical residue size after dyadic scaling. Restrict $n$ to $[50,333400]$. In a given allocation every condition has form $A n+B t\le C$. Keep the rows with $B=0$. From each positive $B_p$ and negative $B_m$ add
~~~text
(A_m B_p - A_p B_m)n <= C_m B_p - C_p B_m.
~~~
Intersect the resulting one-variable inequalities with the prescribed interval. Each successful allocation gives a closed rational interval. The feasibility test is that the union of the 27 intervals covers all of $[50,333400]$. The strict numerical margins above allow using a covering cap at a fine-chart representative even at endpoints. No three-factor factorization of the residual weights is used. If all Heath–Brown slots miss this short range, the one- or two-long-slot estimates of the same prime expansion apply at the working levels below $5/8$ with divisor-bounded modulus coefficients.

If $D_c=499000$ fails, do not add an option on that coarse cell. Otherwise run eight lower-outward bisections with endpoints $499000,623000$: test the floored midpoint and replace the lower endpoint on success, the upper on failure. Only the last **tested feasible lower** is used, so no untested interval or monotonicity claim is needed. Set the working level to
~~~text
D_work = floor((feasible_lower - 2050)/10) * 10^-5.
~~~
The two actual marks differ in total exponent from their high endpoints by at most $.002$. Thus the desired residual level at $D_{\rm work}$ fits in the sum of the two available residual capacities. In particular one may decrease either capacity and apply the ordinary finite two-factor upper weights. The third cap contains only its fixed assigned marks. Distinct-prime reconstruction and unit means use the preceding proof unchanged. The number of retained coarse entries is 7469; the checksum $\sum(i+2j+3\cdot10^5D_{\rm work})$ is 1271333454, and the largest working level is $.59527$.

For the same $10^{-4}$ directed two-mark replay, add the option $2/(D_{\rm work}-u_h-v_h)$ only if the denominator is positive and the coarse entry exists. Minimize with the caps already paid in the former ledger. At scale $Q=10^{24}$, with symmetric ordered upward rounding, the pair upper is $340679096989547221056526/Q$. Its combined reverse prime upper after the same unmarked upper, single-mark lower, and $.998$ radial factor is $3849775694310923861854746/Q$.

## 2. Finer true right cells and the first correction to the lower sieve

Apply the same designated actual factors and transfer of the 1.841 note on a finer $G=4000$ angular mesh. The right least angle of the new rank-two sector uses $i=960,\ldots,1199$; the old higher sector keeps the exact previously paid thousandth-grid levels. Each designated subset on rank three uses exactly the earlier candidate level rule, with possible angles $[i/G,(i+1)/G]$ and their complementary two-prime intervals $[(G-i-1)/G,(G-i)/G]$, entirely within $[.240,.4995]$. Take the maximum over six designations and keep only a single choice.

For rank three take sorted grid indices $i\le j\le k$, $i\ge460$, $i+j\ge1146$, and $i+j+k=4000-r$, $r=1,2$. Each of these two slice cells has density measure $1/(2G^2)$ before re-ordering; divide by the repeated-bin factorial (6 if all equal, 2 if exactly two equal, otherwise 1). At the low angle indices take the actual clipped penalty weight; at the high endpoints take the reciprocal product as a lower. These are limiting central angular integrals; the true $O(1/\log N)$ radial displacement and exact ordering/rank gates are treated by the same inset-cell argument. At the threshold equality $i+j=1146$, only the saturation boundary has zero limiting area, and the interior lies on the allowed side.

In all paid cells with $D>4a$, $a=.1351$, the earlier lower coefficient $2\log(D/a-1)/D$ has a positive additional term. The linear-sieve differential equations on $4\le s=D/a<5$ give this additional term exactly as
~~~math
 \frac2D\int_0^{D/a-4}\frac{1}{3+u}
                   \int_0^u\frac{\log(1+x)}{2+x}\,dx\,du .
~~~
Writing $z=D/a-4$, use $\log(1+x)\ge x-x^2/2$ and the maximum endpoints for both denominators to lower-bound it by
~~~math
 \frac2D\,\frac{z^3/6-z^4/24}{(3+z)(2+z)} .
~~~
The ordinary baseline $D=.4999$ is below $4a$, so no term is subtracted there. For the rank-two higher sector use its existing coarse levels; no earlier value used this additional integral.

Using the log enclosure of the 1.841 note and flooring each corrected contribution gives the following smaller-directed positive numbers at scale $Q$:
~~~text
new rank-two base increment          13182695079327875168827
new rank-three base increment        82370405529208374230982
extra beyond s=4, rank two             782822858895597423932
extra beyond s=4, rank three           921497817558998979337
~~~
The selected rank-three cells number 1119385. The first two values replace, not supplement, the corresponding coarser increments in the 1.841 note.

## 3. Whole bound

Keep the original rough lower $9.2570748$ (before the new supplements), high-rank upper $.064597$, model upper $7.267601$, and total fixed approximation error at most $.001$. Insert the four new rough lower terms and replace the reverse prime upper. The directed result is
~~~text
1.828641473025933016051668 < 1.829.
~~~
The signed giant block and any short-slot deletions are not added to this result. It is not a proof of the required $.280$ inequality.
