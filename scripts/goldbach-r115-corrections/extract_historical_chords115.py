# Reconstruct exact historical compact [20800,25800) excerpts from pinned public gzip files.
import pathlib,hashlib,gzip,json,sys
n=int(sys.argv[1]);p=pathlib.Path(sys.argv[2])
pins={76:('8ec0505b63b1a0f703bc5abada2f41bdebd73509c0630cae0efe5bcd12b861f8','fda9d37e9f56a1c06d673ac2742d70b42ca9d508ac84181c9b5c32fd24cf713b','916c5ec26a933e2daf1b106218cae70fc7c53f3701560246cfb0b5ec0d549cf8',{0,1,2,3,4,5,6,7,9}),79:('62e49ddea97941a411aaa5bb778c42c801c16caeb845b72aabd109df6e4edfb0','35b1fa5d4fb31431791c080ea0216da63a3846a3d8545e727af2b449bc48b5ac','0b074e7af1649444af7bd591dd317a6428950b396f5f8384b07e712964ee6b0c',{8,10,11,12,13,14,15})}
gh,h,oh,js=pins[n];z=p.read_bytes();assert hashlib.sha256(z).hexdigest()==gh
data=gzip.decompress(z);assert hashlib.sha256(data).hexdigest()==h
d=json.loads(data);rows=[r for r in d['new']['rank6_chord'] if r['sorted_row_interval']==[20800,25800]]
assert {r['receipt']['j'] for r in rows}==js and len(rows)==len(js)
q={'scope':d['scope'],'originalSha256':h,'originalGzipSha256':gh,'new':rows}
b=(json.dumps(q,ensure_ascii=False,indent=2)+'\n').encode();assert hashlib.sha256(b).hexdigest()==oh
pathlib.Path(f'goldbach-r{n}-20800-extracted-chord-audit.json').write_bytes(b)
