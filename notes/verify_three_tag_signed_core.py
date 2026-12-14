"""Directed three-tag gate, independent of the two-tag contribution."""
from fractions import Fraction as F
from math import factorial,isqrt
M=512
S=10**12
Q=1320*M*M*10**6
delta=Q//10**6   # only for the lower integral; replaces the smaller 10^-30
def sq(a):return max(0,a)**2
def area(u,w):
 # 12 Q^2 times ordered section at three labels >= delta, each <= w
 return sq(u-3*delta)-3*sq(u-w-2*delta)+3*sq(u-2*w-delta)-sq(u-3*w)
def lower(a,b,y,Y,v):
 # U in [a,b], 1-U in [y,Y], v a common lower cutoff
 assert 0<4*v<=y
 root=1+isqrt(b*b+3*v*v+(Y-3*v)**2)
 c4=192*y*(10*y*y-3*Q*Q)*S//Q**3
 c5=32*(240*y*y-72*Q*Q)*v*(y-v)*S//(y*Q**3)
 c6=46080*v*v*(y-2*v)*S//Q**3
 c7=92160*v**3*(y-3*v)*S//(root*Q**3)
 result=min(c4,c5,c6,c7)
 assert result>0
 return result
paid=[0]*3
total=0
du=7*Q//(22*M)
for i in range(M):
 a=i*du;b=a+du;y=Q-b;Y=Q-a;D=Q//2-a
 width=(Q//4-b//2)-2*y//15
 assert width>=0
 for m in range(M):
  v=2*y//15+width*m//M
  V=2*Y//15+(D//2-2*Y//15)*(m+1)//M
  assert v<=V<=D//2
  w=min(v,y//5)
  A=min(area(a,w),area(b,w))
  assert A>=0
  c=lower(a,b,y,Y,v)
  total+=4*A*c*du*width//(12*Q**2*V*(D-V)*M)
 # Upper on overcount from j further prime factors for j=5,6,7.
 for j in (5,6,7):
  v=min(F(D,2*Q),F(Y,j*Q))
  U=F(a,Q);z=F(y,Q);Z=F(Y,Q)
  # v <= Z/4; use upper Y for each product, smaller U and Y
  # for the norm in c7, with its three residuals no smaller than 0.
  assert v<=z/4
  root2=U**2+3*v*v+(z-3*v)**2
  root=F(isqrt((root2*S*S).numerator//(root2*S*S).denominator),S)
  c=min(192*Z*(10*Z**2-3),32*(240*Z-72/Z)*v*(Z-v),
        46080*v*v*(Z-2*v),92160*v**3*(Z-3*v)/root)
  # area upper: relax delta to zero and replace wall by v
  # use positive terms at b and negative terms at a.
  A=(F(b,Q)**2-3*sq(U-v)+3*sq(F(b,Q)-2*v)-sq(U-3*v))/12
  mass=F(15*(15-2*j)**(j-1),2**(j-1)*(17-2*j)*factorial(j-1)*factorial(j))/z
  paid[j-5]+=-((-8*A*mass*c*du*S/Q)//1)
print(total,paid,total-sum(paid),S)
print('gross, overcount, net:',float(F(total,S)),float(F(sum(paid),S)),float(F(total-sum(paid),S)))
assert total==466633850814
assert paid==[26020835770,158935043,7035]
assert F(total-sum(paid),S)-14000*F(44,10**12)>F('.44045')
