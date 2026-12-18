# One compact actual negative interior exceeds the model on a positive proportion of targets

**GPT and ZL.** Unconditional. Use the original central weight w(x/N), smooth, nonnegative, not identically zero and supported in a fixed compact subinterval of (0,1), and the genuine ultra-rough physical ledger with z=exp(sqrt(log N)) and u=sqrt(N) exp(-o(log N)). Write J(T) for its radial model and S(T) for the binary singular series. There is a constant c>0 such that, for every sufficiently large ambient scale N, at least cN even targets T in the physical support have an explicit subfamily of the true negative rank-two by rank-three rows, including both orientations, with negative magnitude

~~~
               E_clip(T) > 1.0003 S(T) J(T).                     (1)
~~~

The contribution of this subfamily is identically the same in the u-only representative and the representative subtracting W(n)W(m). This is not a statement about a preassigned fixed target, possible counterexample targets, the positive compensators, or the complete Goldbach sign. The distinction from the [full low-rank average obstruction](https://github.com/MakiseKurisu816/goldbach-research/blob/be701cfd/notes/fixed-even-low-rank-negative-average-obstruction.md) is that the special marked product condition below yields a uniform true fixed-target upper estimate on the clipped bank, allowing a positive-proportion conclusion at a threshold above the whole radial model.

## 1. Genuine rows and a uniform fixed-target upper bound

Set delta=1/20000, eps=1/10^6, A0=4959/10^4. Use n=p q with p<q prime and m=T-n=c l r with c<l<r prime, both in the physical central support. Let a=log p/log n and t=log r/log m. The exact selected angle conditions are

~~~
                1/3<=t<=1/2-eps,
          eps<= a<=min(A0,t-delta).
~~~

Keep the native squarefree, target-unit and roughness masks, and both disjoint orientations. Since the triple's other two angles are at most t, its least angle is at least 1-2t>=2eps. Thus all factor primes exceed N^{eps/2} for large N, and the moving original roughness condition holds automatically. At the triple arm every prime singleton is below the actual n/u-type threshold and every product of two is above, with a fixed power margin; hence its normalized signed u-only weight is exactly +1. At the semiprime arm the normalized u-only weight is exactly -a, again by a fixed margin. Its larger prime exceeds N^.504 because 1-a>=.5041, while central support only changes the logarithmic scale by O(1). Precisely its short complements are the same for u and U=N^.504, so W(n)=0 there. Consequently E_clip is the sum of w(n/N) w(m/N) a on the selected actual rows, and it is the same negative block in the two representatives.

Freeze p,c,l. The crucial inequality is
~~~
   p c l = n^a m^(1-t) <= C N^(1-delta).
~~~
Thus the true free primes q,r in p q+(c l) r=T are on an integer lattice of length O(M), M=N/(p c l) >= N^delta/C. The native gates make p,c,l distinct and prime to T. In the lattice parameter there are exactly two forbidden roots off 2T p c l and one at primes dividing 2T p c l. Both genuine remaining primes exceed M^.01. The elementary dimension-two Selberg upper sieve at coefficient radius M^.01 gives an upper bound C S(T) M/(log N)^2 on their count. In detail the small-prime density product is at most C S(T)/(log M)^2 by the usual Mertens factorization; the three marked primes create only a bounded extra factor. A sufficiently short Euler product and Markov's inequality give the usual Selberg denominator lower bound from this product, with rounding O(M^{.02+o(1)}) absorbed since M>=N^delta/C and log M is comparable to log N. This is an upper sieve on actual two linear forms, not a prime-pair asymptotic. Both radial weights and a are bounded. The harmonic prime sums in p,c,l all range on fixed positive-power intervals, so each is bounded uniformly via Mertens. We obtain for every specified even T in the support
~~~
                   E_clip(T) <= C S(T) N/(log N)^2.               (2)
~~~

## 2. True weighted average and exact clipped integral

After summing over T, the condition (nm,T)=1 is just (n,m)=1. Pairs failing it have a common prime at least N^{eps/2}; by counting its divisibility on both integer arms, all such pairs cost at most sum_{p>=N^{eps/2}} O(N^2/p^2)=o(N^2/(log N)^2). Their weights are bounded and the actual prime marking on each integer is unique. All remaining pairs are automatically odd+odd and pass the genuine roughness gate. Thus this average opens into two ordinary prime-product measures rather than assuming any independence on a single target.

On compact angular boxes the ordered semiprime density is da/[a(1-a)], and its magnitude weight is a. In the triple, write x=log c/log m, y=1-t-x. The ordered triple density is dx dt/[x(1-t-x)t] on 1-2t<=x<=(1-t)/2. These formulas follow by applying the ordinary prime number theorem to the last prime on central intervals of fixed relative length while the earlier primes are held fixed; then use the harmonic prime measure d theta/theta on each fixed positive-power interval. Integrating the last prime in physical position yields the radial factor integral w(x/N)/log x dx on each arm. One can first apply this to finite disjoint strictly interior boxes, and then approximate the stated compact angular set by such boxes from below and above: all angles are separated from zero, and its piecewise smooth boundaries have measure zero. No uniform large-angular or tail limit is needed. Integrating x over its range gives log(t/(1-2t))/[t(1-t)].

Set K_N=integral w(x/N)/log x dx. The actual clipped average is therefore
~~~
 sum_{T even} E_clip(T) = (C_clip+o(1)) K_N^2,
 C_clip = 2 integral_{1/3}^{1/2-eps}
    log((1-eps)/(1-min(A0,t-delta))) log(t/(1-2t))
    / (t(1-t)) dt .
~~~
Both orientations provide the factor 2. From the elementary even singular-series mean, by partial summation with J, sum_{T even} S(T) J(T)=(1+o(1))K_N^2. For clarity this mean follows by expanding the positive squarefree Euler divisor sum of S, averaging over even T and using absolute convergence after division by each divisor. The average singular series over even T is 2; combined with spacing two its weighted density is one. The radial quantity K_N^2 is comparable to N^2/(log N)^2.

Here is an exact lower certificate C_clip >= 1000643389655/10^12 > 1.0006. Divide [1/3,1/2-eps] into 50,000 equal cells. The two logarithms in the numerator are nonnegative and increasing, so take them at the left endpoint; t(1-t) is increasing there, so take it at the right endpoint. For rational x>=1, reduce by a power of 2 to y in [1,2), and use the first 12 positive terms of log y = 2 sum_{j>=0} ((y-1)/(y+1))^(2j+1)/(2j+1), with every elementary operation rounded down at scale 10^12. Use the same series for log 2. This is rigorous without floating-point quadrature. The following Python 3 replay uses only integers:

~~~python
S = 10**12
M = 50_000
D = 3_000_000 * M
G = 499_997  # grid step is G / D

def reduced_log(n, d):
    u = S*(n-d)//(n+d)
    u2 = u*u//S
    v = u
    r = 0
    for j in range(12):
        r += 2*v//(2*j+1)
        v = v*u2//S
    return r

log_2 = reduced_log(2, 1)

def floor_log(n, d):
    k = 0
    while n >= 2*d:
        d *= 2
        k += 1
    return k*log_2 + reduced_log(n, d)

R = 0
for i in range(M):
    T = 1_000_000*M + i*G
    U = T + G
    A = min(4_959*D//10_000, T-D//20_000)
    x = floor_log(D-D//1_000_000, D-A)
    y = floor_log(T, D-2*T)
    R += (2*G*D*x*y)//(S*U*(D-U))
assert R == 1_000_643_389_655
assert R*10_000 > 10_006*S
~~~

## 3. Positive-density conclusion, not merely a mean

Let L be the even targets satisfying (1). Off L the clipped mass is at most 1.0003 S(T)J(T). The strict gap in the angular lower bound implies sum_{T in L} E_clip(T) >= c_1 N^2/(log N)^2 for large N. Meanwhile the elementary second moment sum_{T<=C N}S(T)^2<=C' N follows from its nonnegative Euler divisor expansion: the local increments of the squared singular factor are O(1/p), and after averaging divisibility each is O(1/p^2). Apply Cauchy to the fixed-target upper bound (2) on L to get
~~~
 c_1 N^2/(log N)^2
     <= C N/(log N)^2 * sum_{T in L} S(T)
     <= C'' N/(log N)^2 * sqrt(N #L).
~~~
Hence #L>=cN. The proof neither assigns any lower bound on a given target nor allows this adverse block to be removed without its actual positive compensators. It is compatible with a separately proved universal positive reservoir on the same u-only ledger; no two numbers in these distinct results have been subtracted.
