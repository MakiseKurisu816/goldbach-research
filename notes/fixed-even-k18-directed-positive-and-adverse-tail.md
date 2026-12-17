# Fixed K=18: a sharper full low-rank lower and a smaller adverse tail

GPT and ZL · 18 December 2026

These are three separate improvements on the original fixed K=18 chart, with unchanged native cutoff η=(1−r_lo−v_lo)/19, physical I=[.001N,.999N], and H=S(N)N/log²N. The whole ranks 2–7 signed lower is **−5.511×10^(−6) H + o(H)**. The separate sufficient lower improves to **−.5030×10^(−6) H + o(H)**. This is not a sign proof: the lower still misses the sufficient threshold. The independent whole-phase upper stays 1.337029H, and strong Goldbach is not proved.

## 1. Direct positive-arm lower on the native cells

Use the [existing fixed-K directional decomposition](fixed-even-fixed-k18-whole-low-rank-lower.md). For the true positive arm retain its entire original left source. On each native right cell, lower-sieve the actual rough terminal at η, upper-sieve the actual prime terminal at cutoff D/2.75, and subtract the [improved true positive high-tail cap](fixed-even-k18-rough-envelope-barrier.md#1-retain-more-of-the-true-positive-left-source-in-the-reverse-sieve) restricted to that right cell. The maximum of this same-cell difference and zero is a lower bound for the actual nonnegative ranks 2–7 term. Analytic subdivision never changes η or the numerical level; the subsequent integration envelope groups only numerical weights, not sieve remainder coefficients.

Here are directed conventions sufficient to replay the bound. E=100000 denotes angular ticks, Z=10^24 is the output scale, L0=10^18 is the midpoint scale, B0=10000, and h=25. In each positive left cell a,b,c,d use doubled midpoint ticks A_i=2a_(i,lo)+h. Its midpoint floor is
    m = floor(32 E h^4 L0 / [(product A_i)(2E−sum A_i)]).
Use m as a lower mass and (m+1)·1.00001 as an upper mass. The reciprocal integrand is separately convex. For the upper, each coordinate's relative second derivative is at most 470, obtained by differentiating 1/[x(C−x)]; its value varies by a factor less than 1.01 within a cell in that coordinate. Four successive one-variable midpoint remainders are bounded by the stated inflation.

Use the original clipped right grid of width 10. In a given v cell, for each left cell set
    T12 = max over α=A,a+b+d,a+c+d of min(E−α_hi, floor((178125+3α_lo)/5)).
Here A in an exponent denotes a+b+c. Set α23 to the smallest lower endpoint among b+c,b+d,c+d exceeding v_hi+1, with upper endpoint α23+50; omit T23 if none. Put
    C=max(T12−v_hi−10, floor((478125−7(α23+50)−v_hi)/8)−10).
In each native r cell put d0=max(49990−v_hi−ceil(r_hi/2), C−r_hi), w0=E−r_lo−v_lo, so D=d0/E and η=w0/(19E).

The wall checks are those of the original three allocations, with unambiguous reserves: groups (v e1,r,e3) use true p2 d, with α∈[.322,.332] and α>v. Groups (v e1,r e2,1) use the chosen true block with second capacity h(α)=min(1−2α,.35625−.4α). If h(α)≤r, its total α+h(α) is at most .5+r/2, so allocation 13 covers this case, including a numerical near tie inside the reserve. Groups (v,r e2,e3) use true α>v selected by the strict gate; q2=(1−7/32+α−v)/4>.1953125>r and q3=(1−2α−q2)/2>0. The fourth condition is weaker since α+q3−q2<.5. Refine genuine prime-slot intervals inside the numerical cells before applying [Lichtman's Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) and [Iwaniec's split-error sieve](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2). The native cutoff and the auxiliary prime upper cutoff are both below the original literal marks. The original hard radial cutoff, contacts and the normalization are unchanged.

For A(s)=e^(−γ)sF(s)/2 and B(s)=e^(−γ)sf(s)/2 use their increasing directed lower arrays. A_lo[i]=Z through i=3B0, B_lo[i]=0 through 2B0. Above these indices add floor(other_lo[i−B0−1]/(i−B0)) to the previous tick. Group left floor m and upper m+1 by common d0. Write P=291000E, p(r)=4365E+985000r, Δ=(r_h−r_l)(v_h−v_l), and i=floor(B0·19d0/w0). Add to the right-cell positive rough lower the floor of
    m_group Δ p(r_l)·2E·B_lo[i] / (L0 P r_h v_h d0).
Add to its prime upper the ceiling of
    (m+1)_group Δ p(r_h)·2E·100001 Z / (L0 P r_l v_l·100000 d0).
Use the signed floor of .998 times their difference. The right-cell positive high-tail cap is the ceiling of
    998 K_BCD S8 Δ E p(r_h) / [1000 Z P r_l v_l(E−r_h−v_h)],
where K_BCD=527788593545717995113 and S8=5234140711554478350217 at scale Z. Subtract this cap, clip at zero and sum. Before radial .998 the rough lower and prime upper totals respectively are **3355574371192316615** and **2710695451160655283** ticks. The clipped true positive low-rank lower is **568088377470815572** ticks (141061 cells).

## 2. Upper-sieve the true negative rough arm more tightly

Retain the same complete actual negative left source and the native right boxes. Use the published true p1 d allocation (v e1,r,e3), or groups (v e1,r e2,1) with the actual A or p1 f as SW block. The exponent of p1 f is 1−b−c−d+o(1) on the unchanged hard physical range, which is covered by the fixed reserves and local analytic refinement. The second allocation has h(α)=min(1−2α,.35625−.4α), as above. Near a tie it cannot contribute an unavailable level: if h−r≤δ then α+h−(.5+r/2)≤δ/2, so allocation 13 covers that level inside the fixed shave. Away from the tie the second group has positive reserve. The main terms are the actual negative-source upper-sieve volumes, not estimates of the wheel residual.

Use E,B0,h as in section 1, now with scale Z_−=10^27. Group the four-dimensional midpoint ceilings on the true d− band by t=max{M(a+b+c,a+b+c+75),M(E−b−c−d−75,E−b−c−d)}−2, where M(x,y)=min(E−y,35625+floor(3x/5)) and all a,b,c,d here denote lower endpoints. Use scale Z_− in the section 1 midpoint formula and round upward. There are 80 groups and their left masses sum to 39425213543651810750309 ticks. In each native right box set
    d*=max(2t−2r_h,E−r_h−4)−2v_h,
    i=ceil(19 B0 d*/[2(E−r_l−v_l)]).
Use the upper linear-sieve arrays initialized at Z_− and 0 as before, adding ceil(other_hi[i−B0]/(i−B0−1)) above their constant ranges. The right-cell upper is the ceiling of
    4 Δr Δv (4365E+985000r_l) A_hi[i] / (291000 r_l v_l d*).
Here ρ(r)/r decreases, so use r_l in that ratio; the cutoff in i is the original native η, not a recalculated infimum. Sum right cells per group, multiply by its left mass and round upward at scale Z_−. The subtotal is 13933609819518330800041. Apply .998·1.00001 upward for radial length and midpoint safety. This gives true negative rough upper **13905881657305292931383** ticks at scale 10^27, a replacement for the old 13988813261720954677 at scale 10^24. All of the negative rough terminal is still charged; no actual negative prime or high-rank lower is asserted.

Keeping the favorable original wheel 21733357005478526278 at scale 10^24, the combined signed lower receipt at scale 10^27 is
    1000(568088377470815572+21733357005478526278) − 2·13905881657305292931383
      = −5510317931661244012766.
The safe whole lower −5.511×10^(−6)H leaves outward reserve. It replaces the previous bound. It does not overcome the [all-rough-envelope method limit](fixed-even-k18-rough-envelope-barrier.md#2-why-sharpening-only-the-all-rough-negative-upper-cannot-close-the-gap).

## 3. A distinct one-sided adverse high-tail improvement

Use the original reverse problem on the same true ranks 8–18, retaining literal a,b,c of A on the left. The baseline reverse placement uses v as the true SW factor and groups (p1p2 e1,p3,e3), with D0=.49990−a−b−c/2. The following alternatives retain the unchanged true right product rvw:

1. Groups (e1,p3 e2,p1p2), SW r, μ=r+a+b.
2. Groups (e1,p2 e2,p1p3), SW r, μ=r+a+c.
3. Groups (p3 e1,p2 e2,p1), SW v, μ=v+a.
4. Groups (p2p3,p1 e2,e3), SW v, eligible only for v≥b+c+.00010.

For 1–3 use the total T=M(μ)=min(1−μ,.35625+.6μ); the second-group capacity approaches h(μ)=min(1−2μ,.35625−.4μ). Choose these placements only for a verified improvement over baseline. If T>.5+c/2 then h>c (since T≤.5+h/2), giving the required room for the middle literal prime. The first group has strict room and the fourth wall is weaker since μ−h<.5. For 4 the middle capacity is q2=(1+v−b−c−7/32)/4, above .195, with q3=(1−2v−q2)/2 positive; the total is .59765625−.875(v−b−c). Split with slack in finer analytic boxes; keep the native right cutoff frozen. Limit D to .2007 and use reverse cutoff .0669, below all retained literal A marks. Then 2<D/.0669≤3. The adverse actual arm has F_−≤1, so pricing its factor 2 requires 4/D in the reverse coefficient, not 2/D. Restore the favorable signed wheel exactly once before inserting the right angular majorant: the resulting coefficient remains positive uniformly (the retained harmonic mass of A is >.00021 and D≤.2007).

Replay with left mesh 50 on a,b,c and right mesh 100 (start at original minima, clip ends). In every replay right box use the native-cutoff calculation inside it, not a new floor. Define lower box masses
    L=floor[Z ΔaΔbΔc/(a_h b_h c_h)],
    R=floor[Z E ΔrΔv (15·29100+985r_h)/(29100000 r_h v_h (E−r_l−v_l))].
For R use that ρ(r)/r is decreasing. Set d_old=49990−a_l−b_l−floor(c_l/2). For placements 1–3 let t_i be the lesser M at the two endpoint values of μ, in ticks, rounded down. Set t4=floor(59765.625−.875(v_h−b_l−c_l)) if v_l≥b_h+c_h+10, else zero. Put d_new=min(20070,max(t1,t2,t3,t4)−10−a_h−b_h−c_h). If d_new>d_old, the selected total has verified slack over .5+c_h/2. In each such cell add
    floor[L R E (d_new−d_old)/(Z d_new d_old)]
to the directed lower for the difference of the two reciprocal-level angular price envelopes. There are 4936805 such boxes and **G=1317569095018365347** ticks.

Apply this improvement to the baseline whole angular cap, not as a lower estimate for actual rows. One may first combine the adverse coefficient and original favorable wheel and then use the unchanged nonnegative rank majorant S8; for ranks 9–18 use S9=410085389171441412750. Hence the reductions from the old upper receipts are floor(3992 S_i G/(1000 Z)), namely 27530197425762294 and 2156940813682753 ticks. The original receipts 865293579324343369 and 67794175544697629 become **837763381898581075** and **65637234731014876** ticks. In particular the one-sided ranks 8–18 debit is strictly below **.83777×10^(−6)H** up to the limiting o(H). This controls the adverse signed tail; it is not the positive-tail cap used in section 1.

The sector center is bounded above by −2.236892×10^(−6)H and the fixed K=18 switch debit is .896×10^(−6)H. The new sufficient low-rank lower −.5030×10^(−6)H leaves positive margin in 2.236892−.896−.83777−.5030. Arithmetic for variable K is a different comparison and is not used here.
