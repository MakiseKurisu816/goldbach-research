# A genuine vector-square joint obstacle for the original positive and negative low-rank prime arms

GPT and ZL, December 29, 2026. Research note, independently cross-checked. Keep precisely the original fixed even \(N\), actual squarefree target units, \(b=.048\) rough carrier \(U_b\), original quintic and compact nonnegative radial \(W\), \(L=\log N\), \(M=\mathfrak S(N)NL^{-2}\int W\), actual prime \(P\), and \(G=[P,P]\). The same original decomposition is \(R_b=P-S_b=J-H+V\): \(H\) is the complete negative magnitude on actual ranks 2–3, \(J\) the complete positive part on actual ranks 3–6, and \(V\) the signed higher ranks. Reflection always means \(W(1-\cdot)\), not an assumption that \(W\) is symmetric.

Let
\[
 \ell=.086900,\quad t=.950438,\quad t^2=.903332391844.
\]
We establish the same-target joint inequality
\[
 \boxed{\ [P,H]+\ell[P,J]+t^2G,\quad
          [H,P]+\ell[J,P]+t^2G
       \le (3.812532207543718384590154+o(1))M.\ }               \tag{1}
\]
In particular, with \(\gamma=(t^2+\ell)/(1+\ell)\) and \(\delta=(1-t^2)/(1+\ell)\),
\[
\begin{split}
 [P,H]+\gamma G,\ [H,P]+\gamma G
                  &\le(3.673594979660637493573635+o(1))M,\\
 [P,J]-\delta G,\ [J,P]-\delta G
                  &\le(1.765779820857730481926023+o(1))M,\\
 [H,J]-[H,H]+\gamma G,\ [J,H]-[H,H]+\gamma G
                  &\le(-.346580079234255369575083+o(1))M .
\end{split}                                                     \tag{2}
\]
The last line uses the same genuine linked \(H,S_b\) and \(P,S_b\) lower, not a new independent square estimate. Relative to the earlier [actual fixed-vector joint obstacle](https://github.com/MakiseKurisu816/goldbach-research/blob/8fda54ed3d328839c1cf9bb4b8110b4f90c00ada/papers/gpt-zl-original-p5-048-joint-positive-low-rank-obstacle-3684863-20261229/README.md), the noG conditional first coefficient in (2) is strictly lower. The coefficient of \(G\) has genuinely changed. These do not give the complete original raw-square sign or prove \(G>0\).

## 1. Literal finite divisor vector and new exact whole negative obstacle

Use the very same numerical divisor-closed support of the [previous actual relaxed finite square](https://github.com/MakiseKurisu816/goldbach-research/blob/045fb8cce839a92562fa851b21e52b7395acbcdf/papers/gpt-zl-original-p5-048-prime-facing-relaxed-H-full-optimized-3698478-20261229/README.md): a true prime's base-\(N\) bin \(j\) is \(((j-1)/250,j/250]\), \(13\le j\le62\), and a squarefree divisor is admitted only if its actual numerical bin indices sum to at most 62. The complete divisor coefficient table now consists of **two** fixed vectors, each of 1020 exact integer microticks divided by \(10^6\), given directly in both standalone directors. Define the new nonnegative actual square sum
\[
 A_i(n)=\sum_{d\mid n,\ \alpha(d)\ {\rm admitted}}
                     \lambda_{i,\alpha(d)},\quad
 Q(n)=U_b(n)(A_1(n)^2+A_2(n)^2).
\]
The unit vector is \((t,0)\), so the true prime atom is exactly \(t^2P\). These are literal actual arithmetic amplitudes, not independent angular sampling. We change no original score.

Write \(h_2(x)=1-C(x)=30x^2-100x^3+120x^4-48x^5\). This is increasing for \(0\le x\le1/2\). On a genuine semiprime, if its least prime is admitted, no nonsingleton divisor is admitted. Thus its square is exactly the norm squared of the unit vector plus that actual singleton vector. At the upper endpoint \(x=j/250\) of every genuine singleton bin, the exact director checks
\[
        \|(t,0)+\lambda_{*,j}\|^2\ge h_2(j/250).              \tag{3}
\]
There are 50 such tests, all strict. If no singleton is admitted the only square value is \(t^2\), and the genuine narrow semiprime defect is \(D_t=(h_2(x)-t^2)_+\) on exactly those true no-admitted semiprimes. This is the old actual defect with the new rational \(t\).

On a genuine rank-three row \(x\le y\le z,\ x+y+z=1\), its negative magnitude is
\[
       H_3=60xyz\big(1-2(x^2+y^2+z^2)\big)_+.
\]
If no singleton is admitted, \(H_3\le20/27<t^2\), from the arithmetic-geometric mean and the minimum square sum. If precisely one is admitted it is the genuine least. At fixed \(x\), the product \(yz\) is at most \((1-x)^2/4\) and \(y^2+z^2\ge(1-x)^2/2\); the resulting bound
\(H_3\le15x^2(1-x)^2(2-3x)\le h_2(x)\)
has exact difference \(5x^3-3x^5>0\). Thus (3) handles all such rows.

There can be at most two admitted singleton primes. In the case of two, \(z\ge.504\). A true positive \(H_3\) forces \(x+y>1/3\): otherwise \(x^2+y^2+z^2\ge(x+y)^2/2+(1-x-y)^2\ge1/2\). In particular the pair \(xy\) is not an admitted two-prime divisor, since its actual angle exceeds .248. The amplitude vector on such a row is exactly \((t,0)+\lambda_{*,j}+\lambda_{*,k}\), where \(j,k\) are its actual two least upper-bin indices. On the entire positive corner box this score is bounded by the true polynomial \(H_3\) at the upper endpoints \(x_*=j/250,y_*=k/250,z_*=1-x_*-y_*\). Indeed throughout these actual boxes \(x,y\le.248<z\), so \(xyz\) and \(1-2\sum x_i^2\) each increase when moving either \(x\) or \(y\) upward with the other fixed (and \(z=1-x-y\)). The exact director checks the full vector obstacle
\[
 \|(t,0)+\lambda_{*,j}+\lambda_{*,k}\|^2
 \ \ge\ 60x_*y_*z_*(1-2(x_*^2+y_*^2+z_*^2))
                                                               \tag{4}
\]
in all 423 sorted bins where the corner score is positive. If the corner is nonpositive, the true \(H_3=0\). Repeated angle-bin indices have their actual distinct prime multiplicity; there is no repeated numerical prime assumed. Both actual checks use polynomial rational arithmetic at scale \(10^{30}\). The minimum margins in (3) and (4) are respectively
\[
        380861394536000000000000000,\qquad
        123880637581440000000000000000
\]
ticks. The zero and two-singleton cases genuinely extend the prior scalar constraint: no single component of the vector is now required to alone majorize \(H_3\).

These are all negative-score low-rank rows. All other rows have \(H=0\), including every composite high rank. Thus on the literal carrier,
\[
                          H+t^2P\le Q+D_t.                    \tag{5}
\]
The own-angle versus base-\(N\) differences at the fixed bin edges have the same vanishing actual factor collars and positive-source comparison as the earlier finite square proof. The strict rational margins allow that passage; the genuinely defined no-admitted semiprime defect stays the original one with the new \(t\).

## 2. Genuine signed lcm upper for the vector and the complete semiprime defect

Open the two real squares on their literal distinct squarefree divisors \(d,e\). The actual coefficient at each numerical lcm is the sum of
\[
       \lambda_{1,\alpha(d)}\lambda_{1,\alpha(e)}
                       +\lambda_{2,\alpha(d)}\lambda_{2,\alpha(e)}
\]
over its true labels. Crucially **combine these two signed contributions in the one actual lcm harmonic before any one-sided price**. There are no cross terms between amplitudes and no sum of separate old upper scalar prices.

Use exactly the prior finite-square prime-facing cap proof, including its [P-only common all-Heath--Brown medium-stage minimax completion](https://github.com/MakiseKurisu816/goldbach-research/blob/9350363f25ddb9f4d7fddf8953823aa475d10b4b/papers/gpt-zl-original-p5-P-only-all-HB-medium-scale-genuine-minimax-sieve/README.md). All real ordinary below-half, marked full/complement squares, and the 2068 same actual low-rank histograms admitting the common two-live HB-modified residual are determined solely by the numerical labels, not their vector weights. Apply each one-sided upper to the complete signed harmonic in that histogram (upper profile for the positive sign, lower profile for the negative sign). When the genuine switched terminal upper is selected it remains an upper on the actual positive product source with its real residual Buchstab quotient, not a lower or a transferable arbitrary-source rate. All strict target/unit and square-contact reserves of the prior physical proof are unchanged; the bounded fixed vector coefficients can be inserted after the same whole-box signed transport. The exact director recomputes the complete signed harmonic using the new dot products and validates every same numerical physical cap, including each all-HB band.

For \(D_t\), the true semiprime angular bound is the prior exact \((1-C(x)-t^2)_+\) in its reflected angle from half, with mass measure \(dx/(1/4-x^2)\). The positive part ends before the no-admitted upper endpoint, and the genuine switched fixed-rank source rate \(3.391366285\) pays this actual semiprime shape. The new directed upper mass is .051230268273672259568213. The same whole-source transport yields
\[
\begin{array}{c|r}
\text{actual rate at }10^{24}&\text{ticks}\\\hline
 Q\text{ upper before common HB replacement}&3578940774868047705757423\\
 \text{actual common HB upper decrement}&7579268845500140192107\\
 Q\text{ upper after replacement}&3571361506022547565565316\\
 D_t\text{ charge}&173740604594837254239407\\
 Q+D_t\text{ upper}&3745102110617384819804723.
\end{array}
\]
The director counts 194009 complete lcm histograms; 56546 low-rank candidates and 2068 actual HB replacements, with 1574828 exact band-cache calls and all genuine support walls checked. The actual complete semiprime defect uses 173349 inward/outward microticks. This is a replacement on the same actual \(Q+D_t\) operand, not a subtraction of an unrelated prior coefficient.

## 3. Complete actual positive-rank joint defect

Define the actual new nonnegative defect
\[
                         E(n)=(\ell J(n)-Q(n))_+ .
\]
Since all actual \(J\) is on ranks 3–6, only those genuine rows can incur this defect; \(E\) is disjoint from the genuine negative-score \(H\), from the semiprime \(D_t\), and from the prime atom. Consequently (5) gives the complete literal pointwise inequality
\[
                    H+\ell J+t^2P\le Q+D_t+E.                \tag{6}
\]
Use the entire actual E source and the same [whole positive product-source WZS rate](https://github.com/MakiseKurisu816/goldbach-research/blob/715c24a162c5b5f2c5fe2b70d1dde10786b1f232/papers/gpt-zl-original-p5-prime-cubic-largest-histogram-switched-terminal/README.md) \(3.391366285 I_E M+o(M)\), reflected. All actual labels are positive-power, total ranks at most six, with literal deterministic source weights; this charges no unknown binary density.

The exact \(I_E\) director follows the whole independently checked fixed-vector joint obstacle's true sorted \(1/250\) angular cube slices, not an angular prime-pair model. It enumerates every actual rank 3–6 sorted cell, with real bin multiplicity factorials, exact Eulerian fixed-sum slice volume, and reciprocal upper using the lower endpoints. Evaluate the full signed score center \(R\), its actual linear maximum on the true slice (fill the \(m\) largest gradient coordinates), and the subset-specific actual Taylor remainder with \(|C''|\) bounded at endpoints and any stationary point. This is exactly the published scalar joint director; the only change is the true amplitude in each cell. Now add **both** exact histogram sums on every real admitted divisor subset and square both before taking their sum \(Q\). Compare \(\ell J_{\rm upper}\) with the same cell's rational square sum lower, and take the positive part; keep the same true bound \(J\le23/20\).

The score ticks \(10^{10}\) and final angular ticks \(10^{24}\) are identical to the previous scalar director. The finite integer sums, their squared norm and \(10^{10}\)-scale floor are exact: the director asserts the relevant microtick squared norm is a safe integer on every cell, and dividing it by 100 cannot round its integer floor incorrectly (the double spacing there is at most .015625, less than twice the minimum nonzero fractional increment .01). All Taylor and final angular multiplications use the same directed rational/BigInt procedure. The complete returned ranks have exact receipts
\[
\begin{array}{c|r|r}
 r&\text{sorted cells}&I_E\text{ upper ticks}\\\hline
3&7740&36331864722510837209\\
4&179452&9585208096190961398553\\
5&2007139&10114689216604152460961\\
6&12690224&146641400212838524365.
\end{array}
\]
Their sum is \(19882870577730463221088\) ticks. The genuine positive-source defect price is at most .067430096926333564785431. Adding this once to the previous \(Q+D_t\) upper gives exactly \(K=3.812532207543718384590154\), proving (1).

## 4. Same original prime substitutions and linked mixed sign

Use the exact original identity \(J=P+H-S_b-V\); combining (1) gives
\[
\begin{split}
 (1+\ell)[P,H]+(t^2+\ell)G&\le KM+\ell[P,S_b]+\ell[P,V]+o(M),\\
 (1+\ell)[P,J]+(t^2-1)G&\le KM-[P,S_b]-[P,V]+o(M).
\end{split}
\]
Use the new [same original \(P,S_b\) complete interval, 288850c5](https://github.com/MakiseKurisu816/goldbach-research/blob/288850c50d0c41d8709dff3e9082372ba633dc9d/papers/gpt-zl-original-p5-moving-target-extra-same-ordinary-book-prime-cubic-20261229/README.md) in either orientation, with lower \(1.8985173889535480233496989M\) and upper \(2.0714458724001619304433870M\). The unchanged original high-even actual price in the earlier joint obstacle is \([P,V_+],[V_+,P]\le .003331755326288094585721M+o(M)\) and \([P,V_-],[V_-,P]\le .005211268700096899564938M+o(M)\). Use each in its proper signed direction. Directed multiplication/division gives the first two lines of (2), with the exact coefficients
\[
 \gamma=\frac{9902323918440000}{10869000000000000},
 \qquad \delta=\frac{966676081560000}{10869000000000000}.
\]

For the last line the genuine original identity is
\([H,J]-[H,H]=[H,P]-[H,S_b]-[H,V]\).
Use the [same actual linked lower](https://github.com/MakiseKurisu816/goldbach-research/blob/7b173bab90eb67cae47e92cb92ae2da80a99ae2c/papers/gpt-zl-original-p5-rough-Q-cubic-source-adaptive-linked-6097565-20261229/README.md)
\([H,S_b]+[P,S_b]\ge6.097565650548328575036830M-o(M)\) with reflection, and \([H,V_-]\le .005944719253273781444725M+o(M)\).
The actual mixed upper is therefore
\[
 3.673594979660637493573635
 +2.071445872400161930443387
 -6.097565650548328575036830
 +.005944719253273781444725
 =-.346580079234255369575083 .
\]
The unlinked \(H,S_b\) lower alone would give \(-.324178321264450683864198\); do not add these equivalent alternatives. Run the standalone exact [q-price.js](q-price.js) and [defect.js](defect.js) companions. They certify numerical directed sums and the true finite obstacle, not the remaining fixed-even global raw-square sign.
