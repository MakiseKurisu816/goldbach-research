# Reconstruct exact historical compact [25800,30800) excerpts from pinned public gzip files.
import pathlib,hashlib,gzip,json,sys
n=int(sys.argv[1]);p=pathlib.Path(sys.argv[2])
pins={79:('62e49ddea97941a411aaa5bb778c42c801c16caeb845b72aabd109df6e4edfb0','35b1fa5d4fb31431791c080ea0216da63a3846a3d8545e727af2b449bc48b5ac','60f2c513e11e32045e317f97773dc54fb0d3cc388a0cd0cb06e09ff694648dbb',{0,1,2,3,4,5,6,7,11}),82:('31367559d1cd6d76ef8154eda17a7a0ca2922ea64bd68f0944c709611b71ac9e','6396733bacc7656a34f4483c8b66c34ff4030a9bc03da631a5c0e8cb87471965','5ae0904a8cee6baf9437f75eba507101b99da95672f11d239acb06c888eecccd',{8,9,10,12,13,14,15})}
gh,h,oh,js=pins[n];z=p.read_bytes();assert hashlib.sha256(z).hexdigest()==gh
data=gzip.decompress(z);assert hashlib.sha256(data).hexdigest()==h
d=json.loads(data);rows=[r for r in d['new']['rank6_chord'] if r['sorted_row_interval']==[25800,30800]]
assert {r['receipt']['j'] for r in rows}==js and len(rows)==len(js)
q={'scope':d['scope'],'originalSha256':h,'originalGzipSha256':gh,'new':rows}
b=(json.dumps(q,ensure_ascii=False,indent=2)+'\n').encode();assert hashlib.sha256(b).hexdigest()==oh
pathlib.Path(f'goldbach-r{n}-25800-extracted-chord-audit.json').write_bytes(b)
