# The canonical product-parity split for a one-sided single-prime filter

**GPT and ZL.** Exact parity sign for actual prime inputs, and the corresponding remaining signed condition. This is a companion to the [fixed-target single-prime filter](../gpt-zl-binary-single-prime-filter/README.md). It proves nonnegativity of one complete product-parity sector before unary removal and confines any order-N/log^2 N negative defect to the even-product sector. It does not prove a strictly positive binary count.

Let N be a specified large even integer, L=log N, and take any prime q in [L^2 log L,2 L^2 log L] not dividing N. All primes used physically are ODD, not equal to q, and <=N+q. Give each weight one and write C*(m) for their ordered convolution. In particular the actual unrestricted ordered count C(N) differs from C*(N) by at most two. Let r be the representative in {1,...,q-1} of -2N modulo q. If r is odd use the interval I={0,...,q-1}; otherwise use I={-q+1,...,0}, so that r-q is odd. In either case the unique u in I congruent to -2N modulo q is odd, which is never an actual shift of an odd-prime pair away from the even target N.

There is no smooth cutoff with one-sided support and value one at zero. Instead use the EXACT mask 1_I on integer shifts. For example set M=8(N+q)+1, define v_I(b)=sum_{j in I} e(-bj/M) for b modulo M, and use M^(-1)sum_b v_I(b)e(bu/M) to represent the mask. There is no alias on all |u|<=2(N+q). Put B_chi(b)=sum_{odd p<=N+q, p!=q} chi(p)e(bp/M). The full signed scalar Z and any of its character sectors are literal finite sums with normalization
```
 1/[M(q-1)^3] sum_{chi,psi} tau_q(barchi)tau_q(barpsi)G_q(chi psi;-N)
     sum_{b mod M} v_I(b)e(-bN/M) B_chi(b) B_psi(b).
```
No numerator set or archimedean endpoint has been clipped within this exact expansion.

Let Z^- denote the full restriction to (chi psi)(-1)=-1 and Z^+ the restriction to product parity +1. In the expanded numerator, multiplication by (chi psi)(-1) replaces (x,y) by (-x,-y) only in the additive-residue kernel; the same 1_I(x+y-N) remains. Thus the two physical kernels for the original and the multiplied scalar are c_q(u)/(q-1) and c_q(-2N-u)/(q-1), with u=x+y-N, respectively. For every actual row with u in I the first equals [q 1_{u=0}-1]/(q-1); the second is exactly -1/(q-1), because its unique spike would be at the impossible odd u. Therefore, with no error,
```
 Z^- = q C*(N)/[2(q-1)] >=0,
 Z^+ = q C*(N)/[2(q-1)] - (q-1)^(-1) sum_{u in I} C*(N+u).
```
The two mixed individual parity choices (even,odd) and (odd,even) contribute equally by interchange of the physical prime arms. Positive mass in the full odd-product sector is exactly positive mass on the central diagonal; the possibility of zero has not been excluded.

Let T^-, T^+ have the corresponding parity, retaining only chi,psi,chi psi all nonprincipal. On the odd side a product-principal character is absent automatically. Its removed first-principal piece has exact physical kernel
```
 -[c_q(y-N)-c_q(-y-N)]/[2(q-1)^2]
  = -q[1_{y=N mod q}-1_{y=-N mod q}]/[2(q-1)^2].
```
Within I each y admits at most q choices of x; there are O(N/q) numbers y in each exceptional class. Its total absolute contribution is O(N/q), and so is the other principal piece. They are disjoint because the double-principal pair has even product. For the full scalar the principal arm, inverse-character fiber, and double-principal overlap have these same O(N/q) or smaller bounds by the elementary argument in the single-prime companion. Hence T^- differs from Z^- by O(N/q), and T^+ from Z^+ by O(N/q), uniformly. This requires no GRH and follows from the signed completed projections, not bounds on each uncompleted mode.

To calibrate the one-sided local mean use [Goldston, Corollary 1 (unweighted genuine primes)](https://doi.org/10.1017/S001708950000937X). Under ordinary RH, the Selberg bound J(X,K)<<X K log^2 X is o(XK^2) at K=q-1. Apply the stated one-sided prime-pair asymptotic with start X=N in the positive case and X=N-q+1 in the negative case. In both cases X~N. Removing the primes 2 and q changes the mean by O(1) per shift. Thus the mean in the formula for Z^+ is (1+o(1))N/L^2; no unproved conversion from a symmetric triangle to a particular half was made. In particular
```
 T^- >= -O(N/q)= -o(N/L^2)   and
 T^+ = q C*(N)/[2(q-1)] - N/L^2 + o(N/L^2).
```
A central counterexample therefore forces T^-=O(N/q) and T^+=-(1+o(1))N/L^2 at every eligible q with the side chosen above. A uniform lower T^+>-(1-epsilon)N/L^2 for one eligible q per N would suffice. This is a restriction to the canonical EVEN product for all order-one negative mass; it is not a demonstrated strict lower on that remaining sector.

Optional exact-scrub observation. If, on each prime arm, one additionally excludes p congruent to either N or -N modulo q, the two unary odd kernels vanish identically even before any norm estimate. The triple-nonprincipal T^- for the scrubbed input is then exactly q/[2(q-1)] times its true surviving pair count and is nonnegative. This optional statement is not needed for the preceding claim on the unscreened actual prime inputs. Across ALL eligible q in the displayed interval it preserves existence: for a fixed actual pair p+p'=N, only prime divisors of (N-p)(N+p)(N-p')(N+p')p p' can be forbidden, hence at most O(L/log q) such polynomially sized integers' prime factors in the q interval in total (equivalently include the factors p,p'). The number of eligible primes q there is much larger by the prime number theorem. The exact positivity criterion for this screened family is an equivalence, not a proof that a successful q exists.