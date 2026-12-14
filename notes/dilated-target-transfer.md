# Fixed-target dilation: an integral Cauchy split and a large-shift comparison

This is a conditional research note. It uses the operator inputs of the public preprints
[WDG](https://github.com/openai/math/tree/main/preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026)
and [PP](https://github.com/openai/math/tree/main/preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026).
The only additional zero hypothesis here is **Dirichlet GRH** in the nonprincipal-character estimate of §3. We do not assume a reflected Möbius-prime estimate. These are transfer statements, not a claim of Goldbach or a proof that an unmarked cofactor is prime.

Take an even integer $N$, $x=N/4$, $L=\log x,\ T=\log L,\ W=\exp(\sqrt L)$. All statistics refer to this same $N$. Constants are fixed before sending $N$ to infinity. We write $L^{O(1)}$ for fixed logarithmic powers and $e(t)=\exp(2\pi i t)$.

## 1. The exact integral-shift square

Consider
\[
  \mathcal B=\sum_{e,n}a_e\beta_n
       \sum_{mn+eh=N}\alpha_m b_h,\qquad
  a_e=0\quad\text{if }(e,N)>1.
\]
Here $m,n,e,h>0$ and tuple restrictions inside the sum can be retained. At each original pair $(e,n)$ with nonzero coefficient and a solution, $(n,e)=1$, so **all** its m's have the same residue modulo e. Put
\[
  Z_{e,n,c}=\sum_{\substack{mn+eh=N\\m\equiv c\bmod e}}\alpha_m b_h.
\]
For any nonnegative smooth majorant $w(e,n)$ equal to or exceeding 1 on the original support, Cauchy gives
\[
 |\mathcal B|^2\le\sum_{e,n}|a_e\beta_n|^2
        \sum_{e,n} w(e,n)\sum_{c\bmod e}|Z_{e,n,c}|^2 .          \tag{1}
\]
The first factor counts $(e,n)$, **not** $(e,n,c)$. Apply Cauchy first, replace the original square by the equal sum of residue squares on its original support, then enlarge the nonnegative quantity. This order removes the coprimality mask without ever expanding divisors of $N$. The second sum now includes nonprimitive $(e,n)$, but only pairs with $e\mid m'-m$ occur.

Suppose $m,m'\in[U,2U)$ are W-rough, $U L^{-C}\le e\le 2U$, with C fixed. On the off-diagonal set $k=(m'-m)/e$, so $0<|k|\le L^C$. We have exactly
\[
 h'-h=-kn,\qquad z=m'h,\qquad z-kN=mh'.                      \tag{2}
\]
Conversely take positive factorizations in (2) with $m'\equiv m\bmod |k|$. Then $e=(m'-m)/k$ is integral, and $m(h'-h)=-k(N-eh)$ implies $n=(N-eh)/m$ is integral since $(m,k)=1$. Retain only positive e,n in the required supports. This recovers a unique pair and the unique residue c. The only remaining congruence is imposed by normalized character orthogonality modulo $|k|$ at cost one; the two m's are units. This proves the integral-shift claim for **arbitrary** N; no small-radical restriction is needed. Enlarging the unsplit square would not justify (2).

## 2. Large unit shifts in the dilation graph

Use WDG §3 with its disjoint prime groups, $0<a<b<c<d<.47$, reciprocal masses $V_g\asymp1$, and $\asymp T$ groups of each size. Before applying the graph, delete the primes dividing $N$ from every group. Use the resulting masses and new laws $\mu_g(p)=1/(pV_g)$ throughout. On each group the removed probability is $O(L\exp(-L^a))$. In the application the undeleted big groups are full prime intervals and all group primes are $<W$.

We use WDG Thm 3.5, Lemma 3.4, Cor. 3.11 at step 1, and the ideal family and two-kernel expansion of WDG Thm 4.1 and Lemma 4.3, as specified in the two graph propositions of PP, shifted-correlation section. In that notation the fixed number M of physical positions per group is $J+\ell$; $D$ is the product of J labels from every group (including any independent auxiliary draws), and the signed ideal-family coefficients satisfy $\sum_\nu\sup |K_\nu|\le L^{C_1}$.

**Deletion in the ideal operator.** First build the ideal family using the undeleted intervals with one extra power of ideal precision. Keep the original coefficient functions and cell denominators; only restrict labels and change the laws. Indeed compress the symmetrized ideal operator to endpoint lists having only good labels. The identification by the square root of the good-list probability is isometric. Conditional on a good source, all retained coordinates are already good; requiring a good target simply multiplies the new target-sampling law by its probability on the unshared slots. For each fixed pattern this factor is $1+O_J(TL\exp(-L^a))$. Auxiliary draws have the same bound on bad probability. Replacing their law costs at most twice this probability times $\sup |K_\nu|$ in operator norm: for fixed shared coordinates the remaining source and target coordinates are independent, and the kernel bound gives the estimate by Cauchy. The same argument handles the changed target probability. Permutations commute with the compression and are contractions. Summing patterns gives $O_J(L^{O(1)}\exp(-L^a))$ total cost, uniformly in phases. Thus the required ideal norm holds on the deleted sets. No interval hypothesis on those sets is needed in WDG §3. The original cell-character expansion still has fixed logarithmic cost and the two free products are still independent under the conditional laws.

**Unit-step comparison for the trace.** Let $K$ be any nonzero integer prime to all remaining group primes, in particular $K=-kN$ in (2). Replace every displacement by $K D$ in the physical operator on all integer positions; keep the same coefficients, powers $D^{i\zeta}$, and damping. Write $R=\lceil L^{.52}\rceil$. In the root moment of $(\mathcal A\mathcal A^*)^R$, fix all labels and patterns. The offset at visit i is $K H_i$, where $H_i$ is the signed sum of previous D's. The return is precisely $H_{2R}=0$. For a random uniform CRT root, replacing its residue at each group prime p by $K^{-1}$ times that residue identifies all active congruences and all damping tests with the step-1 path. No intermediate position has a size cutoff in this trace.

The independent-root replacement in the proof of WDG Thm 3.5 is uniform here: the active modulus has logarithm $O_J(RTL^d)=o(L)$, there are at most $2R+1$ residues per remaining prime, and the Bonferroni order $O_A(RT)$ uses $\exp(o(L))$ congruence counts, each with unit floor error regardless of the offsets. This gives relative error $\ll\exp(-ART)$ for arbitrarily large fixed A on compatible paths, after the deterministic active damping is factored out; incompatible paths vanish. The absolute path mass before return is $L^{O(R)}$ by the physical Schur bound, unchanged since the translations on residue vectors preserve Haar measure. Hence the averaged physical moments for step K and step 1 differ by $\ll_A L^{-AR}$ for every fixed A over $[X,2X)$, $x^\gamma\le X\le x^{1/\gamma}$. Use step 1 with a spare power in the exponent. There is no factor $|K|$.

**Pairing.** In WDG Cor. 3.11 partition each residue class modulo $|K|$ in its own integer progression coordinate into blocks of cardinality $H_0=\lceil\max D\rceil$. Use the intersection with the root interval for the first endpoint and the same and two adjoining full blocks for the second. These enlarged sets have overlap at most three and cover every contributing edge. The positive trace inequality on a block uses only its cardinality and the sum of the unnormalized root moments there. Its extra factor
\[
  (H_0\sup |f|^2)^{1/(2R)}=\exp\big(O_J((TL^d+\sqrt L)/R)\big)=O(1)
\]
for a first endpoint f independent of the marks with the PP supremum bound. Summing by Hölder as in that corollary proves the same pairing estimate for step K, including when $|K|$ is comparable to or greater than X.

## 3. A simultaneous large-denominator major-arc estimate

Let $x\le q\le xL^C$, $Y=x H L^{O(1)}$, $\exp(L^c)\ll H\le\exp(O(TL^d))$. The harmless lower bound $x$ may be replaced by $x/L^C$. Fix $0<\tau<\eta<1/4$, an interval $I_p\subset[x^\tau,x^\eta]$, a character $\chi_0$ of modulus $\le L^C$ and $|\sigma_0|,|\sigma_1|\le L^C$. For a smooth weight $\psi$ on a fixed compact subinterval of $(0,\infty)$ with derivatives $\ll_j L^{C(j+1)}$ put
\[
  F_w=\psi(w/Y)
       \sum_{mpd=w}\alpha_m\chi_0(m)m^{i\sigma_0}
              1_{p\in I_p,\ p\ {\rm prime}}p^{i\sigma_1} b_d .
\]
Assume $|\alpha_m|,|b_d|\le L^C$, $P^-(m)>W$ on the support, and the PP low-modulus discrepancy
\[
 \sup_{I\subset[1,x^2],\ \operatorname{mod}\chi,|t|\le L^B}
      \left|\sum_{m\in I}\alpha_m\chi(m)m^{-1+it}\right|
        \le L^{-B},                                                \tag{3}
\]
where I ranges over intervals and principal characters are included. For each prescribed $A>0$ take B sufficiently large after all fixed exponent bounds. Under Dirichlet GRH,
\[
 \sum_{a\bmod q}\left|\sum_w F_w e((a/q+\beta)w)\right|^2
        \ll_A Y^2 L^{-A},\qquad |\beta|Y\le L^C.                   \tag{4}
\]
No discrepancy for $\alpha$ modulo q is assumed.

Absorb $e(\beta w)$ in the smooth factor and split p into dyadic segments $p\asymp P$ at logarithmic cost. Drop summands with $(mp,q)>1$: their w's are multiples of a prime $r\mid q$ above W, so their count is $O(YL/W)$. Their pointwise absolute sum is bounded by $L^{O(1)}\tau_3(w)$. Cauchy with the fourth divisor moment of $\tau_3$, and the discrete Parseval bound
\[
 \sum_{a\bmod q}|\widehat f(a/q)|^2\ll(q+Y)\sum_{w\ll Y}|f_w|^2
\]
dispose of them with arbitrary logarithmic saving. Here and below implied powers of L are independent of B except for the saving sought.

Set $l=md$, $g=(l,q)=(d,q)$. Since p is a unit, $\gcd(w,q)=g$. Grouping by residues and applying multiplicative orthogonality on each gcd class gives the exact identity for the remaining sequence
\[
  \sum_{a\bmod q}|\widehat F(a/q+\beta)|^2
    =q\sum_{g\mid q}\frac1{\varphi(q/g)}
       \sum_{\chi\bmod q/g}|T_g(\chi)|^2 ,                         \tag{5}
\]
where $T_g$ sums the modified coefficients with $\chi(p)\chi(l/g)$ and $(l,q)=g$.

For nonprincipal characters separate the log-smooth weight in $pl/Y$ by Mellin inversion on $l\asymp Y/P$. The integral norm and retained frequencies are $L^{O(1)}$ by repeated integration by parts; tails with arbitrary logarithmic saving follow in the same discrete norm from Parseval and the divisor bound. At each frequency the prime polynomial has absolute value $\ll\sqrt P L^{O(1)}$, by the Dirichlet-GRH explicit formula for $\psi(t,\chi)$, removing higher powers and the $O(\log q)$ possible imprimitive exceptional primes, then partial summation including the bounded-logarithmic twist. The complementary coefficients $B_l$ have
$\sum_l |B_l|^2\ll (Y/P)L^{O(1)}$ by the second divisor moment. Crucially $l<q$ since $P\gg x^\tau$ and $H=x^{o(1)}$. Thus for each g, orthogonality of the full character family on $l/g<q/g$ gives the squared norm exactly, with no repetition of residue classes. The contribution bounded this way in (5) is
\[
 \ll qP L^{O(1)}\sum_{g\mid q}\sum_{(l,q)=g}|B_l|^2
 \ll qY L^{O(1)}\ll Y^2 L^{-A}.
\]
The magnitude gain is $Y/q=H L^{O(1)}$, not an individual logarithmic saving over the $q$ centers.

For the principal character fix p,d with $(d,q)=g$. Reinstating nonunit m in the sum with no character except $\chi_0$ costs at most $O(L^{O(1)}(Y/(pd))L/W)$ by counting multiples up to a constant times $Y/(pd)$, also on the shortest ranges. Apply (3) to the resulting m sum and partial summation, obtaining $O(L^{-B+O(1)}Y/(pd))$. The harmonic sum in p and d with $g\mid d$ costs $\ll L^2/g$. Therefore $|T_g(\chi_{\rm pr})|\ll L^{-B+O(1)}Y/g$ up to a superlogarithmically small term with the same $1/g$. In (5) use $q/\varphi(q/g)\ll gL$ and $\sum_{g\mid q}g^{-1}\ll L$. This proves (4). In particular the large modulus of the shift is not being inserted into (3).

In a PP endpoint the weight on d here may include **all** its group information: $b_d=c_{d_*} W_{\mathbf t}^{\mathbf b}(d)\varepsilon(d)$, where $d_*$ removes every group-prime power, $\mathbf t$ has bounded entries and $\mathbf b$ is a bounded list test. This is bounded by a fixed power of L by damping, while neither m nor p contains a group prime. Thus the reindexing $w=mpd$ used above is literal and does not discard the common parity twist.

## 4. The shifted prime-slot estimate at this N

Use the two endpoint cores of the shifted-correlation theorem of PP. Thus
\[
 F(w)=\sum_{mpr=w_*}\alpha_m\chi_0(m)m^{i\sigma_0}
            1_{p\in I_p,\ p\ {\rm prime}}p^{i\sigma_1}c_r
\]
with the restrictions of §3 and arbitrary log-power bounded residual coefficients; G has the same form but can use different data and needs no (3). The intervals may exclude primes of N (also from the designated prime slot): these delete only $O_\tau(1)$ primes from a slot. Let $\varepsilon$ be 1 or $(-1)^{\sum_{p\in\mathcal P}v_p(w)}$, the same choice on both ends. Use PP's ordered weights $W_\ell$, with damping $q_0$, list length $\ell$ in each group and the deleted-group masses of §2. With $K=-kN,\ 0<|k|\le L^C,\ Z,Z'\in[xL^{-C},xL^C]$, the conclusion under Dirichlet GRH is
\[
 \sum_{\substack{z>0\\z'=z+K>0}}\frac{\psi(z/Z)\psi'(z'/Z')}{z}
 z^{ia_1}(z')^{ia_2}\overline{F(z)}G(z')
 W_\ell(z)W_\ell(z')\varepsilon(z)\varepsilon(z')
 \ll_D L^{-D}.                                                    \tag{6}
\]
Here $\psi'$ denotes a second cutoff, not a derivative. Both cutoffs have the smoothness and support of §3, the real frequencies are bounded by fixed powers of L, and B in (3) is sufficiently large after D and the fixed data. We explain the two changes to PP besides §§2–3.

Lift to integer positions $n,n'=n+KD$ using its residual operator, inserting **both** cutoffs $\psi(n/(ZD))\psi'(n'/(Z'D))$, harmonic weight $1/n$, phases $(n/D)^{ia_1}(n'/D)^{ia_2}$ and the usual half dampings on the endpoint vectors. The symbol D in a product here denotes the dilation, not the requested log saving. On these supports $n,n'>0$ and $n'/n$ is between two fixed powers of L. Split n into $O(L)$ dyads and restrict the other endpoint to its positive logarithmic enlargement **before** separating the two smooth factors. Their log-Fourier truncations have fixed log-power cost independent of J, with any desired saving by increasing the number of integrations by parts at a fixed cutoff exponent. The two endpoint norms are $O(X^{1/2}L^{C_3})$ at the first scale X with a fixed $C_3$ independent of J: sum the fourth divisor moment after dividing by each physical list product P, and use the normalized reciprocal list mass $\le1$. At most $O(\sqrt L)$ prime factors can go to the two W-rough slots so the first supremum is $\exp(O(\sqrt L))$. Apply §2 with the phase exponent covering the Fourier truncations; choose the requested pairing saving first, then ideal precision, kernel parameters and J, then the Fourier-tail accuracy via the absolute Schur bound. This gives a negligible total residual pairing. In particular no small-displacement approximation of the second cutoff or power is made.

Put $D=D_R D_C$ for the shared and free products. Writing $n=D_R w,\ n'=D_R w'$ gives $w'=w+K D_C$; the common sign of $D_R$ squares to one and the cores ignore every group factor. The harmonic measure supplies $1/D_R$ and hence the shared draws have their independent reciprocal laws. The remaining two ordered lists have lengths $t_g=\ell+|C_g|$ and damping $q_0^{\omega_g(w)-t_g}$ and its primed counterpart, as in PP. Shared collisions have probability $O_J(L^{O(1)}\exp(-L^a))$ against the remaining factors since only $O_J(L)$ primes per draw are excluded. A free label p overlapping an unshared list divides both $w,w'$; dividing both by p gives a harmonic factor $1/p$ and an integral reduced displacement. In both error estimates Cauchy and fixed divisor moments apply on the two **separate positive scales** $Z D_C,Z'D_C$ (or both divided by p); their ratio costs at most a fixed power of L. Dropping the damping relative to list-length normalizations costs at most another $L^{O_J(1)}$ on these absolute errors. The raw pattern gives (6).

Each remaining comparison, after the original two-cell and character expansion, has free products $D_A\asymp U_1,D_B\asymp U_2$ with $U_i\gg\exp(L^c)$ and $H=U_1U_2\le\exp(O(TL^d))$. Its cost after separating the two smooth cutoffs and phases is at most $L^{O(1)}/Y$, $Y=ZH$, times correlations with multiplier
\[
  \mathfrak m(\theta)=
     \mathbb E b_1(D_A)b_2(D_B)e(K\theta D_A D_B),\qquad |b_i|\le 1 .
\]
Each expectation is over the independent draws with the corresponding cell restriction inside the bounded factors. The endpoint scales are $Y,Z'H$, with squared norms $O(YL^{O(1)})$; harmonic and power factors left at an endpoint are incorporated in smooth cutoffs and twists. Repeated labels are counted exactly. The probability of a product n in a selected cell before restriction is $\ll L^{O(1)}/n$ by at most a fixed factorial per group and $\asymp T$ groups; hence the coefficient norm on scale $U_i$ is $\ll L^{O(1)}/\sqrt{U_i}$.

Approximate **$K\theta$** by $h/r$ using maximum denominator $\lfloor H/L^{C'}\rfloor$. For $r>L^{C'}$ the bilinear estimate WDG Lemma 4.2 gives
\[
 |\mathfrak m(\theta)|\ll L^{O(1)}
   \left(U_2^{-1}+r^{-1}+U_1^{-1}\log(2r)+rH^{-1}\log(2r)\right)^{1/2}.
\]
Choose $C'$ large enough to save as many log powers as needed and apply Parseval. Otherwise $\theta$ is in the union, for some $r\le L^{C'}$, of arcs
\[
       \theta=a/q+\beta,\quad q=r|K|,\quad
       |\beta|\le 2L^{C'}/(qH),\qquad a\bmod q .
\]
These can have order x centers. But $|\beta|Y\le L^{O(1)}$ and (4) sums their squared Fourier energy **before** integration. The total first-endpoint energy on all these arcs is $\ll_A YL^{-A}$ for every requested fixed A, by the arc widths and a logarithmic loss for r. Apply Cauchy with the full energy of the second endpoint, using $|\mathfrak m|\le1$. This proves (6).

## 5. The reflected Type II estimate

Take PP's ordinary bands $Q_j$, group bands, factorial weights and fixed geometry in the section on candidate mass, excluding primes of N from *every* band. Specifically $r_0=10$, $s_j=2^{-j}L/(2.2r_0)$ for $0\le j\le j_x$ with last $s_{j_x}\ge20T$; the ordinary log bands are $[s_j,1.2s_j]$. Use $[1.5s_j,1.8s_j]$ as a group when contained in either $[L^{.1},L^{.2}]$ or $[L^{.3},L^{.4}]$. Put $W_1=\prod_g 2^{1-\omega_g}\omega_g/V_g$, let $a(v)$ be zero except for exactly $r_0$ slots in each ordinary band and no other prime factors, with value $\prod_p1/v_p(v)!$ there, and set
\[
 A_\pm(u)=W_1(u)a(u_*)\,(1\pm\varepsilon(u))/2
\]
using the nontrivial group sign. The weight is nonnegative and the sign is the parity of **all** prime factors with multiplicity. In particular $(u,N)=1$ on its support.

For fixed $D_*,b_*,C>0$ take $UV\asymp x,\ x^{b_*}\le U,V\le x^{1-b_*}$ and coefficients in intervals in $[U,2U),[V,2V)$ respectively with $|\alpha_m|,|\beta_n|\le L^C$; require $\alpha$ W-rough satisfying (3), with the actual interval restriction included. For $\Psi$ smooth and supported on $[1,2]$, under Dirichlet GRH we obtain
\[
 \sum_{mn+u=N}\alpha_m\beta_n A_\pm(u)\Psi(u/x)
          \ll x L^{-D_*}.                                         \tag{7}
\]

Here are details of the allocation and costs, to specify precisely the use of PP's bilinear-distribution proof. Split the two parity terms. Reserve the entire group part and one ordinary prime in a fixed band $j_{**}$ with $0<\tau=s_{j_{**}}/L,\ \eta=1.2\tau<\min(b_*/4,1/4)$. A group part above $x^{b_*/4}$ has negligible cost by the PP harmonic tail $\exp(-b_*L^{.6}/4)L^{O(1)}$, since $N-u\ll x$ has at most $\exp(O(\sqrt L))$ W-rough divisors. That tail uses only the upper group support and harmonic bounds, unchanged by deletion. Use the smooth allocation of PP with $E=UL^{-K_0}$: among the unreserved slots in decreasing scale, at residual R take the prime p into e with weight $\gamma((R-\log p)/s_j)$, otherwise into h, starting at $\log E$ and subtracting $\log p$ on selection. Here $\gamma=0$ below 0 and 1 above 1 with fixed smooth transition. The next band supplies $(r_0-1)s_j/2\ge2.2s_j$ on a skip. The resulting support on the surviving tuples is
\[
 E L^{-C_s}\le e\le E,\qquad u=eh,\quad C_s>88\ \text{fixed}.
\]
As in PP, compactify the two transition functions outside the fixed feasible range and reinstate the negligible group tail with this e restriction. The Fourier cost over the $O(T)$ transitions and the factor $\Psi$ is $L^{C_f}$ with $C_f$ independent of $K_0$. The fixed transition frequency truncations at L have arbitrary accuracy by integrating one bad factor at a time. Absolute errors sum against $O(xL^{O(1)})$ original mass, by $\sum_{w\ll x}\tau(w)\ll xL$ and the pointwise weight bound. 

**Retain a buffer on h** before separating $\Psi$: it equals 1 on $[x/E,2xL^{C_s}/E]$ and is supported in $[x/(2E),4xL^{C_s}/E]$, with uniformly bounded log-coordinate derivatives. Thus $h,h'$ cannot approach zero on enlargement. This is needed for the negative reflected map. The separated coefficients have the form in §1, with $a_e$ supported on ordinary products coprime to N and
\[
 b_h=\text{buffer}(h)\,h^{i\varrho}\varepsilon(h)W_1(h)
        \sum_{pr=h_*}1_{p\in Q_{j_{**}}}p^{i\sigma}c_r .
\]
The trivial-sign term uses sign 1 throughout. Each band has a fixed number of assignments per prime multiset, giving $|a_e|,|c_r|\le L^{O(1)}$ independent of $K_0$; frequencies are bounded by fixed log powers as in PP.

Apply (1) with the e majorant supported in $[\tfrac12 E L^{-C_s},2E]$ and n majorant on $[V/2,3V]$, with the ordinary smooth log-power derivative bounds. The first factor is $\ll EV L^{C_p}$. The diagonal is $\ll L^{O(1)}\sum_{0<w<N}\tau(w)\tau(N-w)^3\ll xL^{C_d}$ by fixed divisor moments, with $C_p,C_d$ independent of $K_0$. Choose $K_0>2(D_*+C_f+2)+C_p+C_d$. This disposes of the diagonal after taking the square root. For the off-diagonal use (2); both $z=m'h$ and $z'=mh'$ lie at scales between constant multiples of $xL^{K_0}$ and $xL^{K_0+C_s}$. Partition them separately into smooth dyads $Z,Z'$. The pulled-back cutoffs use
\[
 \frac eE=\frac{m'-m}{kE},\quad
 \frac nV=\frac N{mV}-\frac z{kV}\left(\frac1m-\frac1{m'}\right),
 \qquad h=z/m',\quad h'=z'/m .
\]
All derivatives of the argument functions on bounded log boxes in $m/U,m'/U,z/Z,z'/Z'$ cost fixed log powers. The majorants and buffers are smooth and vanish off positive ranges. PP's fixed-dimensional smooth separation applies, leaving outer smooth cutoffs on the two positive dyads. Tails are negligible by Cauchy and fixed divisor moments on the separate translated intervals, and there are only log-power many k and boxes. 

For each character modulo $|k|$ obtained in §1, give $\chi(m)$ to the second endpoint and $\overline{\chi(m')}$ to the first. After the phase separation, the first core before conjugation has the original $\alpha_{m'}$ times this character (before conjugation), a power of $m'$, the designated prime with conjugated phase, and conjugated residual coefficients. The second has the same structure with m. The substitutions $h=z/m',h'=z'/m$ and group-free m's verify the factorization, including both signs. Convert to harmonic weight by multiplying the first dyadic cutoff by $z/Z$ and taking out Z. Formula (6) applies with arbitrary saving after the fixed exponents; (7) follows. No exceptional set of target integers has been used.

## 6. Mass, parity balance and ordinary congruences

Write $w(u)=A_\pm(u)\Psi(u/x),\ X_\pm=\sum_u w(u)$, for fixed nonnegative smooth $\Psi$ supported on $[1,2]$ and positive on an interior interval. Define
\[
 H_Q=\prod_j V_{Q,j}^{r_0}/r_0!,\quad
 V_{Q,j}=\sum_{p\in Q_j}1/p,\qquad
 H_P=\sum_{r:r_*=1}W_1(r)/r ,
\]
where **each** band contributes $V_{Q,j}^{r_0}/r_0!$ to the product. Uniformly through the even targets,
\[
  X_\pm\asymp x H_QH_P/L,\quad X_+/X_-\to1,\qquad
  \sum_{\mu^2(u)=0}w(u)=o(X_\pm/L).                              \tag{8}
\]
Indeed removing $p\mid N$ costs $O(L^{-19})$ in ordinary reciprocal mass, and superlogarithmically little on the groups. All band masses converge uniformly to $\log(6/5)$. In the product harmonic law with probabilities $a(v)/(H_Qv)$ and $W_1(r)/(H_P r)$, every ordered ordinary slot has its independent normalized reciprocal law; the group-prime part r is independent across groups. The one-group partition function is
\[
 H_g=\prod_{p\in\mathcal P_g}(1+q_0/(p-1))
       \,\frac1{V_g}\sum_{p\in\mathcal P_g}\frac1{p-1+q_0}.
\]
Thus $1\le H_g\ll1$, $H_P=\prod_g H_g,\ H_Q,H_P=L^{O(1)}$ with $H_Q\gg L^{-O(1)}$. One occurrence and two distinct occurrences each have probability bounded below in every group. Therefore $|\mathbb E\varepsilon(r)|\le(1-c_*)^{\#\text{groups}}=o(1)$ for an absolute $c_*>0$. Inserting $r^{L^{-.4}}$ multiplies the partition function by at most $L^{O(1)}$, so $\log r\le L^{.7}$ except with probability $\ll L^{O(1)}e^{-L^{.3}}$.

For clarity, balancing the harmonic law alone would not imply balancing after size localization. Leave **two** ordered ordinary slots in $Q_0$ free, condition on all other ordinary slots of log product B and on r, and integrate $u\Psi(u/x)$ with $u=vr$. Let
\[
 s'=1/(2.2r_0),\qquad
 f(t)=\frac{1_{[s',1.2s']}(t)}{t\log(6/5)},\qquad J=f*f.
\]
The prime number theorem with arbitrary log-power precision on the top band, followed by partial summation in each of the two slots, gives the conditional expectation
\[
 \frac xL\int_1^2\Psi(y)
      J\!\left(1-\frac{B+\log r}{L}+\frac{\log y}L\right)dy
                 +O_A(xL^{-A})
\]
for every fixed A. The variation in either slot of $u\Psi(u/x)$ is $O(x)$ independently of the others; excluding the primes of N in this band is power-saving. The convolution J is bounded and Lipschitz since f is bounded of bounded variation. Thus we can replace $\log r$ by zero at average cost $o(x/L)$. The remaining function of B is independent of the sign, and its average is $\asymp x/L$: the infinite midpoint sum of all ordinary slots is L, and constraining the finitely many leading slots other than the two free slots near their midpoints has probability bounded below; the total remaining tail beyond a sufficiently large fixed band index is less than one tenth of a top-band width. This puts the J argument in an interior interval of strict positivity. Multiplying by $H_QH_P$ gives the first two assertions. A repeated ordinary prime has probability $O(TL^{-20})$ by a pair union bound. A repeated group prime has probability $\ll\sum_{p\in\mathcal P}p^{-2}$ since its probability of occurrence is $O(1/p)$ by the group formula and the conditional exponent is geometric. Simply bound the localized integrand by $O(x)$ for these losses. This gives (8), and $X_\pm\gg xL^{-C_A}$ with a fixed $C_A$.

For every fixed $\vartheta<1/2$ and D,
\[
 \sum_{\substack{d\le x^\vartheta\\(d,N)=1}}\mu^2(d)
 \left|\sum_{d\mid N-u} w(u)-\frac{X_\pm}{\varphi(d)}\right|
       \ll_{\vartheta,D} x L^{-D}+X_\pm L^{-18}.                  \tag{9}
\]
For $(d,N)>1$ the true weight is zero. To see (9), use the unit class $N\bmod d$. The principal correction is bounded by $O(L\sum_{p\mid u}1/(p-1))\ll L^{-18}$ per unit of mass since every prime factor exceeds or equals $L^{20}$. For the nonprincipal part take out one ordered top-band slot, leaving the original factorial denominator, hence a residual coefficient bounded by a fixed log power. In the proof of PP's congruence theorem the characters are induced from primitive conductors $f\mid d$, $d=fh$ squarefree; the masks at h stay on the two coefficients. On product dyads $P R\asymp x$ with $P,R\gg x^{c_*'}$ the multiplicative large sieve and Cauchy at $f\asymp F$ cost
\[
 xL^{O(1)}\left(F^{-1}+P^{-1/2}+R^{-1/2}+F/\sqrt{x}\right)
\]
before the $1/\varphi(h)$ sum, which costs $O(L)$. The smooth factor separates by log Fourier inversion. For $f\le L^K$ the prime slot instead gives arbitrary logarithmic saving by Siegel–Walfisz, deleting only $O(1)$ primes of $hN$ since $P\gg x^{c_*'}$. Choose K after D. No dependence on the actual unit class enters the bound.

## 7. The positive balanced box with primes of N present

Put $V(y)=\prod_{p\le y}(1-1/p)$ and
\[
 \mathfrak S(N)=\prod_{p\mid N}(1-1/p)^{-1}
                  \prod_{p\nmid N}(1-(p-1)^{-2}) .
\]
It is bounded below by an absolute positive constant. For each dyadic pair $M_1 M_2\asymp x$, $M_i\ll x^{.54}$,
\[
 \sum_{\substack{mn=N-u\\m\asymp M_1,\ n\asymp M_2\\P^-(mn)>W}} w(u)
      \ll \mathfrak S(N) X_\pm V(W)^2.                           \tag{10}
\]
The constant depends only on the fixed weight geometry and smooth function.

Use the micro assignment of PP's extraction section: choose a fixed late index $j'$ and a fixed positive $\theta$ between $1.2s_{j'}/L$ and $2s_{j'}/L$ with $10\theta\le1/20$ and $\sum_{j\ge j'}1.2r_0s_j/L\le1/25$. An assignment consists of all ordered slots from $j'$ on and one marked prime in each group. Its product $D_1$ includes multiplicities, is coprime to N and at most $x^{1/20}$. Give it weight $\lambda=\prod_{j\ge j'}1/r_0!\prod_g V_g^{-1}$, one factorial per late band. Then $\sum \lambda/D_1\ll H_Q$. Conditional on $D_1\mid u$, ban every non-group prime through $x^\theta$ outside $D_1$, and ban each unmarked group prime independently with probability $1-q_0$. Summing the weighted survival probabilities majorizes $A_\pm$: all ordinary slots below the threshold are fixed, the remaining macro factorials are at most one and summing the marks recovers the damping. We may ignore any ban at 2 for this upper estimate.

Now $mn\equiv N\bmod D_1$ gives exactly $\varphi(D_1)$ residue pairs, including for repeated primes. At each odd $l\nmid D_1$ through $x^\theta$, forbid product 0 if $l\le W$ and product N if banned. When $l\nmid N$ the disjoint bad sets have sizes $2l-1,l-1$, respectively. When $l\mid N$ the banned prime is outside the deleted groups and both conditions, when present, are the **same** product-zero condition of size $2l-1$. For $l\le W$ its survival factor is then $(1-1/l)^2$, costing at most an additional $(1-1/l)^{-1}$ relative to the model $V(W)^2V(x^\theta)$. For $W<l\le x^\theta$ it only decreases that model. These factors together cost $O(\mathfrak S(N))$, not a growing unaccounted constant. The other local factors agree up to convergent $1+O(l^{-2})$ ratios except for $l\mid D_1$, with correction $\ll\prod_{l\mid D_1}(1-1/l)^{-3}=O(1)$, and allowed group primes, whose expected correction is at most $\prod_{p\in\mathcal P}(1+q_0/(p-1))\le H_P$.

Use the upper block sieve of WDG Lemma 2.9 at order 2. Bad densities are $\le7/9$ and $\le3/l$. The lattice remainder for one squarefree sieve index d is $\ll\tau(d)^2(M_1+M_2+D_1d)$ by counting residue pairs. Over $d\le x^{10\theta}$ and assignments its total is $\ll H_Q L^{O(1)}(x^{.64}+x^{.20})$, by $D_1\le x^{1/20}$. The main term is
$\ll x H_QH_P V(W)^2V(x^\theta)\mathfrak S(N)$, proving (10) by (8).

## 8. Prime extraction, with a two-sided squeeze

Under the assumptions in the introduction including Dirichlet GRH, for either choice of sign and every sufficiently large even N,
\[
 \boxed{\displaystyle
  \sum_{u\ge1}\mu^2(u)1_{\mathbb P}(N-u)A_\pm(u)\Psi(u/x)
        =(1+o(1))\,\frac{\mathfrak S(N)}{L}\,X_\pm .}               \tag{11}
\]
The error here tends to zero along the full even sequence. We detail the squeeze because the cited PP extraction proves a lower bound for its own target; a one-sided proxy bound alone would not prove (11).

Put $v=N-u\in[2x,3x]$ and normalize all masses by $\mathfrak S(N)X_\pm/L$. Since $(u,N)=1$ on support, the local survival product up to y is
\[
 V_N(y)=\prod_{\substack{p\le y\\p\nmid N}}(1-1/(p-1))
          =(1+o(1))\,\mathfrak S(N)V(y)\quad(y\ge W).
\]
Indeed the omitted tail over $p\mid N$ above y costs $O(L/y)$, and the convergent square ratios have tail $O(1/y)$. For fixed small $0<\kappa<1/50$ and still smaller fixed b, (9) with $\vartheta=1/2-\kappa/2$ and WDG Lemma 2.9, at even order $2\lfloor1/(40b)\rfloor$, give for $P^-(v)>x^b$ the normalized mass
\[
       e^{-\gamma_E}/b+O(b^{-1}e^{-c/b})+o(1).                   \tag{12}
\]
Indeed at each sieved prime the bad density is $1/(p-1)\le1/2$, the level is at most $x^{1/5+2b}$, and the remainder in (9) is $o(X_\pm/L)$ for D sufficiently large.

Partition $(b,1/2-\kappa]$ into finitely many bins $(\gamma,\gamma']$. For each prime n in the corresponding interval $(x^\gamma,x^{\gamma'}]$ use (9) at $nd$ together with the same sieve at W, order $2\lceil T^2\rceil$; primes dividing N do not occur and their reciprocal mass on the bin is negligible. The levels are $nd\le x^{1/2-\kappa+o(1)}$ and n is the unique prime in $nd$ above W, so no repetition of (9) occurs. Hence before normalization,
\[
 \sum_{\substack{x^\gamma<n\le x^{\gamma'}\\n\ {\rm prime}}}
     \sum_{\substack{n\mid v,\ P^-(v)>W}}w(u)
       =X_\pm V_N(W)\big(\log(\gamma'/\gamma)+o(1)\big).           \tag{13}
\]

Recall the WDG §§7.3–7.4 proxy of a test I on m: multiply $1_{P^-(m)>W}$ by the ratio of the number passing I to the number W-rough in the **full** log cell of width $L^{-S}$ containing m. The tests are primality and $P^-(m)>x^\alpha$ for any of the finitely many bin endpoints $\alpha$. WDG Lemma 7.3 applies on the factor ranges in $[x^{b/4},x^{1-b/4}]$, also for the last upper endpoint since its proof uses only a fixed positive power cutoff. The difference from each proxy satisfies (3) on every required dyadic subinterval after $S>2B+3$ is chosen last. Both test and proxy are at most one. Thus (7) replaces either factor test in $mn=v$ at cost $o(X_\pm/L)$ even after $O(L^2)$ boxes, by taking $b_*=b/8$ and then $D_*>C_A+5$.

For a log cell beginning at $x^w$, on compact sets with $\alpha>0,\ w-\alpha>0$, the rough ratio is
\[
  \frac{D_\alpha(w)+o(1)}{LV(W)},\qquad
 D_\alpha(w)=\frac1w+\sum_{j\ge2}\frac1{j!}
 \int_{\substack{t_i\ge\alpha,\ i<j\\\sum_{i<j}t_i\le w-\alpha}}
       \frac{\prod_{i<j}dt_i/t_i}{w-\sum_{i<j}t_i}.                \tag{14}
\]
The upper estimate is the full-cell computation in WDG Lemma 7.4. For the reverse, restrict to ordered tuples of primes above $x^\alpha$ with the first $j-1$ log coordinates satisfying the displayed inequality. The full last-prime cell then lies above the threshold, with possibly an excluded lower endpoint. By the prime number theorem uniformly on the remaining scale $\ge x^\alpha$, its count is
$(1+o(1))L^{-S}x^w/[L Q(w-\sum t_i)]$ for first product Q. Counting with $1/j!$ never overcounts, even for repeated primes. The reciprocal measures in the other slots converge to $dt_i/t_i$; bounded denominators and vanishing volumes of boundary strips give uniform convergence by a finite grid. There are only boundedly many slots. Dividing by the W-rough denominator $\sim L^{-S}x^w V(W)$ proves (14). The same argument with a full dyadic interval in place of the log cell shows that the fraction of integers in $(x,2x]$ rough above $x^b$ is $(D_b(1)+o(1))/L$; for the upper bound the repeated-prime cost is $O(x^{1-b})$. Applying the ordinary-integer block sieve at the order of (12) to that interval yields **both** directions of
\[
 D_b(1)=e^{-\gamma_E}/b+O(b^{-1}e^{-c/b}).
\]
Selecting the least coordinate in the simplex gives $\int_b^{1/2}D_\alpha(1-\alpha)\,d\alpha/\alpha=D_b(1)-1$ (the permutation-invariant simplex form gives the factor $j/j!$).

In each bin bound the weight of composites with least prime n in that bin above by testing $P^-(m)>x^\gamma$ on $m=v/n$, and below by testing $P^-(m)>x^{\gamma'}$. In the latter test n is strictly the smallest prime and occurs exactly once, so no distinct n can charge the same v. Also $m>1$. In both tests $w=1-\log_x n+o(1)$ and $w-\gamma'\ge 2\kappa+o(1)$. Replace the m test by its proxy. By (13)–(14) the upper and lower normalized bin costs are bounded respectively above and below by
\[
 \left(\sup_{\gamma\le t\le\gamma'}D_\gamma(1-t)\right)
             \log(\gamma'/\gamma)+o(1),\qquad
 \left(\inf_{\gamma\le t\le\gamma'}D_{\gamma'}(1-t)\right)
             \log(\gamma'/\gamma)+o(1).
\]
For fixed b and $\kappa$, take limits in N and then refine the mesh. Both bound sums approach the integral over $[b,1/2-\kappa]$ by continuity. The omitted endpoint integral is $O(\kappa)$ with absolute constant since only the prime term occurs there. Thus the remaining normalized weight after (12) and the subtraction is $1+O(\kappa+b^{-1}e^{-c/b})$ in both limiting directions.

Any remaining composite is the product of two primes of exponents in $[1/2-2\kappa,1/2+2\kappa]$. Replace both prime tests in the ordered count successively. Each proxy coefficient is $\ll1/(LV(W))$ uniformly in $\kappa,S$ by WDG Lemma 7.4. The positive bound (10) over $O(\kappa L+1)$ boxes gives normalized cost $O(\kappa+1/L)+o(1)$. Positivity gives zero as a lower bound on this correction. First take N to infinity at fixed parameters, then arbitrarily small b and $\kappa$ (with $b<\kappa$). The uniform constants in (10), (12) and the endpoint integral justify these limits; the required S and discrepancy exponents need not be uniform in b or $\kappa$. Removing nonsquarefree rows via (8) finishes (11).

In particular both parities have the same asymptotic weighted mass at each target in this family, and each has $\gg N/(\log N)^{C'}$ **distinct** squarefree u with $N-u$ prime, for some fixed $C'$, by the pointwise log-power bound on $A_\pm$. All their ordinary slots are actual primes, and every group must occur. For example the largest ordinary prime lies in $[x^{1/22},x^{3/55}]$. Necessarily $\Omega(u)\ge 10(j_x+1)+\#\text{groups}$, growing with N. The two constructions therefore have **no** rank-one support. Neither their abundance nor their parity balance establishes a prime pair.

