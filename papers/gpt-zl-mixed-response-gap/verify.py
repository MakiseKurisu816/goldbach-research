# Signed gap crossing. Python 3. All outputs use scale Q.
Q=10**13
N=10**6
V=100000
c=985000; b=291000; a=115000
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
def om(x):
    return b*(N-c)+c*x
def density(x,y):
    T=N-x; t=N-y
    l=max(1,x, b*(2*c-N)//c-y)
    u=max(y, up(b*(2*c-N),c)-x)
    # lower, upper for C
    lo=Q*om(x)//(b*T) - up((b*c-om(x))*lu(T-l,l),b*t)
    lo+= c*lg(t-b,b)//T + c*lg(t-u,T-b)//b
    hi=up(Q*om(y),b*t) -(b*c-om(y))*lg(t-u,u)//(b*T)
    hi+= up(c*lu(T-b,b),t)+up(c*lu(T-l,t-b),b)
    return lo,hi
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
M=rough(220000,True)
C=rough(194000,False)-M
# Reverse lower and tagged upper
L=200*lg(299,100)//57 - 4*lu(150,103) - up(128*lu(16*11*103,125*109),57)
H=sum(up(4*N*Q,x*min(999920-(x+1),1781160-5*(x+1),1176100-2*(x+1))) for x in range(194000,220000))
R=0
for x in range(194000,220000,20):
    y=x+20; h=min(499940-y//2,890560-5*y//2)
    C0,C1=density(x,y)
    assert C0>0
    R=max(R,up(Q*2*Q*om(y),b*h*C0))
print(C,M,L,H,R)
assert C>34185*Q//100000 and M<155225*Q//100000
assert L>1698*Q//1000 and H<678*Q//1000 and R<2455*Q//1000

from fractions import Fraction as f
def q(s):
    return f(str(s))
l,c0,m,h,xi,k,e,t=map(q,("1.698",".34185","1.55225",".678",".998","3.424",".010",".262"))
b=k-2-t*h
assert q(".455")*q(".760")+t*k==q("1.242888")<b==q("1.246364")
gap=k*xi*(l*c0-h*(m-1))-e*h*q(".08")
assert gap>q(".7034")
price=(q("2.3124159")-q(".03506")*q(".01191")-q(".01094")*q("1.954")*q(".50986")
       +e*q(".08")*(q("3.4321")+t*h)+xi*k*(k-2)-t*k*xi*(l*c0-h*(m-1)))
assert price<q("6.98555")
