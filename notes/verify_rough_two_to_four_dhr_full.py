"""Directed dimension-two DHR evaluation at s=15/2; pure Python 3."""
from fractions import Fraction as Q

G = 10**18
K = 20000
AL, AU = 107154, 107155          # 5.3577 <= alpha_2 <= 5.35775
BL, BU = 85329, 85330            # 4.26645 <= beta_2 <= 4.26650
N = 15*K//2

def up(a, b):
    return -(-a//b)

assert Q(AL,K) < Q("5.35772744559446184227")
assert Q(AL+1,K) > Q("5.35772744559446184228")
assert Q(BL,K) < Q("4.26645028414864191641")
assert Q(BU,K) > Q("4.26645028414864191642")

# r(y) = 8 exp(2 gamma) sigma_2(y) / y**2, nonincreasing.
rl, ru = [G]*(AU+1), [G]*(AU+1)
for j in range(2*K, AU):
    k = j-2*K
    rl[j+1] = rl[j] - up(2*(k+1)**2 * ru[k], j**3)
    ru[j+1] = ru[j] - (2*k*k * rl[k+1] // (j+1)**3)
    assert 0 < rl[j+1] <= ru[j+1] <= G

# A(y) = y**2 exp(-2 gamma) F_2(y), B(y) similarly with f_2.
# A is nondecreasing both before alpha_2 and after; B is nondecreasing.
al, au, bl, bu = [0]*(N+1), [0]*(N+1), [0]*(N+1), [0]*(N+1)
Alo_anchor = 8*G**2 // ru[AL]
Ahi_anchor = up(8*G**2, rl[AU])
for i in range(N+1):
    j = i-1
    if i <= AL:
        al[i] = 8*G**2 // ru[i]
        au[i] = up(8*G**2, rl[i])
    else:
        if i <= AU:
            al[i] = Alo_anchor
        else:
            al[i] = al[j] + (2*j * bl[j-K] // (i-K)**2)
        au[i] = max(au[j], Ahi_anchor) + up(2*i * bu[i-K], (j-K)**2)

    if j >= BU:
        bl[i] = bl[j] + (2*j * al[j-K] // (i-K)**2)
    if j >= BL:
        bu[i] = bu[j] + up(2*i * au[i-K], (j-K)**2)
    assert al[i] <= au[i] and bl[i] <= bu[i]

def main():
    raw_lo, raw_hi = Q(bl[N], G), Q(bu[N], G)
    assert raw_lo > Q("17.5950") and raw_hi < Q("17.5990")
    h = Q("4.273347") - Q(".004988") - Q(60352613025916,10**17)
    dx = Q(".0161011")
    debit = 2*h*(1+dx)
    assert raw_lo-debit > Q("8.922")
    assert raw_hi-debit < Q("8.926")
    print("raw lower and upper numerators on scale 10^18:", bl[N], bu[N])
    print("debit with retained certificates:", debit)
    print("certified lower endpoint:", raw_lo-debit)
    print("upper bound on this fixed-debit endpoint:", raw_hi-debit)

if __name__ == "__main__":
    main()
