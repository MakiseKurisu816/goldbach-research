# Fixed-power floor: true original p5 quadratic and one-prime leading terms

GPT and ZL. Use the **same original** central compact nonnegative symmetric \(W(t)=w(t)w(1-t)\), exact real fixed even line \(p+n=N\), \(L=\log N\) and \(M=\mathfrak S(N)J_N\). For the same original p5 profile C only, at physical floor \(z=N^a\) define
\[
 S_a(p)=w(p/N)1_{P^-(p)>z,\ (p,N)=1,\ \mu^2(p)=1}
       \sum_{d\mid p}\mu(d)C(\log d/\log p),\qquad R_a=P-S_a .
\]
All estimates are for each fixed sufficiently small \(a>0\), with \(N\to\infty\) **first** and then \(a\downarrow0\). The notation \(o_a(1)\) below is per fixed a and no moving-uniform floor is claimed. The leading terms are
\[
 \frac{[S_a,S_a]}M=3600a^2+O_w(a^3)+o_a(1),\qquad
 \frac{[P,S_a]}M=60a+O_w(a^{8/5})+o_a(1).
\]
Consequently on any hypothetical \(G_w=0\) targets, the actual **fixed-power finite-rank** composite quadratic obeys
\[
 [R_a,R_a]/M=-120a+O_w(a^{8/5})+o_a(1).
\]
For a fixed sufficiently small a this is a nonvanishing negative signed constant on precisely that physical exterior, not a result about a surrogate or a positive square. It does not give an upper on the direct adverse debit, the opposite full reflected sign or a proof of Goldbach. This is distinct from the [moving subpower-floor theorem](../gpt-zl-binary-flat-native-full-subpower-floor-quadratic/README.md), which includes the true \(z=\exp(\sqrt L)\) quantitative result; fixed-a asymptotics are not used to prove that moving-floor statement.

## Basic genuine integer estimates, and how to shorten only simultaneous d/e collars

Set \(\eta=a^{9/10}\), \(D=N^{1/2-\eta}\). Genuine squareful and large target-prime contacts in the \(z\)-rough range cost \(O_a(N^{1-a}L)\) incidences, negligible even with fixed divisor moments of both reflected variables. Small target primes will be treated in the true rough masks, not lost through an incompatible CRT modulus.

A literal dyadic interval \(d\asymp X\), \(X\ge N^a/2\), has \(O(X/(aL))\) integers with \(P^-(d)>N^a\): apply the ordinary elementary upper sieve to just primes \(\le N^{a/100}\) on that interval. Together with the possible unit d=1, the complete \(d\le\sqrt N\) true rough reciprocal mass is \(O(1/a)\). On an interval near \(\sqrt N\) of logarithmic width \(O(tL)\), it is \(O((t+1/L)/a)\). Replacing \(d^{-1}\) by \(\varphi(d)^{-1}\) multiplies these bounds by \(1+o_a(1)\) since true d is rough. The number of all such \(d\le\sqrt N\) is \(O(\sqrt N/(aL))\) also directly by the elementary integer upper sieve from 1. These bounds are uniform in small fixed a with absolute constants because the small-sieve cutoff is a fixed fraction of the relevant logarithmic interval scale.

For the true original square remove only the real tuples with both \(d,e>D\), never one-side mixed collars. If such a tuple has \(d,e\mid p,n\) on an actual central, old target-unit row, then \(d,e\) are coprime and the literal free-lattice scale is \(Y=N/(de)\). Set \(\Delta=1-\log_N(de)\in[0,2\eta]\), as individually \(d,e\le\sqrt N\). In a real band \(t<\Delta\le2t\), both label deficits obey \(1/2-\log_Nd,\ 1/2-\log_Ne\le2t\); since the physical profile has a cubic zero at \(1/2\), both weights are \(O_w(t^3)\) whenever \(t\gg1/L\). Freeze each actual d,e and write the quotients \(p/d=m_0+e u,\ n/e=n_0-du\) on their real common progression. They genuinely pass the small sieve to \(N^{b_t}\) with \(b_t=\min(a,t/100)\), which is \(\le Y^{1/100}\). Both slopes are units at these primes because d,e are genuinely \(z\)-rough. The two forbidden roots coincide iff the prime divides \(N\), by the literal affine equation. The [elementary sieve upper for arbitrary forbidden local residues, Tao–Teräväinen Lemma 3.2](https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/jlms.12663) therefore bounds the count by \(O_w(\mathfrak S(N)Y/(b_tL)^2)\). For this **upper** it is sufficient that \(\prod_{q\le N^{b_t}}(1-\nu_N(q)/q)\ll\mathfrak S(N)/(b_tL)^2\), uniformly down to \(N^{b_t}\ge2\): omitted large-target factors of the normalized singular series only increase it and the other tails are uniformly bounded.

The normalized absolute contribution of this true band is consequently
\[
 \ll_w \frac{t^8}{a^2 \min(a,t)^2}.
\]
Sum dyadically from \(t\asymp(\log L)/L\) through \(2\eta\): the part \(t\le a\) is \(O(a^4)\) and the rest \(O(\eta^8/a^4)=O(a^{16/5})\). For the very thinnest \(0\le\Delta\ll(\log L)/L\), use just the genuine integer CRT bound \(N/(de)+1\), true rough reciprocal mass \(O((\log L)/(aL))\) per side, true rough count \(O(\sqrt N/(aL))\) per side, and the pointwise cubic product \(O((\log L/L)^6)\). This is \(o_a(M)\) with power-log saving. This proves the claimed negligible-to-\(a^2\) absolute error on the physically removed simultaneous collar.

## A single true union-root mask returns the entire signed two-arm principal

For every surviving tuple the fixed \(d,e\) are old rough target units with at least one \(d,e\le D\). For each actual sieve prime \(q\le z\), use the 0/1 predicate that \(q\) divides **either** physical left or right integer. Together the true forbidden classes have cardinality \(\nu_N(q)=1_{q\mid N}+2\,1_{q\nmid N}\), independent of the real compatible d,e because \(q\nmid de\). A single union-root word f chooses these actual local classes; it is not a product of two possibly signed half-mask weights. Partition q by \(\log q/\log z\in(2^{-j-1},2^{-j}]\). The sum of \(g(q)=\nu_N(q)/q\) in each group is bounded absolutely, and each exact group survival product \(V_j=\prod_{q\ {\rm in\ group}}(1-g(q))\) is bounded below by an absolute constant; the q=2 root count is one since N is even.

Use even Bonferroni orders \(k_j=2\lfloor \eta/(100a)\rfloor+2j\) for the upper group \(B_j^+\) and the next odd orders for the lower group \(B_j^-\). Overall upper \(U=\prod B_j^+\) and lower
\[
 L_{\rm sieve}=U-\sum_j(B_j^+-B_j^-)\prod_{i\ne j}B_i^+
\]
bracket the **physical** indicator pointwise by telescoping with true nonnegative indicators. The difference is nonnegative. Each label word uses prime factors only through z and total \(\log f\le\sum_j(k_j+1)2^{-j}aL\le\eta L/2\), for sufficiently small a. Their coefficients have absolute value at most one: at most one group can have its sole extra cutoff order, and those correction supports do not overlap. The issue of a common prime root of p/n is already handled by the actual local cardinality \(\nu_N(q)\), without doubling a shared root when \(q\mid N\).

Since \(def\le N^{1-\eta/2}\), all true compatible progression rounding errors are \(o_a(NL^{-A})\) for any A: a given squarefree \(f\) allows at most \(2^{\omega(f)}\) genuine CRT classes, the original radial weights and physical C cut have bounded variation, and the total tuple count with this divisor-bounded multiplicity is \(O(N^{1-\eta/2}L^C)\). This is the only comparison to a returned local residue model. On the returned local principal, the different q outcomes factor exactly. The relative upper/lower/positive-difference errors with respect to
\[
 V_N^{(2)}(z)=\prod_{q\le z}(1-\nu_N(q)/q)
\]
are all \(O(\exp(-c(\eta/a)\log(\eta/a)))\): the j-th next-error divided by \(V_j\) is bounded by \(O(K^{k_j+1}/(k_j+1)!)\) for fixed K, and combine the truly independent prime groups with the displayed global bracket. For a signed outer d/e score, replacing the actual rough indicator with U loses at most this actual positive difference, paid with the absolute d/e harmonic \(O(a^{-2})\) **after this real CRT**, giving error \(O(M a^{-4}\exp(-c(\eta/a)\log(\eta/a)))=O(Ma^A)\) for any fixed A as \(a\downarrow0\). Large target-prime contact, precise \(f\) recovery, and absolute cutoff rounding are not being approximated by independence on actual physical rows.

Now one may separate the d/e signed main factors: a common prime in d/e exceeds z, so its returned absolute reciprocal mass is \(O(L^2\sum_{q>z}q^{-2})=o_a(1)\). Restore the independent simultaneous collar on the principal only **after** returning small masks to the signed \(V_N^{(2)}(z)\). The absolute two-collar principal then costs \(O(M\eta^8/a^4)=O(Ma^{16/5})\) by the bound C \(\ll\eta^3\), the true rough harmonic \(O(\eta/a)\) per arm and \(V_N^{(2)}(z)\asymp\mathfrak S(N)/(aL)^2\). In particular no unpriced absolute \(L^3\) small-prime harmonic enters when \(N\) is taken first.

## Genuine fixed-a moving kernel moment

Let \(\mathfrak J_*=\prod_{q\le z\ {\rm or}\ q\mid N}(1-1/q)^{-1}\), and
\[
 B(s)=\sum_{P^-(d)>z,(d,N)=1}\mu(d)d^{-1-s}
       =\zeta(1+s)^{-1}E(s),\qquad E(s)=\prod_{q\le z\ {\rm or}\ q\mid N}(1-q^{-1-s})^{-1}.
\]
As in the exact true moving-floor quadratic, \(B(0)=0\), \(B''(0)=-2\mathfrak J_*(aL+O(1))\), and fixed \(B^{(j)}(0)=O_j(\mathfrak J_*(aL)^{j-1})\) for \(j\ge1\). These follow from \(1/\zeta(1+s)=s-\gamma s^2+O(s^3)\), logarithmic differentiation and genuine prime harmonic sums; \(\mathfrak J_*\sim e^\gamma aL\) as \(N\to\infty\) fixed a because large target prime factors are \(o(1)\) in the local product.

Use exact inverse Laplace for the physical positive powers \((1/2-\log d/\log p)_+^k\), \(k=3,5\), with integral \(k!(\log p)^{-k}\int B(s)p^{s/2}s^{-k-1}ds/(2\pi i)\). Shift from \(\Re s=1/L\) to \(-c/(aL)\) for a small **absolute** \(c>0\), at height \(\exp(L^{.1})\). Fixed a then large N ensures this lies safely in the narrower classical zeta zero-free strip. The finite Euler factor is uniformly \(O(\mathfrak J_*)\) in a as well, because
\[
 \log\frac{|E(-c/(aL)+it)|}{E(0)}
 \le O\!\left(\frac{c}{aL}e^c\sum_{q\le z}\frac{\log q}{q}\right)+o_a(1)
 =O(1).
\]
For \(|\Im s|\le L^{-.1}\), the reciprocal pole zero gives \(1/\zeta(1+s)=O(|s|)\), so the negative vertical contribution is at most
\[
 O_k\bigl(L^{-k}(aL)(aL)^{k-1}e^{-c/(2a)}\bigr)
       =O_k(a^k e^{-c/(2a)}).
\]
For \(L^{-.1}<|\Im s|\le 2\), use a compact zero-free neighbourhood of the bounded segment \(\Re(1+s)=1\), and use the regular reciprocal zero in the disk around the pole. For \(2\le |\Im s|\le\exp(L^{.1})\), the classical logarithmic-derivative bound \(O((\log(3+|\Im s|))^2)\) in the narrower zero-free strip transports the easy \(1/\zeta(1+1/L+it)=O(L)\) bound over width \(O_a(1/L)\). Together these give \(O_a(L)\) away from the small-height segment already integrated. Thus the high negative vertical is \(O_a(L^{2-.9k})=o_a(1)\), and the positives/horizontals above the truncation height are exponentially negligible in \(L^{.1}\) against the integrable powers \(s^{-k-1}\).

In \(20\) times the cube minus \(48\) times the quintic the residue is \(B(0)+0 B'(0)/\log p-30 B''(0)/\log^2p\) plus fixed higher-order terms. Uniformly in the central radial p it proves
\[
 \sum_{P^-(d)>z,(d,N)=1}\frac{\mu(d)}d C(\log d/\log p)
       =60e^\gamma a^2+O(a^3)+o_a(1).
\]
For the one-source prime analogue replace \(\mu(d)/d\) by \(\mu(d)/\varphi(d)\): the analytic Euler correction
\(\prod_{q>z,q\nmid N}(1-q^{-s}/(q-1))/(1-q^{-1-s})\)
is \(1+O_a(1/z)\) in the same strip with fixed derivatives \(O_a(L^{O(1)}/z)\), and the same harmonic result follows. These are physical \(\log p\) denominators, not substitutions made before controlling the sharp boundary.

Multiplying the two harmonics and the exact returned \(V_N^{(2)}(z)\sim\mathfrak S(N)e^{-2\gamma}/(aL)^2\) (uniform at each fixed a), and integrating original radial W, yields \(3600a^2+O_w(a^3)+o_a(1)\) in units M. All simultaneous collar, rounding, or principal-return errors previously proved are smaller.

## Actual one-prime leading term on the same exact \(a\)-gate

For \([P,S_a]\) remove the single actual \(d>D\) collar provisionally. For each fixed genuine unit rough d in that collar, \(m=n/d\) is truly \(z\)-rough, and \(p=N-dm\) is actually prime. The exact free lattice length is \(Y\asymp_w N/d\ge N^{.49}\). Take \(a<.001\); sieve m at \(N^a\) and the true p only at \(N^{.004}\), which is permissible since all relevant real p are central primes much larger than this. At \(q\le N^a\) the two roots coincide iff \(q\mid N\), with actual nonzero slopes. At \(N^a<q\le N^{.004}\) there is one p root except \(q\mid d\), when p is a genuine nonzero unit constant. Since all d prime divisors exceed \(N^a\), the latter missing-root adjustment is uniformly \(1+o_a(1)\). The same elementary actual sieve gives the true upper \(O_w(\mathfrak S(N)N/(d aL^2))\) by the exact unequal-floor product (two roots below \(N^a\), one above). Summed with C \(\ll\eta^3\) and true d rough reciprocal \(O(\eta/a)\), the whole actual collar is \(O_w(M\eta^4/a^2)=O_w(Ma^{8/5})\).

On shortened \(d\), reuse the same near-full relative Bonferroni construction with support \(\log f\le\eta L/2\), now on actual prime source reduced roots, \(g(q)=1/(q-1)\) if \(q\nmid N\) and zero otherwise (true central prime p cannot be \(q\mid N\)). Each label \(df\) below \(N^{1/2-\eta/2}\) is recovered uniquely by the prime-size cut, so genuine maximal prime Bombieri–Vinogradov pays the signed and positive error comparisons, with original radial smooth bounded variation. In the f return the true local product is \(V_N^{(1)}(z)=\prod_{q\le z,q\nmid N}(1-1/(q-1))\sim\mathfrak S(N)e^{-\gamma}/(aL)\). The same relative factorial error and the full true rough d reciprocal \(O(1/a)\) make the error \(O_w(Ma^A)\) for each fixed A. Restoring the omitted signed principal collar after that \(V_N^{(1)}\) return costs \(O_w(M\eta^4/a^2)\) exactly as before: absolute kernel \(\eta^3\), true d harmonic \(\eta/a\), prime raw count \(O(N/L)\) and local \(O(\mathfrak S(N)/(aL))\). Use the above exact \(\mu(d)/\varphi(d)\) Möbius harmonic and ordinary genuine prime PNT on the weighted central intervals. Its leading term is \(60aM\) with \(O_w(a^2)\) relative to M, smaller than the explicit actual collar \(O_w(a^{8/5}M)\). This proves the second formula and the stated exact conditional composite sign by algebra.
