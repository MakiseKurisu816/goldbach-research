"""Directed arithmetic for the triple-shell separation and W25 parity check.
Run beside verify-odd-tail-zero-coupling.py, or pass its path as argv[1].
The table is read as AST data only. No external packages, network or optimizers.
"""
from ast import parse, literal_eval, Assign, Name
from fractions import Fraction as F
from itertools import combinations_with_replacement as comb
from math import factorial as fac
from pathlib import Path
import sys

def check(path):
    tree=parse(Path(path).read_text(encoding='utf-8'))
    data,=[literal_eval(s.value) for s in tree.body if isinstance(s,Assign)
           and any(isinstance(t,Name) and t.id=='DATA' for t in s.targets)]
    cells=[a for j in (3,4) for a in comb(range(1,18),j) if 1<=40-sum(a)<j]
    i=cells.index((5,7,9,17))
    assert len(cells)==len(data)==556 and i==382 and data[i]==544662
    x,X,y,Y,t,T,u,h=map(F,('.125','.127','.19','.198','.55','.56','.032','.002'))
    z,Z=t-X-Y,T-x-y
    assert (z,Z)==(F('.225'),F('.245'))
    for a,b,j in [(x,X,5),(y,Y,7),(z,Z,9),(1-T,1-t,17)]:
        assert j<=40*a<40*b<=j+1
    wall1=2*T-y+2*u+2*(X-x)
    wall2=2*T+3*Y+2*u+(X-x)+F(7,32)
    assert wall1==F('.998') and wall2==F('1.99875')
    assert X+Z+u-y<F(1,2)
    # Lower log(b/a) by the first term in its atanh expansion.
    Hlo=2*(X-x)/(X+x)*2*(Y-y)/(Y+y)*(T-t)/Z
    assert Hlo>F('.0000267')
    k=40**3*F(data[i],10**8)/F(150737111,150000000)*x*y*z
    assert k>F('1.8536')
    def elo(a):
        return sum(a**i/fac(i) for i in range(51))
    def ehi(a):
        return elo(a)+a**51/fac(51)/(1-a/52)
    # gamma > H_500-log(501) > .576.
    assert elo(sum(F(1,i) for i in range(1,501))-F('.576'))>501
    gap=2/(h*fac(16))
    assert 1/(h*elo(F('.576')))+gap<282
    assert gap*282<F('1e-6')
    assert elo(F('3.382'))*F('.034')>1
    R=F('3.382')-F('.576')+F('.034')
    tail=ehi(17*(1-t))*R**22/((1-T)*fac(22)*(1-R/23))
    assert tail<F('5e-8')
    cost=2*(282*gap+2*4*282*Z/(T-t)*tail)
    assert cost<F('.01') and 2*k*k-cost>F('6.8')
    def mass(r,j):
        # All positive odd compositions of r into j ordered terms.
        def terms(a,b):
            if not b:
                return F(int(a==0))
            return sum((terms(a-i,b-1)/i for i in range(1,a+1,2)),F(0))
        return F(2**(j-1)*r,fac(j))*terms(r,j)
    E=[3*mass(4,j)-2*mass(6,j) for j in (2,4,6)]
    assert E==[F(28,15),F(-4,3),F(-8,15)] and sum(E)==0
    cap=sum(c*(r-1)*j*mass(r,j) for r,c in ((4,3),(6,2)) for j in (2,4,6))
    assert cap==280
    odd=112+sum(132*F(j,2)**j/fac(j) for j in range(5,26,2))
    assert odd<52127
    assert 8*cap*odd/10**30<F('1.2e-22')
    print('DATA[382] = 544662; true-vs-K gap > 6.8 H^2; |parity W25 square| < 1.2e-22')

if __name__=='__main__':
    check(sys.argv[1] if len(sys.argv)>1 else Path(__file__).with_name('verify-odd-tail-zero-coupling.py'))
