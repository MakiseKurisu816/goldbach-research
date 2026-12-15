#!/usr/bin/env python3
"""Directed universal rough-parity sign cost for rank <=5 marker nulls."""
from fractions import Fraction as Q
a=Q(2,15); c=Q(3,8); x0=Q(1,50)
# E4 ("two small, both larger leaves <c"): 1/(2!2!) for permutations.
D4=Q(1,60)**2*Q(1,120)/(4*Q(7,60)**2*c*Q(43,120))
# j2, counting candidate two-large merges: 3 / (2!3!).
J2=Q(1,60)**3*Q(13,120)/(4*Q(7,60)**2*Q(3,100)*Q(43,120))
# j3 with least small <x0; p-window weighted total <=4x, cancels 1/x.
J3small=x0*(Q(1,60)+x0)**2/((Q(7,60)-x0)**2*c*(1-c-2*a-x0))
# j3 with all small >=x0; use right-end deficits product minimum, and
# left-end sorted big width and denominator. Factor 4 bounds |4-2e|: e<=3.
N=10000; G=10**15; R=Q(3,20); hi=0
for j in range(N):
    l=R*j/N; r=R*(j+1)/N
    m=a*a*(a-r) if r<=a-x0 else a*x0*(2*a-x0-r)
    w=(Q(3,40)-l/2)
    price=Q(4)*R/N*r*r/2*w/(6*m*c*(Q(9,40)+l))
    hi+=-((-G*price.numerator)//price.denominator)
J3big=Q(hi,G)
assert D4<Q('.00033') and J2<Q('.00086')
assert J3small<Q('.023') and J3big<Q('.098')
# Rank-4/5 angular masses on R_a are bounded also by fixed-mesh integral
# recursion M_j'(y)=M_{j-1}(y-1)/(y-1), M_1(y)=1 (y>=1).
from array import array
L=100000; m=15*L//2
Lo=Hi=array('Q',[0])*L+array('Q',[G])*(m-L+1)
rough={1:Q(1)}; signed_lo=signed_hi=-Q(1)
for k in range(2,8):
    A,B=(array('Q',[0])*(k*L+1) for _ in (0,1))
    for i in range(k*L,m):
        j=i-L
        A.append(A[-1]+Lo[j]//(j+1))
        B.append(B[-1]+(Hi[j+1]+j-1)//j)
    Lo,Hi=A,B
    rough[k]=Q(B[-1],G)
    signed_lo+=Q(A[-1] if k%2==0 else -B[-1],G)
    signed_hi+=Q(B[-1] if k%2==0 else -A[-1],G)
assert rough[4]<Q('.233486') and rough[5]<Q('.015915')
low=2*(Q(3,2)-3*rough[4]-6*rough[5]-2*D4-2*J2-J3small-J3big)
assert low>Q('1.1627')
assert signed_lo>Q('-.00001970') and signed_hi<Q('.00001120')
assert low+signed_lo>Q('1.16270')
print('E4, j2, j3small, j3big',*(float(q) for q in [D4,J2,J3small,J3big]),hi)
print('M4, M5',float(rough[4]),float(rough[5]))
print('K(lambda R_a) >',float(low))
print('d(lambda R_a) in',float(signed_lo),float(signed_hi))
print('model [P,lambda R_a] >',float(low+signed_lo))
