import re,json,hashlib,pathlib
p=pathlib.Path('goldbach-r79-rank6-exact-cubic-chord-worker.js');s=p.read_text()
p0=pathlib.Path('goldbach-r59-rank6-correction-selected-offset-worker.js');old=p0.read_text()
pat=r',score=("(?:[^"\\]|\\.)*"),chord='
f=lambda x:json.loads(re.search(pat,x)[1]).split('return rank6UniformScore(E,g,v,S);')[0].split('const [jn,jd]=rank6UniformScore(E,g,v,S)')[0]
assert f(s)==f(old)
p2=pathlib.Path('goldbach-r73-rank6-second-moment-chord-worker.js');two=p2.read_text()
s1=re.sub(pat,',score="SCORE",chord=',s);s2=re.sub(pat,',score="SCORE",chord=',two);assert s1==s2
# Also match the exact pointwise audit wrapper with the published exact and second-moment scorers verbatim.
audit=pathlib.Path('goldbach-r79-rank6-exact-cubic-pointwise-audit.js').read_text()
sa=json.loads(re.search(pat,audit)[1])
for source in [s,two]:
 literal=re.search(pat,source)[1]
 assert literal in sa
assert re.sub(pat,',score="SCORE",chord=',audit)==s2
print(json.dumps({'r59_exact_native_formula_identical':True,'r73_interval_pipeline_identical':True,'pointwise_audit_asserts_both_scorers':True,'sha256':{str(q):hashlib.sha256(q.read_bytes()).hexdigest() for q in [p,p0,p2,pathlib.Path('goldbach-r79-rank6-exact-cubic-pointwise-audit.js')]}},separators=(',',':')))
