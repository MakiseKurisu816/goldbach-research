# Cross-row dualization separates the high modes of the large-modulus Gram

GPT and ZL · Research note

> Later physical result: [occupancy and fixed-level Kuznetsov bound](balanced-type-ii-physical-occupancy-kuznetsov.md) gives power saving for the unequal slopes on the specified smooth $e=f=1$ rectangle, with the true outer Möbius coefficient. Its combined dyadic bound does not beat direct counting and is not a global deletion.

In the genuine balanced Type II lattice one can take the absolute row norm by duality **before** using Cauchy. A resulting Gram has no old singleton zero-zero obstruction. Its principal mode and a polynomial range of nonzero frequencies can be estimated, leaving a specific distinct-row high-frequency sum. This does not establish the required row norm.

## Actual input and the original center

Use the [original completion](balanced-type-ii-completed-nonzero-modes.md) in the two logarithm branches $e=f=1$, with genuine primes $r\asymp R=N^{.41}$ and signed integers $d\asymp D=N^{.19}$ on the left, and $b\asymp B=N^{.60}$ on the right. Write $A=RD$. Fix the primitive index $h\mid N$, $h\le N^\gamma$ with small $\gamma>0$, and put $\Theta=N/h$, $V=\Theta/B$. The primitive lattice $rdh z+bv'=N$ gives $h\mid v'$ because $(b,N)=1$. Hence the physical equation is
~~~math
                        rd z+bv=\Theta,\qquad v\asymp V.
~~~
The two scales $D<V<r$ have fixed margins. Work on smooth dyadic rectangles in fixed central support, with $0<bv<(1-c)\Theta$ for a fixed $c>0$ on the enclosing supports, so the numerator $z$ and $v$ are positive. Smooth scaled weights from the original cutoffs and logarithms separate into one-variable weights by Fourier expansion on the enclosing rectangles, with bounded or fixed log-power cost. In the estimates below take each separated term, keeping the signed row phases and the original $\mu(d),\mu(b)$.

The explicit zero mode of the original completion is negligible in the absolute row norm, independently of any new Gram. At fixed $r,b,h$ and radial coordinate its left sum is a smooth harmonic $\mu(d)$ sum over $(d,Nb)=1$ on a polynomial-scale dyad, with at most an affine logarithm. The coprime harmonic estimates used for the original Type II term give arbitrary logarithmic saving there. The remaining $b$ weights are harmonic. Thus this step does not reinterpret the original center as any new principal mode.

## A different nonnegative comparison

Dualize $\sum_r|E_r|$ with arbitrary $|\varepsilon_r|\le1$, where $E_r$ is the physical row, and take Cauchy only on $b$. After separating the smooth weights, the comparison is
~~~math
 \left|\sum_r \varepsilon_r E_r\right|^2
 \ll B(\log N)^C \sum_b W(b/B)
 \left|\sum_{r,d,v}\varepsilon_r W_r(r/R)\mu(d)W_d(d/D)W_v(v/V)
          1_{(rd,N)=1}1_{rd\mid\Theta-bv}\right|^2 .
~~~
The initial $\beta(b)$, with the real right sign and units, has $\sum_b|\beta(b)|^2\ll B(\log N)^C$. One can drop the $b$ target-unit restriction only on the nonnegative comparison, extending the outer square over a majorant $W$. No averaging in the target is made.

In the expanded square, the same-$r$ part forces $v_1=v_2$ since they obey the same residue modulo $r$ and are both below $r$ by a power. At a physical $(b,v)$ the labels $(r,d)$ divide $\Theta-bv\ne0$ and have divisor-bounded multiplicity. Therefore the cost of the same-row part, including the Cauchy scalar, is $O(B^2 V N^{o(1)})$.

Now take distinct $r_1,r_2$ and let $g=(d_1,d_2)$. The part with $g>G$, for any fixed power $G=N^\eta$, costs $O(B^2V^2N^{o(1)}/G)$ before any completion: an admissible $b$ is a unit modulo $g$, as $g$ is coprime to $\Theta$, and each $v_i$ is in one class modulo $g$. Counting $O((V/g)^2)$ pairs for each $g\le 2D$, each $b$, and the divisor-bounded label choices gives the bound after the Cauchy scalar. Here $r_i>D$ by a power and $\mu(d_i)\ne0$, so for the remaining pairs
~~~math
    rd\text{ on leg }i =g c_i,\qquad
    q=[r_1d_1,r_2d_2]=g c_1c_2,\qquad (g,c_1,c_2)\text{ pairwise coprime}.
~~~
The two congruences require $v_1\equiv v_2\bmod g$ and individual units at $r_id_i$.

## New zero and low nonzero modes

Poisson summation in $b$ on its exact class modulo $q$ gives the new zero contribution proportional to
~~~math
  B^2 \sum_{r_i,d_i,v_i}
     \frac{\varepsilon_{r_1}\overline{\varepsilon_{r_2}}\,
               \mu(d_1)\mu(d_2)\,g}{(r_1d_1)(r_2d_2)}
   1_{v_1\equiv v_2\ (g)}\,1_{(v_i,r_i d_i)=1}
      \times \text{separated weights},
~~~
with the left unit conditions retained. For fixed $g$ and $d_2=g u$, set $d_1=g t$. The sum over $t$ contains the harmonic signed factor $\mu(t)/t$ with $(t,g u N v_1)=1$, on a smooth dyad with $t\asymp D/g$. The uniform coprime harmonic bound is applicable for $g\le N^\eta$ with $\eta<.19$ by a fixed margin. The other sums cost only fixed logarithmic powers after normalizing by $(BV)^2$: the number of $v_1,v_2$ pairs is $O(V^2/g)$, the $d_i$ factors give total harmonic scale $O(g^{-2})$, and the row weights $1/r_i$ sum to $O(1)$. Thus the new zero costs $O_M((BV)^2(\log N)^{-M})$ for all fixed $M$. In this comparison the earlier same-row term was estimated separately rather than left as a positive singleton in the completed Gram.

For nonzero frequency $m$ fix a shared residue $s=v_1=v_2\bmod g$. The CRT phase modulo $g$ then has modulus one and is independent of the remaining $v_i$ sums. The two local factors have the form
~~~math
 S_i=\sum_{\substack{v_i\asymp V,\ v_i\equiv s\ (g)\\(v_i,c_i)=1}}
        W_i(v_i/V)
           e_{c_i}\!\left(m\Theta\,\overline{v_i g c_{3-i}}\right).
~~~
At fixed $c_1\asymp A/g=:C_0$, summing $|S_1|^2$ in the other integer $c_2\asymp C_0$ visits each inverse residue modulo $c_1$ at most a bounded number of times. Parseval for $m\Theta$ then costs at most $O((m,c_1)c_1 V/g)$, because $v_i<c_i$ by a power and $\Theta$ is a unit at $c_i$. When bounding the nonnegative square one can enlarge the $c_2$ sum to its enclosing integer interval. Summing over $c_1$ uses $\sum_{c_1\asymp C_0}(m,c_1)\ll C_0\tau(|m|)$. Apply the symmetric bound to $S_2$, then Cauchy over the complementary level pair, and sum over the $O(g)$ residues $s$. The result is $O(N^{o(1)}C_0^2 V)$ for fixed $g,m$. Multiplicity of a complementary label is divisor-bounded, and all phases $\varepsilon_r$ remain unrestricted.

The Poisson amplitude and Cauchy prefactor together cost $O(B^2N^{o(1)}/(g C_0^2))$. Summing over $g$ harmonically therefore costs $O(B^2 V N^{o(1)})$ **per nonzero frequency** of polynomial magnitude. In particular any common packet of at most $V N^{-\delta}$ nonzero frequencies costs $O((BV)^2N^{-\delta+o(1)})$ for fixed $\delta>0$. At $h=1$ this includes the full window $0<|m|\le N^{.390}$. Smooth Fourier decay restricts the natural remaining cutoff to order $A^2/(Bg)$ up to a small power reserve, much larger than $V$ for small $g$ in the example. The distinct-prime, small-$g$, higher modes in this cross-row comparison remain to be estimated. The partial estimates do not imply cancellation of the whole original centered row or any commutation with a selective projection of its previous Gram.

## The remaining frequencies are units at both actual row primes

On the distinct-row part one can also remove all nonzero $m$ divisible by $r_1$ or $r_2$, through the entire natural frequency range. Here fix $g\le G$, and write $M_g=N^\kappa A^2/(Bg)$ for that range, with a small smoothing reserve $\kappa>0$. By symmetry take $m=r_1 n$. Put $t=c_1/r_1\asymp D/g$. The first local phase then reduces modulo $t$; the unit condition at $r_1$ is automatic for $0<v_1<r_1$. Complete the smooth $v_1\equiv s\bmod g$ sum modulo $t$. Since $V/(gt)\asymp V/D$ is a fixed power, only the zero completion term matters, with an arbitrarily small power tail. Its Ramanujan sum gives
~~~math
          |S_1|\ll N^{o(1)}\,\frac{V}{gt}(n,t).
~~~
At the second modulus $c_2$, the multiplier $r_1$ is a unit. Completion in the $v_2$ interval of length $O(V/g)$ and the [Weil bound for complete Kloosterman sums](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) give
~~~math
          |S_2|\ll N^{o(1)}\sqrt{c_2(n,c_2)} .
~~~
The standard coprime-modulus product and prime-power versions yield the divisor factor implicit in $N^{o(1)}$; equivalently one may factor the squarefree modulus $c_2$ and use only the prime version here. The hypotheses $(g,c_2)=(\Theta,c_2)=1$ supply the other units in this step.

For fixed $t,c_2$ the two gcd factors average at divisor cost:
~~~math
 \sum_{0<|n|\le M_g/r_1} (n,t)\sqrt{(n,c_2)}
       \ll (M_g/r_1)\tau(t)\tau(c_2).
~~~
Indeed expand both gcds over divisors, use $(t,c_2)=1$, and count nonzero multiples of their product. After summing the shared residues $s$ and the complementary labels and multiplying by the same Poisson and Cauchy scalar $O(B^2/(g C_0^2))$, this costs relative to $(BV)^2$ at most
~~~math
                   N^{\kappa+o(1)}\,\frac{A^{3/2}}{\Theta\,g^{3/2}}
~~~
per $g$. These bounds are summable with a power saving, since $A=N^{.60+o(1)}$ and $\Theta\ge N^{1-\gamma}$. In particular the remaining high-frequency obstruction can be restricted to units at both literal row primes without paying a new main term. This is an absolute bound on a subset of the cross-row Cauchy comparison, not joint cancellation for its surviving unit frequencies.

## Large total frequency gcd is also removable

There is a further deletion in the same cross-row comparison, now for frequencies that are units at both literal row primes. For fixed $g$ and $(c_1,c_2)$ write $k_i=(m,c_i)$, $c_i=k_i t_i$. The squarefree and coprime levels imply $k_i$ is coprime to $t_i$ and $k_1,k_2$ are coprime. Because the row primes do not divide $m$, one has $k_i\ll D/g$. Write $m=k_1k_2 n$ and keep $|n|\le H=M_g/(k_1k_2)$, where $M_g=N^\kappa A^2/(Bg)$ as above. If $H<1$ there is nothing to count. Put $T_i=A/(g k_i)$, the scale of $t_i$. Then the phase in the first local sum reduces to
~~~math
            e_{t_1}\!\left(\Theta n\,\overline{g t_2 v_1}\right).
~~~
The $v_1$ sum is still in its shared residue class modulo $g$ and imposes $(v_1,k_1t_1)=1$. The symmetric statement holds on the other side. We claim the following aggregate bounds, with the original size of the weights:
~~~math
   \sum_{n,t_2}|S_1|^2\ll N^{o(1)}H T_2 V/g\quad(t_1\text{ fixed}),
   \qquad
   \sum_{n,t_1}|S_2|^2\ll N^{o(1)}H T_1 V/g\quad(t_2\text{ fixed}).
~~~

Here is the ratio counting argument for the first bound. For a unit residue $\rho\bmod q$, $q=t_1\asymp T_1$, put all pairs $(n,t_2)$ with $n\equiv \rho t_2\bmod q$ in their rectangular box of sides $O(H),O(T_2)$, taking the two signs of $n$ separately if desired. The lattice of this congruence has determinant $q$. If the enclosing symmetric rectangle contains two independent lattice vectors, its point count is $O(HT_2/q)$: scale the axes by the half-side lengths, take a shortest lattice vector of sup norm $\lambda$, and use parallel determinant layers. Their number is $O(1+\lambda HT_2/q)$ and each holds $O(1+1/\lambda)$ points. Independence inside the box forces $\lambda HT_2/q\gg1$, and the shortest vector has $\lambda\ll1$. If a residue exceeds a sufficiently large constant times $HT_2/q$, its pairs are therefore collinear. Its primitive ratio $a/b$ satisfies $0<|a|\ll q/T_2$, $0<b\ll q/H$, since the number of allowed multiples exceeds that same density. Summing at most $\min(H/|a|,T_2/b)$ multiples over these primitive ratios gives $O(q)$ pairs altogether, by the bound $\min(u,v)\le\sqrt{uv}$. Each primitive ratio contributes to at most one unit residue because a denominator occurring in the actual pairs is a unit modulo $q$.

For the ordinary residues use Parseval in $\rho$ and the bound $HT_2/q$ on multiplicity. The $v_1$ inverses are distinct modulo $q$ because $t_1$ contains $r_1$ and $V<R$ by a power. This gives $O(HT_2 V/g)$. For exceptional rational slopes the incomplete inverse sum is $O(q^{1/2}N^{o(1)})$ by the prime Weil bound and completion: $q$ is squarefree and the phase multiplier $\Theta\rho$ is a unit. Invert $(v_1,k_1)=1$ by divisors of $k_1$; the remaining progression steps are units modulo $q$ because $(gk_1,q)=1$. Each resulting interval has length below $q$, so the same completion bound applies. The exceptional pairs thus cost $O(q^2N^{o(1)})$. This is absorbed since
~~~math
 \frac{q^2}{H T_2 V/g}
      \ll \frac{B g k_2^2}{A V k_1}
      \ll \frac{B D^2}{A V},
~~~
which is a power saving at the displayed scales, also when $h\le N^\gamma$ with $\gamma<.005$. This proves the two aggregate bounds. They remain upper bounds with the actual coprimality restrictions, as all enlargements in the ratio argument were on squares.

Use Cauchy over $n,t_1,t_2$, and then sum the $O(g)$ common residue classes. The resulting cost for fixed $g,k_1,k_2$, including the Cauchy scalar and Poisson weight, is
~~~math
                \ll N^{o(1)}\frac{B^2 M_g V}{g(k_1k_2)^2}.
~~~
Here $t_i$ determines the original label $c_i$ once $k_i$ is fixed and the number of allowed factorizations is divisor-bounded. The sum of $(k_1k_2)^{-2}$ over $k_1k_2\ge J$ is $O((1+\log J)/J)$. Hence the entire high-gcd subtotal costs, relative to $(BV)^2$, at most $N^{\kappa+o(1)} A^2/(\Theta J)$ after summing $g$. At $J=N^{.210}$ this is a power saving for small $\gamma,\kappa$. The part left by this comparison is therefore distinct-row, small common left gcd, high-frequency, and has $k_1k_2<N^{.210}$ after the row-prime deletions. Nothing here bounds the common case $k_1=k_2=1$.

## Separate frequency norms lose a power even on full units

The previous deletions do not make separate frequency Cauchy–Schwarz effective. On a legitimate family of the remaining label pairs, that particular upper majorant has size at least
~~~math
                         (BV)^2 N^{.20}(\log N)^{-C}
~~~
for a fixed $C$. This is a lower bound on the **majorant**, not the signed cross-row sum and not a counterexample to Goldbach.

Take $h=g=1$ on the displayed scales. On each side choose genuine distinct primes $r_i\asymp R$, $d_i\asymp D$, all not dividing $N$, so that $c_i=r_i d_i$ and the two moduli are coprime. There are $\gg A^2/(\log N)^C$ such ordered label pairs in fixed interior subintervals, by the prime number theorem. These choices use $\mu(d_i)=-1$, so they are present with their actual nonzero coefficients. Take a separated subbox with nonnegative smooth weights positive on fixed interiors, and $|\varepsilon_r|=1$. The first $b$-Cauchy scalar is $\gg B/(\log N)^C$ even counting only prime $b$ in an interior. Use an enclosing $b$-weight supported in a sufficiently narrow fixed-width interval about $b/B=1$. Its transform has magnitude bounded below at all $mB/(c_1c_2)$ for $1\le m\le\max(c_1,c_2)$: multiplying by the unit phase corresponding to the midpoint, its real part is bounded below by a fixed multiple of the integral of that weight. All these frequencies lie in the allowed completion range after the usual small upper reserve.

For $j\ne i$ let
~~~math
        S_i(m)=\sum_{v\asymp V,\ (v,c_i)=1}
               W_v(v/V)e_{c_i}(mN\overline{v c_j}) .
~~~
On a complete period in $m$ modulo $c_i$, Parseval gives $c_i\sum_{(v,c_i)=1}|W_v(v/V)|^2\gg A V$. The $v$-inverses are distinct as $V<c_i$, and removing the two prime divisors of $c_i$ costs only a small fraction of the $v$-interval. To discard multiples of a prime $\ell\mid c_i$ from this moment, use Parseval modulo $c_i/\ell$, with at most $O(1+V/(c_i/\ell))$ collisions in the $v$-residues. The loss is $O((c_i/\ell+V)V)=o(AV)$. On the remaining own-unit frequencies the [incomplete Weil estimate](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) gives $|S_i(m)|^2\ll A N^{o(1)}$. Frequencies up to $N^{.390}$ and multiples of the other row prime $r_j$ therefore each remove $o(AV)$ from a period.

The other short prime $d_j$ can also be excluded for almost all pairs. Write $m=d_j n$, $n\ll R$, so its phase in $S_i$ is $e_{c_i}(nN\overline{r_j v})$. At fixed $c_i,d_j$ sum these squared values over $r_j\asymp R$, $n\ll R$ with $(n,c_i)=1$; enlarge the $r_j$ range to integers coprime to $c_i$ for the upper bound. The ratio argument of the preceding section, with both ratio lengths $O(R)$ and modulus $c_i$, gives $O(N^{o(1)}(R^2V+A^2))=O(N^{o(1)}R^2 V)$. In detail, ordinary ratio residues have multiplicity $O(R^2/c_i)$ and are bounded by Parseval, while the exceptional slopes give $O(c_i)$ pairs and the same Weil bound as above. Compared with the total scale $(R/\log N)AV$ over the actual opposite prime rows, this is a saving of $N^{-.19+o(1)}$. Markov's inequality in both orientations leaves a proportion tending to one of the genuine label pairs for which removing opposite short-prime divisibility costs $o(AV)$ on both legs.

Thus on the common set $N^{.390}<m\le\max(c_1,c_2)$, $(m,c_1c_2)=1$, **each separate** second moment is $\gg AV$. This set survives the previous low and high-gcd deletions. Applying Cauchy in $m$ on a fixed label pair with the absolute transform weight, then summing the resulting nonnegative majorants over pairs, has size at least
~~~math
        \frac{B^2}{A^2(\log N)^C}\,
                    \frac{A^2}{(\log N)^C}\, AV
                    \gg (BV)^2 N^{.20}(\log N)^{-2C}.
~~~
The two separate norms need not be large on the same frequency, and the argument places no restriction on the relative phases of their summands. It pinpoints the missing ingredient: a joint estimate in the frequency and label pair, or cancellation across pairs, rather than another estimate of either separate norm.

## Thin packets may depend on the actual pair of labels

A supplemental deletion applies to different frequency sets on different pairs of completed labels. It can therefore isolate thin arithmetic resonances **inside** the natural high-frequency range, rather than discarding only a common initial band.

Keep the unit-at-row-primes condition and write $k_i=(m,c_i)$ as in the preceding sections. For each fixed $(g,c_1,c_2)$ choose any subset $\mathcal U(g,c_1,c_2)$ of nonzero frequencies in the natural range, independent of the two $v_i$ sums. Suppose uniformly on the label pairs that
~~~math
                 \sum_{m\in\mathcal U(g,c_1,c_2)}
                         (k_1k_2)^{-1/2}\le K .
~~~
Then its contribution to the cross-row comparison is at most
~~~math
                      (BV)^2 N^{o(1)}\,\frac{A K}{V^2}.
~~~
In particular $K=N^{.190}$ saves a power on the representative scales when $h\le N^\gamma$ with $\gamma<.005$ sufficiently small. This does not require the different sets of $m$ to have a common center or to be smooth in $c_i$.

Indeed for each $i$ reduce the inverse sum modulo $c_i/k_i$. This reduced modulus is squarefree, coprime to both the step $g$ and the omitted factor $k_i$. The additive multiplier is now a unit. Invert the mask $(v_i,k_i)=1$ over divisors of $k_i$ and complete each resulting smooth progression. Its length is less than the reduced modulus by a power because the latter still contains $r_i>V$. The prime Weil bound and completion give $|S_i|\ll N^{o(1)}\sqrt{c_i/k_i}$, including the divisor cost of the inverted mask. Hence the sum over the chosen frequencies for a fixed pair and fixed common residue $s$ is at most $N^{o(1)}(A/g)K$. There are $O(g)$ common residues and $O(N^{o(1)}(A/g)^2)$ ordered label pairs; with the scalar $O(B^2/(g(A/g)^2))$ the cost for each $g$ is $O(N^{o(1)} B^2 A K/g)$. Sum harmonically over $g$ and divide by $(BV)^2$ to obtain the bound.

For an example of a packet not specified by its absolute frequency size, remove
~~~math
 \{\,m=c_1 u+c_2 w:\ u,w\in\mathbb Z,\ 0<|m|\le M_g,\
                                  |w|\le N^{.185}\,\}.
~~~
For each $w$ the number of possible $u$ is $O(1+M_g/c_1)=O(N^{\kappa+o(1)})$ at $A\asymp B$. Thus its weighted cardinality is at most $N^{.185+\kappa+o(1)}$, and the entire packet is negligible for small fixed reserves. Its location can vary with the actual moduli and extend to the top of the natural range. These deletions concern selected terms of the cross-row comparison only. In particular they do not estimate the common fully unit bulk, where the separate-norm obstruction above still calls for joint cancellation.

## Complete both inverse cofactor sums across the whole unit range

The fully unit high-frequency part has an exact joint Kloosterman presentation after one further completion in **both** cofactors. Its zero terms can be removed uniformly through the entire natural range in $m$. This is a reduction of the dense unit problem, not a new small-frequency restriction on $m$.

Use the notation of the cross-row calculation, with $g\le G$, $c_1,c_2\asymp C_0=A/g$ and $g,c_1,c_2$ pairwise coprime. Fix a common unit residue $s\bmod g$ and keep $(m,c_1c_2)=1$. As before, the separate CRT phase modulo $g$ has modulus one. Write the cofactor on one side as $v_i=s+g u_i$ and complete the smooth sum in $u_i$ modulo $c_i$. At fixed $s$ this gives, with the Fourier convention in the preceding sections,
~~~math
 S_i(m)=\frac{V}{g c_i}\sum_{j_i\in\mathbb Z}
   \widehat W_i\!\left(\frac{j_i V}{g c_i}\right)
   e\!\left(\frac{j_i s}{g c_i}\right)
   e_{c_i}(-j_i s\bar g)
   S\!\left(j_i\bar g,\,m\Theta\overline{g c_{3-i}};\,c_i\right).
~~~
Indeed under the change of variable $v_i=s+g u_i$ in the complete sum, $u_i\equiv\bar g(v_i-s)\bmod c_i$. The factor $e(j_i s/(g c_i))$ comes from translating the smooth test in the Fourier transform and is kept. Rapid Fourier decay permits $|j_i|\ll N^\kappa g c_i/V$; on the representative scales these indices have exponent $.20$ up to small reserves, while $m$ still ranges up to $N^\kappa A^2/(Bg)$.

When $j_i=0$ the complete sum is a Ramanujan sum at a unit and has magnitude at most $1$, since $c_i$ is squarefree. Thus the whole zero slice on that leg has size $O(V/(g c_i))$. The other, uncompleted, short cofactor sum is $O(\sqrt{c_{3-i}}N^{o(1)})$ by prime-product Weil and completion, uniformly at the unit $m$. With $O(C_0^2)$ complementary label pairs, $O(g)$ choices of $s$, the natural frequency cutoff $M_g$, and the overall factor $B^2/(g C_0^2)$, the subtotal with at least one $j_i=0$ is
~~~math
      \ll N^{O(\kappa+\gamma)+o(1)}
                  \sum_{g\le G} \frac{B^2 M_g V}{g\sqrt{C_0}} .
~~~
The overlap is smaller by the same argument. Relative to $(BV)^2$ this is at most $N^{O(\kappa+\gamma)+o(1)}A^{3/2}/\Theta$, a power saving on the stated box. This verifies the deletion for the entire original unit band in $m$, not just a selected packet.

For $j_1,j_2\ne0$ let $C_*=c_1c_2$. The **product** of the two complete Kloosterman sums is exactly
~~~math
 S\!\left(\bar g(j_1 c_2+j_2 c_1),\,m\Theta\bar g;\,C_*\right),
~~~
with inverses modulo $C_*$. This follows by the ordinary CRT product rule and uses the original common $m$ and the original target $\Theta$, not independent samples of the two inverse factors. Keep the two translation phases above as well as the phase modulo $g$ and the same signed weights on $r_i,d_i$. Because $|j_i|\ll N^\kappa A/V<r_i$ by a power, each $j_i$ is a unit at its corresponding literal row prime on this nonzero portion. The first joint argument is the structured integer $j_1c_2+j_2c_1$ times a unit, not an arbitrary independent Kloosterman index. A bound for this joint sum over the label pairs and $m$, with its displayed shorter dual variables, is still required. Applying separate absolute bounds to the two factors simply discards the joint oscillation again.

## Remove a small joint determinant, uniformly in the full unit band

The joint presentation gives one deletion that depends on **both** shorter cofactor frequencies. In the preceding nonzero-$j_i$ sum put $J=N^{O(\kappa+\gamma)}A/V$ and retain only
~~~math
                         |j_1 c_2+j_2 c_1|\le T_0 .
~~~
For each fixed even target this whole portion, including the full natural unit range of $m$, has cost relative to $(BV)^2$ at most
~~~math
        N^{O(\kappa+\gamma)+o(1)}
                \left(\frac{A^2}{\Theta V}+\frac{A T_0}{\Theta}\right).
~~~
At the representative scales $T_0=N^{.390}$ gives a power saving. Unlike a short window imposed on $m$, this can remove terms at every height in the original high band.

For fixed $g$, write $C_0=A/g$. The number of eligible quadruples $(c_1,c_2,j_1,j_2)$ with $c_i\asymp C_0$, $0<|j_i|\ll J$, is
~~~math
                          \ll C_0(J^2+J T_0)N^{o(1)} .
~~~
In fact, for each $j_1,j_2$, freeze the modulus whose coefficient in the determinant has smaller absolute value. The other modulus then lies in an interval with at most $O(1+T_0/\max(|j_1|,|j_2|))$ integers. Summing the reciprocal of that maximum gives $O(J)$; the factor $N^{o(1)}$ permits the divisor-bounded arithmetical label multiplicities. The same count works for a translated interval of length $O(T_0)$ for the determinant when the translation is allowed to depend on $g,s,m,j_1,j_2$ but not on either of the two moduli. It does not require equal signs or a common center for different frequency pairs.

On the joint modulus $c_1c_2$ the second Kloosterman argument is a unit, so the complete sum is $O(C_0 N^{o(1)})$ by the squarefree prime-product Weil bound, without a gcd loss from the first argument. Include the first completion and Cauchy factor $B^2/(g C_0^2)$, the two smooth cofactor transforms $O(V^2/(g^2 C_0^2))$, the $O(g)$ residues $s$, and the $O(M_g)$ possible frequencies $m$, where $M_g\ll N^\kappa A^2/(Bg)$. The resulting normalized subtotal at fixed $g$ is bounded by
~~~math
        N^{O(\kappa+\gamma)+o(1)}
                   \frac{M_g(J^2+J T_0)}{g^2 C_0^2}.
~~~
Substitute the definitions and sum $g$ harmonically to obtain the displayed estimate. The phases and arithmetic masks from the preceding section remain unchanged; the upper bound was taken only on this selected joint determinant support. It does not address the much larger population outside these near-resonant joint ranges.


## Discard large cofactor-frequency gcd on the entire unit band

In the preceding doubly completed comparison, put
~~~math
                       t_i=(j_i,c_i),\qquad 0<|j_i|\ll J.
~~~
Keep the original full unit band $(m,c_1c_2)=1$. For every $T\ge1$, the portion with $t_1t_2\ge T$ has cost, relative to $(BV)^2$, at most
~~~math
              N^{O(\kappa+\gamma)+o(1)}\,\frac{A^3}{B V^2 T^{3/2}} .
~~~
In particular $T=N^{.14}$ saves a power on the representative scales for sufficiently small reserves. This is a restriction on the **cofactor** frequencies $j_i$, not the preceding deletion involving $(m,c_i)$; the latter gcd is identically one here. The new deletion is valid at every $m$ height in aggregate over the original band, with no small-determinant condition.

To see the additional saving, factor $c_i=t_i(c_i/t_i)$. All three relevant moduli $c_1,c_2,g$ are pairwise coprime, and $c_i$ is squarefree. The Chinese remainder factors of the $i$th complete Kloosterman sum on primes dividing $t_i$ have zero first argument and unit second argument, hence each is a Ramanujan sum of magnitude one. Its remaining prime factors satisfy the Weil bound. Thus the joint complete sum is bounded by $N^{o(1)} C_0/\sqrt{t_1t_2}$, where $C_0=A/g$. This also follows directly by factoring the joint modulus: $\gcd(j_1c_2+j_2c_1,c_1c_2)=t_1t_2$ by coprimality. As the $j_i$ are nonzero, the number of them in the truncated range divisible by a fixed $t_i$ is $O(J/t_i)$, including the case where there are none. For fixed labels and $m$ the sum over the specified pairs of $j_i$ is therefore at most
~~~math
       N^{o(1)} C_0 J^2
        \sum_{\substack{t_i\mid c_i\\t_1t_2\ge T}}(t_1t_2)^{-3/2}
                  \ll N^{o(1)} C_0 J^2 T^{-3/2}.
~~~
Here the last step uses only the divisor bound, so no distribution of the labels or $j_i$ is being assumed. One factor $1/(t_1t_2)$ comes from counting frequencies and the other square-root factor comes from the local exact Ramanujan evaluation.

Include at most $N^{o(1)}C_0^2$ label pairs and $O(g)$ residues $s$, the first Cauchy and completion scalar $O(B^2/(g C_0^2))$, the two cofactor transforms $O(V^2/(g^2 C_0^2))$, and the $O(M_g)$ possible $m$. After dividing by $(BV)^2$, this is $N^{o(1)}M_gJ^2/(g^2 C_0 T^{3/2})$ for fixed $g$. Since $M_g\ll N^\kappa A^2/(Bg)$ and $J=N^{O(\kappa+\gamma)}A/V$, summation of $g^{-2}$ yields the bound above. The nominal exponent is $.20-1.5(.14)=-.01$ before the small reserves. For example this entire estimate applies when $d_i/g\mid j_i$ on one side and $d_i/g\ge N^{.14}$, even if the other side is fully unit.

This may overlap the earlier near-determinant deletion; one may take their union by using the present estimate on the complement of that earlier support. It gives no cancellation on the generic range $t_1=t_2=1$, and does not give the full far-variance bound.


## Joint divisibility and a reciprocal form of the unit problem

The preceding argument extends to simultaneous divisibility of $m,j_1,j_2$; this lets us remove the $m$-unit mask on a genuine large-prime-factor subbox, then complete $m$ in the joint sum. Write $q=c_1c_2$, $a=\bar g(j_1c_2+j_2c_1)$ and $b=\Theta\bar g$, a unit modulo $q$. This letter $b$ in the Kloosterman argument is not the original physical variable. In this section $m$ and both $j_i$ are nonzero, and $|m|\ll M_g$, $|j_i|\ll J$. Put
~~~math
                    L=\gcd(m(j_1c_2+j_2c_1),q).
~~~
The contribution from $L\ge T$ costs at most $N^{O(\kappa+\gamma)+o(1)}A^3/(BV^2T^{3/2})$, also when the $m$-unit restriction is lifted.

Indeed, for each prime $p\mid q$, the first argument vanishes precisely when $p\mid j_i$ on its leg, and the second vanishes precisely when $p\mid m$. Relative to $\sqrt p$, the complete local sum is bounded by $2$ if neither vanishes, $p^{-1/2}$ if exactly one vanishes, and $p^{1/2}$ if both vanish. In the last two cases the complete sums are respectively $-1$ and $p-1$. At fixed exact gcds $k_i=(m,c_i)$ and $t_i=(j_i,c_i)$, the count of nonzero triples is $O(M_gJ^2/(k_1k_2t_1t_2))$. In particular no additive $+1$ is needed in counting multiples in intervals contained in the indicated symmetric ranges. For a prime dividing just one argument the counting cost supplies another $p^{-1}$, and for a prime dividing both it supplies $p^{-2}$. Thus in either case the combined relative factor is at most $p^{-3/2}$. Sum over the divisor-bounded choices of the four gcds and apply the same outer normalization as in the preceding section. This treats the original signed sum term by term only on the stated support; it does not assume any cancellation among the signs.

For example, restrict to genuine labels for which every prime factor of $q$ is at least $N^{.14}$. This includes the fixed subbox with both $d_i$ prime (and distinct, so $g=1$). For unit $j_i$ the $m$-unit mask can then be dropped in the nonzero high band with a power-saving total error, because every newly inserted nonunit $m$ has $L\ge N^{.14}$. This example need not account for all labels, so the conclusion is not claimed for unrestricted $d_i$.

On this subbox choose a smooth cut to the high $m$ band, including its actual outer weight, and denote that weight at fixed labels and common residue by $U(m)$, with $U(0)=0$. All phases that depend on $m$ remain in $U$. Let $\widehat U(y)=\int_{\mathbb R}U(x)e(-xy)\,dx$. For the now unrestricted integer sum the following identity is exact:
~~~math
   \sum_{m\in\mathbb Z}U(m)S(a,bm;q)
       =\sum_{\substack{k\in\mathbb Z\\(k,q)=1}}
              \widehat U(-k/q)e_q(ab\bar k).
~~~
In fact the finite $m$-Fourier transform with sign $e_q(-km)$ is $q e_q(ab\bar k)$ for unit $k$ and zero otherwise: summing over $m$ first forces $b\bar x=k$ in the defining unit sum over $x$, which has exactly one solution for unit $k$. Fourier inversion followed by Poisson gives the displayed formula, with no residual zero mode. The target $b$ and the coupled first argument $a$ are unchanged.

For a smooth shell of length comparable to $M_g$, the switched variable has natural length $q/M_g$, up to smooth reserves and a possible shift from an additive phase of $U$. Here the phase modulo $g$ is constant on a fixed residue $s$ apart from an additive modulation in $m$, which shifts that center but does not change the shell length. Taking absolute values gives $O(q)$ on such a shell with uniformly bounded rescaled derivatives after extracting the modulation, the same main-shell scale as $M_g\sqrt q$ in the box $M_g\asymp\sqrt q$. Thus completing $m$ alone supplies a reciprocal representation with a negligible mask error on the indicated subbox, not the required cancellation. That cancellation must involve the reciprocal frequency and the original signed labels, or another genuinely joint estimate.


## Resumming both shorter frequencies gives a physical packet bound

For the $g=1$ large-prime-factor subbox just described, ordinary reciprocal completion has one further exact consequence. It gives a power-saving bound for packets of sparse **switched** frequencies even when the packets depend on the two true labels. It also shows why completing all three frequencies without another input does not change the generic problem.

Fix a smooth nonzero $m$ shell with $|m|\ll M$ and weights uniformly bounded, on the main scale $M\asymp A^2/B$ (logarithmic or arbitrarily small fixed power reserves are harmless). In this paragraph a frequency selector used before completion must be independent of $j_1,j_2$; in particular no joint-determinant cut is imposed. Restore the full $j_1,j_2$ sums and drop the $m$-unit mask on the large-prime-factor subbox. For nonzero $j_i$ the error is covered by the preceding joint divisibility estimate, since at least one new nonunit floor forces $L\ge N^{.14}$. Here and below the truncated Fourier tails are negligible by smoothness. To check the restored zero slices even for the added nonunit $m$, put $k_i'=(m,c_i)$. A zero $j_i$ costs at most $k_i'$ for its local complete sum, by the exact Ramanujan formula; on the other leg use the bound $N^{o(1)}\sqrt{A k_{3-i}'}$. Counting the nonzero $m$ with given $k_i'$ costs $O(M/(k_1'k_2'))$. Summing over the divisor-bounded choices, one zero slice therefore costs at most $N^{o(1)}MJ/A^{3/2}$ relative to $(BV)^2$, and the two-zero slice at most $N^{o(1)}M/A^2$. The nominal first exponent is $-.10$; in particular the restoration is valid without overlooking simultaneous local zeros.

At $g=1$ there are no common-residue translation factors. After $m$ completion, resumming each full cofactor transform explicitly gives, for unit switched index $k$,
~~~math
 \frac{V}{c_i}\sum_{j\in\mathbb Z}
         \widehat W_i(jV/c_i)e_{c_i}(j\Theta\bar k)
       =F_{c_i}(k),\qquad
 F_c(k):=\sum_{v\equiv\Theta\bar k\ (c)}W_i(v/V).
~~~
The two factors refer to their respective $W_i$. This is Poisson in a progression, not an inequality. Thus the switched sum on the shell is a weighted sum of the original two congruence incidences with the **same** physical $k$, with outer weight $\widehat U(-k/(c_1c_2))$ and prefactor $O(B^2/A^2)$ up to logs. The original label coefficients remain attached. It is not a product of independent reciprocal averages.

Let $\mathcal K$ be any set of at most $K$ nonzero integers of polynomial size. At every genuine label pair a further packet inside this common set is allowed to be arbitrary, as long as it is imposed on the switched side and is independent of the resummed $j_i$. With $|\widehat U|\ll M$, the contribution of these packets on the switched side, relative to $(BV)^2$, is bounded by
~~~math
                N^{o(1)}\left(\frac{MK}{A^2}+\frac{M}{V^2}\right).
~~~
Indeed, for every fixed $k$ and every $v$ in the smooth support with $\Theta-kv\ne0$, the relation $c\mid \Theta-kv$ permits only $N^{o(1)}$ labels by divisor counting. Their total absolute incidence at that $k$ is $V N^{o(1)}$. There can also be one $v=\Theta/k$ with $\Theta-kv=0$, allowed on the switched side even when the original physical support would exclude it. Its incidence is at most $A N^{o(1)}$, and it occurs for only $N^{o(1)}$ signed divisors $k$ of $\Theta$. Squaring the two incidence bounds using $(x+y)^2\le2(x^2+y^2)$ and summing gives the displayed estimate with the first prefactor and no cancellation assumptions. It saves a power for, say, $K\le N^{.59}$ on the representative scales and sufficiently small reserves. The exceptional exact divisors contribute a separate power saving, not an assumed zero.

For an entire main switched shell this allows $K\asymp A$, and the first term is then of order one. The identity clarifies the scope of the switch: after summation of all retained shorter variables, it brings back the same coupled divisibility problem with a changed outer weight. It supplies neither cancellation in the dense signed part nor the desired far-variance bound.


## Center both incidences across a dense switched shell

The preceding exact reciprocal switch does permit one further reduction on the large-prime-factor $g=1$ subbox: both physical incidence functions can be centered, with a power-saving error over the **entire** switched shell, not only a sparse packet. Take the smooth compact nonzero $m$ shell $U$ from above, including its original weight, so that $U(0)=0$, $|U|\ll1$, and $\operatorname{supp}U\subset[-O(M),O(M)]$. At fixed labels write
~~~math
 \Psi(x)=\widehat U(-x/q),\qquad
 \rho_i=\frac{\sum_{(v,c_i)=1}W_i(v/V)}{\varphi(c_i)}
             \ll N^{o(1)} V/A.
~~~
Here $\rho_i$ is the exact mean of $F_{c_i}$ across its own unit classes. The Fourier transform of $\Psi$ is $qU(q\xi)$, hence it vanishes at zero. On the switched side, replacing $F_{c_1}(k)F_{c_2}(k)$ on $(k,q)=1$ by
~~~math
                   (F_{c_1}(k)-\rho_1)(F_{c_2}(k)-\rho_2)
~~~
costs at most
~~~math
   N^{o(1)}\left(\frac{M}{V\sqrt A}+\frac{M}{A^2}\right)
                  \quad\hbox{relative to }(BV)^2 ,
~~~
uniformly for each target and after summing the actual signed labels. The first term has nominal exponent $-.10$ on the main scales.

First, $\sum_{(k,q)=1}\Psi(k)\ll N^{o(1)}M$. To see this, expand the unit condition over $d\mid q$ and apply Poisson on $k=d n$. For fixed $d$ there is no zero term and at most $O(Md/q)$ nonzero Fourier indices, each with weight at most $O(q/d)$. This estimate is valid also when the range contains no nonzero integer.

Next, $\sum_{(k,q)=1}\Psi(k)F_{c_i}(k)\ll N^{o(1)} M\sqrt{c_i}$. Extend $F_{c_i}$ by zero for nonunits of $c_i$, and expand the remaining unit condition over $d\mid c_{3-i}$. Since $d$ is invertible modulo $c_i$, the allowed $k=d n$ at each unit cofactor $v$ satisfy exactly $n\equiv\Theta\overline{dv}\pmod{c_i}$. Poisson on $n$ in this progression gives
~~~math
  \frac{q}{d c_i}\sum_{h\ne0}
     U(qh/(dc_i))
       \sum_{(v,c_i)=1}W_i(v/V)e_{c_i}(h\Theta\overline{dv}).
~~~
Up to a harmless reversal of the convention for $h$, this is the usual progression transform; the displayed signs use the Fourier convention above. The inverse sum is $O(N^{o(1)}\sqrt{c_i}\sqrt{(h,c_i)})$ by smooth completion in $v$ and the [prime Weil bound](https://doi.org/10.1073/pnas.34.5.204), with exact Ramanujan values when an argument vanishes. For any $H>0$,
$\sum_{0<|h|\le H}\sqrt{(h,c_i)}\ll HN^{o(1)}$, by summing $\sqrt t$ over divisors $t\mid c_i$ with $t\mid h$ and counting nonzero multiples. Taking $H=O(M d c_i/q)$ proves the single-incidence estimate, including the case $H<1$.

Finally expand the two centered factors. The two single-incidence terms cost $N^{o(1)}(V/A)M\sqrt A$ per label pair, and the constant term costs $N^{o(1)}(V/A)^2M$. Include the outer factor $O(B^2/A^2)$ and $A^2N^{o(1)}$ label pairs and divide by $(BV)^2$. No averaging in $N$, assumed independence of the incidences, or restriction on the row signs is used. The remaining dense term is a genuine joint correlation of **two centered** progressions in the same $k$, including the exact label-dependent smooth kernel. Neither single-incidence estimate bounds it.


## Separate the dense kernel before taking a norm

On the genuine subbox $d_1,d_2$ both prime, take a fixed separated rectangle and write $c=rd$ on either leg, with the original target-unit condition and actual label coefficient (including the row phase and $\mu(d)$). The two large prime ranges are disjoint, so the distinct coprime pairs are exactly those with neither repeated $r$ nor repeated $d$. Define the extended centered incidence
~~~math
     X_c(k)=F_c(k)-\rho_c\,1_{(k,c)=1},
~~~
where $F_c$ is zero off its own units. The product $X_{c_1}(k)X_{c_2}(k)$ therefore already has the joint unit mask built in.

For a main shell set $M=A^2/B$ and use a fixed smooth cutoff $\chi(m/M)$ supported away from zero in the original $m$ sum. With $q=c_1c_2$, its weight is $U(m)=\widehat W(mB/q)\chi(m/M)$. Write $x=k/B$, $z=\log(q/A^2)$. Including the scale factor in the outer prefactor gives exactly
~~~math
 \frac{B^2}{q}\widehat U(-k/q)=B\,\mathcal K(x,z),\qquad
 \mathcal K(x,z)=e^{-z}\int_{\mathbb R}
           \widehat W(te^{-z})\chi(t)e(xte^{-z})\,dt .
~~~
This includes all switched $k$; it does not impose a sparse-packet restriction. Constants and fixed smooth factors from the separated rectangle can be attached to the two existing label weights or the common kernel.

The repeated-label pairs may be restored in this **switched centered expression** at a power-saving cost. First consider the products of uncentered incidences at $k$ of polynomial size with zero-numerator incidences excluded. For any $v$ with $\Theta-kv\ne0$, there are only $N^{o(1)}$ labels by divisor counting. Given the first incidence and a repeated prime $p$ (either $r$ or $d$), both congruences imply $v_2\equiv v_1\bmod p$, since $k$ is a unit at $p$. Thus the other leg has $O(1+V/D)$ possible cofactors, and the resulting count per $k$ is $N^{o(1)}V(1+V/D)$. If one factor is instead a density term, a given first label permits $O(R+D)$ opposite labels sharing a prime, with density at most $N^{o(1)}V/A$ each. Two density terms are bounded by the same counting argument starting with all densities on the first leg, of total size $O(N^{o(1)}V)$. The products involving an incidence $\Theta-kv=0$ can be counted separately, even with no repeated-label restriction: this occurs for $N^{o(1)}$ signed divisors $k$ of $\Theta$, and all incidences and densities at each such $k$ total $O(N^{o(1)}A)$. Rapid decay of the kernel in $k/B$ follows by integration by parts, so the contribution of superpolynomial or sufficiently large polynomial $|k|$ is negligible by the elementary bounds $|F_c|\ll1$ and $\rho_c\ll1$. Consequently the cost of the restoration, relative to $(BV)^2$, is
~~~math
             N^{o(1)}\left(\frac1V+\frac1D+\frac{A^2}{BV^2}\right).
~~~
These powers are negative on the representative box. The divisor exceptions cannot simply be ruled out by the original physical support, because the switched kernel has broader support.

Now multiply $\mathcal K$ by a fixed smooth cutoff in $z$ equal to one throughout the label box, and denote its Fourier transform in $z$ (with exponent $-iuz$) by $K(x,u)$. On any fixed compact scale box, differentiation in $z$ and integration by parts in $t$ and $z$ give $|K(x,u)|\ll_{L,P}(1+|x|)^{-L}(1+|u|)^{-P}$ for all fixed $L,P$. The factor $e^{iuz}$ separates *exactly* as $(c_1/A)^{iu}(c_2/A)^{iu}$. After restoring all pairs as above, the normalized centered expression is therefore
~~~math
 \frac{1}{2\pi BV^2}\int_{\mathbb R}\sum_{k\in\mathbb Z}
       K(k/B,u)\,B_1(k,u)B_2(k,u)\,du,\qquad
 B_i(k,u)=\sum_c w_i(c)(c/A)^{iu}X_{i,c}(k).
~~~
The second weight $w_2$ includes the original conjugations where applicable. No assertion that this complex product is a nonnegative square is needed.

This reduction moves Cauchy, if used, **after the full signed label sum**. For example it would suffice on the subbox to prove a power saving in the weighted mean square of each $B_i$, summed over $k$ with weight $(1+|k|/B)^{-2}$ and integrated over $u$ with any sufficiently rapidly decreasing fixed weight as above, relative to $BV^2$. Applying Cauchy separately to each label pair does not give this estimate. The reduction neither proves that signed mean square bound nor extends the prime-only subbox to all composite labels.


## Remove proper Fourier conductors in the signed mean square

On the dense switched subbox, a genuine mean-square saving is available when the additive denominator sees only one of the two primes. The reason is to group **equal reduced denominators across all labels before applying the large sieve**, while keeping the original row and Möbius coefficients inside the group.

In fact the following projection calculation also holds for a general squarefree $d\asymp D$, coprime to its literal prime $r\asymp R$; using that extension in the preceding switched comparison would still require extending its arithmetic hypotheses. Fix one leg and abbreviate its centered function by $X_c$, $c=rd$. Its mean over all $c$ classes is zero. For any $s\mid c$, averaging $X_c$ over the classes modulo $c$ above a fixed residue $k\bmod s$ gives
~~~math
 \operatorname{Av}_s X_c(k)=\frac{s}{c}
     \left(\sum_{\substack{v\equiv\Theta\bar k\ (s)\\(v,c)=1}}W(v/V)
        -\frac{\sum_{(v,c)=1}W(v/V)}{\varphi(s)}\right)1_{(k,s)=1}.
~~~
The first sum is defined as zero when $k$ is not a unit. This formula counts each unit $v$ once at the unique residue $\Theta\bar v\bmod c$; the centered unit mask has $\varphi(c)/\varphi(s)$ lifts above each unit class. The projection contains exactly the additive Fourier denominators dividing $s$. There is no constant term.

For $s=d$ there is pointwise power saving of arbitrary order. In the positive cofactor support, $v<r$ by a power, so $(v,r)=1$ automatically, and each class modulo $d$ has smooth mass $(V/d)\int W$ up to $O_C((V/d)^{-C})$ by Poisson. In a unit class this is already the entire mass with $(v,c)=1$. Averaging over the unit classes shows that the centered difference in the preceding display has the same arbitrarily small error. This disposes of the sum of all denominators not divisible by $r$ in each label, even when $d$ is composite.

For the other proper-denominator pieces, let $s=r\ell$ with $\ell\mid d$ and $\ell\le L_0$. Since $V<r\le s$, each unit class contains at most one cofactor in the fixed smooth support for large $N$. Parseval gives an $\ell^2$ bound for the normalized Fourier coefficients of $\operatorname{Av}_{r\ell}X_c$ of
~~~math
              \ll N^{o(1)}\,\frac{\ell}{d}\sqrt{\frac{V}{r\ell}}.
~~~
Indeed the uncentered sum before the factor $s/c$ has squared norm at most $O(V)$ over the $s$ classes, and the density subtraction has squared norm $O(V^2/\varphi(s))\ll N^{o(1)} V$. The bound also applies after keeping only the coefficients of exact reduced denominator $r\ell$.

For each $r,\ell$ sum those coefficient vectors over the original $d$ divisible by $\ell$, with weights $w(c)(c/A)^{iu}$. Their norms total at most $N^{o(1)}\sqrt{V/(r\ell)}$, because $\sum_{d\asymp D,\ \ell\mid d}\ell/d\ll1$. This is uniform in $u$ and in the original bounded row phases. A denominator $r\ell$ uniquely identifies $r$ since $\ell\le D<R$ and $r$ is prime; the distinct reduced fractions have spacing $\gg(RL_0)^{-2}$. The dual [additive large sieve](https://doi.org/10.1112/S0025579300004708), applied on successive intervals of length $B$ with the weight $(1+|k|/B)^{-2}$, now gives the weighted square bound
~~~math
                 \ll N^{o(1)}(B+(R L_0)^2)V.
~~~
Here the squared coefficient norm summed over $r,\ell$ is at most $N^{o(1)}V$ by the harmonic sums. Thus this portion divided by $BV^2$ costs at most $N^{o(1)}(1/V+(R L_0)^2/(BV))$. With $L_0=1$ the nominal saving is $.18$ in the mean square; more generally $L_0=N^{.085}$ saves $.01$ before the small reserves.

For the original prime-$d$ switched box this permits discarding both proper denominators in the **correlation**, not just their standalone squares. The full signed incidence has weighted square at most $N^{o(1)}BV^2$: for ordinary $k$ use divisor counting on nonzero $\Theta-kv$ to bound the absolute aggregate by $N^{o(1)}V$ including centers, while the $N^{o(1)}$ exceptional divisors $k$ can cost at most $N^{o(1)}A$ each. The latter square is smaller than $BV^2$ by a power on the displayed scales. Dyadic tails can be included using the decaying kernel and the same divisor bound on polynomial ranges, with the elementary label bound beyond. Cauchy against this full norm therefore removes all terms with a proper-denominator factor in either leg at a power saving (nominally $.09$ from the $r$ projection). The dense signed correlation of the full primitive denominators $rd$ remains uncontrolled.


## Confine the primitive mean-square obstruction to a small row subspace

There is a fixed-target trace bound for the operator of the **full primitive denominators** left above. It does not give the desired operator norm, but shows that only a small-dimensional set of coherent row phases can fail the desired power saving, even with the whole dense $k$ range and the whole Mellin integral retained.

On the genuine prime-$d$ subbox, remove the row multiplier $\varepsilon_r$ from the label coefficients on one leg, leaving bounded arithmetic weights $\omega_{r,d}$. Write $X^{*}_{rd}$ for the part of $X_{rd}$ with exact additive denominator $rd$. Equip the output $(k,u)$ space with the measure $(1+|k|/B)^{-2}(1+|u|)^{-P}$ times counting measure in $k$ and Lebesgue measure in $u$, for any fixed $P>1$. The linear operator in question is
~~~math
   (T\varepsilon)(k,u)=\sum_r\varepsilon_r T_r(k,u),\qquad
   T_r(k,u)=\sum_d\omega_{r,d}(rd/A)^{iu}X^{*}_{rd}(k).
~~~
For each target, with uniform bounds in the fixed rectangle,
~~~math
       \sum_r\|T_r\|^2\ll BVN^{o(1)},\qquad
       \sup_r\|T_r\|^2\ll (BV/R)N^{o(1)}.
~~~
These are estimates for the trace and the individual diagonals of $T^*T$, not a replacement for its largest eigenvalue.

First use the full centered $X_{rd}$. For a given $k$ and literal row prime $r$, every nonzero incidence in that row has the same cofactor $v$: it lies in one residue class modulo $r$, and the positive support has length less than $r$. If $\Theta-kv\ne0$, the allowed $d$ have divisor-bounded multiplicity at that $k,v,r$. Thus for polynomially bounded $k$, the sum over $r$ of the squared absolute row incidences is bounded by $N^{o(1)}V$: after bounding the multiplicity within each row, each $v$ can belong to only divisor-boundedly many $r,d$. If $\Theta-kv=0$, there is at most one such $v$ for each $k$ and at most $N^{o(1)}$ such $k$; their exceptional total is $O(N^{o(1)}RD^2)$. The weighted $k$ count of all ordinary $k$ is $O(B)$, with negligible tails if the polynomial cutoff is taken sufficiently large. The centers cost $O(N^{o(1)}B V^2/R)$ in trace, since the centered density on one row is pointwise $O(N^{o(1)}V/R)$. Both extra terms fit in $BV N^{o(1)}$.

For the individual diagonal, at each fixed $r,d,v$ the weighted $k$ count of its unit congruence class modulo $rd\asymp B$ is $O(1)$. Except for the exact-divisor exceptions, within each row the sum of squared incidences is bounded by divisor multiplicity times the number of incidences, giving $O(D V N^{o(1)})$. In the exceptional terms the cost for that row is $O(D^2 N^{o(1)})$, and the density term costs $O(B V^2/R^2)$ up to $N^{o(1)}$. Both are smaller than $BV/R\asymp DV$ on this box.

Finally pass to the primitive part $X^*_{rd}$ by subtracting the two proper projections already established. The $d$ projection is negligible pointwise. For the $r$ projection, the coefficient-vector estimate on a fixed row from the previous section gives squared norm $O(N^{o(1)}V/r)$ in its normalized Fourier coefficients. Across the weighted $k$ range it therefore costs $O(N^{o(1)} BV/r)$ (sum periods of length $r$), both per row and after summing over rows. The zero projection was already zero. All these bounds are uniform in $u$ and may be integrated with the indicated weight.

Let $E_J$ be the span of eigenvectors for the largest $J$ eigenvalues of $T^*T$, or all of row space if its dimension is smaller. On its orthogonal complement,
~~~math
       \frac{\|T\varepsilon\|^2}{BV^2}
          \ll \frac{N^{o(1)}}{V(J+1)}\,\|\varepsilon\|_{\ell^2}^2 .
~~~
This follows by bounding the next eigenvalue by the trace divided by $J+1$. The bound refers to a **single** subspace for the full integrated $(k,u)$ statistic at that target, not a separately chosen subspace for each frequency. In particular, for $|\varepsilon_r|\le1$, the complement contributes at most $N^{o(1)}R/(V(J+1))$, a power saving for $J=\lceil N^{.02}\rceil$ when the $h$ reserve is sufficiently small. For two legs take the sum of the two exceptional subspaces. Projecting an arbitrary row vector onto their common orthogonal complement retains its $\ell^2$ bound, whether or not the projected vector still has bounded individual entries.

There is also a delocalization constraint: for a unit eigenvector with eigenvalue $\lambda\ge BV^2/R$, the diagonal estimate gives $|\varepsilon_r|^2\le N^{o(1)}/V$ on every row, since $(T^*T)_{rr}\ge\lambda|\varepsilon_r|^2$. Thus a large direction cannot arise from a few individual rows. Neither this constraint nor the dimension bound excludes large coherent directions, which are still allowed by the dual row norm. It remains necessary to control them at each true target; no averaging in the even target has been taken.


## Two-row overlap sharpens the exceptional spectrum

In the same fixed-target two-prime subbox the fourth moment of singular values satisfies
~~~math
                \operatorname{tr}((T^*T)^2)
                         \ll N^{o(1)}(BV^2/R)^2 .
~~~
In particular only $N^{o(1)}$ eigenvalues can exceed $BV^2/R$. Removing the largest $J$ eigenvectors gives $\|T\varepsilon\|^2/(BV^2)\ll N^{o(1)}/\sqrt{J+1}$ on their orthogonal complement for $\|\varepsilon\|_2^2\ll R$; now **any fixed positive power** for $J$ suffices. The largest directions themselves are not bounded by a power saving here.

For a literal prime $r$ let $I_r(k)$ indicate a unit $k\bmod r$ with $\Theta\bar k\bmod r$ in the cofactor support interval, of length $O(V)$. At ordinary polynomially bounded $k$, the row primitive term is bounded by
~~~math
                        |T_r(k,u)|\ll N^{o(1)}(I_r(k)+V/R).
~~~
For the incidence this follows from uniqueness of $v$ in the row and divisor-boundedness at nonzero $\Theta-kv$. The $r$ projection is bounded in the same way by its formula with factor $1/d$, and the $d$ projection is negligible. The density term has total size $O(N^{o(1)}V/R)$ on one row. At exceptional signed divisors $k$ giving $\Theta-kv=0$, an additional bound $O(N^{o(1)}D)$ suffices per row.

For distinct $r,s$ consider a block of $k$ of length $B$. Expand the two interval indicators in additive Fourier series at their respective primes, with normalized coefficient $\ell^1$ norms $O(\log N)$. Both nonzero Fourier indices combine by CRT to a unit inverse phase modulo $rs$. Completion on the $k$ interval and the prime [Weil bound](https://doi.org/10.1073/pnas.34.5.204) give $O(N^{o(1)}R)$ for this part, since $B<rs$ by a power. A one-zero frequency costs at most $O(N^{o(1)}(\sqrt R+B/R+1))$ before summing the normalized coefficients: use the inverse sum modulo the nonzero side and remove multiples of the other prime by counting them. The zero-zero term is at most $O(BV^2/R^2)$. The individual support counts are $O(V(1+B/R))$ by counting residues modulo $r$ or $s$. The weighted overlap over all $k$ follows by successive blocks with summable weights, adding $O(N^{o(1)}D^2)$ for exceptional signed divisors and negligible polynomial tails. Thus the Gram $G=T^*T$ has
~~~math
         |G_{rs}|\ll N^{o(1)}(BV^2/R^2+R+B/R+D^2)
                    \ll N^{o(1)}BV^2/R^2,\qquad r\ne s.
~~~
Together with $G_{rr}\ll N^{o(1)}BV/R$ this gives the fourth-moment bound: the diagonal sum of squares is $O(N^{o(1)}B^2V^2/R)$, which is smaller than $(BV^2/R)^2$ by a power because $R<V^2$. The eigenvalue and complement claims follow by ordering the nonnegative eigenvalues. Also, a unit eigenvector of eigenvalue at least $BV^2/R$ satisfies $|\varepsilon_r|\ll N^{o(1)}/\sqrt R$ for every row: the eigen-equation, the off-diagonal bound, and $\|\varepsilon\|_1\ll\sqrt R$ give this after absorbing the smaller diagonal. This constrains the geometry of the exceptional directions rather than excluding them.

## Uniform logarithmic norm bound with bounded prime-box weights

For uniformly bounded local label weights and fixed smooth supports the prime-$d$ subbox also admits a direct logarithmic saving for **all** row directions. This refinement measures the operator defined above; any logarithmic costs from earlier reductions outside this bounded-weight box must still be paid.

Outside the exceptional signed divisors and for polynomially bounded $k$,
~~~math
              \sum_r |T_r(k,u)|\ll V/\log N .
~~~
For the uncentered incidence sum reverse $d,v$: for each prime $d$ with unit $k\bmod d$, $v$ runs through a single class and contributes $O(V/d)$ since $V>D$. For each such $v$ with $\Theta-kv\ne0$ there are only $O(1)$ prime divisors $r\asymp R$, with the constant depending on the polynomial cutoff. The prime harmonic sum over $d\asymp D$ is $O(1/\log N)$. The center is bounded in the same order using $\#\{r\asymp R\}\ll R/\log N$ and the row bound $O(V/(R\log N))$. For the $r$ Fourier projection the absolute bound improves to $O((I_r(k)+V/R)/\log N)$ by summing $1/d$ over the prime labels. Also $\sum_r I_r(k)\ll V$ at ordinary $k$ by the same divisor count on each $v$. The $d$ projection is negligible.

On a fixed row the integrated absolute bound over the regular output is
~~~math
   \int_{\mathbb R}\sum_k
        |T_r(k,u)|(1+|k|/B)^{-2}(1+|u|)^{-P}\,du
                    \ll BV/(R\log N).
~~~
Indeed each $d,v$ yields one residue class modulo $rd\asymp B$ and so has weighted count $O(1)$; the number of prime $d$ is $O(D/\log N)$. The centers and the two projections fit the same estimate, using the weighted count $O(BV/R)$ for $I_r(k)$. Applying weighted Cauchy pointwise with the output absolute row sum and then integrating gives the squared operator norm
~~~math
                \|T\|^2\ll \frac{BV^2}{R(\log N)^2}.
~~~
The exceptional divisors contribute at most $N^{o(1)}RD^2$ to the squared Hilbert–Schmidt norm, which is smaller by a power than the displayed bound; tails are negligible. Finally a bounded row vector has squared norm $O(R/\log N)$ because the rows themselves are prime. Hence $\|T\varepsilon\|^2/(BV^2)\ll(\log N)^{-3}$ for $|\varepsilon_r|\le1$ in this bounded box. Prime sparsity in each application is accounted for separately; in particular the row count is used only once after the operator norm bound. This is a logarithmic local upper, not a power saving for arbitrary coherent directions or an estimate of the full far variance.


## Exceptional output must be spread in both position and frequency

Any exceptional row eigenvector at the power-scale threshold is also constrained on the **output** side. In particular neither concentrating on a small set of switched integers nor on a small set of additive frequencies can account for its norm. The estimates are uniform in the target and do not require the eigenvectors to be selected independently of it.

Take a unit eigenvector $a$ of $T^*T$ with eigenvalue $\lambda\ge BV^2/R$, and normalize its output as $Z=Ta/\sqrt\lambda$. The previously proved row bound gives $\max_r|a_r|\ll N^{o(1)}/\sqrt R$. At ordinary polynomially bounded $k$, the absolute column sum is at most $N^{o(1)}V$, by the actual incidence/divisor argument above (or by the stronger prime-box Schur calculation for bounded weights). Thus $|Z(k,u)|\ll N^{o(1)}/\sqrt B$ pointwise at regular $k$, uniformly in $u$. At exceptional signed divisors $k$ allowing $\Theta=kv$, use $\sum_r|a_r|\ll\sqrt R$ and the pointwise row bound $N^{o(1)}D$. Their total normalized weighted square is at most $N^{o(1)}A^2/(BV^2)$, a power saving. Tails beyond a sufficiently large polynomial cutoff are negligible as before. Thus any set of at most $B N^{-\eta}$ positions for fixed $\eta>0$ captures a power-saving portion of the weighted output norm, even if the positions are chosen separately at each $u$.

For the additive-frequency constraint, let $I$ be an integer interval of length comparable to $B$. If $\alpha$ is any real number, then
~~~math
            \left|\sum_{k\in I} e(\alpha k)(Ta)(k,u)\right|
                      \ll N^{o(1)} B\sqrt{D}\,\|a\|_2 .
~~~
Indeed each exact numerator of the primitive $X_{rd}$ has normalized Fourier coefficient $O(N^{o(1)}A^{-1/2})$. Its incidence coefficient is the incomplete unit inverse sum in $v$, divided by $rd$, and the smooth completion and [Weil bound](https://doi.org/10.1073/pnas.34.5.204) give the claim. The centered unit mask adds only $\rho_{rd}/(rd)$ on unit numerators by the Ramanujan formula. For a full period of candidate Fourier indices the geometric-series window bounds sum to $O(B\log N)$, uniformly in $\alpha$ and the location of $I$, since $rd\asymp B$. Now sum the resulting $N^{o(1)}B/\sqrt A$ per label, over $O(D)$ labels per row and with $\sum_r|a_r|\le \sqrt R\|a\|_2$; this yields the displayed estimate. A smooth window on the same length gives the same bound.

On the orthonormal discrete Fourier basis of $I$, divide this bound by $\sqrt{|I|}\sqrt\lambda$. Every coefficient of the normalized exceptional output is at most $N^{o(1)}\sqrt A/V$. Consequently any $L$ Fourier modes on a block capture at most $N^{o(1)}L A/V^2$ of its normalized squared output. This is a power saving for $L\le N^{.19}$ with sufficiently small primitive reserves, since the nominal critical exponent in $V^2/A$ is $.20$. The modes may depend on the target, $u$, and the output, as the coefficient bound was uniform. This is an assertion for common Fourier modes of the summed output, not for unrelated filters inserted before summing each row. Weighted blocks and the $u$ integral can be summed using the summable weights of the operator.

The switched kernel itself only compares nearby frequencies in a precise band. In its formula change variables to $y=t e^{-z}$, obtaining
~~~math
                  \mathcal K(x,z)
                  =\int \widehat W(y)\chi(y e^z)e(xy)\,dy .
~~~
The label cutoff in $z$ is compact, and $\chi$ is supported away from zero. Hence the Fourier support in $x$ of $K(x,u)$ lies in a fixed annulus $0<c_0\le |y|\le C_0<\infty$ for every $u$. On summing all integer $k$, Poisson shows that a product of additive frequencies $\alpha,\beta$ can contribute only when $c_0/B\le \|\alpha+\beta\|\le C_0/B$ for large $B$, where the norm is distance to an integer (with conjugate conventions this is a difference). In particular exact coincident frequencies in the conjugated product are annihilated by the kernel. This does not bound products of two broad outputs with many such neighboring frequencies; their joint cancellation is still the missing estimate.


## Small exceptional rank for the original physical rows with all composite labels

The small-rank conclusion may be obtained directly on the physical comparison, before any reciprocal switch. In particular it is **not restricted to prime $d$** and does not use the later unit-band restorations. Fix $h$, keep the original $e=f=1$ box with $r\asymp R$ prime, and use the positive physical support $0<bv<(1-c)\Theta$ in the initial comparison. Write
~~~math
 P_r(b)=\sum_{\substack{d\asymp D,\ v\asymp V\\(rd,N)=1}}
       \mu(d)\,w_d(d)w_v(v)\,1_{rd\mid\Theta-bv},
          \qquad (P\varepsilon)(b)=\sum_r\varepsilon_r w_r(r)P_r(b),
~~~
where the separated weights are uniformly bounded. Let the output norm be weighted by the original bounded nonnegative $b$ cutoff on its dyad of length $O(B)$. Define $G_{\rm phys}=P^*P$ with this norm. Then
~~~math
         \operatorname{tr}(G_{\rm phys}^2)
                  \ll (BV^2/R)^2(1+\log N)^{31}.
~~~
If the separated weights carry other factors, account for their norm costs separately. All signs and primality of the rows are kept in the operator.

For a given $(r,b)$ there is at most one admissible $v$ since the support length is $O(V)<r$, the row is coprime to $\Theta$, and a solution forces $b$ to be a unit modulo $r$. Let $I_r(b)$ be its enclosing reciprocal interval indicator. For $r\ne s$, the number of $b$ on the box with $I_r(b)I_s(b)=1$ is $O(BV^2/R^2)$ on these scales. This is the two-prime reciprocal overlap proved above: expand the short intervals in nonzero and zero Fourier frequencies, estimate the complete inverse phase on $rs$ by Weil and completion, and retain the $BV^2/R^2$ zero term. The $O(R\log^C N+B/R)$ error is smaller by a fixed power here. Cauchy on this intersection gives
~~~math
 \sum_{r\ne s}|(G_{\rm phys})_{rs}|^2
        \ll \frac{BV^2}{R^2}
                \sum_{b\asymp B}\left(\sum_r |P_r(b)|^2\right)^2 .
~~~
At each $b$ the sum over rows is at most a constant times $\sum_v\tau(\Theta-bv)^2$: each literal row prime must divide the positive nonzero integer $\Theta-bv$, and that integer has only $O(1)$ prime factors of size $R$. For each admissible row and $v$ the number of composite labels is at most $\tau(\Theta-bv)$. Cauchy across $O(V)$ possible $v$ and divisor counting of $(b,v)$ by their product give
~~~math
 \sum_b\left(\sum_r |P_r(b)|^2\right)^2
   \ll V\sum_{0<m<\Theta}\tau(m)\tau(\Theta-m)^4
   \ll V\Theta(1+\log N)^{31}.
~~~
The last step uses the weighted arithmetic-geometric mean to majorize the summand by $(\tau(m)^5+4\tau(\Theta-m)^5)/5$, and the elementary bounds $\tau(n)^5\le\tau_{32}(n)$ and $\sum_{n\le x}\tau_{32}(n)\le x(1+\log x)^{31}$. For the divisor-function inequality at a prime power, a choice of five exponents in $\{0,\ldots,e\}$ can be injected into the weak compositions of $e$ into $2^5$ cells by counting the subsets that occur in the nested chain of their five threshold indicators as the threshold ranges from $1$ through $e$. Multiplication proves the inequality at every integer. The summatory bound follows by removing the last factor in the ordered factorizations and summing the remaining reciprocal factors. Using $BV=\Theta$ proves the claimed off-diagonal bound. On the diagonal, the number of $b$ for each true $d,v$ progression is $O(1)$ since $rd\asymp B$, and its multiplicity inside any fixed row is divisor-bounded. This yields $(G_{\rm phys})_{rr}\ll N^{o(1)}DV$; the sum of their squares is smaller than $(BV^2/R)^2$ by a power.

Consequently at any threshold $\Lambda=BV^2/(R(1+\log N)^a)$ for fixed $a\ge0$, the number of eigenvalues at least $\Lambda$ is $O((1+\log N)^{31+2a})$. On the orthogonal complement of their row eigenspace, the normalized square is bounded by $O((1+\log N)^{-a})$ for row vectors of squared norm $O(R)$. This statement covers the **whole genuine $d$ range in this physical rectangle**, not the entirety of the far term. It does not bound the largest directions or use signs to infer a positive prime-pair count.


## Remove horizontal Fourier strips with arbitrary cofactor profiles

On the prime-$d$ switched box one can discard a stronger family than common sparse Fourier modes of the output. On each literal row, fix the cofactor $v$ and parameterize its integer solutions to the row congruence as
~~~math
       k=k_0(v)+rt,\qquad k_0(v)\in[0,r),\qquad
                         k_0(v)\equiv\Theta\bar v\bmod r .
~~~
This is injective in $(v,t)$ on the cofactor support, since the latter lies in $(0,r)$. Split $t$ on each row into blocks of length $L_r\asymp B/r\asymp D$. On any such block choose up to $K$ normalized horizontal DFT modes. They may differ by row, block, and Mellin parameter $u$, but the chosen set on a given block must be common across its cofactors $v$. The Fourier coefficients in these modes may depend **arbitrarily** on $v$. The aggregate of those projected parts of the primitive row output has normalized squared norm at most
~~~math
       N^{o(1)} K\left(\frac1D+\frac{D\sqrt R}{V}\right)
                      +N^{o(1)}\frac{K^2 A^2}{BV^2}.
~~~
For instance $K\le N^{.004}$ is a power saving when the fixed primitive reserve is sufficiently small: $D\sqrt R/V$ has nominal exponent $-.005$. In the last term the power is much smaller still. This removes a part of the dense correlation, but not all horizontal modes.

To prove it one can replace the primitive $X^*_{rd}$ by $Y_{rd}=F_{rd}-\operatorname{Av}_r F_{rd}$ before projecting. Indeed the discrepancy besides $\operatorname{Av}_d X_{rd}$, already rapidly decreasing, is
~~~math
  -\rho_{rd}1_{(k,r)=1}\big(1_{(k,d)=1}-(d-1)/d\big).
~~~
For every polynomially bounded $k\ne0$ its row sum in absolute value is $N^{o(1)}V/(RD)$: only $O(1)$ primes $d\asymp D$ divide $k$, and $\sum_{d\asymp D}1/d\ll1$. The rows vanish at $k=0$. The sum of these squared norms over the rows is at most $N^{o(1)}BV^2/(RD^2)$. If projecting the difference on the active cofactor lattice, the row $\ell^2$ contraction and Cauchy over at most $R$ rows suffice: the aggregate error in normalized square is at most $N^{o(1)}/D^2$. The block weights can be taken constant on each block, comparable to the original output weight because $rL_r\asymp B$. Tails beyond polynomial $k$ are harmless by the decay of the block weights and elementary label bounds. Remove this negligible density discrepancy in the correlation by Cauchy.

On the active lattice the signed $Y$ row is exactly
~~~math
 W(v/V)\sum_{\substack{d\asymp D\ {\rm prime}\\d\nmid v}}
     w_{r,d}(u)
       \left(1_{t\equiv(\Theta\bar v-k_0(v))\bar r\ (d)}-\frac1d\right).
~~~
For a real horizontal twist $\alpha$ on a block, take the $t$ sum against $e(\alpha t)$ and square it over all $v$. The diagonal pair $d=e$ costs $O(N^{o(1)}DV)$, since the single centered progression sum has absolute value $O(1)$ on a block of length $O(D)$. For distinct primes $d,e$, expand the two centered progressions with nonzero Fourier indices modulo their primes. The $\ell^1$ norm in those indices, including the normalized $t$ geometric sums, is $O(\log N)$ on each leg, uniformly in $\alpha$. At any pair of indices the $v$ sum has unit inverse coefficients modulo both $d$ and $e$. Its remaining factor is an exponential of a real multiple of $k_0(v)\bmod r$; on the $r$ residues this factor has Fourier $\ell^1$ norm $O(\log r)$ by the geometric sum formula even for nonintegral twist. Each nonzero $r$ Fourier index gives a unit inverse phase modulo $rde$. Completing the smooth $v$ sum and applying the prime [Weil bound](https://doi.org/10.1073/pnas.34.5.204) costs $N^{o(1)}\sqrt{rde}$. When the $r$ index is zero, use modulus $de$ instead, giving $N^{o(1)}(1+V/(de))\sqrt{de}$, smaller on the displayed scales. The cofactor is supported in $(0,r)$, so there is no extra $r$-unit mask in this last completion. Thus one horizontal twist has squared unnormalized mass over cofactors at most
~~~math
                 N^{o(1)}(DV+D^2\sqrt R D).
~~~
Dividing by $L_r$ and allowing $K$ modes costs $N^{o(1)}K(V+D^2\sqrt R)$ per row block.

For ordinary $k$ only $N^{o(1)}V$ rows are active, because for each $v$ the nonzero integer $\Theta-kv$ has divisor-boundedly many literal row primes. The projected term stays on this active lattice. Therefore Cauchy across the **active rows at that $k$**, followed by the weighted row-block estimates, proves the first term of the normalized square bound. The weights of the successive $t$ blocks are summable uniformly in $r$. At exceptional divisors $k$ with $\Theta-kv=0$, the unnormalized horizontal transform of each row is bounded by $O(N^{o(1)}D)$, just by the centered single-progression estimate. Taking the reconstructed value at an exceptional $k$ costs at most $O(N^{o(1)}KD)$ per row even without using the inverse DFT normalization. There are $N^{o(1)}$ such integers, which gives the separate last term in the bound. This argument does not impose any affine approximation or smoothness on how the projected coefficients depend on the active cofactor.


### Factor-sensitive strengthening of the horizontal strip

For the nonzero $r$ modes in the preceding proof the incomplete exponential has the form $e_q(a\bar v)$ with $q=rde$ squarefree and $(a,q)=1$. In addition to the original completion estimate, apply [Irving, Theorem 1.3](https://arxiv.org/pdf/1403.8031#page=3), with two differencing factors in the order $q_0=r,\ q_1=d,\ q_2=e$ and interval length at most $O(V)$. Partial summation includes the fixed smooth $v$ weight. The theorem supplies, up to $N^{o(1)}$, the four terms
~~~math
 V^{1/2}e^{1/2},\qquad
 V^{1/4}q^{1/4}d^{1/4},\qquad
 V^{1/4}q^{1/4}r^{1/8},\qquad
 q^{1/2}r^{-1/8}.
~~~
Their nominal exponents in the box are respectively $.295,.345,.34875,.34375$. The zero $r$ mode is still estimated separately modulo $de$ and is smaller. Therefore the earlier completion cost $\sqrt R D=N^{.395+o(1)}$ per pair of distinct short primes can be replaced by $N^{.34875+o(1)}$. At smaller $V$ from $h$, the exponent upper bound stays valid while the final comparison loses at most the small $h$ reserve. The normalized aggregate projection estimate becomes
~~~math
         N^{o(1)}K\left(\frac1D+\frac{N^{.34875}}{V}\right)
                 +N^{o(1)}\frac{K^2 A^2}{BV^2}.
~~~
In particular the horizontal strip can safely contain $K=N^{.04}$ adaptive modes on every row block, with unrestricted cofactor profiles as in the preceding statement. This improves the small strip, not the whole set of $L_r\asymp N^{.19}$ modes.


### Averaging the coupled determinants over the actual row labels

For the same horizontal projection the pairwise short-sum bound can be replaced by a joint average across the actual row labels. Write $Q=RD^2$. The stronger normalized square bound is
~~~math
          N^{o(1)}K\left(\frac1D+\sqrt{\frac D V+\frac{D V}{Q}}\right)
                +N^{o(1)}\frac{K^2 A^2}{BV^2}.
~~~
In particular $K=N^{.09}$ is permitted on the representative box with sufficiently small reserves. The result still permits arbitrary dependence on $v$ in the projected coefficients, and a different set of modes on each row and block.

First replace a sharp horizontal sum on a block by a smooth envelope of length $O(D)$ equal to one there, integrating the sharp interval's Fourier polynomial against shifted twists. That polynomial has logarithmic $\ell^1$ norm. Triangle in the cofactor $\ell^2$ norm permits taking the maximum smooth twist independently for each row; the bound below is uniform in that choice. In the $d,e$ cross term for a common smooth twist, rapid decay of the horizontal transforms restricts the two indices $h,h'$ to lifts within $N^\epsilon$ of the respective common twist times $d,e$. The normalized transforms are $O(1)$; the chosen twist and block offsets give scalars independent of $v$. Thus the determinant $j=he-h'd$ is nonzero and $|j|\ll D N^\epsilon$. Nonvanishing follows by reducing modulo $d$, since $d,e$ are distinct primes and $h$ is a nonzero residue at $d$. Each pair $(q,j)$ with $q=rde\asymp Q$ has $N^{o(1)}$ multiplicity up to the arbitrarily small truncation reserves: the prime factorization identifies the factors up to their order, and $j$ determines both residues $h\bmod d$ and $h'\bmod e$.

The coupled phase in $v$ is exactly
~~~math
                      e_q(j\Theta\bar v)\,e(-j k_0(v)/q).
~~~
Indeed the two inverse phases on $d,e$ combine on $de$, and reciprocity between $r$ and $de$ converts the $k_0(v)$ phase to its $r$ component plus the displayed archimedean term, using $k_0(v)\equiv\Theta\bar v\bmod r$. The final factor is $1+O(N^\epsilon/D)$ since $0\le k_0(v)<r$. Taking its error absolutely costs at most $N^{O(\epsilon)+o(1)}QV/D$ over all label and frequency pairs. No cancellation in the offset is assumed.

For the remaining phase use reciprocity between $q$ and $v$ to write the common sum as
~~~math
 S(q,j)=\sum_{(v,q)=1} W(v/V)^2\,
                     e_v(-j\Theta\bar q)\,e(j\Theta/(qv)).
~~~
If the original smooth cofactor weight is complex, interpret $W(v/V)^2$ here as its absolute square. For each fixed nonzero $j$ in the stated range,
~~~math
                \sum_{q\asymp Q}|S(q,j)|^2
                          \ll N^{O(\epsilon)+o(1)}(QV+V^3).
~~~
To prove this, expand the square and write $v=gx,w=gy$ with $(x,y)=1$, $l=[v,w]=gxy$ and $J=j\Theta$. The exact mask is $(q,l)=1$; there is no need to impose $(q,N)=1$ in this enlarged sum. The inverse phase is $e_l(J(x-y)\bar q)$ (a reversal of sign is immaterial), and the remaining smooth factor in $q$ has total variation $O(N^{O(\epsilon)})$, since $D\Theta/(QV)\asymp1$. Complete periods of the inverse phase give the Ramanujan bound and the remainder uses the composite-modulus [Estermann bound](https://doi.org/10.1112/S0025579300002187) by completion. With $C=J(x-y)$ the result is
~~~math
    N^{O(\epsilon)+o(1)}
              \left(Q\frac{(l,C)}{l}+\sqrt{l(l,C)}\right).
~~~
Here $(l,C)\le g(x,J)(y,J)$ by coprimality. For fixed $g$, use $x,y\asymp V/g$ and the elementary estimate $\sum_{x\asymp X}(x,J)\ll X N^{o(1)}$ (expand over divisors of $J$ and count positive multiples). The first term summed over $x,y$ is $O(QN^{o(1)})$ per $g$; the second is $O(V(V/g)^2N^{o(1)})$. Summing $g$ gives the claimed bound, including the diagonal. The enlargement from actual factorized $q$ to all integers $q\asymp Q$ is applied only after squaring absolute values.

Cauchy across the actual labels and index pairs, of total count at most $Q N^{O(\epsilon)+o(1)}$, and then the last bound summed over the possible $j$ give a total cross contribution at most
~~~math
           Q N^{O(\epsilon)+o(1)}
                       \sqrt{D V+D V^3/Q}.
~~~
This controls the sum of squared horizontal energies across all rows, not merely a typical row. The equal-$d$ contribution remains $O(R D V N^{o(1)})$. Divide by the horizontal block length $\asymp D$, multiply by $K$, and use the active-row Cauchy bound and exceptional-divisor treatment from the preceding proof. After normalization by $BV^2$ this gives the displayed estimate (the offset error and diagonal fit the $1/D$ term). The two terms under the square root have nominal exponents $-.21$ and $-.20$. The proof retains the true cofactor and all actual sign factors, using no averaging in the target. It does not control the entire horizontal range of length $\asymp N^{.19}$.


### Distinct modes pay a square root, not their full count

If the at most $K$ chosen modes are distinct bins of the row block's exact DFT grid, the preceding estimate improves to
~~~math
          N^{o(1)}\left(\frac K D+
                 \sqrt{K\left(\frac D V+\frac{D V}{Q}\right)}
                 +\frac{K^2R^2}{BV^2}\right).
~~~
Thus $K=N^{.18}$ is permitted, with nominal saving about $N^{-.01}$ before the small reserves. This argument pays for the equal-short-prime part in full; it does not claim that all $D$ modes are negligible.

In the sharp-to-smooth reduction, apply triangle in the joint $\ell^2$ norm over the cofactors and the selected DFT bins. The Fourier inversion shifts all the bins by the same real number on a given row, so they remain on a common translated grid with spacing $1/L_r\asymp1/D$. When taking the supremum over this common shift it can again be selected independently on each row and block. For fixed $q,j$ and its ordered factorization, the congruences fixing $h\bmod d$ and $h'\bmod e$ are unchanged. Only $O(N^\epsilon)$ shifted bins can lie in the retained interval of radius $O(N^\epsilon/D)$ about either specified rational frequency. Thus the multiplicity of $(q,j)$ is still $N^{O(\epsilon)+o(1)}$, **independently of $K$**. The total actual count including bins is now at most $QK N^{O(\epsilon)+o(1)}$. Cauchy against the same enlarged second moment in $(q,j)$ therefore replaces the earlier factor $K$ in the distinct-prime part by $\sqrt K$. The exact same-prime diagonal and the absolute archimedean offset error retain their factor $K$ and contribute at most $N^{o(1)}K/D$ on normalization.

For exceptional signed divisors $k$ with $\Theta-kv=0$, use the inverse DFT normalization rather than the unnormalized estimate previously sufficient for small $K$. Each selected mode has unnormalized row coefficient $O(N^{o(1)}D)$; restoring its value at $k$ divides by $L_r\asymp D$. This gives $O(N^{o(1)}K)$ per row at an exception, and hence the last displayed term after summing over all rows and the divisor-bounded exceptional set. The already bounded proper-density correction also remains negligible by contraction. This establishes the estimate for any block-adaptive choice of distinct grid bins on each row, common across the cofactors on that block. It does not handle a densely filled horizontal grid or the separate arithmetic rectangles outside this prime-factor box.


## The full horizontal row-energy diagonal has its natural size

On the bounded prime-$d$ subbox fix a smooth horizontal envelope on a block of length $\asymp D$, and use **all** Fourier bins of an integer periodic grid of length $\asymp D$ containing that envelope's support. The distinct-$d$ contributions to the summed horizontal row energy are power-small at the preceding scale. The same-$d$ part, in contrast, has its natural size. This separates what the horizontal mean-square method can estimate from what it loses when Cauchy is applied over active rows.

For the off-diagonal, apply the joint determinant argument with $K\asymp D$. The only term that did not save in that argument was the archimedean offset discarded there by absolute values. At fixed $(q,j)$ improve the error by taking the discrete Fourier expansion of
~~~math
                  x\longmapsto e(-jx/q)-1,\qquad 0\le x<r,
~~~
on the residue classes modulo $r$. Its supremum and total variation on this representative interval are $O(N^\epsilon/D)$ because $|j|\ll D N^\epsilon$ and $q\asymp RD^2$. The normalized Fourier coefficient $\ell^1$ norm is therefore $O(N^\epsilon\log r/D)$, by summation by parts in each coefficient, including the endpoint jump on the cyclic interval. At $x=k_0(v)$, each of these harmonics changes only the inverse coefficient at $r$; the inverse coefficients at the distinct primes $d,e$ are still units. If the new $r$ coefficient is nonzero, smooth completion and the prime Weil bound give $N^{o(1)}\sqrt Q$ for the cofactor sum. If it is zero, the smaller modulus $de$ gives $N^{o(1)}(1+V/D^2)D$. Thus the offset error costs $N^{O(\epsilon)+o(1)}\sqrt Q/D$ per selected label and bin. With the same normalization and active-row upper bound as before, its cost is at most $N^{O(\epsilon)+o(1)}(K/D)\sqrt Q/V$. The joint distinct-prime term costs $N^{o(1)}\sqrt{K(D/V+DV/Q)}$. For $K\asymp D$ both quantities save a power, of nominal exponent $.005$ on the displayed box. This applies to the full **smooth** Fourier grid. It is not a bound on the off-diagonal between different literal rows in the original correlation.

The surviving same-$d$ quantity can be evaluated in order of magnitude directly by Parseval. For exact cofactor $v$, put $k=k_0(v)+rt$ and take the summand for a single prime $d$. With a horizontal envelope $\psi(t)$ supported in a block of length $O(D)$ and bounded weights, its squared norm summed over the full grid, in the orthonormal convention, is
~~~math
 \sum_{\substack{v\asymp V\\d\nmid v}}\,
 |W(v/V)|^2 \sum_t|\psi(t)|^2
       \left|1_{d\mid \Theta-v(k_0(v)+rt)}-1/d\right|^2
                            \ll V .
~~~
The upper bound follows since only $O(1)$ horizontal integers per $v$ hit the class modulo $d$, and the uniform compensator has total squared cost $O(D/d^2)$ per $v$. For genuine positive weights on fixed interior cofactor and block intervals the left-hand side is also $\gg V$, uniformly in the admissible $r,d$. In fact an interior horizontal block with length comparable to $D$ contains a common interval of switched integers $k$ of length comparable to $rD\asymp rd$, independent of $v$: the translate $k_0(v)$ varies by less than $r$. Choose the common interval inside the region where $|\psi|$ is bounded below. The incidence count on this interval for $W$'s interior cofactor range is
~~~math
       \frac{|I|}{rd}\#\{v\text{ in the interior}:(v,rd)=1\}
                    +O\big(N^{o(1)}\sqrt{rd}\big)\gg V.
~~~
This is Poisson or finite Fourier expansion of the $k$ interval followed by the incomplete unit inverse bound in $v$. The leading term is a fixed positive multiple of $V$ because $|I|\asymp rd$ and $V\gg\sqrt{rd}$ by a power. Every incidence contributes a fixed positive amount to the square, so the compensator cannot remove this norm. For unit-magnitude label weights the aggregate equal-$d$ contribution is therefore of order $R D V/(\log R\log D)$ on such a prime box, by the prime counts in fixed dyads. The lower bound is about the horizontal row energy, not the signed Goldbach correlation.

In particular the full-grid same-$d$ term cannot be made power-small relative to its natural size by another estimate of the same rowwise square. The loss occurs when translating that square back to the desired aggregate using active-row Cauchy. The exact switched correlation has already discarded physical pairs with a repeated $d$ or repeated $r$ by a different argument; the diagonal found here is a norm artifact, not a positive term that must persist in the target. A bound using the signed interaction across distinct literal rows, before introducing that square, is still needed.


## A smooth outer weight is harmless for all physical composite labels

The original physical comparison retains a signed outer weight in $b$. Its smooth component, with the correct progression center subtracted, can be bounded directly without taking absolute values of the distinct-row Gram entries. This claim is for the same $e=f=1$ rectangle, with **all squarefree $d\asymp D$**, not only prime $d$. It does not bound the full signed outer weight.

Fix a smooth weight $W_b(b/B)$ with uniformly bounded rescaled derivatives and compact support in the physical dyad. Use the separated cofactor and label weights of the initial comparison. At each $r$ define $E_r^{\rm sm}$ by summing the physical progression $rd\mid\Theta-bv$ against these weights and $\mu(d)$, and subtracting its exact zero-frequency term
~~~math
         \sum_{d,v} \mu(d)w_d(d)w_v(v)
               1_{(rd,N)=1,\ (v,rd)=1}\frac B{rd}\widehat W_b(0).
~~~
The unit condition $(v,rd)=1$ follows on the progression from $(rd,N)=1$ and $h\mid N$. With arbitrarily small fixed frequency and primitive reserves, the centered row norm satisfies
~~~math
 \frac{\sum_r |E_r^{\rm sm}|}{BV}
   \ll N^{O(\kappa+\gamma)+o(1)}
                    \left(\frac1D+\frac{D\sqrt R}{V}\right)^{1/2}.
~~~
In the representative box the nominal second exponent inside the root is $-.005$. The same estimate with a factor $(1+|\alpha|B)^{O(1)}$, or by increasing the truncation reserve, allows a smooth low additive twist $e(\alpha b)$ with $|\alpha|B$ at most a sufficiently small fixed power. This is a bound for a smooth substituted outer weight, not an approximation theorem for $\mu(b)$.

For the proof, complete $b$ on its actual residue class. In the centered expression the only terms are $h\ne0$ and rapid decay permits $|h|\le N^\kappa$ since $rd\asymp B$. The amplitude $B/(rd)$ is of order one and the remaining label coefficients are bounded. For fixed $r$ apply Cauchy in $v$, retaining the signed summation over $d$ inside the square. Given its two labels $d,e$ and dual frequencies $h,h'$, put
~~~math
     g=(d,e),\quad d'=d/g,\quad e'=e/g,\quad
     q=r[d,e],\quad j=he'-h'd'.
~~~
The cofactor phase is the single inverse phase $e_q(j\Theta\bar v)$ on $(v,q)=1$, by CRT. If $j\ne0$ it is a unit at $r$, because $|j|\ll N^\kappa D<r$. Also $g,d',e'$ are pairwise coprime, since $\mu(d)\mu(e)$ restricts both labels to squarefree integers. The possible gcd loss is bounded by
~~~math
             (q,j\Theta)=(q,j)
                       \le g\,(d',h)(e',h')\le g|hh'|,
~~~
using $(q,\Theta)=1$. Completion of the smooth cofactor sum and the [Estermann bound](https://doi.org/10.1112/S0025579300002187) therefore give $N^{O(\kappa)+o(1)}\sqrt R D$: the common factor is canceled by the $1/g$ in $q=rde/g$. Smooth completion is uniform because $q\ge r>V$; the normalized transform coefficients have bounded $\ell^1$ norm. If $j=0$, then $d'\mid h$ and $e'\mid h'$. For fixed $h,h'$ their finite divisor choices and $g\ll D$ give $D N^{o(1)}$ label pairs, and the cofactor sum is bounded by $O(V)$. The squared row after cofactor Cauchy is consequently bounded by $N^{O(\kappa)+o(1)} V(DV+D^2\sqrt R D)$. Sum the square roots over at most $R$ rows and use $B\asymp RD$ to obtain the estimate. No independence of the two original moduli is used.

The genuine signed outer coefficient in the Goldbach application is not assumed to be smooth. In particular, replacing it wholesale by $W_b$ is not justified by the estimates above. They do show that the smooth centered component on this entire composite-label rectangle is not the source of its generic obstruction; an estimate using the fine structure of the true outer arithmetic weight is still needed.


## Short periodic outer weights with the exact conditional center

The smooth outer calculation extends to small arithmetic periods, including periods sharing prime factors with a true composite label. Let $s\le N^{.001}$, and multiply the smooth $b$ weight by any common $s$-periodic function $f$ with $|f|\le1$. Keep the exact zero-frequency term for every **compatible joint progression** of $b$; in particular it is not correct to use the old smooth center regardless of the residue. On the entire physical squarefree-$d$ rectangle the remaining row norm obeys
~~~math
 \frac{\sum_r|E_r^{(s,f)}|}{BV}
 \ll N^{O(\kappa+\gamma)+o(1)}\,s
                           \left(\frac1D+\frac{sD\sqrt R}{V}\right)^{1/2}.
~~~
In the representative box this saves a power for $s\le N^{.001}$ and sufficiently small reserves, since the worst nominal exponent on the right is $.001+(.001-.005)/2=-.001$. The signs of the original $d$ weights remain inside the sums.

It suffices to prove the claim for a fixed class $b\equiv a\bmod s$ before summing the at most $s$ classes with their true $f(a)$. Group labels by $g=(d,s)$, write $d=g d_0$ and $D_0=D/g$. Since $d$ is squarefree, $(d_0,s)=1$ and $r>s$. Compatibility of the two progressions is exactly
~~~math
                    av\equiv\Theta\bmod g,\qquad (v,g)=1.
~~~
If $a$ is not a unit modulo $g$ this sector is empty, because $g\mid d$ and $(d,N)=1$. Otherwise the condition fixes a single cofactor residue modulo $g$. On that sector the joint progression has modulus $s r d_0$. By CRT it is specified by $b\equiv a\bmod s$ and $b\equiv\Theta\bar v\bmod r d_0$; the compatibility condition already supplies the original congruence modulo $g$.

Poisson gives the factor $B/(srd_0)\asymp g/s$, the fixed-class phase $e_s(h a\overline{rd_0})$, and the cofactor phase $e_{rd_0}(h\Theta\overline{sv})$. The $h=0$ term is exactly the joint conditional center, and the nonzero frequencies have $|h|\ll H_s=(s/g)N^\kappa$ after smooth truncation. Apply Cauchy in $v$ within one fixed $g$ sector. For two reduced labels $d_0,e_0$, put $q=r[d_0,e_0]$ and use the same determinant $j=h(e_0/(d_0,e_0))-h'(d_0/(d_0,e_0))$. If nonzero it is a unit modulo $r$ since $|j|\ll H_sD_0<r$. The inverse sum now runs on the fixed cofactor progression modulo $g$, with $(g,q)=1$. Substitution in that progression and univariate completion still give the same Estermann bound as for an unrestricted interval: the affine substitution permutes classes on the complete modulus and changes its additive coefficient and a constant phase, not the inverse coefficient. As above
~~~math
           \sqrt{q(q,j)}\ll \sqrt R\,D_0 H_s.
~~~
A zero determinant gives $O(V)$ per pair and only $D_0 N^{o(1)}$ label pairs per $h,h'$. With $O(H_s^2)$ cofactor frequency pairs, the squared amplitude $(g/s)^2$ cancels this count up to the small truncation reserves. Thus the row after cofactor Cauchy is bounded in square by
~~~math
       N^{O(\kappa)+o(1)}
                V\left(D_0 V+D_0^2\sqrt R\,D_0 H_s\right).
~~~
Use $D_0\le D$, $D_0 H_s\le D s N^\kappa$, sum the row bounds and the divisor-bounded choices of $g\mid s$, and then sum the $s$ classes. This proves the stated estimate without discarding the common-prime sectors. In particular the conditional center generally depends on the small residue class and its compatibility; no independence across it has been assumed.

This does not approximate the full Möbius weight by short periodic weights with a controlled remainder. It isolates one more set of genuinely structured outer components that cannot be responsible for the missing centered covariance.


## Remove the true short-factor piece of the outer Möbius weight

One portion of the arithmetic weight itself can now be removed. On the same physical rectangle with the actual $\mu(d)$ on the inside, split the outer $\mu(b)$ by an exact convolution identity with $Y=N^{.001}$. Its entire short-factor piece on the $b\asymp B$ dyad is negligible in the absolute row norm. This is not a replacement of $\mu(b)$ by a smooth or periodic approximation.

First consider an individual outer progression $s\mid b$, $s\le N^{.02}$, weighted by the same smooth $b$ test. If $(s,rd)>1$ there is no admissible incidence, since the divisor of $rd$ would divide $\Theta$, whereas $(rd,N)=1$. Otherwise the joint progression is modulo $srd$, with center $B\widehat W_b(0)/(srd)$. In the nonzero modes $|h|\ll H_s=sN^\kappa$ the amplitude is $O(1/s)$, and in the $v$ square the determinants for two labels $d,e$ are as in the smooth calculation but with inverse coefficient multiplied by the unit $\bar s$ modulo $q=r[d,e]$. In particular a nonzero determinant is a unit at $r$ by $H_s D<r$ with a fixed margin. In the bound for the inverse sum, keep the individual gcd factors rather than bounding them by $H_s$:
~~~math
        N^{o(1)}\sqrt R D\,\sqrt{(d',h)}\sqrt{(e',h')},
           \qquad d'=d/(d,e),\quad e'=e/(d,e).
~~~
For every $d'$, summing $\sqrt{(d',h)}$ over nonzero $|h|\ll H_s$ costs $H_sN^{o(1)}$, by expanding over divisors and counting nonzero multiples. Thus the two frequency sums absorb the squared amplitude $1/s^2$ without losing any power of $s$. In the zero-determinant terms the divisor count for fixed $h,h'$ still gives $D N^{o(1)}$ actual label pairs. The same proof as for the smooth test therefore gives, **uniformly for these divisibility progressions**, the bound
~~~math
     \frac{\sum_r |E_{r,s}^{\rm centered}|}{BV}
      \ll N^{O(\kappa+\gamma)+o(1)}
                     \left(\frac1D+\frac{D\sqrt R}{V}\right)^{1/2}.
~~~
This improvement is for the progression $s\mid b$ needed below; no sector with a nontrivial common prime remains when its residue is zero.

Let $M_0(n)=\mu(n)1_{n\le Y}$ and $M_1=\mu-M_0$, with $*$ denoting Dirichlet convolution and $\mathbf 1$ the constant-one arithmetic function. Since $\mu*\mathbf1$ is the convolution identity,
~~~math
             \mu=2M_0-M_0*M_0*\mathbf1+M_1*M_1*\mathbf1.
~~~
The first term vanishes on $b\asymp B$. The second is exactly the signed sum over $a,c\le Y$ of $\mu(a)\mu(c)1_{ac\mid b}$. Apply the uniform centered estimate with $s=ac$ and sum over the $O(Y^2)$ ordered pairs. The nominal exponent from the preceding root is $-.0025$, and the loss $Y^2=N^{.002}$ leaves a power saving for sufficiently small reserves. This does not count any one of the terms as a model for the entire $\mu$.

The zero-frequency terms of this short-factor piece are also negligible. At fixed $r,v,a,c$ they contain the smooth harmonic signed sum of $\mu(d)/d$ with $(d,Nvac)=1$, of precisely the coprime type used in the original completion. The finitely many additional polynomial-size factors $ac$ are included in that unit condition. The remaining factor $1/(ac)$ makes the total over $a,c\le Y$ cost only logarithms, not $Y^2$, for the centers. The stated arbitrary logarithmic savings of the harmonic sum therefore suffice for them, with all original weights kept. The remaining true outer weight is
~~~math
  (M_1*M_1*\mathbf1)(b)
       =\sum_{\substack{a,c>Y\\ac\,z=b}}\mu(a)\mu(c).
~~~
It has two genuine nonshort factors. The estimate does not establish distribution for that remaining weight or the desired global far variance.


### Average the progression estimates across real moduli to increase the cutoff

The cutoff in the true short-factor split can be increased to $Y=N^{.02}$ on the same rectangle. The improvement comes from a second moment across the actual completed moduli, not a better individual completion bound. It applies to the divisibility progressions $s\mid b$ with $s\le N^{.04}$ needed for that split.

Use $Q_0=RD^2$, and keep $H=sN^\kappa$ as the upper bound for the nonzero $b$ frequencies. For fixed $s$ the amplitudes carry a factor $O(1/s)$ on both legs of the cofactor square. As before, $(s,rd)=1$ is forced on every contributing progression. Write $g=(d,e)$ for a pair of labels in that square and set
~~~math
             q=r[d,e]\asymp Q_g:=Q_0/g,\qquad
                         j=h(e/g)-h'(d/g).
~~~
Diagonal determinants $j=0$ contribute at most $N^{O(\kappa)+o(1)}R D V$ to the sum of cofactor squares over $r$: for fixed $h,h'$ there are at most $D N^{o(1)}$ pairs of labels. Pairs with $g>G=N^{.10}$ cost at most $N^{O(\kappa)+o(1)}R D^2 V/G$ there, by counting common divisors and bounding the cofactor sum by $O(V)$. These statements include the same $1/s^2$ amplitude.

For fixed $g\le G$ and $j\ne0$, reciprocity in $q$ and $sv$ gives the cofactor sum, apart from bounded outer coefficients, as
~~~math
 \mathcal C_s(q,j)=\sum_{(v,q)=1}|W_v(v/V)|^2\,
                       e_{sv}(-j\Theta\bar q)e(j\Theta/(qsv)).
~~~
The actual $q$ is a unit modulo $s$. For every $0<|j|\ll H D/g$, the enlarged second moment over arbitrary integers $q\asymp Q_g$ that are units modulo $s$ satisfies
~~~math
       \sum_{\substack{q\asymp Q_g\\(q,s)=1}}
          |\mathcal C_s(q,j)|^2
               \ll N^{O(\kappa)+o(1)}(Q_g V+s V^3).
~~~
Indeed after opening the square put $v=\nu x,w=\nu y$, $(x,y)=1$, $l=[v,w]=\nu xy$. The exact mask in the $q$ sum is $(q,sl)=1$, and its inverse phase modulo $sl$ has numerator $C=j\Theta(x-y)$ up to a sign. The archimedean weight has bounded variation with the small reserve, because $|j|\Theta/(Q_g s V)\ll N^\kappa D\Theta/(Q_0 V)\ll N^\kappa$. Complete periods and the incomplete remainder give
~~~math
 N^{O(\kappa)+o(1)}
       \left(Q_g\frac{(sl,C)}{sl}+\sqrt{sl(sl,C)}\right)
~~~
by the Ramanujan and [Estermann](https://doi.org/10.1112/S0025579300002187) bounds. Use $(sl,C)\le s\nu(x,j\Theta)(y,j\Theta)$. For fixed $\nu$, summing the first contribution over $x,y\asymp V/\nu$ costs $Q_g N^{o(1)}$, and the second costs $s V(V/\nu)^2 N^{o(1)}$, by the divisor bound for the averages of $(x,j\Theta)$ and $(y,j\Theta)$. Sum $\nu$ to prove the claim.

At fixed $g,q,j$, the divisor-bounded factorization choices fix the row and the ordered $d,e$. The determinant fixes $h,h'$ modulo $d/g,e/g$ respectively. Since $H<D/G$ by a fixed margin for $s\le N^{.04}$, only $O(1)$ choices of the frequencies occur per choice of labels. Thus the actual pairs at fixed $g$ have multiplicity $N^{o(1)}$ in $(q,j)$ and total count $O(R(D/g)^2 H^2)$. Cauchy across those pairs and the enlarged second moment, summed over $|j|\ll H D/g$, bound their contribution after $1/s^2$ weighting by
~~~math
        N^{O(\kappa)+o(1)}
           \frac{\sqrt{Q_g D(Q_g V+s V^3)}}{g\sqrt s}.
~~~
The enlargement to arbitrary $q$ is only in the nonnegative second moment; the actual pair count on the first Cauchy factor is not enlarged. Substitute $Q_g=Q_0/g$ and sum $g$, using convergent powers $g^{-2}$ and $g^{-3/2}$. Combining this with the diagonal and large-gcd terms and applying Cauchy over rows and cofactors proves
~~~math
 \frac{\sum_r |E_{r,s}^{\rm centered}|}{BV}
 \ll N^{O(\kappa+\gamma)+o(1)}
       \left(\frac1D+\frac1G+
                         \sqrt{\frac{D}{sV}+\frac{DV}{Q_0}}\right)^{1/2}.
~~~
The nominal saving is at least $.05$ before the small reserves. Summing over the ordered $(a,c)$ with $a,c\le Y=N^{.02}$ costs at most $N^{.04}$ for the actual short-factor piece. Its exact centers still use the harmonic Möbius estimate and only the reciprocal $(ac)^{-1}$ sum. Consequently both factors in the surviving $M_1*M_1*\mathbf1$ term may now be required to exceed $N^{.02}$, with a power-saving error for the physical centered estimate and negligible centers. The residual bilinear arithmetic weight remains unresolved.


## Reduce the remaining outer weight to a genuine balanced bilinear estimate

One can force both sides of an exact bilinear grouping of the outer weight to be at least $N^{.048}$ in this physical rectangle. This is stronger than merely requiring two marked factors to exceed $N^{.02}$: it identifies a balanced estimate whose proof would suffice here and removes the unbalanced tuples rather than assuming cancellation for them.

First, the preceding uniform divisibility estimate is valid for $s\le N^{.048}$ as written. In its proof with $G=N^{.10}$ the only required frequency-length inequality is $s N^\kappa < D/G$ by a fixed margin, and the coprimality of $s$ with the actual moduli follows from $s\mid b$. Neither changes at this enlarged endpoint. The nominal uniform saving in the centered row norm is still $.05$. Therefore one may sum that estimate over all $s<P=N^{.048}$ with arbitrary divisor-bounded coefficients, paying at most $P N^{o(1)}$. The corresponding exact progression centers can again be removed with the harmonic Möbius bound on the inner $d$ sum, because the center weights are proportional to $1/s$ and the reciprocal sum of the fixed-order divisor function grows only by a fixed logarithmic power.

To obtain the bilinear grouping, use a finite convolution identity. Put $Y_0=N^{.04}$, $M_0(n)=\mu(n)1_{n\le Y_0}$, let $\mathbf1$ denote the constant-one arithmetic function, and let $\delta_1$ denote the Dirichlet-convolution identity. For a fixed integer $J=17$, the function $\delta_1-M_0*\mathbf1=(\mu-M_0)*\mathbf1$ vanishes up through $Y_0$, so its $J$th convolution power vanishes up through $Y_0^J$. Multiplying by $\mu$ and expanding gives, on the entire outer dyad $b\asymp B$,
~~~math
        \mu(b)=\sum_{j=1}^{J}(-1)^{j-1}\binom{J}{j}
                       (M_0^{*j}*\mathbf1^{*(j-1)})(b).
~~~
The support condition holds with room because $Y_0^J=N^{.68}$, whereas the rectangle has $B\asymp N^{.60}$. The formula includes the true signed weights and introduces only finitely many tuple shapes.

In one such tuple, call an unweighted variable long if its complementary product is $<P$. There is at most one: if two variables exceeded $b/P$, their product alone would exceed $b$ since $P^2<b$. No marked $M_0$ variable can be long, because its size is at most $Y_0$. For each possible long slot, collect the signed multiplicative tuples of the remaining variables into the coefficient of $s<P$. This coefficient is bounded by a fixed-order divisor function. The long variable is an unrestricted positive integer in the resulting identity $s\mid b$, and the finite convolution weights do not depend on it. Thus the preceding uniform progression estimate and exact-center argument remove all such tuples, with a power-saving centered error and negligible centers.

For every remaining tuple use a deterministic partition into two groups as follows. If some variable is at least $P$, take the first such variable in the fixed tuple order for the first group and take all other variables for the other group. Enforce that the other product is at least $P$; this is exactly the exclusion of the unique long slot, if there was one. Indeed a long slot would be the only variable at least $P$. The restrictions on the earlier variables being $<P$ belong entirely to the other group's coefficient. If all variables are $<P$, take the first prefix with product at least $P$. Its product is $<P^2$; the complementary product exceeds $P$ since $b>P^3$. In this case the rule for the first prefix is entirely a restriction on its own group, and the remaining individual restrictions stay in the other group's coefficient. All these cases are disjoint, and there are only constantly many grouping rules.

In particular, after dyadic subdivision the remaining task is an estimate for a finite combination (or with subdivisions, a fixed logarithmic number) of actual weights of the form
~~~math
               \sum_{\substack{m n=b\\m,n\ge P}} A(m)\,C(n),
                          \qquad |A|,|C|\le \tau_{O(1)} ,
~~~
where $A,C$ are the signed tuple coefficients just described, not arbitrary independently chosen majorants substituted into the identity. Both product variables are also at most $O(B/P)$ on the dyad. A power-saving estimate for these balanced weights in the original fixed-target row sum, with the correct progression centers, would finish the outer-weight step of this box. No such estimate is derived by the convolution identity; it leaves the dense joint arithmetic rather than proving the full box or the global $.539$ bound.


## Bilinear outer factors: a whole-band determinant deletion

The balanced outer product is $b=mn$ with both factors at least $N^{.048}$. On each dyad choose the shorter factor as $m\asymp M$ (so $M\ll N^{.30}$ on the representative scale), and write $n\asymp L$, $ML\asymp B$. The true tuple coefficients are kept. A first Cauchy in $n$ exposes a joint determinant with **both actual shorter factors still present**. Its near-zero range can be deleted through the whole natural unit frequency band, uniformly over all these balanced dyads.

Specifically, dualize the row signs before applying Cauchy in $n$. The squared norm factor for the actual coefficient of $n$ is at most $L N^{o(1)}$, by its fixed-order divisor bound. The remaining comparison is the square of the real sums over $r,d,m,v$ for $rd\mid\Theta-nmv$. Write $U=MV$ and group $u=mv$ just for elementary counting. On the original central support $\Theta-nu$ is positive and nonzero. At fixed $n,u$ the labels $(r,d)$ and product splittings $u=mv$ have divisor-bounded multiplicity. A common row prime forces $u_1\equiv u_2\bmod r$, which now need not imply equality, but costs at most $O(1+U/R)$ choices of $u_2$ per $u_1$. Its contribution relative to $(BV)^2\asymp(LU)^2$ is $N^{o(1)}(1/U+1/R)$. For $g=(d_1,d_2)>G$ both $u_i$ lie in one class modulo $g$, and $U>D$ by a fixed margin. The same physical counting gives $N^{o(1)}/G$ after normalizing. These estimates do not require cancellation of either product coefficient.

In the distinct-row, small-$g$ part let $c_i=r_i d_i/g\asymp C_0=A/g$. Poisson in $n$ has natural dual length $P_g\ll N^\kappa A^2/(Lg)$ and overall Cauchy and completion factor $O(L^2/(g C_0^2))$. On the full unit band $(p,c_1c_2)=1$ of this dual index $p$, the common residue of the products $u_i\bmod g$ gives at most $g$ choices. At a fixed common residue, the cofactor $v_i$ lies in one class modulo $g$, determined by the actual $m_i$ (a unit modulo $rd_i$ on an admissible term). Completing both $v_i$ sums as before gives amplitudes $O(V/(g C_0))$ and nonzero indices $0<|j_i|\ll J_0$, where $J_0=N^{O(\kappa+\gamma)}A/V$. The local complete sums have first argument $j_i\bar g$ and second argument $p\Theta\overline{g c_{3-i}m_i}$ modulo $c_i$. The original cofactor and label phases remain unchanged. Both complete sums have Weil bounds $N^{o(1)}\sqrt{c_i}$ because their second arguments are units.

Where both $m_i$ are units modulo $c_1c_2$, scaling the two Kloosterman arguments by inverse factors and applying CRT gives the joint first index
~~~math
        \bar g\, (j_1c_2m_2+j_2c_1m_1)\,\overline{m_1m_2}
                                  \pmod{c_1c_2},
~~~
and joint second index $p\Theta\bar g$. No such mutual unit requirement is needed for the estimate below, which can use the two local Weil bounds. Define the literal integer determinant $\Delta=j_1c_2m_2+j_2c_1m_1$. Then the full range $|\Delta|\le T$ in this nonzero-$j_i$ unit band contributes, relative to $(BV)^2$, at most
~~~math
                  N^{O(\kappa+\gamma)+o(1)}\,\frac{A T}{\Theta}.
~~~
This holds throughout the stated shorter-factor sizes, and $T=N^{.390}$ in particular saves a power. Neither the outer $n$ signs nor the residual wide determinant sums can be recovered from this estimate alone.

Here the important point is to count the determinant as a lattice equation rather than freezing one modulus and paying an unconditional added $1$. Put $a=j_1m_2$, $b=j_2m_1$ and $d_0=(a,b)$ in absolute value. The zero value $\Delta=0$ is impossible: since $(c_1,c_2)=1$, it would force $r_1\mid j_1m_2$, but each factor is strictly smaller than $r_1$ by a power. For each nonzero multiple of $d_0$ of magnitude at most $T$, the line $a c_2+b c_1=\Delta$ has at most $O(1+C_0 d_0/\max(|a|,|b|))$ points on the modulus box, from the exact integer step along that line. Since $\max(|a|,|b|)\ll M J_0<C_0$ by a power for small $G$, the $1$ is absorbed. There are $O(T/d_0)$ nonzero multiples, or none. Hence for fixed $m_1,m_2,j_1,j_2$ the modulus count is
~~~math
                O\!\left(\frac{C_0 T}{M\max(|j_1|,|j_2|)}\right).
~~~
Summing the two $j$ indices and the $O(M^2)$ shorter-factor pairs gives $O(M C_0 J_0 T)$ tuples, up to divisor-bounded label multiplicities. This does not trust independence of those factors or discard their unit restrictions in any lower estimate.

Finally take the absolute bound on this support only: multiply the tuple count by $g$ residues, $P_g$ frequencies, the two cofactor amplitudes, the Cauchy and Poisson factor, and the joint square-root modulus $O(C_0 N^{o(1)})$. Division by $(BV)^2\asymp(M L V)^2$ gives $N^{o(1)}P_g J_0 T/(M g^2 C_0^2)$ for fixed $g$. Substituting $P_g,J_0,C_0$ and $MLV\asymp\Theta$, then summing $g$ harmonically, proves the asserted bound. The zero cofactor slices, other nonunit sectors, and especially the dense nonresonant primitive joint sum are not settled by this particular deletion.


## Remove the zero cofactor slices in the true bilinear comparison

The shorter product factor can be summed before estimating the inverse cofactor's frequency norm. This gives a power saving for every zero cofactor slice on the entire full-unit band, uniformly for $M\ll N^{.30}$ in the balanced outer split. In particular no loss at the endpoint $M\asymp\sqrt B$ is needed. The key is that the frequencies of the product are rational slopes with no modular wrap, rather than arbitrary residues.

Fix one leg with modulus $c\asymp A/g$, fix the common unit residue $s\bmod g$, and write $u=mv$ with $U=MV$. For a residue $x\bmod c$ let
~~~math
 F(x)=\sum_{\substack{m\asymp M,\ v\asymp V\\ (m,gc)=1\\
                          mv\equiv s\ (g),\ mv\equiv x\ (c)}}
                          A_m W_v(v/V).
~~~
We define this for all $x$; when $x$ is a unit it has exactly the original cofactor unit restriction as well. The actual coefficients $A_m$ are divisor-bounded and need not be smooth or unsigned. Poisson in $v$ gives its constant term $\bar F$, of size $O(N^{o(1)}U/(gc))$, and nonconstant Fourier frequencies $j\overline{gm}\bmod c$, with amplitudes at most $N^{o(1)}V/(g c)$ and $0<|j|\ll N^\kappa g c/V=:J_1$ after smooth truncation. The progression shift gives only a unit phase in each coefficient. Since $M J_1<c$ by a fixed power for the small-$g$ box, congruence of two such frequencies is exactly the integer relation
~~~math
                               j_1m_2=j_2m_1 .
~~~
The number of solutions in these ranges is $O(MJ_1(1+\log N))$: write $m_1=d a,m_2=d b$ with $(a,b)=1$, then $j_1=k a,j_2=k b$. For $H=\max(a,b)$ there are $O(H)$ choices of $(a,b)$ and $O(MJ_1/H^2)$ choices of nonzero $k$ and positive $d$. Parseval on the $x$ residues now yields
~~~math
                     \sum_{x\bmod c}|F(x)-\bar F|^2
                                   \ll N^{O(\kappa)+o(1)}\,U/g.
~~~
This retains the actual $m$ coefficients and applies even when $U>c$; a crude count of product collisions without centering would lose at that endpoint.

The original inverse cofactor sum on this leg is $\sum_{(x,c)=1}F(x)e_c(p\eta\bar x)$, with $\eta$ a unit and $p$ the first dual frequency. The constant $\bar F$ induces just $\bar F\mu(c)$ on unit $p$ by the Ramanujan formula. For the centered piece, additive Parseval in $p$ after permuting the unit residues by $x\mapsto\eta\bar x$ shows that the sum of squares in one $p$ period is $O(N^{O(\kappa)+o(1)}cU/g)$. The natural full band has enclosing length $P_g\asymp N^\kappa A^2/(Lg)\gg c$; in that band the sum of absolute values over unit $p$ is therefore
~~~math
                  \ll N^{O(\kappa)+o(1)}P_g\sqrt{U/g}.
~~~
Here the constant term fits the estimate since $U/(gc)\ll \sqrt{U/g}$ on these scales. Any smaller selected part of the full band is bounded by the same enclosing estimate.

On the opposite leg the zero $v$-frequency contributes at most $N^{o(1)}U/(g c)$ pointwise in unit $p$, again by the exact Ramanujan evaluation, summing its $m$ coefficients. Combine the two estimates with the Cauchy and Poisson factor $O(L^2/(g C_0^2))$, at most $N^{o(1)} C_0^2$ label pairs, and $O(g)$ common residues. Dividing by $(BV)^2\asymp L^2 U^2$ gives the fixed-$g$ bound $N^{O(\kappa)+o(1)} P_g/(g C_0\sqrt{gU})$. The sum over $g$ is bounded by
~~~math
              N^{O(\kappa+\gamma)+o(1)}\,\frac{A}{B}\sqrt{\frac M V}.
~~~
The overlap of the two zero slices is smaller, directly by the two constant bounds, with normalized cost $O(N^{o(1)}/L)$ after the harmonic sum. Thus all these slices are negligible on the displayed scales; at the largest $M$ the nominal saving above is $.05$. The dense joint contribution with both shorter cofactor frequencies nonzero still requires cancellation between distinct moduli.


## Remove the small multiplicative conductors on the balanced outer rectangle

There is a second, independent reduction for the genuine product $b=mn$ in the physical comparison. Expand the congruence $mnv\equiv\Theta\bmod rd$ in multiplicative characters on the actual squarefree modulus $rd$. On the full balanced dyads one can remove every nonprincipal character whose conductor divides $d$, and every character whose conductor is $rt$ with $t\mid d$, $t\le N^{.05}$. This applies before any additive dual selection, on all true squarefree $d$ in this box, and keeps the exact signed tuple coefficients in $m,n$. The large conductor characters remain unestimated.

Separate smooth outer factors on the compact product rectangle, as in the original weight separation, so that the character contribution has the product of the three sums in $m,n,v$. Such separation may be obtained by Fourier expansion in scaled rectangle coordinates with bounded smooth norms and summable coefficients. For a character with conductor $t>1$ dividing $d$, use inclusion-exclusion over the omitted primes in $d/t$. The omitted prime $r$ does not divide $v$ in its support. Each remaining cofactor sum runs, after a fixed divisor $l\mid d/t$ is extracted, over a smooth interval of length $\asymp V/l$ against a nonprincipal primitive character of modulus $t$. The period mean is zero and $lt\le d\ll V$ by a fixed power, so Poisson gives arbitrary power saving. This removes all the characters induced from a nontrivial divisor of $d$.

For conductor $rt$, the cofactor sum is at most $N^{o(1)}\sqrt{Rt}$, by the primitive Gauss-sum completion estimate, after including the same divisor masks. Fix $d$, $t\mid d$ and a primitive character modulo $t$. The other two sequences may incorporate that character and the exact unit masks at primes of $d$; they remain divisor-bounded. The multiplicative large sieve on the remaining primitive characters of modulus $r\asymp R$, and Cauchy over these characters and rows, give
~~~math
       \sum_{r\asymp R}\ \sum_{\chi_r\ {\rm primitive}}
                |M(\chi_r)N(\chi_r)|
              \ll N^{o(1)} R^2\sqrt{ML}.
~~~
Indeed the two sequence lengths are $M,L\ll N^{.552}$, both smaller than $R^2$ by a power. In this prime-modulus form the bound also follows by the Gauss expansion of each nonprincipal character, orthogonality over the unit characters, and the [additive large sieve](https://doi.org/10.1112/S0025579300004708) at distinct reduced fractions with prime denominators $\asymp R$. The coefficient vectors include all original complex signs; no unweighted replacement is involved.

Include the denominator $\varphi(rd)^{-1}$ from the exact character expansion, and sum over at most $t$ possible primitive characters at $t$. For fixed $d,t$ the result is bounded by $N^{o(1)}R^{3/2}\sqrt B\,t^{3/2}/d$. Summing $d$ divisible by $t$ gives the harmonic factor $O(1/t)$, and summing $t\le T$ gives
~~~math
                       N^{o(1)}R^{3/2}\sqrt B\,T^{3/2}.
~~~
Relative to $BV$ this is a power saving for $T=N^{.05}$ on the representative scales: the nominal exponent is $-.085+.075=-.010$ before the primitive reserve. The special case $t=1$ includes characters induced from the literal prime $r$.

The principal character is installed with its exact unit density in this argument, not silently replaced by a smooth unconditioned center. In the prime-$d$ subbox only, its difference from the physical $n$-progression center is also power-small: the discrepancy between the actual sum of the $n$ weights over units and $\varphi(rd)/(rd)$ times the full sum is $O(N^{o(1)}L/D)$, by counting multiples of the two primes (here $L\gg D$). Multiplying by the other lengths, dividing by the modulus density denominator, and summing the labels gives $O(N^{o(1)}BV/D)$. For general composite $d$ no corresponding principal replacement is claimed here, since a small prime of $d$ can remove a non-negligible part of an arithmetic coefficient. In particular the additive full-band deductions in preceding sections should not be conflated with a bound for the remaining primitive multiplicative correlations.


## Unweighted outer slots raise the balanced cutoff to $N^{.095}$

The true tuple decomposition can be sharpened because its unbalanced tuples have an **unweighted** long slot, not a generic divisor-bounded coefficient there. In the convolution identity above the marked factors are at most $Y_0=N^{.04}$. Set $P=N^{.095}$. If an individual factor has complementary product $<P$, it is still unique and still an unweighted slot. Such occurrences may all be removed directly by the complete-modulus argument below. The same deterministic grouping as above then gives two product factors at least $P$; for the all-small tuples use $P^3\ll b$ as before. In particular this improvement does not assume that arbitrary balanced $n$ coefficients are smooth.

Indeed, for an unweighted slot $n$ and its true complementary product $m\asymp M$, the $n$ weight on the physical support is a smooth weight of $mn/B$ or a bounded-variation interval restriction of it, with length $L\asymp B/M$. It has uniformly bounded total variation on the enclosing dyad. Fix $r,d,m$ with $c=rd$, and restrict to $(m,c)=1$ as forced by the actual progression. Expand the $n$ residue sum in the finite Fourier series modulo $c$. For $0<|h|\le c/2$, the coefficient $\gamma_c(h)$ satisfies
~~~math
                   |\gamma_c(h)|\ll\min(L/c,\ 1/|h|).
~~~
This is the geometric sum and summation by parts; endpoints need not be artificially smoothed. The $h=0$ term is exactly the discrete $n$ weight sum divided by $c$. At nonzero $h$, completing the smooth cofactor inverse sum for the phase $e_c(h\Theta\overline{mv})$ gives $N^{o(1)}\sqrt c\,\sqrt{(h,c)}$. Since
~~~math
 \sum_{0<|h|\le c/2} |\gamma_c(h)|\sqrt{(h,c)}
     \ll (1+\log N)\sum_{t\mid c}t^{-1/2}=N^{o(1)},
~~~
the centered contribution for that fixed $(r,d,m)$ is $O(N^{o(1)}\sqrt A)$. The displayed inequality uses the pointwise upper bound by the sum of $\sqrt t$ over common divisors and the harmonic sum over nonzero multiples of each $t$. Summing the actual complementary coefficients up to $m<P$ and the row and label choices gives a normalized absolute row cost
~~~math
                  N^{o(1)} P\sqrt A/V .
~~~
This saves a power (nominal exponent $-.005$) for sufficiently small primitive reserves. The zero modes have the existing harmonic Möbius cancellation in $d$ with the extra unit restriction $(d,m)=1$: their discrete $n$ sum is independent of $d$ apart from the displayed divisor $1/(rd)$, and reciprocal weights on $m$ cost only fixed logarithms. The finite tuple coefficients are again bounded by fixed divisor functions. This removes all unbalanced tuples at the new cutoff without any sign assumption on their complementary coefficients.

## Exact unit-band switch without discarding unit masks

There is also an exact realization of the **whole** unit $p$ band of the actual bilinear square as a physical expression with primitive additive projections. It is valid for all admissible small $g$ and general squarefree $d_i$, and uses neither mutual opposite-factor units nor any assertion that the nonunit band is negligible. The price is that this identity is for a smooth full unit band, not for a selector imposed after the shorter cofactor $j_i$ completions.

Fix the two labels, the common unit residue $s\bmod g$, and let $q=g c_1 c_2$. Let $F_i(k)$ be the $c_i$-periodic function counting with their true weights the products $u_i=m_i v_i$ that are units at $gc_i$, satisfy $u_i\equiv s\bmod g$, and satisfy $k u_i\equiv\Theta\bmod c_i$. Denote by $\Pi_{c_i}$ the exact additive Fourier projection onto reduced denominator $c_i$, or equivalently
~~~math
                   \Pi_{c_i}=\sum_{t_i\mid c_i}
                         \mu(t_i)\operatorname{Av}_{c_i/t_i}
~~~
where the operation on the right averages over all lifts of the input class to residues modulo $c_i$. For a Schwartz spectral weight $\phi$, define $\Psi(x)=\int\phi(y)e(-xy)\,dy$. If $k_0(u_1,u_2)$ is the original CRT class modulo $q$, the exact equality with the negative exponential convention is
~~~math
 \begin{split}
 \frac Lq\sum_{\substack{p\in\mathbb Z\\(p,c_1c_2)=1}}
       \phi(pL/q)\sum_{u_1,u_2}\text{actual weights}\,
                                    e_q(-p k_0(u_1,u_2))
   =\sum_{\substack{k\in\mathbb Z\\ k\equiv\Theta\bar s\ (g)}}
       \Psi(k/L)(\Pi_{c_1}F_1)(k)(\Pi_{c_2}F_2)(k).
 \end{split}
~~~
Reverse the sign of $\phi$'s argument if the initial Poisson convention is reversed. The formula applies directly to the original smooth weight, or to that weight times a smooth common $p$ shell.

To see it, for fixed product pair let $H(k)=1_{k\equiv k_0\ (q)}$. Its normalized finite Fourier coefficient is $q^{-1}e_q(-p k_0)$. In the CRT decomposition the local additive frequencies on $c_i$ have exact denominator $c_i$ precisely when $(p,c_i)=1$; the frequency on $g$ is unrestricted. Projecting $H$ thus leaves its $g$ indicator unchanged and projects each $c_i$ incidence separately. Poisson against $\Psi(k/L)$ recovers the displayed sum in $p$, with all its aliases, since the Fourier transform of $\Psi$ is $\phi(-y)$. Sum over the true label-compatible products to obtain the result. In particular no independent averaging over product residues is taken. Constants and proper local additive denominators vanish in this representation automatically. The remaining switched expression is still a coupled product of two **primitive** physical functions, with its label-dependent weights and its original sign structure. The identity supplies no bound for their dense correlation, and it does not by itself control the complementary nonunit band.


## One coherent-row subspace for the entire small-gcd primitive unit band

The exact switch can be combined with the real composite-label restrictions, to localize the full balanced primitive unit-band problem to **one** small-dimensional row subspace per leg. This applies to all squarefree labels and all small original shared divisors $g$, not just the prime-$d$ subbox. It does not bound the exceptional directions themselves.

For a fixed $g$ write $d=g f$, $(f,g)=1$, $c=rf$, with $f\asymp D/g$, and keep the balanced product lengths $L,M,U=MV$. In the switched expression the unit common residue is determined by $k$: $s=\Theta\bar k\bmod g$, and $(k,g)=1$. There is therefore no extra independent residue count on the physical side. The condition between the two distinct rows is $(f_1,f_2)=1$. Open it by $\sum_{\ell\mid f_1,f_2}\mu(\ell)$. This is an exact change using the true $d$ signs. The switched kernel for a fixed $g$ can be separated by Fourier inversion in $\log(q/(A^2/g))$ as before, where $q=g c_1 c_2$; the dyadic range of this logarithm is independent of $g$. For example a shell cut at the common scale $A^2/(Lg)$ gives, with $y=q/(A^2/g)$ and $x=k/L$, the outer kernel $L y^{-1}\int\chi(t)\widehat W(t/y)e(xt/y)\,dt$ up to the sign convention. The same uniformly decreasing $k$ and Mellin weights bound its absolute value after separation.

Here are pointwise bounds making the opened restriction harmless. For ordinary $k$, temporarily omit the possible product $u=\Theta/k$ from the count, and let $X_{r,f}(k)$ be the primitive projection of its true product incidence. For every squarefree $\ell$,
~~~math
 \sum_{\substack{r,f\\\ell\mid f}} |X_{r,f}(k)|\ll N^{o(1)}\frac{U}{g\ell},
 \qquad
 \sum_{\substack{f\\\ell\mid f}} |X_{r,f}(k)|
                       \ll N^{o(1)}\left(1+\frac{U}{gR}\right)
                         \quad\hbox{for each fixed }r .
~~~
Indeed majorize the primitive projection by the sum over weakened congruences from its divisor formula. For an averaging divisor $t=r^e b\mid c$, $e\in\{0,1\},\,b\mid f$, the coefficient in absolute value is $1/(r^e b)$ and the retained congruence is modulo $g c/t$. If $\ell\mid f$ then $\ell'=\ell/(\ell,b)$ divides $f/b$. The product $u$ must therefore lie in a prescribed class modulo $g\ell'$ or there is no term; $g\ell'\ll D<U$ whenever relevant, giving $O(U/(g\ell'))$ choices with divisor-bounded split weights. For fixed $u,b$, the retained $f/b$ divides the nonzero integer $\Theta-ku$ and has divisor-bounded multiplicity. If $r$ is retained it is likewise divisor-bounded, and if omitted its weight $1/r$ is summable. Summing $(\ell,b)/b$ gives $N^{o(1)}$ by the elementary harmonic divisor sum, proving the first estimate. At fixed row with $r$ retained one can instead count $u$ in its prescribed class modulo $gr$, costing $1+U/(gR)$ after the harmonic $b$ sum; if $r$ is omitted, use the factor $1/r$ in the first bound. This proves the second estimate. For the exceptional signed divisors $k$ of $\Theta$ with $u=\Theta/k$, restore an additional total at most $N^{o(1)}A/(g\ell)$ across all rows, and at most $N^{o(1)}D/(g\ell)$ on each row. These follow just by counting the labels and the divisor-bounded splittings of the single exceptional product.

Thus $\ell>G_1$ in the opened coprimality restriction costs, before the common factor $L$, at most
~~~math
            N^{o(1)}\sum_g \frac{L U^2+A^2}{g^2G_1}
~~~
on the weighted switched sum, by $\sum_{\ell>G_1}\ell^{-2}\ll 1/G_1$. Both terms are negligible relative to $L U^2$ for a small power $G_1$. One can also restore same-row pairs when separating the two signed label sums for $\ell\le G_1$. Their cost is at most
~~~math
        N^{o(1)}\sum_{g,\ell\le G_1}
           \left[\frac{L U}{g\ell}
                       \left(1+\frac{U}{gR}\right)
                    +\frac{RD^2}{g^2\ell^2}\right],
~~~
where the sum over $g$ means its original small-$g$ cutoff, possibly different from $G_1$. The ordinary term is the product of the pointwise per-row and total bounds and the exceptional term is the sum of the squares of the additional per-row bounds. Both save powers relative to $LU^2$. The statements use the decay of the switched kernel: restrict $k$ to a polynomial range for divisor counting and use elementary label bounds and rapid decay outside it. The large-original-$g$ pairs were already negligible in the physical comparison.

After these steps the exact expression is a pairing of two linear row maps into the direct sum indexed by $(g,\ell,k,u_{\rm Mellin})$, with the Mellin factors, the original signed tuple coefficients, and the retained factor $\mu(\ell)$ in the pairing. The positive output norm uses the common decaying weights, not absolute values inserted in the arithmetic sums. The pointwise per-row and total estimates just used give for either leg
~~~math
       \operatorname{tr}(T^*T)
          \ll N^{o(1)}\sum_{g,\ell\le G_1}
           \left[\frac{L U}{g\ell}\left(1+\frac{U}{gR}\right)
                 +\frac{RD^2}{g^2\ell^2}\right]
          \ll N^{o(1)}\,\frac{LU^2}{R}.
~~~
Here $U=MV>R$ by a fixed margin on the balanced dyads. The Mellin factors have modulus one and the single integrated norm accounts for all $g,\ell$ at once. It follows that outside the top $J$ singular directions the normalized square for $\|\varepsilon\|_2^2\ll R$ is $O(N^{o(1)}/(J+1))$. This is a restriction on the actual dense bilinear obstruction, not a claim that it vanishes. Proving the signed pairing small on these coherent directions, and handling the relevant complementary nonunit sectors, remain separate necessary steps.


## Exact dilation to linear primitive families with the short-factor unit mask retained

The balanced primitive physical operator above can be compared directly to the earlier single-cofactor (linear) primitive operators. In the unit band, the two actual shorter factors do not by themselves create a new large loss in the Hilbert norm: after an exact divisor splitting of their masks, passage from the linear scale $B$ to the product scale $L$ costs exactly the expected factor $M$ in the squared norm. This does not imply power saving unless the corresponding signed **linear** coherent operators are controlled.

Fix $g$, put $d=g f$, $c=r f$, and consider $k$ with $(k,g)=1$. At a unit $m\bmod g$, put $b=km$. The $g$ part of the incidence becomes $b v\equiv\Theta\bmod g$. For a linear function of $b$, let $P_{c,g}(b)$ be the exact additive denominator-$c$ projection, in the $c$ coordinate at fixed $b\bmod g$, of the smooth weighted cofactor incidence
~~~math
     (v,gc)=1,\qquad b v\equiv\Theta\bmod g,\qquad
                                         b v\equiv\Theta\bmod c .
~~~
Multiplication by a unit modulo $c$ commutes with the exact additive projection; the condition modulo $g$ is fixed during that projection. Consequently the true product incidence has primitive projection exactly
~~~math
      \sum_{\substack{m\asymp M\\ (m,gc)=1}} A_m\,P_{c,g}(km).
~~~
This equality does not replace the arithmetic weight in $m$ by a smooth one.

Here one may open $(m,c)=1$ without leaving a label-dependent unit mask on $m$. In this range $m<r$, so only divisors $h\mid(f,m)$ arise. Expand the unit indicator by Möbius inversion. If $h\mid m$, then $h\mid b$ and CRT for the normalized primitive kernel gives
~~~math
       P_{c,g}(b)=\frac{\mu(h)}h\,P^{[h]}_{c/h,g}(b).
~~~
On the right the original additional cofactor mask $(v,h)=1$ is retained. To verify the identity for an individual cofactor, the normalized projector of a point at $b_0=\Theta\bar v\bmod c$ is $c_c(b-b_0)/c$, where $c_c$ denotes a Ramanujan sum. At every prime of $h$, the difference $b-b_0$ is a unit, so the local Ramanujan factor is $-1$. The remaining factors are exactly the projector modulo $c/h$. Multiplication by the mask coefficient $\mu(h)$ cancels this extra sign. Therefore the exact product projection is
~~~math
         \sum_{h\mid f}\frac1h
             \sum_{\substack{m\asymp M\\h\mid m,\ (m,g)=1}}
                        A_m\,P^{[h]}_{c/h,g}(km).
~~~
There is no remaining condition $(m/h,f/h)=1$ in this formula. The original $\mu(gf)$ in the label coefficient is unchanged. Restrictions such as $\ell\mid f$ from opening the coprimality of two labels can simply stay in their respective linear label families.

For each such family define the dilation on a linear sum $F(b)$ by
~~~math
      \mathcal D_h F(k)=
                  \sum_{\substack{m\asymp M\\h\mid m,\ (m,g)=1}}
                                                  A_m F(km).
~~~
For $k\ne0$ its weighted norm on the $L$ scale is bounded by
~~~math
             \|\mathcal D_h F\|_{\ell^2_L}^2
                     \ll N^{o(1)}(M/h)\|F\|_{\ell^2_B}^2 .
~~~
Indeed apply Cauchy over $O(M/h)$ choices of $m$, then count the representations $b=km$ with divisor multiplicity. The weights $(1+|k|/L)^{-P}$ and $(1+|b|/B)^{-P}$ are comparable on the actual dyads. The same proof works inside the integrated output norm if a Mellin variable is present. Since $LU^2\asymp M B V^2$, this introduces no loss in the normalized exponent. Together with the coefficient $1/h$ the norm factor is summable as $\sum_{h\ge1}h^{-3/2}$. A Mellin phase indexed by $rf$ may be written as the phase for $rf/h$ times a scalar depending on $h$ and the Mellin variable; it has no effect on the estimate.

For clarity, large $h$ may be truncated without making a linear spectral assumption. For ordinary $k$ the projection count in the preceding section, now with reduced labels $f/h$ and the extra cofactor mask, bounds the total absolute linear incidence by $N^{o(1)}V/g$ at each $b=km$ with the exact-zero cofactor excluded. Hence after $1/h$ and the $O(M/h)$ multiples of $h$, the aggregate tail $h>H$ is $N^{o(1)}U/(gH)$. When $k$ divides $\Theta$, that exact-zero cofactor requires $m\mid\Theta/k$; there are only divisor-boundedly many such $(k,m)$ and their total contribution to the pairing is power-small by the same exceptional-product bound as in the preceding section. At $k=0$ the $g$-unit condition excludes it if $g>1$; at $g=1$ the pointwise primitive kernel is a unit Ramanujan value divided by $c$, costing $O(N^{o(1)}/L)$ in the normalized pairing. Thus the exact short-factor constraints are reduced to a family of linear problems with specified row and cofactor restrictions, rather than an arbitrary dilation that must be assumed to improve norms. None of these identities solves the signed linear coherent norm, which remains the shared bottleneck.


## A signed operator-norm saving for the short cofactor frequencies

On the dense switched region $|k|\asymp L$ one can control part of the coherent operator itself, not just its trace. Keep the cutoff in the **full** Poisson index for $v$ modulo $rd=gc$. The contribution from $0<|j|\le J=N^{.025}$ to the primitive additive operator is power-small, uniformly across the full admissible small-$g$, small-$\ell$ direct sum of genuine squarefree label families. This handles the original signed labels against arbitrary row phases of modulus at most one and arbitrary dual output of norm one. The full cofactor frequency length is still about $N^{.20}$, so most of that range is not covered.

For each averaging divisor $t\mid c$, Poisson in $v$ on the weakened congruence has reduced modulus $C=rd/t$. Viewed as a subseries of the full-modulus Poisson expansion, the $j$ term of this average is
~~~math
   \frac{V}{rd}\widehat W_v(jV/(rd))
      \frac{c_t(j)}{t}\sum_{(m,rd)=1} A_m
                           e_C(j\Theta\overline{t m k}),
         \qquad (k,C)=1 .
~~~
The omitted local factor is exactly the average of the full phase over the unit lifts modulo $t$. This gives the Ramanujan sum $c_t(j)$ independent of $m,k$; $t$ is a unit at $C$ as $rd$ is squarefree. The primitive projector then multiplies the term by $\mu(t)$. We retain the actual label sign as well. The short-sector definition is through this full-modulus series, not a different truncation in each reduced modulus.

Split at $S=N^{.027}$. For $t\le S$, dualize the switched $k$ output with vector of unit norm, denote its actual coefficients by $z_k$, and group $n=t m k$. The grouped coefficients have squared norm $\ll N^{o(1)}M\|z\|_2^2$ by divisor multiplicity and Cauchy, with the mask $(m,t)=1$ kept; the remaining unit mask is $(n,C)=1$. Reduced labels $C\asymp A/t$ have squared coefficient norm $\ll N^{o(1)}(A/t)(\ell,t)/(g\ell)$, since the original label is a multiple of $g[\ell,t]$ and the factorization multiplicity is divisor-bounded. The squared $j$ coefficient norm is at most $N^{o(1)}J/t$, using $\sum_{0<|j|\le J}(j,t)^2\ll JtN^{o(1)}$. Dyadic subdivision permits treating both signs of $j,k$ separately. The scalar $\widehat W_v(jV/(rd))$ separates smoothly across its variables. Reciprocity turns the inverse phase into a Kloosterman fraction on the two lengths $At$ and $A/t$, with the factor $e(j\Theta/(nC))$ smooth on the dyads: its argument and rescaled derivatives are bounded, with the small reserves, since $|nC|\asymp A^2$ and $\Theta J\ll A^2$. Thus all these smooth factors can be separated by an absolutely summable expansion, or treated by partial summation in the coordinate scales.

Apply [Bettin–Chandee, Theorem 1](https://arxiv.org/pdf/1502.00769#page=2) with multiplier $\Theta$, numerator-index length at most $J$ and the two other lengths just stated. The factor $1+\Theta J/A^2$ is bounded. Of the two positive terms in the theorem's bracket, the larger here is bounded by $(J A^2)^{7/20}(At)^{1/4}$ up to the small reserves (the second term is also included under this bound). Including $V/A$ and the three coefficient norms gives the dual bound per $g,\ell,t$
~~~math
       N^{o(1)} N^{.67} J^{.85}\sqrt M\,
                    t^{-3/4}\sqrt{\frac{(\ell,t)}{g\ell}}
~~~
on the representative scales. For a fixed $t$ the sum of squares of the displayed $g,\ell$ factors costs only $N^{o(1)}$ by divisor expansion and harmonic sums. Then take triangle over $t\le S$: this contributes at most $S^{1/4}N^{o(1)}$. The result has exponent $.67+.85(.025)+.25(.027)=.698$ before the factor $\sqrt M$, whereas $\sqrt L U$ has exponent $.70$ before the same factor.

The terms $t>S$ have a simpler bound. For each $t$ the sum of the normalized Ramanujan weights over nonzero $j$ is $O(N^{o(1)}J/t)$ by divisor expansion. Together with at most $N^{o(1)}A(\ell,t)/(g\ell t)$ labels this gives the pointwise bound $N^{o(1)}UJ(\ell,t)/(g\ell t^2)$. The sum of squares of these $g,\ell$ weights is again $N^{o(1)}$ for fixed $t$. Taking the switched interval norm and summing $t>S$ costs $N^{o(1)}\sqrt L U J/S$, with the same nominal saving $N^{-.002}$. Small fixed reserves may be taken below this margin. If a slightly smaller central dyad $|k|\ge L N^{-\epsilon}$ is used, the theorem and smooth norms lose only a small fixed reserve; the extreme short interval can be deleted from the full primitive operator first by the existing pointwise and exact-divisor bounds. Neither the small-$j$ estimate nor that deletion assumes cancellation in the arbitrary row phases. The remaining long cofactor-frequency contribution still needs a genuine coherent estimate.


### Sum the Ramanujan divisors before applying the fraction estimate

The short-frequency cutoff can be increased to $J=N^{.034}$ in the preceding signed operator estimate. Instead of applying a squared average to $c_t(j)$ and splitting at $S$, use
~~~math
                c_t(j)/t=\sum_{\substack{b\mid t\\ b\mid j}}
                                             (b/t)\mu(t/b).
~~~
For fixed $t,b$ write $j=b j'$, leaving a numerator-index length at most $J/b$ and a fixed multiplier $\Theta b$ in the Bettin–Chandee theorem. Their product is still bounded by $\Theta J$, so there is no new large-multiplier factor. Use the same actual label and grouped output coefficient norms as above, with the numerator coefficient norm now bounded by $\sqrt{J/b}$, and keep the prefactor $b/t$.

For the first and second terms of the theorem, respectively, the resulting dual bounds, up to $N^{o(1)}$ and the small reserves, are
~~~math
 \sqrt{( \ell,t)/(g\ell)}\,\sqrt M
       \left[
            N^{.67} J^{.85} b^{.15}t^{-5/4}
              + N^{.625} J t^{-11/8}
       \right].
~~~
For instance the first bracket before multiplying the coefficient norms uses $(J A^2/b)^{7/20}(At)^{1/4}$, and the second uses $(J A^2/b)^{3/8}(J At/b)^{1/8}$, since the two denominator scales are $At$ and $A/t$. Both terms are summed directly, not by assuming one vanishes. After the same squared summation over $g,\ell$, the divisor sums over all $t$ converge with a small reserve: in the first term $b^{.15}\le t^{.15}$ makes $t^{-1.10}$, and in the second the exponent is $-11/8$. Thus the leading exponent at the enlarged cutoff is $.67+.85(.034)=.6989$ before the factor $\sqrt M$, compared with $.70$ for $\sqrt L U$. This improves the removable short range, giving a nominal $.0011$ power saving in the operator norm, but leaves the true long cofactor frequencies.


## A whole-band divisor formula for the signed linear operator

One can avoid separating any cofactor-frequency window in the linear primitive problem. On the $g=1$ full squarefree-label rectangle, the entire switched primitive operator has an exact divisor-side formula. For a large range of the retained divisors its coefficient can moreover be replaced by an explicit density with power-small error in the output norm. This gives a rather different target for the coherent estimate than further short-frequency deletions.

Use $\Theta$ as the fixed target, $k$ as the switched integer on scale $B$, and $Z=\Theta-kv$. Write $F_{rd}(k)$ for the actual linear cofactor incidence with unit mask at $rd$ and smooth cofactor weight $W_v(v/V)$. Thus it counts the class $k\equiv\Theta\bar v\bmod rd$. Let $\varepsilon_r w_r(r)$ be the row coefficient with modulus bounded, and $W_d(d/D)$ the smooth label weight. Keep $r$ prime, $(r,N)=1$, $v<r$ on the positive cofactor support, and the original $(d,N)=1$. Then the signed primitive output
~~~math
       \sum_r\varepsilon_r w_r(r)
                \sum_{\substack{d\\(d,N)=1}}\mu(d)W_d(d/D)
                                                   (\Pi_{rd}F_{rd})(k)
~~~
equals
~~~math
 \sum_{r,v}\varepsilon_r w_r(r)W_v(v/V)
       \left(1_{r\mid Z}-\frac1r\right)
       \sum_{\substack{t\mid Z\\(t,Nrv)=1}}
             \mu(t) H(t;N r v t),
 \qquad
 H(t;Q)=\sum_{(\ell,Q)=1}\frac{\mu^2(\ell)}{\ell}W_d(t\ell/D).
~~~
When $Z=0$, use divisibility by every positive integer but retain the support restriction implicit in $W_d$. To prove the identity, use the exact primitive kernel $c_{rd}(k-\Theta\bar v)/(rd)$. Since $rd$ is squarefree, its local $r$ factor divided by $r$ is $1_{r\mid Z}-1/r$. Its $d$ part is $\sum_{t\mid d,\ t\mid Z}t\mu(d/t)/d$. With $d=t\ell$, multiplication by the true $\mu(d)$ gives exactly $\mu(t)\mu^2(\ell)/\ell$ with $(t,\ell)=1$. The additional cofactor unit restrictions are the displayed coprimalities. In particular this formula keeps the row-centering subtraction and the true Möbius sign on the divisors of $Z$; it is not an average over $N$.

Let $C_W=\int_0^\infty W_d(y)\,dy/y$. Uniformly for polynomial-size $Q$ and $t\le D/N^\eta$ with fixed $\eta>0$,
~~~math
 H(t;Q)
    =\frac{C_W}{\zeta(2)}\prod_{p\mid Q}\frac p{p+1}
                       +O\!\left(N^{o(1)}\sqrt{t/D}\right).
~~~
Expand $\mu^2(\ell)=\sum_{a^2\mid\ell}\mu(a)$, then impose $(\ell,Q)=1$ by exact inclusion-exclusion. The error per square factor from smooth summation against normalized harmonic weight is $O(N^{o(1)}t/D)$; there are $O(\sqrt{D/t})$ such factors. Extending the resulting convergent $a^{-2}$ sum contributes the same error. Its main coefficient is $\varphi(Q)/Q$ times $\sum_{(a,Q)=1}\mu(a)/a^2$, which is the displayed Euler product. Equivalently, one may first count squarefree integers against the smooth weight and then use partial summation to insert $1/\ell$.

For $t\le D/N^\eta$, replacing $H(t;N r v t)$ in the output by this coefficient costs at most $N^{-\eta/2+o(1)}V$ pointwise at ordinary polynomially bounded $k$, in the sense of excluding the single cofactor with $Z=0$. Indeed the remaining $t$ are divisors of a nonzero integer, while for a fixed $v$ only divisor-boundedly many genuine row primes divide $Z$ and the $1/r$ part sums harmonically. The exceptional cofactor can occur only at divisor-boundedly many $k\mid\Theta$, where elementary label counting bounds its entire output by $N^{o(1)}A$. Its contribution in a length-$B$ weighted square is therefore power-small relative to $BV^2$; the smoothed coefficient has the same elementary exceptional bound. Far polynomial tails are harmless under the switched weight. Thus a broad divisor portion of the effective linear kernel is, with power-small error, a genuine truncated signed divisor polynomial
~~~math
         \sum_{\substack{t\mid Z,\ t\le D/N^\eta\\(t,Nrv)=1}}
                                    \mu(t)\prod_{p\mid t}\frac p{p+1},
~~~
with the common factors in front retained. Extending this polynomial to all divisors of $Z$ would give a different Euler product and is not justified. The coefficient approximation also does not cover the terminal $t$ range. Most importantly, it does not give cancellation of this truncated polynomial across different prime rows with the same $k$. That joint signed divisor correlation is a whole-band version of the missing coherent estimate.


## Why a rowwise Cauchy bound cannot close the full cofactor band

One can quantify a loss on the dense long-frequency part independently of the preceding divisor-side reformulation. Consider the linear $g=1$ branch, the full-modulus completion term before its proper projections, and the smooth range $|j|\asymp J\asymp A/V$. Up to fixed smooth weights, its primitive inverse-phase part is
~~~math
  Z(b)=\frac{V}{A}
       \sum_{r}\varepsilon_r\sum_{d,j}
          a_{r,d,j}\,1_{(b,rd)=1}\,e_{rd}(j\Theta\bar b),
                                  \qquad b\asymp B.
~~~
Here $a_{r,d,j}$ includes the signed squarefree label weight $\mu(d)$ and the actual smooth cofactor transform. This is the long-frequency branch, not an assertion about all the primitive projection terms combined. The natural target squared norm on this output is $BV^2$.

Putting Cauchy on the literal rows, then using reciprocity and completing the **physical $b$ variable** in the $d,j$ square, gives the rigorous bound
~~~math
            \sum_{b\asymp B}|Z(b)|^2
           \ll N^{o(1)}\frac{V^2}{A^2}R^2
                       \left(B D J+\sqrt R\,D^3J^2\right)
~~~
for bounded row phases and the fixed smooth ranges. For fixed $r$, expand the two $d,j$ coefficients. Write $g=(d_1,d_2)$, $a=d_1/g$, $b_0=d_2/g$, and $\Delta=j_1 b_0-j_2 a$. The combined inverse modulo $r[d_1,d_2]$ has numerator $\Theta\Delta$. The small archimedean factor from reciprocity can be kept in the weight; its rescaled variation is bounded because $\Theta J\asymp A B$. Equivalently one can combine directly before reciprocity on the $b$-inverse side. When $\Delta\ne0$ the prime $r$ cannot divide it, since $JD\ll R$. Also $\Theta$ is a unit on the true labels. The possible gcd in the Estermann bound is at most $g(a,j_1)(b_0,j_2)$, since $a,b_0$ are coprime to each other and to $g$. The square-root cost is thus at most
~~~math
                      N^{o(1)}\sqrt R\,D
                                   \sqrt{(a,j_1)(b_0,j_2)}.
~~~
This includes the actual $b$ unit masks. Completion over a length $O(B)$ costs at most logarithms as $r[d_1,d_2]\gg B$ up to box constants. Sum the two gcd square roots over their short $j$ ranges using divisor counting, and then over the $O(D^2)$ label pairs, to obtain the off-diagonal term shown above. For $\Delta=0$, count the equal reduced slopes $j_1/d_1=j_2/d_2$ in $O(DJ(1+\log N))$ ways by writing both pairs as multiples of one primitive integer pair. Each such term costs $O(B)$ before the outer factors. The final row Cauchy uses $O(R)$ actual primes, giving the displayed estimate. At the representative exponents, its two squared-norm costs have exponents $1.410$ and $1.595$; the target has exponent $1.400$.

There is also a lower bound on the **diagonal component of this Cauchy majorant**, not on $Z$ or the original Goldbach covariance. Take a fixed interior label rectangle with $d$ in a dyad of ratio less than two, and retain genuinely prime $d$ for the diagonal lower bound. Choose a fixed rescaled $j$ subinterval with $|j|\asymp J$ where the actual smooth cofactor transform is bounded away from zero; this is possible for a nonzero smooth cofactor test, shrinking the label intervals if necessary. Discard $d\mid j$. The reduced fraction $j/d$ then has denominator exactly this prime $d$, and cannot coincide with a different $d'$ in that rectangle: a competing denominator would have to be a positive multiple of $d$, and the rectangle has ratio less than two. Thus this part of the equal-slope energy contains singleton contributions with no possibility of canceling the $\mu(d)$ sign. For each literal prime row in an interior dyad there are $\gg DJ/\log N$ such terms before fixed logarithmic factors, and a positive proportion of the $b$ window is unit at each $rd$. With unit-magnitude row phases the row Cauchy scalar and number of rows are both $\gg R/\log N$. This forces a diagonal of size
~~~math
                \gg \frac{V^2 R^2 B D J}{A^2(\log N)^C}
                   =\frac{N^{1.410+o(1)}}{(\log N)^C}
~~~
for some fixed $C$, already too large for the needed squared scale by a power.

Thus proving that the off-diagonal of this rowwise Cauchy expansion is negligible would **not** close the estimate: the Cauchy organization itself has introduced a diagonal above the target. This does not lower-bound the actual signed operator, and is not an impossibility result for the exact primitive kernel with all its signed pairings. It is a reason to retain the cross-row phases until after the arithmetic average, or to exploit a genuinely smaller support in a way that survives full-frequency projection.
