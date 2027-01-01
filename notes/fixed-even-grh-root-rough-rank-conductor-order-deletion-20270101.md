# R45: low induced conductor and bounded-order character deletion on actual rough ranks 2–11

GPT and ZL — January 1, 2027. Independent domain and arithmetic audit.

Scope: genuine R44 ordinary Dirichlet GRH conditional residual, n central rough squarefree composite rank k=2..11, every prime >R=N^.08; b=N−n actual sf, m,r near root, sign μ(m), D/O kernels separately. This is an exact character subbank reduction, NOT a sign for remaining primitive large-order modes. 

Let L=log N, l=log L, H=l^β (<l) as prior. Physical overall prefactor 1/(4L); residual radial W(n/N,m) size O(H), compact central, root support m=T exp(O(H log l)), T=sqrt N. Fixed relative derivatives bounded fixed log powers. M scale N/L² times positive singular factor.

## 1. Actual rank bank and exact character decomposition

On actual n rank k, enumerate all ordered factors p_1...p_k=n, each prime >R and target unit, coefficient 1/k!. Because n squarefree, exactly k! tuples. Temporarily omit distinctness for numerical separation only after charging actual fake repeated prime p²|n with p>R, total true integer n count O(N/R), fixed divisor moments pay all expanded physical multiplicities. Insert actual squarefree receiver b detector Σ_{h²|b}μ(h), h<=L^C0, true omitted b count O(N/L^C0), divisor moments pay arbitrary required log order. For fixed h,d=(m,rad h), m=d v, q_mod=lcm(m,h²)=h²v, exact independent m masks; (q_mod,N)=1. Physical n≡N mod q_mod.

Use ordinary dyads and relative L^-J meshes of p_i and m to separate smooth radial W in n=product p_i and m; fixed k≤11 and finite log chart count. Sup approximation error O(L^-J+C') times actual absolute expanded mass N L^C, paid. Nonzero central products imply dyadic scale ∏P_i~N; no factor range includes very short prime (P_i>=R/2). Coefficients 1/k!, target blockers, each p_i true independent prime in numerical mesh. If one wants exact radial in character terms rather than mesh, a partition of unity with fixed derivative log costs works by Mellin transform/Fourier in log variables; simpler to define subbank on separated charts. Principal restoration reassembles exact W by harmonic modulus bound, as prior. For each chart,
  Σ_{n≡N mod q_mod} 1/k! = (1/(k!φ(q_mod))) Σ_{χ mod q_mod} χ̄(N) ∏_{i=1}^k S_i(χ)
with S_i(χ)=Σ_{p in actual numerical interval,p>R,(p,N)=1} χ(p), allowing repeated p temporarily. Distinctness can also be restored after character expansion: exact inclusion-exclusion on equal positions gives terms with repeated primes and powers χ(p)^j; their rank source physical count is tiny, but DON'T assert tiny on each arbitrary char subbank without bound. For low conductor or bounded order subbanks, repeated-prime correction can be bounded directly by their physical n count times the same harmonic character count below, or avoid any extension and use inclusion-exclusion with GRH except χ^j principal as detailed in §4. The reduced principal is separately o(M) by receiver μ(v)/φ(v) RH sum (R44 proof).

## 2. Uniform GRH prime sums for any nonprincipal χ, including imprimitive and large moving blockers

For any nonprincipal χ mod q_mod induced by primitive χ* of conductor f|q_mod, ordinary Dirichlet GRH gives
  |Σ_{p in actual numerical interval~P_i} χ*(p)| ≪ sqrt(P_i) L^C
uniformly f<=N^(.5+o), P_i≥N^.08/2. This follows GRH weighted prime sum plus partial summation; sharp interval clips are prefix differences. Remove primes dividing q_mod N to match actual imprimitive χ and target unit condition: at most O(L) primes; same bound. Thus every nonprincipal complete product of prime sums satisfies
  |∏ S_i(χ)| ≪_k sqrt(∏P_i)L^(Ck) ≪sqrt(N)L^C
for fixed bounded k. Smooth chart weights contribute additional fixed log powers only. No average character independence invoked.

## 3. Low primitive conductor cutoff and bounded order

Let F0=T L^-A0 for sufficiently large fixed A0 chosen *after* all chart and h,d multiplicities; q_mod root times fixed polylogs. On χ nonprincipal with primitive conductor f<=F0, for each q_mod divisible f there are ≤φ(f) inducing χ. For fixed h,d, sum absolute normalized character counts:
  Σ_{q_mod on actual h,d map} (1/φ(q_mod)) Σ_{f|q_mod, f<=F0} #primitive chars mod f
  <= Σ_{f<=F0} φ(f) Σ_{q<=N^(.5+o), f|q}1/φ(q)
  <= Σ_{f<=F0} Σ_{u<=N}1/φ(u)
  ≪F0 L.
Here φ(fu)≥φ(f)φ(u), exact even when shared primes. The upper q limit can be N for simplicity, and actual h,d map injective. All extra receiver flags only reduce absolute bound. With product bound from §2 and prefactor physical, this low nonprincipal conductor subbank is O(N L^{-A0+C}) and o(M) choosing A0. This is a low *induced conductor* deletion, not merely modulus q small; actual q_mod stays near root. There is no claim of cancellation when f∼T.

For order dividing any fixed integer J≥2, the number of characters with χ^J=1 mod q is ≤(2J)^{ω(q)+1}. CRT decomposition into p powers, cyclic unit group odd p and at most two cyclic 2-primary factors gives this elementary bound even nonsf q. Thus
  Σ_{q<=N} (#χ of order dividing J)/φ(q) ≪_J L^{C_J}
by φ(q)^-1≪L/q and elementary Euler harmonic bound on A^{ω(q)}. For union of order≤J0 use J=lcm(1,...,J0) fixed, or finite sum. Product GRH bound gives total O(sqrt N L^C), o(M). In particular all nonprincipal real/quadratic characters disappear from rough rank residual under GRH. This also applies to all fixed bounded order primitive/imprimitive modes, no spectral assumption. Principal separate as before. Remaining nonprincipal χ must have conductor >T L^-A0 and, for each chosen fixed J0, order>J0.

## 4. Exact distinct-prime correction within these character subbanks

We can completely retain true rank distinctness BEFORE charting character sums via finite Möbius inclusion-exclusion over partition lattice of k positions. Each partition groups equal prime variables, with block sizes r_j summing k. For each surviving intersection of original prime interval meshes, if variable p belongs a block of size r≥2, character factor is χ(p)^r, possibly PRINCIPAL even if original χ nonprincipal. However trivial estimate of block prime count O(P) always suffices, and P<=P^(r/2) for r>=2. Singleton nonprincipal factors still get GRH √P L^C. Thus each general partition has product size ≤L^C ∏_j P_j^{r_j/2}≪sqrt N L^C because original product scales central. Exact inclusion-exclusion coefficient purely finite depending k, true prime >R and target flags preserved. This gives same bounds in §2 for full distinct rank arrays on each separated chart, with NO fake repeated-prime assumption for arbitrary character subset. Alternatively use squarefree actual n count only for total physical discrepancy, not infer subbank correction. This stronger approach avoids any subbank dependence concern.

## 5. Boundary and remaining barrier

Radial chart sup error on actual physical sum paid by divisor moments. To interpret exact smooth low-conductor/bounded-order subbank, apply same partition-lattice argument under Fourier separation of radial instead of physical mesh approximation (not needed to conclude one chosen chart partition). For fixed dyads p_i~P_i, m~M0 and h,d, smooth W(product p_i/N,m) compact supported, Fourier in log(p_i/P_i) and log(m/M0), choose smooth cutoffs=1 on dyads; all derivatives fixed log powers. Fourier transform absolute L1 and weighted moments fixed powers L (dimension k+1 fixed), by repeated integration by parts. Twisted prime sums with weight exp(i ξ log(p/P)) have GRH bound √P L^C (1+|ξ|) by partial summation; repeated blocks trivial. Integrate Fourier absolute with enough derivative decay, preserving same log bounds. Thus exact smooth subbank removal with original radial, not physical approximate subbank. Any independent sharp p range R and dyads treated in prime partial sums; any m numeric mask fixed h,d treated in modulus weights. Both D/O parity-mask-free branches valid separately.

Large-conductor high-order complex character bank unresolved. Elementary multiplicative large sieve for rank2 p~P,q~Q near PQ=N and modulus conductor f~T gives, using standard prime count ~P/L,Q/L for fixed positive exponents,
  Σ_{f~T}(1/φ(f)) Σ_{χ primitive}|S_P(χ)S_Q(χ)|
   ≪ sqrt((P+T²)(Q+T²) (P Q)/L²)/T ≈ N/L.
This reaches the natural scale before radial factor H and physical 1/L, no o(M) because H grows. Exact χ̄(N) phase and μ(m) could save, but neither absolute large sieve nor pointwise GRH proves needed signed estimate. No arbitrary phase independence. This is the precise surviving root coherent complex conductor barrier, not a conclusion that Goldbach follows or that all rank2 disappears.
## 6. Growing order cutoff

The same absolute harmonic count works for all orders at most J0=floor(L/(log L)^2), not only fixed order. Sum over 1≤J≤J0 the bound (2J)^{omega(q)+1}; the reciprocal φ harmonic is at most exp(O(J0 log log N))=N^{o(1)} by the positive Euler harmonic product and the finite number of J choices. Combine with the exact distinct-prime GRH bound sqrt(N)L^C to pay this whole nonprincipal subset by power saving. This leaves character orders greater than J0 and large induced conductor. No claim of a sign on those modes.
