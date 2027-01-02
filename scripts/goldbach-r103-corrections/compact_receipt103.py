import json,pathlib,hashlib
P=pathlib.Path('r103-numeric')
sha=lambda p: hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
read=lambda p: json.loads(pathlib.Path(p).read_text())
base='r100-numeric/goldbach-r100-final-joined.json'
joined=P/'goldbach-r103-final-joined.json'; j=read(joined)
assert j['r100sha256']==sha(base)
h={p:sha(p) for p in ('goldbach-r56-independent-audit.json','goldbach-r59-correction-joined.json','goldbach-r64-joined.json','goldbach-r94-exact-cubic-frozen-paths.json',*[f'goldbach-r{i}-final-joined.json' for i in (67,70,73,76,79,82,85,91,94,97)],base)}
s={p:sha(p) for p in ('goldbach-r59-rank6-correction-selected-offset-worker.js','goldbach-r97-minslice-worker.js','goldbach-r97-minslice-original-pergap.js','goldbach-r94-minslice-original-replay.js','goldbach-r82-marksplit-window.js','goldbach-r94-mark-three-offset.js','goldbach-r79-rank6-exact-cubic-chord-worker.js',*[str(P/x) for x in ['audit_minslice103.py','audit_minslice103b.py','audit_marks103.py','audit_marks103_direct.py','audit_cubic103.py','join_r103.py','compact_receipt103.py']])}
rows={}
for k,rs in j['new'].items():
 rows[k]=[]
 for r in rs:
  c=r['receipt']; names=('j','scope','sorted_row_interval','sortedRowInterval','offset','limit','n','rows','strict')
  row={k:c[k] for k in names if k in c}
  row.update({key:r[key] for key in ('path','sha256','predicate','input_sha256','support_sha256','prior_support_sha256','support_hash','kind','verification','baseline_path','baseline_sha256','original_path','original_sha256','prior_path','prior_sha256','old_path','old_sha256','prior_chord_path','prior_chord_sha256','prior_chord_support_sha256','prior_chord_support_count','incrementalLowerIncrease','incrementalUpperDecrease') if key in r})
  rows[k].append(row)
 o=rows[k]
 assert [sum(int(r[n]) for r in o) for n in ('incrementalLowerIncrease','incrementalUpperDecrease')]==list(map(int,j['totalNew'][k]))
out={k:j[k] for k in ('scope','scale','r100sha256','baseSelected','auditSha256','directAudit','totalNew','selected')}
out.update({'prior_input_sha256':h,'scripts_sha256':s,'full_join_sha256':sha(joined),'full_gzip_sha256':sha(str(joined)+'.gz'),'cubic_frozen_paths_sha256':sha(P/'exactcubic-frozen-paths.json'),'receipts':rows})
(P/'r103-compact-receipt-manifest.json').write_text(json.dumps(out,indent=2)+'\n')
print(P/'r103-compact-receipt-manifest.json',sha(P/'r103-compact-receipt-manifest.json'))
