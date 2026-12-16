# Python 3, directed fixed-point replay
Q=10**18; G=100000
def c(x,y):return -(-x//y)
def ln(a,b):
    # 2 atanh(z): tail beyond degree 97 <10^-18 when z<=3/5.
    A=a-b; B=a+b
    assert 0<=5*A<=3*B
    l=Q*A//B; u=c(Q*A,B); L=U=0
    for j in range(1,98,2):
        L+=2*l//j; U+=c(2*u,j)
        l=l*A*A//(B*B);u=c(u*A*A,B*B)
    return L,U+1
def euler():
    from math import factorial
    g0=sum(Q//i for i in range(1,2**20+1))-20*ln(2,1)[1]-c(Q,2**20)
    assert g0>577215*10**12
    e=sum(577215**i*Q//(10**(6*i)*factorial(i)) for i in range(13))
    assert e*56146>Q*100000
    assert ln(3,1)[1]<11*Q//10
    # Tail P(k>=11) with weight 1 + k(k-1)/2, successive ratio <.2
    assert 10**5*56*11**11*10<10**11*factorial(11)*8
euler()
def DM():
    T=M=0
    for i in range(24500,49000):
        g=Q*min(200*29100,3*29100+197*i)//(200*29100)
        v=g*G//(G-i)
        if i<37500:
            H=g-197*Q//200
            z=H*G//(G-i-(H<0))
            B=ln(49000-i-(z>=0),11500)[int(z<0)]
            C=ln(88500-i-1,51000)[0]
            v+=z*B//Q+(z+197*Q*G//(200*29100))*C//Q
        assert v>0
        T+=v//(i+1)
        M+=c(ln(G-i,51000)[1],i)
    return T,M
def weak(g=1200):
    from math import factorial
    a=[c(i*Q,g) for i in range(g+1)]
    D=Q
    for k in range(1,11):
        a=[sum(c(a[i-j],g-j-1) for j in range(min(i,2*g//3))) for i in range(g+1)]
        D+=c(a[g],factorial(k))+c(Q*max(0,6-4*k+k*(k-1))*11**k,6*10**k*factorial(k))*(k>=4)
    t=c(56146*(D+10**13),100000)
    print("mu+",t)
    return t

def TJ():
    f=[0]*G+[Q]*(6*G+1);s=[0]*len(f)
    for j in range(2,7):
        a=[0]*len(f)
        for i in range(2*G+1,len(f)):
            a[i]=a[i-1]+c(f[i-G],i-G-1)
        if j>=4:s=[x+y for x,y in zip(s,a)]
        f=a
    return s
def CF():
    C=[0]
    for i in range(1,G//5+1):
        C.append(C[-1]+c(ln(G+i,G)[1],2*G+i-1))
    return C
def mul(v,q):return c(v*q,Q)

def theta(n=12000):
    from math import factorial
    H=sum(c(Q,i) for i in range(1,2**20+1))-20*ln(2,1)[0]
    assert H<577217*10**12
    e=sum(c(577217**i*Q,10**(6*i)*factorial(i)) for i in range(13))
    e+=c(2*Q,factorial(13))
    assert e*56145<Q*100000
    a=5*Q//3-ln(3,1)[1]; b=c(5*Q,3)-ln(3,1)[0]
    for i in range(n//3,2*n//3):
        j=i+1
        a+=((n-j)*ln(3*(n-j),n)[0]-(2*n//3-j)*Q)//(2*j*n)
        b+=c((n-i)*ln(3*(n-i),n)[1]-(2*n//3-i)*Q,2*i*n)
    return 3*56145*a//100000,c(3*56146*b,100000)
def DM2():
    T=M=0
    for i in range(24500,49000):
        g=c(Q*min(200*29100,3*29100+197*(i+1)),200*29100)
        v=c(g*G,G-i-1)
        if i<37500:
            H=g-197*Q//200
            z=c(H*G,G-i-(H>=0))
            B=ln(49000-i-(z<0),11500)[int(z>=0)]
            C=ln(88500-i,51000)[1]
            v+=c(z*B,Q)+c((z+c(197*Q*G,200*29100))*C,Q)
        assert v>0
        T+=c(v,i)
        M+=ln(G-i-1,51000)[0]//(i+1)
    return T,M
def replay():
    d,v=DM(); D,V=DM2()
    a,b=theta(); w=weak()
    print('D, mQ, theta',d,D,V,v,a,b)
    assert a<b<w
    s=TJ(); C=CF()
    p=P=R=0
    for i in range(13510,17300):
        h=99960-i
        l=4*G*ln(h-1-2*(i+1),2*(i+1))[0]//h
        U=c(4*G*(Q+C[max(0,c(G*(h-6*i),2*i))]),h-1)
        J=c(G*s[c(G*(G-i),i)],G-i-1)
        p+=l//(i+1); P+=c(U,i); R+=c(J,i)
    p=p*998//1000; P=c(P*998,1000); R=c(R*998,1000)
    print('ell, U, J',p,P,R)
    A=2311190; B=23170475
    lo=A*V*(p*w-P*(w-a))//(10**6*Q**2)
    hi=c(B*v*(P*w-p*(w-b)),10**7*Q**2)
    assert lo>0
    r=ln(2,1)[1]
    m=lo-c(B*R*w*r,10**7*Q**2)
    M=hi+c(B*R*(w-a)*r,10**7*Q**2)
    print('MW',lo,hi,m,M)
    assert m>2056*10**14 and M<4414*10**14
    assert d>123657*10**13 and D<123667*10**13
    for f in [4896]:
        L=p*d//Q-c(f*R,1000)
        print('actual, gain',L,L-M)
        assert L>74652*10**13 and L-M>30521*10**13
replay()
