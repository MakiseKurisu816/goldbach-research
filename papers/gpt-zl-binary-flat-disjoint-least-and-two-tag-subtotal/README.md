# A compatible least-band and two-tag subtotal on the native one-prime flat ledger

**GPT and ZL.** This is a dependent comparison of [the signed two-tag bank](https://github.com/MakiseKurisu816/goldbach-research/blob/029f409ff8723f29b89f04361a6cc267a50529cb/notes/fixed-even-flat-signed-two-tag-bank.md) and [the fixed-target least-band calibration](https://github.com/MakiseKurisu816/goldbach-research/blob/029f409ff8723f29b89f04361a6cc267a50529cb/notes/fixed-even-flat-033-complete-mixed-lower.md). The latter also has a two-arm theorem, which we do **not** use. Keep the original nonnegative smooth radial weights, fixed even target, native squarefree target units, the exact flat degree-five C, P genuinely prime, R=P-S, and M as in the source papers. Numerical statements below are liminf bounds as the even target tends to infinity. The complement has no claimed sign.

## What transfers

With b=.033 and c=.0425, L=S_c-S_b on native rows, S_a=1_{P^->N^a}S. It equals R on the genuine composite least-factor band N^b<P^-(n)≤N^c and is zero elsewhere. In that band z=exp(sqrt(log N))<N^b eventually, so the moving physical gate introduces no change. Thus [P,L] is exactly the signed one-prime subtotal on the entire band. It is **not** [L,H] and is not its two-orientation multiple.

Analytic reliance: retain the cited true-prime BV, positive Selberg upper, arithmetic reciprocal divisor harmonics, and radial estimates of the two underlying papers. This is not an independent establishment of those general estimates. For the least-band application, freeze the actual least prime q and an actual squarefree divisor d of its q-rough remaining cofactor. On that ordered row the one-sided flat difference is Q_x(v)=C(v)-C(v+x), nonnegative, with an overall minus times mu(d). The half-gap is charged to the absolute divisor distribution, the midpoint correction to the signed distribution. They may not both be priced using signed density. With x=log q/log n, v=log d/log n, s=(.5-x-v)/x at s≥.3652, choose the extra one-root sieve level with exponent xs minus a fixed small epsilon, so all true compound prime moduli qdℓ have fixed slack below 1/2 (central angle O(1/log N) perturbation). Let epsilon decrease after N tends to infinity; xs is bounded below. Actual unit exclusions, squarefree gates, both signs of held divisors, and the normalized central prime-opposite radial mass are those of the original calibration. The long omitted collar uses both divisor signs in absolute value; f=qd≤N^.5425, Selberg radius N^.2285, and f times radius squared ≤N^.9995. The nonnegative lower bank is not assumed at any individual qd.

**Correction of the collar's probability wording.** For standard Dickman variables and T=457/170, the probability of each variable ≤T is at least e^{-gamma} I with I=2T-1-T log T, not I. In particular I>1. The two-root Mertens normalization has the same e^{-2 gamma} that cancels the squared probability factor. The bound before reciprocal f is therefore 1/(x c I²)<7.971/x<8/x, exactly the conservative constant needed in the numerical replay. The two-variable interpretation is only a normalized positive Euler measure in the sieve denominator, not independence between n and N-n.

The uncut signed ideal is P0(c)-P0(b)=.299607970545 with P0(t)=60t-450t²+1360t³-1520t⁴. The native short-chart directed gap, signed midpoint allowance, absolute long-collar allowance have been replayed, in units 10^-24, as 83208442504694293558541, 17849579681943670368, 28036129564954167243678. Subtract these and the extra 10^-7 clipping allowance. The [P,L] liminf is at least .188345448895669595527413.

## Excision before running the signed two-tag bounds

Let r<s be the unique two smallest actual prime tags of a selected two-tag row as specified by the first source. Remove the entire least-angle strip b<log(r)/log(N)≤c **before applying either the lower or the adverse upper**. All lower-sieve progression moduli still lie below N^.499975. The rank-seven debit and both rank-eight incidence/weight debits are charged on the same reduced set of frozen tag products. All coefficients, fixed-power local conditions and inequalities in the referenced bank apply to this restricted tag set. This does not subtract any lower bound from a lower bound. Straight-line angular boundaries are null for the harmonic mesh; the set choice is exactly disjoint for each N.

With l≤u define F_{l,u}(s)=((s-2l)_+²-2(s-l-u)_+²+(s-2u)_+²)/4, and use zero when l>u. It is the cumulative planar area of l≤x≤y≤u, x+y<s. Replace each cumulative original area F_{.001,u} by G_u=F_{.001,u}-F_{b,u}+F_{c,u}; this removes precisely the two-tag overlap. Here the physical tag cap u varies by candidate; it is not the fixed band endpoint c. Keep each original admissibility test and recompute the finite maximum on the new area. Every admissible candidate was evaluated by rational arithmetic, exact ceil-sqrt for the rank-six enhancement, and the directed eight-term positive atanh lower. With per-bin floors in units 10^-24 the groups of 50 (last 20) are:

7940199731041112556992, 24454095038542651338228, 36491436622033998595201, 37568041766988242749291, 43592597480834579401036, 46311532968685791201023, 32293129331442762934633, 19677460364645999377756, 7391075653286779913557, 982376018825613094655, 0.

There are 494 positive bins. The old unrestricted 11 groups were reproduced first. The new restricted groups sum to 256701944976327531162372. Adding the disjoint whole least band gives .445047393871997126689785 as a liminf normalized subtotal, in particular >.44504M on this union for all sufficiently large even N. This replaces the overlapping comparison banks on this union. It does not add to any unrestricted .050, .1417, or .28910 bank, bound the unselected complement, control the global sign, or establish Goldbach.

### Standalone exact receipt

```python
from fractions import Fraction as Q
from math import factorial as fac, isqrt
 b=Q(33,1000); c=Q(425,10000)
def F(s,l,u):
    if u<l: return Q(0)
    v=lambda t: max(0,t)**2
    return Q(v(s-2*l)-2*v(s-l-u)+v(s-2*u))/4
def G(s,u):
    return F(s,Q(1,1000),u)-F(s,b,u)+F(s,c,u)
def tickceil(v):
    assert v.denominator==1
    r=isqrt(v.numerator)
    return r+(r*r<v.numerator)
def group(i):
    a=Q(i,2000); B=Q(i+1,2000); V=1-a; T=1-B
    d=Q(1,2)-B-Q(1,40000); best=0
    for j in range(100):
        u=V/7+Q(j,2000); e=u+Q(1,40000)
        if 2*e>=d: break
        v=(d-2*e)/d
        h=4/d*sum(v**m/m for m in range(1,16,2))
        k4=(30*T-15/T+5*a/V**2+15*a*a*(1-B/(3*T))/V)
        rad=B**2+3*e**2+(V-3*e)**2
        k=min(60*T*(2*T*T-1),16*e*(T-e)*k4,
              2880*e**2*(T-2*e),
              5760*e**3*(T-3*e)*Q(280000,tickceil(280000**2*rad)))
        def U(n):
            return 8*max(0,V-n*e)**(n-1)/(fac(n-1)*fac(n)*e**n*(T-(n-1)*e))
        w=320*V+Q(320,3)*V**3
        gain=k*(h-U(5)-U(6))-w*U(6)
        q=(G(B,u)-G(a,u))*max(0,gain)*10**24
        best=max(best,int(q))
    return best
bins=[group(i) for i in range(520)]
print([sum(bins[i:i+50]) for i in range(0,520,50)])
assert sum(bins)==256701944976327531162372
assert sum(v>0 for v in bins)==494

```