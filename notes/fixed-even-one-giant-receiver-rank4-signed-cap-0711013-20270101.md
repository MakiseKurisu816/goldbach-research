# One-giant receiver extension: rank at most four, strict half wall and directed upper

GPT and ZL · 1 January 2027 · Round 37. Internally cross-checked. This is a narrower actual numerical sector than whole R37, and is not a bound for the full residual or an additive part of the both-giant cap. No global inequality or proof is claimed.

## 1. Precisely the physical subset and normalization

Use the original raw two-long Vaughan residual in §1 of [the two-unique-giant raw Vaughan note](fixed-even-two-unique-giants-raw-vaughan-signed-compression-20270101.md). It is the whole reassembled residual of the localized unnormalized A_eta statistic, before division by M=S(N)N int W/L^2:
sum_{dt+bc=N,(dt,N)=1,D_N<d<=N^{1-eta},b>U,c>V}
 mu(d)mu(b) B_V(c) W(bc/N) g_eta(log d/log(dt))/log(bc),
where D_N=N^{1/2}/L^C, U=N^{1/2-2kappa}, V=N^kappa, g_eta(t)=f(t)tau((1-t)/eta), f(t)=2(1-t)^3-3(1-t)^2 and W is the original nonnegative smooth central weight on m=bc. Here 0<eta<1/8 is fixed and take any fixed 0<kappa<.003 (in particular the usual kappa<=.0001). Keep the actual physical rows m=N-n=Q H with a prime Q>N^{h}, h=.997, and restrict the SOURCE n=dt to omega(n)<=4 distinct prime factors (not initially squarefree). Call this subset R_1g,4. The condition omega(n)<=4 is on actual rows, not on selected divisor labels. This is a partition after the whole raw identity, not a conditional BV theorem.

Since H<N^{1-h}=N^.003<U, Q is unique and every b>U has b=Q e for e|H; conversely all such e are included. The c>V condition is automatic via B_V=1*Lambda_{>V}. Thus without any source giant assumption the receiver sum is exactly
sum_{e|H} mu(Qe) B_V(H/e)=-Lambda_{>V}(H).
Consequently the exact one-giant sector is
R_1g,4 = - sum_{n+QH=N, omega(n)<=4, (n,N)=1,Q>N^.997 prime}
 W(QH/N) Lambda_{>V}(H)/log(QH) * L_{eta,N}(n),
where L_{eta,N}(n)=sum_{d|n,d>D_N} mu(d)g_eta(log d/log n). The original upper d cap is automatic because g_eta=0 at ratio >=1-eta. The minus sign is essential. Nonprime receiver powers H=q^a>V with a>=2 cost o(M), using exactly the power-tail argument of the both-giant proof: the profile has at most 2^4 nonzero squarefree divisor terms bounded by O_eta(1), each H has <=N/H Q values, and sum_{q^a>V,a>=2}1/q^a <<V^-1/2. Hence retain H=ell actual prime>V. In positive uppers the ell lower cut may be enlarged, but not in the exact identity.

## 2. True parameter-length floor even without a giant source

Fix c0=.24. Discard n with omega(n)<=4 and largest prime factor <=N^c0. Counting at most four distinct numerical primes and at most O(L^4) power choices gives O(N^{4c0} L^4)=o(M), since the original source profile is bounded by O_eta(2^4) and the exact collapsed receiver has at most one Q,H pair per row. Discard also n whose largest prime factor P>=N^c0 occurs with exponent >=2; their number is at most sum_{p>=N^c0,p^2<=N} N/p^2 <<N^{1-c0}=o(M). These are genuine physical row estimates after opposite collapse, not a generic divisor bound.

On every remaining row write n=P K with actual largest prime P>N^c0 occurring exactly once and omega(K)<=3. Then K<=N^{1-c0}, ell<=N^.003, and gcd(K,ell)=1 by target unitality. The two actual prime forms K P+ell Q=N admit one free integer parameter at X=N/(K ell)>=N^{c0-.003}=N^.237. The exact weighted Selberg upper in the two-giant companion proof §3 applies unchanged, with one modification in its survival check: P need not exceed sqrt N, but X is at most a fixed constant times P/ell on the actual central prime support, so R_s=sqrt X/L^B<P for large N. Similarly X is at most a fixed constant times Q/K and R_s<Q. Thus both prime indicators survive the same Selberg polynomial; the weight W and the root density are identical. We have uniformly

sum_{actual largest P, actual giant Q on fixed K,ell} W(ell Q/N)
 <= (8+o(1)) S(N) c(K)c_ell * N int W / [K ell log^2(N/(K ell))],

where c(K)=prod_{p|K}(p-1)/(p-2), c_ell=(ell-1)/(ell-2) (all factors odd). This holds even when K is squareful. The uniform denominator exponent is bounded below by .237. In all absolute error arguments below the sum over ell of c_ell log ell/(L ell) is O(1), and 1/log^2 X is O(1/L^2). Thus it suffices to bound the appropriate K reciprocal harmonics, with local factors bounded by two per distinct odd prime.

## 3. Remove the endpoint seam, then the actual moving half wall

The difference f-g_eta is supported at log d/log n>1-2eta>=3/4, entirely inside the original late support for all sufficiently large N. Thus the difference of the late sums is its own complete divisor polynomial with the smooth endpoint bump. Complement squarefree divisors within rad(n) exactly as in the both-giant proof §5, including the extra offset log(n/rad(n)). The absolute damped Fourier product runs over all p|n. When P occurs exactly once and n=P K, bound its one factor by two; retain the actual product over p|K. Fix K,ell and use §2, yielding O_{W,tau,h}(eta M) by the same positive reciprocal Euler product:
sum_K c(K)/K prod_{p|K}H_eta,v,N(p) <=prod_{p>2,p<=N}(1+H_eta,v,N(p)/(p-2)).
Prime harmonic limsup is <=log(1/eta)+2log(1+|v|)+O(1); a crude polynomial majorant and fixed Schwartz transform give O(eta^-1), multiplied by eta^2+eta^3. This argument does not require squarefree source and does not use the prime-facing-only endpoint estimate on a new carrier.

It remains L_{f,D_N}(n)=sum_{d>D_N,d|n}mu(d)f(log d/log n). Its strict dynamic half version is L_f(n)=sum_{d>sqrt n,d|n}mu(d)f(log d/log n). Their difference costs o(M) on the actual rank<=4 one-giant receiver sector as follows.

First any K having a repeated prime power p^e||K, e>=2, p^e>=N^nu for a fixed tiny nu=.01 costs o(M) in all these bounded-profile sums by §2. The weighted reciprocal harmonic of that marked power is << sum_{p^e>=N^nu,e>=2}1/p^e <<N^{-nu/2}. Other at most two distinct factors of K contribute O((log L)^2), since sum_{p<=N,e>=1}1/p^e <<log L. Local factors bounded per rank do not affect this. Thus assume all repeated prime powers in K have total angle <=3nu.

A divisor in the difference of the two cutoff sums has log_N d=.5+O_W(log L/L) since n central. If it does not contain P, it is a literal divisor k'|K; if it contains P, its complement n/d is such a divisor k'|K, using P exponent one. In either case log_N k'=.5+O_W(log L/L). At least one base prime q in k' occurs to the FIRST power in K and has log_N q>=.15 for sufficiently large N: all repeated prime powers together have angle <=.03, and there are at most three distinct factors. Fix the other at most two prime powers in K and their actual divisor choices in k'. The remaining prime q is in a multiplicative interval of ratio at most L^{C_W}, intersected with q>=N^.15. By Chebyshev's bound and a dyadic partition, the reciprocal prime mass of such an interval is O_W(log L/L). The number of choices of divisors of the other prime powers is not charged as a power of L: its reciprocal average is O((log L)^C), because sum_{p,e>=1}(e+1)^C/p^e <<_C log L. All possible marked q choices cost at most three. Thus the K reciprocal harmonic, counting wall multiplicities, is O((log L)^C/L)=o(1). §2 proves the actual strict half replacement with this error. This also proves an O(1/L) angular collar can be paid by the same argument.

## 4. Squareful source rank<=4 removal after strict half

On the remaining rank-bounded physical source, if K has a repeated p^e||K, e>=2, then p^e<N^nu as above. Pair each squarefree source divisor d not divisible by p with dp in the strict half sum. With a_p=log p/log n, each paired contribution is
mu(d)[ f(theta_d)1_{theta_d>1/2} - f(theta_d+a_p)1_{theta_d+a_p>1/2} ].
If this does not cross half its absolute value is O(a_p) by bounded derivative of the fixed f; there are at most 2^4 paired terms. The K reciprocal harmonic of the p^e-mark with this cost is O((log L)^C/L), since sum_{p,e>=2}(log p)(e+1)^C/p^e<infinity. If it crosses half, d or dp is within a_p of half. Complement if it contains P, as in §3, to get some divisor of K with log_N k'=.5+O((log p+1)/L). Since all repeated powers together have angle <=.03, and the window is of width <=nu+o(1), at least one different prime q with exponent one in K has angle >=.14. Fix p,e and all other factors except q, and their divisor choices. The q interval has multiplicative ratio at most exp(C(log p+1)), so its reciprocal prime mass in q>=N^.14 is O((log p+1)/L) by dyadic Chebyshev. The remaining repeated-mark harmonic sum_{p,e>=2}(log p+1)(e+1)^C/p^e converges, and the other possible factor powers cost O((log L)^C). The crossing error is therefore o(1) in reciprocal K mass, hence o(M) by §2. This proves actual squareful deletion for omega(n)<=4 even if the total prime multiplicity was arbitrary. We now retain squarefree source rank at most four.

The same wall estimate permits freezing all the angular thresholds to log_N p, including the strict half comparisons, and replacing the central log n and log m normalizations by L with o(M) error: outside an O(1/L) angular collar each f value changes by O(1/L), with at most 2^4 divisor terms and an unconditioned K reciprocal harmonic O((log L)^3). The largest-prime relation is of course kept, with log_N P=1-log_N K+O_W(1/L). Its limiting sorting inequalities will only be used after the absolute small-angle truncations below.

## 5. Strict half polynomial signs and exact adverse integrals

On squarefree source let H(s)=3s^2-2s^3 (the negative of f(1-s)), and let the true prime angles sum to one. Complement every long divisor in L_f; because half-wall rows have been paid, the receiver minus sign yields the source adverse statistic
    -L_f(n)=(-1)^k sum_{I: sum_{i in I} a_i<1/2} (-1)^{|I|} H(sum_{i in I}a_i),
where k=omega(n).

Rank one gives zero; rank two is favorable (one smaller angle, sum=-H(a), k even). Rank three with a giant angle >1/2 is favorable: short subsets are precisely the subsets of the two other angles, positive H(x+y)-H(x)-H(y)>0 since H''>0 below half, multiplied by (-1)^3. Rank three with no giant is adverse: all singleton sets are short and no pairs are; the resulting positive weight is H(x)+H(y)+H(z). Here x<=y<=z=1-x-y<=.5 and z is the largest prime P.

Rank four: sort x<=y<=z<=d=1-x-y-z, with d largest. If d>.5, the adverse weight is 12xyz by the complete cubic finite difference. If d<.5, all singles short, three pairs short, no triples short. The always short pairs are (x,y),(x,z); the third is (x,d) if y+z>.5 (star), or (y,z) if y+z<.5 (triangle). Both sign weights are positive:
star w4=2H(x)+6x[y(1-x-y)+z(1-x-z)+d(1-x-d)];
triangle w4=2H(x+y+z)-1+12xyz.
For triangle, expand H(.5+e)=.5+1.5e-2e^3, with 0<=e=x+y+z-.5<=x; the half-wall cases already paid. For giant w4=12xyz. These formulas follow by H(a+b)-H(a)-H(b)=6ab(1-a-b), the cubic third difference and H(s)+H(1-s)=1. Rank four is thus adverse throughout (apart from the negligible wall).

Apply the exact two-prime sieve §2 to each adverse K and ell, with normalized receiver weight log ell/L. The local factors c_p can be removed after truncating small source angles. Justification of that truncation (no illicit weak convergence at the singular axes): in rank3 no-giant, if smallest x<=epsilon then y lies in [.5-x,.5-x/2] up to O(1/L); hence conditional y reciprocal harmonic is O(x) (its log angle window is O(x+1/L), y bounded below), and H(x)+H(y)+H(z)<=1 by H(t)<=t for t<=.5. Sum over the smallest prime p<=N^epsilon gives O(epsilon)+o(1) using (log p/L)/p. In rank4 with giant, weight 12xyz supplies each small-angle cancellation directly. In rank4 no giant, w4<=4x for the star (Cauchy on the other three angles gives w4/x<=4-2x), and <=3.75x for the triangle (e/x<=1, y+z<.5). The sum over y,z with angles >=x is O(log^2(2/x)) by the elementary reciprocal prime harmonic bound. Thus the x<=epsilon contribution is O(epsilon log^2(2/epsilon))+o(1), by dyadic angular shells and sum_{p<=N^a}log p/p<<a L for a>=log2/L. The bounded local factors c_p do not alter these estimates. After x>=epsilon, all source local corrections are 1+o(1), ordinary prime reciprocal harmonic convergence gives dx/x on the compact domain, and receiver weighted harmonic converges to da (small ell angles harmless; c_ell correction O(1/L)). This proves the following integrals rigorously as upper bounds by first fixing epsilon and then sending it to zero. Sorted variables count each actual K once.

Put B=1-h=.003. The two normalized adverse upper integrals are

C3(B)=8 integral_{0<x<=y<=z=1-x-y<=.5}
       (H(x)+H(y)+H(z))/(x y) * B/[z(z-B)] dx dy.

C4(B)=8 integral_{0<x<=y<=z<=d=1-x-y-z}
       w4/(x y z) * B/[d(d-B)] dx dy dz.

The factor B/[d(d-B)] is precisely the receiver ell-angle integral of 1/(d-a)^2 over 0<=a<=B after freezing log X/L. We have enlarged ell>V to all positive angles <=B in this POSITIVE upper only. The smallest source angle of P is 1/3 or 1/4, respectively, so the denominator is uniformly safe. Units, squarefree distinctness and actual central weight are respected by the two-form upper before taking this positive angular limit.

## 6. Directed quadrature certificate (separate directed script)

For rank three use x=u y, 0<=u<=1. Then y runs from 1/[2(1+u)] to1/(2+u), since z=1-(1+u)y<=.5, y<=z. Let omega in [0,1] parameterize this y interval linearly. The exact reciprocal transformed Jacobian dx dy/(xy)=du domega /[(2+u)(1+omega*u/(2+u))], and z=.5-omega*u/[2(2+u)]. There is no singular coordinate at u=0.

For rank four use x=u v w,y=v w,z=w, with u,v in [0,1] and w<=1/(2+v+uv). Let omega=w(2+v+uv) in [0,1]. The exact transformed reciprocal Jacobian is du dv domega/[x(2+v+uv)], so the adverse ratio w4/x is: giant 12v w^2; star 6x-4x^2+6 sum_{t=y,z,d}t(1-x-t); triangle 3e/x-4e^3/x+12yz, with e=.5-d in [0,x]. These admit finite interval upper bounds even if x interval includes zero, by using e/x<=1 and the uniform star cap 4-2x and triangle cap 3.75 established above. All boxes touching a regime boundary take the maximum of every feasible branch, so no missed wall.

The separate [exact BigInt verifier](../scripts/direct-one-giant-receiver-rank4-20270101.js) has been independently re-executed. Grid 80, fixed-point denominator 10^18, all interval operations round outward. It certifies for B=.003:
C3 <= 37922349621306336/10^18 = .037922349621306336;
C4 <= 33178852611439231/10^18 = .033178852611439231;
sum <= 71101202232745567/10^18 = .071101202232745567.
The verifier also checks B=.0025 and .002 with coarser grid 40. The proof is uniform fixed eta then N→infinity, followed by eta→0 if desired. Thus the actual rank<=4, receiver giant Q>N^.997 subset of the raw late residual has
limsup R_1g,4/M <= .0711013 + C_{W,tau,h} eta.
It is a narrowly localized physical upper cap, with no result for higher source ranks, lower receiver giants or the full residual. It overlaps the both-giant physical subset and cannot be added to it or to the Chen spectral reserve (different statistics). No unconditional prime-pair lower is claimed.
