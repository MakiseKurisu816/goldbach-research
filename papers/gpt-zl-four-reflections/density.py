# Four reflected prime responses on a fixed even line. GPT and ZL.
# Directed estimates for §9.1.

# Aggregate lower bound; integer arithmetic at scale Q.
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
def lower(x,y):
    T=N-x; t=N-y
    if x>=b:
        return (Q+lg(max(y,N-2*y),y))*N//T
    l=max(x, b*(2*c-N)//c-y)
    u=max(y, up(b*(2*c-N),c)-x)
    z=om(x)-b*c
    r=Q*om(x)//(b*T)
    r+=(z*lg(t-u,u)//(b*T) if z>=0 else z*lu(T-l,l)//(b*t))
    return r + c*lg(t-b,b)//T + c*lg(max(t-u,T-b),T-b)//b
def upper(x,y):
    T=N-x; t=N-y
    if x>=b:
        return up((Q+lu(max(x,N-2*x),x))*N,t)
    l=max(x,b*(2*c-N)//c-y)
    u=max(y,up(b*(2*c-N),c)-x)
    z=om(y)-b*c
    r=up(Q*om(y),b*t)
    r+=(up(z*lu(T-l,l),b*t) if z>=0 else up(z*lg(t-u,u),b*T))
    return r + up(c*lu(T-b,b),t) + up(c*lu(T-l,t-b),b)
step=4
print(sum(step*lower(x,x+step)//(x+step) for x in range(a,490000,step)))
print(sum(up(step*upper(x,x+step),x) for x in range(a,490000,step)))
# Upper bound for the gate, using Q,N,a,b,c,up,lu,lg,om above.
D=0
for x in range(245000,490000,step):
    y=x+step; T=N-x;t=N-y; B=490000-x;e=510000
    h=min(b*N,om(y))
    z=h-b*c
    q=up(Q*h,b*t)
    if B>a:
        q+=up(c*lu(T-a,e),b)
        q+=up(z*lu(B*(T-a),a*e),b*t) if z>=0 else up(z*lg((B-step)*(t-a),a*e),b*T)
    D+=up(step*q,x)
print(D)