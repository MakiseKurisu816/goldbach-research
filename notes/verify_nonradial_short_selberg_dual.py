#!/usr/bin/env python3
"""All-integer upper certificate for the nonradial short square.
No rounding-mode, quadrature or external package assumptions. Do not use -O.
"""
from math import isqrt

def up(a,b):
    return -((-a)//b)

def price(n=8192, F=10**18):
    # h0(i/n) upper endpoints, rounded up at scale F.
    rhs=[]
    for i in range(n):
        A=1+isqrt(F**2*(4*n-i)**2*(6*n*n-4*n*i+i*i)//(32*n**4))
        rhs.append(up((A-F)*n,n-i))
    def sums(w):
        P=[0]*(n+1); Q=[0]*(n+1)
        for i in range(n):
            P[i+1]=P[i]+(2*i+1)*w[i]
        for i in reversed(range(n)):
            Q[i]=Q[i+1]+(2*n-2*i-1)*w[i]
        return P,Q
    def step(w):
        P,Q=sums(w)
        ans=[]
        for i in range(n):
            j=n-1-i
            b=(up(P[j],2*n*j) if j else 0)+(up(Q[j+1],2*n*i) if i else 0)
            ans.append(max(0,rhs[i]+b+up(w[j],n)))
        return ans
    w=[2*F]*n
    for _ in range(45):
        w=step(w)
    assert all(x>=y>=0 for x,y in zip(w,step(w)))
    P,Q=sums(w)
    diag=cross=0
    for i in range(n):
        j=n-1-i
        a=2*i+1; b=2*n-2*i-1
        diag+=w[i]**2*(3*n*a-2*(3*i*i+3*i+1))
        cross+=w[i]*(3*a*P[j]+3*b*Q[j+1]+w[j]*(3*a*b-2*n))
    den=12*n**4*F**2
    num=8*(den+2*n*diag-cross)
    assert 0<num*10000<86927*den
    print("price numerator",num)
    print("price denominator",den)
    print("price upper in 1e-12",up(num*10**12,den))
    print("old-minus-new lower in 1e-12",((431*den-48*num)*10**12)//(48*den))

    # Lower bound for *any* sum of real short squares, by vector duality.
    # Concavity gives lower trapezoids for u(s/4); root scale R=10^18.
    assert max(w)<=2*F
    R=10**18
    U=[]
    for i in range(n+1):
        a=2*n-i
        U.append(isqrt(R*R*((2*n)**6-3*a**4*(2*n)**2+2*a**6)//(2*n)**6))
    M=sum((2*i+1)*w[i] for i in range(n))
    assert M<2*n*n*F
    I=sum(w[i]*(U[i]+U[i+1]) for i in range(n))
    from fractions import Fraction as frac
    lower=16*(1-frac(M,2*n*n*F)+frac(I,2*n*R*F)-frac(8,10**30))-frac(num,den)
    print("dual price lower in 1e-12",lower*10**12//1)
    assert lower>frac(86923,10000)

def rank_three(n=1000):
    # U(x)=sqrt(1-g(1-2x)); scale for U is n^3.
    def G(i):
        t=n-2*i
        return 3*t**4*n*n-2*t**6
    m=n//4
    u=[isqrt(n**6-G(i)) for i in range(m+1)]
    response=gap=n**6
    count=0
    for i in range(3*n//100,m):
        for j in range(i,m):
            if i+j+2<m:
                continue
            response=min(response,u[i]+u[j]-n**3)
            gap=min(gap,2*(n**3-u[i+1]-1)*(n**3-u[j+1]-1)-G(i+j))
            count+=1
    assert response>0 and gap>0
    print("rank 3 cells, minimum response lower in 1e-9, gap lower in 1e-18",count,response,gap)

if __name__=="__main__":
    price()
    rank_three()

