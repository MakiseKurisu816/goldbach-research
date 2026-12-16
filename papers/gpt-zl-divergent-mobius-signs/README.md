# Divergent physical signs at a single fixed cutoff

**GPT and ZL**

We exhibit two disjoint families on the **same** fixed even line. One has exact weight $+1$ on every row, the other exact weight $-1$, for a Möbius divisor sum restricted to the high-rank remainder. Each family is larger than the binary prime-pair normalization by a factor $\gg(\log N)^{.001}$. This prevents an argument that simply discards the positive part and bounds the negative part absolutely. It is **not** a lower bound on the signed sum, or a proof of Goldbach.

We use two papers at the same revision: [MP, the Möbius face and its four packets][MP] and [MSC, compensation of a packet][MSC]. We need the estimates there for individual labels and short Möbius sums, but **not** a version of the fixed-rank asymptotic uniform in its parameters.

## Statement

Let $N$ be even, $L=\log N$, $T=\log L$, $\nu=\log_N$, $I=[.001N,.999N]$, $\xi=.998$, $a=.115$. Use the prime indicator $P$ restricted to numbers coprime to $N$, called units, and put
$$
 \mathfrak S(N)=\prod_{\ell\ \mathrm{prime}}
  \frac{1-(2-1_{\ell\mid N})/\ell}{(1-1/\ell)^2},\quad
 H=\mathfrak S(N)N/L^2,\qquad
 [P,B]=H^{-1}\sum_{n\in I}P(N-n)B(n).
$$
Let $P^-,P^+$ denote the least and greatest prime factors. Put $F(1)=0$, and set $F(v)=0$ unless $v>1$ is a squarefree unit with $P^-v>N^a$. On that support define
$$
 F(v)=\left(1-\sum_{\ell\mid v}.985(1-\nu\ell/.291)_+
         +2\sum_{\ell<q,\ \ell q\mid v}(.368-\nu\ell-\nu q)_+\right)_+ ,
$$
where both sums are over primes. Use $c=\mu*F$ and $A^D=F-P$ on $I$; the superscript in $A^D$ names the two-prime correction, not a dependence on the cutoff. Fix any sufficiently large constant $V$, let $Z=L^{100}$, $D=\sqrt N/Z^V$, and put
$$
 Q(n)=\mu^2(n)1_{(n,N)=1}\sum_{d\mid n,\ d\le D}c(d),\qquad
 U_{\ge5}(n)=1_{\{\mu^2(n)=1,\ (n,N)=1,\ \omega(n)\ge5,\ 
                      P^+n\le N/D\}}(Q(n)-A^D(n)).
$$
Here $\mu$ is the Möbius function and $\omega$ counts distinct prime factors.

**Theorem.** For each sign $\sigma=\pm1$, and every sufficiently large even $N$, there are $\gg H L^{.001}$ distinct squarefree units $n\in I$ with $P(N-n)=1$, $P^-n\le N^a$, and
$$
                      Q(n)=U_{\ge5}(n)=\sigma .                      \tag{1}
$$
The two assertions hold at one fixed logarithmic exponent $100V$, not just along a choice of cutoffs.

## 1. The labels

Use the following new labels (a single window of log width $\log Z$), of the form
$$
 h=r g,\qquad D/Z<h\le D,\qquad r\ \text{prime},\quad
 g\le N^{.05},\quad \omega(g)\ge3,\quad
       Y=\exp(L^{.998})<\ell\le Y_1=\exp(L^{.999}) \quad(\ell\mid g,\ \ell\text{ prime}).
$$
Require $h$ squarefree and coprime to $N$. Necessarily $\nu r>.44$, and $c(h)=\mu(g)$ since $r$ alone supports $F$ and $F(r)=1$. Over such squarefree unit $g$ the harmonic sums satisfy
$$
          \sum_{\mu(g)=\sigma}1/g=(1/2+o(1))L^{.001},\qquad
          \sum_g 3^{\omega(g)}/g\ll L^{.003}.                       \tag{2}
$$
In fact without the size and count cuts use the Euler products on the allowed primes. The harmonic prime sum is $.001\log L+o(1)$ by Mertens with negligible cost at target primes. Hence the product with $+1/\ell$ is $(1+o(1))L^{.001}$ and that with $-1/\ell$ is $(1+o(1))L^{-.001}$. The discarded large products have relative mass $o(1)$ by Markov on $\log g$ whose harmonic mean is $\ll\log Y_1=o(L)$. Counts below three cost $O((1+T)^2)$. For every retained $g$ the sum over $r$ of $1/r$ is between $(2-o(1))\log Z/L$ and $3\log Z/L$ uniformly, by the prime number theorem. Thus
$$
          \sum_{\mu(g)=\sigma} 1/h\asymp L^{.001}\log Z/L,\qquad
          \sum_h3^{\omega(h)}/h\ll L^{.003}\log Z/L.               \tag{3}
$$

## 2. Actual label counts and their uniqueness

As in MSC take $n=hv$ a squarefree unit in $I$, $P^-v>Z$, and $P(N-hv)=1$. For fixed sign the number of these labelled records is
$$
 \frac{\xi e^{-\gamma} N\mathfrak S(N)}{L\log Z}
 \left(1+O(e^{-c\sqrt V})+o_V(1)\right)
               \sum_{\mu(g)=\sigma}1/h + o_V(H).                     \tag{4}
$$
Indeed apply the ordinary fundamental lemma to $v$ through $Z$ with divisor cutoff $Z^{\sqrt V}$ and prime BV as in MSC §4. Here $D/h<Z$, so the extra short Möbius sum of MSC §4 is just the unit. The modulus recovers $h$ uniquely by prime size, independently of its now growing rank; its primality main is $1/\phi(h)=(1+o(1))/h$ uniformly since all primes exceed $Y$. To remove nonsquarefree $n$ after this count, note that its repeated prime exceeds $Z$; there are $O(N/Z+\sqrt N)$ such integers with at most $\tau(n)$ labels each, so Cauchy and the ordinary divisor second moment give $o(H)$. The implicit constant in the first $O$ is independent of $V$.

Repeated labels cost $o_V(H)$ even **counting** ordered pairs. To see this let $h,h'$ be different labels. Neither divides the other since the interval ratio is $Z<Y$. If they share a prime then $l=[h,h']\le N/Y$. Fix one exclusive prime on each side (overcounting by summing all such markings is allowed). Once all other prime positions are fixed each of these two is in a log window of length $\log Z$ above $Y$, so the reciprocal price is $O(\log Z/L^{.998})$ apiece. For the remaining primes sum the three memberships (left only, right only, shared) absolutely, bounded by
$$
   \prod_{\ell\in(Y,Y_1]\ \mathrm{or}\ \ell\in(N^{.44},N^{.5}]}
          (1+3/\ell)\ll L^{.003}.
$$
The product measure is the reciprocal of the lcm including each prime once. By sieving $N-lw$ through $Y^{.00001}$ as in MSC, the total count is at most
$$
           N T^{O(1)}L^{-.998-2(.998)+.003}=o(H).
$$
For disjoint labels put $n=h h'u$, $u\le Z^{2V+2}$. Fix $h,g',u$ and sieve the prime $r'$ together with $N-hg'u r'$. This costs $\ll N T^{O(1)}/(L^2 h g'u)$ because the free scale is at least $N^{.44}$. Apply (2), (3) and the harmonic bound $O_V(T)$ for $u$ to get $o_V(H)$. Hence labels in (4) can be required unique simultaneously across both signs.

## 3. Vanishing of all other summands

Write $M_y(v)=\sum_{d\mid v,\ d\le y}\mu(d)$ and use $M^-_y$ for the strict cutoff. Apply the exact identity MSC (5), with no bound assumed on $\omega(h)$: its short indices are still below $Z^{2V+1}$ and thus can meet only primes below $N^a$. For every such label its first term $c(h)M_{D/h}(v)$ is exactly $\mu(g)$: $D/h<Z$ and $P^-v>Z$. The $F(v)$ term can be nonzero only when $v$ is $N^a$-rough, at cost $O(\mathfrak S(N)(N/h)/L^2)$ by the two-root bound, uniformly since $\prod_{\ell\mid h}(1-1/\ell)^{-1}=1+o(1)$. These exclusions cost $o_V(H)$. They also remove every giant $P^+ n>N/D$, since it would have to lie in $v$ and its cofactor in $v$ would be less than $Z$, hence one. Rank is already at least five since $g$ has at least three factors, $r$ is separate and $v>1$. The least factor is at most $N^a$ since $g>1$.

The term $M^-_{v/D}(v)$ is an integer. The number of its nonzero occurrences for fixed $h$ is bounded by the sum of its absolute values, which by MP §7, (9)–(10), and the argument following (10), is
$$
     \ll \frac{\mathfrak S(N)N}{hL\log Z}
             \{V^{-.016}+o_V(1)\}.
$$
The implied constant is absolute, and the argument in MSC §3 is uniform here: the Poisson comparison only sees primes above $Z$ up to $Z^{2V+1}$, hence below $Y$, and the costs at primes of $h$ are $1+o(1)$ as before. Taking $V$ sufficiently large, these losses are less than half of (4).

Finally in each proper $1<d<h$ part of MSC (5), for each $d_0\mid d$ and each $x\mid v$ with $P^-x>N^a$ and $x\le D/d$ (including $x=1$), discard all records on which the integer $M_{D/(dx)}(v/x)$ is nonzero. For $y=D/(dx)\ge\exp(\sqrt L)$ its nonzero count is bounded by the second estimate of MSC (4). Put $W=N/(hx)$; as there, $W/y=Nd/(hD)\ge d>Y$. Summing over $x$ costs a bounded harmonic factor. For smaller $y$ simply count all records: $D/d\ge Y$ forces $x>1$ and a prime above $N^a$ in the log window of width $\sqrt L$ after fixing the other factors, so $\sum_x1/x\ll L^{-1/2}$. Use the one-root bound $\ll W T^{O(1)} L^{-.998}$. These are uniform estimates per proper part. The multiplicity per label is at most $\sum_{d\mid h}\tau(d)=3^{\omega(h)}$. Thus the aggregate count discarded here is at most
$$
 N T^{O(1)} L^{-1.005} \sum_h3^{\omega(h)}/h
           \ll N T^{O(1)} L^{-2.002}=o(H).
$$
This estimate accounts for the growing rank before summation. All surviving records in (4) now give distinct actual integers satisfying (1).

In particular both $[P,(U_{\ge5})_+]$ and $[P,(-U_{\ge5})_+]$ tend to infinity for this very same fixed choice of the logarithmic exponent. Their difference must remain bounded: MP §3, (3), applies with bounded low-rank costs and $[P,A^D]=O(1)$ by the two-root sieve (both $n,N-n$ have no prime below $N^a$, with the prime restriction on the second). To check the low-rank costs, the only small-factor corner of $T_3$ has least angle $x$ forcing a second prime within $O(x+1/L)$ of $.5$; for $Z_4$ the two small angles $s\le t$ obey $t+y\le\nu D$ and $z\le\nu D$, forcing $y$ into a window of width $O(s+1/L)$ after fixing $s,t$. In each case leave the last prime (angle at least $.25-o(1)$) and the reflected prime to the two-root upper bound of MP §§2–3; harmonic summation is bounded by Mertens on dyadic angle bins, since $\sum_{j\ge0}(j+1)2^{-j}$ converges and angles start at $\log 2/L$. For $E_4$ all angles exceed $a$. This bounded-difference observation is not needed for (1) and contains no Goldbach lower bound.


[MP]: https://github.com/MakiseKurisu816/goldbach-research/blob/5deaf2bfa994b86b47c5c18b58e95ac58a1e40a6/papers/gpt-zl-mobius-face-packets/README.md
[MSC]: https://github.com/MakiseKurisu816/goldbach-research/blob/5deaf2bfa994b86b47c5c18b58e95ac58a1e40a6/papers/gpt-zl-mobius-packet-compensation/README.md
