"""Directed numerical replay for the total-rank-six fixed-target criterion.

Python 3, standard library.  The assertions compare exact rational bounds.
This checks constants only, not the distribution theorem or the open lower bound.
"""
from array import array
from fractions import Fraction as R


GRID = 100_000
SCALE = 10**15
LEVEL = R(111, 200)
C = 2 / LEVEL


def index(s):
    x = s * GRID
    assert x == int(x)
    return int(x)


def bounds(upper):
    """Bound D_j = J^(j-1) h, j=1,...,5 on the grid up to s=7."""
    K, T = GRID, SCALE
    rows = [array('q', [0]) * K + array('q', [T]) * (6 * K + 1)]
    for j in range(2, 6):
        prev = rows[-1]
        row = array('q', [0]) * (7 * K + 1)
        for i in range(j * K + 1, 7 * K + 1):
            t = i - K
            # Integrate prev(x)/x from (t-1)/K to t/K.
            step = ((prev[t] + t - 2) // (t - 1) if upper
                    else prev[t - 1] // t)
            row[i] = row[i - 1] + step
        rows.append(row)

    def values(x):
        return [R(row[index(x)], T) for row in rows]

    return (values(6), values(7),
            C * values(6 * LEVEL)[1],
            C * (1 + values(7 * LEVEL)[2]))


a_lo, b_lo, ell_lo, _ = bounds(False)
a_hi, _, _, u_hi = bounds(True)
# Zero-based indices: [1] is rank two.
d_lo = ((a_lo[1] + a_lo[2]) * (b_lo[1] + b_lo[2])
        + a_lo[1] * b_lo[3])
r_lo = ell_lo - C * (a_hi[3] + a_hi[4])
h_hi = u_hi * (a_hi[1] + a_hi[2]) - r_lo
assert d_lo > R('6.58190447')
assert r_lo > R('2.77558728')
assert 0 < h_hi < R('6.49016702')
assert h_hi / d_lo < R('.986063')
assert R('.98607') * d_lo - h_hi > R('.000051')
for label, bound in [('ell lower', ell_lo), ('u upper', u_hi),
                     ('angular lower', d_lo), ('prime credit lower', r_lo),
                     ('K-g upper constant', h_hi), ('ratio upper', h_hi/d_lo),
                     ('reserve lower', R('.98607') * d_lo - h_hi)]:
    print(label, float(bound))

