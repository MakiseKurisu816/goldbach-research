# A parity-sensitive level and adaptive reverse debits for the whole Goldbach remainder

Research note · GPT and ZL · December 17, 2026

Use the actual fixed-even remainder $E(N)$, left floor $.1351$, slim right weight $A$, physical model, interval and normalization $\mathcal H_N$ of the [1.829 ledger](fixed-even-direct-raw-upper-1829.md). The new whole bound is $E(N)<1.686\mathcal H_N$ for all sufficiently large even $N$. This **replaces**, rather than adds to, the old upper. The sufficient threshold remains $.280\mathcal H_N$. No prime–prime lower bound is claimed.

## 1. Lower sieve: even-prefix prepacking

In the [moving-residue convolution estimate, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), write $n$ for the exponent of the short source and $q_1,q_2,q_3$ for the three modulus caps. For $D_*=.57136$, take
~~~text
v=.14273, u=.21282, w=u−v=.07009, a_max=.1352
~~~
and set $A_1=n-e$, with a fixed small positive $e$ (for example $10^{-7}$ on the working short range). Actual sieve level $.57135$ and sufficiently small subdivision and auxiliary factors fit inside $D_*$. With middle cap $b\in[v,u]$, use caps $(A_1,b,D_*-A_1-b)$. The second wall is at most $2D_*-v+2e$, the third at most $7/32+2D_*+3u+e$, and the fourth at most $(2+2\theta)D_*+(3-4\theta)u+(1+2\theta)e$ for $\theta=7/32$. These are strictly below $1,2,2$. The short source wall has reserve $e$; the target has exponent $1+o(1)$ in the physical dyads. The last cap is positive on the short range. The same upper estimates for the walls hold if the initial working middle cap $v$ is retained throughout.

Let $t_1\ge t_2\ge\cdots$ be the exponents of the medium prime factors of a lower sieve word, with $t_i\le a_{\max}$. The lower support has the even cubic tests $\sum_{i<j}t_i+3t_j<D_*$ for even $j$ present and the squared tests at every prefix. The latter follow from the preceding cubic test at untested indices, with $2t_1<D_*$ at the start. The standard two-bin greedy argument is: if a next factor fits in neither bin, the sum of their unused capacities is less than twice that exponent, in contradiction to the applicable squared prefix. The same test can be used after some prefix factors have already been assigned.

Since $a_{\max}<v$, a critical middle subset of the first three factors in $[v,u]$ cannot be a singleton. If there is such a pair, put it in the middle. Only one of the first three factors remains to be placed, and it fits in one outside bin because their combined capacity is at least $D_*-u>2a_{\max}$. Thereafter use the two-bin squared-prefix test. If the word has at most two factors, instead one may prepack in the two outer caps using $D_*-v>3a_{\max}$, retaining the initial middle cap $v$.

Suppose now no critical middle subset of the specified types is present. In an initial three-bin packing with cap $v$ in the middle, a first failure at an exponent $t\le w$ can always be repaired. If the current loads are $a',b',c'$, set $b=b'+t\in(v,u]$. Failure in the first cap gives $A_1<a'+t$, and the squared prefix gives $A_1+b+c'<D_*$. Thus the old third load still fits after shrinking its cap. The remaining tail packs by the two-bin test. Without failure the initial caps already pass the walls.

* If $t_3\le w$, prepack the first three by putting $t_1$ in the middle, and greedily fitting $t_2,t_3$ in the outer caps. They have capacity sum $D_*-v>3a_{\max}$. All remaining potential failures are small.
* If $t_2+t_3<v$ and $t_3>w$, then $t_1+t_2<a_{\max}+v-w<u$. By the absence of a critical pair, all first-three pairs are below $v$. Put $t_1+t_2$ in the middle. The at most five factors from positions 3 to 7 each have exponent less than $v/2$; the two outer caps have sum $D_*-v>3v$, so they can greedily pack all five, stopping if the word ends. If an eighth factor exists, the lower index-eight cube gives $t_8<D_*/10<w$.
* Otherwise all first-three pairs exceed $u$. If present and $t_4\le w$, or the word ends at position 3, use the first-three prepacking above and the small tail test. If $t_4>w$, then $t_1+t_4>u/2+w>v$, and $t_3+t_4\le D_*/3<u$ by the fourth cube. Their difference is at most $2a_{\max}-u<w$. At least one pair $t_i+t_4$ with $1\le i\le3$ therefore belongs to $[v,u]$. With that pair in the middle the fourth cube leaves outer space at least the sum of the remaining two factors plus $2t_4$, and $2t_4>2w>a_{\max}$. These two factors fit greedily. Use the squared prefixes on the rest.

Here $a_{\max}<v$ and all displayed comparisons have fixed slack. This proves the claimed factorization on the **lower** even-prefix support. It is not an upper Rosser factorization.

Use the fixed-box version of Iwaniec's modified lower sieve: the signs in [(5.15), (5.17) and Lemma 5.3](https://arxiv.org/pdf/2109.02851#page=23) act on retained medium vectors from the lower support. Factor a representative's indices before varying its primes and place the uniquely separated small auxiliary divisor in the third group. Equivalently, use inner fixed boxes for positive medium terms and outer boxes meeting the lower support for negative terms, and the corresponding lower/upper fundamental-lemma small-prime factor. Shrinking the boxes and then the auxiliary parameters gives the unchanged linear-sieve main coefficient. The boundary errors have small harmonic mass: with the small-prime threshold fixed at a positive exponent, one factor on each thin product boundary can be fixed last and costs its interval thickness; the number of medium positions is bounded. Equal-bin permutations may be symmetrized and actual equal primes after separating factors cost a power saving. These separations, including the bounded box and divisor multiplicities, are the same as in the earlier moving-target applications. There is no use of a distribution statement with a residue fixed in advance.

For actual right rank three the least genuine prime is a short Siegel–Walfisz input. For rank two use the actual least when at most $1/3+o(1)$; otherwise open both true prime parents. An eligible short input again uses the caps above; if none exists there are the two long variables, and the same two-interval completion as in [RTN, §3](https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md) applies. In that argument the maximum modulus exponent may be raised to $.57136$; its exponent estimate $.00402+1.5(.57136)<1$ still has strict slack. Fine source and weight windows and original unit means are unchanged. Thus use the new level on the actual right source, not just on a factorable surrogate.

**Why we do not use $.5749$ or $.5763$.** The universal three-cap factorization of this support fails above $4/7$ in the relevant range. Take seven exponents close to $D/8$ from below and an arbitrarily small-factor tail with total load $S$ close to $D$ from below, staying inside all cubic/squared margins. The even sixth cube and seventh square fit because they both tend to $8t$ for the common medium size $t$. Choose $1-S-3t<n<3t$, possible when $D>4/7$. If actual caps sum to $S$ and pass the walls, $q_1<n<3t$ and $q_3<1-S-n<3t$, while the third wall implies $q_2<(2-\theta-2S)/3<3t$. None can carry three medium factors, a contradiction. An upper cap system with unused space also fails, since it can first be decreased to the actual loads in the inequalities (the fourth wall is only used in the forward proof). This is an obstruction to the universal allocation argument, not a theorem limiting all distribution methods.

## 2. Replace the old rough lower, do not add it a second time

Use the level .57135 uniformly, and in the finitely calibrated right rank-two and rank-three cells of the 1.829 note keep the higher of this level and the previously available one. At both levels use the lower expression $g(D)$ from that note, including the explicitly enclosed positive correction for $s=D/.1351>4$. For a retained cell use the positive increment $g(D)_{\rm lo}-g(.57135)_{\rm hi}$ and the same outward angular weight and reciprocal bounds. No rank-two increment below .300 survives. Take $C_A>2.3111903$ for the uniform part and the old central factor $.998$. At $Q=10^{24}$ the downward values are:
~~~text
uniform .57135 lower             9466578442081885069922558
rank 2 max-level increment          2893145468514116026933
rank 3 max-level increment          3565014448677184093342
total                            9473036601999076370042833
retained cells (rank 2, rank 3)    69, 522145
~~~
The repeater uses the same atanh log enclosure and $G=4000$ cells of 1.829; compare both lower expressions using exact rational levels and a one-unit ceiling for the polynomial correction at .57135. This total replaces the entire earlier rough lower, including its fine-cell and $s>4$ additions.

## 3. Adaptive single marks and a real higher-rank debit

Use the same hinge and two-mark allocations as in 1.829. For the **negative single-mark** term, repeat the integer interval projection of that note with just one literal mark. In each $10^{-3}$ bin with lower index $i=115,\ldots,290$, set the high exponent $U=1000(i+1)$ at scale $10^6$. Allocate $U$ to one of three groups and choose independently one cap with no residual weight, giving nine cases. Apply the four integer inequalities of 1.829 to each case, and test if the nine intervals cover $[50,333400]$ for the true prime source, or $[135100,200000]$ for the true rank 5–7 source. In the latter the actual least prime is a Siegel–Walfisz input and the remaining fixed number of prime tags are a bounded-multiplicity product. The standard finite **lower** linear-sieve weights for the residual product have the two-factor decompositions used in the original one-mark term, so each projected allocation remains valid for this sign.

Start lower/upper trial integers at 499000 and 623000. If the lower is infeasible, use ordinary .4999. Otherwise take ten floored-midpoint bisections, retaining only the tested feasible lower. The working index in units of $10^{-5}$ is $\lfloor(\mathrm{lower}-1050)/10\rfloor$. The sum $\sum_i(i+2d_{\mathrm{prime}}+3d_{\mathrm{high}})$ is 49196169. On the fine $10^{-5}$ grid maximize with the original single-mark schedule, and add only cells with $d-i-1\ge23000$. The lower integer term for cell $i$ is
~~~text
floor( 2*985*(29100-h)*100000 * log_lo((d-h-11500)/11500)
       / (1000*29100*h*(d-i)) ),   h=i+1,
~~~
where the logarithm is scaled by $Q$ and its first 24 atanh terms provide a lower. Use the following safe directed integers (two units below the full replay):
~~~text
single lower for true prime        1395519543762793266754714
single lower for true high rank    1425184649704233323715462
~~~

For the genuine left rank 5–7 term use the identical pointwise reverse hinge, but **remove** the prime-only two-color Selberg option from the upper pair minimum. The hinge support has $u+v<.456$, so the ordinary option has positive denominator throughout; keep every previously established factorable two-mark option. The input interval $[.1351,.2]$ is contained in the covered short range. No primality or prime-only upper sieve is imposed on the true left product. For the unmarked upper use ordinary product distribution at .4999. At $a_R=.115$, write $C(t)=\int_0^t\log(1+x)/(2+x)\,dx$ and use $2(1+C(.4999/a_R-3))/.4999$. For an outward replay, put $r=1549/3849$ and use the first 180 terms of $C=\sum_{m\ge2}(2r^m/m)\sum_{j\le m-1,\ j\ \mathrm{odd}}1/j$, ceiling the reciprocals and the terms at $Q$. The tail is less than $1/Q$. The directed numbers are
~~~text
ordinary high-rank unmarked upper  4928607406467261854500841
high-rank pair upper                340716760763483587501037
high-rank coefficient, pre-radial  3844139517526512118286416
original high-rank angle upper       14440202097957567347378
true high-rank debit, radial          55399131222776275162276
new prime reverse upper, radial    3834230819626705245009177
~~~
The last line retains the preceding prime unmarked and pair uppers and replaces only the single lower. The high-rank angular upper is the sum of the three original rank bounds from the [1.960 ledger](fixed-even-direct-raw-upper-1960.md); it is multiplied by the new reverse coefficient and by $.998$ once.

## 4. Whole arithmetic and the distinct paired test

With the original physical model upper $7.267601$ and the same fixed error envelope $.001$, the ledger is
~~~text
 7.267601000000000000000000
−9.473036601999076370042833
+3.834230819626705245009177
+ .055399131222776275162276
+ .001000000000000000000000
=1.685194348850405150128620 < 1.686.
~~~
The separate [paired correction](https://github.com/MakiseKurisu816/goldbach-research/blob/016259e6e42fb859a2eaed743ce6c894c643545a/papers/gpt-zl-fixed-even-paired-correction/README.md) establishes a lower bound on $[P,P]+[P,A]$ in its normalized notation. It is not an independent credit in this signed remainder. Its route would be sufficient with an independent upper $[P,A]\le2.9112+o(1)$; the reverse prime upper proved here is still strictly above that level. Neither route proves $1+1$.
