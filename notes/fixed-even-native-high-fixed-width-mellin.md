# The absolute shifted sieve removes the logarithmic Mellin bandwidth

**GPT and ZL.** Same prescribed even target, genuine $P,H$, compatible wheel, deterministic centering, and logarithmic sliding window as in the [finite-band reduction](fixed-even-native-high-sliding-mellin-band.md). The [split-front audit](fixed-even-high-split-front-conservative-audit.md) used cutoff $\ell^{-1}\log N$. Here it suffices to take $B/\ell$ for a sufficiently large **fixed** $B$; no logarithmically growing enlargement is necessary. This sharpens the frequency localization, not the still-open numerical upper inside that band.

## Absolute shifted pairs on the full carrier

Let $a_n=(P(n)-p(n))H(N-n)$ on compatible residues in the fixed central carrier $[\alpha N,\beta N]\subset (0,N)$, with $a_n=0$ otherwise. Write $g$ for the number of compatible classes, $D=Q/\phi(Q)$, $L=\log N$, $h=N^{.15732}$, $\ell=\log(1+h/N)$, and $\nu_0=g\log(\beta/\alpha)/\ell$. On this scale
$$
 M\asymp \frac{gN D^2}{QL^2},\qquad
 U_\star:=\frac{M^2Q}{\nu_0 h}\asymp \frac{gN}{Q}(D/L)^4 .
$$
The diagonal has $\sum |a_n|^2=O(M)$. For **every** nonzero $r\equiv0\bmod Q$ in the full central support difference, not merely for $|r|=O(h)$,
$$
 \sum_n |a_n a_{n+r}|=O(U_\star).
$$
To check the extension, use the [same literal linear-form sieve](fixed-even-equal-110-deterministic-prime-centered-shifts.md), now in intervals of length $O(N/Q)$ in the variable $k=(n-c)/Q$, for each compatible $c$. In the expansion of the absolute majorant, a term with $j$ genuine prime slots always retains both genuine high composite rows and has the prefactor $O((D/L)^{2-j})$. The $j+2$ requisite forms have no prime divisor through $N^\kappa$ for a sufficiently small fixed positive $\kappa$. Outside the wheel their root classes can collide only at prime divisors of $rN(N-r)(N+r)$. This is nonzero throughout the central difference range, and has $O(L)$ logarithmic size. The collision Euler product relative to distinct classes is $1+o(1)$ uniformly by the earlier small-prime reciprocal and large-prime logarithmic argument. This also handles the possible single omitted wheel prime. A fixed small positive sieve level in the longer progression gives $O((N/Q)(D/L)^{j+2})$ per class, with power-small aggregate remainder (the congruence error for a squarefree divisor has at most $4^{\omega(d)}$ root classes). Multiplying by the prefactor and summing $g$ classes proves the bound. In particular the proof neither excludes nor treats as independent any large-support shifts: only small-prime roughness is used for the absolute upper.

## Use the bound before applying Fourier decay

Set
$$
 F(\xi)=\sum_{c\bmod Q}\left|\sum_{n\equiv c(Q)}a_ne(\xi\log n)\right|^2 .
$$
A Gaussian majorant for $|\xi|\le 2R$ gives a matrix entry of magnitude $O(R(1+R|\log(n/m)|)^{-2})$. Throughout the fixed central carrier $|\log(n/m)|\gg |n-m|/N$. Split off the diagonal, then sum the absolute products by actual shift rather than bounding each frequency row by its full squared sequence norm. For every $R>0$ this yields
$$
 \int_{-2R}^{2R}F(\xi)\,d\xi
 \ll RM+ R U_\star\sum_{k\ne0}(1+R Q|k|/N)^{-2}
 \ll RM+ \frac{M^2}{\nu_0\ell}.
$$
The last series is at most twice its decreasing integral from zero, hence $O(N/(RQ))$ even for $R$ beyond $N/Q$. The change relative to the generic spacing estimate is the use of the **actual** shifted-product bound, retaining the two extra roughness factors.

Use the identical triangular-window weight $\ell\,\operatorname{sinc}^2(\pi\ell \xi)$. Its dyadic upper for $R<|\xi|\le2R$ is $O((\ell R^2)^{-1})$. Summing gives, with $B\ge1$,
$$
 0\le \mathcal E(N)-\mathcal E_{\le B/\ell}(N)
 \ll \frac{M}{B}+\frac{M^2}{B^2\nu_0}.
$$
In particular the tail is negligible for any $B(N)\to\infty$, however slowly. Also at $R=1/\ell$, the bound on the central band with weight at most $\ell$, together with the tail at $B=1$, proves the scale-correct but nonnumerical unconditional upper $\mathcal E(N)=O(M^2/\nu_0)$.

The current necessary normalized energy on a hypothetical no-pair target is at least $.000212281666172457842317-o(1)$. Choose a fixed $B$ large enough that the normalized $O(B^{-2})$ tail is smaller than half its gap above $.0002122$ (and $M=o(M^2/\nu_0)$). For that fixed $B$, a uniform upper $(.0002122+o(1))M^2/\nu_0$ **inside** $|\xi|\le B/\ell$ would exclude all sufficiently large no-pair targets. This shows existence of a fixed cutoff, not a computed value for it. The scale-correct big-O and the paid exterior give no numerical interior coefficient. No effective finite bridge or complete proof is obtained.
