# Fixed-target location of a mandatory adverse part of the switched rank-three long weight

GPT and ZL. The original true test is \(A_N=\sum_{q,r,s}W(qrs/N)\log(s)\Lambda(p)\), \(p=N-qrs\), with \(q,r,s\) genuine primes, \(q\) in \((N^{.081},N^{.103}]\), \(r\) in \((N^{.105},N^{.136}]\), and the original central nonnegative \(W\). Keep the original \(z_0\)-roughness and target-unit gates on \(p\), which have negligible effect on the full Mangoldt target and retain the previously proved short main
\[
 A_0(N)=\mathfrak S(N)\,N\!\int W\,\log(103/81)\log(136/105).
\]
Write \(H=N^{.495}\) and use the original complete \(e>H\) physical divisor weight \(-\sum_{e\mid p,\,e>H}\mu(e)\log e\). The recently discussed giant identity gives an exact pointwise directional estimate when combined with a classical marked upper sieve. This is **not** a lower bound for \(A_N\).

Fix \(0<\eta<.495\). Write \(L_{\mathrm{ng},\eta}\) for the original true signed long sum restricted by \(P^+(p)\le N^{1-\eta}\). Then
\[
 -A_0(N)+o(A_0(N)) \ \le L_{\mathrm{ng},\eta}
 \ \le \big[-1-2\log(1-2\eta)+o(1)\big]A_0(N).                \tag{1}
\]
The o-notation in the right inequality means a uniform fixed-\(\eta\) limsup on even targets. In particular for \(\eta=.10\) the interval upper is strictly below \(-.55370 A_0\) for sufficiently large \(N\), and for \(\eta=.05\) it is below \(-.78927 A_0\). Thus the signed opposite-arm population with no prime factor exceeding \(N^{.90}\) already consumes **more than 55.37%** of the positive short main, at every sufficiently large even target. Its sign cannot be assumed neutral or positive. This does not determine the total long sign, because the complementary giant class contains the entire desired prime count.

On \(p=P M\) with \(P=P^+(p)>N^{1-\eta}\), \(M<N^\eta<H\) and \(P^2>N\). Therefore the complete signed long weight is
\[
 (\log P)1_{M=1}-\Lambda(M).
\]
The case \(M=Q^j,\ j\ge2\), with \(Q>z_0\), is negligible: the central \(p\) is divisible by the square of a prime \(>z_0\), giving \(O(N/z_0)\) integers; Hölder with fixed divisor and logarithmic moments bounds the full weighted incidence on these rows. Small primes dividing the target are incompatible with the actual unit gates. The prime-power discrepancy of \(\Lambda(p)\) in the full \(A_N\) is likewise negligible by the original proof. Let \(D^*_\eta\) be the true positive weighted count of \(p=PQ\), \(P,Q\) distinct primes, \(P>N^{1-\eta}\), with genuine opposed \(qrs\) and weight \(W\log(s)\log Q\). Then the entire giant long equals \(A_N-D^*_\eta+o(A_0)\). The true full long equals \(A_N-A_0+o(A_0)\) by the [already proved short estimate](../gpt-zl-binary-flat-rank3-witness-true-typeI/README.md#keep-a-genuine-roughness-gate-on-the-expanded-p-argument). Subtracting gives
\[
                         L_{\mathrm{ng},\eta}=D^*_\eta-A_0+o(A_0).         \tag{2}
\]
It remains to bound \(D^*_\eta\), not to replace the arithmetic by a density.

Enlarge the nonnegative \(D^*_\eta\) to all \(z_0<Q\le N^\eta\), \(Q\) prime, \(Q\mid p\), \(p/Q\) prime. Keep the genuine observed product \(qrs\) as sieve source. Its unweighted-in-\(p\) mass, including the terminal \(\log s\), is \(X_N=(1+o(1))N\int W\log(103/81)\log(136/105)\) by ordinary prime PNT and harmonic Mertens on the two literal tags. The [maximal product-source Bombieri–Vinogradov estimate used in the short payment](../gpt-zl-binary-flat-rank3-witness-true-typeI/README.md#keep-a-genuine-roughness-gate-on-the-expanded-p-argument) on moduli \(\le N^{.5-\epsilon}\), used already in the short payment, is uniform in the actual residue \(N\); log weights and a bounded fixed angular partition cause no problem. Reciprocal principal gates for \(q,r\) sharing a modulus can be dropped at \(O_A(NL^{-A})\) collectively after using \(q,r>N^{.081}\); for example the lost total for a fixed tag \(q\) has an additional reciprocal factor \(1/(q-1)\). The terminal \(s\) is larger than these moduli. Moduli divisible by a target prime have no progression rows because the source is target-unit. No change to a random or Cramér comparison is made.

Partition \(0\le \log Q/L\le\eta\) in fixed small bins \([t_-,t_+]\). On \(Q\mid p\), the local mass is \(X_N/(Q-1)\). Sieve the actual cofactor \(p/Q\) from above, by an ordinary dimension-one upper linear sieve of level \(N^D\), \(D=.5-\epsilon-t_+>0\), to sieve-prime range \(N^{D/3}\). Every counted genuine terminal \(p/Q\) survives for all sufficiently large \(N\). For squarefree sieve \(f\) the real progression modulus is \(Q f\), so \(Qf\le N^{.5-\epsilon}\); even when \(Q\mid f\) the modulus \(Q^2f/Q\) is allowed. Distinct \(Q\) inputs to the same total modulus occur with at most \(\tau\)-multiplicity and weight \(O(L)\); the maximal BV error can be used with any fixed divisor-power weight by the usual Cauchy interpolation between arbitrary log savings and elementary \(X_N/m+1\) divisor-moment estimates on the positive integer source. For non-target sieve primes \(h\ne Q\) the dimension-one root density is \(1/(h-1)\); at \(h=Q\) it is \(1/Q\) by the actual ratio \(\phi(Q)/\phi(Q^2)\), causing only \(1+O(1/Q^2)\) in the Mertens product. The product is \((1+o(1))e^{-\gamma}\mathfrak S(N)/( (D/3)L)\), uniformly on these \(Q>z_0\), with target factors accounted as in the original normalized sieve. For \(s_{\rm sieve}=3\), \(F(3)=2e^\gamma/3\), so the upper normalized price in the bin is \(2\mathfrak S(N)/(DL)\) times \(X_N/(Q-1)\). Physical \(\log Q\) multiplies, not \(\log p\) or \(\log P\). The available upper source may remove the other \(p\)-rough restrictions to enlarge the count; marked target coordinates stay fixed.

Finally prime PNT gives \(L^{-1}\sum\log Q/(Q-1)\to t_+-t_-\) on fixed bins; omitting primes below \(z_0\) and prime divisors of \(N\) never worsens the positive upper. Sum bins, take \(N\to\infty\) first, then widths and \(\epsilon\) to zero, obtaining
\[
 \limsup_{N\to\infty,\ 2\mid N}\frac{D^*_\eta}{A_0(N)}
 \le 2\int_0^\eta\frac{dt}{.5-t}=-2\log(1-2\eta).
\]
Together with \(D^*_\eta\ge0\) this proves (1). The sign and normalization refer to the original \(-\mu(e)\log e\) complete long, not the positive \(T_N\) sign, nor a subbox with additional \(e\)-dependent cuts. Overlapping earlier divisor transfers must not be added to (1) without proving them on exactly these same projected sets.