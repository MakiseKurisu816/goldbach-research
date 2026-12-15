from fractions import Fraction as F
from math import factorial as fac
D,b,B=F('.585'),F('.17001'),F('.20372')
g=B-b
assert 2*D+F('.000002')-b<1 and F(7,32)+2*D+F('.000001')+3*B<2
assert 2*b<=D-b and 2*B<=D-b and b<D/3<B
def ln(x):
    r=(x-1)/(x+1)
    assert r<F(2,3); assert r>=0
    left=sum(2*r**(2*i+1)/(2*i+1) for i in range(20))
    return left,left+2*r**41/(41*(1-r*r))
# H_1000-log(1001) > .576; avoid logs of large arguments.
assert sum(F(1,n) for n in range(1,1001))-9*ln(F(2))[1]-ln(F(1001,512))[1]>F('.576')
assert F('.563')*sum(F('.576')**n/fac(n) for n in range(10))>1
def loss(j,c,s=2):
    a=j-1; X=D/c-j-s
    if X<=0:return F(0)
    r,s=ln(1+X/a)
    r,s=a*r,a*s
    u=X*s**a/a-sum(r**(a+i)/(a**(i-1)*fac(i)*(a+i)) for i in range(1,21))
    return above(F('.563')*u/(D*fac(a)*fac(a-1)))

def above(x):return F(1+(10**12*x)//1,10**12)
def U(s):return min(F(1),above((4-3*ln(3/(s-1))[0])/s))
def I3(c):
 s=F(2);o=F(0);v=F(0)
 for j in range(96):
    q=s+F(1,96); up=max(o,U(q))
    v+=(up-o)*loss(3,c,s)
    o=up;s=q
 return v

# Grid for the four positions before the fifth
def run5(D=58500,b=17001,B=20372,h=200):
 g=B-b; cmax=B//2
 xcost=0; M=10**18
 # order w1>=w2>=w3>=w4>=w5=y 
 def ok(v,w,a,b,B):
    # any subset S of four with sum [b,B] and residual gap<=3 y
    # or S+y in [b,B] and gap<=2 y
    for si in range(1,16):
      Y=sum(v[i] for i in range(4) if si>>i&1)
      U=sum(w[i] for i in range(4) if si>>i&1)
      if U>B:continue
      k=0 if Y>=b else 1 if Y+v[4]>=b and U+w[4]<=B else -1
      if k<0:continue
      r=a*(3-k)
      for i in [3,2,1,0]:
        if si>>i&1:continue
        if w[i]>r:break
        r+=v[i]
      else:return True
    return False
 for i in range(g,b,h):
  I=min(i+h,b)
  for j in range(g,i+1,h):
   J=min(j+h,b)
   for k in range(g,min(j,cmax-1)+1,h):
    if i+j+3*k>D:break
    K=min(k+h,cmax)
    for l in range(g,k+1,h):
      P=min(l+h,cmax)
      T=D-i-j-k-l;t=D-I-J-K-P
      if T<=3*g:break
      y=min(P,T//3+1)
      z=max(g,(t+g)//4)
      if y<=z:continue
      if ok([i,j,k,l,z],[I,J,K,P,y],z,b,B):continue
      mu=1 if i>j>k>l else (24 if i==l else 6 if i==k or j==l else 4 if i==j and k==l else 2)
      # (T-3g)/(T(T+g))<=.072/g for T>=3g
      den=1000*g
      num=72
      if (T-3*g)*den<num*max(3*g,t)*(max(3*g,t)+g):
        num,den=T-3*g,max(3*g,t)*(max(3*g,t)+g)
      if (y-z)*den<num*y*z:num,den=y-z,y*z
      xcost+=1+M*563*100*h**4*num//(i*j*k*l*mu*den)
 return F(xcost,M)

X=D-b; m=X-3*b/2; n=(X-b)/3
assert 0<m<b and 0<n<b/2
j3a=I3(B/2); j3b=F('.563')*(b-m)**2*(b/2-n)/(6*m**2*n**2)
p5=run5()
assert p5<F('.00499')
j5=U(3-7*g/D)*p5
j7=U(3-9*g/D)*loss(7,g)*g/(D+g)
j9=loss(9,g)
terms=(2/D,j3a,j3b,j5,j7,j9)
print('grid',float(p5))
print(*map(float,terms))
print(float(sum(terms)))
assert sum(terms)<F('3.44')

# Confirm every displayed upward rounding, not just the total.
caps=(3418803419,14152632,185211,4050467,2541074,119278)
assert len(terms)==len(caps)
assert all(t<F(v,10**9) for t,v in zip(terms,caps))
assert sum(caps)<3440000000
