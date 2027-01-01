# General odd native Vaughan score in the second-balanced source band

Let n=2m+1, m≥2 (n≥5; the cubic finite-difference argument does NOT apply to n=3). Actual prime angles x_i>0,sum1, minimum a≥1/(2m+3). Off null half-sum ties, define short subsets T by s_T<1/2. Native cubic score convention is X=Σ_{d long} μ(d) F(s_{complement}), F(t)=2t³−3t²=−φ(t), φ(t)=3t²−2t³. Complement indexing gives exactly X=(-1)^n Σ_short (-1)^{|T|+1} φ(s_T). For odd n this is X=Σ_short (-1)^{|T|}φ(s_T), NOT the even alternating-sign convention.

Because n≥5, the nth finite difference of cubic φ vanishes: Σ_all (-1)^{|T|}φ(s_T)=0. Pair each short T with its unique long complement. Since n odd and φ(s)+φ(1−s)=1, the paired full sum is Σ_short (-1)^{|T|}[2φ(s_T)−1]=0. Thus exactly X=½ Σ_short (-1)^{|T|}.

All subsets of size ≤m−1 are short: their maximum sum ≤1−(m+2)a≤(m+1)/(2m+3)<.5. By complement all subsets size≥m+2 long. Let T_m be number of long m-subsets. There are binom(n,m)−T_m short m-subsets and T_m short (m+1)-subsets. Standard alternating binomial partial-sum identity then gives
**X=(-1)^m[½ binom(2m,m)−T_m].**
In the tighter band a≥1/(2m+2), every m-subset is short off null equality seam, T_m=0. This is the exact balanced odd constant.

In the wider band 1/(2m+3)≤a<1/(2m+2), the long m-subsets are pairwise intersecting (disjoint sets both >.5 impossible). Elementary cyclic-interval EKR bound T_m≤binom(2m,m−1): for any cyclic ordering, if a long interval of length m starts at0, all other long cyclic m-interval starts lie between −m+1 and m−1; pair the starts i and i−m for i=1..m−1, whose intervals are disjoint, so at most one in each pair, at most m long intervals in total. Count cyclic orders: each fixed m-set forms an interval in m!(n−m)! of (n−1)! cyclic orders, yielding bound m(n−1)!/[m!(n−m)!]=binom(n−1,m−1).
Both extremes T_m=0 and T_m=binom(2m,m−1) are attained in angular closure at every fixed a in this wider band. For T=0 take (a,(1−a)/(2m) repeated2m), largest m-subset ≤(1−a)/2<.5. For maximal star take (a repeated2m,1−2ma); all m-subsets containing the largest have sum 1−(m+1)a>.5 and every other m-subset has sum ma<.5. Thus sharp two-sided envelope at fixed a (both score signs in general) and exact constant in tighter band. For rank7 m=3, X=−10+T_3, T_3∈[0,15]; for rank5 m=2, X=3−T_2, T_2∈[0,4]. This theorem does not assign distribution to physical masks or imply any global R sign. Half-sum seams require limiting angular treatment as in prior source AP work.
 

Independent audit: all parity conventions, cubic finite differences, cyclic count and sharp angular extrema checked. Exact deterministic [70-vector integer receipt](../scripts/general-balanced-odd-receipt-r52-20270101.js) enumerates all short subsets at ranks5–17 and checks both extreme configurations; no numerical proof of source distribution is asserted.
