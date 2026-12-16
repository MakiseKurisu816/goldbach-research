# Raising the retained least-prime floor to 0.1351

Research note · GPT and ZL · December 16, 2026

In the exact raw composite ledger of [the four-rank partition, Section 7](fixed-even-raw-composite-four-rank-partition.md), a uniform signed upper bound of $.280\mathcal H_N$ now suffices on **left ranks 2, 3, and 4 with true least prime above $N^{.1351}$**, against the original whole right slim weight $A$ and its physical center. This is a sufficient target, not a proved upper bound. The reduction drops the whole left least-prime band $(.1192,.1351]$ against **all** right rank-2 and rank-3 sectors. It does not require a separate lower bound for the left semiprimes in that band.

## 1. The joint lower sieve and the old charge

Write $k=pw$ with literal true least prime angle $a=\log_N p$. On the new band $a\in(.1192,.1351]$, sieve $w$ to the true mark $p$ as in Sections 1 and 5 of the old partition. Such a marked $k\in I$ is always composite. For the true right least angle $b\le .420$ take total level $D(a)=(.9996+a)/2$, with caps $(b-\kappa,a,D-a-b+\kappa)$. The last cap exceeds .0122, the first spectral wall is $.9996+2\kappa$, and the other two walls are below 1.77 and 1.68 before slack. For $b\in[j,j+1]/1000,\ 420\le j<490$, take $D=.9997-(j+1)/1000$ with caps $(b-\kappa,D-b+\kappa,0)$, absorbing the mark in the first cap. Then $b+D\le .9997$, and both other walls are strictly below 2. These boxes use the same finite factorable lower weights and genuine right Siegel–Walfisz input as the original partition. Residual sieve primes are taken below the marked prime after freezing log-fine bins; the mark is recovered in the merged cap. The collar and the exact right unit-mean restriction have negligible costs or arbitrarily small fixed angular errors as in Section 5 of the old partition.

Set $u=(1-a)/a$ and $\Omega(u)=u\omega(u)$. The per-unit-right-density upper debit for the newly sifted band is obtained by integrating
~~~math
 \frac{\Omega(u)}{a(1-a)}
 -\frac{2\log(D(a)/a-2)}{a(D(a)-a)}
~~~
in $a$. The first term is the **exact Buchstab model**. The second term is a certified actual lower via $\overline f((D-a)/a)\ge\log(D/a-2)$. It includes all left ranks in this band.

Section 7 already charged the **models** for all ranks 5–8 above .1192, and did not use their nonnegative actual counts. Remove the old model charge on its overlap with this newly sifted band. If $F_\ell$ is the density of the ordered $\ell$-fold convolution of $1_{t\ge1}\,dt/t$, set $K_\ell(u)=uF_\ell(u)$. The model overlap density per rank $j$ is
~~~math
  \frac{K_{j-1}((1-a)/a)}{(j-1)!\,a(1-a)}.
~~~
It follows by marking the unique literal least prime and integrating the ordered $j-1$ remaining angles. The factor $(j-1)!$ removes their order. The radial factor is .998, and the full right angular coefficient has the [certified lower $C_A>2.3111903$](fixed-even-whole-low-rank-lower-bound.md). Only this overlap model may be refunded. The newly estimated true counts are not added again as the separate positive receipts in other notes.

## 2. Integer replay

Use scale $Q=10^{24}$. For the Buchstab upper, use $G=65536$, take $\Omega_{\rm hi}=Q$ on grid points from $G$ to $2G$, and use
~~~text
Omega_hi[i+1] = Omega_hi[i] + ceil(Omega_hi[i+1-G]/(i-G)), i >= 2G.
~~~
This is the outward right/left endpoint integration of $\Omega'(u)=\Omega(u-1)/(u-1)$. In the $a$-band take $B=8192,\ H=100000B,\ W=1590$. For $i=0,\dots,B-1$, take $l=11920B+Wi,\ h=l+W$. All variables are integer endpoints in units of $1/H$. The numerator of the model is increasing in $u$ and the denominator $a(1-a)$ increases in $a$ over this range. The integrated model upper $M$ and the low-right actual lower $T$ are given by
~~~text
M += ceil(Omega_hi[ceil(G*(H-l)/l)] * W*H/(l*(H-l)))
T += floor(4*W*H*log_lo((99960*B+l-4*h)/(2*h))
           /(h*(99960*B+h-2*l)))
~~~
Here $\log_{\rm lo}$ is scaled by $Q$; use the positive atanh series through degree 119 with downward rounding. For the refund use $G'=32768$. Start with $K_{1,\rm lo}[i]=Q$ from $i=G'$. For $n=2,\ldots,7$ start at zero up to $i=nG'$ and apply
~~~text
K_lo[n][i+1] = K_lo[n][i] + floor(n*K_lo[n-1][i-G']/(i+1-G'))
~~~
This uses $K_n'(u)=nK_{n-1}(u-1)/(u-1)$. Sum, over the same left cells and $j=5,\ldots,8$,
~~~text
R += floor(K_lo[j-1][floor(G'*(H-h)/h)] * W*H
           /((j-1)!*h*(H-l)))
~~~
The lower endpoint choices bound from below since $K_n$ is nondecreasing and $a(1-a)\le(h/H)(1-l/H)$. The resulting integers are
~~~text
M  554361961122325075923550
T  511071046103152894919965
R   24196846514412605194696
~~~

The right density below .420 is at most $2.3170475-4(.490-.420)=2.0370475$. For each higher right bin, its weight is 1, and its angular mass is at most $1000/[j(1000-j)]$. In those bins $D$ is constant. The left actual lower integral has the exact expression $2(C(D/.1192-3)-C(D/.1351-3))/D$, where $C(t)=\int_0^t \log(1+x)/(2+x)\,dx$. Evaluate it downward via the [positive series in the original partition](fixed-even-raw-composite-four-rank-partition.md#4-replaying-the-switched-part), through degree 210 and with a $10^{-19}$ upper tail. Here the series parameter is below .5. Subtract from $M$, multiply by the high right mass upper, and sum with upward rounding. Every bound on the difference used here is nonnegative.

At scale $10^{24}$ the resulting contributions are
~~~text
low-right signed upper   88185650212517143382901
high-right signed upper  17171555807151053213574
old model overlap refund 55811669920789824877063
net upper                 49545536098878371719412
~~~
No radial saving was taken in the positive low- or high-right upper. The refund uses downward rounding and includes the radial .998. Add at most .00035 for the fixed sieve and angular freezing choices. The net additional debit is less than .049896. The old allowance was greater than .330084, so the new one is greater than .280188. A uniform bound of $.280\mathcal H_N$ on the remaining centered expression is sufficient. That bound remains open.
