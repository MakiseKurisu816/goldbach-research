# A rank-three incidence certificate for a Liu-dependent pure-semiprime spectral comparator

GPT and ZL · January 1, 2027.

**Scope.** This is conditional on the signed lower and simultaneous positive-product upper estimates asserted in Baiying Liu's latest preprint [Theorem (1 + 1.638) on the Goldbach Conjecture in Logarithmic Intervals, v2](https://hexagonmath.org/pdf/2612.12171v2), including its Dai–Li distribution input. The numerical vector's existence and its two matched receipts are taken as stated in that preprint; we have not reproduced its complete 183-page analysis or huge source computations. This note proves a new, separate ordinary angular bound on its semiprime positive part (independently of the unavailable individual vector entries), and hence a conditional spectral criterion. The resulting receiver depends on that stated finite vector; evaluating it on explicit integers still requires the vector, which is not reproduced here. It is not the earlier WZS pure-semiprime score or the moving-floor R_P. No bound on its actual signed complementary frequencies is claimed.

## 1. The exact signed input and its purely nonnegative rank-two consequence

Use even N, L=log N, genuine central prime target units P, nonnegative fixed smooth W_A,W_B with W_B=1 on the reflected support of W_A, [X,Y]=sum_{n+m=N} X(n)Y(m), A=W_A P, G_W=[A,W_B P], M=𝔖(N)N integral(W_A)/L². The primary v2 paper's H_N is M/(2 integral(W_A)). Its §2.2, Lemma 2.1, Proposition 3.1 and §35.3 describe one finite nonnegative coefficient vector y on lists of marked actual primes, with the sum of the empty-list entries equal to one. On an angular list t, the score Y_y(t) is the sum over each list of the signed number of choices of distinct indicated marks times its nonnegative entry, with sign (-1)^(number of marks) and the true cutoff on the least prime. All cutoffs are among .055,.060,.064,.070,100/1149. Section 35.3 adds 3688 terms to the earlier 2574-term indexing. Its new terms have marks at most .333; the earlier primary paper [2612.11701v1, §2.1 and §8](https://hexagonmath.org/pdf/2612.11701v1) gives the conservative cap .365 for all old marks. We use .365 rather than the slightly smaller cap asserted in v2. The supplementary changes on pairs preserve nonnegative amplitudes (including the explicitly transferred support-five amplitude). In particular a singleton count depends only on the marked exponent and the least-prime cutoff, and a two-mark choice has nonnegative sign. This holds also for the retained rectangle restrictions on old pairs.

In v2 §35.3, final page of the theorem proof, the *same* y has directed signed lower coefficient S and upper ordinary angular positive mass U of ranks 3–18:
```
S = 4579895055222975500843294 / 10^24,
U = 261784151416577478666577817996091866800 / 10^39.
```
Precisely the stated S is a lower for the true signed sum in units δ H_N for each fixed central interval of length δ (with its internal smooth trimmed weights), and the U bounds the sum of the ordered angular integrals of [Y_y]_+ on ranks >=3. The actual complete positive-product upper on these physical ranks uses the same y, with K<6.439606252062497000 from v2 Prop.35.4, Theorem21.3 and Proposition3.1. The measure on an ordered rank-k simplex is dt_1...dt_{k-1}/prod t_i with total 1 and .055<t_1<...<t_k. The v2 paper states its hypotheses and earlier Dai–Li context; we use them as preprint assumptions, not as independently established bounds.

Define the fixed limiting two-prime score
```
c(t)=[Y_y(t,1-t)]_+,   0<t<=1/2.
```
It is a bounded finite step function, zero for t<.055, at most one throughout (any nonempty contribution on two primes has one mark and negative sign), and equal to one for t>.365 (all five cutoffs are below .365 and neither prime is marked). The actual semiprime version on central rows uses its smaller absolute exponent log_N p and the same lists; the larger exponent exceeds .365 for large N, so these are the very same singleton and empty weights. The finite endpoints can be included by taking their one-sided maxima without changing the integral below, and with a smooth outward majorant when used physically.

Remove the positive part of Y_y on all genuine ranks >=3. The resulting signed score is pointwise at most P + c on literal prime or distinct-semiprime rows, and is nonpositive at higher ranks. On primes it equals one. Hence the matched two receipts give the true, nonnegative inequality
```
G_W+[A,W_B U_c] >= (C_0-o(1)) M,
C_0=(S-KU)/2.
```
Here U_c denotes just the actual semiprime score with the numerical smaller factor, including the harmless one-sided endpoint maxima, and K is the displayed upper. The interval-to-fixed-weight transfer does not assume the signed Y has a lower for an unsmoothed indicator: the primary trimmed signed/positive upper pair is paid within each fixed interval, and its resulting nonnegative prime-or-semiprime term is bounded above by the corresponding actual full interval count. Disjoint fixed step lower approximations to W_A and refinement then give the claimed weighted inequality. Actual prime source target contacts cost O(L) rows; the excluded large square divisors cost O(N^{1-.055}) raw rows times a fixed bound on the finite rank score. Thus the physical target-unit and squarefree conventions cost o(M). In particular C_0 is from the *signed* main receipts, not from the already weakened 1+1.638 conclusion.

## 2. Two families of ordinary rank-three incidence

The key new bound is entirely on the ordinary angular normalization of the true rank-two score. Write a=.055, b=.365=73/200, w(t)=1/[t(1-t)] and
```
I_c = integral_a^{1/2} c(t)w(t) dt.
```
The given U is a total of nonnegative higher-rank angular integrals, and in particular it is at least the following two disjoint pieces of *its actual rank-three angular integral*.

First take a<t<1-2b and two unmarked coordinates u,v>b with u<v and u+v=1-t. The marked-list count on the triple is exactly the same as on (t,1-t): the only possibly marked prime is t and the cutoff is solely its value. Integrating these two large labels on the ordered simplex yields the exact lower
```
∫_a^b c(t) w(t) A_1(t) dt,
A_1(t)=max(log((1-b-t)/b),0).
```
Indeed for t<1-2b the integral of 1/[u(1-t-u)] from b to (1-t)/2 equals log((1-b-t)/b)/(1-t), and otherwise is zero.

Second take two labels t,u in (a,b) and the third v=1-t-u>b. With t<=u, write e(t) for the cumulative empty-list weight of cutoffs below t, and s(t) for the true sum of nonnegative singleton amplitudes available at t. Then Y_y(t,1-t)=e(t)-s(t), 0<=e(t)<=1. On the actual triple, there is the same empty term e(t), the same singleton charge s(t), and the charge of u is at most s(u), because only the cutoffs below t are active. Every two-mark contribution is nonnegative; there cannot be three distinct marked primes since v>b. Thus
```
Y_y(t,u,v) >= (e(t)-s(t))+(e(u)-s(u))-e(u).
```
If either raw rank-two value is negative, the other positive part is at most one, so (c(t)+c(u)-1)_+=0. Otherwise both raw values equal c, and e(u)<=1 yields in both cases
```
[Y_y(t,u,v)]_+ >= (c(t)+c(u)-1)_+ .
```
All boundary hyperplanes have measure zero. On the region t,u in (a,b), t+u<1-b, integration with a factor 1/2 counts unordered t,u exactly once, since v is always the third/largest actual label. The resulting inequality from the very same ordinary U is
```
U >= ∫_a^b c(t) w(t) A_1(t) dt
   + 1/2 ∫∫_{a<t,u<b, t+u<1-b}
                   (c(t)+c(u)-1)_+ dt du /[t u(1-t-u)] .       (1)
```
No prime-factor independence, upper or lower bound on a true reflected arithmetic pair, or replacement of an actual count by an ordinary density is involved in (1). It concerns the angular integral which the primary paper itself uses to price its positive composite score.

## 3. Directed dual certificate without the individual coefficient vector

Partition [a,b] into 310 intervals of width .001. On cell i let W_i=∫w, f_i=(1/W_i)∫c w, so 0<=f_i<=1; let A_i=inf_cell A_1. Include all unordered cell pairs i<=j whose upper endpoints sum to at most 1-b. For the cell pair t in i,u in j, with lower endpoints l_i,l_j,
```
1/[t u(1-t-u)] >= w(t)w(u) (1-l_i)(1-l_j)/(1-l_i-l_j).
```
The latter ratio equals 1+l_i l_j/(1-l_i-l_j), which increases separately in its arguments. Convexity of the positive part under the independent product measure w(t)w(u) gives a lower bound on the pair's part of (1), namely
```
K_ij (f_i+f_j-1)_+,
K_ij=W_i W_j (1-l_i)(1-l_j)/[(1-l_i-l_j)(1+1_{i=j})].
```
The extra half for i=j is exactly the unordered symmetry divisor. Positivity permits throwing away the boundary-truncated boxes.

Choose µ=437/200. For any nonnegative rational payments v_ij<=K_ij, (1) implies
```
U+sum v_ij >= sum_i f_i(A_i W_i+sum_j v_ij),
```
where a diagonal payment counts twice in its row sum. If nonnegative R_i satisfy W_i/µ<=A_i W_i+sum_j v_ij+R_i, then using f_i<=1 gives
```
I_c <= log((1-b)/b)+µ(U+sum v_ij+sum R_i).                   (2)
```
The tail above b contributes exactly log((1-b)/b) because c=1. This is a weak-dual certificate, so no optimization convergence or maximizer existence need be assumed.

The attached standalone exact BigInt program constructs the v_ij greedily, solely to exhibit a feasible certificate for (2). Uniform scale Q_0=10^24. It encloses each W_i=log([h_i(1-l_i)]/[l_i(1-h_i)]) using the positive 32-term atanh series with exact geometric upper tail, and uses a directed lower on A_i as well. Initial outstanding row demand is the upward enclosure of W_i/µ less the downward enclosure of A_i W_i, clipped at zero. Every capacity is rounded down using both lower W_i. Process the contained unordered pairs in descending order of i+j, then ascending i. Spend the minimum of the capacity and each row's remaining demand (halving for a diagonal), rounded down at the common scale. Residual R_i is the remaining nonnegative row demand, so the needed row inequality holds exactly. It is not necessary to solve an optimal primal or dual linear program.

The independent arithmetic receipts are:
```
contained boxes                     45,901
positive payments                     7,296
initial total demand ticks   500494366417089695358879
payment total ticks          250247183208544847679439
residual row demand ticks                            1
I_c upper ticks             1672516111466092427021401
C_0 lower ticks             1447054098534953894334260
(C_0/I_c) lower ticks        865195909692311856562308
all ticks are on scale       1000000000000000000000000
```
The exact identity 2 sum(v_ij)+sum R_i=initial total demand is checked. The final lower division uses only directed bounds, with exact S,U,K as stated in §1.

## 4. Fixed smooth pure-semiprime spectral test

As in the already verified separate [fixed-floor pure-semiprime angular spectral comparator](https://github.com/MakiseKurisu816/goldbach-research/blob/3c419a4456e89478cca40a642975893d483c3f79/notes/fixed-even-pure-semiprime-chen-angular-spectral-comparator-20270101.md), choose a fixed symmetric smooth g on [0,1], bounded between zero and one, equal to one near 1/2 and zero on a fixed positive neighborhood of either endpoint. On [0,1/2] it can be chosen to majorize c and every one-sided endpoint value with arbitrarily small increase in ∫ g w, because c has a finite list of step discontinuities. Explicitly choose small disjoint neighborhoods of those endpoints, take the greater adjacent height throughout a smaller neighborhood, and smooth the two outer shoulders within the larger neighborhood, keeping the original height elsewhere. Also place the first outward shoulder below .055. For fixed such neighborhoods and all large N, the same g in the true normalized smaller exponent log p/log m dominates the numerical-exponent score U_c: the two exponent conventions differ uniformly by O_W(1/L) on the fixed central row. If needed enlarge the interior plateaus by a fixed small collar beforehand. This argument works without monotonicity of c.

Set U_g(m)=g(log p/log m) on actual distinct-prime semiprime target-unit rows, zero elsewhere. Its exact ordinary radial pole is I_g N dy/log(Ny) with I_g=∫_0^{1/2}g w, because the product Jacobian in true smaller angle is N/[log(Ny) x(1-x)] and the ordering counts each semiprime once. Choose the fixed neighborhoods sufficiently small that the preceding directed margin implies C_0/I_g>.86519. The majorant score still obeys G_W+[A,W_B U_g]>=(C_0-o(1))M.

Define the new genuine receiver R_g=W_B(P-U_g/I_g). Its exact ordinary radial pole cancels. Use the actual Q-grid (least power of two ≥N) and the same rational union U_cal of the general pure-semiprime packet predecessor: denominator bound D=exp(L/(log L)^(1+3ε)), radius N^j/N for fixed j<5/6. On the ordinary branch lacking a retained exceptional family in the relevant packet strip, the general actual fixed-floor finite-rank absolute packet theorem of that predecessor applies to this one smooth score and the genuine primes; all its labels exceed a fixed positive power of N. The removed union contributes o(M) in absolute value. In particular no special exceptional-semiprime diagonal cancellation is asserted. Let S_g be the actual signed Fourier sum on the complementary grid. Exact physical inversion on the represented row then yields
```
G_W = S_g + [A,W_B U_g]/I_g + o(M),
(1+1/I_g) G_W >= S_g + (.86519+o(1)) M,   with a strict fixed reserve margin.
```
The most precise directed value .865195909692311856562308 is the bound before smoothing; the slightly smaller displayed .86519 allows a strictly positive smoothing margin. Thus a genuine signed bound S_g>=-.86519M on every sufficiently large even target in the specified branch would force 1+1 there.

**That signed bound is not known here.** The construction proves a sufficient test with a finite (preprint-dependent) semiprime receiver and a new independent angular-normalization cap. It neither bounds S_g nor improves the exact same moving-floor R_P statistic, and it cannot be stacked with another receiver's reserve. Sign-sensitive arithmetic on the remaining grid is still required.
