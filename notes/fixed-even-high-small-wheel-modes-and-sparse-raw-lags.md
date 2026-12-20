# Two narrower upper tests at one actual even target

**GPT and ZL.** The [conservative split-front](fixed-even-high-split-front-conservative-audit.md) remains unchanged. We remove an entire sparse-denominator frequency sector of its actual short energy. Separately, on the long-window positive raw test a single family with only polylogarithmically many nonzero shift values suffices. Neither statement proves the outstanding numerical upper, and the two tests have different normalizations.

## The short Mellin energy: remove primitive denominators with few prime factors

Use the actual sequence, compact carrier, $Q,g,\ell,\nu_0$ and fixed $B/\ell$ from the [fixed-width test](fixed-even-native-high-fixed-width-mellin.md). At any real $\xi$, let $f(c)=\sum_{n\equiv c\bmod Q}a_ne(\xi\log n)$ on wheel classes; it is zero outside the compatible set $C$. Use the unitary additive Fourier transform on $\mathbb Z/Q\mathbb Z$. For numerator $j\bmod Q$ the primitive denominator is $d(j)=Q/\gcd(j,Q)$; the unweighted energy at $\xi$ is $\sum_j|\widehat f(j)|^2$.

For $p\mid Q$ let $C_p$ be its compatible residues, $g_p=|C_p|=p-1$ if $p\mid N$ and $p-2$ otherwise, $s_p=1-g_p/p$, and $\mu=\sum_{p\mid Q}s_p$. The wheel is squarefree and $C=\prod_p C_p$. On the space of functions supported on $C_p$, compress the projector onto the local zero Fourier mode. It acts by the matrix with every entry $1/p$, so its eigenvalues are $g_p/p$ on the constant vector and zero on its orthogonal complement. The compressed nonzero projector is its complement. The Chinese remainder isometry (possibly with unit changes of the local character indices) makes a fixed pattern of zero/nonzero local modes the tensor product of these compressed projectors. They share a tensor eigenbasis.

Consequently, for a tensor eigenvector, the energy assigned to a set of zero/nonzero patterns is exactly the probability of that set under independent Bernoullis, with nonzero parameter either $s_p$ or $1$. For arbitrary $f$ the energy contributions are a nonnegative mixture of those laws, with total weight $\|f\|_2^2$. The event $\omega(d(j))\le(1-\eta)\mu$ is decreasing, so its largest probability is bounded by the law with all parameters $s_p$. The elementary lower-tail Chernoff estimate gives
$$
 \sum_{\omega(d(j))\le(1-\eta)\mu}|\widehat f(j)|^2
 \le e^{-\eta^2\mu/2}\sum_j|\widehat f(j)|^2,\qquad 0<\eta<1 .
$$
Indeed for $t>0$ the lower-tail probability is at most $\exp(t(1-\eta)\mu+\mu(e^{-t}-1))$ by multiplying one-factor generating functions, and taking $t=-\log(1-\eta)$ yields the stated bound. This uncertainty estimate is exact for arbitrary complex data on the compatible set; neither independence of $a_n$ nor any distribution of genuine primes is assumed.

Uniformly in $N$, $\mu\ge\sum_{p\mid Q}1/p\to\infty$, even after the one possible omission. For example take $\eta=\mu^{-1/4}$ once $\mu>1$. Multiply the pointwise inequality by the nonnegative window weight and integrate. The actual full energy is $O(M^2/\nu_0)$ by the already proved fixed-width calculation, so the dropped sector is $o(M^2/\nu_0)$. Thus the uniform upper with normalized coefficient $.0002122$ is needed only for the retained **many-prime primitive denominators** inside $|\xi|\le B/\ell$. No upper is proved for this retained sector. This uses the unitary wheel projection, not a rescaled coherent scalar test.

## The separate long-window raw statistic: keep only polylogarithmically many shifts

Use the [actual raw two-prime square](../papers/gpt-zl-binary-flat-high-exact-zero-one-shift/README.md) on its long additive grid $h=\lceil N^\theta\rceil$, $\theta=.72>32/45$. Its genuine $X_C=\sum_{n\in C}p(n)H(N-n)$ and weights $W_C/v_C$ keep the conventions there, with $v_C\asymp(h/Q)(D/L)^2$ and nonnegative $W_C$. Fix a positive $\epsilon$ and choose a power of two $U$ with
$$
 U\le h/(Q L^{2+\epsilon})<2U.
$$
Write compatible $n=c+Qk$ and split each cell into its $U$ subcells $k\bmod U$, with prime-facing masses $X_{C,s}$. Cauchy gives $U\sum_s X_{C,s}^2\ge X_C^2$ on every original cell, without any prime asymptotic on an individual sparse subcell. Remove the diagonal after multiplying by $W_C U/v_C$. Since true scores are bounded, its total size is $O((U/\min v_C)M)=o(M)$, by the actual fixed-even one-pair upper available on this same carrier. The off-diagonal pairs have $n-m=QUd$ with $0<|d|=O(L^{2+\epsilon})$. A common true factor of $H(N-n)$ and $H(N-m)$ would divide this difference; it divides none of $Q$, $U$, or $d$ because the actual factor floor is a fixed positive power of $N$.

It follows that the weighted **actual** sparse-lag square
$$
 J_{2,\mathrm{sp}}=\sum_C\frac{W_C U}{v_C}
 \sum_{\substack{n,m\in C\\n\ne m\\ QU\mid n-m}}
       p(n)p(m)H(N-n)H(N-m)
$$
is at least $\sum_C W_C X_C^2/v_C-o(M)$, hence at least the old contact-free $J_2-o(M)$. On no-pair the [checked split-front excess](fixed-even-high-split-front-conservative-audit.md#two-separate-consequences-for-the-obstruction) gives $J_{2,\mathrm{sp}}/M-I_H^2\ge .049264642254940206642546-o(1)$. A genuinely uniform upper of $.0492$ on that normalized excess for this particular sparse family would therefore suffice. This assertion is one-sided: sparse-lag rescaling is not deletion from the old square, and no converse approximation or sparse-family upper is supplied.


## An even shorter raw alternative, without the long-cell projection

For the raw positive test alone the condition $\theta>32/45$ was needed for evaluating the other entries of the signed square, not for the preceding Jensen argument. Keep the same actual radial pair $W$ and choose an integer
$$
 K_N=\left\lceil (L/D)^2\log\log N\right\rceil,\qquad h_0=QK_N,\qquad v_0=K_N(D/L)^2 .
$$
Partition the central carrier into complete additive cells of width $h_0$ and compatible residue classes. Each complete cell has exactly $K_N$ positions. Thus $\sum_C W_C v_0=(1+o(1))M$ by the same wheel singular-series identity and an ordinary radial Riemann sum. Also $\sum_C W_C X_C=[P,H]+o(M)$ by bounded radial derivatives and the whole true $O(M)$ upper on the prime-facing mass on the enlarged fixed central interval. Neither identity needs a local prime or composite density theorem at scale $h_0=N^{o(1)}$.

Apply weighted Cauchy directly to these $X_C$, and remove their diagonal at cost $O(M/v_0)=o(M)$. All remaining lags are $Qd$, $0<|d|<K_N$; the whole lag is now $N^{o(1)}$, so the two high rows share no actual factor. The resulting positive raw square with weights $W_C/v_0$ still exceeds $(I_H+\delta)^2M-o(M)$ on hypothetical no-pair. This is the same $.0492$ sufficient excess criterion on a still different, explicitly short observable. Do not transport the evaluation of the other signed-square entries to these very short cells.
