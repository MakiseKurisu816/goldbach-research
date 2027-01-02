import pathlib,json,itertools,math
from fractions import Fraction
D=pathlib.Path('r100-numeric');n=5;S=10000;den=math.factorial(n)**2*60*S**n
def direct(E,g,v):
 result=0
 for r in range(1,n+1):
  a=0
  for z in itertools.product(E,repeat=r):
   tot=sum(t[0] for t in z);c=math.prod(t[1] for t in z)
   a+=c*(max(0,S-(n+1-r)*g-tot)**n-max(0,S-(n+1-r)*v-tot)**n)
  result-=math.comb(n,r)*(60//(n+1-r))*a
 return Fraction(result,den)
def clip(E,left,right):
 z=[]
 for i in range(0,len(E),2):
  l,u=max(left,E[i][0]),min(right,E[i+1][0])
  if l<u:z.extend([[l,-1],[u,1]])
 return z
count=0
for p in sorted(D.glob('markthree6-o300-n200-r100-s*.json')):
 a=json.load(open(p))
 for r in [a['selected'][0],a['selected'][-1]] if a['rows'] else []:
  E,g,v=r['E'],r['g'],r['v'];last=E[-1][0];prev=direct(E,g,v)
  for z in r['layers']:
   part=direct(clip(E,z['right'],last),g,v);m=z['moment'];t=z['tail'];assert part==Fraction(int(t[2]),int(t[3]));assert prev-part==Fraction(int(m[2]),int(m[3]));prev=part;count+=1
for p in sorted(D.glob('marksplit6-o4000-n800-r100-s*.json')):
 a=json.load(open(p))
 for r in [a['selected'][0],a['selected'][-1]] if a['rows'] else []:
  E,g,v=r['E'],r['g'],r['v'];full=direct(E,g,v);high=direct(r['hi'],g,v)
  assert full==Fraction(int(r['fullMoment'][2]),int(r['fullMoment'][3]))
  assert high==Fraction(int(r['highMoment'][2]),int(r['highMoment'][3]))
  assert full-high==Fraction(int(r['lowMoment'][2]),int(r['lowMoment'][3]));count+=2
print(json.dumps({'checked_exact_layer_volumes':count,'method':'direct inclusion-exclusion endpoint tuples vs cumulative DP'},separators=(',',':')))
