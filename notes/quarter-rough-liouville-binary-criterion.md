# A quarter-rough Liouville criterion for binary Goldbach

Research checkpoint. Use $`H_N=C_NN/(\log N)^2`$, one half of $`N\mathfrak S(N)/(\log N)^2`$. For even $`N`$, let $`p<N`$ range over primes, put $`m=N-p`$, and retain $`m>N/(\log N)^4`$ with $`P^-(m)>N^{1/4}`$. Write $`R`$ for this count, $`T`$ for the same count weighted by $`\lambda(m)=(-1)^{\Omega(m)}`$, $`C_3`$ for the count at rank three, and $`G`$ for the retained two-prime count. No retained row has rank above three. The exact identity is
$$
2G=R-T-2C_3 .
$$

Using the inputs below, directed arithmetic gives
$$
\frac{2G}{H_N}\ \ge\
\begin{cases}
.01348087069767-T/H_N+o(1), & \text{without the forty-generation correction},\\
.13129874550244-T/H_N+o(1), & \text{with that correction}.
\end{cases}
$$
Thus a uniform limiting upper bound $`T/H_N\le .013+o(1)`$ or, with the stronger inputs, $`T/H_N\le .131+o(1)`$ would suffice. Neither upper bound for $`T`$ is proved here. Omitting the forty-generation correction does not remove the other imported analytic estimates.

## Analytic inputs and directed constants

- The dimension-one lower sieve at initial cutoff $`N^{.1}`$ and classical BV level $`N^{.49999}`$ gives the directed lower price $`11.20942317355723H_N`$. Buchstab then removes each true least prime from the range of exponents $`v\in[.1,.25]`$. For an upper estimate, relax the cofactor cutoff from $`N^v`$ to $`N^\chi`$. On each fixed cell $`[l,h]`$ set
  $$
  L=\min\{(1+l)/2,121/128-3h/2,105/128-h,(32-34h)/39\}-10^{-5},\quad
  \chi=\min\{l,(.5-h)/2\}-10^{-5}.
  $$
  Round levels down as in the verifier. The single-tag grouped estimates are those of the [source paper](https://arxiv.org/abs/2612.04463v1) and its [pinned supplement](https://github.com/Nero-17/goldbach-below-two/blob/42aa1e5976dce65dc63631490c0f67958089c104/supplements/sieve-170.zip), especially the first group of the lower proof and the defect analysis. The modulus groups cover the real combined sequence, not a separate distribution assertion for each fixed least prime. The code checks the support walls including the stronger low-rank condition $`h+2\chi<.5`$. The directed upper Buchstab integral is $`9.23181299098909H_N`$ without the table, and $`9.11399511618432H_N`$ with it. The corresponding floors for $`R/H_N`$ are $`1.97761018256814`$ and $`2.09542805737291`$.
- For the rank-three count, the source's positive physical upper price is less than $`6.67C_N/\log N`$, independently of the forty-generation table. See [Sections 2.3 and 3.2–3.3](https://arxiv.org/pdf/2612.04463v1#page=15), specifically Lemma 3.4(13) and the proof of Lemma 3.9, and the pinned supplement entry work/zhu-physical-upper-price.md. The source price is for an upper sieve in the prime arm; the true rank-three factors are all above $`N^{1/4}`$, so they are coprime to its sieving primes. Their ordinary unordered angular mass is
  $$
  J_3=\int_{1/4}^{1/3}\frac{\log((1-2x)/x)}{x(1-x)}\,dx\le .14723608035011 .
  $$
  The smallest factor has exponent $`x`$, and the next factor ranges from $`x`$ to $`(1-x)/2`$. Repeated factors cost $`O(N^{3/4})`$. Multiplying by the upper price gives $`2C_3/H_N\le1.96412931187047+o(1)`$.

The replay checks directed arithmetic, including interval coverage, not the analytic results cited above. Run with Python 3, assertions enabled, and the pinned sieve-170.zip as the command-line argument.

~~~python
"""One-sided, fixed-N quarter-rough Liouville criterion.
Checks only the directed arithmetic, not the analytic sieve/distribution inputs
and NOT the unproved signed upper bound. Python 3, with assertions enabled.
"""
from fractions import Fraction as F
from array import array
import hashlib, json, sys, zipfile
from pathlib import Path
assert len(sys.argv)==2
src=Path(sys.argv[1])
assert hashlib.sha256(src.read_bytes()).hexdigest()=="e5a6d3b6f9d3e56e62578b1941c9f7883835d75eb446662956205fea27000f25"
pfx="work/below170/defect-ordered-k6633834718896/"
raw=zipfile.ZipFile(src).read(pfx+"tables.json")
assert hashlib.sha256(raw).hexdigest()=="6ec8e148870fc9f8d88d94523116f1dc8521d33ce13b0e85b89c6c93896bbcc5"
D=10000000;Q=10**14;J=200000
H=[x*Q//2**80 for x in json.loads(raw)["H"][0]]
def up(a,b):return (a+b-1)//b
def tables():
 A=array('q',[Q])*(5*J+1);B=array('q',[0])*(5*J+1)
 C=A[:];F0=B[:]
 for k in range(2*J,5*J):
  B[k+1]=B[k]+up(A[k+1-J],k-J)
  F0[k+1]=F0[k]+C[k-J]//(k+1-J)
  if k>=3*J:
   A[k+1]=A[k]+up(B[k+1-J],k-J)
   C[k+1]=C[k]+F0[k-J]//(k+1-J)
 return A,F0
A,B=tables()
w=D//10;z=D//4;slack=D//100000;step=100
T0=D//2-slack
root=4*D*B[J*T0//w]//T0
rawprice=discprice=0
for l in range(w,z,step):
 h=l+step
 lam=min((D+l)//2,(121*D-192*h)//128,105*D//128-h,(32*D-34*h)//39)-slack
 chi=min(l,(D//2-h)//2)-slack
 assert 2*h<lam and 2*lam<D+l and h+2*chi<D//2 and 0<chi<l
 assert 2*chi<lam-h<=lam-l<5*chi
 assert 2*lam-l<D and 7*D+64*(2*lam+3*h)<128*D
 assert 23*D+64*(2*lam+2*h)<128*D and 39*lam+34*h<32*D
 assert 384*lam<233*D
 left=(200*(lam-h)-1)//chi-200
 right=200*(lam-l)//chi-200
 assert 200<=left<=right<800
 d=min(H[left:right+1])
 a=A[up((lam-l)*J,chi)]
 rawprice+=up(4*D*a*step,l*(lam-h))
 discprice+=up(4*D*(a-d)*step,l*(lam-h))
# J3 <= left Riemann sum. x=(3m+i)/(12m), 0<=i<m.
m=10000;L=12*m
j3=0
for x in range(3*m,4*m):
 # atanh z=((L-2x)-x)/((L-2x)+x)
 u=L-3*x;v=L-x
 ln=sum(up(2*Q*u**k,k*v**k) for k in range(1,17,2))
 ln+=up(2*Q*u**17,17*v**15*(v*v-u*u))
 j3+=up(L*ln,x*(L-x))
doubletriple=up(2*667*j3,100)
for name,v in zip(("root","ordinary upper","corrected upper","ordinary rough floor","corrected rough floor","J3","two triple charges","ordinary threshold","corrected threshold"),(root,rawprice,discprice,root-rawprice,root-discprice,j3,doubletriple,root-rawprice-doubletriple,root-discprice-doubletriple)):
 print(name,v,"/",Q,"=",float(F(v,Q)))

assert (root,rawprice,discprice,j3,doubletriple)==(1120942317355723,923181299098909,911399511618432,14723608035011,196412931187047)
assert root-rawprice-doubletriple>Q*13//1000
assert root-discprice-doubletriple>Q*131//1000


~~~


## Actual low-rank parity reduction

Write $`L=\log N`$, $`l=\log L`$, $`\delta=l^{-1/2}`$, $`D=N^{.5-\delta}`$, $`E=N^{\delta/2}`$, $`Y=N^{1/l^3}`$, $`J=\lfloor .05\log l\rfloor`$. Let $`\Phi(m)`$ be the signed quarter-rough weight defining $`T`$, and let $`Q_D(n)=\sum_{d\mid n,d\le D}\mu(d)`$. Then
$$
\sum_{m+n=N}\Phi(m)1_{P^-(n)>Y}Q_D(n)=O_A(NL^{-A}) .
$$
For this transfer, separate the three ranks of $`\Phi`$. Rank one uses ordinary BV; the other two use convolution BV with a genuine prime slot and a polynomial-length complementary product. Boundaries can be tiled by relative log-power meshes, with the small boundary errors controlled by the second divisor moment. A nonunit row requires a common factor of $`N`$ above $`N^{1/4}`$, costing a power saving. On surviving rows $`d`$ is $`Y`$-rough. Upper and lower fundamental-lemma weights at level $`E`$ for primes up to $`Y`$ have relative error smaller than any log power, since $`\log E/\log Y=l^{5/2}/2`$. Separate the signs before applying them. The sieve factor is $`Y`$-smooth, so its product with $`d`$ identifies both factors and stays below $`DE=N^{.5-\delta/2}`$, in the convolution BV range. The recombined principal sum contains
$$
\sum_{\substack{d\le D,\ (d,N)=1\\ P^-(d)>Y}}\frac{\mu(d)}{\varphi(d)}=O_A(L^{-A}).
$$
Extract $`1/\zeta(1+s)`$ from the corresponding Dirichlet series. The remaining Euler factor has absolute-series norm bounded by a log power on $`\Re s=-1/\log Y`$. Its tail beyond $`\sqrt D`$ is $`O(L^C e^{-c l^3})`$; on the rest use the usual log-power-saving harmonic Möbius prime number theorem.

Let $`\mathcal C`$ be the remaining real rows with $`m,n`$ squarefree, $`n>N/L^{12}`$, $`(n,N)=1`$, and $`n`$ composite with $`Y<P^-(n)\le P^+(n)\le N/D`$. The removed short $`n`$-interval costs $`O(N/L^{11})`$ by the first divisor moment. Nonsquarefree $`Y`$-rough $`n`$ cost $`O(NL^{3/2}/\sqrt Y)`$ by the square-divisor count and the second divisor moment; repeat factors on the quarter-rough $`m`$-arm cost a power saving. On the prime $`n`$-arm $`Q_D=1`$. For a composite with $`P^+(n)>N/D`$, the complementary cofactor is in $`(1,D)`$, and the Möbius sum is zero. Therefore $`T=-\sum_{\mathcal C}\Phi(m)Q_D(n)+o(H_N)`$.

For $`j=\Omega(n)\le J`$, the absolute mass of rows with any divisor exponent within $`2\delta`$ of $`1/2`$ is $`o(H_N)`$, even weighted by $`|Q_D|`$. Indeed, choose one prime in each complementary group with exponent at least $`1/(3j)`$. Fix the complementary product $`R=n/p`$ to the first chosen prime and put $`X=N/R`$. The elementary two-linear-form Selberg upper sieve for $`p`$ and $`N-Rp`$ to cutoff $`X^{1/20}`$ gives $`O(C_NXj^2/L^2)`$: the second form only needs to be rough, not prime. The local root count is one on primes dividing $`RN`$, and two otherwise; the finite Selberg sum at level $`X^{1/4}`$ captures at least half the full Euler product since its mean log-index is at most $`2\log(X^{1/20})+O(1)`$. The lcm error is $`O(\sqrt X\log^5X)`$, which is absorbed. The second chosen prime lies in an exponent interval of width $`O(\delta)`$, with reciprocal sum $`O(j\delta)`$. Sum the remaining $`j-2`$ primes unordered, with reciprocal mass bounded by $`(3\log l+O(1))^{j-2}/(j-2)!`$, and allow $`2^j`$ group assignments and $`|Q_D|\le2^j`$. The resulting relative cost is
$$
\ll\delta\sum_{2\le j\le J} j^3 4^j\frac{(3\log l+O(1))^{j-2}}{(j-2)!}
\le l^{-.5+.05\log(12e/.05)+o(1)}=o(1).
$$
Outside this strip, each complementary divisor pair contributes exactly one divisor to $`Q_D`$. Even ranks therefore vanish, since the two Möbius signs agree. The surviving low-rank rows are odd, with all prime factors below $`N^{.5-2\delta}`$; rank three has $`Q_D=-2`$. If $`\mathcal C^*`$ denotes these surviving low-rank rows, then
$$
T=2\sum_{\mathcal C^*,\,j=3}\Phi(m)
-\sum_{\mathcal C^*,\,5\le j\le J,\ j\ {\rm odd}}\Phi(m)Q_D(n)
-\sum_{\mathcal C,\,j>J}\Phi(m)Q_D(n)+o(H_N).
$$
This is a support reduction on actual rows. It neither estimates the signed low-rank terms nor discards the high-rank tail.
