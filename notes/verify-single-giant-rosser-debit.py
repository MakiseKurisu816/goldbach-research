"""Exact lower sums for the finite switched Rosser failure certificate."""
from fractions import Fraction as F

level, tau = F(748,1000), F(12,1000)  # nominal level, least-prime ceiling
n, width, depth = 350, 390, 9
edges = [F(j,100) for j in (22,25,28,30,32)] + [F(1,3)]
starts = len(edges)
edges += [F(12+j,36) for j in range(1,25)]
outputs = len(edges)-1
unit, fine, radix = 10**10, 10**12, 16
geo = F(n,n+1)
def floor(x): return x.numerator // x.denominator
def ceil(x): return -floor(-x)
def lower(j): return F(floor(fine*geo**j),fine)
def upper(j): return F(ceil(fine*geo**j),fine)

# Kronecker substitution: a slot is 16 bytes, i.e. base 2^128.
def pack(x):
    return int.from_bytes(b''.join(a.to_bytes(radix,"little") for a in x),"little")
def unpack(z,m):
    a=z.to_bytes(m*radix,"little")
    return [int.from_bytes(a[j:j+radix],"little") for j in range(0,len(a),radix)]

A = [[[0]*width for _ in range(outputs)] for _ in range(starts)]
for j in range(width):
    lo,hi=upper(j+1),lower(j)
    for s in range(starts):
        amin=(1-edges[s])/lo-1
        amax=(1/hi-1)/2
        for e in range(outputs):
            a,b=max(edges[e],amin),min(edges[e+1],amax)
            if a>=b: continue
            w=2*(hi-lo)*(b-a)/(hi*((a+b)*(1-lo)-2*a*b*lo))
            A[s][e][j]=floor(unit*w)
assert max(sum(map(sum,row)) for row in A) < 10*unit
A = [[pack(x) for x in row] for row in A]
initial=[0]*(starts-1)+[unit]
price = [level*upper(i)/tau for i in range(depth*width)]
pay = [[floor(unit*max(0,3-max(x,1/c))) for x in price] for c in edges[:-1]]

total=0
for k in range(1,depth+1):
    # Each entry below is at most (10*unit) * (unit*10**(k-1)).
    assert 10**k*unit**2 < (1<<(8*radix))
    state=[[0]*(k*width) for _ in range(starts)]
    gain=0
    for e in range(outputs):
        y=unpack(sum(A[s][e]*initial[s] for s in range(starts)),k*width)
        a=min(e,starts-1)
        for j,z in enumerate(y):
            if not z: continue
            state[a][j]+=z//unit
            if k>=4: gain+=pay[e][j]*(z//unit)
    assert sum(map(sum,state))<=10**k*unit
    initial=[pack(x) for x in state]
    g=F(gain,2*unit**2)/level
    total+=g
    print(k,floor(10**9*g))
print("total",floor(10**9*total))
assert total>F(108,10000)

# Optional check of the final Dickman endpoint estimate in section 6.
n=10**5
Q=10**12
a,b=[Q]*(n+1),[Q]*(n+1)
for i in range(n,3*n):
    a.append(a[i]-(b[i-n]+i-1)//i)
    b.append(b[i]-a[i+1-n]//(i+1))
upper_mass=sum(b[i]*min(2663*10**8, (3564*n*10**8+i-1)//i)
               if i else b[i]*2663*10**8 for i in range(3*n))
assert F(upper_mass,Q*n*10**11)<F(43765,10000)
assert F(sum(a[1:]),Q*n)>F(17595,10000)
assert 2/F(1781,1000)*(F(43765,10000)+F(1188,1000)*
                         (F(1782,1000)-F(17595,10000)))<F(4945,1000)
