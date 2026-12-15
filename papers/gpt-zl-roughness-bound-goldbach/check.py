from fractions import Fraction as F
D=F(57,100)
z=F(1,7)
b=F(25,128)
A=F(57,64)
B=10**14

def loglo(x):
    r=(x-1)/(x+1)
    assert 0<=r<=F(1,2)
    a,c=r.numerator,r.denominator
    v=0
    for i in range(1,52,2):
        v+=2*B*a**i//(i*c**i)
    return F(v,B)

assert F(2,53*2**53)*F(4,3)<F(1,B)
def loghi(x): return loglo(x)+F(27,B)

def M3(a,n=50000):
    # Monotone integrand: use a left sum. Round up in units 1/B.
    h=(F(1,3)-a)/n
    v=0
    for i in range(n):
        x=a+i*h
        v+=1+(B*h*loghi(1/x-2)//(x*(1-x)))
    return F(v,B)

def test(a,y):
    L=(2/D)*loglo(D/z-1)-4*loghi(b*(1-z)/(z*(1-b)))-(2/A)*loghi(a*(A-5*b/2)/(b*(A-5*a/2)))
    m=M3(a)
    e=loghi(y*(1-a)/(a*(1-y)))
    print(a,y,*(int(10**9*x) for x in (L,m,L-4*(m+e),L-F(86,25)*(m+e))))
    return L-4*(m+e),L-F(86,25)*(m+e)

q=F(1,4)
u,v=test(q,q)
assert u>F(2637,10000) and v>F(3462,10000)
u,v=test(F(63,250),F(1347,5000))
assert v>F(6,100000)
