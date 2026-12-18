# Exact linear rank-five and rank-six cutoff signs on the actual prime-reflected row

**GPT and ZL** · 18 December 2026 · Literal divisor sign identities, not a fixed-target density or a lower bound for binary Goldbach.

On a native squarefree composite row \(n\), the original linear weight divided by its radial factor is
\[
 {\cal R}_s=-\sum_{I:\,x_I\le s}(-1)^{|I|}(1-x_I),
 \qquad x_i=\log p_i/\log n,\quad \sum x_i=1 .
\]
These formulae concern this **linear** cutoff, not either previously normalized nonlinear midpoint kernel. Write \(x_1\le\cdots\le x_r\). The actual sharp cutoff uses \(s=\log u/\log n\); whenever a statement uses \(s=1/2\) it is the exact individual midpoint, not a rounded fixed-\(N\) threshold.

## 1. Rank five: exact sharp wall after the least prime is above the double gap

Let \(r=5,\ s<1/2,\ a=x_1>1-2s\). For \(x_5\le s\), set \(t_0=a+x_5\); for each of the three pair partitions of \(\{2,3,4,5\}\) let \(t_j\) be the larger pair angle. Then
\[
     {\cal R}_s=e_s(t_0)-\sum_{j=1}^3\psi_s(t_j),
\]
where, in the ranges \(t\le s,\ s<t<1-s,\ t\ge1-s\) respectively,
\[
        e_s(t)=(0,1-t,1),\qquad \psi_s(t)=(1,t,0).
\]
In the entire near-giant strip \(s<x_5<1-s\) the exact factor is \(x_5>0\); for \(x_5\ge1-s\) it is identically zero. Thus after this genuine small-minimum gate the near-giant collar does **not** have a negative contribution.

For the proof, represent a pair and its complementary triple together. Their coefficient in the short sum is \(1-t,0,-t\) in those three ranges, with the endpoints included precisely as written. When \(x_5\le s\), all singles are short and all quadruples are long. Each pair partition of the last four primes has pair sums totaling \(1-a<2s\), so its smaller pair is short and the combined coefficient from its two pairs is \(a+\psi_s(t_j)\). Among the four pairs containing the least prime at most one can exceed \(s\): two such pairs would force the full angle sum to exceed \(2s+a>1\). Their total coefficient is \(3-3a-e_s(t_0)\). Together with the unit and five singles this gives the identity.

If \(s<x_5<1-s\), every pair containing \(x_5\) is long past \(1-s\), since \(a>1-2s\). Every pair and triple made solely from the other four primes is short; even the largest such triple has angle \(\le1-x_5-a<s\). No quadruple is short. Summing their literal weights gives short sum \(-x_5\). If \(x_5\ge1-s\), exactly the full subset cube of the other four factors is short, with an affine weight, hence its alternating sum is zero. These statements hold for exact integer row sizes and need no density model on the opposite prime.

## 2. Rank six: a sharp universal exact-midpoint cap

For a genuine nongiant rank-six row at \(s=1/2\), let \(t_J=x_J\) range over one representative of each of the ten triple partitions. Then
\[
 {\cal R}_{1/2}
   =-1+\sum_{\rm ten\ partitions}|t_J-1/2|
       -2\sum_{i<j}(x_i+x_j-1/2)_+ ,
      \qquad -1\le {\cal R}_{1/2}\le1/4 .
\]
A genuine giant again gives zero. To derive the formula, group complementary subsets. The unit and six singles give \(-4\) in the short sum. The pair/four-factor pairs give \(10+2\sum(x_i+x_j-1/2)_+\); the ten complementary triples contribute \(-5-\sum|t_J-1/2|\). This uses the actual six-factor parity, not an average.

For the lower, each long pair appears in four long sides of the triple partitions. Within any long side of angle \(t\) the sum of excesses of its long pairs is at most \(t-1/2\): for two pairs use their common vertex angle \(\le1/2\), and for three use \(2t-3/2\le t-1/2\). Thus the triple sum is at least four times the pair excess sum. This proves the lower independently of any mesh.

For the upper one finite exact calculation suffices. A graph of long pairs cannot contain disjoint edges, since their angles would sum to more than one; by sorted order it is empty, a star centered at the largest prime with \(k=1,\ldots,5\) edges, or the triangle on the three largest. On each closed graph chamber the pair penalty is affine, hence the displayed formula is convex and its upper is attained at a vertex. Work in \(z_i=2x_i\), under \(\sum_i z_i=2\), \(0\le z_1\le\cdots\le z_6\le1\). The additional inequalities are:
\[
\begin{array}{ll}
 \text{empty}: & z_5+z_6\le1;\\
 \text{star }k:&z_{6-k}+z_6\ge1,\quad
                  z_{5-k}+z_6\le1\ \text{if }k<5,\quad z_4+z_5\le1;\\
 \text{triangle}:&z_4+z_5\ge1,\quad z_3+z_6\le1 .
\end{array}
\]
For reproduction take each five-inequality subset as equalities, append \(\sum z_i=2\), use integer determinants to solve nonsingular systems, and retain only solutions satisfying all inequalities. If \(z_i=a_i/d\) with \(d>0\), the exact numerator with denominator \(2d\) is
\[
       -2d+\sum_{1\in J,\,|J|=3}\left|\sum_{i\in J}a_i-d\right|
                 -2\sum_{i<j}(a_i+a_j-d)_+ .
\]
The distinct feasible vertex counts for empty, stars \(1\) through \(5\), triangle are \(9,8,7,6,6,6,6\), and their exact maximal values are \(1/4,1/4,1/4,1/4,1/4,1/4,0\). A simple limiting tuple attaining the upper is \((1/8,1/8,1/8,1/8,1/8,3/8)\); the balanced tuple has value \(-1\). The exact squarefree midpoint has no ties; the formula is continuous on the closed angular boxes used for the certificate.

For all even ranks at the exact midpoint there is also the pointwise smallest-factor soft bound \(|{\cal R}_{1/2}|\le 2^r x_1\). Indeed the short unweighted alternating sum vanishes by complementary pairing, so \({\cal R}_{1/2}=\sum_{\rm short}\mu(I)x_I\). Pair each subset of the other \(r-1\) factors with and without the smallest factor of angle \(a\). Both short terms combine to a multiple of \(a\) and both long terms vanish. A crossing subset has angle \(x\in(1/2-a,1/2)\); pair its surviving contribution with that from the complementary subset among the other factors. Their Möbius signs are opposite, because \(r-1\) is odd; the difference \(2x+a-1\) has magnitude \(\le a\). This bound concerns the exact midpoint only. Replacing it by the original sharp cutoff on the actual prime-reflected line still requires a paid wall, and neither the pointwise cap nor either chamber identity supplies the sign of the full finite-rank exterior.
