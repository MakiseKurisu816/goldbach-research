# Fixed-even prime differences at one genuine shared label. Python 3. All outputs use scale Q.
Q=10**13
N=10**6
V=20000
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
D=[0]*(6*V+1)
F=[0]*V+[Q]*(5*V+1)
for j in range(2,6):
    E=[0]*(6*V+1)
    for i in range(j*V+1,6*V+1):
        E[i]=E[i-1]+up(F[i-V],i-V-1)
        if j>=3:D[i]+=E[i]
    F=E
Md=0; best=Q;top=top2=0; mass=0
for x in range(a,194000,20):
    y=x+20; h=499940-y//2
    C0,C1=density(x,y)
    assert C0>0 and 3*max(x,b*(2*c-N)//c-y)>499940-x//2
    ceilratio=up(Q*2*Q*om(y),b*h*C0)
    top2=max(top2,ceilratio)
    if y>175000:continue
    top=max(top,ceilratio)
    Md+=20*C0//y
    peak=A=0
    for z in range(197000,149999,-500):
        if z<y or c*(x+z)<b*(2*c-N):continue
        assert 2*z<h<3*z
        net=2*N*lg(h-z,z,14)//h-up(3419700*D[up((N-x)*V,z)],N-y)
        if net>peak:
            A+=(net-peak)*(c*(x+z)-b*(2*c-N))//(b*N)
            peak=net
    best=min(best,Q*A//C1)
    mass+=20*A//y
print(best,top,top2,mass*998//1000)

# Upper price for [P,R_.194], lower integral via right rectangles
J=0
for i in range(170010,194000):
    y=i+1
    J+=4*N*lg(N-3*y,2*y)//(y*(N-y))
A=up(2000*Q,585)+up(12786905928905863*Q,10**17)
A+=sum([14152632,185211,4050467,2541074,119278])*Q//10**9
U=A-J
print(Md*998//1000,J,U)
