# A weighted Fourier sieve for the actual t-first root endpoint

GPT and ZL — January 1, 2027. Round 41. Independently cross-audited. See [the t-first physical reduction](fixed-even-grh-broad-root-t-first-harmonic-interior-deletion-20270101.md). This uses exactly the conditional ordinary Dirichlet GRH physical t-first reduction from the published Round 40 note, on complete selected broad logarithmic narrow Farey cores of the literal prime-minus-rank-two comparator. It is an O(M) absolute bound for a genuinely signed regrouped endpoint and a tightness/compactification result; no signed lower sufficient for Goldbach.

## 1. Scope, radial class and literal factor transfer

Keep L=log N, l=log L, T=floor(sqrt N), H=l^beta, 0<beta<1, original floor z=exp(L/l^(1+2 epsilon_0)), original target singular mass M=S(N)N integral(W_A)/L^2. From Round 40, after the exact t-first harmonic residue, principal deletion, short-t deletion and smooth low-m cutoff R(w/l) with support w<=b l for a fixed b>1, the actual physical nonunit cross is
  (1/L^2) sum_{n central target-unit prime} A(n) G_N(1-n/N)
    sum_{m|N-n,m sf} mu(m) C_z(m) F(w) R(w/l),
  w=log(T/m),
  C_z(m)=sum_{p|m,p>z,p not dividing N}(1-1/p)log p.
All preceding errors are o(M) and require ordinary GRH. F(w)=integral theta((w-v)/H) chi(v/l^tau) dv, with theta fixed nonnegative smooth supported [1,2], tau<beta and chi smooth cutoff. It vanishes for w<=H+l^tau, equals H integral theta for w>=2H+2l^tau, and satisfies |F^(r)(w)|<=C_r H^(1-r). In this physical expression m is a true divisor of b_n=N-n; there is no separate t factor left.

For a selected smooth log-distance band w~W, H<=W<=O(l), absorb its smooth mask B(w/W) with support 0<a<b_1 fixed, and R(w/l) into the test. In the transition W=H (or W/H bounded), write selected radial coefficient as H g_N(w/W), with g_N fixed compact support, all fixed derivatives uniformly bounded because F(H r)/H does. On plateau W>=3H the F factor is constant H integral theta, so same uniform family. A fixed smooth dyadic partition in w/H handles all such bands, with only bounded overlap and the same fixed derivative scales. No sharp cutoff or new numerator-frequency assignment is introduced. g_N can be signed, proof bounds absolute value of actual signed sum.

Put Y=exp(c W), c>0 fixed, so Y<z for large N, and let P be the primes <=Y. Factor each actual sf m uniquely as m=u d where u has no prime in P and d consists only primes in P. Because Y<z, C_z(m)=C_z(u) exactly. Because b_n is coprime to N (true n target-unit prime), u and d are also target units. For fixed true n and actual sf u|b_n with u P-free, v=b_n/u, define D_v=product of all distinct primes in P dividing v. Then d runs ALL divisors of D_v, squarefree by construction, even if v has repeated primes. The original signed physical d-sum is exactly
  H sum_{d|D_v} mu(d) g_N((w_u-log d)/W),
  w_u=log(T/u).
Take ordinary continuous Fourier inversion g_N(x)=integral ghat_N(xi)e(xi x) dxi, with uniform Schwartz |ghat_N(xi)|<=C_A(1+|xi|)^(-A). The grouped value is
  H integral ghat_N(xi) e(xi w_u/W)
       product_{p|D_v} [1-e(-xi log p/W)] dxi.
This is an EXACT finite signed divisor product, not an independent label probability model.

If no actual d produces w_m in the selected support [aW,b_1 W], the sum is literally zero. If active, w_u>=aW and log D_v>=max(0,w_u-b_1 W). For any fixed delta>0 use Rankin
  1_active <= exp(-delta*(w_u-b_1 W)_+/W) D_v^(delta/W).
Thus absolute grouped contribution is at most
  H * 1_{w_u>=aW} exp(-delta*(w_u-b_1 W)_+/W)
       integral |ghat_N(xi)| product_{p<=Y,p|v} h_p(xi) dxi,
  h_p=|1-e(-xi log p/W)| p^(delta/W).
All h_p lie in [0,2 exp(c delta)], uniformly in xi,N. The use of D_v Rankin is only after exact signed grouping and comes from literal support, not a hypothetical divisor law.

## 2. A uniform weighted two-linear-form upper sieve

Statement: let u<=T be Y-rough and coprime N, v=b_n/u central with n=N-u v a true central prime. Fix arbitrary numerical h_p in [0,A_0] for primes p<=Y, with A_0 fixed. Then
  sum_{v: n=N-u v central target-unit prime} product_{p<=Y,p|v} h_p
   <= C_{A_0} S(N) N/(phi(u)L) * product_{p<=Y}(1-1/p+h_p/p)
        + O_{A_0}(N/u * exp(-c_0 L/W) W^C).
Constants uniform in u,h,N and actual central interval; no independence input. This is classical upper sieve on actual linear forms plus a finite nonnegative averaging identity.

Proof. Split P=P_+ union P_- with h_p>1 or <=1. For P_+, expand
  product_{p in P_+,p|v}(1+(h_p-1))
   =sum_{d|v, d supported P_+,sf} alpha_d, alpha_d=product_{p|d}(h_p-1)>=0.
For P_-, independently include each p in an auxiliary exclusion subset S with probability 1-h_p; the finite average of 1_{(v,prod S)=1} is exactly the product of h_p over those labels dividing actual v. This is an exact algebraic average over sieve masks for a fixed integer, not a claim about prime events. All weights nonnegative, hence upper bounds may be averaged.

For d<=N^.05, write v=d r. Its actual r interval lies in central O(N/(u d)), length >=N^.45 (uniform because u<=T). Requirement n=N-u d r prime implies avoiding its forbidden residue for every prime <=Z=N^.001, except primes dividing u d for which n is a nonzero constant modulo that prime; if it is zero there are no central primes (prime would equal this small prime, impossible). Require in addition r coprime to S, since S and d are disjoint by construction and u is Y-rough. For p in S there is a second forbidden root, coinciding with the first only when p divides N. Thus a dimension-at-most-two Selberg upper sieve on r gives the upper product bound. More explicitly take squarefree trial divisors <=N^.02 and primes <=Z. The unrestricted diagonal Euler measure has expected log divisor <=.003L, so its truncated part is at least a fixed fraction by Markov's inequality. Selberg minimizing weights have modulus <=3^omega(d), and the CRT residual summed over two trial divisors is N^.04+o(1), negligible uniformly against interval length >=N^.45 and the inverse-log local density. The usual sieve dimension inequality follows from Mertens and local root count <=2. At p=2 and N even these roots coincide if both forbidden, so no two-root full parity contradiction; if there is one root the local factor is positive.
Baseline n-root product O(1/L) costs factor u d/phi(u d) for omitted primes dividing u d. Additional exclusions give product_{p in S}(1-1/p), since two distinct roots satisfy 1-2/p<=(1-1/p)^2; coincident roots p|N cost at most product_{p|N}(1-1/p)^(-1)<=C S(N). This last inequality follows prime-by-prime for odd p: p/(p-1) <= (p-1)/(p-2), with fixed factor at 2. Thus count <= C S(N) N/[phi(u)phi(d)L] product_{p in S}(1-1/p), using gcd(u,d)=1. Constants independent of all masks S.

Average S exactly: product over P_- of (1-(1-h_p)/p). Sum d positive weights /phi(d) by Euler product over P_+ (can restore all d for upper bound); factor 1+(h_p-1)/(p-1) differs from desired 1+(h_p-1)/p by relative O_{A_0}(1/p^2), so the product ratio uniformly bounded. The omitted CRT errors are absorbed in the same local product bound per d because each interval length >=N^.45 and products are >=L^-C_{A_0} (no factor below 1-2/p for odd p). At two, only the single prime-free residue condition is needed; N even and central n odd already force actual v odd. This gives the displayed main upper count.

For d>N^.05, ignore all exclusions and primality. Actual positive v is at most N/u, so number of multiples of d is <=N/(u d), with no +1 per divisor needed (interval bounded by positive endpoint). Thus tail <=(N/u) sum_{d>N^.05} alpha_d/d. Rankin with exponent 1/log Y=1/(cW) bounds reciprocal tail by exp(-.05L/(cW)) product_{p<=Y}(1+(A_0-1)_+ p^(-1+1/logY)) <= exp(-c_0 L/W) W^C, since p^(1/logY)<=e and Mertens. This handles all large selected products uniformly, no assumption about their actual rank. The weighted upper sieve statement follows.

## 3. Euler bound and harmonic accumulation: endpoint O(M), plateau O(M H/W)

For h_p(xi) above, use
  h_p <= C_{c,delta} min(1, |xi| log p/W).
Only fixed constants are suppressed (min(2,2 pi ...), multiplied by exp(c delta)). Then
  product_{p<=Y}(1-1/p+h_p/p)
    = product(1-1/p) * product(1+h_p/(p-1))
    <= C/W * exp(sum_{p<=Y} h_p/(p-1))
    <= C/W * (1+|xi|)^C.
For the last bound split at log p = W/(2+|xi|). Below it, sum log p/p<=C log cutoff (or empty cutoff) gives O(1); above it sum 1/p via Mertens gives O(1+log(2+|xi|)). If cutoff below 2, total sum 1/p<=O(log W)<=O(log(2+|xi|)). This is uniform in W,xi and all large N. Uniform Schwartz ghat_N integrates this polynomial.

Sum in u with C_z(u)<=L and donor/radial bounded by fixed norms. After division by L^2, true grouped bound becomes, relative to M,
  <= C H/W *
      sum_{u Y-rough, w_u>=aW, u<=T}
           (1/phi(u)) exp(-delta*(w_u-b_1 W)_+/W)
      + negligible tail.
The singular S(N) cancels; constants depend on fixed radial norm ratios to integral W_A, support endpoints, c and delta, and finitely many g derivative bounds, but not N,W. Weighted Euler-expansion tail from §2 is negligible after all u: harmonic sum<=O(L), prefactor polynomial L,H, and exp(-c_0 L/W) dominates since W<=O(l). If u<N^.1, its Rankin tail exp(-delta L/(C W)) makes contribution negligible even using unrestricted harmonic sum O(L).

For u>=N^.1, in each ordinary numerical dyad U_c the Y-rough weighted harmonic sum of 1/phi(u) is O(1/log Y)=O(1/W). To check: 1/phi(u)=(1/u)sum_{a|u}mu^2(a)/phi(a). For a<=U_c^(1/3), a is Y-rough as a|u; apply elementary one-dimensional upper sieve to u/a on dyad of length>=U_c^(2/3), with forbidden all primes<=Y=N^o(1), giving harmonic factor O(1/log Y), then sum weights 1/(a phi(a)). Tail a>U_c^(1/3) has reciprocal weight O(U_c^-c) via convergent Euler moment at any fixed exponent <1. Thus all such dyads are uniform. Rankin weight over w_u gives O(W) effective dyads: flat part aW<=w_u<=b_1 W, geometric tail exp(-delta(w_u-b_1 W)/W). The sum above is therefore O(1).

Conclusion:
  Selected actual physical band w∼W has |signed regrouped cross| <= C M H/W + o(M)
uniform H<=W<=O(l). In particular W=H bounds the entire t-first endpoint by O(M), not by a growing log factor, but no numerical C below .082 or signed lower is asserted. For smooth dyadic w bands W_d=2^d H, uniform test class as in §1, sum over W_d>=C_N H costs O(M/C_N)+o(M) by geometric series, for any C_N→infty (within supported root range). Thus root-pole signed bulk may be confined to ANY diverging multiple of H, instead of only fixed powers l^gamma>H; this also implies total O(M) across all w bands. Uniform errors decay exp(-c L/l) times powers and the rough-sieve tails exp(-cL), so summing O(log l) bands is harmless. Excludes arbitrary outer Farey assignment and all nonprincipal-nonprincipal contacts.

## 4. Actual small-label compactification of the transition

These masks are imposed only on the real v=N-n divided by u, AFTER exact signed d grouping; they are not original Fourier masks and are not independent distribution postulates.

(1) If v contains at least K distinct selected labels p<=Y, insert for fixed R>1
  1_{omega_P(v)>=K} <= R^(-K) product_{p<=Y,p|v} R.
Then apply §2 with R h_p bounded by fixed R A_0. The Euler bound becomes C_R W^-1(1+|xi|)^{C_R}, still integrable against uniform Schwartz ghat. Same harmonic proof yields absolute signed debit <= C_{g,R} R^(-K) M H/W + o(M). Thus at endpoint W=H the significant actual v have bounded numbers of selected labels, to arbitrary prescribed tolerance (choose K fixed large).

(2) If v contains ANY selected prime with log p<=eta W, eta in (0,c), mark one actual such p; overcount by the nonnegative sum over all eligible actual p. For fixed p, write v=p r; weight h_p once even if repeated, and apply same weighted upper sieve to r with the other selected primes, linear form n=N-u p r. The interval length remains N^(1/2-o(1)); p coprime u, if p divides N this case impossible for true n. Euler product missing p differs by factor <=1/(1-1/p)<=2; progression cost exactly additional 1/(p-1), with negligible uniform Rankin tail. Hence replace Euler bound by that bound times
  C sum_{p<=exp(eta W)} h_p/(p-1)
   <= C |xi|/W * sum_{p<=exp(eta W)} log p/(p-1)
   <= C |xi| eta
whenever eta W>=log 2 (otherwise no primes). Integrating polynomial times Schwartz and same harmonic proof gives O(eta M H/W)+o(M). Thus any significant actual v has selected normalized log angles bounded away from zero, again to arbitrary prescribed tolerance.

(3) Optional simultaneous small-product tail: impose log D_v>=Delta W and insert D_v^(kappa/W) exp(-kappa Delta) on the same bound, raising delta in h_p to delta+kappa fixed and keeping original u Rankin. Same proof yields C_{kappa,g} exp(-kappa Delta) M H/W. This is redundant once (1) and p<=Y bound the product, but is available directly.

Consequently for each fixed tolerance the actual remaining endpoint can be reduced to a compact finite-rank logarithmic configuration: v has <=K distinct selected bases and their angles log p/W lie in [eta,c], while u is Y-rough; significant u log distance w_u is also O(W) by Rankin tail if a large fixed multiple is allowed. This is genuine signed grouping information, not merely a rare dual-upper-sieve exponent. The sign contribution from that compact bank still depends on actual parity of the Y-rough u and the same fixed target prime, and is not established. No full root or Goldbach claim.


## 5. Removing the variable large-prime mark at the root

The same signed Fourier-weighted upper bound permits a genuine simplification C_z(m) -> L/2 throughout smooth endpoint/plateau bands W>=H, not just an upper bound by L. The point is to perform cancellation first: after m=u d with all primes of d<=Y<z, C_z(m)=C_z(u) is constant on every divisor subset being grouped. We may replace it by L/2 provided the absolute grouped error is paid.

Since actual u is a squarefree target-unit divisor of b_n=N-n, no selected p divides N. Write w_u=log(T/u). Then
 |C_z(u)-L/2| <= w_u+O(1)+sum_{Y<p<=z,p|u}log p+O(L/z).
Indeed log u=log T-w_u, log T=L/2+O(N^-1/2); all u-primes <=z lie above Y, and correction sum_{p|u,p>z}(log p)/p<=L/z. This estimate includes u with C_z(u)=0; replacing the mark does not silently discard them.

Use the original active support Rankin and weighted v sieve of §§2–3. Multiplying its weighted u harmonic by w_u+1 still costs O(W), because each ordinary dyad u>=N^.1 has weighted harmonic O(1/W) and exponential weight in w_u/W, so the first moment is O(W). The tail u<N^.1 is exponentially small, even with an extra L. For the small-prime logarithmic mark on u, fix p in (Y,z], and write u=p u'. Since u squarefree, p does not divide u', and 1/phi(u)=1/[(p-1)phi(u')]. For u>=N^.1, u'>=N^.1/z=N^(.1-o(1)); same weighted rough dyad estimate applies uniformly to u', giving <=C/[(p-1)W] per ordinary u-dyad. Sum log p/(p-1) for p<=z by ordinary prime harmonic partial summation, cost O(log z). Summing over Rankin-effective O(W) dyads yields total marked harmonic O(log z). Therefore weighted u harmonic with factor |C_z(u)-L/2| is O(W+log z) (and negligible tails). Combine the weighted true donor sieve factor 1/W from §3 and the physical prefactor H/L^2. Relative to M, the error is
  O((H/W)*(W/L+log z/L))=o(1).
This is uniform per smooth band W<=O(l). On dyadic bands W_d=2^d H, sum the W/L term over O(log l) bands (cost O(H log l/L)), and log z/L term geometrically (cost O(log z/L)); both vanish. All constants depend only on the band class and fixed radial weights.

Consequently the complete smooth root endpoint/plateau expression can be viewed, modulo o(M), as the PURE signed central divisor parity sum
  (1/(2L)) sum_n A(n)G_N(1-n/N)
     sum_{m|N-n,m sf} mu(m) F(log(T/m)) [smooth endpoint mask].
This reduction uses actual marked-subset signed cancellation before the error bound, not an unjustified replacement of logarithmic marks on individual rows.

For actual squarefree b=N-n, write c_b=log(T^2/b)=O(1) on central support, so complementary divisor m*=b/m satisfies w_{m*}=c_b-w_m and mu(m*)=mu(b)mu(m). With pure mark, the exact divisor sum with any radial test J(w)=F(w) times selected mask becomes
  (1/2) sum_{m|b} mu(m) [J(w_m)+mu(b) J(c_b-w_m)].
Thus genuine even-rank b selects symmetric and odd-rank b antisymmetric log-radial projection, without mark mismatch. If J were a step exactly complementary around c_b/2, the even projection would be constant and cancel since sum_{m|b}mu(m)=0 for b>1. The actual t-first ramp has a nonconstant transition of width H; one must KEEP it. This identity supplies a possible reciprocal-divisor route but does NOT establish its sign. For squareful b the stated complementary identity may fail; no deletion asserted in this section for them. In particular monotonicity of the ramp alone does not fix the sign of high-order divisor finite differences.


## 6. Additional true physical rank localization (absolute, nonadditive)

In the central physical sum before the exact small-divisor regrouping, both m and r=(N-n)/m lie at scale N^(1/2+o(1)) with log-band widths O(l). With |F|≪H, C_z≤L, a fixed m has actual prime donor count ≪N/(phi(m)L) by Brun–Titchmarsh; a fixed r has the identical estimate because m and r are actual positive complementary divisors of N-n and n is central prime. Nonunit classes (gcd with N>1) give no central prime. These are one-row upper bounds, not any conditional independence.

For fixed zeta in [1/2,2], Shiu's nonnegative multiplicative-function upper mean (P. Shiu, [A Brun–Titchmarsh theorem for multiplicative functions, J. reine angew. Math. 313 (1980), 161–170](https://geodesic.mathdoc.fr/item/JRAM_1980__313_152201/)) applied to f(a)=zeta^omega(a) a/phi(a) gives sum_{a~X}zeta^omega(a)/phi(a)≪(log X)^(zeta−1), with uniform constants in this compact parameter interval; the local prime-power weights and subpower growth hypotheses hold uniformly. Thus for X=N^(1/2+o(1)), zeta=1±R_l/l, R_l=3 sqrt(l log l), the Chernoff estimate for omega(a) outside [l−R_l,l+R_l] gives harmonic density O(l^(−4.5+o(1))) per dyad, using l(zeta−1)−(l±R_l)log zeta=−(9/2)log l+o(1). The normalized cost summed over O(l) dyads is O(H l·l^(−4.5+o(1)))=o(1). This is valid separately for m and for its actual complementary r, even if r is squareful. All bounded rank m and r therefore disappear as a special case. The true signed endpoint remains at typical growing ranks, not at a finite rank-three/four combinatorial endpoint.

Repeated prime factors in b=N−n above l^6 can also be removed at absolute o(M) cost in the same unrearranged physical sum. Since m is squarefree, a repeated p either satisfies p²|r or p|m,r. The first has harmonic per ordinary r dyad O(sum_{p>l^6}1/phi(p²))=O(l^-6), by writing r=p²a and the elementary harmonic divisor expansion. In the second, p<=N^.1 gives prime progression modulus mp<=N^(.6+o(1)), so BT and sum over m=p a of 1/phi(mp) cost O(1/(p(p−1))) per dyad. Sum p>l^6 again O(l^-6). For p>N^.1 there are O(1) such prime divisors per m; the trivial count N/(mp)+1, summed on the actual log m band, is O(N^.9 l+T), negligible after the physical coefficient H/L. Thus aside from repeated primes ≤l^6, the parity relation in §5 has only an explicitly tiny-squareful block to worry about. This is a further scope reduction and cannot be added as an independent negative contribution to the Fourier-grouped estimate. No pointwise or aggregate sign of the typical true parity class is established.


## 7. Full squarefree reflected-row deletion after the weighted signed grouping

A stronger restriction than the absolute large-square estimate in §6 follows from the weighted Fourier bound itself. For an actual repeated prime p<=Y in b=N−n, the Y-rough u has no p and p²|v. In the mixed sieve of §2 fix v=p²r, count h_p only once (even with higher valuation), omit its local factor in the remaining product at cost <=2, and gain progression factor 1/phi(p²). The uniform weighted sieve still applies to n=N−u p²r (p²=N^o(1)). Summing this marked weight costs
   sum_{p<=Y} h_p/phi(p²) ≪ |xi|/W * sum_p log p/[p(p−1)] ≪ |xi|/W.
If p divides N the actual row is impossible for central target-unit n. Thus the small repeated-factor cost relative to M is O(H/W²) on a w~W band after the Schwartz integral.

For Y<p<=N^.05 there are two literal cases. If p does not divide u, fix v=p²r; no selected prime local factor is removed, and sum 1/phi(p²)≪1/Y. If p|u, u is squarefree so p|v is necessary; fix v=pr, introducing factor 1/p because phi(up)=p phi(u). In the rough u harmonic bound, split u=p u' and gain 1/(p−1) in each dyad. For u>=N^.1 we have u'>=N^.05 so the uniform rough sieve still applies, while u smaller is killed by the original Rankin tail. Combined sum 1/[p(p−1)]≪1/Y. In either case the modified linear forms still admit the same mixed upper sieve (the trial d cutoff can be taken at N^.01, leaving intervals of size >=N^.35 with the same Rankin tail argument). These union upper bounds include higher repeated valuations and all marked actual p; no independence or unique mark selection is needed for this error bound.

Finally p>N^.05 with p²|b contributes O(sum_{p>N^.05} N/p²) ≪N^.95 actual donor integers, and the unexpanded actual divisor sum per donor is at most N^o(1) by the divisor bound and fixed logarithmic weights. Thus this region is power-small compared with M. The combined signed-grouped bound for ALL squareful b on each band is O(M(H/W)(1/W+1/Y))+o(M); the constants and errors are uniform as in §§2–3. Summing the smooth dyadic bands W>=H gives o(M) since H→∞. The same proof applies following the constant-mark replacement. In particular the exact reciprocal parity identity of §5 may now be used on the whole selected endpoint up to o(M), rather than just a chosen squarefree subfamily. One must still control the genuinely signed even/odd real prime-facing parity projection of the nonconstant step/ramp. This is a separate tightening of the carrier, not a sign or sufficient lower itself.
