from functools import lru_cache
T=10**24;S=10000;BASE=1000;TOP=2499;H=10
def ceil(n,d):return -(-n//d)
def rat(n,d):return (T*n//d,ceil(T*n,d))
def mul(A,B,den=T):
 p=[a*b for a in A for b in B];return min(p)//den,ceil(max(p),den)
def add(*args):return tuple(map(sum,zip(*args)))
@lru_cache(None)
def logR(n,d):
 assert n>=d
 if n==d:return 0,0
 h=n-d;z=n+d;L=U=0;num=h;den=z
 for p in range(1,32,2):
  L+=2*T*num//(p*den);U+=ceil(2*T*num,p*den);num*=h*h;den*=z*z
 U+=ceil(2*T*num*z*z,33*den*(z*z-h*h))
 return L,U
def coeff1(B):return rat(S**3-6*B*B*S+4*B**3,B*S*S)
def starNum(A,X):
 B=S-A-X
 return 6*(S*S-A*S-X*X-B*B)+2*A*A
def safeLog(n,d):return logR(n,d) if n>d else (0,0)
def K1(a,b,x,y):
 assert y>=a
 BL=S-b-y;BU=S-a-x;Amin=S//2-y;Amax=S//2-x
 bL=max(a,S//2-b-y);bU=max(b,S//2-a-x)
 v0L=min(S//2,S-2*b-y);v0U=min(S//2,S-2*a-x)
 v1L=S//2-b;v1U=S//2-a
 c1=(coeff1(BU)[0],coeff1(BL)[1]);c2=(T*S//BU,ceil(T*S,BL))
 assert c1[0]<=c1[1] and c2[0]<=c2[1]
 l1=(safeLog(Amin,bU)[0],safeLog(Amax,bL)[1]);l2=(safeLog(v0L,v1U)[0],safeLog(v0U,v1L)[1])
 pol=(T*max(0,Amin-bU)*(6*S-8*BU+2*(Amin+bL))//(S*S),ceil(T*max(0,Amax-bL)*(6*S-8*BL+2*(Amax+bU)),S*S))
 tri=add(mul(c1,l1),mul(c2,l2),pol)
 out=(max(0,tri[0]*S*S//(b*y)),ceil(tri[1]*S*S,a*x))
 base=(12*logR(S-2*b-y,S//2-b)[0],12*logR(S-2*a-x,S//2-a)[1])
 Cmin=starNum(a,x);Cmax=starNum(b,y);Dmin=x*(S-b-x);Dmax=y*(S-a-y)
 assert 0<=Cmin<=Cmax and 0<Dmin<=Dmax
 c3=(T*Cmin//Dmax,ceil(T*Cmax,Dmin));l3=(safeLog(S//2-b,S//2-x)[0],safeLog(S//2-a,S//2-y)[1])
 return add(out,base,mul(c3,l3),(6*T*(x-b)//x if x>b else 0,ceil(6*T*(y-a),y) if y>a else 0))
def phi(x):return 3*S*x*x-2*x**3
def K2(a,b,x,y,u,v):
 zL=S-b-y-v;zU=S-a-x-u
 nL=max(0,S**3-2*phi(zU))+12*a*x*u;nU=max(0,S**3-2*phi(zL))+12*b*y*v
 assert zL>S//4 and zU<=S and nU>=nL>=0
 return T*S*nL//(2*b*y*v*zU),ceil(T*S*nU,2*a*x*u*zL)
def audit(P):
 net=R3=S1=S2=(0,0);n1=n2=0
 for i in range(12):
  a=BASE+i*H;b=min(1112,a+H)
  for j in range(150):
   x=BASE+j*H;y=min(TOP,x+H)
   q=i*150+j;gj=(P['AL'][q],P['AU'][q])
   if gj!=(0,0):
    k=K1(a,b,max(x,a+1),y);S1=add(S1,mul(gj,k,T*S*S));net=add(net,mul(gj,(6*T-k[1],6*T-k[0]),T*S*S))
    R3=add(R3,(6*gj[0]//(S*S),ceil(6*gj[1],S*S)));n1+=1
   for k in range(j,150):
    q=(i*150+j)*150+k;gj=(P['BL'][q],P['BU'][q])
    if gj==(0,0):continue
    u=BASE+k*H;v=min(TOP,u+H)
    tariff=K2(a,b,max(x,a+1),y,max(u,a+1),v)
    c=mul(gj,tariff,T*S**3);S2=add(S2,c);net=add(net,c);n2+=1
 return dict(H=H,R3=list(map(str,R3)),S1=list(map(str,S1)),S2=list(map(str,S2)),net=list(map(str,net)),n1=n1,n2=n2)
