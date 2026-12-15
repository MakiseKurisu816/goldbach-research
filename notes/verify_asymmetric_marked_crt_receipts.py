"""Directed finite constants for two marked asymmetric CRT comparisons."""
from fractions import Fraction as Q

def log_lo(x):
    t = (x-1)/(x+1)
    assert 0 < t < 1
    return 2*sum(t**j/j for j in range(1,32,2))

def lower(DL, DR, bL, bR, q):
    s, t = DL/bL, DR/bR
    assert 3 < s < 4 and 2 < t < 3
    h = s-3
    # On 0<=x<=h<1, use the odd alternating upper bound for log(1+x)
    # and the even alternating upper bound for 1/(2+x), both positive.
    F_hi = 1+sum((-1)**(i+1+j)*h**(i+j+1)/(i*2**(j+1)*(i+j+1))
                 for i in range(1,18) for j in range(17))
    bracket = log_lo(s-1)-F_hi*(1-log_lo(t-1))
    assert bracket > 0
    return 4*bracket*log_lo(q)**2/(DL*DR)

a = lower(*map(Q, (".2754",".7016",".0765",".331")), Q(11,10))
b = lower(*map(Q, (".246",".6764",".06825",".3187")), Q(46,45))
assert a > Q(".00224")
assert b > Q(".00018023")
assert Q(".022") + Q(".0005") + Q(".2754") + Q(".7016") == Q(".9995")
assert Q(".092") + Q(".0005") + Q(".246") + Q(".6764") == Q("1.0149")
assert 13*Q(".0765")>Q(".99") and 3*Q(".331")>Q(".99")
assert 14*Q(".06825")>Q(".955") and 3*Q(".3187")>Q(".955")
print("elementary lower:", float(a))
print("switched lower:", float(b))
