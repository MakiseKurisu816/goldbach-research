# Removing the upward closure of every long four-short-prime modulus

**GPT and ZL** · 17 December 2026 · research checkpoint

Keep the original right source $A=A_{2:3}$, central interval $I=[.001N,.999N]$ and normalization $H=\mathfrak S(N)N/(\log N)^2$. Set $a=.1354$ and use the original $D_0=\sqrt N/(\log N)^{B_0}$ in the [composite-left transform](fixed-even-continuous-gap-and-long-moebius.md). Let $\mathcal Q$ consist of products $q>D_0$ of four distinct primes all at most $N^a$. Let $\mathcal U$ contain **all** moduli $F$ divisible by any such $q$. The restricted raw long sum $T_{\mathcal U}$ satisfies, at every sufficiently large even target,
$$
   0\ \le [T_{\mathcal U},A]\ \le .001664+o(1).
$$
This removes this entire modulus family before expanding the right source, without changing its weights. It does not bound the remaining raw long sum or improve the old whole-phase upper.

## 1. Boolean collapse on the original integer

Write $L=\log N$ and $\nu v=\log v/L$. Every prime appearing in $\mathcal Q$ is at least $D_0/N^{3a}=N^{.0938-o(1)}$. Discard left integers divisible by a square of such a prime. The number of discarded integers is at most $N^{1-.0938+o(1)}$, and the divisor-bounded raw weight leaves a power saving. We do not discard repeats of smaller, unrelated primes.

For a squarefree $E$ set
$$
 \lambda(E)=\sum_{F\mid E}\mu(E/F)1_{\mathcal U}(F).
$$
If $E$ contains a prime which belongs to no qualifying four-set inside $E$, pair subsets with and without that prime; $\lambda(E)=0$. Otherwise every factor of $E$ is a short eligible mark. Let $p_0=P^-(E)$ be its least. Pair a subset of $E$ not containing $p_0$ with the subset obtained by adjoining $p_0$. For size at least four, adjoining the smallest mark cannot change the largest-four product, hence cannot change membership in $\mathcal U$. For size at most two neither qualifies. Thus the sole jumps are the triples which make a qualifying four-set when joined to $p_0$, giving exactly
$$
  \mu(E)\lambda(E)=\#\{q\in\mathcal Q:q\mid E,\ p_0\mid q\}.
$$
On the retained rows, any such $E\mid m$ is coprime to $m/E$. Substitute the Boolean Möbius inversion for $1_{\mathcal U}$ and sum over **all** multiples of $E$ dividing $m$. Since every $F\in\mathcal U$ lies above the original $D_0$, there is no residual upper truncation other than $F\mid m$. The result on the retained rows is exactly
$$
 T_{\mathcal U}(m)=
 \sum_{\substack{q\mid m\\q\in\mathcal Q}}
 \ \sum_{\substack{e\mid m/q,\ (e,q)=1\\ e\ {\rm squarefree}\\
                  P^-(e)>P^-(q),\ P^+(e)\le N^a}}
        \frac{\Lambda(m/(qe))}{\log m}.
$$
The inner sum includes $e=1$; interpret its prime restrictions accordingly. This is nonnegative. In fact exact nonnegativity holds also on the excluded square contacts: write $m/E=s v$ with $s$ supported on primes dividing $E$ and $(v,E)=1$. The unrestricted numerator for this $E$ is then $\sum_{d\mid v}\mu(d)\log(sv/d)=1_{v=1}\log s+\Lambda(v)\ge0$; its multiplier $\mu(E)\lambda(E)$ is nonnegative. Marking $q$ first removes any additional Boolean multiplicity. This is not a mask selecting entire rows $m$; the complement is the original sum over literal $F>D_0$ with $F\notin\mathcal U$.

## 2. An upper on the actual reflected rows

The source is bounded by 1, supported on units of $N$ and on right integers with all primes above $N^\tau$, $\tau=.1355$. We use a two-form Selberg upper for one actual variable $v$ (a prime) and $N-Cv$ (right rough), with $X=N/C$ and $Cv\in I$. If $(C,N)>1$, or if $C$ is even, no row contributes. Otherwise the local forbidden-root counts are one at primes dividing $CN$ and two elsewhere. With fixed small $\epsilon>0$ take $R=N^{-\epsilon}\min(N^\tau,\sqrt X)$. Both variables meet the sieve preconditions: $v\ge.001X>R$, and the right roughness floor exceeds $R$.

For completeness, the Selberg square denominator is
$$
 G_C(R)=\sum_{d\le R}\mu^2(d)\prod_{p\mid d}\rho_C(p)/(p-\rho_C(p)),
 \qquad
 \mathfrak S_C=\prod_p\frac{1-\rho_C(p)/p}{(1-1/p)^2}.
$$
The optimal square gives $\xi X/G_C(R)+O(R^{2+o(1)})$ with $\xi=.998$. Indeed the square weights at $d\le R$ and the root counts at their pairwise lcm are bounded by fixed divisor powers. Uniformly over the frozen tuples used here,
$$
 G_C(R)=\frac{\log^2R}{2\mathfrak S_C}+O(L(\log L)^2+(\log L)^3).
$$
To see the uniformity, factor its Dirichlet series by $\zeta(1+s)^2$. The remaining Euler coefficients have absolutely summable second logarithmic moment on ordinary primes; on exceptional primes $p\mid CN$ the first coefficient is $O(1/p)$ and the other coefficients are $O(p^{-2})$. Since $CN\le N^2$, split the exceptional primes at $L^2$; the absolute correction mass and its first two logarithmic moments are $O((\log L)^{1+k})$, $k=0,1,2$. Convolve with $\sum_{h\le y}\tau(h)/h=\tfrac12\log^2y+O(\log(2y))$, extending the coefficient main moments past $R$ by their second-moment bound. The correction at zero is $1/\mathfrak S_C$, and $\mathfrak S_C\ll\log L$. This yields the stated asymptotic since all free variables in the application have a fixed positive exponent. Summing remainders over $C$ is harmless: $R^2\le N^{1-2\epsilon}/C$ and the frozen tuple multiplicity is bounded by a fixed divisor power. Thus all remainders total $N^{1-2\epsilon+o(1)}$. Take $N\to\infty$ and then $\epsilon\downarrow0$.

When only polynomial-size marks are frozen, $\mathfrak S_C/\mathfrak S(N)=1+o(1)$. A further frozen prime $p\ge3$ contributes at most $(p-1)/(p-2)$; for the weighted harmonic sum this changes the answer by $O(L^{-1}\sum_{p\ge3}\log p/[p(p-2)])=O(1/L)$. The prime $2$ gives no right unit. Prime-power cofactors $p^b$, $b\ge2$, contribute $o(H)$: freeze $p^b$, make one of the eligible marks the actual free prime, and apply the same two-form upper on its polynomial-size interval. Relax the other finitely many marks to their bounded harmonic range. The remaining weighted sum $\sum_{p,b\ge2}\log p/(L p^b)$ is $O(1/L)$, even with the possible bounded singular-series multiplier. Designating the free mark uses only bounded multiplicity.

## 3. Directed total

Let $\beta=.0938$, $j=\omega(e)$; $j\le5$. Write $W$ for the limiting upper for the harmonic sum of $q$, and $\ell$ for the harmonic width of one extra mark. Prime harmonic summation and sorting give
$$
 W\le \frac1{144a^3}\int_0^{.0416}\frac{u^3}{a-u}\,du
   =\frac1{144}\sum_{n\ge4}\frac{(208/677)^n}{n}<.000020597,
 \qquad \ell\le\log(.1354/.0938)<.368.
$$
Indeed the deficits $x_i=a-\nu p_i$ have total $u\le.0416+o(1)$, whose labelled slice volume is $u^3/6$ times $du$; divide by $4!$ to sort. The product denominator is at least $a^3(a-u)$ by $(a-x)(a-y)\ge a(a-x-y)$. Sum through $n=20$ and majorize the tail by $(208/677)^{21}/(144\cdot21(1-208/677))$. Strict inequalities allow the moving logarithmic offset at $D_0$. The bound on the logarithm follows, for example, from the first five Taylor terms of $\exp(.368)$.

For a prime cofactor of exponent $t$, one has $\max(0,.4584-ja)\le t\le .5-j\beta+o(1)$. If $t\ge.08$, let the cofactor be the free prime, and include its normalized log $t+o(1)$. The prices $2t/\min(\tau,t/2)^2$ are bounded respectively by $(55,45,43,100,100,0)$ for $j=0,\ldots,5$ (zero indicates an empty case). The harmonic cost for the $j$ extra marks is at most $\ell^j/j!$.

For $t<.08$ (only $j\ge3$), designate the **largest** extra mark as the free prime, and freeze the prime cofactor and the other $j-1$ extra marks. Its exponent is at least $\beta-o(1)$, so the price before the cofactor harmonic is at most $8/\beta^2+o(1)$: the exponent $t_v$ of this free mark is at most $a<2\tau$, and the free prime carries no cofactor logarithm. The frozen cofactor's weighted harmonic is at most $\min(.08,.5-j\beta)+o(1)$. Thus the short prices are $(0,0,0,73,73,29)$. The frozen extras now cost $\ell^{j-1}/(j-1)!$ with no $j$ multiplier since the free mark is designated by order. Drop all these extra restrictions only in the nonnegative scalar upper.

Multiply by $\xi W$ the sum of the long and short prices with the respective harmonic factors. Rounding outwards with $\ell=.368$ gives a sum below $80.950107$ before $\xi W$, and hence less than $.001664$ after scaling. All arithmetic counts are on the same fixed $N$; the argument estimates actual prime and rough rows, not primitive or centered projectors separately.

## 4. Use in the original criterion

With $T_{\rm rem}$ the genuine raw complement, $[T,A]=[T_{\rm rem},A]+[T_{\mathcal U},A]$. The unchanged [signed criterion](fixed-even-signed-mark-and-continuous-gap.md) and its $.00032$ conversion thus show that
$$
     [T_{\rm rem},A]\le .60751+o(1)
$$
would suffice for a positive prime-pair count for every sufficiently large even target. We do not establish this upper. If using a separate two-short/odd-packet split, restrict both signed halves by $F\notin\mathcal U$ or recombine them first; previously published full-packet bounds cannot be transferred by subtraction. The proof uses the raw closure and does not assert that its separately defined principal mean vanishes. The original whole-phase upper $1.357103H$ remains unchanged.

## 5. A disjoint six-short strip

The same counting argument permits a separate narrow six-short closure: all six distinct prime labels have angles in $[.0835,.0838]$, so their product is at least $N^{.501}>D_0$. The eligible marks for this family are disjoint from those of the four-short family (whose marks are at least $N^{.0938-o(1)}$). A modulus $F\le N$ cannot be in both closures: it would be divisible by the coprime product of a qualifying four-mark modulus $>D_0$ and a qualifying six-mark modulus $\ge N^{.501}$. This is disjointness of literal moduli, not a statement about supports of an opened parent expansion.

On a surviving $k$-mark product $E$ the inversion coefficient $\mu(E)\lambda_6(E)=\binom{k-1}{5}$ by pairing at its least mark. Here $6\le k\le11$; repeated marked primes have power-small cost as before. The cofactor exponent is at least $1-.0838k\ge.0782$, so use the cofactor as the free prime in the same two-form upper. Powers are negligible as above. The directed normalized charge is bounded by
$$
 .998\sum_{k=6}^{11}\binom{k-1}{5}\,
 \frac{2(1-.0835k)}{\min(.1355,(1-.0838k)/2)^2}
 \frac{(3/835)^k}{k!}<1.625\cdot 10^{-16}.
$$
The harmonic width uses $\log(.0838/.0835)\le3/835$; the displayed rational sum rounds up term by term at scale $10^{32}$ to less than $16246966201236620$ ticks. The charge is nonnegative (the same all-integer convolution applies). The combined complement still has sufficient target $.60751$ as in §4. This strips one open six-short range not in the four-short closure, not all long six-short moduli and not the full complement.
