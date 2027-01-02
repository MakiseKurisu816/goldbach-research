import json,pathlib,hashlib
P=pathlib.Path('r115-numeric')
sha=lambda p:hashlib.sha256(pathlib.Path(p).read_bytes()).hexdigest()
read=lambda p:json.loads(pathlib.Path(p).read_text())
j=read(P/'goldbach-r115-final-joined.json')
source_names=['goldbach-r56-independent-audit.json','goldbach-r59-correction-joined.json','goldbach-r64-joined.json','goldbach-r67-chord-audit.json','goldbach-r70-chord-audit.json','goldbach-r73-chord-audit.json','r100-compact-receipt-manifest.json','r103-compact-receipt-manifest.json','r106-numeric/goldbach-r106-final-joined.json','r109-numeric/goldbach-r109-final-joined.json','r112-numeric/goldbach-r112-final-joined.json','r106-numeric/r106-compact-receipt-manifest.json','r109-numeric/r109-compact-receipt-manifest.json','goldbach-r76-extracted-chord-audit.json','goldbach-r76-20800-extracted-chord-audit.json','goldbach-r79-20800-extracted-chord-audit.json','r112-numeric/r112-compact-receipt-manifest.json','goldbach-r55-odd-subfamily-split-driver.js','goldbach-r55-odd-subfamily-fast-source.js','goldbach-r61-merge-restored-shards.py','goldbach-r59-rank6-correction-selected-offset-worker.js','goldbach-r97-minslice-worker.js','goldbach-r97-minslice-original-pergap.js','goldbach-r94-minslice-original-replay.js','goldbach-r82-marksplit-window.js']
scripts=[P/s for s in ('audit_minslice115.py','audit_marks115.py','join_r115.py','compact_receipt115.py','extract_historical_chords115.py','audit_joint115.py','joint-moment115.js','JOINT-METHOD.md')]
rows={}
for k,rs in j['new'].items():
 rows[k]=[]
 for r in rs:
  c=r['receipt']
  row={t:c[t] for t in ('j','scope','sorted_row_interval','sortedRowInterval','offset','limit','n','rows','strict','strictExtra') if t in c}
  row.update({t:r[t] for t in ('path','sha256','predicate','input_sha256','support_sha256','prior_support_sha256','baseline_path','baseline_sha256','original_path','original_sha256','prior_path','prior_sha256','prior_chord_path','prior_chord_sha256','prior_chord_support_sha256','prior_chord_support_count','incrementalLowerIncrease','incrementalUpperDecrease','extraLowerIncrease','extraUpperDecrease') if t in r})
  rows[k].append(row)
 assert [sum(int(z[t]) for z in rows[k]) for t in ('incrementalLowerIncrease','incrementalUpperDecrease')]==list(map(int,j['totalNew'][k]))
out={k:v for k,v in j.items() if k!='new'}
out.update({'publicPinnedRef':'40894fc355f98217223b4dd087d009faffc40369','sourceSHA256':{s:sha(s) for s in source_names},'scriptSHA256':{str(s):sha(s) for s in scripts},'inputRecoveryCheckpointSHA256':['37d090c848cb7296b5bc9eaa6b3c805d270bcee1acdaee8a190ffaa5922e62b6','4ffb01fc8cc75f9491f8bb918929766bbad4fa28a1c38af84df725ee19ac23b0'],'full_join_sha256':sha(P/'goldbach-r115-final-joined.json'),'full_gzip_sha256':sha(P/'goldbach-r115-final-joined.json.gz'),'receipts':rows})
(P/'r115-compact-receipt-manifest.json').write_text(json.dumps(out,indent=2)+'\n')
print(sha(P/'r115-compact-receipt-manifest.json'),(P/'r115-compact-receipt-manifest.json').stat().st_size)
