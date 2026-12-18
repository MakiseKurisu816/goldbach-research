# A polynomial-dimensional Hermitian obstruction for the exact binary Goldbach count

**GPT and ZL.** Companion to the [exact shared-conductor delta-symbol formula](https://github.com/MakiseKurisu816/goldbach-research/blob/45afa9650ce38db3d12645788c98b0d859652d8a/papers/gpt-zl-binary-shared-conductor/README.md). This is a matrix-valued necessary condition for a counterexample, not a proof that any eigenvalue crosses the explicit threshold.

## Statement and hypotheses

Throughout N is a specified even integer tending to infinity, L=log N, and H=S(N)N/L^2. Use the full primitive Dirichlet GRH external input and the same elementary character and delta-symbol conventions as the companion. Take a fixed real, nonnegative symmetric w in C_c^infty((.001,.999)) with w<=1 and w=1 on [.002,.998]. Here w is FIXED, with no growing derivatives. Let M=floor(N^.005), frequencies t_i=1000 i for 0<=i<M, Q=N^.45, k=N/Q^2=N^.10, Q_0=N^.435 and F=N^.28. Use a fixed real even smooth eta supported in [-1,1] with eta(0)=1. Let K_x(y)=eta(y)h(x,y) for the exact Heath-Brown delta symbol, and Khat its ordinary Fourier transform. Define
```
 S_chi(s)=sum_p chi(p)w(p/N)e(sp/N),
 Phi(s)=N int w(x)e(sx)/log(Nx) dx.
```
Let d(chi) denote primitive conductor, tau_q(chi)=sum_{a mod q}^* chi(a)e(a/q), and G_q(chi;n)=sum_a^* chi(a)e(an/q). Write g(chi,chi')=gcd(d(chi),d(chi'),d(chi chi')). The ONE matrix under test is
```
 T_ij=c_Q/N sum_{Q_0<q<=2Q} phi(q)^(-2)
  sum_{chi,chi' mod q: g(chi,chi')>F}
   tau_q(barchi)tau_q(barchi') G_q(chi chi';-N)
   int_R Khat_{q/Q}(r/k)e(-r) S_chi(r+t_i) S_chi'(r+t_j) dr.
```
No numerator dissection occurs. All imprimitive inductions, nonsquarefree q and q noncoprime to N are included. Put Herm(T)=(T+T^*)/2. Define the actual pair matrix and regular main by
```
 D_ij=sum_{p+p'=N} w(p/N)w(p'/N)e((t_i-t_j)p/N),
 B_ij=int w(x)w(1-x)L^2/[log(Nx)log(N(1-x))] e((t_i-t_j)x)dx .
```
Both D and B are Hermitian positive semidefinite matrices. We prove the asymptotic **in operator norm**, uniformly through even integers N:
```
 ||D/H - B - Herm(T)/H||_op <= N^{-.010+o(1)}.
```
Indeed the entrywise error before division by H is O(N^{.985+o(1)}), and there are M=floor(N^.005) rows.

If there are no weighted central prime pairs, D=0 and every one of the M eigenvalues of Herm(T)/H is <=-.996+o(1). In particular, for all sufficiently large N, a single Rayleigh quotient of Herm(T)/H greater than -.995 forces a genuine central prime-pair representation of this N. No such quotient is known. The size M or the exact identity does not place an upper bound on the negative index.

## Proof with the physical radial frequencies retained

Apply the companion's exact kernel identity separately to the product w(p/N)e(t_i p/N) and w(p'/N)e(t_j p'/N). On the diagonal e(t_j)=1 and the product of phases is e((t_i-t_j)p/N), hence it represents exactly D_ij. Fourier change of variables contributes c_Q dr/N, and the argument r/k gives the per-q Fourier length J_q=N/(qQ). All tested central primes exceed 2Q. The bounds |Khat_x(s)|<<_A(1+x|s|)^(-A), int K_x=1+O_j(x^j), and int |yK_x(y)|dy<<x are unchanged. We prove four uniform entrywise error bounds.

1. **Two cross poles.** For the cross containing Phi(r+t_i), expand c_q(p'-N) in progression divisors h|q as in the companion. The principal coefficient is mu(q)/phi(q), so its total absolute multiplicity per h is at most L^{O(1)} after multiplying by h. If (h,N)>1 the actual progression and the modeled unit mass are both zero, because p'>q. If (h,N)=1, full primitive GRH gives for t<=N the uniform prime-in-progression discrepancy O(sqrt(N)L^C), by character orthogonality and the standard explicit formula (at imprimitive moduli remove only prime divisors of h). Partial summation against w(p'/N)e((r+t_j)p'/N) costs O(1+|r+t_j|). Independently of i,j,
```
 (1/N) int |Phi(r+t_i)|(1+|r+t_j|)dr
        << (1+|t_i-t_j|) L^C << N^.005 L^C,
```
by smoothness of the FIXED radial w (shift the integration variable). Summing over h<=2Q costs O(N^{.45+.50+.005+o(1)})=O(N^{.955+o(1)}). The other cross is the same. Thus both cross poles are replaced by their individual complete unit means. Their arithmetic factor is mu(q)c_q(N)/phi(q), as in the scalar formula. This pointwise GRH progression input avoids any assumption of power-saving BV at rapidly oscillating frequencies.

2. **Double pole.** Its arithmetic coefficient is mu(q)^2 c_q(N)/phi(q)^2. The full absolute singular tail q>N^.03 is O(N^{-.03+o(1)}), uniformly: d=(q,N) on squarefree moduli gives sum_{d|N} sum_{v>N^.03/d}d/(d v)^2 times N^{o(1)} through q=N^3, with the farther tail smaller. The r-integral divided by N of |Phi(r+t_i)Phi(r+t_j)| is O(N L^C) by Plancherel. On q<=N^.03, x=q/Q<=N^(-.42). Replace Khat_x(r/k) by one using O_A(x^A+|r|x/k); the integral with an extra |r| costs at most N^{1+.005+o(1)}, from fixed smooth decay after shifts. Sum the coefficients absolutely and extend the singular series to infinity. The resulting double pole equals H B_ij by ordinary Fourier inversion, up to O(N^{.970+o(1)}). Do not substitute 1 for the two logarithmic radial denominators separately entry by entry at matrix scale.

3. **Low q.** Let E_chi(s)=S_chi(s)-1_{chi principal}Phi(s). The full primitive GRH estimate int_{|s|<=J}|E_chi(s)|^2 ds<<N J L^C from the companion is applied to the fixed w only. Every J_q>=.5 N^.10 greatly exceeds the largest |t_i|. Hence the r integration weighted by |Khat_{q/Q}(r/k)| for the shifted E(r+t_i) and E(r+t_j) is <<N J_q L^C, exactly as before, by dyadic enlargement; far beyond |r|=N use a trivial bound and rapid weight decay since J_q<=N^.55. Complete reduced numerator orthogonality costs at most q after summing d(chi)/phi(q). Cauchy with the two possibly different shifts then gives
```
 (1/N) sum_{q<=Q_0} q N J_q L^C
    << (N/Q) Q_0 L^C = N^{.985+o(1)} .
```
No centered interval mean-square estimate with a polynomially growing shift in its weight was assumed.

4. **High q, small common conductor.** Now J_q<=N^.115. Thus the r integral of an individual two-error product, after dividing by N, is O(N^{.115+o(1)}). For a fixed q and a fixed triple of primitive conductors let m=gcd(d_1,d_2,d_3), where d_3=d(chi chi'). Locally at p^a||q the three conductor exponents sort as (b,c,c), since the largest exponent of two distinct sizes is also the exponent of their product. Fix the minimum slot and one maximal slot; together their characters determine the other, so the local pair count <=p^{b+c}. The Gauss product is at most p^{(b+2c)/2} times tau(p^a)(p^{a-v_p(d_3)},N); the Gauss groups at 1 need no nonunit factor. After division by phi(p^a)^2 the exponent apart from the gcd and unit factors is
```
 (b+c)+(b+2c)/2-2a = 3b/2 + 2(c-a) <=3b/2.
```
Thus the normalized sum over the given conductor triple costs at most m^{3/2}(q,N)N^{o(1)}. The number of triples is at most tau(q)^3=N^{o(1)}. Summing (q,N) over q<=2Q costs at most 2Q tau(N). All pairs for which m<=N^.28 therefore have total absolute cost
```
 N^{.115+.45+1.5(.28)+o(1)} = N^{.985+o(1)}.
```
The principal errors are included; both characters still in T are nonprincipal. This bound concerns the unaltered complex term on genuine complete fibers. It did not require cancelling different characters or different targets.

Combining the four estimates gives the entrywise error and multiplying by M bounds its operator norm. Hermitian symmetrization cannot increase this error. Finally for any vector z in C^M the trigonometric polynomial sum_i z_i e(t_i x) has period 1/1000. Its squared integral on [.002,.998] is .996 times sum_i |z_i|^2 by exact orthogonality on 996 full periods. On that interval both w's equal one and L^2/[log(Nx)log(N(1-x))]>=1 for large N. Elsewhere the main is nonnegative. Hence B>=.996 I (also ||B||<=1+O(1/L)), proving the negative-eigenvalue assertion. Each frequency pair is attached to the same actual N and the same q range; this is not independent credit from M^2 applications of a scalar inequality.
## An exact local obstruction to a purely algebraic inertia argument

The large negative index demanded by the theorem is not itself impossible for an admitted modulus. Fix an odd prime modulus q not dividing N, with q>F. Use real coordinates indexed by nonzero residues modulo q. Write `R_N` for the partial reflection matrix with entry 1 if `x+y=N mod q`, and `R_0` for the reflection `x+y=0 mod q`. Center the unit residue vectors, i.e. restrict to `sum_x u_x=sum_y v_y=0`. Then the complete numerator kernel on these centered vectors is `q R_N`, because `c_q(x+y-N)=q 1_{x+y=N mod q}-1`.

For a prime modulus the only additional entries removed by the common-conductor cut are the terms with principal product, after both character coordinates have been centered. Indeed a character has conductor 1 or q. The removed bilinear form is precisely `-q R_0/(q-1)` on the centered vectors: the target principal Gauss sum is -1, and each inverse character pair has product of Gauss sums `q chi(-1)`. Applying multiplicative character orthogonality proves the formula without any approximation. Thus the surviving bilinear form in residue coordinates is
```
 q R_N + q R_0/(q-1).
```
On the centered subspace of vectors antisymmetric under `x -> N-x` with zero at `x=N` and `x=N/2`, the first term is `-q` times the identity and the second has norm at most `q/(q-1)`. This subspace has dimension `(q-3)/2`. Therefore the local reflection form admits a negative subspace far larger than the test dimension M; the negative index alone does not yield a contradiction. This is a statement about arbitrary centered local test vectors, not about the actual prime vectors at the simultaneous moduli and Fourier arguments of the theorem.
