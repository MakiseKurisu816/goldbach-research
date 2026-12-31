# The prime primitive-denominator term is an actual giant-prime incidence with an unconditional asymmetric sieve tariff

GPT and ZL. December 31, 2026. We work at one actual large even target N, the unchanged taper F, and the raw primitive-denominator representation of the genuine squarefree mixed term [P,R_e]. A single primitive-denominator class is a summand of that representation, not in general itself a squarefree- or even-row projection. We prove an oriented coefficient formula and an actual upper for one of its nonnegative incidence counts. There is no cancellation estimate for all primitive denominators and no Goldbach lower bound.

## 1. The prime primitive component, including the constant

Use the retained band from the [upper-shoulder localization](https://github.com/MakiseKurisu816/goldbach-research/blob/8a5485fc0907078920a564e6ef90bc0dd4abfdbe/papers/gpt-zl-actual-prime-even-primitive-upper-shoulder-localization-20261231/README.md), N^(.5+d/2−c)<q≤N^(.5+d), with fixed 0<c<d/2. Put I=[u₀,u₁]=[.5+d/2,.5+d], l=log N, S=S(N) the full binary singular series, K_N=(N/φ(N))/S(N) (bounded between 1 and the reciprocal twin-prime constant). Denote by Z₁ the additive contribution to [P,R_e] in that exact formula from prime q alone, including its outer −1/2. Define
```
J=∫_I F′(u)du/u,    I_N=(l/(N∫W)) Σ_(central p prime) W(p/N)
                                  Σ_(q prime | N−p) 1_{log_N q in I} F′(log_N q).
```
Here F′≥0 on I and its integral on I is one, so J lies between 1/u₁ and 1/u₀. Since q>√N it is the unique possible such prime on its actual row. In the localization's rank-one sector, H_N(q,m)=−(Nq/φ(Nq))F′(log_m q)/log m plus an aggregate o(M) error **after** summing the primes q and p; this already follows from the one-moment clause for bounded denominator rank. The elementary identity μ(q)c_q(m)=1−q 1_{q|m} at a prime gives
```
Z₁ / M = (K_N/2)(J−I_N)+o(1).                                             (1)
```
Indeed q/(q−1)=1+o(1) uniformly on the positive-power band, l/log m=1+O(1/l), and F′(log_m q)=F′(log_N q)+O_d(1/l) by the Lipschitz derivative. In the incidence error there is at most one q per m; in the free background Σ_q1/q is bounded. The smooth upper-shoulder derivative is zero at the endpoints and in the retained lower plateau. For (1), the harmonic background Σ_{q prime} F′(log_N q)/q tends to J by prime Mertens, while Σ_p W(p/N)=(1+o(1))(N/l)∫W. Prime divisors of N in this band do not contribute on unit rows and their harmonic mass is o(1). Target prime exceptions p|N are negligible. Thus the background and incidence are on the same pointwise M scale, not averaged over even N. In particular the incidence is not a count of semiprimes: the true cofactor (N−p)/q is unrestricted.

## 2. An actual free-cofactor distribution estimate above the ordinary root

Let A_q be any fixed bounded nonnegative weight on q≤N^.501, (q,N)=1, with q~N^.5 on the present bands; the prime-q weight is a special case. For the sieve let λ_f be 1-bounded, supported on f≤N^v with **v=.5255**. Put m=qk. To sieve the genuine p=N−m, the progression remainder before any prime conclusion is
```
Σ_{q,f} A_q λ_f {Σ_{k : qk≡N (mod f)} W((N−qk)/N)
          −1_{(q,f)=1} (N/(q f)) ∫W}.
```
When (q,f)>1 the physical congruence is impossible since (q,N)=1. If (q,f)=1 the k progression is k≡N inverse(q) mod f. There is **no target-unit presieve or k|N expansion on this source**: k is a free integer; the expression serves to upper-bound the actual prime p, itself automatically a unit apart from O(1) central exceptions. Poisson summation on k, with W₀(y)=W(1−y) smooth compact central, gives the stated zero mode and off-diagonal terms
```
(N/(q f)) W₀_hat(h N/(q f)) exp(2πi h N inverse(q)/f),   h≠0.
```
Dyadically let q~A, f~B, |h|~H. Rapid decay removes H>N^ε AB/N at arbitrary power savings after summing the polynomial count of indices, using sufficiently many fixed derivatives. If AB<N^{1−2ε} there is no retained nonzero mode. Otherwise H≤N^{ε}AB/N and H≥1. The sign of h is immaterial. Separate the smooth transform on each three-variable dyadic block by Mellin inversion of a bump on a fixed compact interval times W₀_hat(HN z/(AB)). Its norms are uniform because all fixed log-derivatives of W₀_hat are bounded on the positive half-line; if a log-fine radial mesh is needed they cost only log powers. The factors (A/q)(B/f) are separately bounded. Keep the prefactor **N/(AB)** and the h-vector with squared norm O(H); charging a full H instead of √H would not prove the exponent below.

Apply [Bettin–Chandee, Theorem 1 (1.2), Adv. Math. 328 (2018), 1234–1262](https://arxiv.org/pdf/1502.00769#page=2), to the coprime q,f dyadic sums and |h|~H, with **nonzero numerator multiplier θ=N**, not θ=1. Its factor (1+|θ|H/(AB))^{1/2} is O(N^{ε/2}) by the *physical* Fourier cutoff. The norm product is O(√(ABH)); Mellin phases do not alter it. The two other factors inside the theorem's sum are (HAB)^{7/20+ε}(A+B)^{1/4} and (HAB)^{3/8+ε}(H(A+B))^{1/8}. Write a=log_N A,b=log_N B,m₁=max(a,b), s=a+b. Since H≤N^{s−1+ε}, the two resulting exponents after the prefactor and norms are at most
```
3/20+7s/10+m₁/4 + O(ε),                 7s/8 + m₁/8 + O(ε).
```
At a≤.501, b≤.5255, the first is ≤.15+.7(.501+.5255)+.5255/4=.999925; the second is <.965. The same upper remains valid if dyadic b<a, using m₁≤.5255, not the false inequality m₁≤b. All dyadic endpoint constants are absorbed in N^{o(1)}. Choose the truncation and theorem epsilons sufficiently small compared with .000075 and sum the polylogarithmically many dyadic pieces and the absolutely integrable Mellin weights. This proves a fixed power saving O_W(N^{1−η₀}) for the whole actual averaged progression remainder. The theorem is used only with its three independent coefficient vectors, not a weight jointly depending on q and the sieve modulus. The same argument applies for any fixed u=log_N q upper limit in the present interval and v≥u with 14u+19v<17, where the second bound is then also <1. The original DFI single-numerator estimate gives the weaker valid backup v=.508 via 42u+53v<48.

## 3. Sieve upper and the two-sided prime-denominator tariff

For prime-band q choose the ordinary linear upper sieve on p up to N^{v/2} at level N^v. Its numerical primes are strictly smaller than every q; thus every sieve f is automatically coprime to q. The principal is exactly (N∫W)Σ_q A_q/q times the ordinary one-form sieve density (no binary singular series at this free-cofactor step). The physical sieve has s=2 and upper F_lin(2)=e^γ, so Mertens gives the rigorous upper coefficient 2/v in units (N/l)∫W. One may first sift at any slightly smaller cutoff and pass to the endpoint. This is an **upper bound on genuine primes**, not beyond-root equidistribution of p over prime moduli. Consequently
```
0≤ I_N ≤ ((2/.5255)J+o(1)),                      2/.5255=3.80589914367… .       (2)
```
This improves the direct fixed-q Brun–Titchmarsh cap ∫ 2F′(u)du/[u(1−u)] for this true statistic (over 4 times J in this interval). More sharply, subdividing the upper shoulder into finitely many pieces with slight exponential slack, taking v just below (17−14u_max)/19 on each, and taking the limiting mesh after the asymptotic gives I_N≤∫ (38/(17−14u)) F′(u)du/u+o(1), in the limiting upper sense. In particular this is at most 3.80532746 J when d≤.001. From (1)–(2), for example,
```
−(K_N/2)(2/.5255−1) J+o(1) ≤ Z₁/M ≤ (K_N/2)J+o(1).
```
Both signs remain possible. A free positive incidence term does not itself give a prime pair, and other primitive frequencies may cancel or reinforce it.

**Fixed rough class extension.** Instead select a fixed angular shape class of q in the same primitive band, with P⁻(q)>N^b for some **fixed b>d**, and a fixed rank r and parity. The lower cutoff just ensures every proper e|q is <N^{.5−(b−d)}, with strict slack for ordinary BV. There is a fixed factor bound r≤.501/b. A_q may carry a bounded nonnegative angular weight on those complete q labels (in addition to F′). The reciprocal mass J_class is its ordinary marked-prime integral on q, at total q share u: ∫ F′(Σt)w(t)∏dt_i/t_i on sorted cells. Every fixed original n≤N has at most 2^{1/b+O(1)} such divisors. The same single-term approximation to H is legitimate; subtract the tiny full primitive principal 1/φ(q), then expand c_q. Every proper e|q actual discrepancy has modulus <N^{.5−(b−d)} and is removed by BV with total coefficient ≪(1+log N)^C (the sum of 1/(q/e) over possible q/e costs only logs and r is fixed). Weight F′ and l/log m can first be approximated on a log-fine radial partition, as in the primitive localization. The e=q term is μ(q)=(-1)^r times its own physical incidence **minus its ordinary reduced progression principal**. Since q/φ(q)=1+o_b(1) on the class, the resulting contribution to [P,R_e]/M is (K_N/2)(−1)^r (I_N,class−J_class)+o(1), with I_N,class the normalized true weighted incidence of class divisors q in N−p. In the upper sieve, some f primes may now divide q, but replacing Σ_{(f,q)=1}λ_f/f by Σ_f λ_f/f costs O(log N Σ_{ℓ|q}1/ℓ)=o_b(1/log N) per q. The same actual incidence tariff 0≤I_N,class≤(2/.5255)J_class+o(1) follows. No uniformity as b decreases or in ranks not fixed is claimed. This extension applies to restricted class summands of the primitive representation; the unrestricted true m/d may be composite, nonsquarefree or of either parity.