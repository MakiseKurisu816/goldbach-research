# A real high-rough rank-three witness reduced to a single signed Type II term

**GPT and ZL.** Same fixed even target, actual opposite prime, and unchanged [flat degree-five weight](../gpt-zl-binary-flat-midpoint-favorable-middle/README.md). The short main and true terminal-prime Type I terms can be paid. The remaining genuinely signed Type II comparison is not proved. No true positive count of this witness or binary Goldbach lower bound is claimed.

## Part I. The short divisor main in the actual opposite prime arm

This proves an asymptotic for a signed *part* of a precisely measurable real parity-breaking test. The long signed terms that could cancel it are not estimated. It does not give a positive count of these actual triples and is not a proof of Goldbach.

Fix even N, L=log N, the original smooth central W and M=S(N)J_N. Take genuine primes q,r with
`N^.081<q<=N^.108,quad N^.109<r<=N^.159,quad (qr,N)=1.`
Put d=qr, let s be a genuine prime with W(ds/N) nonzero, and put p=N-ds, still a central integer. Both q and r are distinguishable by their intervals and the angular exponent of s is in [.733+o(1), .810+o(1)]. The cofactor is a real prime, not a rough proxy. Define
`A_N=sum_{q,r,s} W(ds/N) log(s) Lambda(p)`.
After removing the power-small p prime-power contribution, A_N is exactly the weighted population of actual odd, physical rank-three rows with these two tags and P(p)=1. This excludes G_w by construction. The flat rank-three score on this box obeys R/w>.0576 for all sufficiently large N: the exact value is 60xyz(2(x²+y²+z²)-1) in physical angles. Its positive factor in parentheses is minimized at x=.108,y=.159,z=.733, and xyz is at least (.081)(.109)(.733)+o(1), giving the explicit lower .05765003828856+o(1). Prime powers p other than primes can contribute at most N^(1/2+o(1)), because p fixes ds, which has only a bounded number of these literal representations (or simply use divisor bounds). No extra prime-counting assumption is used in this conversion.

Expand the p arm by its exact Mangoldt identity `Lambda(p)=-sum_{e|p} mu(e) log(e)`. Set H=N^(1/2-epsilon), with fixed sufficiently small epsilon>0. Then
`A_N=A_0(N)+L_N+o(S(N)N)`, where the true signed literal long term is
`L_N=-sum_{q,r,s}W(ds/N)log(s) sum_{e|N-ds,e>H}mu(e)log(e)`
and the positive main is
`A_0(N)=S(N)N*integral W*log(108/81)*log(159/109)`.
The angular harmonic coefficient is .1086161846023039..., not an asserted new prime-pair value. To prove a genuine positive odd population it would suffice to estimate this one true long signed term, for example L_N>=-.5 A_0(N) for all sufficiently large fixed even N. That hypothetical estimate implies at least .10861618/(2*.81) M of true weighted rank-three incidence and a flat-positive reserve >.00385 M. It is not proved here.

## Proof of the actual e<=H payment

In this range `(e,Nd)=1` on actual rows: any factor shared with d contradicts d being a target unit, and any factor shared with N forces the true terminal prime s to divide e, impossible since s>N^(.733+o(1))>H. Thus the row is s≡N/d modulo e. Split d∼D and e∼E into dyadic blocks, put X=N/D, and use a constant number of s∼X subintervals (original W has fixed central support). The coefficient alpha_d of tagged products is bounded by one. For the nonprincipal terms in the character expansion the exact sum takes the form of
`sum_{e∼E,(e,N)=1} b_e/phi(e) sum_{chi nonprincipal mod e} bar(chi)(N) sum_d alpha_d chi(d) sum_{s prime}log(s)chi(s) W(ds/N)`,
where `b_e=-mu(e)log(e)`, |b_e|<=L. For primitive conductors c<=L^B perform bounded-variation partial summation in s directly for each d and use Siegel--Walfisz, with arbitrary logarithmic saving. The induced character on prime s equals its primitive parent exactly, since s>e. Counting these characters per e by L^(2B), and summing the e reciprocal normalizers, gives O_A(N L^-A) by increasing the saving in SW.

For remaining primitive conductors c∼R, Mellin-separate W(ds/N), with an integrable transform and no loss in the l2 norms. Do not replace an imprimitive character by its primitive parent on d without the following correction: its value is chi*(d)1_(d,e)=1. Expand that indicator as sum_{f|d,f|e}mu(f), then freeze f. Write d=f d', so d'∼U with U comparable to max(1,D/f); the separated coefficient remains bounded. If (c,f)>1, chi*(f)=0 and the term disappears. Else c f|e. The sum of 1/phi(e) over e∼E divisible by cf is O(L^C/(cf)), also when cf is comparable to E; if cf>2E it vanishes. Thus after bounding the b_e by L it is enough to pay a primitive conductor average with factor O(L^C/(Rf)). Cauchy and the multiplicative large sieve on the two independent coefficient arrays d' and s give
`(L^C/(Rf))*sqrt(U X (U+R²)(X+R²))`.
The tag powers imply U<=X and UX≪N/f. This expression is bounded, in the respective ranges R<=sqrt(U), sqrt(U)<R<=sqrt(X), and sqrt(X)<R<=E, by
`L^C N/(R f²),quad L^C (N/sqrt(D))/f^(3/2),quad L^C E sqrt(N)/f^(3/2)`.
Summing f is harmless by convergent reciprocal powers (f in fact is 1, q, r, or qr). The small-R lower cutoff L^B, D>=N^(.190+o(1)), and E<=N^(1/2-epsilon) make the nonprincipal total O_A(N L^-A), even after summing dyadic blocks. This uses moving residue N itself; no fixed-shift theorem or new distribution claim for individual residues is invoked. In particular it pays a genuine range past the individual square-root point `sqrt(X)` of the long s-slot.

For the principal contribution, ordinary prime PNT and partial summation give X times integral W for the correctly normalized individual X=N/d, with any fixed logarithmic saving. Summing the harmonic b_e/phi(e) costs only a fixed power of L. The remaining exact signed harmonic main is
`-sum_{e<=H,(e,Nd)=1}mu(e)log(e)/phi(e)=S(Nd)+O_A(L^-A)`
uniformly. One elementary justification writes F(s)=sum_{(e,Nd)=1}mu(e)e^(-s)/phi(e)=J(s)/zeta(1+s). At unexcluded primes the higher coefficients of J are h(p^k)= -1/(p^k(p-1)); at primes dividing Nd they are p^-k. The total absolute harmonic and log moments at exponent zero are polylogarithmic, uniformly by splitting the excluded primes at L, and sum |h(m)|m^(1/4)=N^o(1). Convolve with mu(k)/k, split m at sqrt(H), and use ordinary Mobius PNT in the two logarithmic harmonic partial sums: sum mu(k)/k tends to zero and sum -mu(k)log(k)/k tends to one, both with arbitrary log savings. The tail in m is power-small; the main J(0) is exactly S(Nd). Finally S(Nd)/S(N)=1+o(1) uniformly as the additional tag primes exceed N^.081, and excluding tags dividing N in the two reciprocal Mertens sums costs O(L/N^.081). This supplies A_0(N) as stated.

## What remains genuinely signed

Writing e=(N-ds)/b changes the unpaid term to b<=N^(.5+epsilon), with e>H and argument mu((N-ds)/b), on the true prime s. This is not a new free rough probability. The screened integer e itself is *not* required .080-rough: unlike directly amplifying small prime divisors of a high-rough n, a small-prime parity amplifier is not identically zero here. Existing fixed-shift estimates nonetheless do not cover this moving, reflected relation with both b and d varying. Neither ordinary/marked linear-sieve walls nor the known Gram data estimate its negative tail.

## Part II. Narrower actual witness box and live coarse gate

Preserve the real literal rank-three witness with q angles (.081,.103], r angles (.105,.136], d=qr, s prime, p=N-ds and original W. Let H=N^.495, z_0=exp(L^.04), z_1=exp(L^.1). This note gives an exact reorganization of the unpaid true term with a useful very small roughness gate, and proves cancellation of its Cramér reference in that gated form. It does not compare the true terminal prime and its reference.

## Keep a genuine roughness gate on the expanded p argument

Since p is tested by Lambda, inserting Q_0(p)=1_{P^-(p)>z_0} removes at most a power-small prime-power contribution from the full rank-three target. Expand -sum_{e|p}mu(e)log e as before, but retain Q_0(p) on every term. For short e<=H, restrict e to z_0-rough and impose p rough by Bonferroni on a distinct small word f. For primes at most z_0 that divide N the congruence p≡0 cannot occur on these actual rows (q,r target units, s prime much larger than z_0). Thus f can omit primes dividing N. Its order is a suitably large multiple of log L, and ef<=N^.495+o(1), with bounded multiplicity; the true prime-product BV on the real q,r,s source at residue N applies. Bonferroni absolute errors are paid by true positive BV counting on the next order, before any Mobius coefficient. The independent Euler product's Bonferroni error is bounded by (sum_{l<=z_0}1/(l-1))^k/k!; the unsigned e harmonic costs only fixed powers of L.

The short main still gives the whole same A_0(N), since
 `V_N(z_0) F'_{Nd,z_0}(0)=S(Nd)`.
Here F is the signed reciprocal-phi series over z_0-rough squarefree e prime to Nd, V_N(z_0)=prod_{l<=z_0,l not dividing N}(1-1/(l-1)), and the extra removed Euler factors in F'(0) are exactly the inverses of V_N. The elementary convolution proof of the truncated first derivative from the earlier note remains valid: at negative exponent -1/sqrt(L) the coefficients of the regularized Euler product have polynomial-L absolute norm, since p<=z_0 implies p^(1/sqrt(L))=1+o(1); the exceptional Nd primes above z_0 or up to L^2 are bounded by the same reciprocal product arguments. Splitting at sqrt(H) hence gives an exponentially log-small weighted tail for the convolution; ordinary Mobius PNT handles the short side.

Consequently, up to o(N), the exact unpaid true statistic is the physical switched long term with p=b e, e>H, and BOTH b,e free of primes <=z_0; target p rough means exactly these two conditions. In particular there is no arbitrary dense medium b, and the e arm has a live small-prime window: the genuinely larger subpower exp(L^.1)-range has not been ruled out by this coarse gate. This contrasts with directly amplifying a .080-power-rough integer, where all such existing subpower marks vanish identically.

## Its doubly gated Cramér long reference is still negligible

Replace log(s)1_prime(s) by C_{z_1,N}(s), the small-prime Cramér sieve on s excluding primes dividing N. Hold b, already z_0-rough. Expand the two roughness gates on s and e using separate upper Bonferroni polynomials with respective small squarefree labels f and g. The product approximation error is bounded by E_f+E_g+E_f E_g with E_f,E_g the respective positive next-order incidence polynomials (each upper Bonferroni is at most 1 plus its error polynomial). Thus no unbounded product of signed polynomials is used. Every nonempty joint incidence has e≡N/b mod df and g|e. Here (b,df)=1, df is a target unit, and (g,df)=1; overlap g,f would force a factor of N among f, impossible. The positive lattice count is O(N/(b d f g)+1), so the reciprocal-mass next-order errors are arbitrarily log-small. Rounding costs at most N^(.505+.239+o(1)).

In the main terms write e=g v and retain mu(g)mu(v)1_(v,g)=1. Factor the last coprimality via the ordinary convolution of mu with h_g supported on integers with all factors dividing g, h_g=1 there. Then v=h v' termwise; gcd(h,df)=1, so the v' residue is reduced. For h<=N^.005, the e-derived length N/(b g h) is >=N^(.490-o(1)), and modulus df<=N^(.239+o(1)) is uniformly below its square root with fixed power slack. The true maximal Mobius BV (previous note) gives arbitrary log saving; sum b,g,h by their reciprocal weights, bounded by fixed log powers. For h>N^.005, at sigma=1/2 the absolute Euler series sum h_g(h)/h^sigma is N^o(1) uniformly in g (log g=O(L^.04 log L)). Trivial progression counting therefore costs a power-small harmonic main and a rounding total
 `N^(.239+o(1)) sum_{b<=N^.505} (N/b)^.5 <= N^(.9915+o(1))`.
Smooth radial and log(e) weights cost at most fixed log factors as before. Thus the doubly gated Cramér switched long term is o(N). The only unestimated term is the same true switched long measure with terminal weight log(s)1_prime(s)-C_{z_1,N}(s), on actual d,b,e and their equation b e+d s=N, with b,e z_0-rough and e>H.

This is still a genuine prime comparison, not an independence conclusion available from the paid reference. The full high-rough rank-three witness and Goldbach are both unresolved here.

## Part III. Actual terminal-prime Type I payment on the narrower box

Keep the exact q,r box .081--.103 and .105--.136 in the preceding parity-witness notes, d=qr, p=N-ds, W, H=N^.495, and Q_0(u)=1_{P^-(u)>z_0} for z_0=exp(L^.04). The short part of Lambda(p) gives A_0=S(N)N integral(W) log(103/81)log(136/105). The genuinely switched long part p=be, e>H remains, but its two **actual** Vaughan Type I sums on the terminal Lambda(s) are now proved negligible. This does not bound the remaining genuine Type II sum and does not establish odd population or Goldbach.

We can put Lambda(s) in place of log(s)1_prime(s), since with d<=N^.239 the prime-power complement costs a power even with the divisor multiplicity in the long e sum. We may retain (s,N)=1: any actual prime s> N^.761+o dividing N contributes at most a single s and hence power-small total. Then p, b, e are also units to N, as d is a target unit. We may retain Q_0(s) throughout since its only effect on Lambda(s) is to omit small-base prime powers. We already have Q_0(b)Q_0(e) from the preceding exact p-side rough-mask identity.

Take U=V=N^.002. Since s is central on its true scale N/d and much larger than V, ordinary Vaughan's identity for its log prime weight writes
 `Lambda(s)=T_1(s)-T_2(s)+T_3(s)`,
 where
 `T_1(s)=sum_{m k=s,m<=U}mu(m)log k`,
 `T_2(s)=sum_{a ell k=s,a<=U,ell<=V}mu(a)Lambda(ell)`,
 `T_3(s)=sum_{a t=s,a>U,t>V}mu(a)c_V(t),quad c_V(t)=sum_{ell|t,ell>V}Lambda(ell)`.
This is an exact identity, with no assumption on future terminal prime comparison.

## Type I on the true signed switched line

For either Type I term write s=m k, m<=UV=N^.004. In T_2 the grouped coefficient of m is bounded by sum_{ell|m} Lambda(ell)=log m. In T_1 the extra log k is handled by partial summation on the original smooth central support, of total variation O(L). Q_0(s) means both m,k are z_0-rough. Retain Q_0(m) on the fixed coefficient, and Bonferroni-expand k-roughness via f|k and e-roughness via g|e, both with K log L small prime labels. The target-unit condition on s permits omitting target primes from the k sieve, since (m k,N)=1; the same applies to e. The product approximation can be upper-bounded by the positive next errors E_f+E_g+E_f E_g; no product of two signed binomial lower approximations is taken.

The genuine equation is
 `be+d m f k'=N`,
 so the fixed b,d,m,f block requires e≡N/b modulo d m f. If b shares a factor of dmf this congruence has no solutions because dmf is a target unit. If g shares a factor of dmf the condition g|e is likewise impossible. Thus both the e progression and all surviving divisions by g are in reduced classes. All positive error counts with labels f,g are bounded by O(N/(b d m f g)+1). Summing reciprocal next-order weights is arbitrarily log-small, harmonic b,d,m totals cost fixed log powers, and rounding loses at most N^(.505+.239+.004+o(1))=N^(.748+o(1)). This also pays the T1 logarithm and T2 log-bounded coefficient.

For a main term substitute e=g v and write the literal mu(e) times its target-unit gate as mu(g)mu(v)1_(v,Ng)=1. Convolve the latter with the unit-removal factor h supported on primes of Ng; it has coefficient 1 on its semigroup. These primes do not divide dmf on any surviving row, so every v/h progression remains reduced. For h<=N^.004, the true variable length N/(b g h) is at least N^(.491-o(1)), and the modulus dmf<=N^(.243+o(1)) falls strictly below its square root. At a fixed b,g,h the modulus identifies d,m,f: the two genuine largest tags determine d; m is z_0-rough and dwarfed by the tags; f has only primes at most z_0; the possible argument m=1 is included. The maximal Mobius BV bound used in the Cramér reference note therefore pays the genuine weighted remainder. The variation in x=(N-be)/N and the log e, log k factors costs fixed log powers. Sum b,g,h by their reciprocal harmonics, again only fixed log powers.

For the tail h>N^.004, the absolute Euler moment at exponent 1/2 for its Ng-supported semigroup is N^o(1) uniformly: log Ng is O(L), and splitting its primes at L^2 bounds its product by exp(o(L)). The harmonic main is thus power-small, while rounding after holding b is <= N^(.239+.004+o(1)) (N/b)^.5. Summing b<=N^.505 gives N^(.9955+o(1)), so this correction also has power slack. This proves that both true Type I weights on the e-Mobius line contribute O_A(N L^-A) for arbitrary fixed A.

## The remaining physical statistic

Define T_N on
 `be+d a t=N,quad e>H,quad d=q r` (the same true tags),
 `a>U, t>V,quad Q_0(b e a t)=1,quad (d b e a t,N)=1`,
 with exact signed coefficient `mu(e)mu(a)c_V(t)log(e)W(1-be/N)`.
Then the original two-prime-in-the-long-slots weighted rank-three count satisfies `A_N=A_0-T_N+o(S(N)N)`. The negative sign comes from the opposite-prime Mangoldt divisor identity; the two true Type I sums are already paid. An arithmetic upper `T_N<=.5A_0` uniformly on fixed even targets is one clear sufficient parity-breaking next threshold, not yet proved. Unlike the fixed shift literature the determinant is still the moving N, d is a genuine medium prime product, and a,t retain actual cutoff and roughness restrictions. These features must be kept in any Type II transfer.