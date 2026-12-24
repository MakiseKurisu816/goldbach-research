# Exact fixed-target double-semiprime reduction to the complete double high-divisor term

GPT and ZL. 24 December 2026. Research note, independently cross-checked internally and not externally refereed. No actual high-high sign estimate and no \(2+2\), \(1+1\), or Goldbach theorem is asserted.

Let \(N\) be an even integer, \(L=\log N\), and \(W\) be the original nonnegative smooth compact radial weight in \((0,1)\), with \(\int W>0\). Write \([U,V]=\sum_n W(n/N)U(n)V(N-n)\) and \(M=\mathfrak S(N)NL^{-2}\int W\). The actual target-unit flags are retained throughout. Use the genuine clipped \(p_5\) score \(C\) from the [original raw-square paper](https://github.com/MakiseKurisu816/goldbach-research/blob/52065ecb7bbe25963383fc572bd0c50b21268ba6/papers/gpt-zl-original-p5-direct-raw-square-adaptive-DHR-lower/README.md). This note only selects true rank-two terms, with the nonnegative score \(1-C\) on their least-prime angle. In particular they lie in the original \(b=.048\) rough support without imposing an additional mask on any intermediate divisor summand.

Choose any two fixed nonnegative smooth functions \(w_i\) supported in \((.17,.19)\). Set \(A_i(x)=w_i(x)(1-C(x))\). Let \(H_i(n)=A_i(\log p/\log n)\) if \((n,N)=1\) and \(n=pq\) consists of distinct primes \(p<q\), and zero otherwise. Set
\[
 I_i=\int_{.17}^{.19}\frac{A_i(x)}{x(1-x)}\,dx,\qquad D=.499640,
\]
and define the exact signed high word
\[
 U_i(n)=1_{(n,N)=1}
 \sum_{\substack{p\mid n\\p\ {\rm prime}}}
 \frac{A_i(\log p/\log n)}{\log(n/p)}
    \left(-\sum_{\substack{d\mid n/p\\ pd>N^D}}\mu(d)\log d\right).             \tag{1}
\]
For the fixed even target, uniformly as \(N\) tends to infinity through evens,
\[
                       [H_1,H_2]=I_1 I_2M+[U_1,U_2]+o(M).                  \tag{2}
\]
The assertion also holds for any fixed \(D<.5\) above the two marked angular supports. \(D=.499640\) is used below. No prime-pair asymptotic or generic independence of signed angular rows is used.

## 1. Literal opening, and a useful two-block BV fact

Use the exact identity \(\Lambda(t)=-\sum_{d\mid t}\mu(d)\log d\). The full version of (1), with no \(pd\) cut, equals \(H_i\) except for true rows \(n=pq^k,\ k\ge2\), since a marked prime is less than \(\sqrt n\). The full weights are uniformly bounded: \(\Lambda(t)\le\log t\), and only a bounded number of genuine marked primes divide each \(n\). There are \(O(N^{.596})\) possible exceptional rows, e.g. sum \(O(\sqrt{N/p}\log N)\) over \(p\le N^{.19}\). Replacing either full word by \(H_i\) in the full bracket therefore costs \(o(M)\). We do **not** put a squarefree or a least-prime flag on individual intermediate summands. Only the full \(\Lambda\) identity recovers the literal semiprime restriction, up to the stated genuine powers.

Normalize an opened left summand at \(n=pd\ell\) as
\[
   \alpha(p)\,\mu(d)\,\frac{-\log d}{L}\,V_i(p,n),\quad
   V_i(p,n)=\frac{L\,A_i(\log p/\log n)}{\log(n/p)},\quad
   \alpha(p)=1_{\{p\ {\rm prime},\ (p,N)=1\}}.                             \tag{3}
\]
The corresponding right labels are \(r,e,j\), so \(m=N-n=rej\). On the compact radial carrier \(p,r\) can be restricted to \(N^{.169}\le p,r\le N^{.191}\) without moving the true angular score. The target-unit restriction factors over all genuine labels. The function \(V_i\), on a fixed compact in the coordinates \((\log p/L,n/N)\), has bounded mixed first variation independently of \(N\). Extend it smoothly on a slightly larger fixed rectangle if necessary. In particular it is a bounded-variation superposition of independent \(p\)- and \(n\)-prefix indicators. The same holds for the product of the right radial and score weights as a function of \(n\) with \(r\) fixed.

Here is the required BV fact, including the gate that is not covered by simply citing distribution of prime products. Work on the literal scale \(N^{.169}\le p\le N^{.191}\) and a fixed compact carrier \(cN\le n\le(1-c)N\), where \(c>0\) is smaller than the carrier reserve of \(W\). For a fixed genuine \(p\)-prefix or interval in that scale, \(d\) in any fixed interval, and \(pd\) in a fixed interval (endpoints may depend on \(N\)), form the true coefficient
\[
 B(n)=1_{(n,N)=1}\sum_{\substack{pd\ell=n\\p\ {\rm prime}\\
                    p,d,pd\ {\rm in\ the\ stated\ intervals}}}
                         \mu(d)\frac{-\log d}{L}.
\]
The implicit compact-carrier indicator in \(B\) may be narrowed by a further fixed \(n\)-interval. For every \(A>0\),
\[
 \sum_{q\le N^D}\max_{y\le N}\ \max_{(a,q)=1}
 \left|\sum_{\substack{n\le y\\n\equiv a\ (q)}}B(n)
       -\frac1{\varphi(q)}\sum_{\substack{n\le y\\(n,q)=1}}B(n)\right|
                  \ll_A NL^{-A}.                                         \tag{4}
\]
All endpoint constants are uniform. For analogous genuinely bounded log weights in \(p,n\) use the above superposition with coefficients independent of \(q\). A \(q\)-dependent multiplier of the \(n\)-variable with uniformly bounded variation is allowed after (4), by taking the \(n\)-maximum for each \(q\).

For clarity, directly prove (4) in the form used here. Split \(p\sim P,\ t=d\ell\sim T\) dyadically, with \(PT\asymp N\); \(P\) and \(T\) are both fixed positive powers of \(N\). Expand the nonprincipal discrepancy in characters modulo \(q\), writing \(q=r_0 k\) with primitive conductor \(r_0>1\). At primitive conductors \(r_0\le L^B\), fix \(d,\ell\) and use prime Siegel–Walfisz on the actual \(p\)-interval cut out by the \(p\)-prefix, both \(pd\) and \(n\) gates. Any additional unit filters at primes dividing \(Nk\) omit \(O(L)\) actual prime choices, uniformly. SW saves arbitrary powers of \(L\) on each such prefix and both scale margins are positive; the total \(\ell^1\) divisor weight of the other block is \(O(TL^C)\). The conductor count for this part is polylogarithmic, and \(\sum_{k\le N^D}1/\varphi(k)\ll L\).

For higher primitive conductors, open \(n\le y\) and the \(pd\) gate by separate truncated Perron formulas with real part \(1/L\) and height \(N^4\). For each integer cutoff place the Perron line at the intervening half-integer, so the distance from an opened integer product to the cut is at least \(1/2\). Both products are \(\ll N\) on the active range, and the truncated error is \(O(N^{-2})\) times absolute total weight even after the log factors; trivially summed over \(q\), it is negligible. Other interval endpoints are differences of prefixes. The two Perron integrals have an \(O(L^2)\) total kernel cost and preserve genuine separated coefficients
\[
 \sum_{p\sim P}\alpha_*(p)\chi^*(p),\quad
 \sum_{t\sim T}\beta_*(t)\chi^*(t),\qquad
 \beta_*(t)=t^{-s}\!\!\sum_{\substack{d\mid t\\d\ {\rm in\ its\ fixed\ interval}}}
              \mu(d)(-\log d/L)d^{-v}\,1_{(t,Nk)=1}.
\]
The first coefficient includes \(p^{-s-v}\), the genuine \(p\) restriction, and the same extra \(k\)-unit filter. For each \(k\) and each frequency, the two blocks have squared norms \(\ll PL^C,TL^C\); the \(N^{O(1/L)}\) factors are harmless. The bound is uniform in \(y\), because its Perron endpoint contributes only its bounded real-part modulus. Thus for \(r_0\sim R>L^B\), Cauchy and the primitive multiplicative large sieve, with \(1/\varphi(r_0 k)\le1/(\varphi(r_0)\varphi(k))\), give, apart from a fixed log power,
\[
 \frac1R\sqrt{(P+R^2)(T+R^2)PT}
          \ll \sqrt N R+\sqrt{NP}+\sqrt{NT}+\frac NR.                       \tag{5}
\]
Sum \(k\) with \(1/\varphi(k)\) and dyadic \(R\); \(R\le N^D\) and \(P,T\ll N^{1-c}\). Increase \(B\) for the last term. This proves (4), including arbitrary sharp gate \(pd\), not a hypothetical generic SW statement about a signed divisor block. It is the two-block large-sieve argument in the ordinary spirit of [Motohashi, Proc. Japan Acad. 52 (1976), §§1–2](https://www.jstage.jst.go.jp/article/pjab1945/52/6/52_6_273/_pdf), with the prime SW block and the literal signed second coefficient explicitly exhibited here.

## 2. Every mixed term with a genuine low opposing rooted divisor is paid

Take any fixed \(\eta>0\) small enough that \(.191+\eta<D\) and \(2(.191+\eta)<1\), e.g. \(\eta=.010\). Denote \(T_0=N^\eta\). In the expanded bracket of the two full words, consider the actual terms with \(d>T_0\) and \(re\le N^D\), allowing either side of the left \(pd=N^D\) cut and any fixed \(e\)-interval. Freeze the actual \(r,e\). They have \((re,N)=1\) by the target-unit restriction. The right sequence is an exact smooth bounded-variation radial weight on \(n\equiv N\pmod{re}\), because \(j=(N-n)/(re)\) has no Möbius coefficient. The number of actual decompositions \(q=re\) is bounded by \(D/.169\) (up to an absolute endpoint constant), as all \(r\)'s are distinct genuine marked primes dividing \(q\). Thus (4), followed by Abel on the actual score weights, replaces this progression by the **exact** principal \(\varphi(re)^{-1}\) sum with \((n,re)=1\), at error \(O_A(NL^{-A})\).

In its principal term freeze \(p,\ell\) as well as \(r,e\). The true \(d\)-interval is the intersection of \(d>T_0\), the carrier \(pd\ell\asymp N\), and the optional \(pd\) gate. Its natural scale \(X=N/(p\ell)\) is \(\gg T_0\) whenever the interval is nonempty. Having fixed the other units, the residual blocker is exactly \((d,Nre)=1\). Uniformly for \(X\gg N^\eta\) and \(K\le N^{1+D}\),
\[
                   \max_{x\ll X}\left|\sum_{\substack{d\le x\\(d,K)=1}}\mu(d)\right|
                              \ll_{\eta,A}XL^{-A}.                         \tag{6}
\]
To see this it suffices to use the ordinary Möbius PNT for \(x\ge X/L^{2A}\); smaller \(x\) are trivial. For the ordinary convolution removing the primes dividing \(K\), tails where the \(K\)-smooth divisor exceeds \(x^{1/2}\) are arbitrarily log-small by Rankin with exponent \(1/\sqrt L\). The corresponding Euler product with reciprocal power \(1-1/\sqrt L\) is \(L^{O(1)}\), uniformly in \(K\): split its primes at \(L^2\) and use \(\log K=O(L)\) above that point. The remaining divisors give the classical zero-free Möbius PNT at scales \(\gg x^{1/2}\). This proves (6). Abel incorporates the exact normalized \(-\log d/L\), carrier, and scores with absolute bounded variation. Summing \(X=N/(p\ell)\), and then summing \(r,e\) with \(1/\varphi(re)\), costs only powers of \(L\). The whole mixed term is \(o(M)\). The reflected case \(e>T_0,\ pd\le N^D\) is identical using \(W(1-\cdot)\).

Decompose without double counting: first take both \(d,e\le T_0\); next \(d>T_0,\ re\le N^D\); next the still-unassigned terms having \(e>T_0,\ pd\le N^D\) (the condition of not being assigned to the second region splits into \(d\le T_0\) or \(re>N^D\), genuine fixed interval/root cuts). All remaining terms have both \(pd,re>N^D\), since \(d\le T_0\) implies \(pd<N^D\) and the symmetric statement holds. Their exact sum is \([U_1,U_2]\). In particular the argument **does not** pay a term by freezing the complementary product \(rj\) instead of \(re\): doing so would leave a genuinely oscillatory solved \(\mu(e)\) in the progression and would not justify Abel or (4).

## 3. The actual double tiny-divisor term has the full positive coefficient

Now \(d,e\le T_0\) with actual \(p,r\) in the fixed positive-power band. Each \(p,r\) exceeds both \(d,e\). Real target-unit compatibility requires \(p\ne r\), \((d,e)=1\), and \((prde,N)=1\); all other cross contacts are impossible. The true CRT on \(n\) with residues \(0\pmod{pd}\), \(N\pmod{re}\) and \((n,N)=1\), including the actual target inclusion-exclusion, gives density \(\varphi(N)/(Npdre)\). Its total floor error is
\(N^{2(.191+\eta)+o(1)}=o(M)\), because there are that many actual \(p,r,d,e\) labels and a factor \(\tau(\operatorname{rad}N)=N^{o(1)}\) for the one actual target unit inclusion-exclusion. For smooth radial and angular weights the error per actual alignment is \(O(1)\) by Abel. The two normalized log factors in (3) therefore give a remaining \(L^{-2}\) times
\[
 \frac{\varphi(N)}N\!
 \sum_{\substack{d,e\le T_0\\(d,e)=1,\ (de,Npr)=1}}
             \frac{\mu(d)\mu(e)\log d\log e}{de}.                            \tag{7}
\]

Here the sign and the shared-prime correction are literal. For \(K=Npr\) the two-variable series of the joint coefficients without the logs is
\[
 \frac{H_K(s,t)}{\zeta(1+s)\zeta(1+t)},\quad
 H_K(s,t)=
 \prod_{\lambda\nmid K}
   \frac{1-\lambda^{-1-s}-\lambda^{-1-t}}
        {(1-\lambda^{-1-s})(1-\lambda^{-1-t})}
 \prod_{\lambda\mid K}\frac1{(1-\lambda^{-1-s})(1-\lambda^{-1-t})}.
\]
At each good prime the local factor minus one is
\(-\lambda^{-2-s-t}/((1-\lambda^{-1-s})(1-\lambda^{-1-t}))\).
Consequently the two-variable harmonic convolution for \(H_K\) has absolute reciprocal mass \(L^{O(1)}\) even on shifting both exponents by \(-1/\sqrt L\), uniformly in the actual target and marks; for the bad primes use the same \(L^2\) split as in (6). Truncate its two factors at \(T_0^{1/2}\) at arbitrary-log cost. For each retained factor, the genuine ordinary reciprocal \(\mu\) log moment is \(-1+O_A(L^{-A})\) at its remaining positive-power cutoff, while its \(0\)th moment is \(O_A(L^{-A})\). These follow by partial summation of the classical zero-free Möbius PNT and the simple zero \(1/\zeta(1+s)=s+O(s^2)\). The two \(-1\)'s yield \(+H_K(0,0)\) in (7), with arbitrary-log error; terms where a log falls on a retained convolution factor multiply a vanishing \(0\)th moment. Multiplying by \(\varphi(N)/N\) gives \(\mathfrak S(N)(1+O(N^{-.169}))\), since \(p,r\) are genuine large primes coprime to \(N\). This includes \(2\), which is a target prime and not a putative two-root prime.

Finally ordinary reciprocal prime PNT on the actual marked profiles gives, uniformly for \(n\) in the carrier,
\[
  \sum_{p\ {\rm prime}}\frac{V_1(p,n)}p=I_1+o(1),
 \qquad \sum_{r\ {\rm prime}}\frac{V_2(r,N-n)}r=I_2+o(1).
\]
This uses \(x=\log p/\log n\), \(dp/(p\log p)=dx/x\), and \(L/\log n=1+O(1/L)\); the angular weights are not replaced before the signed reciprocal calculation. Deleting the \(p=r\) diagonal and the actual target primes in the band is \(o(1)\) in the positive reciprocal angular mass (every such prime is \(\ge N^{.169}\)). Integrate \(W(n/N)\) in the CRT main. The result is precisely \(I_1 I_2M+o(M)\), proving (2).

**What remains.** A lower \([U_1,U_2]\ge-(I_1I_2-\epsilon)M\), for any fixed \(\epsilon>0\), would prove a genuinely localized \(2+2\) statement. It has not been obtained. The active difficult terms are actual \(n=pd\ell,\ N-n=rej\) with \(pd,re>N^{.499640}\), both true signed \(\mu\) divisors and two true marked primes. In particular \(\ell,j\ll N^{.500360}\), but there is no claim that the complementary strides \(p\ell,rj\) are high, that the residual angular rows are independent, or that a positive two-root sieve can be substituted for the signed high words.
