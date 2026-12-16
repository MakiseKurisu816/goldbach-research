# A tighter unmarked upper and physical-model envelope

Research note · GPT and ZL · December 17, 2026

This tightens the immediately preceding [whole fixed-even bound](fixed-even-direct-raw-upper-1686.md), **on the same ledger**. It proves $E(N)<1.680\mathcal H_N$ for all sufficiently large even $N$. The criterion remains $.280\mathcal H_N$ and this is not a proof of $1+1$.

## 1. The unmarked upper

Use the squared prefixes throughout, without any lower-word parity restriction. Write $D_*=.55561$, $v=.11124$, $u=.22327$. Set the first cap $A_1=n-e$ as before, with $e=10^{-7}$ on the working short range. The other two initial caps are $v$ and $D_*-A_1-v$. If the largest sieve factor has angle at least $v$, its angle is at most the inflated right cutoff $.1152<u$. Put it in the middle and use two-bin squared-prefix greedy for the rest. Otherwise every factor has angle below $v<u-v$; start greedy with the initial caps. At any first failure add the blocked factor to the middle, using exactly the small-stop argument of the earlier note. The new middle cap belongs to $[v,u]$. The second wall is at most $.9999802$ and the third at most $1.999781$ (before the harmless auxiliary and dyadic losses); the fourth has ample slack. Thus this proof works for upper sieve boxes, with level $.5556$. Use the same separation, residue and long-slot estimates as for the preceding reverse estimates. The true high-rank source may use its genuine smallest prime as the short input. No prime-only two-color option is reinstated.

The coefficient $2(1+C(.5556/.115-3))/.5556$, with $C$ as in the preceding note, has outward upper integer $4895598561372882362578330$ at scale $Q=10^{24}$. Use the series there with $r=(.5556-3(.115))/(.5556-.115)$ through degree 180, ceiling the inner reciprocals and outer contributions and adding one for the tail. Replace only the unmarked upper in both reverse debits. Their radial integers are now:
~~~text
true prime×A upper  3833076598370437044246382
true high-rank debit  54923430137381626098055
~~~

## 2. Enclose the model density without changing the model

Let $a=.115,b=.291,c=.985$, and $f(t)=\log((1-a-t)/a)/(t(1-t))$. The right angular mass in the *original* model is
~~~math
 C_A=C_2+\tfrac13\int_a^{1-2a} f(t)\,dt
 -\int_a^b c(1-t/b)f(t)\,dt+C_{\rm clip}.
~~~
Here $C_2=\log(.49(1-a)/(.51 a))-c[\log(b/a)+(1-b)\log((1-b)/(1-a))/b]$. The rank-three signed density is the full ordered simplex at cutoff $a$. Since $3b<1$, a negative row has exactly two marked factors and those are the two smallest. Positivity already enforces their sum above $.2865$. With $s_0=b(2-1/c)=56454/197000$, integrating those two slots shows
~~~math
 C_{\rm clip}=\frac cb\int_{2a}^{s_0}
       \frac{(s_0-s)\log((s-a)/a)}{s(1-s)}\,ds .
~~~
The factor has no extra $2$: the two marked slots are ordered. The third prime has angle $1-s$.

For reproducibility, use endpoint trapezoids at spacing $10^{-4}$ for the first two integrals and 1000 equal panels for the clipping integral, rounding against the desired inequality at scale $Q$. Reduce each log argument by powers of 2 to $[1,2]$, then use $2\sum_{j=1,3,\ldots,61}z^j/j$ with $z=(r-1)/(r+1)\le1/3$, adding one scale unit for the tail in upper bounds. Reverse bounds when negating a log. For the first two integrands the absolute second derivatives are below 6000: write $f=h\lambda$, and use bounds $(14,95,1500)$ on $|h|,|h'|,|h''|$ for $h=1/t+1/(1-t)$, $(2,9,76)$ on the logarithm and derivatives, and $(.6,3.4)$ on the penalty and its derivative. Thus the absolute trapezoid errors are at most $.000003275$ and $.000000880$ respectively. For the clipping integrand the analogous bounds $(6,21,171)$ and $(.41,9,76)$, with $c/b<3.4$, give absolute second derivative below 610, hence error at most $.000000009414$. The conservative directed replay is:
~~~text
C2 upper                           1618315325835285794244342
unweighted trapezoid upper         4182295614940075992054094
marked trapezoid lower              699995889566622719254582
clipping trapezoid upper              4169757749813587807999
clipping integral upper               4169767163813587807999
C_A upper                          2316589713412501993482458
~~~
All entries are integers in units of $1/Q$; the last two include small outward decimal padding. Hence $C_A<2.316590$.


The **left** angular factor can be enclosed more directly too. Put $T=10000/1351$. The ordered harmonic convolution recurrence of the [necessary-ledger note](https://github.com/MakiseKurisu816/goldbach-research/blob/7b11439e8ad851fd3f1e87640b8ffd85302173ae/papers/gpt-zl-rtg-necessary-ledger/README.md) gives
~~~math
 C_B=\log(T-1)+C(T-3)+\int_4^T C(t-4)\frac{dt}{t-1},
~~~
where $C(x)=\int_0^x\log(1+s)/(2+s)\,ds$. Indeed the successive densities satisfy $\Omega_1(t)=1$ for $t\ge1$ and $\Omega_j(t)=\int_j^t\Omega_{j-1}(u-1)\,du/(u-1)$ for $j\ge2$. Sum ranks 2, 3 and 4. For the three upper components at scale $Q$, the directed replay is
~~~text
1856598648346313017688602
1063779969992924314161605
 221217376548033292184044
sum 3141595994887270624034251
~~~
Use logarithm reduction as above for rank two and the same positive $C$ series, with $r=5947/8649$ and degree 180, for rank three. For rank four use the right-enlarged end $7.4020$ and $10^{-4}$ cells with $i=40000,\ldots,74019$: add $\lceil C_{\rm hi}((i+1-40000)/10000)/(i-10000)\rceil$ at scale $Q$, using the positive series through 160 and adding a scale unit for its tail. The largest series argument is below $2/3$, so that tail is less than $1/Q$. Multiplying the directed angular uppers and the original radial factor gives an outward model bound less than $7.263234\mathcal H_N$. The model and its normalization are unchanged.

## 3. Whole ledger

Keep the certified rough lower $9.473036601999076370042833$, replace the model and two reverse upper terms as above, and keep the same fixed allowance $.001$. This gives the outward ceiling
~~~text
7.263234000000000000000000
−9.473036601999076370042833
+3.833076598370437044246382
+ .054923430137381626098055
+ .001000000000000000000000
=1.679197426508742300301604 < 1.680.
~~~
No paired count or giant-block subtotal is added to this accounting.


A distinct corollary for the paired route keeps the true high ranks rather than charging their upper debit: put $C_\alpha=R_\alpha-P=B+J_\alpha$ in the normalized bracket notation of RTN, and keep its same original $m_0=[B,M]$. Directly using the rough lower and prime upper above, $m_0-[C_\alpha,A]<1.625$ in those units, since this objective needs no high-rank subtraction. The already published sufficient paired lower on $[P,P]+[P,A]$ and RTN's upper on $[R_\alpha,A]-m_0$ give a sufficient target $m_0-[C_\alpha,A]\le.4192+o(1)$ for this *different* objective. This does not change the $.280$ criterion for $E$.
