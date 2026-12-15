# A direct composite-only criterion with a two-sided positive receipt

This combines the [positive arithmetic receipt](balanced-triple-positive-prime-or-weighted-semiprime.md) with a marked half-divisor weight. The statistic tested below consists entirely of **composite–composite pairs**, and its threshold incorporates the proved positive arithmetic receipt once on each orientation. We do not prove that the statistic exceeds this threshold.

We use the directed half-line bracket, $`g=[P,P]`$, $`A=U_1`$ and $`E=A-P`$ of the [bilateral note](../papers/gpt-zl-bilateral-linear-correlation/paper.md). The compact transfer and tails below use the [one-seventh preprint](../papers/gpt-zl-one-seventh-divisor-window/paper.md), specifically its underlying short-divisor BV and absolute-tail estimates, not any conjectured sign of its final statistic.

## The unmarked half-wall correction

Put $`f(t)=2\min(t,1/2-t)`$ for $`0\le t\le1/2`$, zero elsewhere. For squarefree profiles define
$$
 M_e(\mathbf t)= \sum_{I}(-1)^{|I|}
                     F_e\!\left(\sum_{i\in I}t_i\right)
                     \sum_{i\in I} f(t_i),
$$
where $`F_e`$ is the smooth unit ramp in the one-seventh paper, equal to one through $`1/2-2e`$ and zero from $`1/2-e`$ on. On positive arguments only its restriction to $`[0,\infty)`$ is used. At a sharp half-wall, rank two has $`M_0=-f_2`$, where $`f_2`$ is the weighted semiprime test of the positive receipt. On rank three, complementary subsets give $`M_0=0`$ on nonbalanced triples and $`M_0=-h_B`$ on balanced triples. Indeed when the largest angle exceeds half, the other slots are both below half and their pair is also below half, so the linear marked factors cancel. In the balanced case only singleton terms survive, and their sum is $`h_B=\min(4t_1,1)`$ by the piecewise linear definition of $`f`$. Rank one has zero weight.

For any fixed compact opposite source $`Y`$, including $`P`$, the two required calibrations, in either orientation, are
$$
  \lim_{e\downarrow0}\lim_{\xi\downarrow0}\limsup_{N\to\infty}
                |[Y,M_e]_\xi|=0,\qquad
 \lim_{e\downarrow0}\lim_{\xi\downarrow0}|d_\xi(M_e)|=0 .
$$
Here $`\xi`$ is the roughness cutoff in the one-seventh bracket; all comparisons are between fixed-target quantities, with errors uniform for sufficiently large $`N`$ after the other parameters are fixed. To verify this extension, group by the exposed divisor $`d`$; its marked factor is $`\sum_{p\mid d}f(t_p)`$, bounded by $`2\sum_{p\mid d}t_p\le1`$ on the support. At fixed $`e,\xi`$, switch to log-base-$`N`$ angles on the rough rows, where all multiplicities are bounded. The moduli in the short-distribution proof of W7 §8.1 stay below $`N^{1/2-e/2}`$ after the fundamental lemma factor is inserted, for sufficiently small $`\xi`$. Apply ordinary prime BV if the opposite source is prime and ordinary compact product BV otherwise. The opposite fixed compact floor exceeds $`\xi`$, so the same local sieve densities apply. The principal term is the angular product, with negligible fundamental-lemma error in the iterated limit. Its angular marked coefficient can be computed without a sign assumption: the selected mark supplies $`-f(t)dt/t`$, the signed complementary divisor law has cumulative $`\varrho(u/\xi)`$ including its atom at zero, and the unsigned last bucket of size at least half has Buchstab density $`(e^{-\gamma}+o(1))/\xi`$. Integration by parts in the signed bucket and $`\int\varrho=e^\gamma`$ give the limiting value $`\int f(t)F_e'(t)\,dt/t=O(e)`$.

We record why these calibrations can be used after cutting to compact functions. On ranks at least four use the W7 §9 proof with one marked slot: at frequency $`v`$ every unmarked slot contributes $`1-e^{ivt}`$, and the missing marked factor has magnitude $`f(t)\le2t`$. Thus its exposed-slot majorant can be replaced by $`\min(2,2|v|x)+4x`$ instead of the majorant for an unattenuated omitted mark. The rest of the proof uses the same factorial rank tail and $`O_e(\sqrt\delta)`$ face estimate. Opposite a fixed compact source, use the actual roughness of that source in the second root of the upper sieve, in place of primality, shortening its cap if needed. The constants may depend on that source, which is why the two sides are cut in order below.

For the two low ranks, the sharp value can be substituted after the smoothing limit. At rank two the difference is bounded by $`O(e)`$ in a strip near half. At rank three, away from the least-angle face, the difference lives in finitely many strips of width $`O(e)`$. If the smallest angle $`x`$ is small, pair a subset with its translate by $`x`$; the only active strips involve one of the two large angles, which are bounded away from zero in those strips. The cutoff difference has bounded variation and support of width $`O(e)`$, so the integral in the other free angle is $`O(\min(x,e)+ex)`$ using the translation bound and $`f(x)\ll x`$. Integrating against $`dx/x`$ gives $`O(e(1+\log(1/e)))`$. For the actual prime or compact opposite source, the same angular bound follows by using the product-BV short upper sieve for the bounded rank-two and rank-three source, at fixed $`\xi`$ first. This also justifies the small-face cutoff for the sharp low-rank terms. Thus the substitution in either low rank is not an unproved uniform assumption at the half-wall.

## Composite-only inequality and the correct placement of the receipt

For any fixed accuracy choose compact weights $`U_1,U_2`$ by removing rank three from $`M_e`$ and then making the rank and face cuts above. Since $`M_e`$ is zero on primes, both weights are composite-only. Choose $`U_1`$ first, using the prime calibration and the reference mass. With that compact source fixed, choose $`U_2`$ so that its calibration against $`U_1`$ also holds. In particular,
$$
 \begin{gathered}
 d(U_i)=H_0+O(\epsilon),\qquad
 [U_1,P]=[h_B,P]+O(\epsilon)+o(1),\quad
 [P,U_2]=[P,h_B]+O(\epsilon)+o(1),\\
 [U_1,U_2]=[U_1,h_B]+O(\epsilon)+o(1),\qquad H_0=d(h_B).
 \end{gathered}
$$
This is an ordered choice of two fixed tests, not a claim of a simultaneous uncut bilinear asymptotic. Compact linear transfer gives $`[U_1,E]=2H_0-[h_B,P]+O(\epsilon)+o(1)`$ and its reverse with $`U_2`$. Put
$$
 \mathcal J=[E+U_1,E+U_2]-[U_1,h_B]-[f_2,h_B]-[h_B,f_2].
$$
Every summand in this displayed statistic is composite-only. Expanding and using the **single** calibration of $`[U_1,U_2]`$ gives
$$
 \mathcal J
    =g+4H_0
       -\{[P,h_B]+[f_2,h_B]\}
       -\{[h_B,P]+[h_B,f_2]\}
       +O(\epsilon)+o(1).
$$
The same arithmetic receipt was proved for each **orientation separately**. Each brace has lower bound $`1.5\cdot10^{-7}`$; the two $`f_2`$ terms were explicitly subtracted in the statistic to put them into those braces. No unweighted prime term or independent model has been counted twice.

## Directed constant

On balanced triples the smallest angle $`x`$ gives density
$`-\log(1-2x)/(x(1-x))`$ up to $`x=1/4`$ and
$`\log((1-2x)/x)/(x(1-x))`$ from there to $`1/3`$. Since $`h_B=\min(4x,1)`$,
$$
 H_0=\int_0^{1/4}\frac{4\log(1/(1-2x))}{1-x}\,dx
        +\int_{1/4}^{1/3}\frac{\log((1-2x)/x)}{x(1-x)}\,dx .
$$
A directed enclosure is $`.5192439967<H_0<.5192439972`$. The following integer midpoint calculation gives the central numerical value; the error in each logarithm is less than $`10^{-15}`$ (positive atanh series at argument at most $`1/3`$ and the displayed fixed-point rounding). Each integrand has $`|f''|<1000`$ on its own segment, by differentiating the displayed rational and logarithmic factors. The total midpoint integration error is less than $`1.6\cdot10^{-10}`$ by $`\sup|f''|(b-a)^3/(24n^2)`$ per segment.
~~~python
n,S=65536,10**20
def log_low(p,q):
    v=S*(p-q)//(p+q)
    z=v*v//S
    total=0
    for j in range(1,32,2):
        total+=v//j
        v=v*z//S
    return 2*total
a=b=0
for i in range(n):
    w=2*i+1
    D=8*n
    a+=4*D*log_low(D,D-2*w)//(D-w)
    x=6*n+w
    T=24*n
    b+=T*T*log_low(T-2*x,x)//(x*(T-x))
J=a//(4*n)+b//(12*n)
assert J==51924399694679594068
~~~

Since $`4H_0-3\cdot10^{-7}<2.07697569`$, after choosing the calibration errors small enough a genuinely uniform bound $`\mathcal J>2.07697570`$ for these tests would prove $`g>0`$ with a fixed margin on all sufficiently large even targets. This threshold is for the displayed composite statistic alone; it is not comparable numerically with the thresholds for different clipped or rank-four-deleted tests. The missing step remains precisely a valid uniform lower bound on $`\mathcal J`$, not any of the positive receipts already used in its threshold.

## Improved direct threshold from the expanded receipt

The [expanded sieve and layer-integral receipt](balanced-triple-positive-prime-or-weighted-semiprime.md#expanded-boxes-and-a-layer-integral-00000129) raises the lower bound on **each** brace in the same exact identity to `0.0000129`. It replaces the earlier receipt, rather than adding to it. No change to the statistic or to either compact calibration is required. Thus the safe sufficient threshold for the same `J` is **2.07695020** with a fixed margin: the upper enclosure above yields `4H_0 - 2(0.0000129) < 2.07695019`, and the compact comparison errors may be chosen below the remaining gap. This is an arithmetic lowering of the sufficient threshold, not a lower bound on the statistic itself.
