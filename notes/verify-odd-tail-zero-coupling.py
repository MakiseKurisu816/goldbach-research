"""Exact check of a bounded profile kernel. Python >= 3.9, standard library only.

No optimization or floating-point computation is used here.  Cell coefficients,
in lexicographic order for 3 and then 4 bins, are signed integers times 1e-8.
"""
from collections import Counter, defaultdict
from fractions import Fraction as F
from itertools import combinations_with_replacement, permutations, product
from math import comb, factorial, prod

M, A = 40, 18
DATA = [
    -1627093, -1392065, 357261, 444547, -2462006, -4187028, 3004264, 3691724, 2002141, 4382485,
    3358658, 543540, 3267799, 2932723, 1492806, 1676765, -1776480, 128696, -3462961, -1418455,
    -3824514, 1103746, -2360707, 554996, -2984311, -5215552, -583900, -1650743, -1551171, 3134918,
    -5329715, -3080909, -1423170, -301927, 31834, -5828926, -6362414, -928586, -3386202, -43644,
    -1921997, -1730104, 1730104, -671697, 1469238, -1470588, 1730104, 1307190, 1094231, -519813,
    -1302083, -1470588, -1200480, -1190476, -1200480, 816377, -1190476, -1307190, -983961, 1131222,
    -552951, -1131222, 1035352, 120259, -1200480, -555269, 1008920, 1089325, 1066278, 953380,
    1058201, -1068376, 1131222, -493973, -1058201, 805015, 1111111, -1069519, 1041667, 1069519,
    -92277, 541742, 1089325, -1020408, -1025641, -1043840, -1020408, -1058201, 634878, -37179,
    -1010101, -1033058, 1069519, -999001, -1010101, -1041667, -997631, -999001, 1025641, -305494,
    -886327, -644634, 2881, -986193, -992063, -1010101, 986193, 999001, 984108, -281876,
    -850387, 986193, -1452457, -1320112, 1225490, 1224365, -1093691, -1537870, -698904, -1041667,
    1045752, 1041667, 922336, 933707, 288868, -933707, 924962, 163584, 1045752, 1041667,
    -354801, 850340, 332723, 846561, -850340, 933707, 846561, 925926, 816993, 801282,
    426032, 793651, -193958, -124778, 792707, 793651, 850340, -605769, 792236, -771605,
    792236, -267986, -11375, 816993, -301106, 759734, -801282, 755858, 793651, 747511,
    34866, 358179, -606061, 598392, 792236, -732601, -740741, 771605, 339109, -732601,
    -207639, 755858, -734619, -484161, 784314, -721501, -734619, -757576, 717231, -721501,
    -709863, -717231, -732601, 506493, 167758, 734619, -711111, -712251, -721501, 717231,
    -710718, -712251, 980392, -336469, -980392, 976562, 230443, -280169, 833333, 840336,
    -1420, 833333, -767924, 976562, -754148, -744048, 359213, -740741, 477564, -840336,
    -146902, -270842, -19006, 325402, -700280, -680272, -686813, 513191, -503407, 680272,
    -744048, -740741, 668449, 651042, 668449, -641026, 651042, 700280, 637755, 641026,
    686813, 570850, -116368, 653595, -631313, 653595, 617284, -157851, 668449, 610501,
    -144389, 651042, 609663, 610501, -55384, -507151, 625000, 152243, 552575, -625000,
    653595, 595238, -606061, 631313, -591716, -595238, -617284, -591716, -610501, 590319,
    -604686, 157954, -582751, 590319, -606061, -581818, -582751, 595238, -591716, -578704,
    -581649, -590319, -578704, -582751, -578704, -723982, 183950, -201467, 688436, 714286,
    829962, -49894, -823045, -653595, 641026, 359770, 243192, 641026, -723982, 634166,
    -634921, -714286, 711111, 611154, -595238, -175753, 586081, -595238, -80506, 176694,
    -190301, 641026, 583090, 634921, 588235, 568182, 588235, 555556, 568182, -174333,
    494312, 555556, -595238, 548697, 549451, 586081, 583090, 580973, 555556, 467289,
    538721, 555556, 588235, 529101, 538721, -143069, 525970, 529101, -555556, 525970,
    549451, -380890, 554017, 580973, -199908, 533333, 555556, 512821, -391177, 538721,
    253002, 512821, -529101, 525970, -508582, 518303, 13886, 22678, 392159, 339136,
    -505051, -466263, 503790, 504096, -508582, -505051, -594177, 59585, 594177, -569801,
    578704, 648193, 368265, 569801, -635728, 566893, 629673, 560224, 541126, 560224,
    -140382, 541126, 594177, -523286, 529101, 578704, 522568, 523286, 472163, 566893,
    544662, 520833, 544662, 505051, 520833, 560224, 285624, 505051, 541126, 493097,
    -496032, -259899, 46422, 523286, -317036, 542778, 493827, 514403, 544662, 481000,
    493827, 520833, 97971, 481000, 505051, -474074, 474834, -496032, -493097, 476190,
    -123908, 514403, 466200, 476190, -493827, -86141, -466200, -481000, 462963, 474834,
    151635, 465143, 476190, 458269, -459137, 125964, -462963, 457969, -459137, 533547,
    510204, 533547, 494743, 510204, 556909, 485909, 494743, -537924, 483033, 485909,
    525970, 483033, -520190, 525210, 496032, 525210, 476190, 496032, 533547, 463822,
    476190, 227146, 457875, 463822, 494743, 457143, 457875, 485909, -483033, 470312,
    494315, 525210, 453515, 470312, 496032, 27394, 453515, 475169, 440917, 444000,
    463822, 440917, 457875, -70710, 452258, 470312, 432900, -49534, 327214, -432082,
    432900, 444000, -359270, -429323, 431919, -439560, -42485, 432900, 429323, 488281,
    522145, 462963, 488281, 522876, 446429, 462963, 493827, 3530, 80501, 474074,
    -434028, 437063, 461760, 434028, 455840, 440917, 461361, 488281, -397527, -98374,
    462963, -420875, -330211, 446429, -420080, -420875, 437063, 434028, 286330, 426167,
    -440917, 170350, 416667, -56981, -344501, -6194, 411987, 412286, 416667, 410337,
    422074, 438910, 460800, 239307, 422074, 439391, 408122, -411523, -425872, -408122,
    229444, -83432, -63343, 94159, 403124, 404040, 411523, -408122, 402806, 100085,
    400000, 402566, 409985, 400000, 402921, 400000,
]


def partitions(n):
    if n == 0:
        yield ()
        return
    for blocks in partitions(n-1):
        yield blocks + ((n-1,),)
        for i, block in enumerate(blocks):
            yield blocks[:i] + (block + (n-1,),) + blocks[i+1:]


def spline(d, v):
    # Each coefficient polynomial is extended within its own cell to the faces.
    if d == 1:
        return F(1)
    return F(sum((-1)**i * comb(d, i) * max(0, v-i)**(d-1)
                 for i in range(d+1)), factorial(d-1))


def maxprod(bins):
    # The maximum product of coordinates in a closed scaled cell of sum M.
    spare = M - sum(bins)
    P = F(1)
    for j, count in sorted(Counter(bins).items()):
        take = min(count, spare)
        P *= (j + F(take, count))**count
        spare -= take
    assert spare == 0
    return P


def cells(k):
    return [u for u in combinations_with_replacement(range(1, A), k)
            if 1 <= M - sum(u) < k]


def check():
    # Output density is K_r/r! in simplex coordinates. We accumulate K_r/M^(r-1).
    data = cells(3) + cells(4)
    assert len(DATA) == len(data)
    prime = F(0)
    by2 = defaultdict(lambda: [F(0), F(0), F(0)])
    by3 = defaultdict(F)
    by4 = defaultdict(F)
    for bins, val in zip(data, DATA):
        k = len(bins)
        # Number of ordered presentations of the input cell divided by k!.
        mult = F(1, prod(factorial(z) for z in Counter(bins).values()))
        for blocks in partitions(k):
            r = len(blocks)
            coeff = mult * F(val, 10**8) * prod(
                (-1)**(len(b)-1) * factorial(len(b)-1) for b in blocks)
            # Assign each block to an output slot. Sum (not average), since
            # the symmetric output measure already includes division by r!.
            for order in permutations(blocks):
                sizes = tuple(map(len, order))
                base = tuple(sum(bins[i] for i in b) for b in order)
                if r == 1:
                    prime += coeff * spline(k, M - base[0])
                    continue
                # Possible output floors are base+j, 0 <= j < block size.
                for j in product(*(range(d) for d in sizes)):
                    out = tuple(x+y for x,y in zip(base,j))
                    if out != tuple(sorted(out)):
                        continue
                    R = M - sum(out)
                    if not 1 <= R < r:
                        continue
                    if r == 4:
                        by4[out] += coeff
                    elif r == 3:
                        # Vertices of the box section have fractional parts 0,1.
                        for f in product((0,1), repeat=3):
                            if sum(f) == R:
                                by3[out,f] += coeff * prod(
                                    spline(d, u+v) for d,u,v in zip(sizes,j,f))
                    else:
                        assert r == 2 and R == 1
                        for a, t in enumerate((F(0),F(1,2),F(1))):
                            by2[out][a] += coeff * spline(sizes[0],j[0]+t) * \
                                spline(sizes[1],j[1]+1-t)
    # Relative density is (K_r/M^(r-1)) * prod(M*t_i)/M.
    # On rank 2 a quadratic is a convex combination of its Bernstein coefficients.
    R2 = max(max(abs(a), abs(2*b-(a+c)/2), abs(c)) * maxprod(out)/M
             for out, (a,b,c) in by2.items())
    R3 = max(abs(z) * maxprod(out)/M for (out,f),z in by3.items())
    R4 = max(abs(z) * maxprod(out)/M for out,z in by4.items())
    print("cells:", len(cells(3)), len(cells(4)))
    print("prime:", prime)
    print("nonprime upper bounds:", R2, R3, R4)
    assert -prime > F(1004,1000)
    assert max(R2,R3,R4) < F(1001,1000)
    print("exact check passed")


if __name__ == "__main__":
    check()

