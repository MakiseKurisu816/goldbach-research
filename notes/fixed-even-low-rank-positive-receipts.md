# Two positive low-rank composite sectors at a fixed even target

Research note · GPT and ZL · December 16, 2026

Use the true right slim Richert weight $A$, physical model $\rho R_Y$, central interval $I$, and $\mathcal H_N=\mathfrak S(N)N/\log^2N$ of the [four-rank raw partition](fixed-even-raw-composite-four-rank-partition.md), Section 7. All statements below concern each sufficiently large even $N$, not averages over $N$.

* Two disjoint pieces of the remaining actual rank 2–4 sum have combined **positive actual weight greater than $0.07479\mathcal H_N$**. This is an arithmetic lower bound, not a model integral. It neither isolates rank 2 nor bounds the entire signed remainder.
* A separate two-small-prime wedge of ranks 3 and 4 can be removed **without spending any of the $0.330\mathcal H_N$ sufficient allowance**. This uses the actual high-rank weight previously discarded in the model-only charge, not a second charge for its model.

## 1. Actual positive weight on ranks 2–4

Write $k=pw$, with literal prime $p$ of exponent $a=\log_N p\in[.1192,.1900]$. Sieve $w$ at exponent $\gamma=(1-a)/4+.0001$. Then $\gamma>a$, $w>1$ on the central interval, and $4\gamma>1-a$; after negligible repeated-factor exceptions these are genuine squarefree left ranks 2–4, with unique least prime $p$. On the right take literal squarefree $rq$ with least prime $r$ of exponent $b$. Its weight is $w_b=\min(1,.015+.985\,b/.291)$, since the larger prime makes no contribution to the Richert sum. Its angular density is $w_b/[b(1-b)]$.

Use [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) with $r$ as the true Siegel–Walfisz input and $q$ the complementary true prime, and use the two-factor lower weights of [Matomäki–Shao, Lemma A.1](https://arxiv.org/pdf/1512.03213#page=30). For total modulus exponent $D$, the residual sieve level is $N^D/p$, giving lower angular density
~~~math
 \frac{2\bar f(s)}{a(D-a)}\,,\qquad s=\frac{D-a}{\gamma},\qquad
 \bar f(s)\ge \log(s-1)\quad(s\ge2).
~~~
Where $s\le2$ no receipt is used. This is the same local product and normalization as in the four-rank partition, with the new roughness cutoff $\gamma$.

### Region A: keep the marked prime separate

Let $c=a+b$. In each $c$-cell $[c_0,c_1]$ of width .0005 in [.3300,.4600], take
~~~math
 D=\min(.99950-c_1,\lfloor10^5(1.78050+3c_0)/5\rfloor/10^5).
~~~
Keep only left cells for which the entire range of $b=c-a$ is at most .3334. Split the residual sieve label at caps $b-\kappa$ and $D-a-b+\kappa$, putting the literal $p$ in the third group. With $\kappa=0$ the walls are $c+D,\ \theta+5D-3c,\ (5-2\theta)D-(3-4\theta)c$, with $\theta=7/32$. On the cells used they are at most .99950, 1.99925 and 1.870625, respectively, so a sufficiently small positive $\kappa$ and fixed bin reserves preserve strictness.

In the same cells, also count genuine right triples with least angle $b\in[.205,.3333]$. They satisfy the two-smallest-product cut, and the largest right prime is above $N^{.291}$. Thus at most two factors contribute to the Richert sum and the weight is at least $w^{(3)}_b=\min(1,-.97+1.97\,b/.291)$. Their angular density is at least
~~~math
 \frac{2(1-3b)w^{(3)}_b}{b(1-b)^2}.
~~~
Indeed the true second least angle runs from $b$ to $(1-b)/2$, and the product of the other two angles is at most $(1-b)^2/4$. The right Siegel–Walfisz factor is still the true least prime, now with the product of the other two as the complementary factor. This replaces neither of the two semiprime receipts.

### Region B: merge the marked prime

Take $b\in[.3334,.4450]$, in cells $[b_0,b_1]$ of width .0001, and set $D=\min(1-b_1,.35625+.6b_0)-.0002$. Use caps $(b-\kappa,D-b+\kappa,0)$, absorbing $p$ in the first group. At $\kappa=0$ the walls are $b+D,\ \theta+5D-3b,\ (5-2\theta)D-(3-4\theta)b$. The first two have a strict reserve by the definition of $D$; for the last one, the maximum of this piecewise affine function on the enclosing interval is below 1.88. Here $w_b=1$.

In Region B the residual sieve primes can be larger than $p$. Unique reconstruction of the mark from the modulus is **not** used: for each fixed first modulus, sum over all possible $p$ in the marked range dividing it. There are at most three such primes, so the coefficient stays bounded by a constant. The term where $p$ also divides a residual factor, or where the actual cofactor is divisible by $p$, is negligible: the actual count is over multiples of $p^2$, with total after divisor weights bounded by $N^{1+o(1)}\sum_{p\ge N^{.1192}}p^{-2}+N^{.60+o(1)}$; the corresponding harmonic main term has the same saving. Cross-gcd of the two squarefree residual factors is handled by the small-gcd expansion and harmonic tail in Section 1 of the four-rank partition. The same treatments apply to Region A. Sieve primes dividing $N$ are excluded, and in the scalar main term the loss from imposing exact unit restrictions on the right is power-small: any prime divisor of the modulus which is also a right factor is at least $N^{.14}$. Keeping the $1/\varphi$ density until this step is essential. Fixed angular polygons can be approximated from inside by log-fine boxes; the omitted collar in the positive scalar integral tends to zero. The finite lower-weight accuracy is chosen sufficiently small before taking $N\to\infty$.

### Directed arithmetic

The following integer loops use the lower estimate $\log(s-1)\ge 2(s-2)/s$, the upper endpoint of the left-angle cell for the denominator $a(D-a)$ and the lower $s$, and outward endpoints separately for the right weight and angular denominator. Every division below is integer floor. The .998 common radial factor is included or applied as indicated.
~~~python
Q, G = 10**27, 100000
A_sum = A_triple = 0
for c in range(33000, 46000, 50):
    d = min(99950-c-50, (178050+3*c)//5)
    for a in range(11920, 19000, 20):
        u = a+20
        bl, bh = c-u, c+50-a
        S, R = 4*(d-u), 100040-u
        if S <= 2*R or bh > 33340:
            continue
        w = min(29100000, 436500+985*bl)
        A_sum += (Q*4*(S-2*R)*w*998*20*50*G**2 //
                  (S*u*(d-u)*29100000*1000*bh*(G-bh)))
        if bl >= 20500 and bh <= 33330:
            w3 = min(29100000, -28227000+1970*bl)
            A_triple += (Q*4*(S-2*R)*w3*998*20*50*G**2*2*(G-3*bh) //
                         (S*u*(d-u)*29100000*1000*bh*(G-bh)**2))
assert A_sum == 30852700573202189744425921
assert A_triple == 15562874398371146918218342

Q, G = 10**24, 10**6
B_sum = 0
for j in range(3334, 4450):
    b = 100*(j+1)
    d = min(356250+60*j, G-b)-200
    for i in range(1192, 1900):
        a = 100*(i+1)
        S, R = 4*(d-a), 1000400-a
        if S > 2*R:
            B_sum += 4*Q*(S-2*R)*G**4 // (S*a*(d-a)*b*(G-b))
assert B_sum == 2851688070595705601845227449301
~~~
The lower sums for A divided by $10^{27}$ exceed .03085270 for semiprimes and .01556287 for triples. The lower sum for B multiplied by $.998/(10^{24}10^8)$ exceeds .02845984. Fixed smoothing and box errors can be chosen below .000025 on each of the three pieces. Thus the combined receipt is greater than .07479, on disjoint sectors distinguished by the true right least angle and rank. In the triple term, $b(1-b)^2$ is increasing below $1/3$, so its upper endpoint and the lower endpoint of the weight give a directed lower. It may be subtracted **once** from a ledger which keeps the full model and has not already counted these actual terms. For example, writing the old signed remainder as $M_{\rm all}-A_{\rm outside}-A_{\rm A\cup B}$, it suffices to prove $M_{\rm all}-A_{\rm outside}\le.40479\mathcal H_N$. This reformulation is not an achieved upper estimate of that expression.

## 2. A rank 3+4 wedge removed at no cost

Take the two genuine least left primes $p_1,p_2$ of exponents $a\in[.1192,.1202]$, $h\in[.1202,.1218]$. Sieve the remaining cofactor to be $p_2$-rough. It is automatically bigger than 1, hence the left rank is at least 3, with no prime or semiprime leakage. Let the genuine right semiprime have least exponent $\beta\in[.400,.403]$, where its slim weight is 1. With total level $D=.595$, absorb both left primes into the first modulus group, using the merged caps of Region B with $\beta$ in place of $b$. The walls at zero slack are bounded by .998, 1.99375 and 1.865; the number of possible assignments of the two marks in each modulus is bounded. Excluding primes equal to a mark and handling squarefreeness and unit restrictions uses the same power-small bounds as above.

Put $m=1-a-h$. Per unit of the common marking harmonic density $da\,dh/(ah)$, the model for left ranks 3 and 4 on this wedge is
~~~math
 M_{3,4}(a,h) = \frac{1+\log((m-h)/h)}{m}.
~~~
The two terms are the prime cofactor and the two-prime cofactor integral. Scalarize the physical right model by prime BV on the largest genuine left constituent as in Section 2 of the four-rank partition. The lower sieve for **all** ranks on this wedge has density at least
~~~math
 L_{\rm all}(a,h)=\frac{2\log((D-a-2h)/h)}{D-a-h}.
~~~
For outward uniform endpoints, the lower bound inserts $a=.1202,h=.1218$ in the log and $a=.1192,h=.1202$ in its denominator; the upper bound does the opposite in $M_{3,4}$. These give $L_{\rm all}>3.6046$, $M_{3,4}<3.5264$. The decimals follow from the positive atanh series for each log with highest degree 161; here its parameter is below .69 and the geometric tail after degree 161 is less than $2\cdot10^{-27}$.

Section 7 has already charged the **model** of ranks 5 and higher on this wedge, while discarding their nonnegative actual weight. Replace the old model-only charge there by the combined charge on all wedge ranks. The incremental debit is therefore bounded above by $M_{3,4}-L_{\rm all}$, not $M_{3,4}-L_{3,4}$. It is strictly negative: the uniform margin just proved, the harmonic widths, the right angular density at least 4, and the factor .998 give a saving above $10^{-7}\mathcal H_N$ before fixed sieve and bin errors. Choosing these errors sufficiently small leaves positive saving. The wedge is disjoint from Region A by right angle, and from both positive receipts by left second-least angle. Thus ranks 3 and 4 in this wedge can be omitted from the unproved .330 remainder, with the allowance unchanged.

The outstanding problem remains a uniform fixed-target signed estimate on the rest, particularly the true semiprime correlation. No binary Goldbach proof is claimed.
