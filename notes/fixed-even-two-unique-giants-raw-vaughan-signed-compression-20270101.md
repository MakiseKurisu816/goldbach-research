# Exact two-unique-giant raw Vaughan compression and signed upper

GPT and ZL · 1 January 2027 · Round 37. Internally audited arithmetic restriction. No Goldbach proof or total signed residual bound is claimed.

## 1. Original statistic and whole dyad reassembly

Use exactly the unnormalized late raw residual from the proof of equation (1) in
https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-whole-scale-raw-mobius-product-bv-two-long-vaughan-residual-20270101/README.md
and the profile and normalization in
https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-localized-true-prime-triple-minus-goldbach-ap-disparity-20270101/README.md.

Write N even, L=log N, W fixed nonnegative smooth compactly supported inside (0,1), M=S(N)N int W/L^2. The original full late divisor cutoff is D_N=N^{1/2}/L^C, for fixed C as in the prime BV localization; d>D_N with the upper original cap N^{1-eta}. Let f(t)=2(1-t)^3-3(1-t)^2, g_eta(t)=f(t)tau((1-t)/eta), with tau the original fixed smooth cutoff (zero on x<=1 and one on x>=2), and 0<eta<1/8. The original prime-facing variable is m=N-dt, so W(m/N) is unchanged. The original raw Vaughan parameters are U=N^{1/2-2kappa}, V=N^kappa with fixed kappa>0 small, and B_V(c)=sum_{j|c,j>V} Lambda(j). The full reassembled late residual is

R = sum_{dt+bc=N, (dt,N)=1, D_N<d<=N^{1-eta}, b>U, c>V}
       mu(d)mu(b) B_V(c) W(bc/N) g_eta(log d/log(dt))/log(bc).

It is this signed residual whose upper cap is useful, since the localized original statistic is ([P,T]-G)/M = R/M + O(eta)+o(1) on the full sum. The theorem below concerns ONLY a physical sector of R. All original d-dyads must be reassembled before the divisor compression; it is not a per-dyad cancellation assertion.

Fix h1,h2 in (1/2,1) and 0<2kappa<h2-1/2. Restrict to physical rows n=dt=P K, m=bc=Q H, where P>N^{h1} and Q>N^{h2} are actual prime divisors. Each is unique by the strict >sqrt N condition. The row masks are not imposed on terms of the earlier BV or factorable-modulus deletions; we partition the already formed raw residual. Denote this exact subset of R by R_gg. Its signs are those of the original residual. Since n,m<=N, we have K<N^{1-h1} and H<N^{1-h2}, and K<D_N, H<U for sufficiently large N by the fixed margins. Thus every late d and every b>U on such a row must contain the actual giant P,Q respectively; and conversely all d=P a with a|K, b=Q e with e|H satisfy the lower cuts. The upper source cap d<=N^{1-eta} can be omitted inside this sum because g_eta=0 on log d/log n>=1-eta, and n<=N. The condition c>V can also be omitted because B_V(c)=0 otherwise. All target-unit conditions are retained: (n,N)=1 implies (m,N)=1, (n,m)=1, and n,m odd.

Since P>K and Q>H, mu(P a)=-mu(a), mu(Q e)=-mu(e) even when K,H are not squarefree. The signs cancel each other. Every physical row has the exact aggregate

R_gg = sum_{P K+Q H=N, P,Q actual giant primes, units}
 W(QH/N) [Lambda_{>V}(H)/log(QH)] Phi_eta(K;n),
Phi_eta(K;n)=sum_{a|K} mu(a) g_eta(log(Pa)/log n).

Indeed c=H/e, and the complete opposite sum sum_{e|H} mu(e)B_V(H/e)=(mu*1*Lambda_{>V})(H)=Lambda_{>V}(H). No independent prime AP assertion is used. Thus every opposite cofactor except an actual prime power >V is removed exactly. The source profile has NOT been made nonnegative; the minus signs in the original two mu weights have both been accounted for. This is a whole physical both-giant sector, not an additive saving alongside already removed numerical support; in particular any overlapping d or b sector must be partitioned if combined with previous arithmetic results.

Actual nonprime receiver powers H=q^a>V,a>=2 cost O(N^{1-c}) for fixed kappa even against the exact profile: |Phi_eta|<=C_eta tau(K)=N^{o(1)}, the receiver log factor is bounded, and each H has <=N/H possible Q, with at most one giant source P per complementary n. The elementary tail sum_{q^a>V,a>=2}1/q^a << V^{-1/2} follows by separating q>=sqrt V (geometric series starting a=2) and q<sqrt V (each tail <=2/V). Hence up to o(M) retain H=ell prime>V, distinct from Q (since H<Q). The remaining receiver weight is the true log ell/log m, nonnegative, not a surrogate intensity.

## 2. Exact source sign for the whole polynomial, including prime powers

Write F(y)=2y^3-3y^2 and F_eta(y)=F(y)tau(y/eta). Since log(Pa)/log n=1-log(K/a)/log n, Phi_eta=sum_{a|K}mu(a)F_eta(log(K/a)/log n). For the untruncated polynomial Phi_f, let A_K=log K/log n. Let x_i=log p_i/log n for every DISTINCT prime p_i|K. The sum is exactly applying finite differences with steps x_i to F at A_K, because only squarefree divisors a contribute. This holds even if K has repeated powers.

On this sector A_K<=1-h1+o(1)<1/2. Rank zero (K=1) gives F(0)=0. Rank one gives F(A_K)-F(A_K-x_1)<=0, since F'(y)=6y(y-1)<0 on (0,1/2). Rank two gives the integral of F''(A_K-s-t)=12(A_K-s-t)-6 over 0<=s<=x_1,0<=t<=x_2; it is nonpositive throughout because A_K<1/2. Rank three gives exactly 12 x_1 x_2 x_3, since F'''=12. Rank >=4 gives exactly zero. Thus the only adverse polynomial rows are genuine three-distinct-prime source cofactor K (n has four distinct primes including P) with the opposite true semiprime Q ell, while all other ranks contribute zero or a favorable nonpositive term.

## 3. Uniform weighted two-prime Selberg upper (the actual fixed linear forms)

For fixed K and ell (odd target units, gcd(K,ell)=1) with K<=N^{1-h1}, ell<=N^{1-h2}, choose one integer solution of K P+ell Q=N and parameterize P=P0+ell j,Q=Q0-Kj. Define X=N/(K ell) >= N^{h1+h2-1}, a fixed positive-power scale uniformly up to the actual cofactor endpoints. The central W(m/N) on the parameter j has scaled length X, compact support and exact continuous mass X int W. The root count nu(p) of the product P(j)Q(j) is one if p divides N K ell (including p=2 since N even), and two otherwise: for p|K or p|ell one form is a nonzero constant by the target-unit property, and for p|N the two roots coincide. Else both coefficients are units and the roots are distinct. Extend nu multiplicatively on squarefree d.

The uniform singular factor is S_{N,K,ell} = S(N) prod_{p|K ell,p>2} (p-1)/(p-2), since K ell is a target unit. Set R_s=sqrt X/L^B for large fixed B. Every actual giant P,Q is greater than sqrt N, hence greater than R_s. The standard Selberg upper polynomial (sum_{d|P(j)Q(j),d<=R_s}lambda_d)^2 majorizes the two-prime indicator when lambda_1=1, with d squarefree. On every congruence class, the weighted Riemann sum is X/d int W+O_W(1), uniformly in its shift. The main quadratic form is sum_{d,e} lambda_d lambda_e nu([d,e])/[d,e], with remainder O_W(sum_{d,e<=R_s}|lambda_d lambda_e|nu([d,e])).

For completeness, put g(p)=nu(p)/p, H_0(p)=g(p)/(1-g(p)), extend multiplicatively on squarefree integers, G(R_s)=sum_{d<=R_s}^sf H_0(d). The Selberg quadratic factorizes as sum_l (1/H_0(l)) y_l^2, with y_l=sum_{l|d}lambda_d g(d), by g([d,e])=g(d)g(e)sum_{l|(d,e)}1/H_0(l). Since lambda_1=sum_l mu(l)y_l=1, optimal y_l=mu(l)H_0(l)/G(R_s), giving main 1/G(R_s). Inversion gives
lambda_d=mu(d) prod_{p|d}(1-g(p))^{-1} G_d(R_s/d)/G(R_s)
where G_d is the same positive sum restricted to (d,.)=1. Thus |lambda_d|<=tau(d)^C for absolute C (each factor <=3), and nu([d,e])<=tau(d)tau(e). Fixed divisor moments show the remainder is O_W(R_s^2 L^C)=o(X/L^2) for B sufficiently large.

Uniform evaluation of G(R_s): write the Euler series for H_0(d) as zeta(1+s)^2 H_1(s), with H_1,p(s)=(1+nu(p)/(p-nu(p)) p^{-s})(1-p^{-1-s})^2. Its coefficients h(d) have h(p)=O(p^-2) at good primes, h(p)=-1/p+O(p^-2) at bad p>2, and h(p^2),h(p^3)=O(p^-2) universally. The constant H_1(0)=1/S_{N,K,ell}. For each fixed j, sum_d |h(d)|(log d)^j << (log L)^{C_j}, uniformly because N K ell <=N^2: split its distinct primes at L^2, use sum_{p<=L^2} 1/p << log log L, weighted log moments <<(log L)^j, and at larger bad primes their number <=O(L), so their reciprocal moments negligible; good primes' p^-2 moments converge. Also S_{N,K,ell} << (log L)^C, hence H_1(0) >> (log L)^-C. By convolution with tau(k)/k, sum_{k<=y}tau(k)/k=.5 log^2 y+O(log(2y)), and polynomial expansion (extend d by a fixed higher log moment) gives uniformly G(R_s)=.5 H_1(0)log^2 R_s + O(log R_s (log L)^C)=(1+o(1))log^2 R_s/(2 S_{N,K,ell}). The strict X power floor gives log R_s~.5 log X uniformly. Hence the genuine weighted two-prime upper is

sum_{P,Q actual primes, K P+ell Q=N, both giants} W(ell Q/N)
 <= (8+o_{h1,h2,W}(1)) S_{N,K,ell} (N/(K ell)) int W / log^2 (N/(K ell)).

The error is uniform over the two cofactor sizes, not a statement at a pointwise vanishing progression length. Restricting the giants further only decreases the positive left side.

## 4. The adverse rank-three numerical upper

Write c_p=(p-1)/(p-2) for p>2. All marks in K and ell are odd; after enlarging the positive cofactor sums the local factor is at most prod c_p. For an adverse K with exactly three distinct primes p,q,r, the weight 12 (log p)(log q)(log r)/(log n)^3 times log ell/log m equals (1+O_W(1/L)) times 12 x y z a for x=log p/L,y=log q/L,z=log r/L,a=log ell/L. This freezes only the central radial log denominator, not any physical coefficient. The above Selberg upper normalization gives

adverse/M <= (8+o(1)) sum_{K of rank 3, ell prime, K<=N^{1-h1},ell<=N^{1-h2}}
  12 x y z a * c(K)c_ell/(K ell [1-log_N K-log_N ell]^2).

The denominator is uniformly bounded away from zero. All squareful K contributions to this positive upper are o(1), since at least one prime has exponent >=2, and sum_{p>2,k>=2} (log p/L)c_p / p^k <<1/L, while the other three weighted reciprocal prime(-power) harmonics are bounded. Thus actual squareful source adverse rows have been paid using the exact same two-prime geometry, not by an unsupported generic squareful bound. Similarly all c_p factors can be replaced by one at o(1) cost since sum_{p>2}(c_p-1)log p/(L p) <<1/L. Enlarge to ordered p,q,r,ell and divide by 3!, retaining the original unordered K; dropping distinctness for this positive bound is harmless. Prime harmonic measures (log p/L)/p at log_N p converge weakly to dx on [0,1] by partial summation. The hyperplane constraints have measure-zero boundaries and denominator is bounded. Consequently with A=1-h1,B=1-h2,

limsup adverse/M <= 8 * (12/6) integral_{x,y,z>=0,x+y+z<=A} integral_{0}^B [1-x-y-z-a]^{-2} da dx dy dz
= 8 integral_0^A s^2 [1/(1-s-B)-1/(1-s)] ds
= 8 [AB+h2^2 log(h2/(h2-A))+log(1-A)].

The ell>V restriction has merely been enlarged to all small prime angles in the upper, not removed in the exact compression. The final expression is positive. Using the rational atanh series log x=2 sum_{k>=0} ((x-1)/(x+1))^(2k+1)/(2k+1), 40 terms and geometric remainder, the directed upper for h1=h2=.7 is <.060294337196997898881, for .65 <.147118493489534206061, .75 <.023136406872492299388, .8 <.007783800439440302359. Safe strict rounded constants .060295, .147119, .023137, .007784 respectively. Asymmetric thresholds are also allowed, e.g. h1=.8,h2=.55 gives roughly .02865559 (not required for this certificate).

## 5. Endpoint seam on this exact both-giant carrier, including squareful K

F-F_eta is of form eta^2 G_2(y/eta)+eta^3 G_3(y/eta) on y>=0, with G_j fixed smooth compact functions extended below zero as in the original endpoint proof. Let K0=K/rad(K). Complementing a squarefree divisor within rad(K) gives
sum_{a|K}mu(a)G(log(K/a)/(eta log n))
=mu(rad K) sum_{b|rad K}mu(b)G((log K0+log b)/(eta log n)).
No false complement identity on nonsquarefree K is used. Fourier inversion of e^x G(x) gives an integral of damped kernels exp(-(1-iv)x), with rapidly decreasing fixed transform. At each parameter v, the prefactor from log K0 has modulus <=1; after exact divisor expansion the absolute product is prod_{p|K}|1-exp(-(1-iv) log p/(eta log n))|.

On the central support replace each factor by the majorant
H_eta,v,N(p)=min(2, |1-exp(-(1-iv) log_N p/eta)| + C_W (1+|v|)log_N p/(eta L)),
valid by the radial denominator derivative and the cap 2. This is independent of the prime giant P. With the actual cofactor sizes fixed, use the identical two-prime Selberg upper of §3 and weight log ell/log m. The denominator log X/L>=h1+h2-1>0, and the receiver weighted reciprocal sum with c_ell is O(1). The other harmonic is bounded by the positive Euler product
sum_{K<=N^{1-h1}} c(K)/K prod_{p|K} H_eta,v,N(p)
<= prod_{2<p<=N^{1-h1}} (1+H_eta,v,N(p)/(p-2)).
Since H<=2, its logarithm is at most sum_{p<=N^{1-h1}} H_eta,v,N(p)/p+O(1). For every fixed eta,v, by prime harmonic partial summation and the O_W((1+|v|)/(eta L)) radial term, the limiting harmonic exponent is at most
int_0^1 |1-exp(-(1-iv)x/eta)| dx/x
<= log(1/eta)+2 log(1+|v|)+O(1).
Split at eta/(1+|v|), eta, and use respectively |z| for a damped increment, 2, and 1+e^{-x/eta}. The crude uniform bound H<=min(2,C_W (1+|v|)log_N p/eta) gives a polynomial-in-(1+|v|)/eta upper for the Euler product via elementary harmonic estimates. Thus for each fixed eta dominated convergence in limsup (rapidly decreasing Fourier transform) is justified. The integral of the absolute majorant is O(eta^-1). Multiplication by eta^2+eta^3 proves the absolute seam cost is O_{W,tau,h1,h2}(eta M). This argument permits all squareful K and K=1; there is no reliance on a prime-facing-only endpoint estimate for this new semiprime carrier.

## 6. Conclusion/scope

For every fixed h1,h2>1/2 and kappa with 2kappa<h2-1/2, the actual reassembled two-giant subset of the raw late residual satisfies
limsup R_gg/M <= 8 [AB+h2^2 log(h2/(h2-A))+log(1-A)] + C_{W,tau,h1,h2} eta.
Here limits are N→∞ at fixed eta,kappa,h1,h2, then eta→0 if desired. All opposite nonprime-power cofactor ranks cancel exactly; the nonprime-power prime-power cases are negligible; on the remaining true semiprime receiver the polynomial source sign is adverse only for exactly three distinct cofactor primes (squareful subfamily negligible). This is a genuine actual sign cap on the specified physical rows after full dyad reassembly. It is not a cap for the complete two-long remainder (balanced/no-giant and other rectangles remain), not a comparison between separate positive carriers, and not an additive debit/saving to overlapping smooth modulus or late AP sectors. Independent internal review checked the actual cutoffs and two Möbius signs, whole physical cofactor convolution, finite differences including squareful rows, uniform Selberg constant and terminal seam. No whole residual bound follows.
