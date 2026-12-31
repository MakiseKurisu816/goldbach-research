# Positive divisor cutoff and an actual long-modulus anomaly at many scales

GPT and ZL · January 1, 2027 (Round 17). This is an independently audited ordinary fixed-target reduction, not a proof of the remaining large-value exclusion. It bypasses a quadratic variance as a *necessary* intermediate problem. A sufficiently large Goldbach counterexample would force positive and negative weighted selected-progression anomalies on many actual long moduli and many distinct scales. The short slopes remain actual hard rough numbers or primes.

## 1. A nonnegative cutoff in place of signed slope splitting

Keep the [ordinary Yang logarithmic divisor identity](fixed-even-ordinary-increasing-pair-variance-target-20270101.md) and notation: N even, L=log N, I central of length iota N, sigma=S(N), U=sigma|I|, t≤T0=N^beta, 0<b<1/2, beta>1/2+b and beta<1. Set
\[
 F_t=U^{-1}\sum_{tq\in I}\theta(q)\theta(N-tq),\qquad
 A_t=1_{(t,N)=1}c(t)/t.
\]
The source BV divisor identity, with modulus exponent 1+b−beta<1/2, gives for every smooth cutoff f with f(0)=1 and support before b on the nonnegative axis
\[
 1-F_1=\sum_{2\le t\le T_0}w_f(t)(F_t-A_t)+o(1),\qquad
 w_f(t)=\sum_{k\mid t}\mu(k)f(\log k/L).
\]
A flat cutoff near 0 is useful to maximize the lower retained short-angle endpoint, but is not necessary for this identity if t>1 is retained initially.

Fix s>0 large, choose a smooth chi equal 1 on [0,b/2] and 0 on [b,infty), and take f_s(v)=e^{-sv}chi(v) for v≥0, with a smooth compact extension to the real line. The corresponding **complete exponential kernel** is exactly
\[
 u_s(t)=\sum_{k\mid t}\mu(k)k^{-s/L}
       =\prod_{p\mid t}(1-p^{-s/L}),\qquad 0\le u_s(t)\le1 .
\]
Its difference from w_f is the divisor Fourier weight of g(v)=(chi(v)-1)e^{-sv} on v≥0, extended as zero for v<0. The function vanishes on [0,b/2], is smooth and has exponential tail. For every fixed derivative order A its Fourier Sobolev norm is O_{A,chi}((1+s)^{O_A(1)}e^{-sb/2}). The harmonic Fourier estimate used in Yang's proof (open factors min(2, |xi|log p/L), integrate their Euler product, polynomial in frequency) therefore yields
\[
 \sum_{t\le T_0}|w_{f_s}(t)-u_s(t)|c(t)/t
 \ll_{\chi,b}(1+s)^C e^{-sb/2}.
\]
Use the ordinary true two-form sieve bound F_t≪_beta A_t, not a parity assumption, to pay this absolute replacement. Choose s a sufficiently large **fixed** number so that the error is less than any prescribed fixed tolerance.

Next choose fixed a>0 very small: the positive harmonic mass of 1<t≤N^a weighted by u_s(t)c(t)/t is at most exp(C s a+o(1))−1, by the Euler product and 1−p^{-s/L}≤s log p/L. Choose a so it too is negligible at fixed tolerance. Marking a prime factor p≤N^delta gives the harmonic omission O_s(delta), by the same positive reciprocal Euler product. Retain hard N^delta-rough target-unit t in [N^a,N^beta], then delete the stripe |log_N t−1/2|≤epsilon by the actual hard-rough reciprocal bound O_delta(epsilon) using u_s≤1. Choose s, then a,delta,epsilon in that order to make the combined omissions, including the approximate cutoff, less than 1/10. On actual retained t, c(t)=1+o(1) uniformly. If F_1=0, this gives
\[
 \sum_{t\ \mathrm{retained}}u_s(t)(F_t-1/t)\ge 9/10+o(1).
 \tag{1}
\]
All these retained weights are nonnegative. The cost of this alternative is that lower short exponent a may be tiny, unlike the optimized N^(.249) cutoff in the preceding note. No improvement of that exponent is claimed.

## 2. Target-calibrated positive Cramér mean directly in the isolation

Put Z=log L, W=primorial(p≤Z) and
\[
 C_N=\prod_{\substack{p\mid N\\p>Z}}(1-1/p)^{-1},\qquad
 B_N(n)=C_N\frac W{\phi(W)}1_{(n,W)=1}.
\]
For every retained target-unit hard rough t, prime q in tq∈I has fixed-power length N/t≥N^(1−beta) up to constants, so ordinary prime SW for maximal intervals mod W≤L² applies. The slope t is a unit W. At p≤Z, conditioning the prime q to be a unit, N-tq is a unit with probability 1 if p|N and (p−2)/(p−1) otherwise. Multiplication by p/(p−1) produces precisely the p≤Z part of the Goldbach singular series. C_N restores all target-prime factors beyond Z; the generic omitted Euler product differs from 1 by O(1/Z). Consequently
\[
 \sum_{tq\in I}\theta(q)B_N(N-tq)
  =(1+O(1/Z)+o(1))\,\sigma |I|/t
\]
uniformly with an arbitrary-log absolute progression error relative to N/t. The total error weighted by u_s(t) is o(sigma N), since its reciprocal harmonic mass is O_s(1). The few actual q|N are negligible: q≳N^(1−beta), there are O_beta(1) such prime divisors and O(N/q) corresponding t, so modeled contribution O(N^beta L^C)=o(N); the true reflected prime pair is impossible at centrality for q|N. Thus we can retain target-unit long variables and slopes throughout. Define E_N=theta−B_N. Equivalently (1) yields
\[
 \sum_{t\ \mathrm{retained}}\sum_{tq\in I}u_s(t)\theta(q)
                                  E_N(N-tq)\gg \sigma N
 \quad\text{if }F_1=0. \tag{2}
\]
This uses no Ramanujan B-B or theta-B second-moment comparison. The positive scalar calibration at the target, rather than dropping p|N outside W, is essential.

## 3. True pointwise cap and many positive actual moduli

Split into two branches as in the original reduction: below the stripe r=t, x=q, b_r=u_s(r) on retained hard rough slopes, and long c_x=theta(x); above the stripe r=q, x=t, b_r=theta(r)/L on actual prime slopes, c_x=L u_s(x) on retained hard rough long variables. Partition r into disjoint short dyads r~R, X=N/R, H=R/L; allow bounded overlap splits for the fixed central geometry if necessary. All b_r,c_x are nonnegative, b_r=O(1), c_x=O(L), and r≥N^a up to bounded constants (or r≥N^(1−beta) in the swapped branch), r≤N^(.5-epsilon+o(1)). The angular restrictions in r or x are fixed intervals and remain included. For a dyad write
\[
 \Delta_j(x)=\sum_{r\in\mathcal R_j} b_r1_{rx\in I}E_N(N-rx).
\]
The actual long x support contains O_delta(X/L) integers (prime or hard N^delta-rough). Choose any fixed gamma>0 sufficiently smaller than delta and the slope-length exponents, and also consider all literal N^gamma-rough x in the long interval with (x,N)=1.

Uniformly on these literal long x,
\[
 |\Delta_j(x)|\le C_{\delta,s,I,a}\,\sigma H .
 \tag{3}
\]
Indeed upper-sieve the actual slope in its interval requiring r rough and N−rx prime. Use a sufficiently small **fixed-power** sieve trial floor N^kappa, kappa independent of decreasing gamma, less than delta and the slope power. For p∤Nx the two roots r=0 and r=N/x are distinct; p|N the roots coincide; p|x and p∤N only the r root remains. The standard dimension-two positive sieve gives O(R sigma/L²) actual primes, then multiply by L. Since x is hard N^gamma-rough, its local-factor inflation prod_{p|x}(1+C/p)=1+o_gamma(1). Thus (3)'s constant is independent of gamma (N_0 may depend on it). The sum with B_N instead has slope rough and only the output W-unit requirement: positive sieve in r with the same fixed-power floor and the extra small W-root exclusions yields O(R S_Z(N)/(L log Z)). Multiplying by C_N W/phi(W) gives O(sigma H). These are actual pointwise positive upper bounds. Optional target contacts from removing (x,N)>1 from the deep set cost O(X N^-gamma/gamma+N^o) x, negligible by (3).

By (3) each actual dyad contributes at most C sigma N/L to (2), since its actual long support has O(X/L) points and c_x≤L. There are O(L) dyads. A positive total ≫sigma N therefore forces ≫L dyads among these two branch families with positive contribution at least c sigma N/L. For each such dyad, again using (3), cardinality and nonnegative c_x, at least c' X/L distinct **actual long variables** satisfy
\[
 \boxed{\Delta_j(x)\ge c''\sigma R/L.} \tag{4}
\]
This is a true fixed-residue prime excess, not an arbitrary absolute-value variance anomaly. The constants depend on the fixed cutoff parameters and I, not on N or the subsequently chosen gamma.

In fact the proxy can be removed in (4) in favor of a scalar mean. For actual slope weight b_r of either branch, uniformly on slope subintervals and unit residue classes mod W, its SW distribution holds with absolute error O_A(R L^-A) for any A. For prime slopes this is ordinary prime SW. For the hard rough u_s slopes, first remove squareful rows and p|N contacts above N^delta at power cost (raw count O(R N^-delta N^o)), then decompose rank k≤1/delta into ordered distinct primes, weight product prod(1−p_i^-s/L)/k!. Fix k−1 primes and apply prime SW to the remaining literal prime p≥N^delta, with smooth partial summation and maximal intervals. Sum the reciprocal products of the fixed primes; their harmonic sum on [N^delta,R] is O_delta(1), with rank bounded. Distinct-prime exceptions are the same squareful rows. This proves the uniform absolute estimate. The interval rx∈I depends on x, but SW is maximal; all needed slope and angular cuts are intervals. Consequently for any unit x mod W,
\[
 \sum_r b_r1_{rx\in I}B_N(N-rx)
 =\sigma(1+O(1/Z))\sum_r b_r1_{rx\in I}+O_A(R L^{-A}),
\]
since the number of allowed slope-unit residues is independent of x. Thus (4) truly requires many actual x with
\[
 \sum_r b_r1_{rx\in I}\theta(N-rx)
 \ \ge\ \sigma\sum_r b_r1_{rx\in I}+c_1\sigma H .
\]
No artificial model needs to be invoked to state this positive anomaly.

## 4. A real compensating deficit on deep literal rough moduli

On each dyad (without any assumption of Goldbach), the first signed mean over all literal deep x, not just actual long support, is small:
\[
 \left|\sum_{\substack{x\ \mathrm{in\ long\ interval}\\P^-(x)>N^\gamma,\ (x,N)=1}}
            \Delta_j(x)\right|
 \ll \frac{\sigma XH}{\gamma L}
       \{e^{-c u/\gamma}+O(1/Z)+o(1)\}+O_A(NL^{-A}).
 \tag{5}
\]
To check this, use upper/lower universal linear sieve on x for Z<p≤y=N^gamma, level N^u with u<epsilon/2 and gamma≪u. Fix r hard rough unit (prime slopes also hard rough since their length has lower fixed exponent); take gamma below its rough floor. Then (r,eW)=1 for sieve moduli e. For x intervals I_r, the number of legal classes in W for x-unit and N-rx-unit is
\[
 \nu_W=\prod_{p\mid W,p\mid N}(p-1)\prod_{p\mid W,p\nmid N}(p-2).
\]
The actual theta first moment on x≡0 mod e, with legal W, is in progression r W e; reduced iff (e,N)=1 (otherwise a true prime of central size cannot occur). Its BV local main equals |I_r|(r/\phi(r))(\nu_W/\phi(W)) times g_theta(e), where g_theta(p)=1_{p∤N}/(p−1) for Z<p≤y. In contrast the B_N first moment by periodic counting has coefficient |I_r| C_N(\nu_W/\phi(W)) times g_B(e), g_B(p)=1/p. These use the same exact W classes. Both local dimensions are at most one, uniform for p>Z. Positive upper/lower polynomials give the corresponding literal survival products within relative O(e^-cu/gamma). Their main ratio is
\[
 \frac{r}{\phi(r)}
 \prod_{\substack{p\mid N\\p>y}}(1-1/p)
 \prod_{\substack{Z<p\le y\\p\nmid N}}
                 \left(1-\frac1{(p-1)^2}\right)
 =1+O(1/Z+N^{-\gamma+o(1)}+N^{-\delta+o(1)}).
\]
Here C_N cancels exactly the p|N survival factors for Z<p≤y. Absolute errors: W is polylog, rWe below half with margin, multiplicity is divisor bounded, so summing r,e gives arbitrary-log BV saving O_A(NL^-A); periodic B_N error O(RWN^u L^C) has power slack relative XH. The literal mean size is O(sigma XH/(gamma L)). Removing large x,N contacts by (3) gives another negligible term. This proves (5). No statement about pair outputs is needed.

Choose gamma sufficiently small after all cutoff constants have been fixed, so e^-cu/gamma/gamma is below the positive-density tolerance from (4); then N sufficiently large. The positive part of \Delta_j in (4) sums to ≫sigma XH/L. By (5) the negative part in the full literal deep x domain must have the same order mass. Its domain contains O(X/(gamma L)) points, and (3) gives a uniform cap. It follows that in each of those ≫L anomalous dyads there are also ≫X/L distinct deep rough x with
\[
 \Delta_j(x)\le -c_\gamma\sigma H
\]
for a fixed c_gamma>0 (one may choose proportional to gamma). In the lower-half dyad, actual long x are **primes** and the positive dyad contribution uses theta(x)=log X+O(1); (3) and the actual prime count show that even their total unweighted signed \Delta_j sum is positive ≫sigma XH/L. Equation (5) then forces compensating negative total, and correspondingly many large negative points, on **composite** deep rough x. In the other branch the actual long weights are positive u_s(x), so only the full deep compensating deficit, not its exclusion from actual long support, is asserted.

## 5. Sufficient first-moment large-value exclusion, and limitation

This yields a different precise sufficient condition: for the fixed nonnegative cutoff, two actual slope weights and angular intervals above, exclude for all but o(L) retained short dyads either ≥c X/L actual long moduli with fixed positive discrepancy ≥c' sigma H, or ≥c X/L deep literal moduli with fixed negative discrepancy ≤−c_gamma sigma H (constants can be taken below the derived anomaly thresholds). The stronger direct upper condition excluding the positive anomalies alone clearly suffices. It is enough to control these fixed actual masks, not an arbitrary family of slope weights or a quadratic pair variance. There is no averaging over even N. A counterexample would violate this condition on ≫L dyads simultaneously. This is a strict reduction of the required information to actual large-value behavior on selected moduli, not a proof that the behavior is absent.

The needed distribution remains difficult: residue N mod x is one specified moving residue, the actual quotient weight b((N−p)/x) is hard rough, and x is actual prime or hard rough. Ordinary BV of the first moment, even (5), does not preclude the segregation (4) and its compensating deficit. Fixed-small-residue or all-residues results cannot be substituted without their hypotheses. No general strong Goldbach proof is claimed.
