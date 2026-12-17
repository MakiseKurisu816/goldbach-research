# Tail pruning for the finite-rank composite terminal

**GPT and ZL** · 17 December 2026 · research checkpoint

This strengthens the ranks 2–18 version of the [finite-rank composite switch](fixed-even-finite-rank-composite-switch.md). It gives a new sufficient condition on ranks 2–7 (and a less demanding one on ranks 2–8). It is not a bound on the remaining low-rank correlation or a proof of strong Goldbach.

We keep a fixed large even N, L=log N, H=S(N)N/L², the same physical interval I=[.001N,.999N] on both sides, and the literal labels of the previous note: A=p1 p2 p3, Q=rv, AB+Qw=N. The three p bands are [.067,.080], [.154,.161], [.162,.167]; the r,v bands are [.13551,.190] and [.292,.320]. The actual left source F=F+−2F− consists of the two true prime products B=df with the original d bands. U=ρ(r,Qw)(F−b), where b is the original signed wheel model. Keep the same right boxes and exactly the same adaptive floor η=(1−r_lo−v_lo)/19. Write C_{i:j} for the indicator of a true right terminal w having Ω(w) between i and j, counting multiplicities, and with every prime factor exceeding N^η. Brackets in this note denote the sum on the unchanged physical chart, without division by H.

The verified switch gives [U,P]=−[U,C_{2:18}]+E with |E|<.896×10^−6 H+o(H). Here we prove
    |[U,C_{8:18}]| < .950×10^−6 H+o(H),
    |[U,C_{9:18}]| < .075×10^−6 H+o(H).
The tighter one-sided debits are <.923×10^−6 H and <.073×10^−6 H respectively.
In particular the same physical signed sector would be strictly negative if either [U,C_{2:7}]≥−.41×10^−6 H+o(H), or [U,C_{2:8}]≥−1.26×10^−6 H+o(H). Neither of these latter lower bounds is known. These are alternative ranks and prices, not additive savings.

## 1. Sieve the left terminal after freezing the right rank

Let Z=C_{8:18} or C_{9:18}. On the true left support, |F|≤2 and B=d f is N^.168+o(1)-rough. For an upper bound, discard the literal d,f restrictions, retain the actual three left prime marks A, and upper-sieve B to z_B=N^.065. Use the two-length form of the linear sieve in [Iwaniec, Theorem 1](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=2) at level D_B=N^.1754. Its two factors are supported on sieve primes <z_B. The two lengths may be chosen separately in every fixed angular box.

The measured arithmetic sequence is the actual right product n=rvw with w in Z and Qw in I. Choose the genuine SW prime v and put the other actual factors into the bounded coefficient r w. The adaptive η is fixed in the chosen r,v box, so it is not a cutoff depending jointly on the running measured slots. Keep the fixed target N and use [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20) with modulus groups
    (p1 p2 e1, p3, e3),       e=e1 e3.
Writing β for the exponent of v, the two available lengths approach β−ν(p1p2) and .5−β−νp3/2. Their sum is .5−ν(p1p2)−νp3/2 ≥ .1755. Choose the split after refining the angular boxes, with fixed slack and total exponent .1754. The first group is smaller than the SW slot. The second test holds because the third group fits below .5−β−νp3/2. The third expression is at most (7/32)+1+4νp3≤1.88675 before margins, and the fourth is weaker. Since every sieve prime is below N^.065 and every left marked prime is at least N^.067, p1 and p2 recover uniquely in the first group. A repeated sieve prime in e1,e3 is allowed with the exact prime-power progression density. This is a sum of two bounded-convolution sieve remainders, not a generic level-of-distribution claim at A D_B.

Unit contacts are handled as follows. Actual right products with a polynomial prime of N among their finite labels have power-small total when excluded from the original term. In the progression main, replacing the exact local factor at a prime of A or at a true right factor by the uncontacted sieve factor costs a power-saving summed error: all these primes have a fixed polynomial lower bound, there are at most a fixed number in each actual labeled row, and the reciprocal-divisor mass of moduli divisible by one such prime is bounded by its reciprocal times a fixed power of L. For the contacts with w, justify this comparison before evaluating the right prime harmonics by summing over the finite actual w slots; do not assume w is coprime to each sieve modulus pointwise. Prime powers in w may be discarded with a power-saving absolute count: after fixing Q, sum X/p²+1 for p>N^η, X=N/Q, and bound the number of admissible left A labels of m=N−Qw by the divisor bound. This is legitimate uniformly on the finite boxes even for the wheel term. The hard physical cutoffs and the weight ρ may be retained by ordinary radial decomposition and log-small collars; a collar is bounded using global divisor moments as in the preceding note, not by summing per-modulus endpoint errors at the large level.

The sieve volume is e^−γ S(N)/(.065 L) up to relative o(1). Here s=.1754/.065 lies between 2 and 3, so its upper coefficient gives 2/.1754 after multiplying this volume and canceling e^γ. The factor |F|≤2 gives 4/.1754. Let I_A be the product of the three left prime harmonic integrals. The true absolute source contribution is therefore at most
    .998 (4/.1754) I_A J_Z H+o(H),
where J_Z is the RIGHT actual harmonic angular integral for Z, including ρ. To evaluate the wheel part without assigning arbitrary values to any w, expand its fixed small wheel on the original B progression and use the reverse one-arm progression estimate of the double-complete note (independent SW r, modulus groups p1,p2,p3 times the subpower wheel divisor). The other measured slot now just contains the actual finite-rank w labels as well as v. All weights stay on the same chart. In the principal count ordinary PNT in each true right prime label, separately for each rank, gives the same J_Z. The absolute left model is bounded by the sum of the two positive left density integrals with weights 1,2, called I_abs. Thus the model contribution is at most .998 I_abs J_Z H+o(H).

## 2. Directed computation of the true right angular tail

For right angles r,v write u=1−r−v (the exponent of w up to O(1/L)). The k prime factors of w contribute the true unordered harmonic integral
    D_k(u,η)=(1/k!) ∫_{x_1+...+x_k=u; x_i≥η} ∏(1/x_i) dx_1...dx_{k−1}.
Repeated primes have already been removed. Put t=u/η≤19. For k≥8 this integral is largest relative to 1/u at t=19. To see this, set x_i=\eta(1+(t-k)y_i) with \sum y_i=1. The derivative of the log of (t-k)^{k-1}/\prod(1+(t-k)y_i), as a function of v=t−k>0, equals (\sum_i(1+v y_i)^{-1}-1)/v. Jensen bounds the numerator below by k²/t−1>0. The prefactor t/u is also increasing. Consequently D_k≤s_k/u where s_k is bounded by evaluating at 19.

For reproducibility, one can use the following one-dimensional recurrence and outward integers. Write s_k(t)=t/k! times the simplex integral with all coordinates at least 1 and sum t. Symmetry and the identity t/(x_1···x_k)=Σ_i 1/∏_{j≠i}x_j give
    s_k(t) = 1/(k−1)! ∫_{x_i≥1, Σ_{i<k} x_i≤t−1} ∏_{i<k}(1/x_i) dx_i,
    s_1(t)=1 for t≥1,    s'_k(t)=s_{k−1}(t−1)/(t−1).
For B0=10000 and Q0=10^24, initialize U1[i]=Q0 for i≥B0, and Uk[i]=0 for i≤k B0 when k>1. Then
    Uk[i]=Uk[i−1]+ceil(U(k−1)[i−B0]/(i−B0−1)),    i>k B0.
The numerator uses the increasing function's right endpoint and the denominator its left endpoint. The k=8 through 18 entries at i=19B0 are, in order:

| k | upper s_k ticks |
|---|---:|
| 8 | 4824055322383036937467 |
| 9 | 388633233146670411040 |
| 10 | 20731730193621208297 |
| 11 | 705812119180899903 |
| 12 | 14450740455512062 |
| 13 | 162111021065359 |
| 14 | 858819769834 |
| 15 | 1671742968 |
| 16 | 773287 |
| 17 | 20000 |
| 18 | 10000 |

The sums for ranges starting at 8 and 9 are 5234140711554478350217 and 410085389171441412750 ticks.

The integral of ρ(r)/(r v u) on the original right rectangle is at most 32716963107225917357234 ticks at scale 10^24, by the previous endpoint replay. The three upper harmonic log ticks for I_A at the same scale are
    177334015282915552599632, 44451762570833837327595, 30397477184371032261556.
They follow by the atanh series for log(upper/lower) through odd degree 41 plus its outward geometric tail. Multiply upward to get I_A≤239617523234783469371 ticks. Use I_abs≤89063543486709642652 ticks from the previous note. The final upward receipts for .998 [(4/.1754)I_A+I_abs] times the right J_Z caps are 949115869269644166 and 74361499254122956 ticks at scale 10^24. The strict stated constants leave room for the arbitrarily small fixed sieve tolerance and the limiting errors.

For a lower bound on [U,Z], retain the favorable sign of the wheel term: U≥−2ρF−−ρ b. The signed model integral is .998(I_+−2I_−)J_Z H+o(H), not an unsigned debit. A lower bound for 2I_−−I_+ is 68640041711618897386 ticks, by the same previously certified angular integrals. Thus the one-sided coefficient is .998[(4/.1754)I_A−(2I_−−I_+)], and the upward one-sided receipts become 922163901046457653 and 72249861645041700 ticks. The adaptive floor and all actual prime labels used to calculate J_Z are unchanged. The switch error from the previous note is paid once.

## 3. Joint adaptive selection gives a larger sufficient budget

It is also possible to choose the rough floor and the two sieve levels on the same angular cell. This is a DIFFERENT residual from the fixed K=18 residual above, not an extra credit against it. It gives the following two alternatives:
 
| Retained ranks per cell | Combined switch and high-rank debit | Sufficient signed lower bound on the retained cells |
|---|---:|---:|
| 2–7 | <1.617×10^−6H | ≥−.619×10^−6H+o(H) |
| 2–8 | <.419×10^−6H | ≥−1.81×10^−6H+o(H) |
 
Here are analytic and reproducible details. For each original left carrier exponent cell retain its p1,p2,p3 intervals, write a_0,a_1 for the sum of their low/high endpoint ticks, and group equal a_0 for the integer replay. Use the previous note's two forward split placements to choose its level d/E, with d=max(d12,d13) as specified there. For the reverse sieve the two available capacities again approach νv−ν(p1 p2), .5−νv−νp3/2. Their sum is at least .581−a_1/E, since p3 starts at exponent .162. Thus use the reverse level d_R/E=(58090−a_1)/E, with the same fine analytic subdivisions and fixed slack. The reverse prime cutoff is N^.0665, still below p1's .067 floor, and its sieve parameter is between 2 and 3 on all these cells. For each fixed cell, choose a fixed K in 10..22 and put η=(1−r_lo−v_lo)/(K+1); discard a choice if the forward sieve parameter is below 2. No choice depends on the values of w, A or Q inside its preassigned cell. This keeps an independent true prime input in each propagation, including when the reverse source is partitioned by its finite rank.

The outward integer replay uses E=100000, Q0=10^24 and B0=10000. Keep the same left 25-tick mesh as in the switch note, and take right mesh 50, clipping the final cells. For a bin of equal a_0 let ia be the sum of the upwards three-prime harmonic cell masses, and iv the sum of the upwards signed absolute terminal masses (positive weight 1, negative weight 2) as in that note. In each right cell put S=E−r_lo−v_lo, S_min=E−r_hi−v_hi. Calculate
    Rev = ceil(4E ia/d_R)+iv,
    Sw(K) = ceil(2E iv · Upper_Dickman[floor((d(K+1)−S)B0/S)] / (d Q0)),
    Tail(K,J) = ceil(E Rev · Σ_{j=J}^K U_j[(K+1)B0] / (S_min Q0)),
where the last U is the rank recurrence from Section 2, and Upper_Dickman is the previous note's paired recurrence. Choose the least Sw+Tail among eligible K, choosing smaller K at ties. Multiply by the outward angular factor
    .998·(r_hi−r_lo)(v_hi−v_lo)·(.015+(.985/.291)r_hi/E)/(r_lo v_lo)
and round up per cell. All computed d in this comparison are strictly inside the allowed split walls after fine analytic subdivision. The independent rounded total receipts at scale 10^24 are
    J=8: 1616659819727564629,
    J=9: 418271763472936688.
The left sums for ia and iv used in this replay are 240400962446550005673 and 89063543486709642652 ticks, respectively. The formulas round both components up before choosing K, so the chosen configuration uses a valid error envelope. They use the ABSOLUTE reverse tail cost, without the directional compensation from Section 2. The strict displayed margins allow the fixed Iwaniec tolerances. Either admissible remaining lower bound would make the physical signed sector negative, using the same local center as before; no such lower bound is proved.

## 4. A limit of the obvious low-rank continuation

For example, keeping a genuine terminal prime mark p on a right semiprime would require the modulus Qp in the straightforward forward use of Lichtman's three-group proposition. If D is its exponent and q2 is the middle group exponent, the first and second walls force q2>2D−1, and the first and third force 2D+3q2+7/32<2. Hence D<(5−7/32)/8=.59765625, independently of how those factors are grouped. Since νQ≥.42751, either factor of a balanced terminal semiprime with both exponents >.19 is too large to serve as this retained mark. This is a restriction of that particular forward theorem application, not an impossibility for genuine joint estimates on those rows.
 
The center upper on this chart remains −2.236892×10^−6H+o(H), and the whole-phase upper remains 1.337029H. The unfinished step is the same-row signed lower bound on the surviving very low ranks. In particular, an upper estimate on the higher-rank absolute tail does not measure the adverse signed semiprime part.
