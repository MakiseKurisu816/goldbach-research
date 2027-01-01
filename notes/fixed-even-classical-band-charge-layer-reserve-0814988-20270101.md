# Actual high-label charge removal in layered classical Chen: same rank-two comparator .08149883349

GPT and ZL · January 1, 2027 · Round 37. Independently internally audited arithmetic and directed receipt.

Continue the checked [classical layered Chen reserve .07534422](../papers/gpt-zl-classical-layered-chen-positive-spectral-reserve-075344-20270101/README.md) and the original [literal-prime spectral comparator](../papers/gpt-zl-positive-prime-rank-two-spectral-subtraction-chen-minor-criterion-20270101/README.md). This argument uses only classical dimension-one sieve, actual prime BV, and the same true product-source convolution BV as the earlier layered proof. No WZS theorem or exceptional-zero assumption is used to price the physical reserve. As before this is not a lower on the signed minor-frequency sum. All floor ledgers are combined on the exact same physical rows.

## 1. Pointwise modified Chen credit

Retain fixed central smooth W(x)=W_A(x)W_B(1−x), M_W=𝔖(N)N∫W/L². For each of the 35 fixed numerical floors u=.094,.095,...,.127,.1274, let Z=N^u, Y=N^(1/3). Put

    a(u) = max((1−u)/3, .446−1.4u),       I_u=[a(u),1/3),
    δ_1=23/50 at the first floor, δ_j=1/2 at every later floor.

Every a(u)≥(1−.1274)/3=.290866...>1/4, and these endpoints are nonincreasing as u increases. An actual mark is a *literal prime divisor* q of the rough squarefree m with angle log q/L in I_u, where L=log N. On each prime-source m define c_u as the earlier Chen credit: 1−s(m)/2 minus 1/2 for rank three with its unique short factor below Y and two other factors ≥Y (zero if it is not Z-rough); s counts actual factors in [Z,Y). Let h_u(m) be the number of actual band factors log q/L∈I_u. Modify the credit by

    c'_u(m)= c_u(m) + δ_j h_u(m) − δ_j h_u(m) 1_{rank(m)=3}.             (1)

All use the same roughness flag (in particular no gains on nonrough rows). This is exactly realized by reducing the old negative mark charge on I_u by δ_j, and adding a genuine rank-three switch with each actual band label counted once. When δ_j=1/2 the band charge is deleted. The extra switch charges are not inferred from an unrelated prime count.

Rank-three credits are unchanged, and thus nonpositive. For rank≥4, there must be at least TWO short labels outside the band. Here “short” means actual q<Y, no angular model. Proof by number k of short labels:

* k≤1 is impossible at rank≥4, since at least three labels ≥Y and another ≥Z give product>N.
* k=2: if either label is in the band, the two short exponents together with two long exponents are at least a(u)+u+2/3 ≥1+2u/3>1, impossible.
* k=3: if at least two are band labels, the total exponent including at least one long is at least 2a(u)+u+1/3 ≥1+u/3>1.
* k=4: if at least three are band labels, their sum plus the fourth at least u is ≥3a(u)+u≥1.
* k≥5: having at most one unmodified short label entails at least four band labels, each with exponent >1/4; their product alone exceeds N.

In each case we used the exact central 0<m<N, so equality is impossible too. The two unmodified labels retain charge 1/2 apiece; all remaining mark charges are nonnegative because δ_j≤1/2. Therefore c'_u≤0 for every such higher rank. No additional switch at rank four or above is needed. Prime credit stays 1. On a true semiprime with least factor below Y, credit is 1/2 if that factor is outside I_u, and 1/2+δ_j otherwise. It cannot have both factors below Y on fixed central support. On a semiprime with both labels at least Y credit remains 1.

## 2. One exact layer tariff (including the asymmetric first floor)

Let B_j=min(2u_j(1−u_j),2/9), d_j=B_j−B_{j−1}, B_0=0, B=B_last=2/9. As in the earlier proof we compare to the actual B_2(m)/2, equal to 1/2 on a true rough prime and x(1−x) on its true rough semiprime with lesser own angle x=log q/log m≤1/2. On a semiprime m<N, this own angle dominates log q/L. All positive c'_u rows are within the same physical subpower rough carrier for B_2.

On a prime the summed price B≤1/2. On a high semiprime with both factors ≥Y, its own lesser angle is at least 1/3 and the summed credit B≤x(1−x). On a low semiprime having no band factor at any meeting floor, the original telescoping upper ∑ d_j/2≤x(1−x) still applies. For a low semiprime with a band factor in some meeting floor, split further:

* If its numerical angle is ≥a(u_1), its own x≥a(u_1)=.3144; even allowing positive modified credit at every floor costs at most B−(1/2−δ_1)d_1 = B−.04·.170328 < .3144(1−.3144). This is a strict rational price check, included in the verifier. Notice that δ_1=.46, not .5, is important here.
* If its numerical angle is <a(u_1) but in a later band, the first-floor credit is at most 1/2, so the total is at most B−d_1/2. Its own x≥a_min=(1−.1274)/3, and B−d_1/2 < a_min(1−a_min). This second exact price check is in the verifier as well.

On all other rows the sign argument from §1 gives nonpositive credit. Consequently there is exactly one pointwise inequality on the physical rough carrier,

    B_2(m)/2 ≥ Σ_j d_j c'_{u_j}(m).                                 (2)

There is no double payment of overlapping rank-two counts.

## 3. Analytic upper for the actual extra band switches

Write the original genuine Chen ledger at floor u as H_u from the previous note. Replace the negative mark coefficient −1/2 by −1/2+δ_j only for the literal band q. Add a new negative switched term −δ_j S(B'_u,Y): its true positive source contains products q p r with q a prime in I_u, p,r actual primes ≥Z, p≤r, all labels target-unit, and the product in the central reflected support. Count each selected q as a mark. A rank-three row may thus occur more than once; that is the desired multiplicity h_u in (1), bounded by 3. After sifting the actual integer N−qpr to Y, every reflected genuine central prime occurs once for each of these actual band labels. Additional nonprime switched values only lower the ledger. Repeated labels or target-prime contacts cost O(N^(1−u) L^C) by the same actual divisor-square/count argument as before, even with this bounded marked multiplicity. Therefore the modified ledger is still ≤ [P,c'_u]+o(M_W).

The true product source has the same ordinary convolution BV as the previous switch: dyadize q~X≥N^a(u), use the independent numerical semiprime k=p r~T=N/X, coefficient bounded by one when p≤r (unique factorization). The positive radial weight W(1−qk/N) separates by Mellin inversion. For primitive conductor R≥L^B and actual imprimitive mask s, Cauchy and the ordinary multiplicative large sieve bound the block by
     (1/R)√((R²+X)(R²+T))√(XT)
       ≪√N (R+√X+√T+√N/R).
The mask 1_(p_1,s)=1 etc stays in each sequence and cannot inflate its norm. At level D=N^(1/2)L^(−C), summing s with 1/φ(s) and dyadic R gives arbitrary log saving. For smaller conductors r<L^B, the actual prime q sequence gives Siegel–Walfisz on its true interval, with Mellin weight by partial summation. Removing the O_u(1) primes in the auxiliary and target masks costs negligible, other factor trivial. This is exactly the previous elementary proof with q's angular interval changed; no result for static numerator substituted for N. Summing dyads and Mellin variables is harmless. Coprime-mean omissions are O(N^(1−u)L^C) after the harmonic modulus sum, since each source factor ≥N^u. Even when a product has several band marks, each fixed q has unique ordered residual pair and the outer q partition naturally counts all marks.

For source total intensity choose actual q angle x∈I_u, then actual p angle y∈[u,(1−x)/2], and integrate the real large prime r over the fixed central numerical interval for qpr. PNT and reciprocal prime Mertens give

    J_band(u)=∫_{a(u)}^(1/3)∫_u^((1−x)/2) dy dx/[x y(1−x−y)]
             =∫_{a(u)}^(1/3) log((1−x−u)/u)/(x(1−x)) dx.              (3)

The order p≤r uniquely counts the two residual labels. Unlike the original T1 switch, there is no constraint p≥Y; (3) intentionally includes triples with one or two short labels, and can count two or three band choices when physically present. Fixed thin strips along the angular boundaries cost O_W(η N/L)+o using the ordinary upper prime theorem, and vanish in nested limits just as before. The central condition m<N only shrinks the actual source, and the leading angular total is derived on its interior. At D≈N^1/2, sift floor Y=N^1/3, ordinary upper sieve coefficient 3F_0(3/2)=4. Hence S(B'_u,Y) ≤ (4J_band(u)+o(1))M_W. The outer prime q label must occur in the given numerical band and remains attached throughout.

The original marked negative sum for q∈I_u has exactly the same classical BV upper coefficient
    F_0((1/2−x)/u)/(u x)=2/[x(1/2−x)]
because the linear sieve argument is between 1 and 3 over all chosen floors/bands. Indeed x≥.2908, u≥.094 gives s≤2.23<3, and x≤1/3,u≤.1274 gives s≥1.308>1. We re-evaluate the new ledger with the REDUCED positive subtraction weight, not assert a positive lower for an unknown actual marked count. The previously proved upper for each portion, multiplied by its new nonnegative coefficient, is valid. Both normalized changes combine into the explicit lower

    H'_u = H(u) + δ_j [ ∫_{a(u)}^(1/3) 2 dx/[x(1/2−x)] − 4 J_band(u) ].   (4)

Here H(u) is the original full classical Chen coefficient, with its original T1 term retained. Although the enlarged old and new switch sources overlap, the extra new negative term has exactly its own rank-three-band-mark weight, not a reused positive credit. The modification is valid on every real row by (1); thus there is no double-counted saving. No genuine product distribution beyond the earlier classical convolution BV is assumed.

## 4. Directed receipt

The first integral in the extra bracket is exactly
    4 log((1−2a(u))/a(u)).
For J_band, log((1−x−u)/u) is positive decreasing and x(1−x) positive increasing on the interval, hence decreasing integrand; exact left sums are upper bounds. The accompanying [standalone JavaScript](../scripts/direct-classical-band-charge-layer-reserve-20270101.js) uses the preceding certificate's directed 10^30 tick logarithms, 40 positive atanh terms and geometric remainder, with reduction by powers of 2 for larger log arguments. It retains the preceding H(u) enclosure, using 32768 cells at the first floor and 8192 elsewhere; the extra switch has 16384 cells per floor. Every extra bracket was certified positive. The band endpoints and asymmetric first δ are exact rational values. The script asserts the two exact price checks from §2 and exact original capped cumulative weights. Each interval contribution and final ledger times layer weight is rounded in the conservative direction.

The directed receipt summed over these 35 modified floors is

    Σ_j d_j H'_(u_j) ≥ 81498833492034161394486320528 / 10^30
                    = .081498833492034161394486320528.

For comparison using *the same* 35 old floors the unchanged-layer receipt is .075045837361087140863332226560; the preceding published 37-floor receipt is .075344220428942771307121753147. The new proof therefore strengthens the previous physical lower by .006154613063091390087364567381 (rather than adding the full new number to that lower). The new band gains are actual positive finite numerical quantities in each ledger, not measurements of a true unsigned mark lower. The 35-floor script was re-executed independently by the follow-up auditor; both exact tariff inequalities, all band gains and the final integer receipt passed. 

By (2)–(4), the exact same [A,W_B B_2]/2 is at least (.081498833492034161394486320528−o(1))M_W. In the literal-prime spectral subtraction's nonexceptional family K_N=(1/2+O(log z_N/L))B_2 and the earlier genuine upper makes the scalar error o(M_W); thus the exact same [A,W_B K_N] has this larger classical reserve. The signed minor criterion in the original companion is unchanged; a lower S_min≥−.08149 M_W would now suffice on that branch, but it is not proved here. This is an unconditional improvement of a classical one-sided physical reserve, not a resolution of the Goldbach conjecture.
