# An inverse-least-exponent tilt and a genuine even-rank payment

Use [MPP](maximal-primitive-prefix.md) and [CQM](chen-quotient-matching.md), with their original convention of taking the limsup for even $N\to\infty$ first, then $\eta\downarrow0$. This is an estimate on **the original integer m**, not just the odd-rank test on its stripped quotient. The two measurements agree on some rows but not on all of them. The positive supply below is for CQM's prime-or-two-prime partner, not for the prime partner alone.

## 1. A physical normalized score

Let $L=\log N$, $\nu=\log_N$, $B=\sqrt N/L^A$ with $A\ge10^6$ fixed, $J=[N/L^8,N-N/L^8]$, $H=\mathfrak S(N)N/(2L^2)$ with the full binary singular series, and
\[
 \sigma=\eta^{.9995},\qquad \rho=\eta^{.9988},\qquad
 Y=N^\sigma,\quad Z=N^\rho,\quad R=\log^2(1/\eta).
\]
We use $m+n=N$, with n in either fixed strict half of J. Let $R_Y(m)=\mu^2(m)1_{P^-m>Y}$ and $s(m)=\prod_{Y<r\le Z,\ r\mid m}r$, with prime r. Take G to be either primality on this half, or one of the two types on an individual cell in CQM §4, or their full prime-or-two-prime test $G_2$ there with minimum prime $>N^{.115}$. Use MPP's notation $\ll_{\rm ls}$ for bounds uniform on the first limsup and call errors satisfying $\ll_{{\rm ls},j}\eta^j$ for all fixed $j>0$ rapid. The following estimates are uniform in a single cell.

For $p\mid s=s(m)$ prime put
\[
 x_p=\log_m p,\qquad
 \Phi(m)=\sum_{d\mid m}\mu(d)(1-2\log_m d)_+,\qquad
 E_p(m)=\Phi(m)/(2x_p).
\]
This is the half-ramp, but the price for simply multiplying a fixed-prefix error by $1/x_p$ would exceed the required scale. We claim instead
\[
 \boxed{\displaystyle
 \frac1H\sum_{s>1}\max_{p\mid s}
  \left|\sum_{m+n=N} G(n)R_Y(m)1_{s(m)=s} E_p(m)\right|
                         \ll_{\rm ls}\eta^{.043}.}                     \tag{1}
\]
The labels are squarefree products of primes in $(Y,Z]$, coprime to N. Other labels on these rows are impossible. No sign or choice of p is allowed to change on different occurrences of s.

Here is a useful version of MPP (15). For each s choose $v_s\mid s$ independently and put
\[
 M_X(b)=\sum_{d\mid b,\ d\le X}\mu(d).
\]
One has
\[
 \frac1H\sum_s \tau(v_s)\sup_{N^{.1}\le X\le B}
  \left|\sum_{m+n=N}G(n)R_Y(m)1_{s(m)=s} M_X(m/v_s)\right|
                           \ll_{\rm ls}\eta^{.043}.                   \tag{2}
\]
Indeed redo MPP (5)–(9) and §7, replacing $x\mid s$ by $x\mid s/v_s$. After the f inversion this is the exact divisor expansion. The total label price is unchanged because $\tau(v_s)\tau(s/v_s)=\tau(s)$ on these labels. In particular the same variation estimate MPP (8) holds after summation, and no choice leaks to an additional modulus factor. The Dickman comparison has the sum over $x\mid s/v_s$, rapid after weighted summation for $X\ge N^{.1}$ by exactly the same small-label and overload bounds. CQM §4 supplies the same proof on either of its individual columns. If a unit prefix is absent, the atom remains absent. Formula (2) is by re-running the proof and is not an inverse bound on the norm of a deconvolution.

On $R_Y(m)=1$ pair d and $pd$ at fixed $d\mid m/p$. This gives the exact formula
\[
                E_p(m)=\int_0^1 M_{\sqrt m/p^t}(m/p)\,dt .           \tag{3}
\]
For fixed $\eta$, replacing $\sqrt m$ by $\sqrt N$ in (3) costs $O_\eta(\log L/L)$ per row: each threshold in t moves by at most $4\log L/\log p$ and there are at most $2^{1/\sigma}$ divisors. The same bound permits clipping the endpoint above B, since it then costs at most $A\log L/\log p$ in t. The lower end exceeds $N^{.1}$. There are $O_\eta(H)$ eligible rows by the two-root upper sieve through Y, and each m has only one s. Apply (2) with $v_s=p$ chosen on each label to optimize (1). This proves (1) without any reciprocal-exponent loss.

## 2. Signs and the source of capacity

For squarefree $m$ of rank at least two, the Boolean difference of any affine function of the divisor exponent is zero. Since $(1-2x)_+-(1-2(1-x))_+=1-2x$, pairing complementary divisors gives $\Phi(m)=0$ at odd ranks at least three. At rank two with least prime p the score $E_p$ is one. If a prime exceeds $\sqrt m$ and the rank is at least three, all subsets of its complement are below the midpoint, so the affine identity gives zero again. At rank four, for $p$ least and $D$ the largest exponent, the score is
\[
                   E_p=-2\min(1,(1/2-D)_+/x_p).
\]
Indeed when the four increasing exponents are $a,b,c,D<1/2$, the three smaller complementary pair sums are $a+b,a+c,\min(a+D,b+c)$. Inserting them gives the formula.

Now take just prime labels $s=p$ and write $m=pu$; $P^-u>Z$. The positive rank-two rows are precisely the sources of CQM on these labels. Retain the same orientation and divide G into those same disjoint cells j, including its type. Let $U_{p,j}$ be their source counts. On the actual rows in that cell with this label let $D_{p,j}$ be the sum of $(-E_p)_+$ on ranks at least four. All these negative rows have even rank and no prime factor exceeding $\sqrt m$. By (1), for each cell the positive part of $U_{p,j}-D_{p,j}$ has sum over p at most $O_{\rm ls}(H\eta^{.043})$, without spending any additional positive composite terms. Thus
\[
 \sum_{p,j}\min(U_{p,j},D_{p,j})
       \ \ge\ .075 H\sum_{Y<p\le Z,\ p\nmid N}\frac1p
                              -O_{\rm ls}(H\eta^{.023}).             \tag{4}
\]
Here we used the CQM (1) actual deficits and its $O(\eta^{-.02})$ cells, counting every source only once. The same lower with the sum restricted to **any** subfamily of these p holds, with the same error; in particular the full sum is at least $.07H\log(\rho/\sigma)$ for sufficiently small $\eta$ and then sufficiently large N. The capacities are real numbers. They may be assigned fractionally within a cell and a label, not reused across distinct cells or p.

There is a precise distinction from measuring $M^*(u)=M_{\sqrt u}(u)$. For odd rank u,
\[
 E_p(pu)-M^*(u)
    =-\!\!\sum_{\substack{d\mid u\\ d<\sqrt u}}\mu(d)
                            \big(1-\log_p(u/d^2)\big)_+.             \tag{5}
\]
For even rank $u>1$ both entries are zero. To verify (5) pair d and $u/d$ in (3); with $z=\log_p(u/d^2)>0$ their combined multiplier of $\mu(d)$ is $\min(1,z)$. In particular if u is a triple with largest prime strictly between $\sqrt u$ and $\sqrt{pu}$, then $M^*(u)=0$ while $E_p(pu)<0$. That example is a pointwise distinction, not yet a supply at a fixed N. Nor are (4) and CQM (10) additive.

## 3. A quadratic price for the actual masses

The weighted capacity lower in (4) has a distinct-target consequence stronger than replacing each copy by the divisor maximum:
\[
 \frac1H\sum_{\substack{m+n=N\\s(m)=p\ {\rm prime}}}
                G_2(n)R_Y(m) E_p(m)^2
                 \ll_{\rm ls} \frac{\log(\rho/\sigma)}{\rho}.
                                                                       \tag{6}
\]
Consequently at least $c H\rho\log(\rho/\sigma)$ distinct negative integers are needed to carry the matching in (4), with an absolute $c>0$. This follows by Cauchy since each such integer has one label and lies in one cell.

Here is the proof of (6). First consider a one-ended sum at fixed $Y<p\le Z$ with
\[
 T=N/p,\qquad T/L^8\le u\le T,\qquad \mu^2(u)=1,\qquad P^-u>Z.
\]
Jensen in (3), then the exact complement
$M_X(u)=-\mu(u)\sum_{d\mid u,\ d<u/X}\mu(d)$, reduce the one-ended square bound to
\[
 \sum_{u} M_{\sqrt u/p^y}(u)^2
              \ll \frac{T}{\rho L}+o_\eta(T/L),\qquad 0\le y\le1/2,   \tag{7}
\]
also allowing a strict cutoff. The implied constant on the first term is absolute and the error is uniform in p and y. We give the details to preserve the dependence on roughness.

Write $d=ka,\ e=kb$ for the two divisors, $k=(d,e)$, and $u=kabc$. The four positions are squarefree and pairwise coprime, rough through Z; the sign is $\mu(a)\mu(b)$. Necessarily $c>k$ since $de<u$. Use logarithmic coordinates to base Z, writing $x,l,j$ for k,a,b and for $u$ put $t=\log_Z u,\ s=t/2-y\log_Z p$. Let $\mathcal B_\pm$ be the exponential convolution measures
\[
 \mathcal B_\pm=\sum_{r\ge0}\frac{(\pm1)^r}{r!}
              (1_{v\ge1}\,dv/v)^{*r};
\]
each has a unit atom. $\mathcal B_-$ has cumulative $\varrho$ and total variation at most two on the positive half-line including zero. Write $\omega$ for the density of $\mathcal B_+$ off zero (zero below one). On a dyadic interval $D<u\le2D$ inside the displayed range, the reciprocal sum for (7) equals
\[
 \int_{\log_Z D}^{\log_Z(2D)}
 \int_{[0,s]}\!\!d\mathcal B_+(x)
       \int_{[0,s-x]^2}\omega(t-x-l-j)
                             \,d\mathcal B_-(l)d\mathcal B_-(j)\,dt
                  + o_\eta(1/L).                                    \tag{8}
\]
One may use complete dyads meeting the range. This is the common-divisor calculation for the second moment in [LS §5](least-slot-wide-transfer.md), with the current cutoff. For a direct verification expand the four factors into prime slots and divide by the factorials within each slot group. There are boundedly many positions at fixed parameters; repeated primes cost $O_\eta(1/Z)$ in reciprocal weight by their reciprocal-square sum. Replace each reciprocal prime measure in turn by $dv/v$ on $[1,2/\rho]$. The dyad, the two divisor tests and roughness give an interval in each variable at fixed others, so the ordinary prime number theorem with arbitrary logarithmic saving gives a total $O_{\eta,C}(L^{-C})$, uniformly even for strict cuts. The c-group is nonempty, so changing its logarithm to t uses its density and no atom. This gives (8).

The inner two integrals of (8) together are bounded absolutely by a constant, **after** the signed summation. Indeed $0\le\omega\le1$ and $|\omega(v)-c_\infty|\ll1/\lfloor v\rfloor!$ with an immaterial adjustment by a constant near the first two intervals. To see this, marking one position gives $v\omega(v)=1+\int_1^{v-1}\omega(w)\,dw$ for $v\ge1$, with zero integral if $v<2$. On each interval $(j,j+1)$ with $j\ge2$, $\omega'(v)=(\omega(v-1)-\omega(v))/v$; the supremum of its magnitude is bounded by $1/j$ times the preceding interval's supremum by integration of the derivative over $[v-1,v]$. Thus the limit exists with the claimed tail. Here $t-x-l-j\ge x+t-2s\ge x$, so replacing $\omega$ by that limit costs at most $O(\int_{[0,\infty)} d\mathcal B_+(x)/\lfloor x\rfloor!)$. The constant term is bounded by a constant times
$\int_{[0,s]}\varrho(s-x)^2d\mathcal B_+(x)=O(1)$.
The dyad width in (8) is $(\log 2)/(\rho L)$. Restoring ordinary weights, summing the geometric dyads and integrating in y proves the stated square bound for $E_p$ with the same right side as (7).

For the actual opposite endpoint use [LS (1)](least-slot-wide-transfer.md) with measured integer $m=pu$ and coefficient $E_p(pu)^2$ on the above support, restricted to the correct half and $(m,N)=1$. This p is the unique least factor. At fixed u each summand in (3) has integrated value
$\max(0,\min(1,1/2+\log(\sqrt u/d)/\log p))$, of variation at most one. Squaring hence costs at most $O(\tau(u)^2)$ in supremum plus variation; the interval restrictions add only the same amount up to constants. The roughness and the prime range are admissible since $\sigma,\rho$ are fixed in the first limit. Nonunit rows have negligible normalized cost, using $O(NL/Y)$ rows and fixed-parameter divisor bounds.

Sieve $N-m$ from above through $N^{.1}$ at level $N^{.29}$, off the primes of N, using this nonnegative measured coefficient. The LS main density is $1/\varphi(d)$; Mertens and the one-dimensional upper sieve give a cost $\ll\mathfrak S(N)/L$ times the whole measured sum, with $o_\eta(H)$ absolute error by LS. This includes every $G_2$ row. Summing the one-ended bound with $\sum_{Y<p\le Z}1/p=\log(\rho/\sigma)+o_\eta(1)$ gives (6).

The conclusions (1) and (4) do **not** prove that the prime-partner cells contain positive mass, or that restricting the negative rows to any one even rank preserves their total capacity. No payment in this note is an additional lower bound on the full prime-pair count.
