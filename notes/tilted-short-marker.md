# The complete small part on the short-marker branch

We extend the [inverse-curve argument](inverse-rough-labels.md) (IR) to the entire cofactor of [ROG](regular-outer-gate.md). The saving here uses a **single** choice of the small part entering f. Its tilted second moment differs from the two-assignment moment on the [giant wall](tilted-giant-wall.md) (TGW).

## 1. Domain and claim

Use ROG (2), including $C=.168,\ \nu=\log_N$, full c polynomial and the bin phases. In particular
\[
  L=\log N,\ H=\mathfrak S(N)N/(2L^2),\quad B=\sqrt N/L^A,\quad A\ge10^6,\qquad
  \sigma=\eta^{.9995},\quad \kappa=\eta^{.99949},\quad Y=N^\sigma,
\]
\[
  a=\log^2(1/\eta),\quad K=2\lceil4\log(1/\eta)/\log\log(1/\eta)\rceil,
       \quad g=\eta^{.20},\quad W=N^g,\quad \zeta=ga.
\]
The original m column consists of ordered triples on $N/2<m\le N-N/L^8$, with largest prime exponent below $.5-25/224$. Take the order-24 Y-rough opening on each of its three original blocks, with all coefficients and log ratios as in [TW](trimmed-switch-wall.md). Keep the modulus-prime r **prime throughout**. Write $t_1\ge t_2\ge t_3$ for the largest free m exponents, padding by zero as needed. We estimate precisely the part
\[
                          t_2+t_3\le.5+100\kappa.                    \tag{1}
\]
The kernel on this part is
\[
 -\frac{\mu(f)\mu(c)}H\left(1_{rfc\mid N-m}
            -\frac{1_{(m,rfc)=1}}{\varphi(rfc)}\right),
 \quad B/Y^a<rf\le B,\quad \nu f\le.168,\quad P^- f>Y,\quad \neg\Xi(f),
 \quad (rfc,N)=1 .                                                   \tag{2}
\]
Here $\Xi$ is the original pair test of ROG and c ranges over all squarefree Y-smooth integers with the even band caps $K+2j$ of ROG. We allow the earlier removal of either or both [NG (1)](complete-short-single-high.md) original m masks when $\nu f\le1000\kappa$. There is no remaining cut $rfc>B$, and no restoration of such moduli in this argument.

With N even going to infinity first and then $\eta\downarrow0$, the normalized signed contribution of (1) is
\[
                     O_{\rm ls}(\eta^{.064}).                        \tag{3}
\]
This does not use a separate estimate on (1) for the complementary opened branch. All assignments are made within (1).

## 2. The labels and the separated test at long f

Use the full prime-list test of [SM §1](short-prime-marker.md) for all of (1). Here is why its additional lower cut on $t_1+t_2$ is unnecessary. That cut is used in SM to **exclude** the range already settled in the earlier version of the argument. Its §§2–3 use only the upper cut on $t_2+t_3$. The signed exclusion SM (2) itself applies to every configuration satisfying (1), by the proof of [UH §3](under-half-slot-deletion.md): after finding a prime subset of exponent $.5+d$ and a subcollection of exponent l with
\[
         \min(d,.112-d,l-2d,25/32-d-3l)\ge100\kappa,
\]
use TPR on the first such witness in a fixed order. The modulus has exponent $.5+o(\kappa)$, the split of each $q=rfc$ is unique, and the required bound is absolute over q. These are m-only choices; no conditioning on the outlying modulus has been imposed. With the optional earlier masks, use two disjoint f intervals in such tests. As in UH the prime list of a Y-rough integer has bounded length at fixed $\eta$, and one free prime gives the short coefficient SW condition with auxiliary coprimality. Coincidences, log meshes, ordinary endpoint errors and the discarded $(m,N)>1$ terms on the original or coprime-principal lines cost $o_\eta(1)$ by the same estimates since the modulus is still below $N^{.51}$ and has one split. We use $o_\eta(1)$ for a quantity tending to zero with N at fixed parameters.

Use SM §2 with the crossing threshold .195 instead of .20. Indeed $2(.195)>.389$ still ensures at most one large atom in each original block. The upper bound for the smaller excess in the crossing rule becomes $.0975+\kappa$ and $d+3y\le .6825+\kappa$, so its proof is unchanged. For clarity, when a subset is within $200\kappa$ of a half and the small atoms through $N^{.001}$ total more than $10^4\kappa$, moving a first group of size $1000\kappa$ to $.001+1000\kappa$ contradicts the gap rule. Otherwise a crossing path, reserving that group, must straddle a half by a step of size $\le.195$ both with and without the reserved group, contradicting the two midpoint conditions. The path starts at or below $.5+100\kappa$ because after excluding a largest atom the other two above .195, if present, have sum at most $t_2+t_3$. This proves the small-part bound used below and gives the required label by the path without the reserved group.

Retain **one** eligible label h by a deterministic order. Put $S=h\prod_i b_i$, where $b_i$ are the complete parts of the elementary m slots through $N^{.001}$. On the remaining configurations
\[
          m=S M,\quad P^-M>N^{.001},\quad
          .49\le\nu S\le .5976,\qquad
       \sum_{h,(b_i)}\frac1S\ll_{\rm ls}\kappa(\kappa/\sigma)^{144}.
                                                                      \tag{4}
\]
Indeed $h$ uses only larger primes and $\nu h$ is either $.5+O(10^4\kappa)$ or $.5+\nu p/2+O(10^4\kappa)$ at a distinguished $p\mid h,\ \nu p\le.195$. Its total reciprocal cost is $O_{\rm ls}(\kappa)$ by summing the marked prime last, or any one prime in the unmarked case. Also $\nu\prod b_i\le10^4\kappa$. The multiplicities in this upper estimate are those of IR §1: at most 1000 remaining prime factors have boundedly many assignments to the 144 indexed slots, and every $b_i$ costs $O_{\rm ls}(\kappa/\sigma)$ by the Euler product. There is no dependence on a number of mesh boxes in (4).

Before discarding signs take out the part
\[
                            \nu S>.505,\qquad \nu f>.098.            \tag{5}
\]
Use [ADL (1)](all-difference-lift.md) with short m group M and short modulus slot f, other modulus slot rc. The exponents $u=\nu M,\ x=\nu f$ obey
\[
 .4023<u<.495,\quad .098<x\le.168,\quad u+x>.5003.
\]
For $x\le1/6$, $E(u,x)=\max(x-.25,u+1.5x-.75)<-.0049$; for $x\ge1/6$, $E(u,x)=\max(2.5x-.5,u+3x-1)<-.0009$. The estimates have fixed slack even allowing the harmless $o_\eta(1)$ changes on dyads. The total modulus exponent is $.5+o(\kappa)$. Here f is a whole coefficient carrying $\mu(f)$ and $\neg\Xi(f)$, with no comparison to any individual prime of m. The other factor rc has one split. Freeze $rf$ on its own mesh, and freeze all cuts on the ordered m prime lists (including the deterministic label and the test on S) by the same argument as UH §3. At a changing comparison the end region of a variable prime has reciprocal cost $O_\eta(L^{-T}+Y^{-1})$ for relative mesh width $L^{-T}$; nonvariable comparisons are decided exactly. In particular the upper support in M and its assignment are not arbitrary arithmetic phases on this sequence. After freezing, fix all but one constituent prime in M and apply prime Siegel–Walfisz and partial summation to check the grouped condition. The large-modulus case is trivial by the grouped count, with bounded multiplicity at fixed parameters. The other group needs no such condition. The mesh errors can be charged before counting boxes as in ROG §3 and TW §2. Thus (5) contributes $o_\eta(1)$.

On the survivors the full f interval is now
\[
    0\le\nu f\le C_S,\qquad
    C_S=\begin{cases}.098&\nu S>.505,\\ .168&\nu S\le.505,\end{cases}
    \qquad\qquad 1.5\,\nu S+C_S\le.9944 .                            \tag{6}
\]
The test $\neg\Xi(f)$ is still present. If an optional removal on $\nu f\le1000\kappa$ has been made, perform the preceding disjoint tests first. On the survivors alone, the small missing piece can be restored at the absolute price in §3. This concerns a **previously removed portion of (1)**, not an additional restoration of low q.

## 3. True inverse count and the status of the c polynomial

First the principal kernel after c summation is $1_{(m,rf)=1}\bar U/\varphi(rf)$ with $\bar U\ll\mathfrak S(N)/(\sigma L)$, by IR (3). For the absolute price of $\nu f\le1000\kappa$, use $\sum_f1/f\ll_{\rm ls}\kappa/\sigma$ and $\sum_r1/r\ll_{\rm ls}a\sigma$ at fixed f. The number of possible M is $\ll N/(SL)$ by its roughness and length. Thus the principal for that restricted part is $\ll_{\rm ls} a(\kappa/\sigma)$ in units $H/S$, even after forgetting its m-only cuts. On the full surviving interval use the sign. The unit indicator in the numerator can be dropped in this evaluation: $m,rf$ are both Y-rough so the harmonic loss for $rf$ sharing a prime with a fixed m is $O_\eta(L^{O(1)}/Y)$, as for primes of N. The totients may likewise be replaced by their arguments. The signed reciprocal sum on f is then exactly the scalar estimated in ROG §2 with $\delta$ replaced by $a\sigma$ and the endpoint $C_S$ instead of $a_i$. Both endpoints are bounded away from zero; the proof uses that fact only for the unit atom. Its absolute limsup is $O(a\sigma^2/g^2)$. After summing (4) and including the factor $1/\sigma$, the normalized price of this full principal is
\[
                    \ll_{\rm ls} \kappa(\kappa/\sigma)^{144}
                                           a\sigma/g^2 .             \tag{7}
\]

For the true side, write $n=rfz,\ M=(N-frz)/S$. At fixed f cover the prime r interval by $O(1+a\sigma L)$ dyads $R<r\le2R$ with $R\ge B/(2fY^a)$, preserving $(S,Nf)=1,\ (f,N)=1$ on actual rows. The congruence is
\[
                      rz\equiv N\bar f\pmod S .
\]
We need also the corresponding estimate when f is replaced by an additional product, with general parameters as follows. Take $A$ coprime to SN (in this local notation A is not the log exponent in B), with $P^-A>Y$, and use the positive upper rectangle
\[
 R<r\le2R,\qquad 1\le z\le N/(AR),\qquad
 rz\equiv N\bar A\pmod S,\qquad M=(N-Arz)/S .
\]
In all uses $N^{.33}\le R\le N^{.501}$, $N^{.49}\le N/(AR)\le N^{.502}$ and
\[
                   1.5\,\nu S+\nu A\le.9945 .                      \tag{8}
\]
Require r prime, $P^-M>N^{.001}$ on the actual line, and sieve z either with the full c polynomial of (2), or by true roughness at cutoff $N^\beta$, $\beta=\sigma$ or g. For an upper estimate of the latter two actual indicators, omit the hit test on z at primes dividing N. Primes dividing SA are omitted from the auxiliary sieves as in IR; they are above Y and cost only $1+o_\eta(1)$. On $M,r$ require only roughness through $N^{10^{-5}}$ at all remaining primes. This gives the upper bound
\[
                    \ll \frac{\mathfrak S(N)N}{S A\,\beta L^3}       \tag{9}
\]
using $\beta=\sigma$ for the full c polynomial. Replacing that polynomial on actual rows by $1_{P^-z>Y}$ costs (9) times $O(\exp(-K\log K/2))$. The latter replacement uses the original Y-roughness of m, which forbids any hit on z at $p\mid N,\ p\le Y$.

Here are the uniform details of (9) and of the replacement. At $p\le N^\beta$ not dividing SAN the first test hits $z=0$ and the second hits $r=0$ **or** $rz=N\bar A\bmod p$. The intersection is exactly $(0,0)$, and the survival is $(p-1)(p-2)/p^2$. At $p\mid N$ below the cutoff, r and M both nonzero force r and z both nonzero and the survival is $(p-1)^2/p^2$. Above that cutoff up to $N^{10^{-5}}$ the joint r,M survival is $(p-1)^2/p^2$ in either case when $p\nmid SA$. This gives the full-product scale of (9), including 2. Use the same factorial comparison as IR §§3–4, with even orders $8+2j$ for the joint r,M hits and $K+2j$ for the z hits. To bound the replacement error use one forced band of z hits at its first omitted degree and all other uppers. In the complete model the common hits have weight $p^{-2}$ and distinct primes are independent, so the joint factorial majorants in IR apply also with that obligatory error; summing the choice of band costs $O(\exp(-K\log K/2))$ relative to full survival. The full c polynomial is thus retained or **paid for**, not silently replaced by an absolute sum of its coefficients.

A sieve monomial uses a squarefree combined support D of exponent at most $20\cdot10^{-5}+(2K+6)\beta<.0004$ eventually, coprime to S. The elementary inverse-rectangle count IR (6) applies in every residue pair modulo D. Its two nonzero frequencies cost $S^{1/2+o(1)}$, and its Ramanujan axes and endpoint terms cost $O(N^{.013+o(1)})$, using $\min\nu S\ge.49$. Summing $D^2 3^{\omega(D)}$ over $D\le N^{.0004}$ gives at most $N^{.0012+o(1)}$. The resulting exponent is at most $\nu S/2+.0013$ for fixed parameters and large N, absorbed per rectangle in view of (8). The power room absorbs the factorial constants for fixed $\eta$. This proves (9) also with the reduced rectangle lengths, not relying on a fixed near-half length for r. No sharp boundary of an inverse curve has to be approximated since only upper bounds use the larger rectangles.

In particular the true price of an omitted earlier mask with $\nu f\le1000\kappa$ is bounded as for its principal above. For all f the absolute replacement error after (4), using $\sum_f1/f\ll 1/\sigma$, is
\[
   \ll_{\rm ls}\kappa(\kappa/\sigma)^{144}(a/\sigma)
                          \exp(-K\log K/2) .
\]
Before regrouping we also discard n with a repeated prime above Y at negligible cost by the divisor bound, since the original $m,n$ are both positive. Thus we can work on actual squarefree rows with the full f interval (6), exact roughness, and no earlier payment mask within the retained sum.

## 4. Preserving all assignments to f

Put $b=\prod_{p\mid n,\ Y<p\le W}p$. It is the whole indicated part; r is prime above $N^{.33}$. If $b>N^\zeta$, the part in f or in z has exponent above $\zeta/2$. For the first case use (9) with $A=f$ and tilt that component of f by the exponent $1/(gL)$ with penalty $e^{-a/2}$. For the other case require a divisor $t\mid z$ of exponent in $(\zeta/2,\zeta/2+g]$, made from those primes, and use (9) with $A=ft$ on the quotient. The harmonic t cost contains the same penalty, and the remaining Euler products cost a fixed power of $1/\sigma$ since each tilted prime numerator is $\le e$. In both cases (8) holds since $\zeta+g=o(1)$; also $N/(AR)$ is between $N^{.49}$ and $N^{.502}$ because $\nu(fR)=.5+O(a\sigma+\log L/L)$. These absolute prices are rapid.

For $b\le N^\zeta$, write $f=jk$ with $P^-j>W$ and $k\mid b$. Pay separately those terms with $\nu j>C_S-\zeta$. The original f then satisfies $C_S-\zeta<\nu f\le C_S$. Its reciprocal cost is $O_{\rm ls}(\zeta/\sigma)$ by dyadic rough counting in an interval bounded away from exponent zero. Use (9) with $A=f$ on this absolute subcollection, paying
\[
                  O_{\rm ls}\big(\kappa(\kappa/\sigma)^{144}
                                            a\zeta/\sigma\big).       \tag{10}
\]
Only the two fixed values $C_S$ occur here; there is no angular grid loss.

Henceforth $0\le\nu j\le C_S-\zeta$. On each actual squarefree row, at fixed m tuple, prime r and choice of j, write
\[
               n=rjb z',\qquad P^-z'>W.
\]
Every $k\mid b$ is then available with $\nu(jk)\le C_S$. The original $\neg\Xi(f)$ equals $\neg\mathcal P_{\eta^{.19}}^{>g}(j)$ by ROG (4), uniformly in k. The prime r is not absorbed into j. All unit conditions hold on the actual rows, and every divisor occurrence still has its own j. Thus the k weight, after taking out $-\mu(j)$, is exactly
\[
 \begin{split}
       A_u(b)-A_{u-a}(b),\qquad
       u=\log_Y(B/(rj)),\qquad
       A_t(b)=\sum_{\substack{k\mid b\\ \log_Y k\le t}}\mu(k).
 \end{split}                                                        \tag{11}
\]
In particular $A_t=0$ for $t<0$ and the lower edge is open. All preliminary m cuts, and $C_S$, are independent of k. A nonzero term has $0\le u\le U=(\zeta+a\sigma)/\sigma$. Take absolute values only after (11).

## 5. The reciprocal estimate for one assignment

For $0\le t\le U$, uniformly in the first limit,
\[
    \sum_{\substack{b\ {\rm squarefree}\\p\mid b\Rightarrow Y<p\le W}}
             \frac{|A_t(b)|}{b}
        \ll_{\rm ls} U^{13/12}(1+t)^{-1/6}.                         \tag{12}
\]
The difference from TGW §5 is the absence of the factor $2^{\omega(k)}$ in (11). Enlarge the nonnegative b sum to the full squarefree product through $Y^U$ above Y. Take $w=2/3$. By Cauchy the square is at most
\[
       \left(\sum_b\frac{w^{-\omega(b)}}b\right)
       \left(\sum_b\frac{w^{\omega(b)}}b |A_t(b)|^2\right).
\]
The first factor is $O_{\rm ls}(U^{1/w})$ and the product normalizing the second is $O_{\rm ls}(U^w)$. In the latter probability space a prime is selected independently with probability $w/(p+w)$. The limiting mean square is
\[
                       \int_{[0,t]} C_{-w}(t-x)^2\,d\mathcal B_w(x),
\]
where
\[
 \mathcal B_y=\delta_0+
          \sum_{i\ge1}\frac{y^i}{i!}(1_{x>1}\,dx/x)^{*i},
               \qquad C_y(t)=\mathcal B_y([0,t]).
\]
Indeed the two tested divisors have common part parameter w and two exclusive parts with parameter $-w$. As in TGW §5, this uses the reciprocal prime theorem for finitely many lists at fixed $\eta$, with uniform convergence on thresholds and negligible repeated primes. The term at zero is kept exactly. For $y>0$ the density off the unit is bounded by $y x^{y-1}$ by symmetry in its integral. Since $\mathcal B_{-w}=\mathcal B_{-1}*\mathcal B_{1-w}$ and $C_{-1}=\varrho$, we have
\[
                0\le C_{-w}(t)
                    =\int_{[0,t]}\varrho(t-x)\,d\mathcal B_{1-w}(x)
                    \ll (1+t)^{-w}.
\]
For $x<t/2$ use factorial Dickman decay; for the upper half use the density bound and integrability of $\varrho$. The mean square is consequently $O((1+t)^{w-1})$: the lower half costs $O((1+t)^{-w})$ since $\mathcal B_w([0,t])\ll(1+t)^w$, and the upper half uses $2w>1$ and the density $O((1+t)^{w-1})$. Taking square roots proves (12) since $(w+1/w)/2=13/12$. In particular
\[
  \int_0^U\sum_b\frac{|A_t(b)|+|A_{t-a}(b)|}b\,dt
                                  \ll_{\rm ls} U^{23/12}.             \tag{13}
\]

## 6. Dyadic upper bound on the true line

For each surviving j use dyads in r meeting $0\le\log_Y(B/(rj))\le U$. At fixed b and dyad use (9) with $A=jb,\ \beta=g$ in the true equation $S M+rjb z'=N$. Indeed (6) gives $1.5\nu S+\nu(jb)\le.9944$ and the length bounds follow from $\nu(jR)=.5+O(\zeta+a\sigma+\log L/L)$, $\nu b\le\zeta$. The congruence has unit target because originally $(S,jb)=1$ and $(SN,jb)=1$ on true rows, with $(S,N)=1$. Products b or j shared with S need not be reintroduced into the inverse count; they can be included in the final **positive reciprocal** upper sum. This avoids any assertion of independence for the original conditional pairs.

In (9) multiply by the supremum of the absolute weight (11) on the dyad. The corresponding u intervals have length $\log 2/(\sigma L)$. For each b the upper sums differ from their integrals divided by this mesh by $O(2^{\omega(b)+2})$: each divisor makes at most two jumps, including possible endpoint jumps. On $b\le N^\zeta$ this costs $O_\eta(1)$ in reciprocal sum and so is negligible against the factor L at fixed $\eta$. This bound is uniform in the offset of the dyadic grid, including the two clipped endpoints. Equation (13) therefore bounds the weighted dyad count, after summing $1/b$, by
\[
              O_{\rm ls}(\sigma L\,U^{23/12})+O_\eta(1)
\]
in the sense of the corresponding bound divided by L. The integral used here exists also at the unit jumps, and we did not assume uniform pointwise convergence at test thresholds without compensating for actual integer jumps.

Finally the j reciprocal price is $O_{\rm ls}(1/g)$ over all W-rough j by Mertens. Apply (9), (4) and this dyad estimate. The normalized contribution is at most
\[
   \ll_{\rm ls} \kappa(\kappa/\sigma)^{144}
                           \frac{\sigma}{g^2} U^{23/12}
     \ll (\kappa/\sigma)^{145}\,a^{23/12}(\sigma/g)^{1/12}
     \ll\eta^{.064}.                                                \tag{14}
\]
The exponent before absorbing $a^{23/12}$ is $(.9995-.20)/12-145(.00001)=.065175$. The prices (7), (10) and the other errors are smaller. This proves (3) for the entire m-only branch (1) with the true prime r. The dyadic bound has paid for the surviving signed k sum, not the rowwise sum of absolute values before grouping the divisors.
