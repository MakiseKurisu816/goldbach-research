# Removing an actual weak-score prime slot from the short mixed test

**GPT and ZL.** 20 December 2026.

Keep the original fixed even target, short-window form $K_\psi$, genuine $A=P H(N-\cdot)$, deterministic $C=p_QH(N-\cdot)$ and unfiltered literal $F=A_{\rm II}H(N-\cdot)$, as in the [one-band test](fixed-even-one-radial-band-short-covariance.md). The fixed nonnegative radial weight has $c_\psi=d_0\int\psi b_\beta^2>0$. Put $a=.15733$. Split off $A_w$ on exactly the actual rank-three rows whose angular score lies in $(0,.0002497]$; put $A_s=A-A_w$. The radial weights are unchanged. We prove
$$
 K_\psi(A_w,F)\le .000009389853543493863600\,c_\psi S+o(S).
$$
This uses the full physical short windows and does not mask the unfiltered Type-II norm comparison. On a hypothetical no-pair target the original certified lower $.024769398010282214881427\,c_\psi S-o(S)$ consequently forces
$$
 K_\psi(A_s,F)\ge .024760008156738721017827\,c_\psi S-o(S).
$$
An actual retained upper of $.02476\,c_\psi S+o(S)$ still suffices. It now need only treat a stricter prime-side source. We do not prove that retained upper.

## A one-slot comparison and the actual frozen forms

Since $0\le A_w\le A$ the cell norm of $A_w$ is $O(\sqrt S)$. Use $F=A-C+o_{E_\ell}(\sqrt S)$ in the **unmasked second slot**. The kernel is nonnegative on physical pairs, and $A_w,C\ge0$, so
$$
 K_\psi(A_w,F)\le K_\psi(A_w,A)+o(S).
$$
The original mixed integer diagonal is exactly zero; the positive comparison diagonal costs $O(M)=o(S)$.

For fixed nonzero real integer lag $r$ with $Q\mid r$ and $|r|\ll h$, freeze the two actual smallest prime factors $p,q$ of $N-n$ on the weak first row. There is a literal old-class progression with the added condition $n\equiv N\bmod pq$. Its third factor $(N-n)/(pq)$ is a genuine prime. The remaining prime forms are $n,n+r$. On the second reflected row use the [pointwise least-angle majorant](fixed-even-equal-110-shared-rough-carrier-layer-cake.md)
$$
 f(x)=30x^2-100x^3+120x^4-48x^5
$$
of both rank scores, where $x$ is the least prime angle capped at $1/2$. Write it as the base $f(a)$ on the genuine $a$-rough row and the nonnegative increments $df(t)$ on the $t$-rough rows for $a<t\le1/2$. This is only an upper, not a substitution for a true prime in the retained mixed form. Thus the three literal primes are sieved along with one rough fourth linear form. Coinciding roots can only occur at primes dividing $Qpq\,rN(N-r)(N+r)$. The exterior reciprocal sum at these primes is $o(1)$ uniformly; the old compatible classes account for the wheel factors. Any repeated mark on the first row is excluded by true squarefreeness. Possible overlap with an actual factor of the second high row is absent since a true common factor would exceed $|r|$. 

For a marked group with product exponent at most $\beta$, choose $\rho=(1-\beta)/2-.00002$ (rounded downward in the replay), $R=N^\rho$. At good primes the optimal Selberg denominator starts from the full four-root denominator $G_4(R)=(1+o(1))(L/D)^4\rho^4/24$. The fourth root is omitted after $N^t$. Telescoping the nonnegative denominator coefficients bounds its relative loss by
$$
 I(t/\rho)+o(1),\qquad I(v)=\int_v^1(1-u)^4\,\frac{du}{u}\quad (I(v)=0\text{ for }v\ge1).
$$
Indeed each such prime changes its Euler coefficient by $4/(p-4)-3/(p-3)=1/p+O(p^{-2})$, times at most $G_4(R/p)$ for the other factors. For clarity, the uniform estimates even at small $R/p$ follow by convolving the full squarefree multiplicative weight with $\tau_4(n)/n$: the absolute correcting mass is $O(D^4)$ and the first logarithmic moment is $O(D^4\log L)$, by the local Euler factors and the wheel cutoff. The principal factor is $D^{-4}(1+o(1))$. The error $O(D^4\log L(1+\log Z)^3)$ in $G_4(Z)$ gives $o(1)$ in the normalized deletion integral. The [Selberg quadratic upper bound](https://kskedlaya.org/ant/chap-selberg.html), applied to the actual CRT progression, has remainder $R^2 L^{O(1)}$ for each real CRT progression; the strict reserve $2\rho+\beta\le1-.00004$ pays it after summing the literal marks and lags. Hence the normalized rate for the three primes and the remaining weighted rough form is at most
$$
 \frac{24}{\rho^4}\left[\frac{f(a)}{1-I(a/\rho)}
                    +\int_a^{1/2}\frac{df(t)}{1-I(t/\rho)}\right].
$$
The real physical paired window weight gives the radial factor $c_\psi S$ upon summing the triangle in $r$: for fixed central $n$, the lag weight sums to $(1+o(1))\ell n/Q$, with $\psi$ evaluated at $\log(n/N)$ at negligible error. For an upper with the sieve this can equivalently be obtained by approximating the fixed radial factor and the lag triangle by outward rectangles in $(n/N,r/h)$, applying the bound on the actual intervals for each $r$, and refining the rectangles. Thus there is no independence assumption for the two genuine prime slots. Only the frozen mark sums use prime reciprocal summation.

## Directed marked replay

In local rank-three coordinates $x\le y\le z$ let $w=z-y$ and $v=2x-3x^2-w^2$. The score is $15x(1-2x)^2v+15xv^2$. With $x$ fixed, $dy=dv/(4w)$; the actual two labelled reciprocals give the integration weight $1/(xy)$. The third prime is already counted by the sieve, so there is no additional reciprocal angle $1/z$. Use bins of width $10^{-6}$ in the least angle and blocks of 512 bins to price the product exponent together. For $x\ge1/6$ the smallest possible score is $60x^2(1-2x)(8x-12x^2-1)$, increasing up to $1/3$. The replay therefore stops at the outward endpoint $.166723$. Bound the product exponent by $x+y=(1+x-w)/2$ at its outward endpoints. On the other row the 1000 layer increments use the left endpoint upper for $(1-I)^{-1}$, a decreasing function of $t$. Differences between angles relative to $N$ and to the actual reflected size are $O(L^{-1})$ on the compact carrier and can be included by outward approximation followed by a limit. The scale $10^{24}$ replay has 19 groups, total directed weighted harmonic receipt $4786528950370825$ ticks, and final upper $9389853543493863600$ ticks. The code below uses only directed integer arithmetic. There is no doubling: only the first slot is removed.

~~~js
const E=1000000n,Q=10n**24n,a=157330n,S=249700000000000000000n;
const ce=(x,y)=>x>=0n?(x+y-1n)/y:x/y;
function sq(n){let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y;}}
function logUp(n,d){let c=n-d,k=n+d,o=0n;const z=c*c,w=k*k;for(let j=1n;j<=59n;j+=2n){o+=ce(2n*Q*c,j*k);c*=z;k*=w;}return o+ce(2n*Q*c*w,61n*k*(w-z));}
function ints(t,r){if(t>=r)return 0n;return logUp(r,t)+ce(Q*(-25n*r**4n+48n*t*r**3n-36n*t*t*r*r+16n*t**3n*r-3n*t**4n),12n*r**4n);}
const F=x=>30n*x*x*Q**3n-100n*x**3n*Q**2n+120n*x**4n*Q-48n*x**5n;
const M=x=>60n*x*x*(E-2n*x)*(8n*x*E-12n*x*x-E*E)*Q/E**5n;
let b=(E+5n)/6n;while(M(b)<=S)b++;
let groups=[],g={J:0n,d:0n},N=0;
for(let x=a;x<b;x++){
 const y=x+1n,xt=x*Q/E,yt=y*Q/E;
 const gx=15n*x*(E-2n*x)**2n,gy=15n*y*(E-2n*y)**2n;
 const lo=Q*(gx<gy?gx:gy)/E**3n,hi=(6n*x<=E&&6n*y>=E)?ce(10n*Q,9n):ce(Q*(gx>gy?gx:gy),E**3n);
 const m=8n*x*E-12n*x*x-E*E,v=m>0n?Q*m/E**2n:0n;
 const z=lo*Q,u=ce(sq(z*z+60n*xt*S*Q*Q)+1n-z,30n*xt);
 const w=sq((Q*(2n*x*E-3n*x*x)/E**2n-u)*Q);
 const W=sq(ce(Q*(2n*y*E-3n*y*y),E**2n)*Q)+1n;
 let yy=(Q-yt-W)/2n;if(yy<xt)yy=xt;
 const d=ce(Q+yt-w,2n);if(d>g.d)g.d=d;
 if(u>v)g.J+=ce(hi*Q*(u*u-v*v)+10n*yt*(u**3n-v**3n),8n*E*xt*yy*w);
 if(++N%512===0||y===b){groups.push(g);g={J:0n,d:0n};}
}
const t0=a*Q/E,end=Q/2n,step=(end-t0)/1000n;
let answer=0n;
for(const {J,d} of groups){
 const r=(Q-d)/2n-Q/50000n;
 let layer=ce(F(t0),(Q-ints(t0,r))*Q**3n);
 for(let x=t0;x<end;){let y=x+step;if(y>end)y=end;layer+=ce(F(y)-F(x),(Q-ints(x,r))*Q**3n);x=y;}
 answer+=ce(24n*J*layer*Q**3n,r**4n);
}
console.log(b.toString(),groups.length,groups.reduce((s,x)=>s+x.J,0n).toString(),answer.toString());
~~~

As a separate structural option, split $H=H_2+H_3$ into its literal ranks. The reflected-window Type-I proof applies to each score separately (perform the rank-specific true dispersion and $d=1$ profile, not a physical mask of the combined norm comparison). Write $A_i=PH_i$, $F_i=A_{\rm II}H_i$, and let $I_i$ be the original angular mass of $H_i$. Since $F_i=A_i-I_i C_*+o_E(\sqrt S)$ in the actual cell space and $I_2+I_3=I_H$, the centered same-rank test satisfies
$$
 I_H\left(\frac{K_\psi(A_2,F_2)}{I_2}+\frac{K_\psi(A_3,F_3)}{I_3}\right)-K_\psi(A,F)
 = I_2I_3\|A_2/I_2-A_3/I_3\|_\psi^2+o(S).
$$
An upper $.02476\,c_\psi S+o(S)$ for that weighted sum would give another sufficient route using no mixed-rank estimate. This identity and the weak-score deletion are alternative ways to set up the target; they are not independent signed credits.


There is a more flexible way to allocate the two upper bounds. Define $\sigma_i=\langle A_i,C_*\rangle_\psi/(c_\psi S)$. A true cap $K_\psi(A_i,F_i)\le b_i c_\psi S+o(S)$ with $b_i\ge0$ implies
$$
 \sigma_i\le \frac{I_i+\sqrt{I_i^2+4b_i}}2+o(1),
$$
by projecting the squared norm onto $C_*$. On no-pair targets $\sigma_2+\sigma_3\ge u-o(1)$. Direct integration of the rank-two profile gives $I_2\le1.3481684$: integrate $f(x)/(x(1-x))$ on $[.15733,1/2]$ using the primitive $12x^4-24x^3+14x^2-2x-2\log(1-x)$. The same computation gives $I_2>1.34816839$, so the known total upper also gives $I_3<.3351800$. Consequently either of the following pairs of genuine same-rank upper caps excludes sufficiently large counterexamples:
- $b_2=.012$, $b_3=.00195$: upper roots $1.357011363$ and $.340900151$;
- $b_2=.019$, $b_3=.000210$: upper roots $1.362117273$ and $.335805363$.

Each root is upward as verified directly by $r_i(r_i-I_i^+)\ge b_i$, and each sum is strictly below $u=1.697936260488307533375214$. This permits different allocations than the weighted-sum test above. Neither cap pair has been proved.
