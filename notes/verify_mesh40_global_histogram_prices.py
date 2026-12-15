"""Exact arithmetic checks for the mesh-40 histogram comparison note."""
from fractions import Fraction as Q

b=Q(5,32)
assert 5*b<1 and 4*b==Q(5,8)
assert Q(2,15)<b
assert 1-Q("1.0259")+Q(".06")==Q(".0341")

S2lo,S2hi=map(Q,("10.2067459","10.2073279"))
Slo,Shi=map(Q,("3.19479982","3.19489091"))
Xlo,Xhi=map(Q,(".0161004",".0161011"))
assert Slo**2<S2lo and Shi**2>S2hi
k=-Q(568907973413,118601848745604)
elo=Q(1,10**18)
klo,khi=k-elo,k+elo
assert klo<khi<0
floors=(
 ("SS", S2lo-(1-klo)**2,S2hi-(1-khi)**2,Q("9.1971293"),Q("9.1977114")),
 ("PR",1+Slo+Xlo,1+Shi+Xhi,Q("4.21090"),Q("4.21100")),
 ("RR",(1+Slo+Xlo)**2,(1+Shi+Xhi)**2,Q("17.73168"),Q("17.73246")),
 ("PX",Xlo+klo,Xhi+khi,Q(".0113036"),Q(".0113044")),
 ("XR",Xlo*(1+Slo+Xlo),Xhi*(1+Shi+Xhi),Q(".0677971"),Q(".0678017")),
 ("SX",Slo*Xlo-(1-khi)*khi,Shi*Xhi-(1-klo)*klo,Q(".0562573"),Q(".0562611")),
 ("XX",Xlo**2-klo**2,Xhi**2-khi**2,Q(".0002362"),Q(".0002363")),
)
for name,lo,hi,a,b in floors:
    assert a<lo<hi<b, name
    print(name,float(lo),float(hi))
