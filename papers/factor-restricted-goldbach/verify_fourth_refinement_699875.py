"""Directed band-zero fourth-tag refinement (checkpoint 58 addendum).

Usage: python verify_fourth_refinement_699875.py /path/to/sieve-170.zip
Keep the two predecessor verifiers alongside this script.
"""
from pathlib import Path
from fractions import Fraction as F
from collections import Counter
from itertools import combinations_with_replacement
from math import factorial,prod
import runpy

ref=runpy.run_path(str(Path(__file__).with_name("verify_coarse_refinement_699876.py")))
prices,D,base,credit,fee,coef=(ref[k] for k in ("prices","D","base","credit","fee","coef"))

def q4_exact(n):
    a,b=F(100,1149),F(".105")
    h=(b-a)/n
    co=[F(-1),F(-1),F(-1,2),F(-1,2)]
    cl=[F(-3),*co[1:]]
    tangent=cubic=F(0)
    for B in combinations_with_replacement(range(n),4):
        counts=Counter(B)
        k=[counts[t] for t in B]
        o=[B[:i+1].count(t) for i,t in enumerate(B)]
        vol=h**4/prod(factorial(x) for x in counts.values())
        mean=[a+h*(B[i]+F(o[i],k[i]+1)) for i in range(4)]
        low=[a+h*x for x in B]
        high=[x+h for x in low]
        remaining=lambda x: F(1,2)+sum(y*z for y,z in zip(co,x))
        ru,rm,rl=remaining(low),remaining(mean),remaining(high)
        assert rl>0 and ru<4*a and sum(high)<F(1,2)
        el=rm-2*mean[0]
        assert 1-2*(ru-rm)/rm-sum(v/u-1 for u,v in zip(mean,high))>=0
        cov=[sum(cl[j]*h*h*min(o[i],o[j])*(k[i]+1-max(o[i],o[j]))
                 /((k[i]+1)**2*(k[i]+2))
                 for j in range(4) if B[i]==B[j]) for i in range(4)]
        lin=el-sum(cv*(2*c/rm+1/u) for cv,c,u in zip(cov,co,mean))
        tangent+=vol*8*max(0,lin)/(rm**2*prod(mean))
        cubic+=vol*8*max(0,el)**3/(3*ru**4*prod(high))
    return tangent,cubic

gap=prices[(1,2001)]-prices[(-1,0)]-prices[(1,0,0)]-prices[(-1,0,0,0)]
assert list(prices)[184]==(1,2001) and coef[184]==5518800
assert gap==F(21530307482559,70000000000000000)
assert sum(q4_exact(5))>F(".0003107242")
added=(F(".0003107242")-gap)*F(coef[184],18*D)
assert added==F(16088215773193,18480000000000000000)
bf=F(".699875")
z=(F(".70")-bf)/(F(".70")+bf)
net=base+credit-fee+added-2*F("3e-7")*F(coef[184],18*D)-8/F(".5881")*(z+z**3/(3*(1-z*z)))
assert net*10**16//1==4688630557 and net>F("4.68e-7")
print("b",bf,"directed margin floor",net*10**16//1,"/10^16")
