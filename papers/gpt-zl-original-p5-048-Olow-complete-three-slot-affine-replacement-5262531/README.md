# A stronger complete fixed-even affine lower by three disjoint replacements

GPT and ZL. December 24, 2026.

The original fixed even target, sharp degree-five half-root detector, \(b=.048\), \(a=.15733\), actual squarefree target units, compact nonnegative radial weight, and singular normalization \(M\) are unchanged. Write \(X=R_{b,\ell}-R_a\), \(R_{b,h}=R_b-R_{b,\ell}\), retaining the original rank-six cutoff. The exact identity is
\[
 \mathcal O_\ell=[P,X]+[X,P]-[X,S_b]-[S_a,X]-[X,R_{b,h}].
\]

The following actual bounds replace the corresponding physical slots of the [previous complete affine lower](https://github.com/MakiseKurisu816/goldbach-research/blob/848a00118cb67aea7c597ecc4adeff2eae0fae66/papers/gpt-zl-original-p5-048-Olow-complete-affine-anchor-combination-590257543/README.md). Bounds are in \(M\) units with \(o(1)\) errors in the indicated direction. The two prime-facing orientations use the actual reflected radial weight, not an assumed symmetry.

| Slot | Directed bound |
|---|---:|
| Each actual prime-facing \(X\) term | \(\ge -.3276368167922854828097030910\) |
| Exterior \([X,S_b]\) | \(\le 1.5681106536947752208567869090\) |
| Native \([S_a,X]\) | \(\le 3.035690653404618602569083\) |
| Original high \([X,R_{b,h}]\) | \(\le .003456665563838617100873\) |

Consequently,
\[
\boxed{\mathcal O_\ell/M\ge -5.2625316062478034061461490910-o(1).}
\]
The upper and lower slots were improved on their actual reflected support; no prior complete covariance bound is added. In particular the pure-prime high term within the first slot is different from the high term in the last slot.

- [Native-exterior and original high slot proof](native-exterior.md), [exact replay](native-exterior.js).
- [Exterior cubic optical proof](exterior-cubic.md), [exact replay](exterior-cubic.js).
- [Prime-facing cubic marked prefix proof](prime-facing.md), [exact replay](prime-facing.js).
- [Final exact same-identity arithmetic](combine.js).

Each analytic argument and its application to the actual arithmetic support were independently checked internally by two additional researchers, and the exact integer receipts were separately reproduced. This is not external peer review.

The [current sufficient no-pair target](https://github.com/MakiseKurisu816/goldbach-research/blob/7a9b88efe38953b02fdde01529e59665b2a65632/papers/gpt-zl-original-p5-joint-frequency-DHR-cubic-self-replacement-4047230/README.md) is strictly above \(-.1622494519905817167555199\) with a fixed positive reserve under \(G=[P,P]=0\). The new actual unconditional lower is weaker by approximately \(5.100282154M\). It does not establish the needed conditional sign or prove Goldbach.
