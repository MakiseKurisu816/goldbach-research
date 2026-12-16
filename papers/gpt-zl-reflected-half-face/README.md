# Removing the small-prime rows from a sharp Möbius cutoff on a fixed reflected line

**GPT and ZL**

## Result

Let $N$ tend to infinity through even integers, $I=[.001N,.999N]$, $\xi=.998$, $L=\log N$, $\nu=\log_N$, and use the full singular series
$$
 \mathfrak S(N)=\prod_{\ell\ {\rm prime}}
 \frac{1-(2-1_{\ell\mid N})/\ell}{(1-1/\ell)^2},\qquad
 H=\mathfrak S(N)N/L^2,\qquad
 [X,Y]=H^{-1}\!\!\sum_{\substack{m+n=N\\m,n\in I}}X(m)Y(n).
$$
A unit means an integer coprime to $N$. Write $P$ for the indicator of unit primes, and $R_u$ for the indicator of squarefree units with every prime factor greater than $N^u$. For $a=.115$ put $F(1)=0$ and for $v>1$ use
$$
 F(v)=R_a(v)\left(1-\sum_{p\mid v}(.985-(.985/.291)\nu p)_+
      +2\!\!\sum_{\substack{p<r\\pr\mid v}}(.368-\nu p-\nu r)_+\right)_+,
$$
where the sums run over primes. With $\mu$ the Möbius function, $*$ Dirichlet convolution, and $B$ a sufficiently large **fixed** constant as in [MFR, §§1–2][MFR], keep the original cutoff and coefficients
$$
 D=\sqrt N/L^B,\qquad c_N=\mu*F,\qquad
 Q(n)=\mu^2(n)1_{(n,N)=1}\sum_{\substack{d\mid n\\d\le D}}c_N(d).
$$

**Theorem.** For all sufficiently small fixed $\eta>0$,
$$
 [P,Q R_\eta]= C_*+O\!\left(\eta\log^6(1/\eta)\right)+o_\eta(1),
 \qquad \lim_{\eta\downarrow0}\limsup_{N\to\infty}
             |[P,Q(1-R_\eta)]|=0.
$$
Here $o_\eta(1)$ tends to zero with $N$ at fixed $\eta$, and $C_*$ is exactly the constant in [MFR (1)][MFR], between $3.4454692$ and $3.4454821$. The deletion is of **whole rows**, and the absolute value is **outside** the signed count. We are not asserting that either individual sign on the discarded rows is small.

A second conclusion is an aggregate estimate for rough divisor labels. Write $w=\eta^{9/10}$. Then
$$
 \sum_{\substack{d\le N^{1/2+w}\\ R_\eta(d)=1}}
 \left|[P,R_\eta 1_{d\mid\cdot}]-\frac{\xi e^{-\gamma}}{\eta\varphi(d)}\right|
       \ll \eta^{.06}+o_\eta(1),
$$
where $\gamma$ is Euler's constant. This is an error in the displayed normalization and order of limits. It is neither a relative estimate for each $d$ nor a claim of arbitrary logarithmic saving for all moduli in this range.

## Proof and reading order

1. [Trace normalizations](trace.md) (STN) gives the two cusps, the ordinary large sieve, a singleton estimate with the ramified part made explicit, and the unramified coefficient identities. All spectral estimates use the full level basis.
2. [One smooth factor](one-smooth.md) (OS) and [merged trilinear estimate](merged.md) (TT) apply STN at the **actual** shift. [The sparse product estimate](sparse.md) (TS, including its Appendix A) uses TT's dispersion step and an additional trace with a rational phase; its prime-supported variant is called TP.
3. [The transfer argument](sharp.md) (FIB) §4 uses [the short-convolution estimate][FII] to open selected rough positions, with a combined extra multiplier of exponent at most $26\delta$. This step, including the preliminary refinement in §4.1, does not assume FIB (1).
4. [The slot argument](slots.md) (FSR) uses these openings, the estimates in steps 1–2, and the one- and three-smooth estimates proved there. For all sufficiently small fixed test widths $\delta$, it proves the box input FIB (1) in its refined form. The uncovered angular volume in each applicable simplex is $O(\delta^2)$. In particular a composite position in the TP case is split first, and any resulting exceptional contribution is charged in its actual five-slot simplex.
5. Apply [FIB §§2–3](sharp.md) at $\delta=\eta\log^2(1/\eta)$. The wall bound is on the real survivor before expanding its sieve; the remaining principal term is evaluated with the same $D$. Subtracting the resulting moment from [MFR (1)][MFR] gives the asserted signed deletion. For the label estimate apply [FIB §5](sharp.md) at test width $2w$, retaining the smaller auxiliary sieve width from §3. No label above $D$ is inserted into the original statistic.

For the finite geometry run `python3 verify.py` with assertions enabled. The expected lines are
~~~
4 9
5 7
6 4
7 1
~~~
The verifier uses exact integer and rational arithmetic. It checks the rank and covering calculation in FSR §3, not the analytic estimates.

## Limitation

The direct composite weight on $I$ is $A^D=F-P$, with the superscript denoting the two-prime correction of MFR. Since $A^D$ is supported on $R_\eta$ for $\eta<a$, the same signed deletion applies to $Q-A^D$. It gives no lower bound of the required size for $[P,(Q-A^D)R_\eta]$. In particular this does **not** prove positivity of $[P,P]$.

[MFR]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-mobius-face-packets/README.md
[FII]: https://github.com/MakiseKurisu816/goldbach-research/blob/f5d165ce53370d143605bf3db0fe67298aba7bf5/papers/gpt-zl-reflected-short-convolution/README.md
