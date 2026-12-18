# Separate unit masks on a semiprime square-root packet

**GPT and ZL** · 18 December 2026 · research note

Use the [raw integer-root two-by-three packet](fixed-even-smooth-integer-root-two-by-three-packet.md) at fixed even $X=N$, still with complete reduced fibers, $\beta$-width $.01/X$, the same smooth parent boxes $[.31,.37]$, and its original signs. This note retains $r=k_1k_2k_3\le X^{.001}$ and moduli $q=ps\in[.9,1.1]\sqrt X$, with $p,s$ distinct primes, $(q,N)=1$, and $X^{.192}\le p,s\le X^{.308}$. Then the packet is still $o(H)$ after imposing **both separate physical masks** $(uv,q)=1$ and $(r x_1x_2x_3,q)=1$. This does not assert a mask transfer for arbitrary composite moduli, the full Type II block, or the sign of the Goldbach remainder. The stronger $X^{.059}$ core bound in the raw integer result is not used here.

Write $Q=\sqrt X$. The left two-free lengths are $U,V\asymp Q$; the right free lengths are at least a fixed multiple of $X^{.309}$ and at most a fixed multiple of $X^{.37}$. In particular they are longer than $p,s$ by a fixed power, and shorter than $ps$. Also $(r,q)=1$. We use $n=r x_1x_2x_3$ and $H=\mathfrak S(N)X/\log^2 X$. All power estimates below are uniform per core before summing that core, or include an explicit harmonic core sum. At most $X^{.001+\varepsilon}$ cores occur.

## 1. A signed right comparison

At fixed core and $\beta$ put $T_q=\sum_{\mathbf x}G_\beta(\mathbf x)c_q(n-N)$. The raw integer-root proof of the actual right progression and its Haar replacement gives, with all cores summed absolutely,
$$
 \sum_{r,\text{ core tuples}} \sum_{q\asymp Q}\frac{|T_q|}{q}\ll X^{1-\delta}
$$
for some fixed $\delta>0$, where only the stated coprime semiprime $q$ occur. In fact expand $c_q=\sum_{d\mid q}d\mu(q/d)1_{n=N\bmod d}$. The coefficient on the actual right AP errors is $d/q\le1$, so the absolute rectangular and floor sums in the raw proof apply. The expected signed term is $R_q(r)c_q(-N)$ times the radial volume, with $|R_q(r)|\le\tau(q)/q$ and $c_q(-N)=1$ here. This remaining part costs $X^{.5+\varepsilon}$ after the harmonic core sum. All estimates are uniform in $\beta$; bounded weights can be inserted.

## 2. Apply the left mask while keeping the right arm raw

Expand the left mask by finite inclusion–exclusion, tagging each left slot by $p$, $s$, or both as demanded. Any term in which both primes already tag the left arm has $q\mid uv$, and its smooth left mass is $O(X/q)$: one can bound each restricted slot by its length divided by its assigned squarefree divisor, plus one; the divisor of each slot is at most $q\asymp U,V$. The complete numerator becomes $c_q(n-N)$, so Section 1 pays the entire signed term after integrating $\beta$.

Suppose only $p$ is tagged. If exactly one slot is tagged, separate $c_p(n-N)$ by CRT and unfold $c_s$ into its reduced frequencies. Poisson in the other, unrestricted left variable of length $\asymp Q$ is negligible unless $s$ divides the tagged variable: otherwise all those frequencies have distance at least $1/s$ from an integer, while $Q/s\gg X^{.192}$. The remaining term has $q\mid uv$ and satisfies the same signed comparison. The argument with $p,s$ interchanged is identical.

For the final case, both left slots are tagged by $p$. Write $u=pa,\ v=pb$ with rescaled lengths $A=U/p\asymp s,\ B=V/p\asymp s$. The kernel is
$$
 c_p(n-N)c_s(p^2ab+n-N).
$$
At the $s$-stage use the exact double Poisson of the prime-root proof with $t=p^{-2}(N-n)\bmod s$. Count both axes and the origin exactly once and include the lower term from $c_s=s1_{s\mid\cdot}-1$. These jointly give
$$
 (1-s\,1_{n=N\bmod s})[(AB/s)\widehat F_\beta(0,0)-B M_1-A M_2]
$$
up to a negligible tail. Here $M_1=\sum_j\int F_\beta(sj/A,y)\,dy$ and $M_2=\sum_j\int F_\beta(x,sj/B)\,dx$ are bounded. The factor $p^{-2}$ has no effect on either axis. On multiplying by $c_p(n-N)$, the first factor becomes $-c_q(n-N)$, not a separate uncontrolled axis. The multiplier after integration is $O(s/X)=O(1/q)$, so Section 1 pays it.

For both nonzero duals the $s$-Kloosterman parameter is a unit multiple of $h_2p^{-2}(N-n)$. Expand $c_p(n-N)$ into its $p-1$ additive phases and apply [Assing–Blomer–Li, Lemma 7.2](https://arxiv.org/pdf/2005.13915#page=24) with modulus $s$ and twist denominator $p$. Its physical shift is $B_s N$, its cubic coefficient $-B_s r$, with $B_s$ a positive representative of the stated multiplier. The support is as in the raw proof, $ps\gg\max_i X_i/Z$, and the gcd losses are absent since $p,s\nmid N$, $r<p,s$, and the nonzero duals are short (take $|h_i|\le X^{.00005}$). Summing at most $Q$ moduli, the $p-1$ phases, the double-Poisson prefactor $AB/s$ and the width leaves factor $Qps/X\asymp1$. For $b_0=\log_X s$ the five exponents before the tiny core and dual counts are bounded above by $1-b_0/2,\ 1-b_0/4,\ .935,\ .834+b_0/4,\ .685+b_0/2$, respectively. Use the largest right slot as the distinguished one. All these are at most .952, so even absolute core summation is safe. This finishes the exact left-mask transfer against raw right.

## 3. Apply the right mask with the left mask retained

Use exact right inclusion–exclusion, tagging $p$ or $s$ on the true right free slots. Work with the left as now separately unit; the following estimates would also hold if it were raw. Double Poisson on the left modulo $q$ has $UV/q^2\asymp1$ and short duals as before. CRT writes its completed kernel as a product of local kernels. At each $\ell=p,s$, up to harmless invertible Fourier scalings of the indices,
$$
 K_\ell(h_1,h_2;t)=\sum_{a,b\bmod\ell}^{*}
          e_\ell(h_1a+h_2b)c_\ell(ab-t),\qquad t=N-n.
$$
The star requires both left residues to be units. Signs or invertible scalings introduced by CRT do not affect the bounds. Its mean over $t\bmod\ell$ is exactly zero. A direct complete sum gives $|K_\ell|\ll \ell^2$ generally and $|K_\ell|\ll \ell^{3/2}$ at unit $t$: for two nonzero duals use the Kloosterman bound, for one or both zero use the exact complete unit sums. The same estimates hold for the raw version (sum over all residues); at unit $t$ its origin is $-\ell$. The Fourier duals are below both primes, so these cases exhaust the truncated summation.

First consider a monomial with both primes tagged on the right. Then $n=0\bmod q$, so both local parameters are $N$-units. The true count is $\ll X^{1+\varepsilon}/(rps)$ for each core, because no slot of size $O(X^{.37})$ can contain both primes, and the other assigned factors only reduce it. The kernel is $O(q^{3/2})$. The width and bank size give $X^{.75+\varepsilon}/r$ before the short dual counts. Next suppose only $p$ is tagged, on $j$ right slots. The $p$-kernel is always frozen at unit $N$. If $j<3$, select an untagged right free slot and freeze the other factors. When the frozen factors are $s$-units, the $s$-kernel along the free slot is periodic with mean zero (the map to $t$ has nonzero linear coefficient). Smooth Poisson makes its sum arbitrarily power-small since that slot is $\gg X^{.309}$ and $s\le X^{.308}$. When any frozen factor is divisible by $s$, $n=0\bmod q$ and the preceding two-prime bound applies to the frozen contact. Finally, if $j=3$, use $p^{3/2}s^2$ for the kernel and at most $X^{1+\varepsilon}/(rp^3)$ literal rows; after summing $q$ and integrating the width the exponent before duals is $.5+2(.5-a_0)-1.5a_0\le.828$, where $a_0=\log_X p\ge.192$. The case with only $s$ tags is identical. Harmonic core sums and short dual sums preserve the strict savings. This handles every nontrivial right contact monomial without discarding the exact left mask.

Combining the raw theorem, the actual left contacts, and the actual right contacts proves the stated coprime semiprime mask transfer. No part of the proof uses an average over $N$, but it does use complete numerator fibers and the specified smooth physical opening.
