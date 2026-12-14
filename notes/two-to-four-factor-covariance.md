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
