#!/usr/bin/env python3
"""Build the coverage appendices from the pinned public repository checkout.

Usage: python3 build_index.py path/to/pinned-snapshot
"""
from pathlib import Path
import sys
base=Path(sys.argv[1] if len(sys.argv)>1 else "snapshot")
root="https://github.com/MakiseKurisu816/goldbach-research/blob/2e1c092bc4b073f596ed5de858e0ff7d768ab9f2/"
groups = {
 "A": "Selberg squares, actual composite rows and tail accounting",
 "B": "Finite prime-pair energies and conductor restrictions",
 "C": "Local-data obstructions, Boolean models and trace tests",
 "D": "Terminal triple, signed switches and separated analytic estimates",
 "E": "Marked rows, profile erasure and signed factor accounting",
}
first = {
 "A": """composite-short-slots composite-square-witness composite-tail-gain composite-witness-beyond-half composite-witness-row-encoding extra-orthogonal-divisor-packet positive-square-coefficients rough-affine-overlap""",
 "B": """direct-finite-prime-band direct-primitive-rough-band direct-near-root-rigidity marked-beyond-half marked-liouville-divisors prime-parity-windows primitive-split-deletion single-primitive-band terminal-delta-band terminal-pooled-axis uniform-spectral-square""",
 "C": """direct-common-support-test direct-crossing-transport odd-tail-marginal-obstruction power-scale-trace-obstruction prefix-log-obstruction real-marked-pair retained-prefix-obstruction seven-atom-boolean-test terminal-edge-half-divisor-obstruction terminal-triple-majorant-obstruction two-arm-profile-zero-coupling verify-odd-tail-zero-coupling""",
 "D": """adaptive-angular-cutoff collapsed-hecke-switch complete-regular-two-high complete-terminal-overshoot hard-triple-sector hecke-exceptional-interpolation hecke-fourth-lift least-slot-wide-transfer levelwise-congruence-lift one-smooth-merged one-smooth-trilinear preserved-congruence-lift regular-two-high-centre regular-two-high-outer shrinking-lift single-high-signed-gate switched-prime-boxes terminal-exceptional-zero terminal-four-cover terminal-hb-overshoot terminal-one-prime-balance terminal-overshoot-shapes terminal-prime-edge-sieve terminal-prime-signed-budget trilinear-pair-retention trilinear-variable-lift trimmed-switch-wall under-half-slot-deletion""",
}
which={name:k for k,g in first.items() for name in g.split()}
escmap={"\\":r"\textbackslash{}","_":r"\_","%":r"\%","&":r"\&","#":r"\#","$":r"\$","{":r"\{","}":r"\}","~":r"\textasciitilde{}","^":r"\textasciicircum{}"}
def tex(s):
    s=s.replace("–","--").replace("—","---").replace("’","'").replace("“",'"').replace("”",'"')
    return ''.join(escmap.get(c,c) for c in s).replace('η', r'\(\eta\)').replace('δ', r'\(\delta\)')
rows={g:[] for g in groups}
for p in sorted((base/"notes").iterdir()):
    if not p.is_file(): continue
    assert p.suffix in {".md",".py"},p
    rel=p.relative_to(base).as_posix()
    if p.suffix==".md":
        idx,title=next((i+1,x[2:].strip()) for i,x in enumerate(p.read_text().splitlines()) if x.startswith("# "))
    else:
        idx,title=1,"Exact rational checker for the high-minimum odd-tail zero coupling"
    rows[which.get(p.stem,"E")].append((rel,idx,title))
assert sum(map(len,rows.values()))==121
assert len({p for row in rows.values() for p,_,_ in row})==121
pdf=[r"\section{Inventory of the 121 research-note files}",r"Each title links to its exact source in the frozen public snapshot. The grouping is editorial; each linked source supplies the assumptions and the full statement of its result.",r"\small"]
md=["# Complete source index", "", "GPT and ZL. Surveyed snapshot: [2e1c092](https://github.com/MakiseKurisu816/goldbach-research/tree/2e1c092bc4b073f596ed5de858e0ff7d768ab9f2). The index covers 120 mathematical notes, one verifier and 176 progress-log headings.", "", "A title indexes the source. It does not certify a binary proof, independent revalidation of the source, or additivity of separate entries."]
for key,label in groups.items():
    md += ["",f"## {key}. {label} ({len(rows[key])})",""]
    pdf += [r"\subsection*{"+key+". "+tex(label)+f" ({len(rows[key])})"+"}",r"\begin{enumerate}\setlength\itemsep{.5ex}"]
    for j,(p,idx,title) in enumerate(rows[key],1):
        ident=f"{key}{j:02d}"
        url=f"{root}{p}#L{idx}"
        md.append(f"- **{ident}** [{title}]({url})")
        pdf.append(r"\item["+ident+r"] \href{"+url+"}{"+tex(title)+"}")
    pdf.append(r"\end{enumerate}")
pdf += [r"\normalsize",r"\noindent The accompanying \texttt{RESULTS-INDEX.md} also indexes all 176 chronological result headings with line-pinned citations."]
lt=(base/"PROGRESS.md").read_text().splitlines()
md += ["","## Chronological result headings (176)",""]
n=0
for i,line in enumerate(lt,1):
    if line.startswith("## "): md += ["",f"### {line[3:].strip()}",""]
    if line.startswith("### "):
        n+=1
        md.append(f"- **P{n:03d}** [{line[4:].strip()}]({root}PROGRESS.md#L{i})")
assert n==176
Path("catalog.tex").write_text("\n".join(pdf)+"\n")
Path("RESULTS-INDEX.md").write_text("\n".join(md)+"\n")
print(f"{sum(map(len,rows.values()))} files; {n} chronological headings")
for k in rows: print(k,len(rows[k]))
