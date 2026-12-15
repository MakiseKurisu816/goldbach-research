#!/usr/bin/env python3
"""Directed cubic pair cap and actual marked Buchstab lower bound."""
from fractions import Fraction as Q
from math import lcm
from array import array
G=10**15
def ceil(p,q): return -(-p//q)

def rowproof(h,b,c,e):
    assert b>0 and c<0 and e>0
    assert 4*b+2*c-e>0
    for k in (5,6,7):
        C=k*(k-1)//2
        floor=(Q('.1')+Q('.4')*b+Q('.1')*c)*C-b*(k-1)-c-e*Q(k-5,4)
        assert floor==1 if k==5 else floor>1
    def diagonal(v):
        return Q('.1')+b*(Q('.4')-v)+c*(Q('.1')-Q(5,8)*v*v)+e*(5*v**3-2*v*v)/16
    assert 2*h>=Q(4,15)
    assert diagonal(Q('.475'))<0 and diagonal(1-3*h)<0

def cap(h,bn,cn,en,n=4096,m=1024):
    b,c,e=(Q(i,1000) for i in (bn,cn,en)); rowproof(h,b,c,e)
    base=lcm(h.denominator,40) # .475=19/40
    L=base*n; A=int(h*L)
    step=int(Q('.475')*base-2*h*base)
    assert step>0
    Qm=2*L*m
    Gd=80*1000*L**3*m*m
    total=0
    for i in range(n):
        v=2*A+step*i
        vr=v+step
        intercept=(8*(1000+4*bn+cn)*L**3-80*bn*v*L**2
                   -50*cn*vr*vr*L+5*en*(5*vr**3-2*vr*vr*L))*m*m
        if intercept<=0: continue
        slope=30*cn*L-5*en*(v+2*L)
        ff=G*(vr-2*A)*Qm*Qm*10000*step
        for j in range(m):
            dif=(v-2*A)*(m-j-1)
            W=intercept+slope*dif*dif
            if W<=0: continue
            xlo=2*A*m+j*(v-2*A)
            xhi=2*A*m+(j+1)*(vr-2*A)
            ulo=2*m*(v-A)-(j+1)*(v-2*A)
            uhi=2*m*(vr-A)-j*(vr-2*A)
            d=min(5000*(Qm+ulo)//Qm,5000*(57*Qm-96*uhi)//(32*Qm))-2
            if d<=4999 or (d-1)*Qm<=10000*(uhi+2*xhi): d=4999
            den=Gd*(d*L-10000*vr)*xlo*ulo*L*m
            assert den>0
            total+=ceil(ff*W,den)
    return total


def loglo(a,b):
    p,q=a-b,a+b
    assert 0<=2*p<=q
    y=2*G*p//q
    out=0
    for j in range(32):
        out+=y//(2*j+1)
        y=y*p*p//(q*q)
    return out

def buchstab_lower():
    n=131072
    T=12000*n
    step=770
    def res(t):
        return min(19992*T-20000*t,35617*T-100000*t)
    ans=0
    for i in range(n):
        l=1600*n+i*step; r=l+step
        ql,qr=res(l),res(r)
        assert qr>80000*r and ql<=160000*l
        price=80000*T*loglo(qr-40000*r,40000*r)//ql
        ans+=price*step//r
    return ans

def tail_mass_lower():
    k=1000000
    end=15*k//2
    a=array('Q',[0])*k+array('Q',[G])*(end-k+1)
    total=0
    for r in range(2,8):
        z=array('Q',[0])*(2*k+1)
        for j in range(2*k,end):
            z.append(z[-1]+a[j-k]//(j+1-k))
        a=z
        if r>=5:
            total+=a[-1]
    return total

def main():
    a=Q(2,15)
    cost=cap(a,7900,-11642,1075,n=8192,m=2048)
    gain=buchstab_lower()
    mass=tail_mass_lower()
    assert cost==342337985738097
    assert gain==827100714329111
    assert Q(mass,G)>Q('.0161004')
    rho=Q(gain-cost,G)*Q('.0161004')
    assert rho>Q('.00780487')
    endpoint=Q("9.513731502425773682")+Q(".00629193")-Q(".00780487")
    assert endpoint<Q("9.512219")
    print("cubic cap, least-prime floor and angular tail floor (scale 1e15):",cost,gain,mass)
    print("true mixed lower floor:",rho)
    print("strict sufficient endpoint:",endpoint)

if __name__=='__main__':
    main()
