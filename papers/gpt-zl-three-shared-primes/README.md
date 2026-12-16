# Three shared primes and an equal-rank pair on a fixed even line

**GPT and ZL** · 16 December 2026 · Research preprint

For every sufficiently large even integer $N$, we find more than $10^{-5}\mathfrak S(N)N/\log^2 N$ disjoint pairs of representations as a sum of two composites. The two representations in each pair have exactly three common prime factors. On one side the ranks are both three, and on the other side they coincide in $\{2,3,4\}$. The two residual differences have a common prime step after removing explicit multipliers. We first obtain a lower bound uniform under simultaneous selection of three actual prime factors and a fixed residue. We then compare prime differences on the resulting progression with the allowed small-modulus classes, even after arbitrary deletions.

The same argument gives an alternative with only two possible multipliers unless a marked triangle count is positive. It does not force an odd circuit or a representation by two primes.

## 1. Supports and statements

Let $N$ tend to infinity through even integers. Put
$$
 I=[.001N,.999N],\qquad \xi=.998,\qquad L=\log N,\qquad \nu x=\log x/L,
$$
$$
 \mathfrak S(N)=2\prod_{\ell>2}\left(1-\frac{1}{(\ell-1)^2}\right)
 \prod_{\ell\mid N,\ \ell>2}\frac{\ell-1}{\ell-2},\qquad H=\mathfrak S(N)N/L^2,
$$
where the products run over primes. Write $P^-$ for the least prime factor, with $P^-(1)=\infty$, and $\omega$ for the number of distinct prime factors, also called the rank. All endpoints of a row are squarefree and coprime to N. Take prime marks $p,r,q$ prime to N, pairwise distinct, in the ranges
$$
 .1351<\nu p\le .153,\qquad .173<\nu r\le .186,\qquad .1351<\nu q\le .145.
$$
A bridge record is
$$
 m=pru,\quad n=qv,\quad m+n=N,\quad m,n\in I,\qquad
 u\text{ prime},\quad P^-v>N^{.170},\quad \omega(n)\in\{2,3,4\}.      \tag{1}
$$
Here is how these records fit the count W of [NL §1][NL]. Give an ordered row $(n,m)$ the weight $B(n)A(m)$, where B indicates ranks 2 through 4 with least prime angle above .1351, and A equals
$$
 \left(1-.985\sum_{\ell\mid m,\ \ell\ {\rm prime}}(1-\nu\ell/.291)_+\right)_+
$$
on the following support, and is zero elsewhere. All angles on the right exceed .115, and m has either rank two with smallest angle below .49 or rank three with its two smallest angles summing to more than .2865. Both B and A require squarefree units to N. In W, when the least angle of n is at most .173, exclude rows with $m=abj$ where a and b are primes with $.245<\nu a<.49$, $\nu b\ge.51$ and $P^-(j)>\exp((\log L)^3/3)$. As in NL, W is the retained sum divided by H.

In the **original orientation** $n\to m$, this is an actual outside row: the left n is in the two-to-four support B, its least prime is q and the right has actual least p and second r. Since $\nu u\ge .661-o(1)$, no prime of m is in $(.245,.49)$ in angle, so the two-giant gate is absent. Its original slim weight is
$$
        A(m)=.985(\nu p+\nu r)/.291-.97>.072 .
$$
The triple is determined by this oriented row. There is no claim of disjointness from other lower estimates on W.

For each triple fix $1\le u_0\le q$ with $pru_0\equiv N\bmod q$, put $v_0=(N-pru_0)/q$ and write
$$
 u=u_0+qt,\qquad v=v_0-prt,\qquad X=N/(prq)\ge N^{.516},\qquad H_X=H/(prq).
$$
For any **fixed** positive d, a residue t modulo d is admissible if both forms are units to d. Their number for large N is
$$
 \Phi(d)=d\prod_{\ell\mid d}(1-r_\ell/\ell),\quad r_\ell=2-1_{\ell\mid N}
$$
on primes, by determinant $-N$. If $B_e(p,r,q)$ denotes the count in (1) at an admissible class $t=e\bmod d$, then outside a set of triples of total reciprocal mass $o_d(1)$, simultaneously in all these e,
$$
                    B_e(p,r,q)\ge .398\,H_X/\Phi(d).                 \tag{2}
$$
Here and below reciprocal mass means $\sum 1/(prq)$. In particular (1) supplies more than $.000253H$ oriented records and a contribution above $.000018$ to W for all sufficiently large N.

**Pair theorem.** Moreover there are more than $10^{-5}H$ **disjoint pairs** of such rows, disjoint even modulo reflection. Within each pair, all three marks agree, both q endpoints have the same actual rank, and both p,r endpoints have rank three. Number the rows so $u_2>u_1$. Then
$$
 u_2-u_1=q c\ell,\qquad v_1-v_2=pr c\ell,\qquad
 c\in\{6,12,18,30\},\quad \ell\text{ prime},\qquad c\ell\ge X/L^7.       \tag{3}
$$
The residuals $u_1,v_1,u_2,v_2$ are pairwise coprime. Thus the only primes shared between the two rows are precisely $p,r,q$. The chosen multiplier may vary between pairs. In particular this is not an assertion that any one of these multipliers, named in advance, works on every large even line.

## 2. A classical joint-mask estimate

Use dyads $U,W_0$ with $UW_0\asymp N$, $U,W_0\ge N^\epsilon$ for some fixed $\epsilon>0$. Let $k\le N^{.49995}$ be a modulus, coprime to N and d. Let $b\mid k$ be a preload which is a product of at most two primes above $N^{.13}$ and satisfies $b\le U N^{-\epsilon}$. Up to arbitrary bounded coefficients on $(b,k)$ consider the discrepancies
$$
 \sum_{i\sim U,w\sim W_0}\alpha_i\beta_b(w)
    \left(1_{iw\equiv N\bmod k}-\frac{1_{(iw,k)=1}}{\varphi(k)}\right).       \tag{4}
$$
Here $i\sim U$ and $w\sim W_0$ denote dyadic intervals; both sequences are bounded by fixed constants, and the first is the unweighted prime indicator or the convolution of two such indicators at primes each above a fixed power, with separate interval restrictions, with possible restrictions to fixed unit classes modulo d and to units modulo N. The second can depend on b arbitrarily. The sum of absolute values of (4) over $(b,k)$ is $O_{d,A}(N L^{-A})$ for any fixed A. Fixed powers of L in the coefficients are also allowed by increasing A.

Expand the discrepancy over nonprincipal characters of k, induced by primitive $\chi$ of conductor f, and put $k=fh$. Keep the unit condition to h in each leg. At $1<f\le L^{C}$ the i leg saves any log power by Siegel–Walfisz, fixing the second prime when necessary. The fixed d and the conductor are coprime, so a unit class restriction does not remove the cancellation; primes dividing h or N cost only $O(L)$ exclusions in a prime interval. Summation costs only fixed log powers since the weights are $1/\varphi(fh)$, with at most a bounded number of possible b's in k. Choose C sufficiently large for the large-conductor estimates, and the small-conductor log savings last.

For $f\asymp F>L^C$, fix h and write $g=(b,f)$, $b'=b/g\mid h$, fixing $b'$ and a dyad $g\asymp G$. Apply Cauchy to the two character sums using $1/\varphi(fh)\le L^{O(1)}/(F\varphi(h))$. On the i leg f occurs at most a bounded number of times since g is a divisor made from at most two primes above $N^{.13}$. The large sieve gives a squared cost $O((U+F^2)U)$. On the other leg fix g before applying the large sieve: only multiples of g occur. Precisely, for a sequence $c_w$ and primitive characters,
$$
 \sum_{\substack{f\asymp F\\g\mid f}}\frac f{\varphi(f)}\sum_{\chi\bmod f}^{*}
     \left|\sum_w c_w\chi(w)\right|^2
 \le\sum_{\substack{f\asymp F\\g\mid f}}\sum_{a\bmod f}^{*}
     \left|\sum_w c_w e(aw/f)\right|^2
 \ll (W_0+F^2/g)\sum_w|c_w|^2 .
$$
The first inequality is primitive Gauss expansion followed by complete orthogonality, and the spacing in the second is at least $g/(4F^2)$. The coefficients here are $\beta_{gb'}(w)1_{(w,h)=1}$, independent of f. Summing over g gives $O((GW_0+F^2)W_0)$. Thus, apart from $L^{O(1)}/\varphi(h)$, the total is at most a constant times
$$
       N\sqrt G/F+\sqrt{NU}+\sqrt{NW_0G}+\sqrt N F .
$$
Use $G\ll F$, $W_0G\ll N^{1-\epsilon}$ and the upper modulus limit, then sum dyads, $b'\mid h$ and $1/\varphi(h)$. This proves the claim. It does not put any of the masked positions on the SW leg.

## 3. Sieve and debit with the same arbitrary triple mask

Take any subset of the triples, with one assigned admissible class e for each selected triple. This prescribes the unit classes of u and v modulo d. They are equivalent on actual rows with $pru+qv=N$, and the assignment can be split into finitely many class pairs. The estimates below give absolute errors uniform over **all** such assignments, at fixed d. Use the ordinary linear sieve at total exponent $.4999$, including the indicated preloads, omitting primes of d and N.

First measure $pru$ with u prime. Preload q and lower-sieve v to $z=.170$ at residual level $R=.4999-\nu q\in[.3549,.3648)$. In (4) the SW leg is u with exponent at least $.661-o(1)$, the second leg is $pr$, and $b=q$. The masks are fully retained on these latter coordinates. For each fixed triple before sifting, the source density from u is $\xi/(1-\nu p-\nu r)$ per unit harmonic $pr$ and unit $N/L$; the fixed class contributes a further $1/\varphi(d)$. The q preload contributes $1/(q-1)$. At the remaining primes off Nd the local rate is $1/(\ell-1)$, except for the moving contacts discussed below. In units of $H_X/\Phi(d)$ the lower main is at least $\xi f$, where
$$
              f=\frac{2}{.3648(.6920)}\log\frac{.3549-.170}{.170}.
$$
This is the ordinary lower at $2<R/z<4$, taking adverse endpoints.

Now subtract all unwanted $qv$ with four or five **further** prime factors above $N^z$; six are impossible. Measure $qv$, retaining its assigned v class, and preload $pr$ on the opposite side. Use the two smallest primes of v as the SW product in (4), at an exponent greater than .340 and at most $.8649/2+o(1)$, by ordering. This strictly exceeds $\nu(pr)\le.339$. The remaining primes, including q, are on the other leg, so once again the joint mask is permitted. Upper-sieve u through exponent $R'/3$ with $R'=.4999-\nu(pr)\ge .1609$; every prime u of concern survives. The angular density of v with j primes per harmonic q mass and $N/L$ is
$$
 \frac{\xi}{1-\nu q}T_j((1-\nu q)/z),
 \qquad T_1(s)=1_{s>1},\quad T_{j+1}(s)=\int_j^{s-1}T_j(t)\,dt/t
$$
with empty integrals zero. This identity for ordered prime angles follows by multiplying by the sum of the angles over their total and integrating the marked position; it already includes the factorial. The fixed v class contributes $1/\varphi(d)$, and the preload $1/\varphi(pr)$. Thus the upper debit on the same normalization is at most $\xi V$, where
$$
               V=\frac{2}{.1609(.8550)}
                    \sum_{j=4}^5 T_j(.8649/.170).
$$

Here are details ensuring the same normalization and error terms in both estimates. The fixed residue class is imposed on the measured free prime in the first sieve; in the second, split its v product into finitely many tuples of classes modulo d with the prescribed product. True unit residues in each tuple have the ordinary PNT main. Off d, the local product of the rates $1/(\ell-1)$ for primes not dividing N is the ordinary linear-sieve product giving $\mathfrak S(N)$ by Mertens, multiplied by
$\prod_{\ell\mid d,\ \ell\nmid N}(1-1/(\ell-1))^{-1}$ because the missing root is already avoided. Together with the class factor this gives $1/\Phi(d)$ since
$$
       \varphi(d)\prod_{\ell\mid d,\ \ell\nmid N}(1-1/(\ell-1))=\Phi(d).
$$
No extra unit-density factor is inserted. The preload denominators may be replaced by $1/q,1/(pr)$ with a relative negative-power error. When a sifting prime is also in a preload, keep the true modulus including the extra power; the local rate at that prime becomes $1/\ell$. If a measured prime occurs in the sift, the principal unit condition deletes this contribution. All these contacts have total main error $O(N^{1-\epsilon_0})$ for a fixed $\epsilon_0>0$ after log losses: each costs the extra reciprocal of a prime above a fixed power in the harmonic modulus sum, which otherwise has only log growth. The same applies if the measured product meets the preload; one can sum reciprocal prime pairs with the equality imposed. All actual powers or target-prime contacts on surviving rough integers cost a negative power by their positive angle floor. In particular the rough forward survivors with a repeated prime in v may simply be removed before the reverse count.

For (4) subdivide the prime slots and the preload using intervals of relative width $L^{-B}$, B fixed sufficiently large. In the first application the product $pr$ recovers its two labels by disjoint ranges; in the second the long coefficient sums over all its remaining prime tuples with the assigned mask, with bounded rank and multiplicity. This permits even an arbitrary choice of the class e depending on all three labels, because after splitting by class the remaining mask sees only the preload and the second leg. The radial, ordering and angular boundaries are paid by the usual log-fine collars: a slot in a relative $O(L^{-B})$ interval above a fixed power has reciprocal sum $O(L^{-B}+N^{-\epsilon_0})$ even over integers. For measurement boundaries one can use complete inner and outer source boxes with the nonnegative survivor indicator before sieving; the principal collar mass tends to zero. If opening the endpoint-dependent sieve levels, take the lower end of the residual level in each preload box, and in the reversed application use that same level divided by three as the final cutoff. The estimates for all the sieve words therefore involve only (4) and polynomial log costs. The linear sieve in [QRC §4][QRC] or its ordinary upper and lower version gives the scalar formulas above with vanishing errors, uniformly on these fixed compact ratio ranges. The change to a slightly smaller exponent in a box is absorbed in the limit; the reserve between .4999 and .49995 is more than needed. No distribution theorem at a fixed individual triple has been used.

It follows, for any selection and assignment, that the selected count is at least
$$
            \xi(f-V)\sum_{\rm selected}H_X/\Phi(d)-o_d(H).
$$
Use the selection violating (2), taking one bad class per failing triple; the strict slack below gives (2). Let $\Pi$ be the total reciprocal mass of the triples. By Mertens its limit is the product of the three logarithms of the endpoint ratios, since the diagonal $p=q$ and primes of N have negligible cost. Here is a directed check: monotonicity and left denominators in the recurrence give upper endpoints, while the logs use a positive truncated atanh expansion.

```js
const B=10000n,G=100000,Q=10n**12n
function up(x,y){return (x+y-1n)/y}
function lo(x,y){
 const t=(x-y)*Q/(x+y)
 let z=0n
 for(let j=1n;j<60n;j+=2n)z+=2n*t**j/(j*Q**(j-1n))
 return z
}
const n=Math.ceil(8649*G/1700)
let A=0n,E=Array(n+1).fill(0n)
E.fill(Q,G)
for(let k=2;k<=5;k++){
 const F=Array(n+1).fill(0n)
 for(let j=k*G+1;j<=n;j++)F[j]=F[j-1]+up(E[j-G],BigInt(j-G-1))
 E=F;if(k>=4)A+=E[n]
}
const V=up(2n*B*B*A,1609n*8550n),f=2n*B*B*lo(1849n,1700n)/(3648n*6920n)
const W=998n*(f-V)/1000n
const M=lo(1530n,1351n)*lo(186n,173n)*lo(1450n,1351n)/Q**2n
console.log(f,V,W,M)
if(W*1000n<=398n*Q||M*10n**6n<=637n*Q)throw Error()
```
Run this JavaScript with Node.js. The four integers are $665632774788,266038080869,398795504531,637531135$ at scale $10^{12}$. Thus $\xi(f-V)>.39879$ and $\lim\Pi>.000637$. This gives the stated single-row counts with (2) for $d=1$.

## 4. Four local classes and a common prime step

Use a large **fixed** integer Z, and now fix
$$
 d=8\cdot27\cdot25\prod_{7\le l<Z,\ l\ {\rm prime}}l,\qquad
 Y=L^{20},\qquad V(y)=\prod_{l<y}(1-1/l)
$$
over primes. Keep a triple satisfying (2). A set of residues below refers to admissible classes, with the uniform probability on them. For each $c\in\{6,12,18,30\}$ call two classes compatible if
$$
                   v_l(a-b)=v_l(c)\qquad(l<Z)
$$
for every prime l, well-defined modulo d. With independent uniform classes the probability of this event, divided by $V(Z)$, is denoted by $\Gamma_c$. This number is bounded above and below by positive absolute constants. Indeed, at l the probabilities for valuation 0 and for valuation $j>0$ are respectively
$$
 1-\frac1{l-r_l},\qquad \frac{l-1}{(l-r_l)l^j}
$$
at the relevant precisions. Each prescribed small-prime event has uniformly positive probability and the normalized factors at $l\ge7$ are $1+O(l^{-2})$. Conditional on compatibility, both marginal laws are uniform by transitivity, and the conditional averaging operator is a contraction.

For any subset of the bridge rows of the given triple let $U(t)$ denote its indicator and $U_d(a)=\Phi(d)\sum_{t\equiv a\bmod d}U(t)/H_X$. We use the following **uniform under arbitrary deletion** comparison:
$$
 \frac1{H_X^2}\sum_{\substack{t,t'\\ |t-t'|=c\ell,\ \ell>Y\ {\rm prime}}}
    U(t)U(t')\log\ell
 =\Gamma_c\left(\mathbb E_{a,b\ {\rm compatible}}U_d(a)U_d(b)
                     +O(1/Z)+o_Z(1)\right).                        \tag{5}
$$
One can also impose the gap size and coprimalities in (3). The $O$ constant is absolute, not a function of d.

**Proof.** Use the proof of [PGS §4 (6)][PGS] on the free variable up to $X/c$ with either sign and frequency multiplied by c. It replaces the log-prime weight by $1_{P^-\ge Y}/V(Y)$ with additive Fourier supremum error $O(XL^{-20})$; deleting primes up to Y costs $O(YL)$ and $\log X\asymp L$. In that proof the dyads of the free variable start at size $\gg X/L^{40}$; they still have log comparable to L, and the Bonferroni and small-denominator comparison with $Y=L^{20}$ are unchanged. We do not apply a density conclusion for intervals of original length at least $N^{.999}$. Thus by Parseval the normalized error costs $O(X^2 L^{-20}/H_X^2)=o(1)$. On nonzero differences the replacement is exactly compatibility modulo d, times $1/V(Z)$ and the kernel
$$
 K(h)=\prod_{Z\le l<Y}\frac l{l-1}1_{l\nmid h}
$$
at $h=t-t'$. Its value at zero can be set to zero.

For every modulus $D\le N^{.01}$ supported on primes below Y (including powers), $U_D$ is uniformly bounded. In a fixed admissible class there are at most
$$
   O\left((X/D)\mathfrak S(N)L^{-2}D/\Phi(D)+N^{.08}\right)
$$
occupied positions: apply the two-root Selberg upper off D to the two forms through $N^{.005}$ with divisor cutoff $N^{.02}$. Slopes away from D are units over the sifting range, both forms are rough through it, and determinant outside D gives the same $r_l$. The excluded local factors cost $D/\Phi(D)$ and $X\ge N^{.516}$ makes the rounding harmless. For clarity, put $\theta_l=r_l/l$ at sieve primes outside D and use the square of $\sum_{s\le N^{.02}}H_s/\sum_{s\le N^{.02}}w_s$, over squarefree products of them, with $H_l=(\theta_l-I_l)/(1-\theta_l)$, $w_l=\theta_l/(1-\theta_l)$ and $I_l$ the hit indicator for the two forms. On survivors this is one, and on CRT its mean is the reciprocal of the denominator by orthogonality. The denominator is comparable with the full product by Markov, since the unrestricted Euler mean of $\log s$ is at most $(.01+o(1))L$. This gives the bound by Mertens, with rounding at most $O(N^{.08})$ before division since $|H_s|\le 2$ (only 3 can contribute a factor exceeding 1). This bound is uniform in the tested subset.

Independently select each $Z\le l<Y$ with probability $1/(l-1)$ into a squarefree Q. The expectation of $\prod_{l\mid Q}(2-l1_{l\mid h})$ is $K(h)$. Off the diagonal the sum of absolute values over $0<|h|\le X$ for fixed Q is bounded by $2X3^{\omega(Q)}$ by expanding with plus signs. Thus the event $dQ>N^{.01}$ is negligible by Rankin at $1/\log Y$, since the factor $N^{-.01/\log Y}$ beats the log powers from the Euler product, the normalization and the fixed $1/V(Z)$. On retained moduli compatibility already excludes the diagonal.

On admissible CRT probability spaces the remaining expression is exactly the expectation of $\Gamma_c$ times the quadratic form on $U_{dQ}$ of
$$
  A_c\otimes \sigma_Q\bigotimes_{l\mid Q}
                \big(2(1-r_l/l)\Pi_l-\mathrm{Id}_l\big),\qquad
          \sigma_Q=Q/\Phi(Q),
$$
where $A_c$ is the conditional averaging operator on d and $\Pi_l$ is the coordinate average. This follows since $2-l1_{a=b}$ acts as $2\Pi_l-l/(l-r_l)\,\mathrm{Id}_l$. The factors besides $\sigma_Q$ have norm at most one. The components constant on Q project to $U_d$; their scalar expectation is $\prod_{Z\le l<Y}(1-r_l/((l-1)(l-r_l)))=1+O(1/Z)$ up to the negligible tail. The mixed terms vanish by projection.

For the remaining components one needs
$$
 \mathbb E \sigma_Q1_{dQ\le N^{.01}}\|U_{dQ}-U_d\|_2^2
                              \ll 1/Z+o_Z(1).
$$
Here $\mathbb E\sigma_Q\ll1$, and tilting by this multiplier changes the selection probabilities to $l/((l-1)(l-r_l)+r_l)\le2/l$. Make $\lfloor Z/3\rfloor$ copies, independently assigning each prime to at most one copy with this probability for each. With probability $1-o_Z(1)$ the joint product including d is at most $N^{.01}$ by the same Rankin argument at fixed Z. The individually retained profiles are uniformly bounded on the exceptional event. On the complement the differences for all the copies are orthogonal projections of a single bounded profile on the joint modulus, since the auxiliary digit sets are disjoint and each difference has conditional mean zero over its auxiliary digits at fixed d. Their squared norms sum to $O(1)$ by Bessel. This proves (5).

Remove $|t-t'|<X/L^7$ at normalized cost $O(X^2L^{-6}/H_X^2)=o(1)$. Then $\ell\ge X/(30L^7)$, in particular $\ell>N^{.50}$ for all sufficiently large N. The two u primes are distinct. A common prime of $v_1,v_2$ can only be $\ell$ by roughness and the unit condition. For each c and $\ell$ requiring it fixes one class of t modulo $\ell$, hence costs $O(L^7)$ pairs. A contact $u_i\mid v_j$ with $i\ne j$ forces $u_i\mid N\pm prq c\ell$ by the two row equations. This integer is nonzero and of size $O(N)$, and $u_i>N^{.65}$ leaves at most one possible prime of that size, hence $O(1)$ pairs per choice. All these deletions cost $O(X L^8/H_X^2)=o(1)$ after normalization. Within-row coprimality is automatic.

**Packing.** Take any maximal disjoint pairing within the triple using only (3), including the coprimalities, and equal q-endpoint rank. Let $U_j$ be the indicators of the unpaired rows of each rank $j=2,3,4$ on that end. For each j and c the restricted left of (5) is zero. Call a class low if $\sum_j (U_j)_d(a)<.1$. We show at least .24 of the classes are low.

Choose four admissible classes at random as follows. In the 2-coordinate take pairs 12 and 34 equal modulo 4 and different between pairs, all distinct modulo 8. In the 3-coordinate use a common allowed residue modulo 3 with only 13 equal modulo 9, and all distinct modulo 27. At 5 take only 24 equal modulo 5 and all distinct modulo 25. At all larger primes choose four distinct allowed residues. These patterns exist: at 2 there is a single allowed first digit, at 3 at least one, at 5 at least three, and beyond at least five. Randomize by independent uniform permutations of the admissible first digits and of the next digits at each successive node of each residue tree. Each individual class is uniform. Each pair is uniformly compatible at its specified c, by transitivity on pairs splitting at the prescribed depth in every coordinate. The six c's are 12 for 12 and 34, 18 for 13, 30 for 24, and 6 for the other two.

If none is low, assign each class some rank j with profile at least $.1/3$. Two of the four have the same rank. Thus the expected sum of the products of the matching profiles over the six pairs and three ranks is at least $(.1/3)^2$ times the probability that none is low. But that expectation is $O(1/Z)+o_Z(1)$ by (5) and maximality. If the low fraction were below .24, the probability would exceed .04 by the union bound. Fix Z sufficiently large first, then N, to rule this out.

By (2) this pairs at least $.24(.398-.1)H_X/2=.03576H_X$ pairs in each nonexceptional triple. To preclude reuse under reflection, use just the larger in reciprocal mass of the two subfamilies $p<q$, $p>q$, taken consistently over all triples. The reflected orientation, if it occurs, has the reverse inequality. Each retained oriented row has a unique triple. The reciprocal mass in this choice is at least $\Pi/2-o(1)$, so the packed count divided by H exceeds $.03576(.000637)/2>10^{-5}$, as claimed.


## 5. A two-multiplier alternative and the actual missing edge

Let $h_j(p,r,q)$ count the rows (1) with $\omega(n)=j$, divided by $H_X$. For each triple take the maximal pairing of §4 **before** the reflection choice, and write $b(p,r,q)$ for the number of pairs divided by $H_X$. All these functions are bounded by an absolute $K\ge1$, by the same two-root sieve at $D=1$. Write
$$
 M_3=\sum_{p,r,q}\frac{h_3(p,r,q)}{prq},\qquad
 \omega_0=\sum_s\frac1s,\qquad
 T_b=\sum_{p,r,q}\frac{h_3(p,r,q)}{prq}\frac1{\omega_0}\sum_{s\ne p,q}\frac{b(q,r,s)}s,
$$
where s is prime in the q interval and coprime to N. Since q also belongs to the p interval, §4 at the shifted triple gives
$$
                .03576 M_3-o(1)\le T_b\le K M_3 .                  \tag{6}
$$
Indeed $\omega_0$ tends to a positive constant. The total reciprocal error of exceptional $(q,r,s)$ is $o(1)$ even after weighting by $\sum_p h_3(p,r,q)/p\ll 1$. The coincidence $s=p$ costs $o(1)$ by the same boundedness and the vanishing largest atom.

These are genuine triangles on marked **prime factors**, not assertions of equality of the whole endpoints across rows. The central edge joins q on $qv$ to r on $pru$, both of rank three. A selected pair for $(q,r,s)$ gives the two other edges, joining q to s on $qru_1+sv_1=N$ and r to s on $qru_2+sv_2=N$. Thus q and r both retain rank three, and s retains the same rank in both rows. The two auxiliary rows are the two distinct records of a pair, so both contain q and r on a single rank-three side, and satisfy (3) with $(q,r,s)$ in place of $(p,r,q)$. The three displayed vertices are distinct. The central row cannot be one of the other two even after reflection: its r endpoint has least prime p and theirs have least prime q. Every edge has an orientation in the same actual W support.

If $T_b$ is bounded away from zero, these include $\gg T_b H$ triangles disjoint as unordered physical rows. A fixed oriented central row has incident mass at most $K/H$ in the sum defining $T_b$. A fixed oriented auxiliary row determines $(q,r,s)$ and belongs to at most one paired record there; its total incident mass is at most $\sum_p h_3(p,r,q)/(\omega_0 pH)=O(1/H)$. Allowing both orientations only doubles these bounds. Greedy deletion at three rows pays $O(1/H)$ per triangle.

Now pair a second time from scratch, allowing only ranks 2 and 4 at the q endpoint and only $c=6,12$ in (3). For a maximal such pairing let $b_{12}(p,r,q)$ be the number of pairs divided by $H_X$, again before the reflection choice. The same comparison (5) forces at least .32 of the classes to have remaining two-color profile below .1. Indeed, use three classes instead of four with 12 equal modulo 4 but different modulo 8, the third opposite modulo 4 among the allowed residues, all three equal modulo 3 but distinct modulo 9, and all distinct modulo each prime from 5 onwards. The tree permutations from §4 give the same uniform conditional laws. If fewer than .32 were low, with probability above .04 all three would have a color at least $.1/2$, and one of the two colors would repeat. Apply (5) to the leftovers as before. By (2) each good triple then satisfies
$$
                  2b_{12}(p,r,q)+h_3(p,r,q)\ge .32(.398-.1)=.09536 .
$$
Sum with reciprocal weights, keeping the larger side $p<q$ or $p>q$ by actual **pair count** to avoid reflection reuse. The resulting number $P_{12}$ of disjoint pairs satisfies
$$
 \frac{4P_{12}}H+\frac{T_b}{.03576}\ \ge\
 \frac{4P_{12}}H+M_3-o(1)\ \ge\ .09536\,\Pi-o(1)>.00006074 .    \tag{7}
$$
For example, on any sequence where $T_b=o(1)$ one can take more than $.000015H$ such pairs. Conversely if $P_{12}\le 10^{-5}H$, then $T_b>7.4\cdot10^{-7}$ for large N. These are alternatives, not contributions to add. At the level of the one-sided inequalities alone, a purely opposite-parity assignment permits $h_3=0$ and large $b_{12}$; (7) does not give an unconditional lower bound on $T_b$, nor a prime-pair representation of N.

[QRC]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/notes/quarter-rough-prime-payment.md
[NL]: https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md
[PGS]: https://github.com/MakiseKurisu816/goldbach-research/blob/baaa99fd4f2b8021c6e81715f4e018354bab0bfa/papers/gpt-zl-prime-differences/paper.md#4-fourier-replacement-of-the-prime-gap
