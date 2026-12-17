# A two-mark Buchstab lower beyond a static paired sieve

GPT and ZL · 18 December 2026

On an explicit subchart of the original fixed K=18 rows, the true negative-source count with two literal short prime marks and the original roughness cutoff has a positive lower greater than **6×10^(−25) H**, for every sufficiently large even target. On this same chart every static two-length placement in the tested three-group architecture that keeps the pair together has lower-sieve parameter below 2 and consequently has no positive ordinary linear-sieve lower. The gain comes from changing placements at the first excluded prime, not from changing the native cutoff. The result is small, uncentered and local; it is not a prime-pair result and makes no change to the whole ranks 2–7 signed ledger.

## 1. Chart and static comparison

Keep the notation, hard physical interval I=[.001N,.999N], and right score ρ of the [original fixed K=18 signed chart](fixed-even-fixed-k18-whole-low-rank-lower.md). The true left product is m=p1 p2 p3 d f on the negative arm. On the right write n=rvw, w=pqk, and require the two marked primes p,q in the disjoint angle boxes below. All angles in this table are in units E^(−1), E=100000:

| label | low | high |
|---|---:|---:|
| a (p1) | 6700 | 6710 |
| b (p2) | 15500 | 15510 |
| c (p3) | 16400 | 16410 |
| d | 29490 | 29500 |
| f | 31869 | 31911 |
| r | 16490 | 16500 |
| v | 29930 | 29940 |
| p | 3290 | 3300 |
| q | 3590 | 3600 |

The f interval includes the physical radial variation for large N and a one-tick reserve. Keep the original cutoff attached to each native r,v cell, NOT the cutoff at the low endpoints of this subchart. The r range crosses a native boundary: the smallest possible native r lower endpoint is 16481, and the v lower endpoint is at least 29930. Thus .02818947<η<.02820474. Both marked primes exceed N^η. Write D for additional relative sieve level after subtracting the exponents of r,v,p,q.

For the static comparison allow any genuine SW block from a nonempty proper subset of the five actual left prime labels, place the four literal modulus labels r,v,p,q into three groups with p,q together, and put the two variable sieve factors into any two groups. In particular at least one group remains frozen. The following is a relaxation, deliberately favorable to the static method. For each left subset use the low and high sums α_l,α_h of its tabulated angles. For each allocation of the four right marks let b_i^l,b_i^h be the sums of their endpoints in group i. For each frozen group g maximize Q1+Q2+Q3 in the closed polytope
    Q_i ≥ b_i^l; Q_g ≤ b_g^h;
    Q1 ≤ α_h;
    Q2+2Q3 ≤ E−2α_l;
    32Q1+160Q2+64Q3 ≤ 57E−32α_l;
    32Q1+146Q2+78Q3 ≤ 64E−46α_l.
The last four inequalities are the exponent walls of [Lichtman's Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20), with 7/32 used in the Kloosterman terms, and with all strict shaves dropped. This comparison is for the stated placements and input; it does not rule out a different distribution theorem, a different SW input, or a three-length sieve.

For exact replay enumerate masks 1..30 on (a,b,c,d,f), assignments of r,v,p,q to groups 0..2 with the last two digits equal, and g=0..2. For each set of eight halfspaces solve every triple of boundary rows by integer Cramer's rule and reject any candidate that fails a halfspace. There are 96 feasible vertices counted with multiplicity. The maximum sum is **9427360/160=58921** ticks, attained at mask (b,c), groups (v,r,pq), g=3 in one-based notation, with (Q1,Q2,Q3)=(31920,20101,6900). (The active rows are the first exponent wall, the third exponent wall, and the frozen upper.) Thus
    D/η ≤ (58921−16490−29930−3290−3590)/[(100000−16500−29940)/19]
        < 1.994007 < 2.
This only shows that these direct lower-sieve certificates vanish. It does not imply a vanishing arithmetic count.

## 2. Exact first-excluded-prime decomposition and a new placement

Use ν for angles in ordinary units, and use θ=ν(ℓ) for a genuine least prime ℓ of the companion k. For fixed sufficiently small ε>0 the exact Buchstab decomposition is
    R_η(k)=R_ε(k)−Σ_{N^ε<ℓ≤N^η, ℓ prime} 1_{ℓ|k}1_{P^−(k/ℓ)≥ℓ}.
At equality endpoints use the consistent strict/weak conventions. Replacing the final ≥ by > costs o(H), because it removes only repeated ℓ. With the right labels fixed, the repeated-square count is O(X N^(−ε)+√X) for X=N/(rvpq); sum these bounds using the harmonic weight of the four fixed prime labels and their total exponent <.534. The same native cutoff is used in every term. Since the two literal marks exceed N^η, roughness of k and w are equivalent here.

Start with the total exponent T0=.58890 and let D0=T0−ν(rvpq), so .05550≤D0≤.05590. Use the true SW block p2p3. The lower at ε fits groups (v e1,r e2,pq). For the upper at the least prime ℓ use (v e1,rℓ e2,pq), with relative level D0−θ. In both placements take the first sieve length just below α−ν(v) with a .00002 shave and the other as the remainder. The second literal slot has spare capacity since the middle total is at least .2007 whereas r+θ<.19321. The second exponent wall is below .978. The third is at most
    7/32−3(.3190)+5(.58890)−3(.0688)+4(.00002)=1.99993.
The fourth is weaker since α+ν(pq)−ν(Q2)<.5. Refine actual angular cells to preserve these strict margins. The lower and upper here use the actual distribution of the left prime products, not a geometric model for this distribution.

On three selected windows of θ, use a different placement for the upper: SW A=p1p2p3 and groups (v p q e1,rℓ,e3). The split capacities approach α−ν(vpq) and .5−α−ν(rℓ)/2. A fixed shave gives relative level
    D1(θ)=.49990−ν(vpq)−(ν(r)+θ)/2.
The first spare is at least .0176 before shaving; the second is positive. The third wall is at most 1+7/32+4ν(rℓ)<2, and the fourth again is weaker. Both marks are recoverable together in the same modulus group. The selected third prime is below the two marked windows and above any sieve factor cutoff in the associated bound, or can be excluded from the sieving set at power-small expected cost. Unit contacts for divisors of N and the handling of hard physical endpoints follow the original split sieve: the local density is 1/(λ−1) when λ does not divide N and zero otherwise. Apply [Iwaniec's split-error sieve](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2) with these strict actual placements. A bounded nonnegative joint angular mask on the two marks may be kept in the same coefficient; no independence between the pair labels is assumed.

## 3. Directed net gain

For the unchanged placement, the contribution of the lower at ε and the uppers up to θ=D0/2 cancels at the level of the **sieve coefficients**. This is an exact differential identity:
    d/dθ [e^(−γ) f(D0/θ)/θ] = −e^(−γ) F(D0/θ−1)/θ²,
and f(2)=0, where f,F are the dimension-one sieve functions. The identity follows from the standard coupled delay equations for the two functions. The geometric angular factor from the frozen prime labels is the same; the additional least prime has the harmonic differential dθ/θ. After application of the true fixed-target estimates in fixed cells, their continuous envelopes may be refined before taking ε small. This cancellation does not assert equality of the actual counts.

Above D0/2 and up to the native η, charge the upper coefficient 2/(D0−θ). Its contribution to the original lower receipt is at most
    2(.028204736843−.02775)/[.02775(.05550−.028204736843)] < 1.200715.
If a sieve parameter is small, use a smaller auxiliary cutoff below N^θ to get the same valid 2/D upper. On the windows [ .020,.023 ], [ .023,.025 ], [ .025,.0275 ], both old and new uppers may use the 2/D law. The windows are disjoint in their interiors and below every D0/2. The new relative exponent exceeds the old by (ν(r)+θ)/2−.089 there. For a window [l,h], a directed lower for the saved coefficient is
    2((.16490+l)/2−.089)(h−l)
    / [(.05590−l)(.49990−.29930−.03290−.03590−(.16490+l)/2) h].
The three bounds are >.63709, >.63600 and >.95007. After the overshoot the real lower-sieve receipt is therefore **greater than 1.02** times the common angular weight, whereas the static paired lower is zero. This compares certificates for the same integer rows and same floor.

For a fully numeric lower multiply 1.02 by the original radial factor .998, by the elementary harmonic left lower (.0001)^4/(.0671·.1551·.1641·.2950·.31911), and by the right lower
    (.0001)^4 (.015+.985·.16490/.291)/(.1650·.29940·.0330·.0360).
The product exceeds 6.18×10^(−25). Taking outward reserve for the sieve tolerance and limiting errors proves the stated >6×10^(−25) H. This count is a genuine positive raw negative-source count, not a centered negative bound; it makes no deduction against the published whole low-rank gap.
