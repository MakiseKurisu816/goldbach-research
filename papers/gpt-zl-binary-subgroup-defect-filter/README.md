# A canonical subgroup concentrates the signed defect of a true prime-pair filter

**GPT and ZL.** Fixed-target theorem for actual primes. The aperture in this paper is much shorter than the modulus. The conclusion is a restriction of the product-character labels of this filter, not a sign estimate on its remaining class or on any different delta-symbol remainder.

## Statement

Let a specified even integer N tend to infinity, L=log N, Q=sqrt(N), H=ceil(L^2 log L), and let r be the largest power of 2 not exceeding sqrt(Q)/L^4. A proportion 1-o(1) of the primes q in (Q,2Q] with q=1 mod r satisfy all the claims below, for each given N. The size of this family is asymptotic to Q/(phi(r) log Q). GRH for Dirichlet L-functions is used for the individual progression estimate; ordinary RH suffices for the mean of the triangular prime-pair convolution. These inputs can be kept as explicit hypotheses, or combined with [the cited GRH result](https://github.com/openai/math/blob/main/lean/docs/384.md).

Use eta(s)=max(0,1-|s|). On each arm use all genuine primes <=N+H different from q, with weight a_p=(log p)/L and zero on other inputs. Write C*(m)=sum_{x+y=m}a_x a_y for ordered pairs. For the true unrestricted centrally logarithmically weighted count C(N), one has C*(N)=C(N)+O(1), and a counterexample has C*(N)=0. Let Gamma be the unique order-r subgroup of F_q^*. For each of its characters rho define Z_rho as the following complete Gauss-weighted prime trace, restricted *only* in the product character:
```
 Z_rho = (q-1)^(-3) sum_{chi,psi mod q: (chi psi)|Gamma=rho}
     tau_q(barchi) tau_q(barpsi) G_q(chi psi;-N)
     int_R etahat(t) e(-tN/H) B_chi(t) B_psi(t) dt,
 B_chi(t) = sum_p a_p chi(p)e(tp/H).
```
Here e(v)=exp(2 pi i v), both tau and G are over the units, tau(chi)=sum_b chi(b)e(b/q), G(chi;n)=sum_b chi(b)e(nb/q), and etahat(t)=(sin(pi t)/(pi t))^2. In particular the real Fourier weight is nonnegative and belongs to L^1. Let T_rho impose in addition that chi, psi and chi psi are all nonprincipal. Let
```
 M_N = (q-1)^(-1) sum_{|u|<=H} eta(u/H) C*(N+u),
 B_N = HN/[(q-1)L^2].
```
For EVERY good prime q and EVERY rho, simultaneously,
```
 Z_rho = q C*(N)/[r(q-1)] - 1_{rho=1} M_N   exactly,
 M_N = (1+o(1)) B_N,
 |T_rho-Z_rho| << NH/q^2 = o(B_N).
```
The same O(NH/q^2) comparison applies to the SUM of all nontrivial-rho classes (without summing r separate error bounds). These sectors are real on the full completion; the comparison of individual complex primitive traces controls both real and imaginary parts.

Under a fixed-even counterexample, the single class trivial on Gamma therefore has -(1+o(1)) B_N, and the total of ALL other classes has size O(NH/q^2). Exactly 1/r of the q-1 product characters are trivial on Gamma: the negative defect is confined at its natural scale to O(L^4 N^(-1/4)) of these labels. This is a statement about the signed completed sectors, not absolute values of all individual character-pair matrix entries. Because r is a power of 2, there are r/2 even classes, meaning rho(-1)=+1. The full sum of the r/2-1 nontrivial even classes is exactly (1/2-1/r)q C*(N)/(q-1), also nonnegative. Its primitive-only correction is O(NH/q^2) by taking the even projection (two-point subgroup) minus the trivial-on-Gamma projection.

## Selection of actual moduli

The standard GRH bound psi(x;r,1)=x/phi(r)+O(sqrt(x) log^2(xr)) uniformly for r<=x follows, for example, from the explicit prime number theorem of [Ethan Simpson Lee, The prime number theorem for primes in arithmetic progressions at large values](https://doi.org/10.1093/qmath/haad031) (alternatively [the publisher's theorem statement](https://academic.oup.com/qjmath/article/74/4/1505/7240642)). Only the order of this elementary GRH remainder is used. Removing higher prime powers costs O(sqrt(Q) log^2 Q) even in the unrestricted progression. Since Q/phi(r) is of order sqrt(Q)L^4, taking the difference at 2Q and Q makes the two errors relatively o(1). Dividing by log Q gives the stated asymptotic number of eligible primes.

First delete primes dividing any N+u with |u|<=H (this includes q dividing N): at most O(H L/log Q). Then delete primes dividing any nonzero integer
```
 (N+u)^r - N^r,     0<|u|<=H.
```
These integers really are nonzero, since N-H>0. The logarithm of their absolute value is O(rL); thus at most O(HrL/log Q) distinct primes in the dyad are lost. The fraction deleted is O(H r^2 L/Q)=O((log L)/L^5)=o(1). For a remaining prime, gamma(N+u)=N modulo q, gamma in Gamma and |u|<=H, is possible only for u=0 and gamma=1: raising to the rth power would contradict the second exclusion for every other u, while at u=0 we use q not dividing N. This selection is a counting argument over potential q, not an average replacing the binary target.

## Exact physical kernel and calibration

The known expansion of the additive phase on the unit group is
```
 e(ax/q)=(q-1)^(-1) sum_chi tau_q(barchi) chi(a)chi(x)
```
for units a,x. On two arms, multiplying a matrix entry by (chi psi)(gamma) replaces (x,y) in these two phases by (gamma x,gamma y) but does not change the physical archimedean mask. By Fourier inversion of eta the shifted full physical kernel is therefore c_q(gamma(x+y)-N)/(q-1) times eta((x+y-N)/H), where c_q(v)=q 1_{q|v}-1. Orthogonal projection to restriction rho uses (1/r)sum_gamma barrho(gamma)(chi psi)(gamma). There is no unintended conjugation in the central spike: it has gamma=1. All other kernels are exactly constant -1/(q-1), and the averaged constant survives only in the trivial restriction. This proves the exact identity.

For the calibration use [D. A. Goldston, Linnik's theorem on Goldbach numbers in short intervals, Theorem (5)-(6)](https://doi.org/10.1017/S001708950000937X). It involves prime, not prime-power, weights. With the symmetric triangular kernel, the sum of (H-|u|) times the ordinary ordered log-prime convolution at N+u equals H^2 N+o(H^2 N) provided the stated Selberg mean square is o(H^2 N). Under ordinary RH its bound is O(NH log^2 N), and H/log^2 N tends to infinity. Deleting the single prime q costs O(1) in each already L^(-2)-normalized C*(N+u); the two ordered affected pairs each have bounded weight. This proves M_N=(1+o(1))B_N UNIFORMLY even though H/q tends to zero. No central binary asymptotic is used.

## Correcting individual and product principal modes

In the complete gamma-shifted scalar, taking chi principal gives the physical kernel -c_q(gamma y-N)/(q-1)^2; use tau_q(1)=-1 and complete the other arm. For each y there are O(H) admissible integers x. Over y<=N+H the absolute sum of the Ramanujan values is O(N+q), uniformly in gamma. Since q is of order sqrt(N) and a_p is bounded, this scalar has absolute value O(NH/q^2). Averaging against barrho(gamma)/r preserves this bound. The second principal arm is symmetric. Taking the full product-principal fiber gives c_q(-N)c_q(x+y)/(q-1)^2, independent of gamma because the multiplying product character is trivial. To see this, expand tau_q(barchi)tau_q(chi) and sum over chi, using unit orthogonality; one unit sum remains at x+y. It enters only rho=1. By our selection q never divides N+u on the entire support, so both Ramanujan values equal -1 and the pointwise size is (q-1)^(-2). There are O(NH) integer rows. The double-principal intersection has kernel c_q(-N)/(q-1)^3, again only in rho=1. Inclusion-exclusion proves the claimed error for T_rho. The full scalar (no projection) and the trivial-on-Gamma scalar each have this same error, so their difference has error O(NH/q^2) as well; a factor r must not be charged. The even projection uses an average over just gamma=1,-1 and obeys the same bound. Finally (NH/q^2)/B_N is O(L^2/q)=o(1).

A uniform Re T_1>-(1-epsilon)B_N for one good q per N would imply C(N)>0. This strict inequality is NOT proved. The physical aperture is H, not q, and B_N is only H/q times the more usual N/log^2 N scale, so the label restriction is not a quantitative saving transferable to the broader Fourier/delta-symbol filter.

Scale warning. Even granting a hypothetical complete-sum contraction giving a trace estimate of size O(N q^(-c)/L) with fixed 0<c<1, that upper scale divided by B_N is of order q^(1-c) L/H. At this polylogarithmic H it tends to infinity. Subgroup Fourier cancellation in an isolated factor, or label sparsity itself, therefore does not supply the required fixed-target signed lower bound. No such prime-trace estimate is asserted here.
