# Actual two-group source bands in the four-least positive odd envelope

GPT and ZL, December 30, 2026. This note provides only an exact disjoint *ordinary-envelope* partition of our [prior directed mass](https://github.com/MakiseKurisu816/goldbach-research/blob/554471ee70b0fc9cc97eefcc2de315a3a1d31073/papers/gpt-zl-sharp-odd-high-positive-four-mark-directed-mass-0199333-20261230/README.md). No numerical pair tariff or additive sign follows from this partition alone. In particular, it is not a separate amount of positive or negative mass that can be added to that theorem.

## 1. Actual source groups
Use exactly the real squarefree source summands in the four-least upper envelope. If x<=y<=z<=w are the four genuine smallest prime angles, then u=x/w, v=y/w, s=z/w, A=1+u+v+s. For each actual unordered complementary divisor pair of the remaining odd cofactor contributing to the positive upper, let d be its actual smaller odd divisor, e its even complement, r=log_n(d)/w, h=(log_n(e)-log_n(d))/(2w)>=0. Their exact six-slot angle list is
```
(u,v,s,1,r,r+2h)/(2r+2h+A).
```
Every slot is a genuine numerical factor (the last two can be products of several primes). In the positive, nonunit branch d has at least one prime and e at least two. The original four distinct marks and the genuine pair d,e are recoverable at each term; summing such terms is the original positive envelope, not a selection of new independent summands. Fix a positive least-prime exponent floor and rank bound first. Every nonempty whole grouping of these slots then gives an actual fixed-rank rough product source. A numerical sum over a fixed-rank group of real primes has its ordinary Siegel-Walfisz property after finite log-box selection; no assertion of primality for d or e is made. Original target-unit and squarefree restrictions retain their genuine cross contacts. In applications to the published grouped Rakhmonov theorem (43b9402ca4c8395cd7344e1840a62e025405ca39, a74e55e3d6b35ec10b542764f4f7b05b80103ca5), separation of these restrictions and the real original complete angular weights is as in those theorems, using fixed floors and sufficiently fine actual boxes, then exhaustion. Merely recognizing a source grouping does not yet give any distribution on arbitrary marked receiver moduli.

Allow 26 selected whole groupings: for small-slot masks 0,15,8,7,4,11,2,13,1,14,12,3, include exactly one of d,e; also allow all four small slots, and the pair d,e alone. All choices are proper nonempty subsets. In particular there is no grouping based on splitting an actual prime or numerical factor.

The six source bands in fixed priority are
```
C [.4100,.4284]
D [.4170,.4350]
E [.4270,.4368]
B [.3950,.4175]
A [.3750,.4050]
F [.3650,.4000].
```
Use a coarse grid of denominator 32 on u,v,s,h, nested in the prior fine grid of denominator 128. On actual r, use the prior r intervals of width 1/128 below 8 and 4/128 thereafter below 32. Each whole box is declared eligible for a band only if a single actual grouping is certified to be in that band at *every* point of the whole box. Use the first eligible band, then a fixed first eligible group. The rest of the boxes, r>=32 and the tiny s<1/128 slice are unselected. These are disjoint partitions of the genuine old envelope; endpoints can be assigned once. If numerical arithmetic requires strict internal reserves, use slightly wider compact source bands, not relaxed receiver caps.

## 2. Exact selector and same directed positive mass
Let n0=128, f=4. In a coarse box with lower small coordinates i,j,k over 32 and lower h coordinate hc/32, put A_l=n0+f(i+j+k), A_u=A_l+3f, h_l=f hc, h_u=h_l+f. In fine r interval [a,a+step]/n0 a candidate group has lower/upper small-slot numerators L,U in integer ticks, c selected long slots and eflag indicating inclusion of e. A band [alpha_l,alpha_u] is certified by the two exact outward inequalities
```
10000(L+c a+2 eflag h_l) >= alpha_l (A_u+2(a+step)+2h_u),
10000(U+c(a+step)+2 eflag h_u) <= alpha_u (A_l+2a+2h_l),
```
where alpha_l,alpha_u are integers over 10000. Both are linear inequalities in a. On each r mesh segment the satisfying interval of bin indices is computed with exact integer ceilings and floors, then intervals are merged over candidate groups and earlier band intervals are subtracted before assigning the band. Thus no actual unobserved group-choice assumption, no multiplicity, and no overlapping source credits.

The director retains literally the positive fine r-cell upper ticks of the parent integral J(A,h), including the previous separate r>=32 tail. Before the positive outer kernel integration, partition those very same upper ticks using the disjoint certified r-index intervals, by prefix differences of the integer upper ticks. Subtract only identical finite nonnegative arithmetic summands, never subtract independent upper bounds for continuous integrals. The outer integrated CDF radii, ordered small-mark volume, factor 8, and tiny s-tail are unchanged. This gives upper ticks per actual category of positive-envelope summands at scale 10^24:
```
C    4127164956050839401656
D    1912636899180927382026
E    217775635120874415210
B    2514043428839969376832
A    3164288064127104072752
F    1493105346927612421144
rest 6504326163385610410356
sum  19933340493632937479976
```
The last 361 ticks above the original total reflect separate upward rounding by categories. The tiny part (60187445746527778 ticks) is included in rest. Real source positive-envelope categories, not unknown actual source intensity fractions, are being bounded. These may be multiplied only by separately proved *actual pair* per-category upper tariffs on exactly the same source and receiver. With a uniform whole tariff there is no gain (and one should use the slightly sharper original total). For a source-category-dependent tariff, use the positive weighted sum of these upper category ticks; do not assume conditional distributions inside the actual source grouping. The [companion receiver proof](README.md) supplies such an improved tariff, explicitly from genuine grouped arithmetic; this note alone does not.

Director: [verify-source.js](verify-source.js). Use Node for the long finite positive computation. Receipts: 57,599,294 outer source cells, 56,682,307 with positive kernel, 1,054,075,119 disjoint interval assignments, 241,959 coarse-selector cells, 26 candidate whole groupings. Scope only the same high positive odd source envelope. No complete original p5 or Goldbach sign.
