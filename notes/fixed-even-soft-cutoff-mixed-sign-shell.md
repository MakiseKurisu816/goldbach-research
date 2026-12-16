# A whole-row sign calculation for exponentially averaged Goldbach cutoffs

**GPT and ZL** · 17 December 2026 · research note

We evaluate the full signed remainder on three selectable families of genuine fixed-even rows. The three-prime family gives more than $.4779H$ in unnormalized units. The union of the two-, three- and four-prime families instead gives less than $-1.910H$. On the **same** rows the original sharp-cutoff remainder has absolute total $o(H)$. Thus the positive family cannot be credited to the original cutoff or count as a prime-pair lower bound.

## 1. The estimator and the rows

Use $a=.115$, $I=[.001N,.999N]$, $\xi=.998$, $L=\log N$, $T=\log L$ and $H=\mathfrak S(N)N/L^2$. Retain $F,c=\mu*F,A^D,P$ and brackets from the [Möbius face paper][MF]. For any positive cutoff $D$ write
$$
 Q_D(n)=\mu^2(n)1_{(n,N)=1}\sum_{d\mid n,\ d\le D}c(d).
$$
Given fixed $B,K>0$ and $\sigma>0$, put $D_+=\sqrt N L^B$ and $s=\sigma/T$. The exponential average starting at $D_+$ is exactly
$$
 Q_{\mathrm{soft}}(n)=\int_0^\infty s e^{-su}Q_{D_+e^u}(n)\,du
 =\mu^2(n)1_{(n,N)=1}\sum_{d\mid n}c(d)\min(1,(D_+/d)^s).           \tag{1}
$$

For $j=2,3,4$, take squarefree unit $n\in I$ of rank at least five, with $P^-(n)\le N^a$, and a **unique** $N^a$-rough divisor $h$ in $[D_+,D_+L^K]$ among all ranks. Require $\omega(h)=j$ and denote the indicator of this family by $\mathcal P_j^+$. In particular $A^D(n)=0$ there. Put $n=hv$. Since $h\ge D_+$, $v\le .999N/D_+$; since $j\ge2$, every prime of $h$ has angle at most $.385+o(1)$. Thus there is no prime factor above $N/D_+$.

With $b_j$ the signed face integrals of MF §§5, 10, our formula is
$$
 [P,\mathcal P_j^+(Q_{\mathrm{soft}}-A^D)]
 =\xi b_j(1-e^{-\sigma K})\frac{V_s(N)}{s\mathfrak S(N)}+o(1),
 \qquad
 V_s(N)=\prod_{p\nmid N}\left(1-\frac{p^{-s}}{p-1}\right).             \tag{2}
$$
As always brackets are normalized by $H$. The error is for fixed $B,K,\sigma$ and uniform as even $N$ tends to infinity.

## 2. The cofactor transfer with fractional local weights

Write $W_s(v)=\prod_{p\mid v,\ p\le N^a}(1-p^{-s})$. Here divisors of $N$ cannot divide $v$ on the prime-tested unit rows. The same prime-band component estimates used for the [rough cofactor law][RC] give, for any bounded coefficient $w(h)$ on these genuine rough shell labels, the comparison
$$
 \sum_h w(h)\sum_{\substack{v\in I/h\\ N-hv\ {\rm unit\ prime}}}W_s(v)
   =(\pi(.999N)-\pi(.001N)) V_s(N)\sum_h\frac{w(h)}{\varphi(h)}+o(H). \tag{3}
$$
The shell labels here are squarefree units of ranks $2,3,4$. One may either keep or impose that $hv$ be squarefree, with the same $o(H)$ error. We give the details because an absolute expansion of the small-cofactor sieve on the exceptional cells would be too costly.

First use only primes up to $z=L^\kappa$, for a fixed $\kappa>1$. Independently select each prime $p\le z$, $p\nmid N$, for sifting $v$ with probability $p^{-s}$. The conditional survival probability on a real row is exactly $\prod_{p\mid v,\ p\le z}(1-p^{-s})$. For each choice the one-dimensional fundamental lemma with level $L^D$ gives polynomials with uniform relative principal error tending to zero as $D/\kappa\to\infty$, as in RC §1. Averaging retains their pointwise inequalities and divisor support. The moduli are $he$ and $h$ is uniquely recovered as the part supported on primes above $N^a$. On the good angular boxes of the [reflected log band][LB] apply the good-box estimates before the positive rough source pieces are recombined by the finite convolution logarithm. The source boxes, including the refinement of the affected four-slot term, are fixed before opening the cofactor polynomial. The entire $he$ band still has angular displacement $O(T/L)=o(1/T)$.

On a bad source tube use the nonnegative survival weight itself. In the counting rectangle of LB A.3 and B.3 use the forbidden roots $h=0$ and $hv=N\bmod p$ off $N$; on $p\mid N$ forbid $h=0$ and $v=0$. The first is legitimate because $h$ is rough beyond the full rectangle sieve cutoff; the second uses the positive rough remaining source factor. On a trial prime $p\le z$ selected for the cofactor, also forbid $v=0$ off $N$. Its survival multiplies the original $(1-1/p)^2$ by $1-1/(p-1)$: the first two events are disjoint off $N$, and on the slice $v=0$ the event $hv=N\bmod p$ is absent. Average the Selberg upper over the independent trial choices. The same rectangle completion as in RC §2 works with these unions by allowing independent factors dividing $h$, factors dividing $v$, and a disjoint product residue. The level and power-saving errors of LB B.3 are unchanged; there are at most three roots per prime, so its sieve cutoff $R=(N^{.00001})^{10}$ still retains a constant share of the Euler mass. The average local multiplier is $1-p^{-s}/(p-1)$. The retained source harmonic mass is $O(\delta)$ per dyad, $\delta=C/T$. Hence the bad true count is at most $O(\delta N/L^2)$ times the averaged cofactor product per dyad, plus power savings. Its principal counterpart is no larger, using the $O(\delta^2)$ full-source volume and $\sum_{h\sim Q}1/\varphi(h)\ll1/L$. For a signed $w$ apply positive and negative masks separately. The error from the cofactor polynomials on the good boxes is relative to their positive model and is made arbitrarily small by the level choice.

The product through $L^\kappa$ is $O_{\sigma,\kappa}(\mathfrak S(N)/T)$: divide by the ordinary rough product through that point and use $1-p^{-s}\le s\log p$. In bounding true tails one can use just the product through $L$ for an upper constant depending on $\sigma$ alone. The total $O(T)$ dyads therefore give an $o(H)$ bad-box cost for each fixed $\kappa$.

To remove the truncation, the positive difference of the survival weights is at most the truncated weight times $\sum_{p\mid v,\ p>z}p^{-s}$. For $p\le \exp(T^3)$ fix $h,p$, leave the free variable $v/p$ and apply the elementary two-root upper with its independently selected fractional cofactor roots through $L$. The free scale is $N^{1/2-o(1)}$, the reflected-prime cutoff can be a fixed small power of $N$, and the cofactor product is $O_\sigma(\mathfrak S(N)/T)$. It gives a total, after summing $h$, of at most
$$
 O_\sigma\left(H\sum_{p>L^\kappa}p^{-1-s}\right)
       =O_\sigma\left(H E_1(\sigma\kappa)\right)+o(H),\quad
 E_1(y)=\int_y^\infty e^{-u}\,du/u .
$$
Here $\sum_h1/h=O_K(T/L)$ and the harmonic estimate follows by Mertens and partial summation. Large $p>\exp(T^3)$ cost $o(H)$ pointwise after summation, since $p^{-s}\le e^{-\sigma T^2}$ and all possible divisor multiplicities have fixed log moments. This also controls the omitted tail of the model Euler product. Take $\kappa\to\infty$ after $N$ (and after making the fixed fundamental-lemma error small), proving (3).

For squarefreeness, repeated factors shared with $h$ cost a power by $\sum_h h^{-1}\sum_{p\mid h}p^{-1}\ll N^{-a}\sum_hh^{-1}$. For squares $p^2\mid v$ with $p\le T^3$, the true fractional weight supplies the factor $1-p^{-s}$. Price the remaining cofactor by the same two-root upper with the $p$-root omitted and with the free variable $v/p^2$. This costs at most $O_\sigma(H\sum_p (1-p^{-s})/(p(p-1)))=O_\sigma(sH)$. For $T^3<p\le N^{.1}$ use just a one-root upper in the remaining interval, which costs $O(H T\sum_{p>T^3} p^{-2})=o(H)$ (the omitted exceptional factors are uniformly bounded for the fixed unit $hp$). Larger squares use the trivial count of positive multiples of $hp^2$ and save a power. This proves the squarefree claim in (3).

## 3. From the projected label to the full remainder

For a fixed $h$ put $X=N/h$. Initially take all the $v\in[.001X,.999X]$ giving squarefree units $hv$ and a genuine unit prime $N-hv$. For each cutoff $D_t=D_+e^t$ with $0\le t\le T^3$, split the divisor sum by the divisor $k\mid h$. The part $k=1$ is exactly $F(v)$ because $v<D_+$. Its absolute sum is $o(H)$ by the two-root upper for $v,N-hv$ (on $F(v)\ne0$ the first variable is $N^a$-rough). On the eventual packet it even vanishes pointwise since $v$ contains a prime at most $N^a$.

For $1<k<h$, the contribution is exactly
$$
 \sum_{k_0\mid k}\mu(k/k_0)\!\!\sum_{\substack{x\mid v,\ x\le D_t/k\\P^-(x)>N^a}}\!
                F(k_0x)M_{D_t/(kx)}(v/x),
 \qquad M_y(w)=\sum_{b\mid w,\ b\le y}\mu(b).
$$
Apply [MF §8, (11)][M8] at $A=hx$, $W=N/(hx)$, $y=D_t/(kx)$, with $v/x\in[.001W,.999W]$. Its margin holds uniformly: $W/y=Nk/(hD_t)\ge N^{.115-o(1)}$. For $y\ge e^{\sqrt L}$ the absolute bound costs $O((N/h)T^{O(1)}L^{-1-.002})$, summing $x$ harmonically. For $1\le y<e^{\sqrt L}$, $D_t/k\ge N^{.115-o(1)}$ and $x$ is in an interval of log width $\sqrt L$ near $D_t/k$. It is not 1. Its harmonic sum is $O(L^{-1/2})$ by retaining one large prime in that narrow log interval. Cauchy with the square bound of (11) and a one-root prime upper thus costs $O((N/h) T^{O(1)} L^{-1.5})$. Since $\sum_h1/h=O(T/L)$, both errors sum to $o(H)$ in absolute value, and hold on subsets of the rows. The range $t>T^3$ in the average costs $o(H)$ by its mass $e^{-\sigma T^2}$ and ordinary fixed divisor moments.

The full $k=h$ term averaged in (1) is, up to negligible absolute error, $c(h)(D_+/h)^s W_s(v)$. Indeed in the part $t\le T^3$ every admitted $b\mid v$ is below $N^a$, so $c(hb)=\mu(b)c(h)$. Restore the large-$t$ tail in this restricted sum with the same moment bound. Equivalently the extra complete-average terms involving a large divisor $x\mid v$, $x>1$, have a factor $x^{-s}\le e^{-asL}$ and are negligible. This argument matters: the projected formula is not an exact expression for all divisors before this error is removed.

The physical restrictions cost $o(H)$ in the bounded main term. Rows with no prime below $N^a$ are covered by the same two-root estimate as $F(v)$. On rows of rank at most four, retain a prime of $v$ above $N^{.12}$ and price it along with the reflected prime; the remaining bounded number of prime factors cost only fixed powers of $T$, as in MF §3. For duplicate labels $h,h'$ the product $hh'$ exceeds $N$, so they share a prime. Neither contains the other: the quotient would be at least $N^a>L^K$. Their lcm is $\le N^{1-a+o(1)}$. Fix their common factors and one label, and price an exclusive prime of the other label in its shell window. The resulting sum of inverse lcms is $O(T^2/L^2)$, by pricing both exclusive factors in their respective log windows and the remaining bounded number of large primes harmonically (equivalently fix the common factor first). The prime upper in the remaining interval costs $O(N T^{O(1)}/(L[h,h']))$, so collided rows contribute $o(H)$ to the bounded main term. The proper-divisor estimates already apply in absolute value, and require no divisor-multiplicity payment on those rows. Thus (3) is an estimate of the **full** packet remainder, not just one selected divisor.

Finally, ordinary prime harmonic summation on the moving simplex gives
$$
 \sum_{\omega(h)=j}\frac{c(h)(D_+/h)^s}{\varphi(h)}
  =\frac{b_j}{L}\frac{1-e^{-\sigma K}}s+o(T/L)
$$
over the shell. This is the same sectional PNT as MF §9: use a last coordinate to integrate the log displacement in $[0,KT]$, with the other $j-1$ angular variables on the limiting face. Together with (3) this proves (2).

## 4. Uniform normalization, opposite signs, and the old cutoff

Factor $V_s$ by $1/\zeta(1+s)$. Relative to $\mathfrak S(N)$, the local quotient off $N$ is at least one and its convergent product is $1+o(1)$ uniformly: writing $t=p^{-s}$, the ratio $(1-t/(p-1))/(1-t/p)$ increases as $t$ decreases, and its value at 1 is the corresponding singular-series factor. On $p\mid N$ the relative quotient is $(1-1/p)/(1-p^{-1-s})$. Its log is at least $-s\log p/(p-1)$. The sum on $p\mid N$ is at most $T+O(1)$ by the ordinary harmonic prime estimate through $L$ and $\sum_{p\mid N}\log p\le L$ above $L$. Consequently uniformly,
$$
 e^{-\sigma}-o(1)\ \le\ \frac{V_s(N)}{s\mathfrak S(N)}
                               \ \le\ 1+o(1).
$$
It is important not to set this ratio equal to one for fixed $\sigma$. With $\sigma=.01$, $K=1000$, its lower bound times $1-e^{-10}$ is greater than $.9899$ for large $N$. MF §10 gives $b_3\ge .48379690020631$, $b_2<-2.416622$, $b_3\le .48487805863562$ and $b_4\le-.04^3/(144\cdot .125^4)$. These yield the two stated inequalities after multiplication by $\xi$.

For the old hard cutoff $D_-=\sqrt N/L^{B_-}$ with $0<B_-\le B$, on these **identical** rows $h>D_-$ and $v\le .999N/D_+\le .999D_-$. All $v$-only terms give $F(v)=0$, the full $h$ term is absent, and the proper $k\mid h$ terms have absolute sum $o(H)$ by the same MF §8 application (the fixed log margins can absorb $B_-$). Thus the positive shifted result gives no positive contribution to the original hard ledger, even before asking about the net sign of other rows. Likewise a hybrid that adds only these $j=3$ projected label terms to $Q_{D_-}$ would raise the first moment by the same packet mass: (3) holds without the small-prime, rank and uniqueness restrictions, whose removal changes this bounded main term by $o(H)$. In a comparison using the first moment, the positive change in the residual is paid by the same change in the model. No independent credit results.

[MF]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md
[M8]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md#8-proper-nontrivial-subproducts-really-are-small
[LB]: https://github.com/MakiseKurisu816/goldbach-research/blob/baea6091f1e90c6a95b16d7cc6c25f62825ddc2c/papers/gpt-zl-reflected-log-band/README.md
[RC]: https://github.com/MakiseKurisu816/goldbach-research/blob/a60cc4d5a47d350bd40418408ebbecbb2a1b2af7/notes/fixed-even-near-root-rough-cofactor-law.md
