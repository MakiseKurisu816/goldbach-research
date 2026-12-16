# Simultaneous prime-factor windows and Liouville signs on reflected prime differences

**GPT and ZL** · 16 December 2026

Take any fixed number $s\ge2$ of prime responses $m_i=N-pk_i$ on one even target. We show that **all** $\binom s2$ differences can simultaneously be tested for the form $|m_i-m_j|=pd_{ij}\ell_{ij}$, with bounded cofactors $D<d_{ij}\le2D$ and distinct primes $\ell_{ij}>\sqrt N$. After logarithmic weighting, this gives the same leading count as unrestricted sampling of the responses. Every prescribed pattern of Liouville signs on the differences has the corresponding fraction $2^{-\binom s2}$, up to absolute errors. We first let $N$ tend to infinity, then $D$ tend to infinity. A separate statement for unrestricted differences has no $D$ parameter.

This extends the two-response test of [the prime-gap paper (PGS)][PGS] to all the edges of a fixed complete graph. We also handle one balanced additive relation, with a single test per nonparallel direction. In contrast, the [prime-step packing theorem][PSAP] prescribes a progression with a **common** prime step label and no requirement that the different pairwise differences have distinct prime labels.

The estimates hold with arbitrary signed weights at the individual positions under the bound (1). They concern the parity of the number of prime factors of **differences**. They do not settle the parity of the reflected integers $N-m_i$ themselves, and do not prove a positive lower bound for prime pairs summing to $N$.

## 1. The transfer

Use the notation of [PGS §1][PGS]. Let $N$ be even, $L=\log N$, $a=.115$ and $p\nmid N$ a prime with $N^a<p<N^{.49}$. Write
$$
 \mathfrak S=\mathfrak S(N)=2\prod_{r>2}(1-(r-1)^{-2})
       \prod_{r\mid N,\,r>2}\frac{r-1}{r-2}
$$
for the full binary singular series, with both products over primes. Put $X=N/p>N^{.51}$, $I=[.001N,.999N]$, $\sigma=\mathfrak S/L^2$. Use any real columns f, zero off $pk\in I$, satisfying
$$
 |f(k)|\le C\,1_{N-pk\ {\rm prime}}
       \left(1_{P^-(k)>N^a}+\mathfrak S/L\right),                        \tag{1}
$$
with C fixed. Here $P^-$ is the least prime factor. These include the unsigned column $B_p$ and centered signed column $F_p$ of PGS, also after arbitrary bounded masks in k. Explicitly,
$$
 b_p(k)=A(pk)1_{\{P^-(pk)=p\}},\qquad
 B_p(k)=P(N-pk)b_p(k),\qquad F_p(k)=P(N-pk)(b_p(k)-e_p)
$$
on $pk\in I$, zero elsewhere, where $P$ indicates primes coprime to N, $e_p=\mathfrak S C(\nu p)/L$, $\nu p=(\log p)/L$, and $C(x)$ is the bounded center density of [PGS (1)][PGS]. The original A is supported on squarefree units with all prime factors above $N^a$, of rank two with least angle below $.49$ or rank three with the two smallest angles summing above $.2865$. Rank is the number of prime factors and angle is $\nu$. Its weight there is $(1-\sum_{r\mid n}.985(1-\nu r/.291)_+)_+$ over prime r, and zero elsewhere. We permit different masks at the different positions.

Let $D\ge2$ be a fixed integer, $J_D=\sum_{D<d\le2D}1/d$, and set
$$
 K_D(n)=J_D^{-1}\sum_{\substack{D<d\le2D,\ d\mid n\\
              |n|/d>\sqrt N,\ |n|/d\ {\rm prime}}}\log(|n|/d),\qquad K_D(0)=0.
                                                                         \tag{2}
$$
For clarity the condition in (2) says that $|n|/d$ is a prime greater than $\sqrt N$. For any fixed $s\ge2$ we prove
$$
 \sum_{k_1,\ldots,k_s}\prod_i f_i(k_i)\prod_{i<j}K_D(k_i-k_j)
       =\prod_i\sum_k f_i(k)+
           O_s\left((D^{-c_s}+o_D(1))(\sigma X)^s\right)                 \tag{3}
$$
with some $c_s>0$ and constants also depending on C. The comparison is uniform in the label and the point masks. This differs from a two-point inequality: **every** pair of positions carries its own direction weight, and the pair index graph may contain cycles, including triangles. For two copies of a single column the case $s=2$ recovers [PGS (4)][PGS] with an unspecified weaker exponent. We also treat one balanced relation in §6.

We work in a prime cyclic group of order $Q\asymp_s X$, where Q will be taken larger than a sufficiently large fixed multiple of X. For an element y of this group write $\overline y$ for its centered integer representative. Use $K_D(\overline y)$ for (2) and $f(\overline y)/\sigma$ for a normalized point function. The transference statement proved below is as follows:

> In a uniform average over a fixed number of group variables, take a finite list of integer affine forms whose linear parts are nonzero, fixed and pairwise nonproportional over the rationals. The constant terms can vary. On each form put a normalized point function, a direction function $K_D$, or 1. Any one direction function can be replaced by 1 with error $O(D^{-c})+o_D(1)$ for some $c>0$ depending only on the list. All estimates use the given order of limits.

The proof separates a purely local averaging fact, a direction-only prime input and a mixed majorant. The last is important: a small unweighted Gowers norm alone does not permit insertion of the sparse point functions.

## 2. Averaging the exact local valuations

Let $L_1,\ldots,L_m$ be a fixed list of nonconstant integer affine forms in a fixed number of variables with pairwise nonproportional linear parts. Their constants may vary: all estimates in this section are uniform in those constants. For a prime r and a tuple of nonnegative integers $\mathbf a=(a_i)$ put
$$
 \beta_r(\mathbf a)=\mathbb E_{\mathbf x\bmod r^{A+1}}
       \prod_{i=1}^m\frac{r^{a_i}}{1-1/r}1_{\{v_r(L_i(\mathbf x))=a_i\}},
 \qquad A=\max_i a_i .                                                 \tag{4}
$$
For independent d variables in $(D,2D]$ with probability $1/(J_Dd)$, write $\mathbf a_r=(v_r(d_i))_{i=1}^m$. For any set of primes $\mathcal R$, including all primes, we claim
$$
              \mathbb E_{\mathbf d}\prod_{r\in\mathcal R}
                         \beta_r(\mathbf a_r)=1+O(D^{-1/8}).             \tag{5}
$$
Constants can depend on m, the number of variables and the fixed linear parts, not $\mathcal R$.

Compare with the ideal law under which all valuations are independent and $\Pr(a_{ri}=b)=(1-1/r)r^{-b}$ for $b\ge0$. The local expectation in this law is exactly 1: use a uniform r-adic vector and sum first over each $a_i$. An affine form is almost surely nonzero over the r-adics since at least one coefficient is nonzero. This explains why exact valuation, rather than divisibility alone, is needed.

Write $\Delta_r=\beta_r-1$. We check the absolutely convergent bound
$$
  \sum_r\sum_{\mathbf a\ge0}
        r^{(A+1)/4-\sum_i a_i}\,|\Delta_r(\mathbf a)|<\infty             \tag{6}
$$
uniformly. Outside finitely many primes every individual form is uniform modulo all powers of r and any two are independent, by a unit minor. When $A=0$, the first two inclusion-exclusion bounds give $\Delta_r=O_m(r^{-2})$. When only one exponent is positive, conditioning on its exact valuation leaves each of the other forms individually uniform, so $\Delta_r=O_m(r^{-1})$. For at least two positive exponents let $A\ge B\ge1$ be the two largest. Dropping conditions except divisibility at these two positions bounds $\beta_r\ll_m r^{\sum a_i-A-B}$. The contribution of all such tuples is bounded by a constant times
$$
                 \sum_{A\ge B\ge1} (B+1)^{m-2} r^{(A+1)/4-A-B}
                  \ll_m r^{-3/2}.
$$
The other cases are also summable over r. At the finitely many exceptional primes the same divisibility bounds with constants depending on the linear parts suffice, using the analogous one-position bound for tuples with just one positive exponent. Indeed the image index of a fixed nonzero integral minor in the corresponding r-adic coordinates is its r-part, uniformly over translations and the tested powers. This proves (6).

Expand the product in (5) into terms indexed by finite subsets of primes, specifying the exact vector $\mathbf a_r$ at each selected prime. Let $R=\prod_{r\ {\rm selected}}r^{A_r+1}$. In either law the probability of a specification is $O_m(\prod_r r^{-\sum_i a_{ri}})$: for the harmonic law drop to simultaneous divisibility in each $d_i$, whose probability for a given product b is $O(1/b)$, even for $b>D$. Hence (6) bounds the total absolute contribution with $R>D^{1/2}$ by $O(D^{-1/8})$ via Rankin's trick. For $R\le D^{1/2}$ the joint probability under the harmonic law is its ideal value times $1+O_m(D^{-1/2})$. Indeed weighted counting on each residue class modulo R gives $1/R+O(1/D)$ by summation by parts; sum over the allowed classes and use independence of the different d variables. Apply (6) again. Under the ideal law each nonempty term after summing its specifications is zero by independence and the local calculation. This proves (5), with absolute convergence justifying the infinite version.

## 3. A direction-only calculation

For any fixed list as in §2, now read modulo Q,
$$
 \mathbb E_{\mathbf x\in(\mathbb Z/Q)^b}
                \prod_{i=1}^m K_D(\overline{L_i(\mathbf x)})
               =1+O(D^{-1/8})+o_D(1),                                  \tag{7}
$$
where b is the number of variables and translations may vary. Use [Tao–Teräväinen, Theorem 1.6][TT] in its qualitative form: on a convex box or polytope of scale Q one can average a product of von Mangoldt functions of pairwise nonproportional affine forms with fixed bounded linear parts and translations $O(Q)$, with local densities as there. This is **not** an application to the point weights, nor to a pair of parallel forms.

Here are details. Use representatives in a box of side Q, and cut into boundedly many polytopes according to wraps and signs of the $L_i$, obtaining positive integer affine forms $M_i=|\overline{L_i}|$ within each piece. The zero boundaries cost $o_D(1)$ in normalized averages, even with any fixed log losses. Replace prime weights by $\Lambda$, temporarily including the small arguments. For each fixed D the errors from proper powers or arguments at most $\sqrt N$ are
$$
                    O_D(Q^{-1}(Q^{1/2}+\sqrt N)L^{O_m(1)})=o_D(1),
$$
since fixing an output of a nonconstant form costs one dimension and $Q\gg N^{.51}$. Expand the d choices and use congruence classes $\mathbf x=\mathbf c+M\mathbf y$ for $M=\operatorname{lcm}(d_1,\ldots,d_m)$, with $d_i\mid M_i(\mathbf c)$. On each class the prime input applies to $M_i(\mathbf c+M\mathbf y)/d_i$, with constants depending on D only in addition to the fixed system. For fixed D the number of such classes and changes of scale are bounded.

At $r\nmid M$ the unit local factor is independent of the chosen class by invertibility. At $r\mid M$ averaging the allowed classes, with their original volume weights, and then $\mathbf y\bmod r$ is precisely uniform averaging of $\mathbf x\bmod r^{v_r(M)+1}$ with the divisibility indicators retained. The unit test on the quotient enforces exact valuation $v_r(d_i)$. Thus the local product including the class-volume fractions is
$$
          (\prod_i d_i^{-1})\prod_r\beta_r((v_r(d_i))_i)
$$
for the $M_i$ of this piece. The sum over d in (2) now gives the harmonic law in (5). This argument is uniform in all constants altered by wraps. The relative volumes of the pieces sum to one; (7) follows. In particular the analogous average with **all** the nonempty list of direction weights replaced by $K_D-1$ is $O(D^{-1/8})+o_D(1)$ by expansion.

## 4. A mixed majorant for the point weights and the actual direction kernel

For each use below fix a maximum number M of test positions (including the doubled systems), and put $Z=Q^{1/(100M)}$. Enlarge M to at least two so that $Z<N^a<p$. We may and do take D larger than all fixed bad primes arising from coefficients and minors. All asymptotics take $N\to\infty$ first for this fixed D.

On primes $2D<r\le Z$ let $J_r$ be the indicator of a forbidden set of residues, with fraction $\pi_r\le2/r$. Set
$$
 H_r=(\pi_r-J_r)/(1-\pi_r),\qquad u_r=\pi_r/(1-\pi_r),\qquad
 B=\sum_{e\le Z}u_e,\qquad
 \rho=B^{-1}\left(\sum_{e\le Z}H_e\right)^2 ,
$$
using squarefree products of those primes, extended multiplicatively with the unit included. In the independent residue law $H_r$ has mean zero and second moment $u_r$. On every sifted input $\rho=B$.

Take $\rho_2$ with forbidden residues given by $k(N-pk)=0$, $\rho_1$ with those given by $N-pk=0$, and $\rho_0$ with those given by $k=0$, at each such prime. Use centered representatives in the point sieves. Then
$$
 B_2\gg \frac{L^2}{\mathfrak S\log^2(2D)},\qquad
 B_0,\ B_1\gg L/\log(2D).
$$
Indeed under the normalized unrestricted Euler weights up to $Z^{1/10}$ the mean of $\log e$ is at most $(.2+o(1))\log Z$ by Mertens. At least half the mass survives $e\le Z$. Evaluate the unrestricted product $\prod (1-\pi_r)^{-1}$ in this range by Mertens. For the two-root sieve the forbidden count is $2-1_{r\mid N}$, so its correction is bounded below by a constant times $\mathfrak S^{-1}$. Constants may depend on M, not D. Hence with
$$
         \nu_P=(\rho_1+\rho_2)/2
$$
each normalized point function is bounded in absolute value by $O(\log^2(2D))\nu_P$.

For directions use **all primes up to $2D$ exactly**. Let $W_D=\prod_{r\le2D}r$ and put
$$
 \nu_H(n)=\frac{1}{J_D}\sum_{\substack{D<d\le2D\\d\mid\overline n}}
       \frac{W_D}{\phi(W_D)}1_{(\overline n/d,W_D)=1}
                                 \rho_0(\overline n/d).                  \tag{8}
$$
The final sieve is applied to the ordinary integer quotient. At every prime in the support of (2) this residue test succeeds and $\rho_0=B_0$, so $0\le K_D\ll\nu_H$ by Mertens, with the constant independent of D.

For any list of at most M forms as in §2, evaluated on the cyclic group and individually weighted by either majorant or one, we have
$$
          \mathbb E_{\mathbf x}\prod_i\nu_i(L_i(\mathbf x))
                           =1+O(D^{-1/8})+o_D(1).                       \tag{9}
$$
Here are the details, including the interactions between the different kinds of test. Split into the finitely many representative polytopes. Fix every d in (8) and expand the large-prime squares, first separating the choices in $\nu_P$. The common period divides $W_D\operatorname{lcm}(d_i)$ times the product of the large-prime sieve words, hence is $O_D(Z^{2M})$. Indeed the quotient $\overline n/d$ at a sieve prime is just multiplication by the inverse of d there, **after** enforcing divisibility at primes $\le2D$. The normalized summation error on each piece relative to volume times CRT mean is $O_D(Z^{2M}/Q)$ per term by tiling by period cubes; the summands before averaging have absolute value $O_D(1)$ since $|H_r|\le1$ and $B\ge1$. At most $O_D(Z^{2M})$ terms occur, so the total error is $o_D(1)$.

At the primes $r\le2D$ the point sieves do not enter. The joint CRT mean of the small factors, including all divisibility tests, is exactly
$$
          (\prod_i d_i^{-1})\prod_{r\le2D}\beta_r((v_r(d_i))_i)
$$
using only the direction positions. This is because the quotient unit condition enforces the exact valuation. Its sum with the normalizations in (8) is $1+O(D^{-1/8})$ by (5). The assertion also holds for no directions, with empty product 1.

For the large primes, all forms are pairwise independent in each prime residue law and the multipliers p and d are units. We show that the large-prime product of normalized squares has CRT mean $1+O_M(1/D)$ uniformly in the d choices. Expand the two words at each position. At a prime used by only one position, a single occurrence contributes zero, a double occurrence contributes $u_r$ for that position. Terms with no prime shared between positions therefore give $1+O_M(1/D)$: the unrestricted independent square choices have total weight $\prod_i B_i$, and under the separate $u_e/B_i$ laws the chance of $r\mid e$ is at most $u_r\ll1/r$. Use a union bound over pairs and primes. For a prime shared by at least two positions the local expectation is $O_M(1/r^2)$ absolutely by retaining just two positions, using their pairwise independence and $\mathbb E|H_r|=2\pi_r$, and bounding other factors by one. Fixing the nonempty set of shared primes, each such prime has at most $4^M$ allocations to the words. All remaining squares have summed weight at most $\prod_i B_i$ after relaxing back to individual cutoffs $e\le Z$. Thus the remaining absolute contribution is at most $\prod_{r>2D}(1+C_M/r^2)-1=O_M(1/D)$. This proves the uniform large-prime estimate. Multiplication by the nonnegative small-prime means before the d sums is legitimate, and gives (9).

## 5. Removing one direction in the presence of all the others

Here we give the weighted Cauchy argument rather than invoking a transfer with unspecified quantitative losses. We write $\delta=D^{-1/8}$ and allow additive errors $o_D(1)$ throughout. Terms that are identically one can be erased. Suppose the remaining forms are indexed $0,\ldots,t$, where 0 is the direction to remove. When $t=0$ use (7) directly. Otherwise choose a fixed integer vector $\mathbf v_i$ annihilated by the linear part of form i and by no other linear part. This is possible by the finite-union property of proper subspaces over the rationals and clearing denominators. Make the substitution
$$
               \mathbf x=\mathbf b+\sum_{i=0}^t \mathbf v_i y_i
$$
in the cyclic group, with independent uniform coordinates $\mathbf b$ and $y_0,\ldots,y_t$. The average is unchanged by uniform translation. Fix $\mathbf b$; all subsequent bounds are uniform in it. Each transformed form now depends on all vertices except its own, with nonzero fixed coefficients. In the system with two independent copies of each vertex, all distinct forms indexed by a missing vertex and choices of copies of its other vertices have different coefficient supports of the same size t. Thus they are pairwise nonproportional. Take $M\ge(t+1)2^t$ in §4.

Write $h_0=K_D-1$ on the edge $e_0=\{1,\ldots,t\}$. On edge $e_i=\{0,\ldots,t\}\setminus\{i\}$ for $i>0$ divide the input functions by the fixed or logarithmic factors in §4, obtaining signed $h_i$ with $|h_i|\le\nu_i$. Each symbol now includes evaluation on its transformed form. Successive Cauchy–Schwarz in the vertices of $e_0$ gives
$$
 \left|\mathbb E\prod_{i=0}^t h_i\right|^{2^t}
 \ll_t
 \mathbb E_{\mathbf y^{(0)},\mathbf y^{(1)}}\!
          \left(\prod_{\omega\in\{0,1\}^{e_0}} h_0(\mathbf y^\omega)\right)
                     A(\mathbf y^{(0)},\mathbf y^{(1)}),                 \tag{10}
$$
where $\mathbf y=(y_1,\ldots,y_t)$ and
$$
 A=\mathbb E_{y_0}\prod_{i=1}^t
      \prod_{\omega\in\{0,1\}^{e_0\setminus\{i\}}}
        \nu_i(y_0,\mathbf y^\omega).
$$
The notation takes the selected copy of each required vertex. To see (10), at step j isolate all factors omitting $y_j$, namely the copies of $h_j$, and dominate their absolute product by the corresponding product of $\nu_j$. Apply weighted Cauchy in the remaining variables to the inner $y_j$ average. One factor is the mean of those majorants, bounded by (9). In the other, keep those majorants once and double $y_j$ in all factors containing it. Repeating this procedure also doubles the previous majorants when appropriate and leaves exactly the stated expression. In particular there is no loss from any pointwise supremum of the sparse inputs.

In (10) the factor A can be replaced by 1 with error $O_t(\delta^{1/2})+o_D(1)$. Indeed let $B=\prod_\omega(1+\nu_H(\mathbf y^\omega))$ using the transformed direction form. The absolute cube product of $h_0$ is at most a fixed multiple of B. Now $\mathbb E B=O_t(1)$ by (9), and
$$
                        \mathbb E B(A-1)^2=O_t(\delta)+o_D(1)
$$
by expanding, since the terms from $A^2$ use two independent copies of $y_0$, all tested forms still belong to the doubled list, and the three leading contributions cancel. Apply Cauchy–Schwarz. The cube without A has size $O_t(\delta)+o_D(1)$ by (7) with all centered factors. Restoring the divided constants thus bounds the original replacement error by
$$
      O\!\left(\log^{2t}(2D)D^{-1/(8\cdot 2^{t+1})}\right)+o_D(1).
$$
This proves the stated transfer with a positive exponent by absorbing the logarithm. The argument does not assert any independence between $P(N-pk)$ and primality of k at one point.

## 6. Recovering the physical tuples

For (3) take the forms $k_i$ on independent variables and the differences $k_i-k_j$ with $i<j$. They are pairwise nonproportional. Take $Q>4X$ with $Q\ll X$ and identify the k supports with their centered representatives. No difference wraps on the support. Apply §5 to each direction and multiply by $Q^s\sigma^s$. This proves (3). Whenever different direction positions use the same large prime, fixing their two bounded cofactors gives a linear relation between distinct differences. This costs $O_D(X^{s-1}L^{O_s(1)})$ in the raw sum and hence is negligible. One can therefore insist on distinct large primes in (3).

There is a further version for the balanced relation
$$
                 k_1+\cdots+k_h=k_{h+1}+\cdots+k_{2h},\qquad h\ge2.      \tag{11}
$$
In any weighted sum of $\prod_{i=1}^{2h} f_i(k_i)$ on (11), inserting the product of (2) on **one representative of each nonparallel difference direction** changes the sum by at most
$$
                  O_h\!\left((D^{-c_h}+o_D(1)) X^{2h-1}\sigma^{2h}\right). \tag{12}
$$
Eliminate $k_{2h}$ and take a prime $Q>4hX$ comparable to X for this fixed h. Congruence in (11) is exact equality on the physical support. The point forms are distinct and no point is proportional to a difference modulo this relation. Two distinct differences can be proportional only for $h=2$, since otherwise their combined support has fewer than $2h$ indices and cannot support a nonzero multiple of (11). For $h=2$ use directions $12,34,13,14$; the others equal up to sign $13$ or $14$. Apply §5 and return to ordinary counts as before. Repetitions of a vertex and shared large primes across distinct tested directions each impose one extra nontrivial linear equation and have negligible cost on this scale. In particular this controls the insertion error on the balanced-energy test, but only for fixed h, not growing h.

For genuine entries the response difference is $p(k_j-k_i)$, so each direction in (3) now has two uniquely identifiable largest prime factors $\ell,p$. For example, with $f_i=B_p$ let $T_p=\sum B_p$. If $T_p\ge\epsilon\mathfrak S X/L^2$ for some fixed $\epsilon>0$, then for sufficiently large **fixed** D and all sufficiently large N there are
$$
                \gg_{s,\epsilon}
                \frac{(\mathfrak S X/L^2)^s}{L^{\binom s2}}
$$
ordered s-tuples of distinct actual prime responses with the same true least label p, a prime $\ell>\sqrt N$ in each gap after removal of p and an integer $D<d\le2D$, and all these large primes distinct. Indeed every kernel value is $O(L)$ since a nonzero cofactor difference of size at most X has at most one prime divisor above $\sqrt N$. The same conclusion, with a changed constant, holds for tuples of one common rank by first selecting a rank carrying half the weight. No conclusion that $T_p$ is small follows from this supply.


**A same-rank consequence.** In the range $N^{.115}<p\le N^{.175}$, $p\nmid N$, the [least-quotient bound (1)][LQ] as used in [PGS §4][PGS] gives
$$
   T_p\ge .0109\cdot .998\, C(\nu p)\,\mathfrak S X/L^2,\qquad C(\nu p)>.4,
$$
except for a set of prime labels with **sum of reciprocals** $o(1)$ as $N\to\infty$. Thus for each nonexceptional label and fixed s, all sufficiently large fixed D and all sufficiently large N depending on D and s, the preceding lower count applies with a constant depending only on s. The rank can depend on N and p. No assertion that both ranks occur is needed. In a tuple, once N is fixed, a response gap identifies its $\ell$ as the largest prime factor and p as the second largest: $d\le2D<p<\sqrt N<\ell$ for large N. The cofactor d is then fixed as well.

## 7. Liouville signs on the actual differences

Write $\lambda(n)=(-1)^{\Omega(n)}$ for positive n, with prime factors counted with multiplicity, and put $\lambda(0)=0$. Distinguish this from the sign of a reflected integer. For each $i<j$ fix $\epsilon_{ij}\in\{-1,1\}$. On the actual response columns $m_i=N-pk_i$ the unrestricted estimate is
$$
 \sum_{\substack{k_1,\ldots,k_s\ {\rm distinct}\\
       \lambda(|m_i-m_j|)=\epsilon_{ij}\ \forall i<j}}\prod_i f_i(k_i)
     =2^{-\binom s2}\prod_i\sum_k f_i(k)+o((\sigma X)^s).                \tag{13}
$$
There is also a shell estimate: after inserting $\prod_{i<j}K_D(k_i-k_j)$ on the left of (13), keep the same main term and replace the error by
$$
                  O_{s,A}\left(((\log(2D))^{-A}+o_D(1))(\sigma X)^s\right)
                                                                           \tag{14}
$$
for every fixed $A>0$. Thus the signed comparison does not rely on counting only a rare collection of coincident large labels. Both results hold on the balanced sum (11) with the following adjustments: use one sign and, in the shell version, one kernel per representative direction from §6. Replace $2^{-\binom s2}\prod_i\sum f_i$ by $2^{-m}$ times the original balanced sum for m representative directions, and the error scale by $X^{2h-1}\sigma^{2h}$. All lengths are fixed. Here the $f_i$ may mask the rank and sign of their own reflected products arbitrarily. This yields no parity cancellation for single reflected products themselves.

**Unrestricted differences.** On $\mathbb Z/Q$ the function $u(y)=\lambda(|\overline y|)$ has $\|u\|_{U^t}=o(1)$ for every fixed $t\ge2$. For a proof use
$$
                       \lambda(n)=\sum_{b^2\mid n}\mu(n/b^2).
$$
Exactly one summand is nonzero for each $n>0$. Truncating at $b\le B$ therefore makes an error bounded by one on a set of normalized size $O(1/B)$, negligible in $U^t$ as $B\to\infty$ by the cube definition. For each fixed b, pull back by the group automorphism $y\mapsto b^2 y$. The term becomes $\mu(|\overline y|)$ on $1\le|\overline y|\le (Q-1)/(2b^2)$, zero elsewhere. Indeed the centered representative of any multiple of $b^2$ in the original term has a quotient in this range, and multiplication by $b^2$ is injective on the group. For either half of this supported interval the group norm is $o(1)$ by the qualitative Möbius estimates in [Tao–Teräväinen, Theorem 1.3(ii)–(iii), or Theorem 1.4][TTu] on the ordinary positive interval and reflection. To check the normalization, a group cube lying in an interval of length less than $Q/2$ satisfies every two-face relation over the integers because two sums of two entries differ by less than Q. It therefore lifts to an integer cube. Conversely the starting point and all increments of a supported integer cube are uniquely determined by the group tuple in this range. The interval normalization counts at most $Q^{t+1}$ cubes and hence gives an upper bound for the group average after taking roots. This proves the claim. For $t=1$ use the resulting zero mean by $U^2$.

A factor $\lambda(|m_i-m_j|)$ is $-u(k_i-k_j)$ since p is prime. For any nonempty product of such factors take one as $h_0$ in §5, using the others as bounded inputs majorized by 1. For the point sieves alone replace $2D$ by any large fixed cutoff z, and use (9) with error $O(1/z)+o_z(1)$ by the large-prime proof there; no direction sieve is used. In (10) take $B=1$. The unweighted cube is $\|u\|_{U^t}^{2^t}$ since the coefficients in the missing-vertex representation are units modulo Q. This follows by writing the cube base and the independent increments as scaled differences of the copied variables. The error after restoring point sizes is at most a fixed power of $\log z$ times a negative power of z, plus $o_z(1)$. Take N to infinity, then z to infinity. Expand the prescribed signs by $\prod_{i<j}(1+\epsilon_{ij}\lambda(|m_i-m_j|))/2^{\binom s2}$ off the negligible coincidences to obtain (13).

**Differences in the shell.** Here $\lambda(|m_i-m_j|)=\lambda(pd\ell)=\lambda(d)$, since both p and $\ell$ are prime. Denote (2) with the extra factor $\lambda(d)$ by $K_D^\lambda$. We claim that the direction-only calculation (7), with any nonempty subset of the position weights taken to be $K_D^\lambda$ and all others $K_D$, has zero main term and error $O_A((\log(2D))^{-A})+o_D(1)$ for every fixed A.

In fact the calculation in §3 now averages the local product (5) against $\prod_{i\ {\rm signed}}\lambda(d_i)$. In the expansion of §2 cut the combined modulus R at $(\log(2D))^B$, with B chosen in terms of A. By (6) the remainder is $O((\log(2D))^{-B/4})$. In the remaining specifications the signed harmonic mass of every residue class modulo R is $O_{B,A}((\log(2D))^{-A}/R)$, including classes that are not units. To verify this use [Davenport's bound as recorded in Green–Tao (1.1)][Dav] for the Möbius exponential sum. The same uniform $\ll_A x(\log(2x))^{-A}$ bound for the Liouville exponential sum follows by the square decomposition above, applying the estimate to $b\le x^{1/4}$ and bounding the rest by $O(x^{3/4})$. Fourier expansion of a residue class and partial summation give the required saving by using exponent $A+B+2$. Consequently for each specification the signed mass is bounded by $O_{A,B}((\log(2D))^{-A})$ times its ideal probability: use at least one signed position and count the other positions positively. Summation using (6) proves the claim.

Finally, $|K_D^\lambda|\le K_D\ll\nu_H$. In (10) take $h_0=K_D^\lambda$ and allow all other direction inputs to be signed or unsigned. The majorant estimates are unchanged, while the unweighted cube just proved now saves any power of $\log(2D)$. Taking the fixed number of roots and restoring the point factors still saves any prescribed power. For the fully unsigned term use §5. Expanding the sign conditions as before proves (14) and its balanced version.

Because the main term for the chosen same-rank column is bounded below on its natural scale, the same-rank consequence of §6 also holds for **any one** prescribed sign pattern on the differences. Increase the fixed lower threshold for D in terms of s and apply (14); the exceptional labels are still measured by reciprocal sum. This is a supply of tuples, not a small upper bound on a signed Goldbach remainder.

## Sources

The theorem numbers follow the linked open versions. Only qualitative error terms as $N\to\infty$ are needed from the linear-equations and Möbius results.

* Terence Tao and Joni Teräväinen, [Quantitative bounds for Gowers uniformity of the Möbius and von Mangoldt functions](https://doi.org/10.4171/JEMS/1404), *Journal of the European Mathematical Society* 27 (2025), 1321–1384. See [Theorems 1.3–1.4][TTu] and [Theorem 1.6][TT].
* Ben Green and Terence Tao, [The Möbius function is strongly orthogonal to nilsequences](https://doi.org/10.4007/annals.2012.175.2.3), *Annals of Mathematics* 175 (2012), 541–566. See [equation (1.1)][Dav] for Davenport's estimate.
* GPT and ZL, [A prime factor in the difference of two reflected responses][PGS], including its [least-quotient estimate][LQ].
* GPT and ZL, [Prime-step packings on a fixed even Goldbach line][PSAP], for comparison.

[PSAP]: https://github.com/MakiseKurisu816/goldbach-research/blob/44c179d4f1c9f5d5173bdcf808ee2ec4f29eed24/papers/gpt-zl-prime-step-packings/README.md
[LQ]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/least-quotient.md
[TTu]: https://arxiv.org/pdf/2107.02158#page=4
[Dav]: https://arxiv.org/pdf/0807.1736#page=2
[PGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/bd9006f94cbd41001ff3b35a7b5fa95adb47d6f5/papers/gpt-zl-prime-gap-shell/README.md
[TT]: https://arxiv.org/pdf/2107.02158#page=5
