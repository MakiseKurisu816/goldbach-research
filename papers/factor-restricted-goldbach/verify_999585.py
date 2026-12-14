#!/usr/bin/env python3
"""Independent outward final comparisons for the b=0.999585 variant.

Requires Python >=3.10 (standard library). Usage:
    python3 verify_999585.py Q148-R015-all-even-19996.zip
or pipe the original archive to stdin. No third-party code is executed.

Pinned data: https://github.com/Nero-17/goldbach-below-two/blob/42aa1e5976dce65dc63631490c0f67958089c104/supplements/Q148-R015-all-even-19996.zip
Paper: Guo, Li, Luo, Shen, Yan, arXiv:2612.04463v1, sections 4.1--4.2.
This checks the last numerical comparison, not the underlying analytic
estimates or the historical lower-sieve solves. Inputs used as stated:
their signed table of margins and volumes, auxiliary lower estimates and
directed charges on pp.35--36, the bridge and half-line input on p.39.
All assertions use integer/rational arithmetic. Decimal exp is correctly
rounded, then enlarged by one ulp after rounding its argument upward.
Binary floats are only for choosing valid levels or printing diagnostics.
"""
if not __debug__:
    raise RuntimeError("Do not disable assertions.")
from pathlib import Path
import io,zipfile,sys,hashlib,csv,math
from decimal import Decimal as D, getcontext
from fractions import Fraction as F
getcontext().prec=55
archive=Path(sys.argv[1]).read_bytes() if len(sys.argv)>1 else sys.stdin.buffer.read()
print("archive",hashlib.sha256(archive).hexdigest())
assert hashlib.sha256(archive).hexdigest()=='eeff20df0abf11501232830f40cbebf6b775f66ba3132c30967b196fbe662802'
data=zipfile.ZipFile(io.BytesIO(archive)).read('all-even-19996/inputs/square_refund.tsv')
print("data",hashlib.sha256(data).hexdigest())
assert hashlib.sha256(data).hexdigest()=='af14f7c692129b0e2a7be9b98c4bc7bfa02d7308d383845e683ba0e5cdf31be0'
def exp(x):
    return F((D(x.numerator)/D(x.denominator)).next_plus().exp().next_plus())
# Direct lower and upper enclosures of G*(Q) on 10^(-15) grid
n=1_500_000; one=10**15
sp=[0]*(n+1); low=sp.copy(); high=sp.copy();low[1]=high[1]=one
for p in range(2,math.isqrt(n)+1):
    if sp[p]:continue
    for k in range(p*p,n+1,p):
        if not sp[k]:sp[k]=p
for k in range(2,n+1):
    p=sp[k] or k; m=k//p
    if m%p:
        if p==2:low[k],high[k]=low[m],high[m]
        else:low[k],high[k]=2*low[m]//(p-2),-((-2*high[m])//(p-2))
for k in range(2,n+1):low[k]+=low[k-1];high[k]+=high[k-1]
print('G573000',low[573000]/one,'G1000',high[1000]/one)
assert low[573000]>9723*10**13 and high[1000]<35*one
# Transcribe given lower-budget inputs. Overlap refinements truncated DOWN.
extra=list(map(lambda s:list(map(F,s.split())),['58 5.3125 .004709','59 5.4375 .003489','60 5.5 .00102999','63 5.75 .00636971','64 5.8125 .00469849','65 5.875 .00367765','66 5.875 .00219088','67 6.0625 .00316164','68 6.125 .00120404','69 6.1875 .00052142','70 6.5 .0104152','73 6.75 .0055579']))
charges=[list(map(F,u.split())) for u in ['60 60.17 5.5 20.875 .8046823847','60.16 60.18 5.625 20.875 .8033902437','60.17 60.54 5.625 21 .8099131902','60.53 60.91 5.625 21.125 .8099877114','60.90 61 5.625 21.25 .8099379418','61 61.25 5.625 21.25 .8081722393']]
rows=list(csv.DictReader(io.StringIO(data.decode()),delimiter='\t'))
assert len(rows)==2019
rows.insert(0,dict(a='42.83',b='43',logz='4.0625',logy='0',margin='.008',volume='.1803',weight='quadratic'))
def budget(row):
    a,c,z,y,raw,v=map(F,[row[k] for k in ['a','b','logz','logy','margin','volume']])
    raw-=F(4,10**9);v-=F(1,10**9);m=raw
    for i,h,p in extra:
        if i<=a<c<=i+1 and z>=h:m=max(m,p)
    for i,j,h,w,p in charges:
        if i<=a<c<=j and (z,y)==(h,w):m=max(m,raw+F(row['half_upper'])-F(1,10**9)-p)
    if 70<=a<c<=72 and z>=F('6.5'):m=max(m,F('.0066773'))
    if a==310:m=max(m,F('.001581522'))
    elow=sum(z**j/math.factorial(j) for j in range(13))
    loss=1/(1-c/((elow-2)*z))
    assert v>0 and m>0 and loss>=1
    return a,c,z,v,m,loss,row['weight']=='quadratic'
# z in this script denotes log z in the paper.
# Eq. (20) plus the new length gain and the exceptional J, G bounds.
def major(a,c,v,m,loss,quad,b,repair=False):
    d=1/b-1
    K=exp(d*c/2)
    eps=F('.0026') if a<65 else F('.00004')
    t=a*b/(1+b)-F('4.606')
    assert t**2*exp(-t/2)/25<eps
    if quad:
        assert eps*(2*K*K+4*(K-1)+F('.001'))<F('.0065')
        J=4*(K/3-F('0.2'))+F('.0065')
        length=F('.338') if a<65 else F('.3334')
    else:
        assert eps*3*K<F('.011')
        J=K/3+F('.011')
        length=F('.256') if a<65 else F('.2501')
    J=min(F('2.51012'),2*(J+F('.012551'))/(1-F('9.211')/a))
    norm=m*(F(2,3) if quad else F(1,2))
    if b==F('.999585') and 68<=a<c<=F('68.125'):
        assert quad
        gain=sum(F(2,j*(j+2)*(j+3)) for j in range(1,9))
        assert F(1,3)-gain/c+4*(F('.00004')*(F(8,27)+F(1,12))+F(2,10**8))<F('.3295')
        length=F('.3295')
    # This floating estimate selects a level, but certifies nothing.
    def oldprice(j):
        y=float(a)*j/1000
        g=max(low[min(n,int(math.exp(min(15,y))))]/one,3*((y-.845)**2/8+.45*(y-.845)))
        return (float(length*d)+float(J)*math.exp(2*y-.5*float(a))/float(a))/g
    if repair:
        assert (a,c,v,m,quad)==(68,F('68.0625'),F('.115964508'),F('.0013316245'),True)
        theta=F('.195');loss=F(1);g=F('96.63');J=F('1.105')
        assert K<F('1.015')
        assert 1/exp(-theta*a)>573000 and exp(theta*c-F('6.375'))<1000
    else:
        theta=F(min((j for j in range(150,246) if j*a>7000),key=oldprice),1000)
        y=a*theta;g=max(F(low[min(n,int(1/exp(-min(y,F(15)))))],one),3*((y-F('.845'))**2/8+F('.45')*(y-F('.845'))))
    assert theta*a>7 and theta<=F('.245')
    cost=(loss*(length*d+F('1.000001')*J*exp((2*theta-F('.5'))*a)/a)/g+exp((theta-1)*a)+exp((theta*(2+d)-1)*a))/v
    ratio=cost*c/norm
    return ratio,(1-ratio)*a*v*norm/loss,theta
b0=F(2499,2500); b1=F('.999585')
orig=[];new=[];end=F('42.83');nc=0
for row in rows:
    a,c,z,v,m,loss,quad=budget(row)
    assert a==end and c>a
    end=c
    if a>=980:
        assert a==980
        break
    if a==68:assert z==F('6.375')
    nc+=1
    if a in (228,315):continue
    x=major(a,c,v,m,loss,quad,b0);y=major(a,c,v,m,loss,quad,b1,a==68)
    orig.append((x[0],a));new.append((y[0],y[1]/loss if a==68 else y[1],a,y[2]))
assert nc==1904 and len(new)==1902
assert max(r for r,a in orig if a!=68)<F('.973')
assert max(r for r,c,a,t in new)<F('.998710')
assert min(c for r,c,a,t in new)>F('.00000886')
print('base top:',[(float(x),float(a)) for x,a in sorted(orig,reverse=True)[:5]])
print('new top:',[list(map(float,w)) for w in sorted(new,reverse=True)[:5]])
print('new min:',min((float(c),float(a)) for r,c,a,t in new))
for a,price,floor in [(980,F('.2501'),F('.0108495622')),(4600,F('.501'),F('.0420627'))]:
    d=1/b1-1
    excluded=(price*d+F('1.000001')*F('2.51012')*exp(-F('.01')*a)/a)/(F('.372')*F('.65')*F('.245')**2)+a**2/F('.65')*(exp(-F('.755')*a)+exp((F('.245')*(2+d)-1)*a))
    assert floor-excluded>(F('.0036856') if a==980 else F('.0277316'))
    print('tail',a,float(floor-excluded))

def double(a,c,v,m,loss,quad,b):
    assert (a,c) in ((228,230),(315,320)) and not quad
    t=F('.14');k=F('.47');h=F('.0001');d=1/b-1
    assert 2*t*c<100<k*a and t*a>24
    assert 1/exp(-F(24))>3*5*7*11*13*17*19*23
    assert F('.21')+F('4.45')/a+1/a**2<1 and 3/k<7
    assert 12*c*c*exp(-k*a/2)/h<F('1e-7')
    assert h/b+d*c/2<F('.1') and exp(F('.1'))<2
    assert 2*F('1.25506')**2/k**2<15
    assert b/(1+b)-h/((1+b)*2*k*a)>F('.49') and F('.5')+h/(4*k*a)<F('.51')
    assert (1/(1+b)+F('.5'))/F('.49')**2<6
    main=loss*(1+F('1e-7'))**2*exp(3*h)*(1+1/(4*k*a))*(d+6*h/(2*k*a))/(F('1.5')*((t*a-F('.5'))/2+F('.45')))
    cc=98*exp(3*h/2)*(1+F('.03')*c/h)*c**3*exp(-(F('.5')-2*t)*a)
    small=F(15)/a*exp(-2*(1-k*(2+d))*a)+2*c*exp(-(1-t)*a)
    ratio=(main+cc+small)/(m*v)
    return ratio,(1-ratio)*a*v*m/(2*loss),t
count_double=0
for row in rows:
    if F(row['a']) not in (228,315):continue
    a,c,z,v,m,loss,quad=budget(row)
    count_double+=1
    x=double(a,c,v,m,loss,quad,b0);y=double(a,c,v,m,loss,quad,b1)
    assert y[0]<F('.43') and y[1]>F('1e-5')
    print('double',a,float(x[0]),float(y[0]),float(y[1]))
assert count_double==2
# Local denominator, log weight and analytic auxiliary constants.
assert 1/exp(-F('6.375'))>586
assert 11*F('6.375')>F('68.0625')
assert F(10*587*35,585*586)<F('.600')
assert exp(F('42.83'))<4*10**18
assert exp(-F('4.606'))<F('.01') and exp(-F('9.211')/2)<F('.01')
assert exp(-F(14))<F('1e-6')
assert sum(F(1,j) for j in range(1,9))<68
kk=F('1.015')
assert F('0.035')*(68-F('9.211'))>2
assert 4*kk*(F(2,3)+F(4,5)+F('.035')*(F(2,9)+F(4,25)+F(1,3)))+F('.001')<7
assert 2*(kk*(F(8,15)+F('.035')*F(64,225))+F('.00004')*7)+4*kk*F('.0001')*F('.012551')*2/(1-F('9.211')/68)<F('1.105')

print("PASS: 1904 final comparisons and both tails, conditional on the listed inputs.")

