# Round 39: exact nonunit pole cross on the complete square-root Farey cores

GPT and ZL — January 1, 2027. Independently checked exact transfer. **Conditional on ordinary Dirichlet GRH**, only for the existing literal prime-minus-rank-two receiver and the [logarithmic root-margin predecessor](fixed-even-grh-root-collar-sparse-moduli-primitive-conductor-20270101.md). This gives a signed removal of specified contacts and an exact moving-root Möbius divisor remainder, not a lower bound sufficient for Goldbach. The native fixed-rank receiver with a different floor is not silently identified with this one.

## 1. Oversampled physical grid and overlap

Let N tend to infinity through even integers, L=log N, T=floor(sqrt N), z=exp(L/(log L)^(1+2 epsilon_0)) be the original moving floor. Let Q be the least power of two at least N, and use the oversampled grid Q'=2Q. The physical target Fourier identity is unchanged: central integer rows n,m are in (0,N), so no nonzero multiple of Q' occurs in n+m-N. The shifted offset spacing delta=N/Q' lies in (1/4,1/2]. All Sobolev sampling estimates in the earlier logarithmic-root-margin proof are unchanged up to an absolute constant, because spacing remains bounded above and below; the principal full-lattice Poisson aliases x+y-1=jQ'/N vanish for j nonzero just as before.

Write A(n)=W_A(n/N)P(n), with P literal central primes that are target units. R=W_B(P-a_N B_{2,z}), with the same exact radial ordinary-branch coefficient a_N as the original comparator, not a replacement by 1/2. Under Dirichlet GRH there is no retained exceptional family. All its derivatives on fixed central compact sets are uniformly bounded. B_{2,z} is 1 at actual eligible primes and 2 log p log r/log^2(pr) at actual squarefree target-unit semiprimes pr with both labels >z. M=S(N)N integral(W_A)/L^2.

Fix 0<a<b<=1 and smooth theta supported in [a,b], 0<=theta<=1. Let psi be smooth supported in [-lambda,lambda], 0<lambda<1/2, 0<=psi<=1. We may choose psi positive definite: normalize the autocorrelation of a nonnegative smooth compact bump of half that width, so its ordinary Fourier transform is nonnegative. At reduced a_0/q with q<=T, xi=N(alpha-a_0/q), J_q=N/(q T), take taper theta(q/T) psi(xi/J_q). Distinct reduced centers have disjoint supports since the radius sum divided by their rational separation is <=lambda(q+q')/T<1. Integer lifts handle the circular endpoint. Only q in fixed root dyads are present, not the outer a_0-dependent Farey interstices.

The earlier wide low-denominator deletion, now on Q', has q'<=D=T/L^B with B sufficiently large, width O(N/(q'T)). If a high narrow core q>=aT overlaps a low core q', its distance from the low center is at least 1/(qq')-lambda/(qT)>=(1-lambda)/(q q'), so its absolute low xi is >=c T/q'>=c L^B. The low prime principal Fourier profile decays to arbitrary inverse-log order there; its low shifted-contour residual energy was already log-small by the GRH root-margin estimate. Sum squared donor samples over the overlap using low cores, then Cauchy against the relevant true opposite array or selected pole. For the pole, normalized squared energy on the whole high-core family is O(N L^C) by the per-q principal bound in Round 38 (there are at most O(L) actual prime divisors per q and each pole's per-center amplitude <=O(N/(L phi(q)))). Choose B/derivative order sufficiently large. Thus this overlap costs o(M) even for the selected pole cross term; one may use complete high narrow cores as a separate signed substatistic of the genuine root complement, with that paid overlap. No completion of arbitrary assigned outer cells is asserted.

## 2. The exact physical nonunit receiver pole

At a fixed numerical q and actual central semiprime m_receiver=pr, if a label p divides q then p>z, p does not divide N. There can be at most ONE actual label dividing q: otherwise squarefree pr would divide q, but central pr>q for all q<=T and sufficiently large N. Do not assume it is necessarily the smaller prime near T. Summing over actual eligible p|q is an exact disjoint physical splitting of the nonunit receiver at q. The other label r is coprime to Nq, distinct from p, and >z. The blocked true prime series on r in the residue class character expansion has principal residue exactly 1 at s=1. Its shifted-contour error, for every label p and all root q, is log-small in normalized squared grid norm by the existing GRH nonunit-error deletion; no main pole is included in that error statement.

For each p|q put s=q/p, then the additive phase in r has modulus s. The principal reduced-numerator Gauss coefficient is mu(s)/phi(s). With plus-sign Fourier convention in physical transforms and x=n/N put
  G_N(y)=2 a_N(y) W_B(y) L^2/log^2(Ny).
The receiver nonunit principal term for p is exactly
  - N log p/(p L^2) * mu(s)/phi(s) * integral_0^infty G_N(y)e(xi y)dy.
Indeed the log r of the blocked prime Dirichlet series supplies residue 1 after retaining the actual 2 log p log r/log^2(pr) weight. G_N is nonnegative in the ordinary branch. This is the genuine nonunit pole of R, not a divisor proxy.

A contributing s is squarefree since mu(s) is nonzero. If p divides s, q has p^2 with p>z. Numerical moduli q<=T with such a divisor have count <=T sum_{p>z}1/p^2=O(T/z), which is log-small to every fixed order. The Round 38 per-modulus energy bound for both true arrays and principal terms removes these q even with arbitrary assignments, hence also removes this selected pole on complete cores by Cauchy. We can restrict to q=p s squarefree, (p,s)=1. If q is nonsquarefree for a prime other than p then this pole vanishes. All q-squarefree weights below are literal. No two eligible labels can be counted twice within a single actual row just because several p divide its numerical q.

## 3. Exact shifted-grid Poisson and all aliases

Let B_j=N+jQ', j any integer, X=T/p, u=s/X=q/T. Define
  Phi_{x,j}(u)=theta(u) integral G_N(y) [(N/T^2)/u] psi_hat([(N/T^2)/u](1+jQ'/N-x-y)) dy,
where psi_hat(v)=integral psi(r)e(-vr)dr. All derivatives in x,u on the fixed compact supports are O_{A,k}((1+|j|)^(-A)) for every fixed A and derivative count k. This follows from smooth compact psi and bounded Q'/N in [2,4), with u uniformly separated from 0. In particular if psi_hat>=0 then Phi>=0.

Here is the normalization check. Around a_0/q the offset is xi=delta k-N a_0/q and the source-target factor is e_q(-(N-n)a_0)e(xi(x-1)). Shifted Poisson
  sum_k f(delta k-N a_0/q)=delta^(-1) sum_j e_q(-jQ'a_0) f_hat(j/delta)
multiplies the pole prefactor N/Q' by delta^(-1), giving EXACTLY 1. The Fourier transform of psi(xi/J_q)e(xi(x+y-1)) at j/delta is J_q psi_hat(J_q(1+jQ'/N-x-y)). Hence the complete reduced numerator sum is c_q(B_j-n)=c_p(B_j-n)c_s(B_j-n). This includes the high-width aliases, not just j=0. Because Q'>N, B_j is nonzero for every integer j; in the original Q grid N=Q,j=-1 would be a special B_j=0 alias and cannot be omitted.

Thus the exact selected cross with the true physical prime donor is, up to the already-paid sparse nonsf/overlap/shifted-error terms,
  S_np= -sum_{j,p>z,p not dividing N} [log p/(p L^2)] sum_n A(n)c_p(B_j-n)
         sum_{s squarefree,(s,p)=1} [mu(s)c_s(B_j-n)/phi(s)] Phi_{x,j}(s/X).
The support s<=X ensures p<=T. There is no replacement by an incomplete numerator sum, no assumption of separate label probabilities, and no deletion of arbitrary outer root masks. Terms |j|>N cost an arbitrarily small power of N by the displayed rapid j decay and elementary polynomial bounds on the remaining finite sums (p,s,q<=T,n<=N). All estimates below can take |j|<=N and sum the (1+|j|)^(-A) factors.

## 4. A harmonic estimate used in the recombination

For any fixed compact multiplicative interval s~X, sum 1/phi(s)=O(1) uniformly for X>=1: use s/phi(s)=sum_{d|s}mu²(d)/phi(d) and harmonic summation; the endpoint error is O(log(2X)/X). We will use this for exactly the numerical dyads selected by theta.

## 5. Exact recombination of the whole cross (stronger than the subset criterion)

Let f_{j,u}(x)=W_A(x)Phi_{x,j}(u), supported centrally in x and compactly in u. Put
  V_{j,u}=N integral f_{j,u}(x)/log(Nx) dx,
  S_{j,u}(m;B)=sum_{n congruent B mod m, central target-unit prime} f_{j,u}(n/N),
  E_{j,u}(m;B)=S_{j,u}(m;B)-1_{(m,B)=1} V_{j,u}/phi(m).
Under ordinary Dirichlet GRH, standard pointwise prime progression bounds with smooth partial summation give |E|<=C_A sqrt(N)L^C(1+|j|)^(-A) uniformly m<=T and |j|<=N and all fixed u in support. Nonunit classes have no central prime equal to a prime factor of m, so both pieces are zero there. Removing the finitely many possible central primes dividing N costs O(1) before alias scaling. V and its derivatives in u are O_A(N/L*(1+|j|)^(-A)).

Expand c_p(b)=p*1_{p|b}-1 and, for sf s,
  mu(s)c_s(b)/phi(s)=sum_{d|s,d|b}mu(d)d/phi(s).
Put s=d t, require p d t squarefree, u=p d t/T. Then exactly
  S_np= -sum_{j,p>z,p not dividing N} log p/(pL^2)
       sum_{d,t:pdt squarefree} mu(d)d/phi(dt)
          [p*S_{j,u}(pd;B_j)-S_{j,u}(d;B_j)].
The test theta(u) provides all necessary support, so d t~X=T/p.

For the paired principal contribution local identity is
  p*1_{(pd,B)=1}/phi(pd)-1_{(d,B)=1}/phi(d)
    = - c_p(B)/(p-1) * 1_{(d,B)=1}/phi(d).
The full d|s sum of mu(d)d/phi(d) with (d,B)=1 equals c_s(B)/phi(s), prime-by-prime. Hence the absolute principal cost is at most
  O_A(N/L^3) sum_j (1+|j|)^(-A) sum_p log p/p * |c_p(B_j)|/(p-1)
       sum_{s~T/p} 1/phi(s).
The uniform dyad harmonic bound of §4 applies; for B_j nonzero, |B_j|<=O(N^2), the p sum is O(L/z), since p not dividing B_j contributes log p/(p(p-1)) and p dividing B_j contributes log p/p with sum log p<=log|B_j|. Thus O(N/(z L^2))=o(M). This paired principal estimate needs NO polynomial restriction on X.

For each d, sum_{t:d t~X,(d,t)=1} d/phi(dt) <= C d/phi(d) by the same dyad bound. Sum_{d<=Y} d/phi(d) <= C Y for Y>=1 by its divisor identity, and zero for Y<1. Applying individual GRH E estimates, the entire -S(d) discrepancy branch costs O(N L^C sum_{p>z}log p/p^2)=O(N L^{C+1}/z)=o(M); we used X=T/p. For the p*S(pd) branch introduce smooth eta(v), 0<=eta<=1, eta=0 for v<=1, eta=1 for v>=2, with K sufficiently large fixed. Its low part (1-eta(pd L^K/T)) has d<=2X/L^K. Same sum yields O(N L^{C-K-1}) after sum_p log p/p=O(L); increase K to obtain o(M). The exact remaining term is
  -1/L^2 sum_{j,p>z,p not dividing N,d,t:pdt sf}
       log p * mu(d)d/phi(dt) eta(pd L^K/T) E_{j,u}(pd;B_j).
Here t<=L^K automatically when eta nonzero because pdt<=T and pd>T/L^K.

Recombine literal root modulus m=pd. The cutoff eta and radial u=mt/T are INDEPENDENT of which eligible prime p|m is marked. On sf m t, mu(d)=-mu(m), d/phi(dt)=(m/phi(m))*(1-1/p)/phi(t). Therefore the entire surviving cross equals
  S_hard= + 1/L^2 sum_j sum_{t<=L^K} 1/phi(t)
          sum_{m: m t squarefree} mu(m) (m/phi(m)) C_z(m)
                 eta(m L^K/T) E_{j,mt/T}(m;B_j),
  C_z(m)=sum_{p|m,p>z,p not dividing N}(1-1/p) log p.
S_np=S_hard+o(M). All radial kernels are explicit above; theta(mt/T) enforces m~T/t. The same s can arise from distinct eligible p in different actual receiver rows, and their original principal marks are now exactly collected in C_z, not duplicated randomly. In particular no arbitrary p-profile assumption is added. This is one moving-target root modulus signed prime progression discrepancy with weighted mu(m), where m is close to square root up to logs. Its sign remains unproved.

## 6. Removing the hard discrepancy's principal term (optional exact physical formulation)

One can also delete the principal subtracted inside E in S_hard using RH (implied by ordinary Dirichlet GRH), thereby writing the hard kernel directly as actual central Möbius divisors of |B_j-n| without a mean. Here is a separate Mellin derivation.

At fixed j,t, let H=B_j t, nonzero |H|<=N^C. The relevant Dirichlet series on Re w>0 is
  A_H(w)=sum_{m squarefree,(m,H)=1} mu(m) m/phi(m)^2 * m^(-w)
        =product_{ell not dividing H}(1-a_ell ell^(-w)), a_ell=ell/(ell-1)^2.
Factor zeta(1+w)^(-1) times H_H(w), with unblocked factors (1-a_ell ell^(-w))/(1-ell^(-1-w))=1+O(ell^(-2-Re w)) and blocked factors (1-ell^(-1-w))^(-1). For fixed strip Re w>=-delta_0>-1/2 this residual product is analytic and uniformly O(N^o(1)), since blocked finite factors contribute at most C_delta^omega(|H|). Small ell factors may have zeros, not poles, and are never divided through in the subsequent marked expression.

The C_z-marked series equals A_H(w) times
  - sum_{p>z,p not dividing N H} (1-1/p) log p * a_p p^(-w)/(1-a_p p^(-w)).
For p>z all local denominators are nonzero in the fixed strip for large N. Compare the summand to log p*p^(-1-w): their difference is absolutely O(log p/p^(2-2delta_0)). The full prime sum log p*p^(-1-w) continues via -zeta'/zeta(1+w) minus proper power terms, absolutely convergent for Re w>-1/2. Removing p<=z costs O(z^delta_0 L^C)=N^o(1), and p dividing N H costs O(L^C) uniformly. At w=0 the possible log-derivative pole is canceled by the reciprocal zeta factor. RH gives no other singularity in Re w> -1/2; on fixed line w=-delta_0+i v standard RH estimates for zeta reciprocal/log derivative give at most polynomial growth in (1+|v|). In particular the marked series has bound N^o(1)(1+|v|)^C there. This uses only the ordinary zeta zero-free half-strip, not arbitrary L-functions.

Apply smooth Mellin inversion to u=m/(T/t) with test eta(u L^K/t) times (L/N)V_{j,u}; support compact [a,b], all fixed derivatives controlled by (1+|j|)^(-A) times fixed log powers. Shift to Re w=-delta_0. This gives weighted m sum O_A((T/t)^(-delta_0) N^o(1)(1+|j|)^(-A)) for each t<=L^K. Multiplying back V's scale N/L and the prefactor 1/L^2, summing reciprocal phi(t) and aliases yields o(M). Thus S_hard also equals, up to o(M),
  +1/L^2 sum_{j,n} A(n) sum_{t<=L^K} 1/phi(t)
      sum_{m||B_j-n|, m t squarefree} mu(m) (m/phi(m)) C_z(m)
          eta(m L^K/T) Phi_{x,j}(mt/T).
Here The condition on m means m divides the positive integer |B_j-n|, NOT exact valuation. Oversampled grid ensures B_j-n never zero on central support. The only prime distribution step was in the earlier removal of low/small-modulus discrepancy, under explicit Dirichlet GRH.

There is a true odd-parity cancellation subbank in this last physical expression. If b=|B_j-n| is squarefree, mu(b)=-1, and (b,t)=1, complementary divisors m and b/m have opposite mu. Whenever BOTH are in actual radial support, pair the minimum of their nonnegative weights (m/phi(m)) C_z(m) eta Phi, and it cancels EXACTLY. No equality of these weights is assumed, and their differences, pairs with an absent complement, squareful/even-rank b and arbitrary outer root frequency cells remain. For j=0,t=1,b=N-n central, both complementary divisor sizes can indeed be comparable to T; t>=2 requires the stated actual support check. This is an exact physical signed cancellation, but we do not claim sufficient mass or the sign of the remainder.

## Scope and limitations

The remaining root-scale signed prime distribution problem remains unresolved: the dense genuine moving-root Möbius modulus signed sum in section 5 (or actual same-target divisor sum in section 6) is not bounded at the needed comparator threshold. Standard GRH per modulus and ordinary averaged-residue variance do not establish it: at m~sqrt(N), sqrt(N) individual prime AP errors times ~sqrt(N) moduli lose the required log powers. Fixed target B_j and the actual signed weight are essential. Sparse moduli, complete narrow cores and physical subfamily removals here cannot be substituted for arbitrary a-dependent Farey outer assignments. No Goldbach proof, no unconditional GRH verification, no unearned additive combination of different comparator reserves is claimed.
