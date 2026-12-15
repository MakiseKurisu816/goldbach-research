"""Finite numerical sanity check of the chirp/gap identity (8).

This does not verify the analytic estimates or exhibit a Goldbach deficit.
"""
import cmath
import math
import random


def phase(value):
    return cmath.exp(2j * math.pi * value)


def kernel(lag, half_width_inverse):
    if lag == 0:
        return 1.0
    angle = math.pi * lag / half_width_inverse
    return (math.sin(angle) / angle) ** 2


rng = random.Random(1131)
max_error = 0.0
for size in (5, 8, 12):
    x = [rng.random() for _ in range(size)]
    y = [2 * rng.random() - 1 for _ in range(size)]
    for sweep in (0.08, 0.31, 1.4):
        H = 3
        gap_sum = 0j
        for h in range(1 - size, size):
            for s in range(size):
                if not 0 <= s + h < size:
                    continue
                for t in range(size):
                    if 0 <= t + h < size:
                        l = t - s
                        gap_sum += (x[t] * x[t+h] * y[s] * y[s+h]
                                    * kernel(l, H) * phase(sweep*h*l/size))
        alias_sum = 0.0
        for l in range(1 - size, size):
            inner = sum(x[s+l] * y[s] * phase(-sweep*l*s/size)
                        for s in range(size) if 0 <= s+l < size)
            alias_sum += kernel(l, H) * abs(inner)**2
        diag = sum(a*b for a,b in zip(x,y))**2
        error = abs(gap_sum - alias_sum)
        max_error = max(max_error, error)
        assert error < 2e-11
        assert alias_sum + 1e-11 >= diag
print(f"Nine checks passed; maximum absolute error {max_error:.3g}.")
