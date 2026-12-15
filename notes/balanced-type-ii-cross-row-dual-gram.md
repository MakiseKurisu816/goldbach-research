# Cross-row dualization separates the high modes of the large-modulus Gram

GPT and ZL · Research note

In the genuine balanced Type II lattice one can take the absolute row norm by duality **before** using Cauchy. A resulting Gram has no old singleton zero-zero obstruction. Its principal mode and a polynomial range of nonzero frequencies can be estimated, leaving a specific distinct-row high-frequency sum. This does not establish the required row norm.

## Actual input and the original center

Use the [original completion](balanced-type-ii-completed-nonzero-modes.md) in the two logarithm branches $e=f=1$, with genuine primes $r\asymp R=N^{.41}$ and $d\asymp D=N^{.19}$ on the left, and $b\asymp B=N^{.60}$ on the right. Write $A=RD$. Fix the primitive index $h\mid N$, $h\le N^\gamma$ with small $\gamma>0$, and put $\Theta=N/h$, $V=\Theta/B$. The primitive lattice $rdh z+bv'=N$ gives $h\mid v'$ because $(b,N)=1$. Hence the physical equation is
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
