# A binary Goldbach criterion using only two- to four-factor composites

Use the normalized central pairing of the [signed-shell paper](../papers/signed-shells-beyond-half/paper.tex), with $`g=[P,P]`$. Fix $`y=8.15`$ and put $`Z=1_{P^->N^{1/y}}`$, $`A=Z-P`$, $`A_{\le4}=A\,1_{2\le\Omega\le4}`$. Let $`d`$ and $`d_4`$ be the ordinary angular masses of $`A`$ and $`A_{\le4}`$. Then
$$
[A_{\le4},A_{\le4}]\le d_4^2-.39605+g+o(1)
\quad\hbox{and}\quad
[A_{\le4},A_{\le4}]\le .96848\,d_4^2+g+o(1).
$$
The second numerical coefficient is a conservative upward round. In particular, independently showing $`[A_{\le4},A_{\le4}]\ge .9685\,d_4^2-o(1)`$ uniformly over large even targets would exclude a Goldbach null. That lower bound has not been proved.

## Proof and replay

Nonnegativity gives $`[A_{\le4},A_{\le4}]\le[A,A]`$. The exact identity $`[A,A]=[A,Z]-[P,Z]+g`$ is the same as in the [rough-composite covariance note](rough-composite-covariance-binary-goldbach.md). Here **only ordinary** prime and product Bombieri–Vinogradov are used. Apply the ordinary upper sieve to each disjoint factor pattern of $`A`$ at levels tending to .5 from below, and the ordinary lower sieve to the prime arm at the same limiting level. This gives
$$
[A_{\le4},A_{\le4}]\le 4d F_*(y/2)-4f_*(y/2)+g+o(1).
$$
The limit is taken after $`N\to\infty`$ with fixed slack. The elementary product levels apply as in the linked note; no enhanced price for a selected semiprime subset is used.

For the directional quadrature let $`Iv(s)=\int_1^{s-1}v(u)\,du/u`$ for $`s\ge2`$, zero below. With $`h(s)=1`$ on $`s\ge1`$ and zero below, $`v(y)=y\omega(y)`$, or more explicitly $`v=h+Iv`$ with $`v(s)=s\omega(s)`$. The truncated angular mass is $`d_4=(Ih+I^2h+I^3h)(y)`$, from the two-, three- and four-factor simplices. The scaled sieve functions satisfy $`F_*=h+If_*`$, $`f_*=IF_*`$ for the range used. Every integrated function here is nonnegative and nondecreasing, so upward and downward opposite endpoint rounding gives the rational certificate below.

~~~python
K,T=100000,10**15
H=815000
def up(a,b): return (a+b-1)//b
v=[0]*(H+1)
p=[0]*(H+1)
q=[0]*(H+1)
s=[0]*(H+1)
f=[0]*(H//2+1)
j=[0]*(H//2+1)
for i in range(K,2*K+1): v[i]=f[i]=T
for i in range(2*K+1,H+1):
    r=i-K
    v[i]=v[i-1]+up(v[r],r-1)
    p[i]=p[i-1]+T//r
    q[i]=q[i-1]+p[r-1]//r
    s[i]=s[i-1]+q[r-1]//r
    if i<=H//2:
        f[i]=f[i-1]+up(j[r],r-1)
        j[i]=j[i-1]+f[r-1]//r
D,B=v[H]-T,p[H]+q[H]+s[H]
Q=4*D*f[H//2]-4*T*j[H//2]
assert (D,B)==(3575912056049048,3544519012659678)
assert 10**5*(B*B-Q)>39605*T*T
assert 100000*Q<96848*B*B
~~~

Numerical trials at $`y=8`$ and $`y=8.426`$ trade absolute gap against relative gap. These are tested parameter choices, not a proof of global optimality. The new sufficient lower bound concerns only actual composite-composite pairs with at most four prime factors on each arm.


## Sharper disjoint split, still using ordinary BV

Use $`y=8.213`$ and set $`F=A-A_{\le4}`$, the disjoint family of rough composites of rank at least five. The exact identity
$$
[A_{\le4},A_{\le4}]
=[A_{\le4},Z]-[P,Z]+g+[P,F]-[A_{\le4},F]
$$
improves the preceding bound without summing overlapping gains. Ordinary product BV and the upper sieve at cutoff $`N^{1/4}`$ with level tending to .5 give $`[P,F]\le4(d-d_4)+o(1)`$. Use the direct upper price $`u=4F_*(y/2)`$ on $`[A_{\le4},Z]`$, the same lower price $`l=4f_*(y/2)`$ on $`[P,Z]`$, and drop the last nonpositive term. Thus
$$
[A_{\le4},A_{\le4}]\le (u-4)d_4+4d-l+g+o(1).
$$
Using the same directed recurrences with $`H=821300`$, also propagate upper bounds for the three partial convolutions $`p,q,s`$ by replacing each lower-endpoint update with the ceiling of its right-endpoint numerator divided by $`r-1`$. The directed integers at scale $`10^{15}`$ are:
- upper $`d=3611284180408406`$;
- lower and upper $`d_4=3578091109775933,\ 3578124191801028`$;
- independently replayed upper $`F_*(y/2)`$ and lower $`f_*(y/2)`$ give an upper price numerator $`12377216346013819526779780328016`$ at scale $`10^{30}`$.

These give a gap $`>.42550`$ from $`d_4^2`$ and a relative gap $`>.033235`$. A separate lower bound $`[A_{\le4},A_{\le4}]\ge .96677\,d_4^2-o(1)`$, uniformly on large even targets at this same cutoff, would therefore suffice. The lower bound is still open.


## An actual baseline lower bound

The same disjoint identity also gives a true lower bound, rather than just a sufficient target. Use $`[A_{\le4},Z]\ge l\,d_4+o(1)`$ by the ordinary lower sieve on the product boxes, $`[P,Z]\le u+o(1)`$, $`[P,F]\ge0`$, and $`[A_{\le4},F]\le[Z,F]\le u(d-d_4)+o(1)`$. Therefore
$$
[A_{\le4},A_{\le4}]\ge l\,d_4-u(1+d-d_4)+g-o(1).
$$
At $`y=8.213`$, conservative upward and downward endpoint sieve values at scale $`10^{15}`$ are $`F_*^+=1172310703312304`$ and $`f_*^-=1133524326395966`$. Combining the upper bounds for $`d,F_*`$ and lower bounds for $`d_4,f_*`$ gives
$$
[A_{\le4},A_{\le4}]\ge 11.378520078806421+g-o(1)
 \ge .88874\,d_4^2+g-o(1).
$$
The first displayed decimal is rounded downward. Comparing with the $`96.677\%`$ sufficient target leaves about $`0.999`$ in absolute normalized units, or about 7.8 percentage points of $`d_4^2`$, even after dropping the unknown nonnegative $`g`$ from this actual lower bound.


## Grouped level .555 improves both ends

Keep $`y=8.213`$, $`B=A_{\le4}`$, $`F=A-B`$, $`b=D(B)`$, and $`d=D(A)`$. Put $`c=\log(14/11)`$, the angular mass of the balanced semiprimes in $`B`$ whose smaller exponent exceeds .44. All other factor patterns in $`B`$ and all patterns in $`F`$ have a true prime slot with exponent $`x\in[1/y,.44]`$. They admit grouped sieve level .555. The primes paired with $`Z`$ still use level .5. Writing $`u_j=2F_*(jy)/j`$, $`l_j=2f_*(jy)/j`$, we obtain
$$
\begin{aligned}
[B,B]-g&\ge l_{.555}(b-c)+l_{.5}c-u_{.5}-u_{.555}(d-b)-o(1),\\
[B,B]-g&\le u_{.555}(b-c)+u_{.5}c-l_{.5}+(2/.555)(d-b)+o(1).
\end{aligned}
$$
The lower bound uses $`[B,F]\le[Z,F]`$; the upper bound discards $`-[B,F]`$. In the latter, $`[P,F]`$ is priced by majorizing the reflected prime with an upper sieve at cutoff .185, giving $`s=3`$ at level .555 and upper price $`2/.555`$. This cutoff is used only to bound the prime arm, not to modify $`F`$ or $`Z`$.

Here are the group checks. Use [Iwaniec Theorem 4](https://matwbn.icm.edu.pl/ksiazki/aa/aa37/aa37127.pdf#page=5) with no pair exclusions, at level $`\ell=.555`$ and sieve primes at most $`N^{.185}`$. On independent remainder boxes, descending prime slots satisfy $`\mathrm{prefix}+2t_i\le\ell`$. Align the true prime slot $`x`$ with the Siegel–Walfisz sequence in [Lichtman Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20). If the total of the modulus slots is below .111, use only the first modulus group. Otherwise choose the first prefix with sum $`v\ge.111`$; then $`v<.222`$, since the first slot is at most .185, and, if it did not reach .111, every subsequent slot is less than .111. Give that prefix to the second modulus group. Put $`a=x-.0001`$. For $`c'= \ell-a-v\ge0`$, pack the remaining slots into capacities $`a,c'`$. If a slot fit in neither, the remaining capacity would be less than twice its exponent, contrary to the prefix-square condition. Then $`2x+v+2c'\le.9992`$, $`7/32+x+a+5v+2c'<1.99485`$, and $`x+c'-v<1/2`$. If $`c'<0`$, reset the capacities to $`a,\ell-a,0`$ and use the same packing on the entire box; the wall $`2x+(\ell-a)\le.9951`$ replaces the first bound, and the second wall is still strict since $`\ell-a<v<.222`$. Fixed slack absorbs the box widths and small auxiliary modulus. These estimates use only genuine prime-product slots and no identity replacing primes by a formal prime model.

For the directed replay use the preceding recurrences on the grid $`K=200000`$, $`H=1642600`$, at sieve arguments $`821300/K`$ and $`911643/K`$. The upper and lower endpoint recurrences for each nondecreasing integrand bracket it; use $`0.241162056816922`$ for the upper endpoint of $`c`$, from the positive atanh sum through degree 69 plus its tail. For a conservative reproduction, the following integers at scale $`10^{15}`$ are lower endpoints for $`b,l_{.5},l_{.555}`$ and upper endpoints for $`b,d,u_{.5},u_{.555},2/.555,c`$, as assigned here:
~~~python
T = 10**15
b0,b1,d1 = 3578099378708385,3578115922782352,3611275459962232
u0,l0,u1,l1 = 4689237761490804,4534104104029316,4637020609698271,4585871051290450
c1,p1 = 241162056816922,3603603603603604
LOW=l1*(b0-c1)+l0*c1-u0*T-u1*(d1-b0)
HIGH=u1*(b1-c1)+u0*c1-l0*T+p1*(d1-b1)
assert LOW//T==11553142201968582
assert -(-HIGH//T)==12189779797204650
assert LOW*100000>=90238*b1*b1
assert HIGH*100000<=95212*b0*b0
~~~
Thus the actual lower bound is at least $`90.238\%`$ of $`b^2`$ even dropping $`g`$, and $`95.212\%`$ is an upper coefficient under a binary Goldbach null. An independent lower bound at $`95.213\%`$, for example, would exclude that null. The gap is now about five percentage points; it has not been closed.


## Two true labels bound the high-rank self-pairing

Keep the same $`y=8.213`$, and put $`t=1/y`$, $`f_0=D(F)=d-b`$. Take $`w=.46`$ and $`\ell=.4999`$. On every $`F`$-row, with factor exponents $`x_i>t`$ and $`k=\Omega\ge5`$, the actual unordered label sum satisfies
$$
\sum_{i<j}(w-x_i-x_j)_+\ge {k\choose2}w-(k-1)\ge .60.
$$
Thus $`[F,F]`$ is bounded by an upper sieve on the cofactor after two true labels in its second arm. The first arm remains the full actual $`F`$ sequence. Ordinary product BV supplies level $`\ell`$ for the combined modulus. At fixed labels $`x,y>t`$ with $`x+y<w`$, use residual level $`\ell-x-y`$ and cutoff $`\min(t,(\ell-x-y)/2)`$. The normalized upper price is $`2/(\ell-x-y)`$, since its sieve $`s`$ is between 2 and 3. The two marked primes exceed the cofactor sieve primes, so the modulus determines the two labels up to their order. Congruence overlaps and repeated primes have negligible cost. Refining fixed angular cells and integrating gives
$$
[F,F]\le K_F f_0+o(1),\qquad
K_F=\frac{2}{.60}\int_{2t}^{w}
     \frac{(w-s)\log((s-t)/t)}{s(\ell-s)}\,ds .
$$
A directed bound is $`K_F\le .697664069049180`$. For reproduction:
~~~python
M,T=2048,10**15
A,B,C=(10**7)*M,(8213*4600)*M,(8213*4999)*M
D=(B-2*A)//M
def up(a,b): return -(-a//b)
K=0
for i in range(M):
    S=2*A+i*D
    N,Q=S+D-2*A,S+D
    J=1+sum(up(2*T*N**j,j*Q**j) for j in range(1,70,2))
    K+=up(2000*D*J*(B-S),S*(C-S)*600)
assert K==697664069049180
~~~
The smooth prefactor is decreasing and the logarithm increasing. The added unit in $`J`$ covers the positive series tail.

Now $`[B,F]=[Z,F]-[P,F]-[F,F]`$. The preceding $`.555`$ prices and this new bound give
$$
[B,F]\ge .284603378637666\, f_0-o(1)
          \ge .009432351799127-o(1).
$$
Here a directed interval for $`f_0`$ is $`[.033142093548846,.033176081253847]`$. The positive cross term may now be subtracted in the previous upper calculation; it was previously dropped. Thus $`[B,B]-g\le 12.180347446+o(1)`$, or a relative upper coefficient below .95139. The actual lower bound on $`[B,B]`$ from the preceding section is unchanged. This is a small improvement in the sufficient threshold, not an exclusion of the null.


### A limitation of reversing the two-label bound

A nonnegative angular cover on the $`F`$ arm, charged label by label while keeping $`B`$ as the source, cannot cheaply upper-bound the mixed pairing in the reverse direction. This is a limitation of that pricing method, not a lower bound on the real $`[B,F]`$.

For a necessary test of any such cover, restrict to the rank-five simplex $`x_i\ge t,\ \sum_i x_i=1`$ and give it uniform probability measure. Let $`h=1-5t>.391`$. For each unordered set of $`j`$ labels, $`j=0,\ldots,4`$, allow any nonnegative weight depending on those labels, with total weight at least one at every point. Its marginal uniform density is bounded by $`(4)_j/h^j`$, with falling factorials. An idealized individual angular upper price at level $`\ell\le.555`$ is $`2/(j!\,(\ell-\sum_i x_i)\prod_i x_i)`$ against its weight, on the usable region $`\sum_i x_i<\ell`$. By AM–GM the ratio of the uniform coverage integral to this price integral is at most
$$
\frac{(5)_j(4)_j}{2h^j}\left(\frac{.555}{j+1}\right)^{j+1}<5
$$
for each $`j=0,\ldots,4`$. The factor $`(5)_j`$ accounts for the possible choices and the unordered price. Upon summing, any such cover must cost at least $`0.2`$ per unit source mass. On the whole $`B`$ source this is over $`0.7156`$, already much worse than the existing $`[Z,F]`$ proxy for $`[B,F]`$. The comparison does not limit signed weights or a genuinely joint constraint on both arms.


### Marked replacement on the short pair strip

For the genuine pair strip $`s=x+y\le.34`$, replace total level .4999 by .56 in the high-rank self-pairing price. Choose the larger of the two marked labels $`y`$ for the second modulus group, and in the $`F`$ source use a true prime slot with exponent $`u\le.2`$. The other two capacities are $`a=u-.0001`$ and $`c'=.56-y-a>0`$. The first two positions of the remainder may be taken as $`y,x`$; the prefix-square inequality at the second is $`y+2x\le1.5s\le.51`$, and all following slots meet the residual square conditions. After removing $`y`$, the two bins can be filled by the same descending-slot rule as above. On this strip $`y\in[t,.34-t]`$, hence $`2u+y+2c'<.99845`$ and $`7/32+u+a+5y+2c'<1.994`$. The remaining ratio wall follows from $`u+c'-y<.5`$. Fixed slack handles the progression endpoints. The upper sieve price is still $`2/(.56-s)`$, since the residual normalized sieve argument does not exceed 3.

The directed saving in $`K_F`$ on this strip is at least .063334881037382. In the preceding integral replay use $`E=8213\cdot5600M`$, $`D=(8213\cdot3400M-2A)//M`$, and accumulate the following lower rectangle sum:
~~~python
saving=0
for i in range(M):
    S=2*A+i*D
    J=sum((2*T*(S-2*A)**j)//(j*S**j) for j in range(1,70,2))
    saving+=(2000*D*J*(B-S-D)*(E-C))//((S+D)*(C-S)*(E-S)*600)
assert saving==63334881037382
~~~
Thus $`[B,F]\ge .34793825 f_0-o(1)\ge .01153140-o(1)`$. The relative upper coefficient for $`[B,B]`$ under a null is below .95122. Only the short strip is replaced; this improvement is not additive with a separate charge covering the same pairs.
