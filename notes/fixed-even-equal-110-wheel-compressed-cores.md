# New complete cores from a compatible wheel on the original equal-.110 minor

**GPT and ZL.** We keep the [single genuine prime–high-composite target](../papers/gpt-zl-binary-flat-native-equal-110-single-prime-high-029/README.md): one fixed even $N$, the actual prime arm $P$ and positive rank-two and rank-three arm $H_b$ at $b=.110$, the original shared radial weight, and the same normalization $M$. Set $L=\log N$, $Q=L^B$, and $X=N/(QL^5)$. The used major family $\mathcal A$ contains exactly the original complete reduced arcs $q\le X$ of half-width $Q/(qN)$. We will omit a new family that is disjoint from $\mathcal A$ on the physical circle. We do not first change or enlarge the original mask.

Choose a primorial $K=\prod_{p\le w}p\le L^\kappa$, for any fixed $0<\kappa<4$, with $w\asymp\log L$ (a sufficiently small constant here suffices). Put $Y=N/K$. Choose $h>0$ so that $h=o(\log w)$ and $hL^4/K\to\infty$, for example $h=\sqrt{\log w}$. In the compressed variable $\theta=K\alpha$, use all complete reduced arcs $b/r$ with
$$
 X<r\le R_{\max}=\frac{Yh}{QL},\qquad
       \|\theta-b/r\|\le\frac{Q}{rY}.
$$
Call their union $\mathcal B$, and let $\mathcal D$ be its full preimage under $\alpha\mapsto K\alpha$. Then on the original fixed target
$$
 \left|\int_{\mathcal D}
     \widehat P(\alpha)\widehat H_b(\alpha)e(-N\alpha)\,d\alpha\right|
       =o(M).
$$
This statement is for the complete preimage and the signed integral as written. It is not a bound on the integral of the absolute product in the physical coordinate, nor on an arbitrary clipped subfamily lacking the same translation invariance.

## The new family is disjoint in the physical mask

The image under $\theta=K\alpha$ of an old center $a/q$ has reduced denominator $t=q/(q,K)\le X$. Its image arc has half-width $Q/(qY)\le Q/(tY)$. For an old image center and a new reduced center with $r>X$, the determinant separation is at least $1/(rt)$. Multiplying the sum of the two half-widths by $rt$ gives at most
$$
 \frac{Q(r+t)}{Y}\le \frac hL+\frac K{L^5}=o(1).
$$
They cannot meet. This excludes $\mathcal D$ from the original old arcs and even from all their translates by $j/K$. The new compressed centers are likewise separated from one another because $2Q R_{\max}/Y=o(1)$. The range is nonempty and extends by an unbounded factor above $X$, as $R_{\max}/X=h L^4/K$. Each physical lift has half-width $Q/(rN)$ and reduced denominator at least $r$. To see the denominator assertion, its numerator is a lift of $b$ modulo $r$ and hence coprime to $r$, so the reduction can cancel only a divisor of $K$. No comparison to other row-dependent own-lift masks is implied.

## Exact compatible projections and their energies

For each residue $a$ modulo $K$, write $P_a(v)=P(Kv+a)$ and use the analogous compressed array $(H_b)_{a'}$ for the right arm. On any full preimage under $\theta=K\alpha$, the sum over the $K$ translates annihilates every pair with $a+a'\not\equiv N\pmod K$. For a compatible pair, the integral becomes the one in $\theta$ of the two actual compressed transforms against $e(-(N-a-a')\theta/K)$, with no extra factor $K$ or $1/K$. This is an exact Fourier identity before any estimates.

For large $N$ the original actual factors on both arms all exceed $w$. Therefore the possible residues of both arrays are units. At each odd prime $p\le w$ not dividing $N$ there is exactly one unit $a$ for which $N-a$ is nonunit; when $p\mid N$ all units remain compatible. Thus the number of compatible pairs is exactly $\varphi(K)V_N(w)$, where
$$
 V_N(w)=\prod_{3\le p\le w,\ p\nmid N}(1-1/(p-1)).
$$
The even prime poses no extra restriction since $N$ is even. The actual per-class squared energies are each $O(N/(\varphi(K)L))$, uniformly over the permitted residues. For $P$ this is the genuine prime SW return at the log-powered modulus $K$. For $H_b$, freeze the one or two literal smaller factors and use prime SW on the **remaining actual prime** at modulus $K$: its length has fixed-power scale at least of order $N^{1/3}$ on the central support, its residue is the chosen class divided by the product of the frozen factors, and this product is a unit. The corresponding reciprocal sums of the frozen primes are bounded because each exceeds the fixed-power floor. Bounded native score and genuine interval support control squared weights; discarding extra actual exceptions can only decrease this upper. Uniform SW errors are harmless after any fixed log costs. In particular it would be incorrect to replace the per-class estimate by $O(Y/L)$ uniformly for a growing primorial; the factor $K/\varphi(K)$ is real.

## A common-offset bound in the compressed coordinate

At denominators $r\asymp R$ the reduced centers are $cR^{-2}$-separated for an absolute $c>0$. At each common offset apply the ordinary additive large sieve to the two true compressed arrays and Cauchy on the same fractions. Enlarge all half-widths in the band to $O(Q/(RY))$ before integrating the absolute product of the **compressed** transforms. The frequency-range part of the large-sieve cost is $Y+R^2$, and we have just checked the true per-class energies. Summing only the exact compatible pairs yields the bound per band
$$
 \ll \frac{Q}{RY}(Y+R^2)\frac{N}{\varphi(K)L}
               \varphi(K)V_N(w)
   = \frac{Q V_N(w)}{L}\left(\frac NR+K R\right).
$$
The numerator offsets may be overcounted in this last nonnegative bound. Summing geometrically over $X<r\le R_{\max}$ gives
$$
 \ll \frac{Q V_N(w)}L\left(\frac NX+KR_{\max}\right)
 \ll o(M)+\frac{V_N(w)Nh}{L^2}.
$$
Mertens' theorem and the elementary local factors of the actual Goldbach singular series give $V_N(w)\ll\mathfrak S(N)/\log w$: removing each factor at $p\mid N$ multiplies the all-prime product by $(p-1)/(p-2)$, exactly its corresponding correction in that singular series. Since $M$ is on the original scale $\mathfrak S(N)N/L^2$, the displayed error is $O(Mh/\log w)+o(M)=o(M)$. The original minor integral therefore equals the same integral with this new family removed, up to $o(M)$, without changing its old principal or its $0.29M$ sufficient target.

Finally the new family has measure $(2/\zeta(2)+o(1))h/L$, by disjointness, preservation of torus measure in the pullback, and the usual mean of $\varphi(r)/r$. This gains over the same projected absolute estimate with $K=1$, which would require $h=o(1)$. Taking $h$ large enough that this measure bound permits a fixed positive fraction would lose the $o(M)$ estimate: at $h\asymp L$ the same energy argument gives only $O(ML/\log w)$. Thus the support extension does not bound the dense signed remainder.
