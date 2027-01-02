# R97: sharp finite-colour slope through eight colours and strengthened pointwise semicircle certificate

January 2, 2027. Same actual completed finite real-colour Gram and notation as R94. No new arithmetic lower bound on the actual profile V.

## The pointwise strengthening

Write h=11/40, H=h²=121/1600, rho=H/(1-H)=121/1479, k=2h/(1-H)²=1408000/2187441, d=kh-rho=208241/2187441, alpha=951/10000. Thus 0<alpha<d and 0<k<1. At each real pair let |x|+|y|≤1, z=y² and D=(sqrt(1-(x+y)²)-sqrt(1-(x-y)²))/2. We prove the stronger global inequality

    D² >= rho z - k(x+h)z + alpha z².                        (R97-P)

For z=0 it is immediate. If x≥0 the RHS is nonpositive, since rho-k(x+h)+alpha z = -kx-d+alpha z<0. Otherwise set p=-x∈[0,1], q=kp-d+alpha z, A=1-p²-z. If q≤0 the inequality is trivial. If q>0, then q≤kp, since z≤(1-p)²≤1. In particular zq≤p sqrt(z)≤A/2. The exact identity D²=(A-sqrt(A²-4p²z))/2 identifies D² as the lesser root of X²-AX+p²z=0. That polynomial decreases on [0,A/2]; hence D²≥zq follows if

    P(p,z)=p²-(1-p²-z)(kp-d+alpha z)+z(kp-d+alpha z)² >=0.

This certificate does not divide by A and includes all boundary cases, even A=0.

Expand, putting q0=kp-d:

    P=P0+z P1+z² P2+alpha² z³,
    P0=(p-h)²(kp+d/H),
    P1=q0+q0²-(1-p²)alpha,
    P2=alpha(1+2q0).

Here P0≥0, P2>0 since d<1/2, and P1 is increasing for p≥0 since its derivative is k(1-2d)+2(k²+alpha)p. At p0=549/2000,

    P1(p0)=37639738320285088831/191395925139240000000000 >0.

Therefore for p≥p0 all terms are nonnegative. For 0≤p≤p0 and 0≤z≤(1-p)² substitute p=p0*t,z=(1-p)²*w, t,w∈[0,1]. The resulting polynomial has bidegree (6,3). Its exact Bernstein certificate follows.

## Reproducible exact certificate

The Bernstein matrix for the polynomial S(t,w)=P(p0*t,(1-p0*t)²*w), multiplied by the positive common integer denominator 91870044066835200000000000000000000000000, is the following 7-by-4 integer matrix (rows t index 0..6, columns w index 0..3).

8745886104595200000000000000000000000000 3195841949596524160000000000000000000000 3589012485188480000000000000000000000 890502091177152000000000000000000
6040487075040000000000000000000000000000 1728371767865302999360000000000000000000 -485905815821637410560000000000000000000 453118777450426783776000000000000000
3752649784384418304000000000000000000000 568618104121613614720000000000000000000 -781797877456464651419584000000000000000 138732365276329592403757488000000000000
1943529980596477424640000000000000000000 -238025920224142364078145752000000000000 -840946573698064025580505600000000000000 452051316516481426122651089544000000000
674283411644199874560000000000000000000 -640262398255130704415562335384000000000 -613185615411677099472076312984000000000 985702791670514088726007641836172000000
6065825495608166400000000000000000000 -580888637548084570896354156920000000000 -40349177725836347083447208440000000000 1794686347312667029056662061838542786000
32970118724812800000000000000000000 3202839826695474652395049240000000000 944701945290814725904109444120000000000 2945690340786235512283759537137142791243

The generating formula is: write S=sum c_ab t^a w^b (expand the explicitly given rational polynomial); coefficient B_ij=sum_{a≤i,b≤j} c_ab*C(i,a)/C(6,a)*C(j,b)/C(3,b). Thus the matrix can be independently checked by exact polynomial arithmetic. For each cell of the unit square, if all coefficients are nonnegative, the polynomial is nonnegative because the degree-(6,3) Bernstein basis is nonnegative. Otherwise split the cell in half in the t direction at even depth and w direction at odd depth, using exact integer de Casteljau (the common positive denominator per child is multiplied by 2^degree). Pseudocode below is executable Python 3, using the matrix above as B (literal int array). It verifies all cells, so this is an exact finite rational certificate, not a floating-point scan.

```python
def split1(a):
    n=len(a)-1
    L=[a[0] << n]; R=[a[-1] << n]
    for j in range(1,n+1):
        a=[a[i]+a[i+1] for i in range(len(a)-1)]
        L.append(a[0] << (n-j)); R.append(a[-1] << (n-j))
    return L,R[::-1]

def split(B,axis):
    if axis==0:
        B=[list(r) for r in zip(*B)]
    arr=[split1(r) for r in B]
    L=[a[0] for a in arr]; R=[a[1] for a in arr]
    if axis==0:
        L=[list(r) for r in zip(*L)]; R=[list(r) for r in zip(*R)]
    return L,R

stack=[(B,0)]; leaves={}; splits=0
while stack:
    C,n=stack.pop()
    if all(v>=0 for r in C for v in r):
        leaves[n]=leaves.get(n,0)+1
        continue
    assert n<16
    splits+=1
    stack.extend((D,n+1) for D in split(C,n%2))
assert splits==94
assert leaves=={2:1,3:1,4:3,5:3,6:9,7:9,8:28,9:4,10:12,11:2,
                12:10,14:6,15:1,16:6}
assert sum(leaves.values())==95
```

The exact BigInt execution yielded 94 subdivisions, 95 certified leaves, maximum depth 16 and zero failed cells. The resulting pointwise inequality R97-P is valid over the entire cap domain.

## Finite-rank debit and sharpness through m=8

For the mean-balanced actual m-colour vectors of R94, t=E(x+h)²,w=E z,s=t+w=a v,a=841/1600. Let B=E[(x+h)z], U=Var(z), K=(m-2)²/(m-1). Mean zero of x+h and y and R91 give B²≤tU and U≤Kw². Integrating R97-P and using covariance Cauchy,

    Zloc/r²=t+E D²
       >= rho s+(1-rho)t-kB+alpha (w²+U)
       >= rho s+alpha w² - [k²/(4(1-rho))-alpha] U
       >= rho s + [alpha(1+K)-k² K/(4(1-rho))]w².

The middle step completes a square in sqrt(t) using |B|≤sqrt(tU); all statements include t=0,w=0. The final bracket is nonnegative if K≤K_8=36/7: exact rational verification of alpha(1+36/7)-k²(36/7)/(4(1-rho))>0. Since K increases in m≥2, the bound Zloc≥rho v holds for all 2≤m≤8, sharpening the previous m≤6 result. Integrating on the same actual measure gives E_-≤51/29-rho V. The coefficient is best possible in this scalar cap-profile class: x=-h constant, y=(epsilon,-epsilon,0,...,0) has both separate means correct, caps for small epsilon, t=0, D²/z→rho on the two nonzero coordinates, so Zloc/v→rho. This is not a realization assertion about the actual arithmetic carrier.

A further explicit valid coefficient works for all m≥3. With C=1+1/K let

    L*=min(rho, 4 alpha rho C/(k²+4 alpha rho C)).

Proof: if w=0 or t≥L*s, trivial; if t=0, x=-h and D²≥rho z pointwise. Otherwise let u=t/w and b=B/w. The desired Zloc/r²−L*s divided by w is bounded below, using R97-P and B²≤tU≤Kt w², by
    rho-L+(1-L)u-k b+alpha w+alpha b²/u
      >= rho-L+(1-L)u-k b+alpha C b²/u
      >= rho-L+u[(1-L)-k²/(4 alpha C)].
Since 0<u<L/(1-L), this is nonnegative whenever L≤rho and L≤ 4alpha rho C/(k²+4alpha rho C), as claimed. For every m retain the larger of this coefficient and the R94 coefficients, not add them. Numerical illustration m9 .08035690155 (R94 .0797554); m10 .07891636006 (R94 .0788326). For m≥11 this supplemental coefficient is not stronger than the available R94 certificate.

## Limitation

There is no proof here that V>0, let alone a uniform positive lower bound on the actual arithmetic V. The ordinary reserve .082685214963466057M remains unchanged. This is a deterministic finite-rank closure coefficient, not proof of Goldbach 1+1.

## R97 addendum: exact sharp-rho rank threshold and independent verification

The upper bound rho cannot hold in the entire scalar cap-profile class for any m>=9. This shows that the sharp range 2<=m<=8 above is maximal, not merely the point where our certificate stops working.

Fix m>=9, and normalize Y=(sqrt(m-1),-1/sqrt(m-1),...,-1/sqrt(m-1)), with m-1 negative entries. Then E Y=0,E Y²=1 and Var(Y²)=K=(m-2)²/(m-1); the extremal fourth-moment profile is exact. Let X=k/(2(1-rho)) (Y²-1), so E X=0. For sufficiently small positive real epsilon define x=-h+epsilon² X and y=epsilon Y coordinatewise. Both separate means are exactly as prescribed and |x|+|y|≤1 for all the finitely many coordinates, since at epsilon=0 there is strict margin 1-h. Thus t=epsilon⁴ E X², w=epsilon², s=t+w.

The exact smaller-root formula expands analytically near x=-h,z=0:

    D² = g(x) z + [x²/(1-x²)^3] z² + O(z³),
    g(x)=x²/(1-x²).

Indeed with A=1-x²-z, the smaller root is x²z/A+x⁴z²/A³+O(z³); expansion in z gives this formula. Since g(-h)=rho and g'(-h)=-k, substitution yields

    D² = rho epsilon² Y² - k epsilon⁴ X Y² + beta epsilon⁴ Y⁴ + O_m(epsilon⁶),
    beta=H/(1-H)^3.

Consequently

    Zloc/r²-rho s
      = epsilon⁴ [(1-rho) E X² - k E(XY²)+beta E Y⁴] + O_m(epsilon⁶)
      = epsilon⁴ [beta(1+K) - k² K/(4(1-rho))] + O_m(epsilon⁶).

Here k²/(4(1-rho))=beta/(1-2H). The bracket is strictly negative precisely when K>(1-2H)/(2H)=679/121. Since K_9=49/8>679/121 and K_m is increasing thereafter, each m>=9 has admissible scalar profiles with Zloc/v<rho. These examples are not claimed to be realized by the actual arithmetic Gram. They establish exactly which ranks admit the scalar sharp slope rho; actual realizability and uniform V>0 remain open.

Independent exact Python audit regenerated the Bernstein matrix via sparse rational polynomial arithmetic and matched every coefficient, then reproduced all 94 subdivisions and 95 leaves (depth 16). Rank8 positive margin is 68834067692437/17085583956630000, and supplemental rank9 and rank10 coefficients are 175371854530473/2182411854530473 and 224599041767097/2846039041767097, respectively. Audit script bernstein_semicircle.py, SHA256 28028dedceb0ce5b2b194fbb560af884a8718c06c81480d32857b9dbe01cbde1.
