"""Pinned finite replay for 'Joint pair weights in a factor-restricted Goldbach sieve'."""
from fractions import Fraction as F
from hashlib import sha256
from pathlib import Path
import runpy
import sys

ARCHIVE = "e5a6d3b6f9d3e56e62578b1941c9f7883835d75eb446662956205fea27000f25"
PROGRAMS = {
    "verify_reweighted_699970.py": "b14c4e120e8493ad8da7783f53052bd93d75b3d2c4cd3cc89dc2871278e7aacf",
    "verify_repriced_699900.py": "50dddcb28923187d3854b008508891c9e56b7d332e4a05d6eee71507ebe92b4e",
    "verify_coarse_refinement_699876.py": "9876ba0e1b44acd6509ca4d73c9a057e8d3cc72d4f7813fa4196e1367ffca216",
    "verify_joint_direct_subrows.py": "9b198bfa2ad5dc3bf532a196a448b81c70e99b27f73fb3993a0e94e7a17ba6f6",
}


def main():
    if not __debug__:
        raise SystemExit("Assertions required. Do not use python -O or PYTHONOPTIMIZE.")
    if len(sys.argv) not in (2, 3):
        raise SystemExit("Usage: python3 check.py sieve-170.zip [directory-of-pinned-programs]")
    arc = Path(sys.argv[1]).resolve()
    root = (Path(sys.argv[2]) if len(sys.argv) == 3 else
            Path(__file__).resolve().parent.parent / "factor-restricted-goldbach")
    if sha256(arc.read_bytes()).hexdigest() != ARCHIVE:
        raise SystemExit("Wrong archive SHA-256")
    for name, digest in PROGRAMS.items():
        if sha256((root / name).read_bytes()).hexdigest() != digest:
            raise SystemExit("Wrong program SHA-256: " + name)
    sys.argv = [sys.argv[0], str(arc)]
    paths = [root / name for name in PROGRAMS]
    one = runpy.run_path(str(paths[0]))
    initial = one["net"] - one["loss0"] - one["eta"]
    assert one["budget"] == F("739.3")
    assert initial > F(".000292074")
    assert one["marks"] == [1668600] * 4 + [887700] * 16
    assert one["cnts"][(2001,)] == 5518800
    assert [F(one["R"]["endpoints"][i], 1838400000) for i in (3, 19)] == [
        F(".272671875"), F(".280609375")]
    print("b=.7, initial lower floor in units of 10^-16:", initial * 10**16 // 1)
    del one
    two = runpy.run_path(str(paths[1]))
    gain1 = two["gainS"] + two["ans"]
    del two
    three = runpy.run_path(str(paths[2]))
    gain2, fee2 = three["credit"], three["fee"]
    del three
    four = runpy.run_path(str(paths[3]))
    gain3, fee3 = F(four["g"], 10**17), four["f"] * F("3e-7") / 18
    base = F(".000292074") + gain1 + gain2 - fee2
    assert base == four["base"]
    b0, b1 = F(".7"), F(".699780")
    z = (b0 - b1) / (b0 + b1)
    loss = 4 / F(".5881") * 2 * (z + z**3 / (3 * (1 - z*z)))
    ans = base + gain3 - fee3 - loss
    assert ans == four["net"]
    assert ans * 10**16 // 1 == 21894702819
    assert ans > F("2.18947e-6")
    # Check fixed slack on the two endpoints of the strip wall.
    theta, rho = F(".5881"), F(".00001")
    assert F(".41168") < b1 / (1 + b1) < b0 / (1 + b0) < F(".411766")
    for u in (F(".41168"), F(".411766")):
        a, beta = u - rho, theta - u + rho
        assert 0 < beta < a < u and u - beta < F(1, 2)
        assert 2*u + beta < F(".99988")
        assert F(7, 32) + u + a + 5*beta < F("1.925")
    print("Verified joint lower floor: 21894702819 / 10^16 > 2.18947e-6")


if __name__ == "__main__":
    main()

