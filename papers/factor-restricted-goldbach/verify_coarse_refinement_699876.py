"""Directed replay of two complete lower-count price splits (checkpoint 58).
Usage: python verify_coarse_refinement_699876.py /path/to/sieve-170.zip
Keep verify_reweighted_699970.py alongside this script for coefficient verification.
"""
from fractions import Fraction as F
from pathlib import Path
import ast, hashlib, io, json, sys, zipfile

assert len(sys.argv) == 2
blob = Path(sys.argv[1]).read_bytes()
assert hashlib.sha256(blob).hexdigest() == "e5a6d3b6f9d3e56e62578b1941c9f7883835d75eb446662956205fea27000f25"
arc = zipfile.ZipFile(io.BytesIO(blob))
def rowfile(name):
    return json.loads(arc.read(f"work/below170/weights/{name}.json"))
prices = {tuple(k): F(v) for k, _, v in rowfile("advance-actual-seed")["weights"]}
for row in rowfile("proof-1700")["rows"]:
    prices[(1, *row["marks"])] = F(row["after"])

def literal_vector(node):
    if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add):
        return literal_vector(node.left) + literal_vector(node.right)
    if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Mult):
        return ast.literal_eval(node.left) * ast.literal_eval(node.right)
    return ast.literal_eval(node)
root = ast.parse(Path(__file__).with_name("verify_reweighted_699970.py").read_text())
coef = next(literal_vector(s.value) for s in root.body if isinstance(s, ast.Assign)
            and any(isinstance(t, ast.Name) and t.id=="coef" for t in s.targets))
assert hashlib.sha256(",".join(map(str,coef)).encode()).hexdigest()=="1358cbefd23bcca1e747cb7eed7a097a224d08ee8cc2e9c702cd98fb1eca4655"
par=(0,0,0,1,1,2,2,3,4,5,6,7,8,9,10,11)
D = 1108800
credit = fee = F(0)
for n,i,j,k in [(181,100,101,3161902),(182,101,101,6112800)]:
    assert list(prices)[n] == (1,i,j) and coef[n]==k
    fine = [prices[(1,a,b)] for a in range(len(par)) for b in range(a,len(par))
            if (100+par[a],100+par[b])==(i,j)]
    assert len(fine)==(6 if i!=j else 3) and min(fine)>0
    credit += F(k,18*D)*(sum(fine)-prices[(1,i,j)])
    fee += F(k,18*D)*(len(fine)-1)*F("3e-7")
assert credit==F(16698202431224093,71280000000000000000)
assert fee==F(2803511,110880)*F("3e-7")/18
base=F(".0002920740")+F(11451514904176687,16632000000000000000)
for b, floor_digits in [(F(".699876"),94824466740),(F(".699875"),-2358023000)]:
    z=(F(".70")-b)/(F(".70")+b)
    log_hi=2*(z+z**3/(3*(1-z*z)))
    margin=base+credit-fee-4*log_hi/F(".5881")
    assert margin*10**16//1 == floor_digits
    print(b, "directed margin floor", floor_digits, "/10^16")
assert F(94824466740,10**16)>F("9.48e-6")
