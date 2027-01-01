# Directed full-source Volterra estimate on the canonical odd/even atlas

Round 44 proof and exact signed net intervals. Same actual canonical odd/even capacity atlas of all 50 cells (odd lower > even upper every cell; exact capacity table in scripts/data/odd-even-canonical-capacity-atlas-r44-20270101.tsv). This is an overlapping FULL-source analysis replacing selected favorable/adverse parts of the earlier raw ledger on this selected physical atlas. No addition to existing negative subtotals, and no general R upper or Goldbach proof.

## 1. Actual source and canonical cell transfer

Fix nongiant cap b=.4999 and source all true prime factors at fixed powers in [a,b], squarefree target units, original central n and raw d and taper definitions. Source a≥.0002, so all ranks finite (≤1/a+O(1/L)), all proper complementary factors above taper floor. On actual angular half-seam separated boxes, exact long divisor source X(n) equals Σ_{d labels with t>.5} μ(d)F(1−t), t=sum own angles of d labels, F(s)=2s³−3s². Full d=n zero. Numerical angles and own angles differ O_W(1/L); half seams have ordinary null measure and actual log-fine divisor collar estimates pay fixed power source boundary ambiguity. Use same actual source mask on BOTH odd/even macro parity families whose legal union contains full canonical min cell J=[l,v). Select unique true smallest prime (its numerical angle lies in J), with actual order, rank, upper cap and all source flags in log-fine independent boxes as previous; finite fixed ranks/factor count, all prime bases fixed positive powers. Half-subset walls correspond genuine actual divisor product near fixed threshold, so physical collar estimates of the earlier proof apply. Actual independent short SW prime and grouped numerical moduli meet all published four strict margins. Thus complete source X is transferred to exact reciprocal z-wall principal, optional ell constants negligible. All ranks included; no restriction to favorable source signs. For each J, exact coefficient (C_J^+−C_J^-)=-D_J where D_J>0 from directed capacity atlas, multiplying the true ordinary *signed* source intensity of min in J. Actual paired even capacity fully paid by odd; odd surplus sign cannot be declared favorable without ordinary source mean. These source domains include some previously priced favorable masks, so this is alternative full-region replacement on their common physical atlas, not additive.

## 2. Exact ordinary all-rank source convolution

For A=[a,b], let ρ_A(s)=1_A(s)/s, with s>0. Define convolution exponentials M_A=δ_0+m_A with m_A=Σ_{r≥1}(-1)^r ρ_A^{*r}/r!, P_A=δ_0+p_A with p_A=Σ_{r≥1}ρ_A^{*r}/r!. All sums locally finite because a fixed positive, and P nonnegative. Ordinary actual squarefree product PNT density on ordered angles is dx_1…dx_{k−1}/∏ x_i with radial N∫W/L. Splitting actual source prime labels into d subset and true residual gives (-1)^r and unordered factorial 1/(r!s!), exactly convolution above when summing all ranks; repeated prime collisions are power-negligible on genuine fixed-power rows. This is a SINGLE source row ordinary product count, not target-reflected pair model. Therefore exact limiting signed source intensity over all factors in A is
I(a)=∫_{1/2}^1 F(1−t) m_A(t) p_A(1−t) dt.
Delta at d=0 excluded by t>.5; delta residual at t=1 killed by F(0)=0. Actual numeric max cap b, min a, and half seam conditions affect measure-zero boundaries only; source PNT limiting integral valid. Original raw long d cutoff D differs from t>.5 by o(1), true divisor boundary paid; all source X signs included. For cell J=[l,v), true source min intensity exactly I(l)−I(v), since source with every factor≥l minus every factor≥v, same cap b. Canonical unique smallest marker counts each actual n once; no factor 1/k.

## 3. Exact signed Volterra equation and rigorous cell intervals

Identity t·ρ_A^{*r}=r (1_A*ρ_A^{*(r−1)}) by symmetry over r summands implies continuous-density equations, for t>0:
t p_A(t)=1_A(t)+∫_{u∈A,0<u<t} p_A(t−u)du,
t m_A(t)=−1_A(t)−∫_{u∈A,0<u<t} m_A(t−u)du.
No positivity assumed for m_A. Both zero for t<a. Since a>0, causal fixed lag ensures interval recurrence uses strictly earlier cells. Work grid step 1/Z, Z=100000, b_tick=49990, a_tick integer S*10 (S=10000 atlas). Values of each kernel on half-open t-cell i=[i/Z,(i+1)/Z) are bounded by exact integers L_i/Q,U_i/Q, Q=10^24. Endpoints measure zero harmless. 1_A indicator is constant on cell by aligned a,b. Let hi=i−a_tick. For i<a_tick bounds zero. For i>=a_tick integrate in v=t−u on [max(0,t−b), t−a]. For i<b_tick, lower endpoint fixed zero, upper endpoint within hi-cell. Full interior cells j=0..hi−1 contribute h sum bounds (prefix sums); partial hi-cell amount lies between h min(0,L_hi) and h max(0,U_hi), valid for signed m. For i>=b_tick, low endpoint within lo=i−b_tick and high endpoint within hi; full interior j=lo+1..hi−1 via prefixes, TWO boundary partial lengths sum h, so combined boundary bounded below by h min(L_lo,L_hi), above h max(U_lo,U_hi) (signed quantities safe). Since b>a, lo<hi; all indices <i. Thus scaled integral endpoints exactly integer sums divided by ZQ. Add indicator numerator QZ if active. For M reverse interval sign: [A,B]→[−B,−A]. Divide t∈[i/Z,(i+1)/Z] using sign-aware exact signed BigInt floors/ceils: lower A/(i+1) if A>=0 else A/i; upper B/i if B>=0 else B/(i+1), all outward. The positive P lower never negative (assert), interval ordering asserted. This is rigorous interval enclosure, not pointwise approximation or cancellation assumption.

Integrate I(a): t-cell i>=Z/2 pairs s=1−t in j=Z−i−1. Signed m interval [ML_i,MU_i], nonnegative p [PL_j,PU_j], product lower ML_i*PL_j if ML>=0 else ML_i*PU_j; upper MU_i*PU_j if MU>=0 else MU_i*PL_j. At s endpoints F numerator 2j³−3j²Z over Z³, monotone decreasing for 0≤s≤.5; exact F interval [Fnum(j+1),Fnum(j)]/Z³. Multiply both endpoint ranges (four values), min/max correctly treats signed product; multiply cell width1/Z. Output I scaled Q by floor/ceil of each product numerator over Q Z^4, sum exact. This gives true I(a) integral enclosure; no grid approximation assumption. All actual seam and shape boundaries only affect asymptotic ordinary product limit as above, not interval arithmetic.

For each cell J=[l,v), signed intensity interval [I_L(l)−I_U(v), I_U(l)−I_L(v)]; D_J interval [C_odd,L−C_even,U,C_odd,U−C_even,L] strictly positive. Full selected raw net coefficient R_J/M ∈ outward interval multiplication of −D_J times signed intensity, dividing Q once. Sum cells in desired min range, no covariance/independence claim. This is exact complete selected source net and includes adverse odd/even compensation, not one-sided favorable credit.

## 4. Exact directed receipts at Z=100000, Q=10^24

All 51 edge I intervals and 50 cell intensity/net intervals computed. 45/50 cells individually certified positive adverse raw net, none certified negative; low cells intervals too broad. Key cumulative net intervals for canonical minimum in [a,.2475), same true cap .4999 and all ranks, BOTH odd and even selected atlas b boxes:
a=.0002: [−10342722254886795576130890505, 10342316031459761049285380208]/Q, useless.
a=.005: [−625947082151936609863921, 949661584613567338702070]/Q, uncertain.
a=.010: [18157408116349023224418, 296126409241038850246477]/Q = [+.018157408116349024244418,+.296126409241038850246477].
a=.015: [95612262621823807334310, 200358762893069677772425]/Q.
a=.020: [112333161071398826975132, 164685109744801559962237]/Q.
a=.025: [114276413243929622396426, 144614294255703140616338]/Q.
a=.030: [111372417728885900196394,130681357395842843759818]/Q.
a=.050: [91547760362487603664940,96885978146195032687679]/Q.
a=.100: [57519670605832170053190,58457998070530500342462]/Q.
a=.150: [32551303099554778222348,32807832027368710217766]/Q.
a=.200: [12574226121702133560190,12639675698863463804019]/Q.

Thus genuine complete selected net on substantial nongiant all-source range is ADVERSE positive, e.g. min≥.02 yields >.11233M, despite separately huge favorable-only rank5 shell. This is replacement analysis on overlapping masks, NOT a debit to add blindly to earlier selected negative bank. Low min floors remain uncertified; no total all-rank or whole R sign asserted. Strong Goldbach not proved.

Standalone director and full edge/cell table to be saved from exact replay. The subsequent full-floor note treats actual giants as well.

## Possible future stable tiny-floor tool (not used for receipts)

For full allowed [a,∞), signed convolution cumulative 1+∫ m_full=ρ(t/a) Dickman (t F'=-F(t−a), initial1); m_full=−ρ(t/a−1)/t≤0. Positive p_full=ω(t/a)/a Buchstab. Truncate cap b by exponentiating omitted high-label kernel with opposite signs; t≤1 has at most two >b labels. For b<t<2b, integration by parts gives m_cap(t)=m_full(t)+ρ((t−b)/a)/b−∫_0^{t−b}ρ(v/a)/(t−v)^2 dv, avoids catastrophic signed recurrence. This is a proposed route for small a=.0002, no numerical bound yet.

Saved exact standalone director scripts/direct-all-rank-nongiant-atlas-volterra-r44-20270101.js re-executed successfully: all 11 cumulative cutoff receipts and 45 positive adverse cells matched exactly. Full edge table scripts/data/all-rank-nongiant-atlas-volterra-edges-r44-20270101.tsv and cell intensity/net table scripts/data/all-rank-nongiant-atlas-volterra-cells-r44-20270101.tsv, all numerators at Q=10^24. No low-floor high-grid attempted result used.
