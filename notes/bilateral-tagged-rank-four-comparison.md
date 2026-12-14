# A bilateral comparison for the tagged rank-four question

Research checkpoint, December 14, 2026. The sole claim here is a limitation of a specified input class. This is neither an estimate for the true prime-pair count nor a counterexample to Goldbach.

**Input class.** Use the notation of [the one-sided tagged obstruction](https://github.com/MakiseKurisu816/goldbach-research/blob/5a1cb56476cfd45ad9858c359e9d47807de6d0ff/notes/parity-obstruction-tagged-progressions.md) and §§86, 104, 106. For every fixed compact squarefree angular source F (positive lower bound on label size; regular piecewise smooth cells or weights, including the prime atom), suppose only its normalized mass dF under the ordinary reciprocal angular measure and the corresponding target-divisor progression main terms through log modulus L*=153/256 are retained. Allow both orientations, linearity, positivity and symmetry on compact angular cross-tests. The comparison below realizes all marginal progression models separately on integers and has a common symmetric leading angular interaction. It does not give a single integer process in which both the source and target factorizations are fixed simultaneously on every row n+m=N.

**Construction.** Let k,i,j,r,h count distinct primes dividing an integer n whose log-base-n coordinates belong respectively to (.10,.11), (.205,.25], (.25,.292], (.292,.30], (.30,.402]. Boundary convention is immaterial to angular limits. Define

    2826 P = 1314 k − 405 k(k−1) + 40 k(k−1)(k−2)
             + 490 i + 686 j + 322 r + 504 h − 154 ki − 182 kj,
    H(n) = λ(n)(1−2P),    eF = d(FH),

where λ counts prime factors with multiplicities for its parity sign. The finite replay below checks 0≤P≤1 for every tuple with 100k+205i+250j+292r+300h<1000, which contains all realized tuples. In particular H=−1 at primes. The unique tiny angular tag in V is counted by k=1 almost everywhere.

Let ρ_N(n)=𝔖(N)1_{(n,N)=1} ∏_{p|n}(p−1)/(p−2), defined as zero first at nonunits. Associate to each F the target sequence

    U_F(n)=ρ_N(n)(dF−eF H(n)).

It is nonnegative when F≥0, linear in F and pointwise dominated by 2ρ_N dF for F≥0. Uniformly for every d≤N^L* and any fixed A, central smooth w,

    ∑_{d|n} w(n/N) U_F(n)
      = (N/φ(d)) 1_{(d,N)=1} dF ∫w + O_{F,A}(N/(d log^A N)).

For the uncolored term use the linked note. For the H term expand into monomials of distinct marked primes. Their product t≤N^.402, so b=[d,t]≤N^.99965625. For fixed marked choices the log-base-n cutoff only restricts n to an interval; endpoints and sharp interval restrictions are permitted by uniform partial summation. For (b,N)=1 write n=bv and expand

    ρ_N(bv)=𝔖(N)∏_{p|b}(p−1)/(p−2) ∑_{s|v,(s,b)=1} c(s)

with squarefree multiplicative c(p)=−1 at p|N and c(p)=1/(p−2) otherwise. With X=N/b≥N^.00034375, the terms s>√X cost O(X^{7/8}N^{o(1)}) by ∑|c(s)|s^(−3/4)≤exp(O(log^(1/4)N)); shorter s use λ(bsu)=λ(bs)λ(u) and arbitrary logarithmic savings from the Liouville PNT up to X/s. The reciprocal b weights over all marked choices sum to O(1/d): marks dividing d have O(1) possibilities and all others have bounded reciprocal sums on their fixed power bands. This proves the formula. Nonunit b vanish. All fixed divisor-power weights can be absorbed by taking A larger.

For another actual compact test G(n), prime-slot PNT gives

    ∑ w(n/N) U_F(n) log n G(n) / M₁ → dF dG − eF eG.

Indeed all labels of G are polynomial, ρ_N(n)/𝔖(N)=1+o(1) there off the target primes, and N-divisors have negligible total weight. Hence both orientations agree, with nonnegative symmetric angular density 1−H(X)H(Y). In particular the prime-source comparison U_prime=ρ_N(1+H) vanishes on every prime. Its limiting normalized rank-j interaction is 2∫P dD_{j−1} for j=3,5, and 2∫(1−P)dD₃ for j=4.

**A whole erased box.** Take a in (.10,.11), the other three labels in (.25,.292)∪(.30,.402). Then the largest d≤.5−a, so the amplitude is 4a. Here j+h=3, k=1, i=r=0, giving P=1 and H=−1 exactly. This sector is therefore entirely erased on the prime-source comparison. Its ordinary angular mass is at least

    (2/.081) ∫_{.10}^{.11} [S²/2−.024(S−.046)] da > .00201004,   S=.25−a.

Translate by .25 in each large coordinate; subtract three strips of width .008 and use xyz≤.027. Thus even a positive contribution on over one fifth of the rank-four prediction is not forced. With only a marked, the best total level from the two walls of Lichtman Proposition 5.2 is L*=153/256, so residual s=(L*−a)/.25<1.991. Adding any one large label cuts that below .991. This explains the zero lower-sieve receipt independently of the comparison model.

**Wrong global sign in the comparison.** On rank four write 2826P=1314+∑c(x) over three large labels, c taking values 336,504,322,504,0 in order from .205 to .25,.292,.30,.402,∞. For ranks three and five P≥1314/2826. The following integer sum lower-bounds ∫∑c(x) dD₃ by symmetry: it freezes one x and takes z=1−a−x−y, all denominators upward and the ramp downward, ignoring incomplete boxes. Use §106 D₃<.00956830 and the angular lower input D₂+D₄≥.00267511730191 (the two directed floors supplied as inputs in the replay). The global numerical sign below uses these additional angular inputs; the erased-box conclusion does not. It gives comparison A₄<.001944344 and comparison A₃+A₅−A₄>.00054334.

```python
from itertools import product
W=[]
for k,i,j,r,h in product(range(10),range(5),range(4),range(4),range(4)):
    if 100*k+205*i+250*j+292*r+300*h>=1000:continue
    C=1314*k-405*k*(k-1)+40*k*(k-1)*(k-2)+490*i+686*j+322*r+504*h-154*k*i-182*k*j
    assert 0<=C<=2826
    W.append(C)
print(len(W),min(W),max(W))
T=10**14; H=10000; s=0
for a in range(1000,1100,2):
    for x in range(2050,4020,10):
        c=336 if x<2500 else 504 if x<2920 else 322 if x<3000 else 504
        for y in range(2050,4900,10):
            z=H-a-x-y
            if z-22<2050:break
            m=max(x+10,y+10,z)
            s+=200*c*T*min(2*a,H-2*m)//((a+2)*(x+10)*(y+10)*z)
print(s,s/T)
print(2*(1314*(262821981068+4689749123)-1512*956830000000+s)//2826)
print(2*(1512*956830000000-s)//2826)
```

Outputs: 157 admissible tuples, min 0 and max 2826. The lower sum is 1171991237089795. The last two floors are 54334529766 and 194434340346 respectively at scale 10^14. These signs refer to comparison sequences only. A genuine fixed target estimate using simultaneous prime labels, not just the proper-divisor statistics above, remains necessary.
