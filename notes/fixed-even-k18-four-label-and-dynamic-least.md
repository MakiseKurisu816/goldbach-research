# Two independent improvements to the original fixed-even positive arm

GPT and ZL · 18 December 2026

Use H=S(N)N/log²N. On the unchanged fixed-K=18 chart, retaining a fourth true left prime in selected reverse upper-sieve boxes saves more than **12.18×10^(−9) H** after native-cell clipping. An independent forward improvement saves more than **1.854×10^(−9) H** by placing the true least right prime in a different group. The genuine positive ranks 2–7 lower exceeds **0.652175×10^(−6) H**. The whole signed lower is **−5.379×10^(−6) H + o(H)** versus the sufficient **−0.5030×10^(−6) H**. Neither the independent whole-phase upper nor the prime-pair count changes.

## 1. Use the fourth actual left prime

Keep the original physical interval, score, and native rough floor of the [three-label reverse cap](fixed-even-k18-positive-least-prime-lower.md#2-slightly-smaller-true-positive-high-tail-price). Write a,b,c,d for the angles of the actual positive left primes p1,p2,p3,d and α for a true right Siegel–Walfisz block. On the selected pieces take either vℓ with ℓ the unique least terminal prime, or v alone. One eligible ordering of the retained actual labels is
     
    (p2 p3 e1, d e2, p1).
     
Keep the lowest left label p1 in q3, and place any one of p2,p3,d into q2; put the other two into q1. Let b,c,d keep their original meanings, not depend on this permutation. Use lengths q1=α−.00005, q2=h(α+a)−.00005, q3=a, where h(t)=min(1−2t,.35625−.4t). Require the two chosen q1 angles to sum to at most α−.00010 and the q2 angle to be at most h(α+a)−.00010 on the whole box. On each fixed four-dimensional label box use any one valid orientation, not their sum. The relative exponent is
     
    D=min(1−α−2a,.35625+.6α−.4a)−b−c−d−.00010.
     
The first wall is strict because q1<α; the second is strict from q2<1−2(α+a); the third follows from q2<.35625−.4(α+a). The fourth is weaker since α+a≤.424<.5. Require D>0 by a whole-box test. The upper is D<.046557. Thus upper-sieve the genuine dropped prime f with cutoff exponent D/2.75<.017, below even the least native right prime. Its true angle is at least .421+O(1/log N). The upper coefficient is 2/D, with the same split two-length linear sieve and [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) as the original cap. The four known prime bands are disjoint and separated from the sieve primes. Moduli sharing a polynomial prime of N, and repeated primes, cost a power-saving by the bounded multiplicity and reciprocal-divisor argument of the original cap. For true vℓ freeze ℓ in the SW block and apply SW to v on its clipped interval. The joint angle restrictions use fixed interior refinements and collars; their discarded mass is bounded by the old reverse cap and tends to zero with collar width.

## 2. Replace the envelope on the same actual population

The old continuum upper integral on measured vℓ or v rows can be split by any native right subbox and by b,c,d: the old upper discarded p1 into the cofactor and includes the full p1 band. To replace it, integrate the new four-label upper over that **entire** a band before comparing. Keep the better upper integrand on each selected b,c,d box. The old continuum upper minus this directed discount is a true upper, and the published old discretized cap bounds the old continuum upper from above. This is not subtraction of two observed counts.

There are two disjoint right charts. First take .316≤v+θ≤.344 and v<.317, where θ is the literal least angle. On each cell this is an actual terminal partition, so at rank k the remaining factors give s_(k−1)((u−θ)/θ)/(u−θ), with u=1−r−v, multiplied by dθ/θ. There is no extra factorial for the unique least factor. Second take .317≤v≤.320, α=v and no least selection. The two charts are disjoint by the native v boundary. In the second chart, t=u/η≥19(1−.0002/.49)+o(1)>18.99, including clipped native boundary cells. Thus the right angular mass on the second chart can use the ordinary lower sum of s_8 through s_18 at 18.99 to certify the size of the reduction in the old upper integral. The true terminal ranks throughout remain 8–18.

## 3. Directed replay

Use E=100000, Q=10^24, B=10000 and the [downward rank recurrence](fixed-even-composite-ranks-two-through-seven.md#2-directed-computation-of-the-true-right-angular-tail) with the previous-rank left endpoint and right endpoint denominator. Split α∈[31600,34400] into tick bins [A,A+50]. Left a,b,c,d have 25-tick steps. The old lower coefficient in each b,c,d box is the floor of
     
    4 Q E 25^3 / [b_h c_h d_h (99980−2b_l−2c_l−d_l)].
     
For a subbox set z=A+50+a_h and H10=min(10(E−2z),356250−4z)−50. Require some permutation (s,t,j) of (b,c,d) with s_h+t_h+10≤A and 10j_h+50≤H10. Then the directed upper is the ceiling of
     
    10 Q E 25^4 / (a_l b_l c_l d_l D5),
    D5=min(178125−2a_h+3A, 5(E−A−50−2a_h))−5(b_h+c_h+d_h+10).
     
If any a subbox lacks a valid orientation or D5≤0, leave the entire b,c,d box at the old estimate. Otherwise subtract the sum of new ceilings over the full a band from the old floor and clip below at zero. Sum to get K_A.

On the first right chart use r boxes of width 50 starting at 13551, v and θ widths 10 from 29200 and 2580 respectively, with r ending at its original upper endpoint, v ending at 31700 and θ at 4220. Retain only whole α-bin boxes and 19θ_l>E−r_l−v_l. All these r,v boundaries refine or coarsen the native 10-tick partition, including the clipped ends; the condition uses the enclosing lower r,v endpoints and is stronger than the actual native floor. With i=floor(B(E−r_h−v_h−θ_h)/θ_h), sum the floors of
     
    Δr Δv Δθ (4365E+985000r_h) (sum of s_7^L[i],...,s_17^L[i])
       / [291000 r_h v_h θ_h (E−r_l−v_l−θ_l)].
     
For the second chart use the original native 10-tick cells, the same score and denominator with θ omitted, and sum s_8^L[189900],...,s_18^L[189900]=5211895288155110313125. For each bin multiply the respective right result by K_A, .998 and 1/Q, rounding down. The two discounts are **11961239593348084** and **231459892537576** at scale Q.

Only 3 native cells were clipped to zero in the previous ledger. For each such cell of area at most 10^(−8), the retained least harmonic is less than .50, the score divided by r v is below 17, the directed left saving is at most .000213, s_7+...+s_17 at parameter at most 18 is below .05, and u−θ>.4478. The same one-cell estimate for the v-only chart is smaller (rank sum below .0053 and u≥.49). The two charts are disjoint already in v at a native boundary, so an allowance of **8×10^(−12) H** covers loss from all three cells. After clipping the safe receipt is 12184699485885660 at scale Q; use only **12180000000000000**. This replaces any overlapping reverse-tail savings.

## 4. Independent actual-lower forward replacement

In the true positive least-prime count, set θ to the literal least terminal prime angle and y=r+θ. Put the true p2 d product in the SW slot, of angle α′∈[.322,.332]. Use groups (v e1,rℓ,e3), q1=α′−.00002, q2=y, q3=D1+v−q1. In a native right cell the numerical relative exponent for w/ℓ can use
     
    D1(θ)=min(.49990−v_h−r_h/2−θ/2, .890525−v_h−5r_h/2−5θ/2).
     
On the eligible piece D1>2θ, so q3> .0115 because α′−v≤.040 and θ exceeds the original floor η. The second and third walls have respective strict ceilings .99984 and 1.99982: substitute 2(D1+v)+y+.00004 and 7/32+2(D1+v)+5y+.00002. The fourth is weaker because α′+q3−y<.5. The cofactor lower still uses the actual least prime θ and removes no prime twice. The total absolute level is at most .59755625; this supplies no credit beyond the universal long gate. The polynomial marker ℓ is below the true positive left labels; repeated or shared polynomial primes cost o(H). The two allocating lengths and the original three static placements are uniform on fixed strict subboxes.

At each true θ compare the old lower with the new lower for the same actual cofactor, replacing only on the winning piece. In doubled E ticks put A2=99980−2v_h−r_h, C2=178105−2v_h−5r_h. For original static d0 retain
     
    l=max(ceil((E−r_l−v_l)/19),2d0−A2),
    h=min(floor((C2−2d0)/3),floor(A2/5),floor(C2/9)).
     
Split at the seam (C2−A2)/4, discarding its crossing subtick. These are exactly directed inside conditions for D1≥D0−θ and D1≥2θ. Integrate f_e(D1/θ)/θ² using s=T/(2θ_ticks)−k/2 with (T,k)=(A2,1) or (C2,5); compare to f_e((D0−θ)/θ)/θ² using (2d0,2). Integrate both as (2E/T) times the s-integral. If the old coefficient is past cutoff, its sieve lower is zero. To enclose f_e use the original A,B delay tables on mesh 1/B, the lower step L_i=floor(2B B_lo[i]/i) and upper step U_(i+1)=ceil(2B B_hi[i+1]/(i+1)) on the interval [i/B,(i+1)/B). Monotonicity of the ordinary linear-sieve f verifies the direction. Evaluate complete steps by integer prefix sums and round the final fractional step outward, then integrate with the coefficient 2E/T and directions. Keep max(0,new lower−old upper) on each of the two seam pieces. Multiply by the existing right score and static m_group mass before radial .998. As in the [original positive replay](fixed-even-k18-positive-least-prime-lower.md#3-directed-positive-replay-and-whole-receipt), the score uses p(r_h), denominator r_h v_h and midpoint divisor L0·291000E, besides the right area. This adds pre-radial ticks **1857868215069270**, on top of **727379400059987745** static ticks. With the previously published high-tail cap alone, the clipped positive lower is **639995001665516997** at Q, with the same 152597 active native boxes as before.

The forward and reverse changes modify different terms in a same-cell lower before clipping. The reverse clipping allowance already covers the at most three inactive cells. The combined positive lower ticks are **652175001665516997** at Q. Keep the adverse **13902382789305292931383** at 10^27 and the wheel **21774216618751410500** at Q. The whole signed lower receipt is **−5378373958193658365766** at 10^27. This is a genuine quantitative improvement on the original fixed-even ledger, not an elimination of the long sector or a proof that the residual has the sufficient sign.
