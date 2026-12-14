"""Independent four-tag extension, all arithmetic directed."""
from fractions import Fraction as F
from math import factorial,isqrt
M=384
S=10**13
Q=936*M*M*10**6
delta=Q//10**6
def cube(a):return max(0,a)**3
def area(u,w,e):
 return (cube(u-4*e)-4*cube(u-w-3*e)+6*cube(u-2*w-2*e)
        -4*cube(u-3*w-e)+cube(u-4*w))
def lower(b,y,Y,v):
 assert 0<4*v<=y
 root=1+isqrt(b*b+2*v*v+(Y-2*v)**2)
 c5=32*(360*y*y-36*Q*Q)*S//Q**2
 c6=46080*v*(y-v)*S//Q**2
 c7=92160*v**2*(y-2*v)*S//(root*Q**2)
 result=min(c5,c6,c7)
 assert result>0
 return result
paid=[0]*3
total=0
du=5*Q//(18*M)
for i in range(M):
 a=i*du;b=a+du;y=Q-b;Y=Q-a;D=Q//2-a
 width=(Q//4-b//2)-2*y//13
 assert width>=0
 w=2*y//13
 L=min(area(a,w,delta),area(b,w,delta))
 assert L>=0
 for m in range(M):
  v=w+width*m//M
  V=2*Y//13+(D//2-2*Y//13)*(m+1)//M
  assert v<=V<=D//2
  c=lower(b,y,Y,v)
  total+=4*L*c*du*width//(144*Q**3*V*(D-V)*M)
 w=2*Y//13
 A=F(area(min(max(a,2*w),b),w,0),144*Q**3)
 for j in (4,5,6):
  v=min(F(D,2*Q),F(Y,j*Q))
  U=F(a,Q);z=F(y,Q);Z=F(Y,Q)
  assert v<=z/3
  root2=U**2+2*v*v+(z-2*v)**2
  root=F(isqrt((root2*S*S).numerator//(root2*S*S).denominator),S)
  c=min(32*(360*Z**2-36),46080*v*(Z-v),92160*v**2*(Z-2*v)/root)
  mass=F(13*(13-2*j)**(j-1),2**(j-1)*(15-2*j)*factorial(j-1)*factorial(j))/z
  paid[j-4]+=-((-8*A*mass*c*du*S/Q)//1)
print(total,paid,total-sum(paid),S)
print('gross, overcount, net:',float(F(total,S)),float(F(sum(paid),S)),float(F(total-sum(paid),S)))
assert total==399566113242
assert paid==[209735721715,4619547798,1307479]
assert F(total-sum(paid),S)-14000*F(44,10**12)>F('.01852')
