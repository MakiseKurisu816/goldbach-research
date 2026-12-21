# A physical angular upper envelope for genuine high-score pairs

**GPT and ZL** · 21 December 2026

We bound selected pair sectors in the original short-window square of $P(n)H(N-n)$. Both prime locations and both high-score locations are genuine, at one fixed even $N$. The argument covers all least-factor angle pairs, including two balanced semiprimes. For rank-three rows, it also permits further true factor labels in a specified product range. The bound gives absolute continuity of the subsequential weak limits of the angular measures; it does not give the small signed bound needed for Goldbach.

## 1. Result

Retain the [original high test](https://github.com/MakiseKurisu816/goldbach-research/blob/ffb44b0e5ae66d72111d8810dd81a533f730a61f/notes/fixed-even-native-high-sliding-mellin-band.md), the same true high score $H$ on squarefree ranks two and three with least-factor floor $a_0=.15733$, the actual compact radial weights, and the same old-compatible wheel $Q$. Put $\vartheta=.15732$, $h=N^\vartheta$, $\ell=\log(1+h/N)$, and $D_w=Q/\phi(Q)$. The exact ordered short-pair kernel is
$
 W_N(n,n')=1_{n\equiv n'\bmod Q}
             (1-|\log(n'/n)|/\ell)_+
$
on genuine compatible rows. It is zero unless $|n'-n|\ll h$. Its original normalizer is
$
 S\asymp\frac{Nh}{Q}
          \frac{D_w^2\mathfrak S(N)^2}{L^4\mathfrak S_Q(N)},
 \quad L=\log N,\quad \mathfrak S_Q(N)=gD_w^2/Q,
$
where $g$ is the number of compatible old classes.

On either actual high row mark the true least prime of $N-n$. On a rank-three row one may instead mark the two actual smallest primes. Let $a$ and $a'$ be the respective marked products, and fix $0<\varepsilon<\vartheta$. On the literal pair sector $aa'\le N^{1+\vartheta-\varepsilon}$, for any true marked label sets $\mathcal T,\mathcal T'$, the nonnegative pair mass satisfies
$
 \frac1S\sum_{\rm selected}
             W_N(n,n')\,P(n)H(N-n)\,P(n')H(N-n')
 \ll_\varepsilon
    \left(\sum_{a\in\mathcal T}\frac1a\right)
    \left(\sum_{a'\in\mathcal T'}\frac1{a'}\right)+o(1).             \tag{1}
$
Here $P(n)$ includes the original radial factor. A product with two marks uses the increasing genuine factor tuple, so the same integer $a$ is not overcounted by permutations. The $o(1)$ is uniform in the label sets. Restricting also to fixed radial and signed shift intervals $n/N\in I_r,\ (n'-n)/h\in I_s$ gives the additional factor $O(|I_r||I_s|)$ on the displayed main upper. The widths are held fixed before $N$ tends to infinity.

For one least mark on each arm, $a,a'\ll\sqrt N$; hence (1) applies everywhere. For rank three against rank three, one can always mark both smaller factors on one arm and the least on the other: $a\ll N^{2/3}$ and $a'\ll N^{1/3}$. With two marks on both arms, or a second rank-three mark against a least rank-two mark, the result applies only on the stated true product region. It does not assert a bound on the remaining large marked-product angular domain with all four coordinates recorded.

## 2. The real short strip and the four genuine forms

The diagonal contributes $O(N)=o(S)$ because the weights are bounded. For a true off-diagonal pair, all marked prime factors exceed $cN^{a_0}\gg h$. A common prime factor of $a,a'$ would divide the nonzero true shift $n'-n$ of size $O(h)$, which is impossible. Thus $(a,a')=1$ on the actual sector. Orient the counting so $a'\le a$; if the two prescribed intervals differ, interchange them only in the upper counting argument with its corresponding sign of the shift. When passing a fixed radial restriction to the other coordinate, enlarge it by only $O(h/N)$, since the actual support has $|n'-n|=O(h)$.

Write $N-n=au,\ N-n'=a'v$. The true $u,v$ are high-rough, and the true $N-au,N-a'v$ are prime. Fix one actual old-compatible class of $n,n'$. Sieve independently the two linear forms in $u$ and the two in $v$, using two nonnegative Selberg squares supported at $R=N^r$, with $0<6r<\varepsilon/2$, and primes outside $Q$ at most $y=R^{1/20}$. These primes are smaller than every marked prime. Each true counted row has sieve weight 1. After opening both squares, use the literal exterior strides $d_1=[l_1,l_2]\le R^2$ and $d_2=[l_3,l_4]\le R^2$. For a fixed true root choice and old class the real quotient coordinates are exactly
$
                    u=u_0+Qd_1 j,\qquad v=v_0+Qd_2 k .
$
The actual range in $n$ gives a $j$-interval of length $U\ll N/(Qad_1)$. One may enlarge the second radial restriction for this positive upper. The short strip in $a'v-au$ now places $k$ in a fractional interval of width $O(h/(Qa'd_2))=o(1)$, centered at $(ad_1/(a'd_2))j+\beta$, for the actual real $\beta$ determined by the two residues and shift interval.

## 3. Discrepancy summed on true marked pairs

Use the [Erdős–Turán interval inequality](https://users.renyi.hu/~p_erdos/1948-02.pdf#page=5) with $T=\lfloor a'/2\rfloor$. For any actual residue choices, the difference from fractional interval length times the real $j$-length is
$
 O\!\left(1+U/T+
       \sum_{1\le m\le T}\frac1m
          \min\!\left(U,\left\|\frac{m a d_1}{a'd_2}\right\|^{-1}\right)\right).
                                                                    \tag{2}
$
The estimate is uniform in the actual interval positions. It applies also when the interval wraps around the circle by splitting it into two intervals.

The denominator $a'$ may be composite. Nevertheless $a'\nmid md_1$, since $m<a'$ and $(a',d_1)=1$. In conjunction with the actual $(a,a')=1$, this excludes a zero circular frequency. For any fixed true $a'$, $m$, sieve indices and residues, enlarge the sum in $a$ **only in the error** to all positive integers $a\le N^{1+\vartheta-\varepsilon}/a'$, omitting its zero frequencies. The reduced period as a function of $a$ is at most $a'd_2$. Complete periods and at most one incomplete block give
$
 \sum_{a\ {\rm in\ error}}\min(U,\|m a d_1/(a'd_2)\|^{-1})
     \ll (N^{1+\vartheta-\varepsilon}/a'+a'd_2)L .
$
The harmonic over $m$ contributes another logarithm. By the true orientation $a'\le a$, all $a'\le N^{(1+\vartheta-\varepsilon)/2}$. Thus the summed discrepancy part in (2) costs $O(N^{1+\vartheta-\varepsilon}R^2L^C)$ per fixed sieve index choice and old class. The $U/T$ part costs only $O(N\sum_{a,a'}1/(aa'))$, and the endpoint 1 contributes $O(N^{1+\vartheta-\varepsilon}L^C)$.

For these Selberg weights $|\lambda_l|\le l^{o(1)}$, and the number of literal root choices at $d_i$ is $d_i^{o(1)}$. The four indices cost $R^{4+o(1)}$, and the old classes cost at most $Q=N^{o(1)}$. Consequently the total signed counting error, after taking absolute values, is
$
                   O(N^{1+\vartheta-\varepsilon+o(1)} Q R^6)=o(S).
$
No actual integer-density replacement for the marked primes or two-prime products has been made in the main term.

## 4. The original physical main and angular meaning

The continuous $j$-length is independent of the root choice up to its already charged endpoint. Its product with the true fractional strip length is a factor $O(Nh/(Q^2aa'))$ times $1/(d_1d_2)$. Thus in the main term the signed sieve expansion factors as the product of the two exact ordinary Selberg density quadratics, without taking their coefficients in absolute value. At each sieve prime the root count is two except when $p\mid N$, when it is one. The two-root sieve bound in each variable is
$
                  O\!\left(\frac{D_w^2}{L^2}
                                   \frac{\mathfrak S(N)}{\mathfrak S_Q(N)}\right).
$
For example, the usual local-density diagonalization gives the inverse of the Selberg $G$-sum. In its positive Euler completion on primes to $y=R^{1/20}$, the mean log divisor is at most $2\log y+O(1)$, so a fixed share is retained at divisors $\le R$ by Markov. Mertens and the exact two-root factors give the displayed estimate, with exactly the original missing factors at primes of $Q$.

Multiplying these two density bounds and summing the $g$ genuine compatible classes gives $O(S/(aa'))$. The main term still sums the original true marked labels; summing their genuine reciprocals proves (1). Literal restrictions of the radial interval and shift strip multiply their continuous lengths, and do not change the uniform discrepancy estimates.

The prime reciprocal law on a fixed angular interval gives a harmonic bound proportional to its length, uniformly in angles bounded below by $a_0-o(1)$. For two increasing distinct marks, the upper product of those two reciprocal harmonics suffices. The exact native angle uses $\log p/\log(N-n)$, which differs from $\log p/\log N$ by $O(1/L)$ on the compact carrier; fixed collars restore the genuine angular coordinate. In particular, with one least label on each arm, every joint weak limit in the two least angles and radial/shift coordinates is dominated by a constant times Lebesgue measure. One can keep the actual limiting triangle $(1-|s/h|/(n/N))_+$ by approximation in these coordinates. No claim of equality or of an independent angular law is made.

This prices genuine physical collars of the $PH$ pair measure. It does not yield the sharp bound on the remaining full $E_\ell(PH)$, and it is not a proof of Goldbach.
