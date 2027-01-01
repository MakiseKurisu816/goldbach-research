"""Standalone exact verifier of R55 nine-cycle certificate; Python standard library only.
Usage: python verify.py witness.json
Pocklington: if F|p-1, F^2>p, every listed q is prime, and for each q
a^(p-1)=1 (mod p), gcd(a^((p-1)/q)-1,p)=1, then every prime divisor
r of p has order divisible by all q^e, so F|r-1 and r>sqrt(p).
A composite p would have a prime factor <=sqrt(p), contradiction.
"""
import json,math,sys
from math import gcd,prod,isqrt
z=json.load(open(sys.argv[1])); N=int(z['N']); a=list(map(int,z['a'])); b=list(map(int,z['b'])); C=list(map(int,z['C'])); fs=[list(map(int,f)) for f in z['factors']]; cert=z['certificates']
done=set()
def prime(p):
 if p in done:return
 assert p>=2
 c=cert[str(p)]
 if c.get("trial"):
  assert p<=10000000
  assert all(p%d for d in range(2,isqrt(p)+1))
 else:
  F=1;seen=set()
  for q,e,w in c['factors']:
   q=int(q);assert 2<=q<p and isinstance(e,int) and e>0 and q not in seen
   seen.add(q);prime(q);assert (p-1)%(q**e)==0
   assert pow(w,p-1,p)==1 and gcd(pow(w,(p-1)//q,p)-1,p)==1
   F*=q**e
  assert (p-1)%F==0 and F*F>p
 done.add(p)
h=9;assert len(a)==len(b)==len(C)==len(fs)==h
assert len(set(a+b))==18 and len(set(C))==9
for p in a+b:prime(p)
A=prod(a); B=prod(b); assert A+B==N and N%2==0 and N<10**55
# log 10 > 11/5: e<11/4 and e^(1/5)<5/4, hence e^(11/5)<605/64<10.
# Therefore log N<55 log10<25(log10)^2, so z=exp(sqrt(log N))<10^5.
for i in range(h):
 assert 100000<a[i] and 100000<b[i]
 assert prod(fs[i])==C[i] and len(set(fs[i]))==len(fs[i])
 for p in fs[i]:assert p>100000;prime(p)
 assert gcd(C[i],N)==gcd(C[i],a[i])==gcd(C[i],b[(i-1)%h])==1
 assert gcd(a[i],N)==gcd(b[i],N)==1
 assert C[i]**100>N**86 and C[i]**100<N**89
 assert a[i]**100>N**11 and a[i]**100<N**14 and b[i]**100>N**11 and b[i]**100<N**14
 # exact recurrence and connected ordered edge.
 n=a[i]*C[i]; m=b[i]*C[(i+1)%h];assert n+m==N and gcd(n,m)==1
 assert 5*n>2*N and 5*n<3*N and 5*m>2*N and 5*m<3*N
 # also ensure long angular ratio within .86-.89 w.r.t entire n or m.
 assert C[i]**100>n**86 and C[i]**100<n**89
 assert C[(i+1)%h]**100>m**86 and C[(i+1)%h]**100<m**89
 # ordered cycle numerator from formula
 aa=a[i:]+a[:i];bb=b[i:]+b[:i]
 assert C[i]==sum((-1)**j*prod(bb[:j])*prod(aa[j+1:]) for j in range(h))
# Spin sign on actual long C_i from exact certified squarefree factors.
spins=[(-1)**len(f) for f in fs]
sig=[-spins[i] for i in range(h)] # µ(n_i); µ(m_i)=-spins[i+1]
full=[spins[i]*spins[(i+1)%h] for i in range(h)]
plus=[i+1 for i in range(h) if sig[i]==sig[(i+1)%h]==1]
minus=[i+1 for i in range(h) if sig[i]==sig[(i+1)%h]==-1]
assert prod([-1]*h)==-1 and sum(v==1 for v in full)%2==1
print(json.dumps(dict(N=str(N),prime_certificates_verified=len(done),cycle_length=h,mu_C=spins,mu_n= sig,mu_m=[sig[(i+1)%h] for i in range(h)],failed_edges=[i+1 for i,v in enumerate(full) if v==1],positive_positive=plus,negative_negative=minus,all_flags_verified=True)))
