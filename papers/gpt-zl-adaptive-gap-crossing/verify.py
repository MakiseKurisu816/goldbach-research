# Adaptive gap crossing. Python 3. All outputs use scale Q.
Q=10**13
N=10**6
V=100000
def up(n,d):
    return -(-n//d)
def lg(n,d,m=70):
    assert d<=n<=7*d
    r=n-d; s=n+d; w=Q*r//s; r*=r; s*=s
    t=0
    for i in range(1,2*m+1,2):
        t+=2*w//i
        w=w*r//s
    return t
def lu(n,d):
    return lg(n,d)+450
# Angular masses: upper at y and lower at r
def rough(z,upper):
    W=(up if upper else lambda a,b:a//b)(V*N,z)
    F=[0]*V+[Q]*(W-V+1)
    S=0
    for j in range(2,6):
        E=[0]*(W+1)
        for i in range(j*V+1,W+1):
            E[i]=E[i-1]+( up(F[i-V],i-V-1) if upper else F[i-V-1]//(i-V) )
        S+=E[-1]
        F=E
    return S
m=rough(220000,True)
C=rough(182000,False)-m
print(m,C)
assert C>53265*Q//100000 and m<155225*Q//100000
def h(s):
    return sum(up(4*N*Q,x*min(999920-x-1,1781160-5*(x+1),2*s-2*(x+1))) for x in range(182000,220000))
print(h(588050),h(581950))
assert h(588050)<997*Q//1000 and h(581950)<1014*Q//1000
base=up(2000*Q,585)+up(12786905928905863*Q,10**17)
base+=sum([14152632,185211,4050467,2541074,119278])*Q//10**9
for d in [597656,588100]:
    J=0
    for u in range(170011,182001):
        t=min(N-u,2*(d-u))
        J+=4*N*lg(t-2*u,2*u)//(u*t)
    print(base-J)
    assert base-J<(3471 if d==597656 else 3472)*Q//1000
from fractions import Fraction as F
k=F("3.424"); g=F(".047"); h=F(".997"); L=F("1.698")
C0=F(".53265"); m=F("1.55225"); l=F(".3255"); xi=F(".998")
b=k-2-l*(h-g)
A=l*k
assert b==F("1.114775") and b-A==F(".000263")
assert (A-F(".455")*F(".760"))*F("4.04")>A*(L*F(".57")/F(".194")-F("4.9")*(m-1))
common= -F(".03506")*F(".01191")-F(".01094")*F("1.954")*F(".50986")+xi*k*(k-2)-A*xi*(L*C0-h*(m-1)-2*g)+F(".010")*F(".08")*(F("3.4321")+l*h)
extra=F(".046")*(F(".136")+l*h*F(".04"))+A*F(".04")*F(".017")
assert F("2.3124159")+common<F("6.88111")
assert F("2.395814")+common+extra<F("6.97212")

W=F(lu(4999*51,5001*49),Q)*xi
assert W<F(".03953") and W*F("3.4197")<F(".136")
t=F(".582")/F(".5881")
assert F("3.4321")/t<F("3.470") and F("3.472")/t<F("3.517")
assert F("1")/t*(F(1,3)+F(".00000025"))<F(".337")
assert F("2")/F(".403")>F("4.9")
assert F("4")/(F("2.455")*F(".403"))>F("4.04")
assert F(lu(100,57),Q)<F(".57")
assert F(lu(220,194),Q)*F("4.9")<h
