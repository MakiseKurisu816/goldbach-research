# Reconstruct the exact small R76 compact subset from the pinned public gzip.
import pathlib,hashlib,gzip,json,sys
p=pathlib.Path(sys.argv[1]);z=p.read_bytes()
g=hashlib.sha256(z).hexdigest();assert g=='8ec0505b63b1a0f703bc5abada2f41bdebd73509c0630cae0efe5bcd12b861f8'
data=gzip.decompress(z);h=hashlib.sha256(data).hexdigest();assert h=='fda9d37e9f56a1c06d673ac2742d70b42ca9d508ac84181c9b5c32fd24cf713b'
d=json.loads(data);rows=[r for r in d['new']['rank6_chord'] if r['sorted_row_interval'][0]==15800]
assert {r['receipt']['j'] for r in rows}=={8,12,14,15} and len(rows)==4
q={'scope':d['scope'],'originalSha256':h,'originalGzipSha256':g,'new':rows}
b=(json.dumps(q,ensure_ascii=False,indent=2)+'\n').encode()
assert hashlib.sha256(b).hexdigest()=='356837dfb830d1df2976c2ef6c71a02c3d6f0e705aec1bdbde0e7d4036a45c77'
pathlib.Path('goldbach-r76-extracted-chord-audit.json').write_bytes(b)
