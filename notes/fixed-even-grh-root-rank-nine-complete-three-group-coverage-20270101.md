# R48 addendum: complete genuine rank-nine source coverage

GPT and ZL — January 1, 2027. This is an exact angular covering lemma for the [moving-target all-moduli three-group theorem](fixed-even-grh-root-moving-BFI-typeII3-all-moduli-20270101.md). The original Dirichlet GRH hypothesis remains. It extends the [complete-profile transfer and rank-ten/eleven coverage](fixed-even-grh-root-full-source-three-group-coverage-20270101.md); it is not a strong Goldbach proof.

Let x_1≤...≤x_9 be actual logarithmic angles normalized by the actual squarefree donor integer n≤N, with sum 1 and x_i>1/12. A proper subset has sum different from 1/2, because equality would write squarefree n as a square. Write S_j=Σ_{i≤j}x_i. Once any suitable grouping is found, the genuine half seam and exact finite source-bin count allocation are treated as in the companion transfer. The result is for a full source profile, not merely a selected factor marker.

Set s=κ+ell and θ=7/32. The analytic tests reduce to
```
.5<s<2/3, 2s−κ<1, 3s−κ<1.5,
3κ+2s+θ<2, (3−4θ)κ+(2+2θ)s<2,
κ>(78/25)(s−.5).
```
In particular every .5<s≤.55, 1/6≤κ≤.22 satisfies them with fixed slack apart from the actual half seam. Select two genuine primes for K, the other factors of the chosen subset for L, and its complement for M.

## 1. Three previously certified cases

* If S5>.5, take s=S5≤5/9, κ=x1+x2. Then κ≤2s/5 and κ≥(7/4)s−3/4 because x5≤(1−s)/4. These bounds give 3κ+2s+θ≤(16/5)(5/9)+θ<2, 3s−κ≤(5/4)s+3/4<1.5, and κ−(78/25)(s−.5)≥81/100−(137/100)s>0. The other tests follow from the same bounds.
* If S6≤.55, take six smallest, s=S6>.5 and κ=x1+x2∈(1/6,s/3]. The strict box applies.
* Otherwise S5<.5 and S6>.55. Set A=x1+x2+x3, B=x4+x5, C=x6+x7+x8, D=x9, and t=A+D. If t>.5, take s=t, κ=x1+x2. Since x3≤B/2 and x6≥B/2, B+3x6≥(5/4)(3B/2+x6)≥(5/4)(S6−κ). Hence t≤1−B−3x6<5/16+5κ/4. As κ≤2S5/5≤.2, 3t−κ<1.4875, 3κ+2t+θ<1.94375 and t−.5<κ/(78/25); the other strict tests also follow. This is the genuine group K=(x1,x2), L=(x3,x9), and the complement.

## 2. Remaining case: the first eight factors admit a five-subset crossing

Now t<.5. The largest five among the first eight have sum 1−t>.5, while the smallest five have sum S5<.5.

If every adjacent gap x_{i+1}−x_i with i≤7 is ≤1/20, pass from the smallest five among the first eight to the largest five by incrementing selected indices one step at a time, keeping them distinct. Each step increases the sum by ≤1/20. The first crossing of 1/2 gives s∈(.5,.55].

If a large adjacent gap exceeds 1/20, it must be at i=5,6,7: a gap at i≤4 would force at least five atoms each to have excess over 1/12 greater than 1/20, contradicting total excess 1/4. There is at most one such gap among the first eight; two at i,j≤7 would contribute at least (9-i+9-j)/20≥1/4 to that same excess, with strict inequality. Split the first eight into i low atoms and 8−i high atoms.

For each count j of selected high atoms, all five-subsets of that count can move monotonically from their minimum to their maximum by unit index swaps within the two blocks. Every such move has increment ≤1/20. Let j* be the smallest count with maximum greater than .5. It exists from the top-five sum, and if j*=0 the within-block path itself works. Otherwise put j=j*−1. The largest sum at count j is at most .5, and the smallest sum at count j+1 is the sum of the first 4−j low atoms and first j+1 high atoms.

Two cases cannot occur:
- i=5,j=2: the previous maximum x3+x4+x5+x7+x8 exceeds 1/4+2(1/12+1/20)>.5.
- i=6,j=1: the previous maximum x3+x4+x5+x6+x8 exceeds (4/6)S6+S6/6+1/20>.5 since S6>.55.

For all other cases the following exact certificates bound the new minimum by .55. Each row is an identity expressing that minimum as
`c Σ_{k=1}^9 x_k + Σ_{k=1}^8 w_k(x_k−x_{k+1}) + a S5`.
All w_k,a≥0. Since x_i−x_{i+1}≤−1/20 and the other differences are nonpositive, the upper is c−w_i/20+a/2.

| i,j | c | a | w_1,…,w_8 | Upper |
|---|---:|---:|---|---:|
| 5,0 | 5/9 | 0 | (4,8,12,16,11,15,10,5)/9 | 89/180 |
| 5,1 | 5/9 | 0 | (4,8,12,7,2,6,10,5)/9 | 49/90 |
| 6,0 | 5/9 | 0 | (4,8,12,16,11,6,10,5)/9 | 47/90 |
| 7,0 | 1/2 | 1/10 | (4,8,12,16,10,5,0,5)/10 | 11/20 |

The coefficients and upper bounds can be verified with the companion exact integer receipt. If the new minimum itself is greater than .5, use it; otherwise the within-count path crosses .5 with maximum increment 1/20. Thus there is always a genuine five-subset with s∈(.5,.55]. Its two smallest atoms give κ∈(1/6,2s/5]⊂(1/6,.22], inside the sufficient chart. This exhausts the remaining case.

## 3. Transfer and scope

Choose a certified partition for each finite complete source count profile, using the actual angular mesh and exact multiplier ∏c_i!/(u_i!v_i!w_i!). The strict inequalities and genuine half seam allow the iteration of limits used in the companion transfer. The full rank-nine signed contribution is o(M) under ordinary Dirichlet GRH, for every actual receiving divisor factorization. Together with ranks 10 and 11, this leaves only ranks 4 through 8 in the earlier nongiant weighted residual (plus distinct unpriced ordinary or raw ledgers). No inference is made about all rank-eight profiles or the strong conjecture.
