"""Numerical cross-check for the announced constants, not a proof certificate."""
from decimal import Decimal as D, getcontext
getcontext().prec = 60
pi = D("3.14159265358979323846264338327950288419716939937510")
zeta3 = D("1.20205690315959428539973816151144999076498629234050")
log2 = D(2).ln()
b0 = 3 + 6*log2 - pi*pi/6 - pi*pi*log2/3 + D("1.5")*zeta3
a, lam = D("1.274"), D(".0011")
wall = 48/pi*(120*D(2).exp()*lam**4 +
              D("1.60").exp()*D(120)**((3-a)/4)*lam**(3-a)*
              (1/(1+a)+1/(3-a)))
L = 6-D(".000001")-(D(".01034")+D(".00477"))/D(".4988")
U = 6+D(".000101")+(D(".08359")+D(".00477"))/D(".4988")
assert wall < D(".00477")
assert D("5.03667") < b0 < D("5.03668")
assert L > D("5.969") and U < D("6.179")
assert D("5.969")-D("5.03668") > D(".932")
assert D("6.179")-D("5.03667") < D("1.143")
matrix_error = 88*4*pi*D('0.000001')
assert matrix_error < D('.0012')
assert D('.932')-D('.0012') > D('.930')
assert D('1.143')+D('.0012') < D('1.145')
for name, value in [('b0', b0), ('wall price', wall),
                    ('combined lower', L), ('combined upper', U)]:
    print(f'{name}: {value:.12f}')
