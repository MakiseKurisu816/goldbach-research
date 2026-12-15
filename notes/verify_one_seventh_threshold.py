from fractions import Fraction as Q

def add(*xs):
    return sum(l for l,h in xs), sum(h for l,h in xs)

def scale(a,x):
    y=[a*u for u in x]
    return min(y),max(y)

def mul(x,y):
    z=[a*b for a in x for b in y]
    return min(z),max(z)

def log_near(x):
    t=(x-1)/(x+1)
    assert abs(t)<=Q(1,3)
    a=2*sum(t**(2*j+1)/(2*j+1) for j in range(32))
    b=2*abs(t)**65/(65*(1-t*t))
    return a-b,a+b

def log(x):
    assert x>0
    m=0
    while x<1:
        m-=1; x*=2
    while x>=2:
        m+=1; x/=2
    return add(log_near(x),scale(m,log_near(Q(2))))

def li(x):
    assert abs(x)<=Q(1,2)
    a=sum(x**j/(j*j) for j in range(1,85))
    b=abs(x)**85/(85**2*(1-abs(x)))
    return a-b,a+b

L2,L3=log(Q(2)),log(Q(3))
central=add(scale(2,li(Q(1,3))),scale(-1,li(Q(-1,3))),scale(-1,li(Q(1,2))),
            scale(Q(1,2),mul(L3,L3)),scale(Q(-1,2),mul(L2,L2)))

def gain(k):
    if k==0:
        removed=add(li(Q(1,6)),scale(-1,li(Q(-1,6))))
    else:
        a,b,c=(1-2*k)/(1+2*k),2*k/(1-2*k),2*k/(1+2*k)
        def F(t):
            return add(scale(2,mul(log(a),log(t))),scale(-1,li(-t)),li(a*t),
                       scale(-1,li(b*t)),li(-c*t))
        l,h=4*k/(1-4*k),(1-7*k)/(6+7*k)
        removed=add(F(h),scale(-1,F(l)))
    return add((Q(1),Q(1)),scale(-2,central),scale(2,removed))

def check(k,p):
    l,h=gain(k); s=10**14
    assert p<l*s<=h*s<p+1
    print("kappa =",k,":",p,"< 10^14 times gain <",p+1)

check(Q(1,10**7),2378795289733)
check(Q(0),2381108572386)  # limit only
