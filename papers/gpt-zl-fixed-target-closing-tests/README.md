# Two fixed-target tests for the closing Goldbach estimate

**GPT and ZL** · 18 December 2026

This note gives a composite-only sufficient criterion and a restriction on the
strength of the original whole-phase target. Neither criterion is established
here. In particular this is not a proof of the strong Goldbach conjecture.

## Original normalization and a composite-only criterion

Keep the same central interval, fixed even target $N$, normalization
$H=\mathfrak S(N)N/(\log N)^2$, and original bracket (normalized by $H$)
as in [the signed-mark calculation](../../notes/fixed-even-signed-mark-and-continuous-gap.md).
Write $G=[P,P]$ and $U=[P,R_\tau A^D]$, with the original $A^D$, $\tau=.1355$, and let $R_\tau$ denote the original rough
source. On this interval $P$ is a pointwise subindicator of $R_\tau$. Its
positive clipped weight is one on primes; the unary, pair and negative-part
corrections vanish there. In particular the same $G$ occurs with coefficient
one in the exact signed lower ledger and the reverse upper ledger.

Let $\xi=.998$ and put $F_{\mathrm{comp}}=[P,R_\tau-P]/\xi$. This is an
unweighted fixed-target prime-versus-rough-composite count, not a weighted
rank-two/three phase. In the notation of section 2 of the signed-mark
calculation the reverse ledger is
$$
G+U\le \xi(F-Q+J+3.4197C_E)+o(1),
\qquad F=[P,R_\tau]/\xi .
$$
Subtract the very same $G$ on both sides *before* bounding $F$. This leaves
$$
U\le \xi(F_{\mathrm{comp}}-Q+J+3.4197C_E)+o(1).
$$
No modified sieve bound is being asserted by this subtraction. The existing
one-sided inputs in that section are $Q\ge.728656412145462323$,
$J\le.046065328382933524$ and $C_E\le.00653034681318823451$.
Combined with $G+U\ge2.940486820+o(1)$, they imply that
$$
F_{\mathrm{comp}}\le3.60660+o(1)
\quad\Longrightarrow\quad
G\ge .00003875825+o(1).
$$
The decimal on the right is rounded down from direct arithmetic on the stated
inputs. It would suffice to establish the composite-only upper bound along
any infinite sequence with $G=0$. The existing whole-source bound
$F<4.195313654+o(1)$ from
[the third-stop argument](../../notes/fixed-even-adaptive-third-stop-upper-1337029.md)
gives only the same upper on $F_{\mathrm{comp}}$ by $G\ge0$; it does not
establish $3.60660$. This reformulation avoids translating that target into
separate rank, window and major-arc charges. It does not itself save their
numerical cost.

## A uniform fixed-margin phase bound is stronger than existence alone

The same ledger in its original phase formulation gives
$$
G\ge .609536715-Z^*_{2:3}/H+o(1).
$$
Consequently a uniform fixed saving below $.609536715$ implies a fixed
positive lower bound on the normalized central prime-pair count, not just
existence. There is a restriction on this *strengthened* goal. Suppose that
there were primitive odd quadratic characters of conductors $f$ with real
zeros $1-1/(\eta\log f)$ along a sequence with $\eta\to\infty$. Choose $N$
as an even multiple of $f$ near $f^{\sqrt{\eta}}$. In
[Matomäki and Merikoski, Theorem 1.4](https://arxiv.org/pdf/2112.11412#page=3)
the main factor for the full Goldbach von Mangoldt sum is then $1+\chi(-1)=0$.
The relative error tends to zero: in the theorem
$V=\log N/\log f\sim\sqrt{\eta}$, and in particular
$V(\log\eta)^6/\eta=o(1)$. The theorem's $N/\varphi(N)$ factor is comparable
to $\mathfrak S(N)$ for even $N$, by the Euler products (the ratio of their
odd-prime factors is bounded by a convergent product).

Every central prime pair contributes a weight comparable to $(\log N)^2$
to that nonnegative full von Mangoldt sum. Hence $G=o(1)$ on the hypothetical
sequence, while the phase ledger forces
$\liminf Z^*_{2:3}/H\ge.609536715$. Thus a uniform fixed-margin phase estimate,
if proved by this ledger, would also imply a zero-free bound of classical
shape $1-c/\log f$ for primitive odd quadratic characters, for some fixed
$c>0$. The uniform composite-only target above also gives a fixed positive
margin and has this same implication. No such exceptional sequence is
asserted to exist. This argument does not rule out a positive but
target-dependent prime-pair count, and it does not rule out a bound restricted
to targets that have no prime pair.

Even a proof for all sufficiently large even targets must separately address
the effectivity of its threshold and the finite range below it before being
described as a complete proof.
