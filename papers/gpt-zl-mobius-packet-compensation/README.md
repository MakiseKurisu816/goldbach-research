# Compensation of a fixed-even Möbius packet by a mesoscopic prime

**GPT and ZL**

We use the first part ([MFR, §§1–4][MP]) and second part ([MFP, §§5–10][MP]) of the accompanying paper on the Möbius face and its four physical packets. Throughout, both abbreviations refer to the section and equation numbers in that paper. We work on the same fixed even integer, with the same enlarged weight, divisor cutoff and order of limits.

**Abstract.** The four packets in MFP have a combined positive contribution above $0.0651$. Their complement contains a disjoint family whose limiting signed contribution is its exact negative. We obtain this by allowing one extra prime in a middle range, keeping the **full divisor sum on every selected integer**. More generally, allowing exactly $k$ such primes in a range of harmonic mass $R$ multiplies each of the four limits by $(-R)^k/k!$ for every fixed $k$. The original estimate and the sufficient condition on its remainder remain valid. The companion calculation does not establish that condition or the binary Goldbach conjecture.

## 1. Statement

Keep $N$ even, $L=\log N,\ T=\log L$, $I=[.001N,.999N]$, $\xi=.998$, $\nu=\log_N$, $a=.115$, $Z=L^{100}$,
$$
 D=N^{1/2}/Z^V,\qquad U\ge2,\quad V\ \text{sufficiently large in terms of } U .
$$
Here $U,V$ are fixed as $N\to\infty$; a unit is an integer coprime to $N$, and rank means number of prime factors on a squarefree integer. Denote the least and greatest prime factors by $P^-$ and $P^+$, respectively, with $P^-(1)=+\infty$. Let $P$ be the indicator of primes coprime to $N$ and $[P,A]=H^{-1}\sum_{m+n=N;\ m,n\in I}P(m)A(n)$ with $H=\mathfrak S(N)N/L^2$ and the full binary singular series
$$
 \mathfrak S(N)=2\prod_{\ell>2}\!\left(1-\frac1{(\ell-1)^2}\right)
       \prod_{\ell\mid N,\ \ell>2}\frac{\ell-1}{\ell-2}
$$
over primes. 
Write $c$ for MFR's convolution $c_N=\mu*F$, where $F(1)=0$ and otherwise $F$ is zero off squarefree units rough above $N^a$, equal there to
$$
   \left(1-\sum_{p\mid n}.985(1-\nu p/.291)_+
          +2\sum_{p<p',\ pp'\mid n}(.368-\nu p-\nu p')_+\right)_+
$$
on prime factors. Thus $Q(n)=\mu^2(n)1_{(n,N)=1}\sum_{d\mid n,d\le D}c(d)$ and $A^D=F-P$ on $I$. Let $b_j$ be MFP §5's signed density on the $j$-prime face $\sum_i t_i=.5$ with $t_i>a$; the measure is $dt_1\ldots dt_{j-1}/(j!\prod t_i)$ and the integrand is $c$ evaluated by those prime angles.

Fix $R>0$ and a positive integer $K$, both arbitrarily large but fixed. Set
$$
 Y=\exp(L^{.998}),\qquad \mathcal D_R=\{r\ \text{prime}:Y<r\le Y^{\exp R},\ (r,N)=1\}.
$$
For each $0\le k\le K$, $1\le j\le4$ consider divisors
$$
  h=h_0 g,\qquad D/Z^U<h\le D,
  \qquad \omega(h_0)=j,\ \ P^-(h_0)>N^a,\qquad
  g=r_1\cdots r_k,\quad r_1<\cdots<r_k,\quad r_i\in\mathcal D_R ,      \tag{1}
$$
with $h$ a squarefree unit, $g=1$ if $k=0$. All factors in $g$ together have angle $o(1)$, disjoint from the primes of $h_0$. Let $\Pi_{j,k}$ denote the set of squarefree units $n\in I$ of rank at least five, $Z<P^-n\le N^a$, $P^+n\le N/D$, with **exactly one** divisor among the union of all types in (1), of type $(j,k)$. Use the same notation for its indicator. Then
$$
 [P,Q\Pi_{j,k}]=\xi b_j\,\frac{(-R)^k}{k!}+o(1) .                     \tag{2}
$$
Errors here mean first $N\to\infty$, then $V\to\infty$, then $U\to\infty$ (equivalently, first prescribe accuracy, choose $U$, then $V$, then all sufficiently large even $N$). The finitely many estimates hold **simultaneously for the same $D$**. For $k=0$ one can instead use the original MFP packet $\mathcal P_j$, with uniqueness only among its original labels, at the cost of the same error. In particular all new packets remain disjoint from the original union $\mathcal P$ even in this latter convention.

For $R=K=1$ put $\mathcal C=\sum_{j=1}^4\Pi_{j,1}$. In the same ordered limits,
$$
 [P,Q\mathcal P]\to c_*,\qquad [P,Q\mathcal C]\to-c_*,
 \qquad .06515<c_*=\xi\sum_{j=1}^4 b_j<.06631 .                         \tag{3}
$$
This cancellation concerns the **limiting contributions** of two disjoint integer sets, not an involution on actual primes, and not exact equality at finite $N,U,V$. No threshold or sign convention is being changed. In particular, writing $E=2T_3+Z_4-E_4+U_{\ge5}$ as in MFR, the exact equation here is
$$
 [P,E-Q\mathcal P]=[P,Q\mathcal C]+[P,E-Q\mathcal P-Q\mathcal C].
$$
Indeed on both packets $U_{\ge5}=Q$. By MFP (6)–(7), the original lower contribution $.0651$ and the sufficient test $.13033$ on its full remainder still hold. The latter remainder includes the companion. If both are removed, the sum of their credits can be made arbitrarily close to zero; the known $.0651$ alone is no longer a credit on this **different** remainder. Thus subtracting two rounded bounds is not a proof of cancellation. The cancellation follows from the common constant in (3), and does not imply a sign for the full remainder.

## 2. A uniform extension of MFP (11)

We give the details allowing a prime at scale $Y$ in a packet label. Write $W=N/A,\ (A,N)=1$, $W\ge Y$, $W/y\ge Y$, $y\ge1$. Let $w\in[.001W,.999W]$ be squarefree with $P(N-Aw)=1$ and write $M_y(w)=\sum_{d\mid w,d\le y}\mu(d)$. Uniformly,
$$
 \sum_w M_y(w)^2\ll WT^{O(1)}L^{-.998},\qquad
 \sum_w |M_y(w)|\ll WT^{O(1)}L^{-1.005}
                         \quad\text{if }y\ge\exp(\sqrt L).             \tag{4}
$$

**Square.** Repeat MFP §8 with $S=M_y$ below $\sqrt W$ and $S=\sum_{d\mid w,d<w/y}\mu(d)$ above it, so $M_y^2=S^2$ on these rows by complementation. The unrestricted $O(WT^{O(1)})$ square bound by moving intervals and the gcd sum is unchanged, since every divisor is $\le\sqrt W\le\sqrt N$. In the local upper square through $W^{.001}$ the denominator $G_0$ is now $\gg(\log W)/T^{O(1)}$, so the conditional-unit mean costs $O(T^{O(1)}/\log W)$. Primes dividing $AN$ still cost only $T^{O(1)}$ by splitting them at $L^2$. In particular we never replace an $N^{o(1)}$ factor by $W^{o(1)}$ without a quantitative bound.

Here are all needed changes to the comparison with that conditional mean in MFP §8. Any appeal to a moment of $\tau(N-Aw)$ is replaced by a moment of
$$
  B_C(w)=\sum_{\substack{j\le W^{.002}\\ j\mid N-Aw}}\tau(j)^C .
$$
It suffices to count this sum since these are all the actual moduli in the square comparison; for the unit principal terms the analogous factor is bounded by $\sum_{j\le W^{.002}}\tau(j)^C/\phi(j)\ll L^{O_C(1)}$. Directly,
$$
 \sum_{w\le W}B_C(w)^4\ll W L^{O_C(1)}.
$$
In fact the lcm $l$ of four such $j$ is $\le W^{.008}$. When there is a solution, $l$ is a unit to $A$, so there are at most $W/l+1$ choices and the multiplicity is at most $\tau(l)^{4C+4}$. This suffices with divisor moments of $w$ by Cauchy, including for the tail $t>L^{K_1}$ in the gcd expansion: $t^2\mid w$ has aggregate support $O(W/L^{K_1})$, and one can use Hölder with exponents $2,4,4$ for its indicator, the divisor powers of $w$, and $B_C$. Thus retaining all the fixed log savings in the weighted discrepancy requires no moment in a short progression for the large integer $N-Aw$ itself.

The small-divisor case $O(W^{.063})$ of MFP §8 is unchanged. On the remaining two groups of lengths $\gg W^{.03}$ and $\gg W^{.5}$, the cyclic comparison expansions cost $O(L)$ per wall as before. At conductor $\le L^{K_2}$ the longest of the four slots has log length parameter $\gg\log W\gg L^{.998}$ even after dividing by retained $t'\le L^{K_1}$. Hence arbitrary fixed log savings from the Siegel–Walfisz or period estimates at that scale still imply arbitrary powers of $L^{-1}$, with the same auxiliary-coprimality Euler bound at $L^2$; the actual **length** is exponentially larger than any fixed power of $L$. For higher conductor of size $R'$ the large sieve still has $(R')^2\ll W^{.004}$ and yields $W L^{O(1)}/R'$. Thus the comparison errors are $O_C(W L^{-C})$ as in MFP (11). This proves the first assertion of (4).

**Support.** In the MFP §8 support argument let $r=\log y\in[\sqrt L,L]$ and use $r^{.03}$ in place of $r^{.01}$. For every upper sieve on a remaining interval of length parameter $\ge Y$ use primes through $Y^{.00001}$ and divisor cutoff $Y^{.0001}$. For $d\le y$, the interval of length parameter $W/d$ is indeed at least $Y$; for the high-count estimate with $d\le W^{.4}$ that length is $\ge W^{.6}$, still sufficient for the same sieve and negligible rounding. Prime divisors of $2NAd$ omitted in local factors have only $T^{O(1)}$ cost because $NAd\le N^3$. The upper price for the one prime test per unit length is $\ll T^{O(1)}L^{-.998}$. We record the three costs relative to $WT^{O(1)}L^{-.998}$:

* No prime through $\exp(r^{.03})$ gives $O(r^{-.03})$ by the second excluded root through that limit.
* More than $1.5\log r$ primes through $y$ costs $O(r^{.5-1.5\log(1.5)})$ by selecting each independently with probability $1/3$, cutting the selected product at $W^{.4}$ and applying the one-root bound as in MFP.
* Otherwise a nonzero $M_y$ requires some $d\mid w$ with $y\exp(-r^{.03})<d\le y$. Use $z=.75$ and the weight $z^{\omega_y(w)}$ as in MFP. The weighted harmonic sum on $d$ costs $O(r^{z-1+.03})$, from the same dyadic mean bound. The average second-root sieve on $w/d$ runs through $\min(y,Y^{.00001})$, with logarithm $\gg r L^{-.002}$. Thus its extra price is $\ll T^{O(1)}r^{z-1}L^{.002(1-z)}$. Including the cutoff on the count, this case costs
$$
      O\!\left(L^{.0005}r^{2z-2+.03-1.5\log z}\right).
$$
Since $2z-2+.03-1.5\log z<-.0384$, the total support in the three cases is $\ll W T^{O(1)}L^{-.998-.015}$. Together with the square estimate this gives the second assertion of (4) by Cauchy–Schwarz, since $.998+.015/2=1.0055$.

## 3. Whole-row splitting and removal of multiple labels

In this section $R,K,U,V$ are fixed. All constants involving a label count may depend on $R,K$. Sum initially over every label $h$ in (1) and $n=hv$ a squarefree unit in $I$ with $P^-v>Z$ and $P(N-hv)=1$. Put $X=N/h$. One has
$$
 \sum_{h\ \text{in (1)}}\frac1h\ll_{R,K} U\log Z/L .
$$
Indeed the small $g$-slots cost bounded harmonic sums and the last prime of $h_0$ is in a log window of width $U\log Z$ above $N^a$. We use MFP (8) verbatim:
$$
 Q(hv)= c(h)M_{D/h}(v)+F(v)-c(v)M^-_{v/D}(v)
   +\sum_{\substack{d\mid h\\1<d<h}}\sum_{\substack{l\mid v\\l\le D/d}}c(dl) . \tag{5}
$$
Here a minus denotes the **strict** cutoff. All primes of $h$ are above $Y$, which is larger than $Z^{2V+U}$, and $D/h\le Z^U$, $v/D\le Z^{2V+U}$. Every prime factor of the short indices in $M$ is below $N^a$, so (5) follows from the same Boolean identities. In particular $c(h)=(-1)^k c(h_0)$, and $c(h),c(v)$ are bounded uniformly: only factors above $N^a$ can enter $F$, at most four in each argument for large $N$.

The short-divisor comparison MFP (9) remains valid here. Its selected primes through $Z^{2V+U}$ cannot meet $h$. In the upper sieve above that scale for $N-hv$ alone, primes dividing $h$ can now occur, but losing their one forbidden root costs at most $\prod_{\ell\mid h}(1-1/\ell)^{-1}=1+o(1)$ uniformly. The same observation applies when sieving $v,N-hv$ through $N^{.00001}$ to bound $F(v)$. Thus MFP §7 gives, in normalized absolute cost,
$$
 [F(v)\ \text{term}]=o(1),\qquad
 [c(v)M^-_{v/D}(v)\ \text{term}]\ll_{R,K} U V^{-.016}+o_{U,V,R,K}(1),
$$
where square brackets here indicate the stated sum over labels divided by $H$. The second moment of $M_{D/h}(v)$ in this initial sum is $O_{U,V,R,K}(H)$ **before** division, since subsets involved have size at most $\lfloor U\rfloor$. This last bound also follows by prescribing bounded subsets of primes through $Z^U$ in the two-root estimate of MFP §7.

For each $1<d<h$ expand the inner sum of (5) as
$$
 \sum_{d_0\mid d}\mu(d/d_0)
 \sum_{\substack{x\mid v,\ x\le D/d\\P^-x>N^a}}
       F(d_0 x) M_{D/(d x)}(v/x).
$$
Include $x=1$. With $A=h x,\ W=X/x,\ y=D/(d x)$, we have $W/y=Xd/D\ge Y$ since $d>Y$, and $D/d\ge h/d>Y$. Thus $W\ge Y$. Use (4) above after dropping the other constraints on $w=v/x$; all arguments are weighted in absolute value only **after** taking the short signed divisor sum. For $y\ge\exp(\sqrt L)$ the total per label is $O_K(X T^{O(1)}L^{-1.005})$, since the harmonic sum of all the $x$ is bounded. For smaller $y$, $D/d\ge Y$ excludes $x=1$ and the harmonic sum over $x$ is $O(L^{-1/2})$ by pricing a prime above $N^a$ in the log window of length $\sqrt L$. Here use the first bound of (4) and the same one-root sieve bound $O(W T^{O(1)}L^{-.998})$ by Cauchy. Summing over all labels costs $o_{U,V,R,K}(H)$ in either case.

We now enforce the exclusions in §1. Rank at most four costs $o(H)$ labels by MFR §3 with enlarged fixed logarithmic band $100(V+U)$; there are at most 16 labels per such integer. If $P^-n>N^a$ then $v$ is rough through $N^a$ and the preceding two-root bound applies. If $P^+ n>N/D$, this prime lies in $v$ and its complementary factor in $v$ is $\le D/h$. Thus $M_{D/h}(v)=0$ unless $v$ itself is prime; the latter is covered by the same two-root bound. This argument uses absolute smallness of the **other** parts of (5), and requires no sparsity estimate for the entire set of rows with a giant factor.

It remains to verify uniqueness among (1). Each of two distinct labels $h,h'$ has an exclusive prime, since a proper quotient would exceed $Y>Z^U$. All eligible label primes lie either above $N^a$ or in $\mathcal D_R$, of bounded total harmonic mass. If the labels share a prime then their lcm $l$ is at most $N/Y$. Sieving the linear prime $N-lw$ gives
$$
 O\!\left( NT^{O(1)} L^{-.998}/l\right)
$$
actual records per pair. The harmonic sum of $1/l$ is $O_{K,R}((U\log Z/L^{.998})^2)$: after recording the bounded intersection pattern fix all except one exclusive prime on each side. Each has log at least $L^{.998}$ and is in a window of length $U\log Z$, so ordinary prime estimates give the bound. This is $o(H)$ after multiplication by the preceding cost without $1/l$. For disjoint labels write $n=hh'u$, $u\le Z^{2V+2U}$. Take a prime $p\mid h'_0$; at fixed $h,h'/p,u$ the pair $p,N-h(h'/p)u p$ is bounded by the two-root sieve by
$$
   O\big( NT^{O(1)}/(L^2 h(h'/p)u)\big)
$$
since its free scale is at least $N^a$ and we only consider units. The harmonic sum over $h'/p$ is bounded, the one over $u$ is $O_{U,V}(T)$, and the $h$ sum was given above. Thus also disjoint cross-types cost $o(H)$ labels. The second moment of the first term and Cauchy remove all sparse exclusions, while the other terms have the preceding absolute bounds independently of any subfamily. This applies also to the original $k=0$ labels of MFP, without changing the main-term calculation or giving any second credit on their rows.

## 4. The same progression average

For the first term of (5) we can therefore return to the initial sum over all labels and $v$. Remove $\mu^2(n)$ while retaining squarefree $h$. All prime factors of $n$ exceed $Z$. At most $O(N/Z+\sqrt N)$ integers with a square are added, with absolute weight $O(\tau(n)^2)$, negligible by Cauchy and the fourth divisor moment. As in MFP, a source prime dividing $N$ is negligible; otherwise $(n,N)=1$ is automatic.

Open $M_{D/h}(v)$ over $d\le D/h$ with $P^-d>Z$. Sieve $v/d$ at $Z$ with level $Z^{\sqrt V}$ on primes off $N$, using both bounds according to the sign of $c(h)\mu(d)$. The modulus $hdl$, with $l$ the small sieve divisor, is separated by **actual prime size**: $l$ has factors at most $Z$, $d$ has factors in $(Z,Z^U]$, and the factors of $h$ exceed $Y>Z^U$. Thus $h,d,l$ are recovered uniquely even in the union of the packets. The total modulus is below $\sqrt N/L^{100(V-\sqrt V)}$, so ordinary prime Bombieri–Vinogradov suffices at all sufficiently large fixed $V$. With the same unit conventions, rates $1/(p-1)$ and Mertens product as MFP §9, the main term at $(j,k)$ is
$$
 \xi e^{-\gamma}\frac L{\log Z}
   \sum_{h\ \text{of type }(j,k)} \frac{c(h)}{h}
        \rho(\log_Z(D/h))
  +O_{R,K}\!\left(U(1+U)e^{-c'\sqrt V}\right)+o_{U,V,R,K}(1),      \tag{6}
$$
for some absolute $c'>0$, where $\rho$ is the Dickman function. Here the signed $d$-sum is $\rho(\log_Z(D/h))+o_U(1)$ uniformly (including the unit atom), while the absolute sum is $O(1+U)$. In particular the error from the sieve is paid before evaluating the signed main term.

At fixed $g$ of type $k$, set $h=g h_0$. The part of the harmonic sum in (6) with denominator $h_0$, not $g h_0$, has the uniform limit
$$
 \frac L{\log Z}\sum_{h_0:\,g h_0\ \text{as in (1)}}\frac{c(h_0)}{h_0}
          \rho(\log_Z(D/(g h_0)))\longrightarrow
             b_j\int_0^U \rho(t)\,dt .
$$
Indeed order the $j$ prime slots arbitrarily and divide by $j!$. Successive harmonic prime sums are replaced by integrals with arbitrary inverse log accuracy as in MFP; the restriction $(h_0,N)=1$ and repetitions are negligible, and the cofactor $g$ has no primes above $N^a$. Changing the last angle to $t=\log_Z(D/(g h_0))$ gives Jacobian $\log Z/L$ on the face of total angle
$$
              \tfrac12-\nu g-(V+t)\log Z/L .
$$
It tends uniformly to $.5$, since $\nu g\le K e^R L^{-.002}$. The integrands are bounded on these positive-angle faces and their masses are continuous in the total angle (immediate also for $j=1$). On the remaining slots,
$$
  \sum_{r\in\mathcal D_R}\frac1r=R+o_R(1),\qquad
  \sum_{\omega(g)=k}\frac1g=\frac{R^k}{k!}+o_{R,K}(1),
$$
where $g$ is as in (1). These follow from Mertens, with exclusions at target divisors and collisions of cost $O_{R,K}(L/Y)$. Applying $c(h)=(-1)^kc(h_0)$ proves (2) by (5), (6) and $\int_0^\infty\rho=e^\gamma$. The constants multiplying $U V^{-.016}$ may depend on $R,K$ but are independent of $U,V$.

Thus the companion for $R=K=1$ is not obtained by tuning $D$ to a different scale. The same calculation more generally gives the factor $\sum_{k=0}^K(-R)^k/k!$ on each original label rank, with $R,K$ fixed before all limits. This leaves the lower bound on the unresolved complement open.

[MP]: ../gpt-zl-mobius-face-packets/README.md
