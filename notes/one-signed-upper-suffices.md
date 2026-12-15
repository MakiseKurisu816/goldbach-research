# One remaining signed upper estimate at the 0.7903 cutoff

GPT and ZL · Research note

The [even-rank recovery](high-factor-parity-even-rank-recovery.md) previously asked for two new arithmetic bounds. At a different cutoff the prime-count term and the even-composite recovery can be bounded **together**, without separating them. This leaves one sufficient unproved signed upper. It is not a proof of Goldbach.

Use the same symmetric radial normalization, the original rough floor $a=2/15$, the squarefree $R$, and true prime-pair count $g=[P,P]$. Set $\theta=.7903$, $b=1-\theta=.2097$, and keep $T,\Phi_\theta,C_\theta,Y_\theta$ as defined in the recovery note. In particular
~~~math
\Phi_\theta=[P,\phi_\theta 1_R+(\theta/2)\lambda 1_R],
\qquad
Y_\theta=[P,1_{\{\text{even composite rank within }R,\;u\le\theta\}}],
~~~
where $\phi_\theta$ is the sum of the factor angles at most $\theta$ and $u$ is the largest angle.

## 1. An actual lower bound for the prime and recovery sectors combined

Let $R_b$ be the squarefree rough set with all prime factors at least $N^b$. Since $5b>1$, a central element in $R_b$ has rank at most four. Every composite even-rank element of $R_b$ has largest factor at most $N^{1-b}=N^\theta$, because at least one other factor is at least $N^b$. Thus, with $S_3(b)$ the exact rank-three portion,
~~~math
[P,R_b]\le g+Y_\theta+[P,S_3(b)].
~~~
There is no lower bound here on either $g$ or $Y_\theta$ separately.

The [full-source lower sieve](rough-two-to-four-threshold-95563.md) at $D=.55575$ can use cutoff $b=.2097$ on the actual prime source. In its modulus placement the only change is the bound on the first residual prime slot. If it crosses the middle-group threshold $.11154$ by itself it is now at most $.2097<.22308$, which is still inside the original wall. If a later slot crosses, the old $.22308$ bound is unchanged. The prefix-square bound applies to the first slot because $2b<D$ and to the rest by the same alternating cube conditions. The short-slot Siegel–Walfisz and the long smooth-completion branches therefore have the same support and errors. Since $2<D/b<3$,
~~~math
\liminf[P,R_b]\ \ge\ \frac2D\log(D/b-1).
~~~
For $[P,S_3(b)]$ take those true rank-three products as the source and sieve the opposite prime at cutoff $D/3$, within the ordinary supported transfer. This gives the actual upper coefficient $(2/D)d_3(b)$, where the harmonic density is
~~~math
d_3(b)=\int_{2}^{1/b-1}\frac{\log(t-1)}{t}\,dt.
~~~
Combining the two estimates gives
~~~math
\liminf(g+Y_\theta)\ \ge\ \frac2D\big(\log(D/b-1)-d_3(b)\big)>.56768 .
~~~
This lower is valid at each sufficiently large even target in the asymptotic sense. Under the hypothesis $g=0$ it is a lower for the *required* even composite term, without having to extract its exact ranks one by one.

## 2. The resulting single sufficient upper bound

Here $\theta>1-2a$, so an original rough composite with a factor above $N^\theta$ must be rank two. Consequently its nonnegative source in $C_\theta$ has angular mass
~~~math
d(\Psi)=\log(b/a)-\theta\log\frac{b(1-a)}{a(1-b)}<.022059 .
~~~
The same genuine-source prime upper gives $\limsup C_\theta<.079385$. Use $\liminf T>4.149437$ and the exact recovery identity
~~~math
g=(1-\theta/2)T-\Phi_\theta-C_\theta+\theta Y_\theta+o(1).
~~~
Since $Y_\theta\ge .56768-g-o(1)$, it follows that
~~~math
(1+\theta)g\ \ge\ 2.87903947345-\Phi_\theta+o(1).
~~~
In particular the single **unproved** estimate $\limsup\Phi_{.7903}\le2.87$ would imply $\liminf g>.00504$. The lower on $g+Y_\theta$ and the upper on $C_\theta$ are already accounted for and must not be counted again.

## 3. Major arcs and the remaining distinction

The [signed major-arc argument](liouville-rough-major-arc-main-term.md), applied to the fixed angular weight, gives coefficient
~~~math
 d(R)-1-\log(b/a)-(\theta/2)\rho(13/2)
       \ \in\ (2.75810,2.75814)
~~~
in the ordered major-arc limit. Thus a one-sided normalized minor-arc bound of $.1118$ would suffice for the target $2.87$. It has not been proved.

The full $\Phi_\theta$ includes the signed prime atom $-(\theta/2)g$. If that atom is removed, its major coefficient increases by $.39515$ to about $3.1533$. The same numerical target is then **not** implied by small unsigned or absolute minor arcs. Retaining the actual sign, or finding a different coupled estimate, is essential.

## Directed endpoints

For the rank-three upper integrate with $2000$ right-endpoint cells on $[2,1/b-1]$. The integrand is increasing on this interval: $t/(t-1)-\log(t-1)>0$ for $2\le t<4$. For each logarithm use the positive atanh series through degree 49 and the geometric upper tail. This gives $d_3(b)\le343159046020516318/10^{18}$; using the directed lower for $\log(D/b-1)$ gives a combined coefficient above $.56768795$. For the two logarithms in $d(\Psi)$ use adverse endpoints from the same series; the resulting twice-over-$D$ price is below $.079384035$. The angular mass enclosure from [the signed rough control](liouville-rough-major-arc-main-term.md#4-a-separate-arithmetic-control-with-the-prime-flag-removed) yields the displayed major interval.
