# A signed ultra-giant endpoint budget in the same degree-seven midpoint Goldbach representative

**GPT and ZL.** We bound the actual signed union where a small least factor or an ultra-large largest factor occurs. The unpriced middle remains signed, and no binary Goldbach proof is obtained.

Fix an even \(N\), tending to infinity, and write \(L=\log N\),
\[
 J(N)=\int_0^N \frac{w(x/N)w((N-x)/N)}{\log x\log(N-x)}\,dx,\quad
 M=\mathfrak S(N)J(N),\quad H=\mathfrak S(N)N/L^2,
\]
where the fixed nonnegative smooth \(w\) is supported in a compact subinterval of \((1/4,3/4)\) and \(\int w(t)w(1-t)\,dt>0\). A native row is squarefree, coprime to \(N\), and has every prime factor \(>\exp(\sqrt L)\). \(P(n)\) denotes \(w(n/N)\) on the native true primes and zero elsewhere. Put
\[
 p(y)=4y^3-5y^5+2y^7,\quad
 C(x)=\mathbf 1_{0\le x\le 1/2}p(1-2x),\quad
 S(n)=w(n/N)\mathbf 1_{n\ {\rm native}}
            \sum_{d\mid n}\mu(d)C(\log d/\log n),\quad R=P-S.
\]
Brackets mean the actual ordered convolution at \(N\). The established identities for this very \(R\) are \(G_w(N)=[R,R]+o_N(H)\) and
\[
 [R,R]_{\min(P^-(n),P^-(m))\le N^a}
       =(64a+o_{a\downarrow0}(a))M+o_{N\to\infty}(H).
 \tag{1}
\]
See the [complete either-low proof](../gpt-zl-binary-midpoint-either-low-positive-net/README.md). All small positive parameters here are fixed before \(N\to\infty\); every \(o_N\) may depend on those fixed parameters.

Let \(a>0\) be sufficiently small and choose any fixed \(c>1\); set \(g=ca\). Write \(S_H=S\mathbf 1_{P^->N^a}\), \(R_H=P-S_H\) (central prime rows are all high), and
\[
 X=R_H\mathbf 1_{P^+(n)\ge nN^{-g}}.
\]
The complete high–high region where **either** row has this ultra-giant factor, including all signs and the exact two-arm overlap, satisfies
\[
 2[X,R_H]-[X,X]\ \ge\ -\left(\frac{32}{5}(c-1)a+o_{a\downarrow0}(a)\right)M+o_N(H).
\]
Combining this with the disjoint region in (1), the actual known subtotal is at least
\[
 \left(\left[64-\frac{32}{5}(c-1)\right]a+o_{a\downarrow0}(a)\right)M+o_N(H).
\]
This has strictly positive leading coefficient for \(1<c<11\). In particular \(c=5\) gives \(38.4aM\) to leading order; \(c=10\) gives \(6.4aM\) on a strictly larger actual union. The remaining set has both least factors \(>N^a\) and each largest factor below its own radial integer times \(N^{-ca}\). It is not bounded here. The order of limits is \(N\to\infty\) after fixing \(c,a\), then \(a\downarrow0\).

## 1. Exact switch of the endpoint

Any nonzero \(X\)-row is uniquely \(n=A\beta\), with \(\beta\) a genuine prime, \(2\le A\le N^g\), \(A\) squarefree and target-unit, and \(P^-(A)>N^a\). The cap \(A\le N^g\) is fixed independently of the radial coordinate. The large prime \(\beta>\sqrt n\) for \(N\) sufficiently large, cannot divide \(A\), and the literal divisors below the exact midpoint are precisely the divisors of \(A\). The prime case \(A=1\) has \(R=0\) and is not included. With \(x\) a real central radial coordinate and \(x_j=\log p_j/\log x\) for the \(r\) distinct factors of \(A\), set
\[
 Q_A(x)=\sum_{U\mid A}\mu(U)p(1-2\log U/\log x)
       =2^r\Big(\prod_{j=1}^r x_j\Big)
           \int_{[0,1]^r}p^{(r)}(1-2\textstyle\sum_j h_jx_j)\,d\mathbf h.
 \tag{3}
\]
The last equality follows from repeated one-variable fundamental theorem of calculus, with the two minus signs canceling for each difference. \(X(n)=-w(n/N)Q_A(n)\). The polynomial \(p'\) is positive on \(0<y\le1\), since \(p'(y)=y^2(12-25y^2+14y^4)\) and the discriminant of the quadratic is negative. \(p''(y)=4y(6-25y^2+21y^4)\) is nonnegative for \(y\ge\sqrt{6/7}\). The explicit derivatives of orders three through seven are respectively \(24-300y^2+420y^4\), \(-600y+1680y^3\), \(-600+5040y^2\), \(10080y\), and \(10080\), all positive there. Thus \(Q_A\ge0\) for small enough \(g\), with identically zero \(r>7\). The possible exclusion \(\beta\mid N\) is retained; when bounding a main it costs \(N^{g+o(1)}\) weighted rows, negligible. The sup and total radial variation of \(Q_A\), extended only across the fixed central support, are bounded by a constant times \(q_A=\prod_{j=1}^r(\log p_j/L)\) for \(1\le r\le7\), as follows by differentiating (3).

Normalize the one-free-prime mark mass by
\[
 U_N=\frac1{J(N)}\sum_A\frac{1}{A}
       \int_0^N\frac{w(x/N)w((N-x)/N)Q_A(x)}
          {\log(x/A)\log(N-x)}\,dx.
 \tag{4}
\]
It is nonnegative. For one prime \(A=p_1\) the difference is \(2\log p_1/\log x+O((\log p_1/L)^2)\), and \(\log(x/A)/\log x=1+O(g)\). Mertens/PNT gives
\(\sum_{N^a<p\le N^g,p\nmid N}\log p/(pL)=g-a+o_N(1)\) and hence
\[
 U_N=2(g-a)+O(g^2)+o_N(1),\qquad
 \sum_A q_A/A\ll g+o_N(1).
 \tag{5}
\]
The summed contribution of every \(r\ge2\) in both assertions is \(O(\sum_{r=2}^7 g^r/r!)\) by nonnegative product majorization of available prime choices. The radial weights are the ones in (4); the \(\log(x/A)\) denominator is from the free genuine prime, not from the \(A\beta\) integer.

## 2. The actual \(X\)-by-\(S_H\) signed cross

Put \(\sigma=a^{4/5}\). We prove
\[
       [X,S_H]=-\lambda_a U_N M+o_{a\downarrow0}(aH)+o_N(H),
 \qquad
       \lambda_a=-\frac{e^{-\gamma_{\rm E}}}{a}
                  \int_0^{1/2} C'(v)\rho(v/a)\,dv
                =2-32a+O(a^2).
 \tag{6}
\]
Here \(\rho\) is the Dickman function, extended by zero at negative arguments, with right value \(1\) at zero. \(\sigma\gg g\) for small \(a\).

**Actual omitted collar.** Truncate \(S_H\)'s divisor at \(N^{1/2-\sigma}\). On the removed \(d\) with \(N^{1/2-\sigma}<d\le\sqrt m\), the cubic vanishing of \(C\) gives \(|C(\log d/\log m)|\ll\sigma^3\). For fixed \(A,d\) both high and target-unit, incompatible \((A,d)>1\) give no row, and otherwise \(A\beta+dE=N\) is a true lattice of length \(\asymp N/(Ad)\). An elementary two-form Selberg upper for \(\beta\) prime and \(E\) \(N^a\)-rough, sieving \(\beta\) to \(N^{.001}\), costs \(O(H/(aAd))\) with an absolute constant depending only on \(w\). Indeed the slope-unit rows have two distinct roots below \(N^a\) off \(N\), and one root above \(N^a\) for the prime form (assuming \(a<.001\)); primes dividing \(Ad\) are \(>N^a\) and the missing-root factor is \(1+o_N(1)\). The exact two-form singular multiplier below \(N^a\) is \(\ll \mathfrak S(N)\); the rounding costs are absorbed uniformly by the lattice length \(\gg N^{1/2-g}\), using Selberg index radius \(N^{.004}\) with an asymmetric sieve. In any dyadic interval of size \(\asymp d\) at this scale the elementary one-form upper gives \(\ll d/(aL)\) rough \(d\); hence their collar harmonic sum is \(O(\sigma/a)\). The physical collar cost is \(O(g \sigma^4 a^{-2}H)+o_N(H)=o(aH)+o_N(H)\) by (5), without ever dropping the true prime condition on \(\beta\).

**Boolean high condition in the actual prime variable.** On retained \(d\), require \(P^-(d)>N^a\) and \(P^-(E)>N^a\) in \(m=dE=N-A\beta\). The temporary dropping of squarefreeness of \(m\) costs \(O(N^{1-a+o(1)})\) by counting actual \(m\) divisible by a square of a prime \(>N^a\); all array weights are divisor-bounded even after later finite sieve expansions. The target-unit condition holds on the true rows since \(A\beta\) is target-unit. It suffices to keep \(d\) target-unit, to omit the \(p\mid N\) sieve roots, and to discard \(\beta\mid N\) as above. Fix \(A,d\) with \((A,d)=1\). For each squarefree sieve label \(\ell\) made of primes \(\le N^a\), all coprime to \(N\), the simultaneous divisibilities \(d\mid m,\ \ell\mid E\) give the single reduced progression
\[
              \beta\equiv N A^{-1}\pmod {d\ell}.
\]
Here \((d\ell,A)=1,(d,\ell)=1\) because \(A,d\) are high. Thus ordinary prime Bombieri–Vinogradov in \(\beta\) applies with level \(\ell\le N^{\sigma/4}\), since \(d\ell\le N^{1/2-3\sigma/4}\) and the true prime length is \(\asymp N/A\ge cN^{1-g}\). The radial weight including \(Q_A(x)C(\log d/\log(N-x))\) is treated by bounded-variation partial summation; its norm is \(O(q_A)\) uniformly. The actual prime discrepancies have usual divisor-bounded multiplicities under merging \(d,\ell\) (indeed the rough/small division is unique). Classical divisor-weighted maximal BV follows from ordinary BV at arbitrary log power and Cauchy with \(|\Delta(q)|\ll (N/A)\tau(q)^C/q\) in this range. For each \(A\) the error is \(O_B(q_A N/(A L^B))\) and \(\sum_A q_A/A=O(g)\) in the limit. The \(\beta\) arm remains a genuine prime in every step.

Use one-dimensional upper/lower fundamental sieve at \(s=\sigma/(4a)\) separately for the two signs of \(\mu(d)\). The applicable density \(g(p)=1/(p-1)\) at \(p\nmid N\) and \(0\) at \(p\mid N\) is exact for these reduced progressions. Its product is
\((1+o_N(1))e^{-\gamma_{\rm E}}\mathfrak S(N)/(aL)\), uniformly at fixed \(a\). The signed sieve cost before the harmonic cancellation is \(O(g a^{-2}e^{-c\sigma/a}H)=o(aH)\), because the unsigned \(d\) harmonic sum is \(O(1/a)\); this upper follows even from the Euler product over \(N^a<p\le N\). Thus no precision is claimed merely for a signed sieve without controlling the sign split.

**Exact continuum.** In the resulting main, \(\phi(d)^{-1}=(1+o_N(1))/d\) uniformly on high marks. Dropping the \(d\)-coprimality to \(AN\) requires only \(o_N(1)\) in the harmonic main: all newly admissible primes exceeding \(N^a\) have \(\sum_{p\mid AN,p>N^a}1/p=o_N(1)\), and for each such prime the rough \(d\) restricted harmonic sum is \(\ll1/(ap)\). Replace \(\log m\) by \(L\) in the argument of \(C\), but not in (4)'s radial density; the difference is \(O_a(L^{-1})\) summed harmonically and absorbed in \(o_N(H)\). The signed reciprocal measure of high squarefree \(d\), with \(v=\log d/L\), has in the fixed-\(a\), fixed-compact-angle limit the cumulative \(\rho(v/a)\) including the atom \(1\) at zero. This standard identity follows from the finite (degree \(\le v/a\)) prime Mertens convolution
\[
  \sum_{k\ge0} \frac{(-1)^k}{k!}
      \int_{\substack{x_i\ge a\\ \sum x_i\le v}}
                         \prod_i\frac{dx_i}{x_i} = \rho(v/a),
\]
the inclusion-exclusion integral form of the Dickman differential-delay equation. Repeated prime diagonals and \(p\mid N\) cost \(o_N(1)\) at fixed \(a\). Therefore the full \(C\)-harmonic main equals \(\int C(v)\,d\rho(v/a)=-\int C'(v)\rho(v/a)\,dv\), where integration by parts includes the atom at zero on the left and \(C(1/2)=0\). The removed cutoff interval has negligible signed mass by the superpolynomial Dickman bound as \(a\downarrow0\); it is supported at \(v\ge .49\). This gives (6), using \(C'(0)=-2,C''(0)=32\), \(\int_0^\infty \rho(u)\,du=e^{\gamma_{\rm E}}\), \(\int_0^\infty u\rho(u)\,du=e^{\gamma_{\rm E}}\) from \(u\rho(u)=\int_{u-1}^u\rho(t)\,dt\), and finite second moment. The radial factor after inserting prime density in \(\beta\) and the new \(1/(aL)\) is exactly (4) up to \(1+O(1/L)\) on central support. This proves the stated normalization.

## 3. Genuine reflected-prime upper and the union overlap

We need an upper bound, not a lower bound, on the positive array \([-X,P]\):
\[
        [-X,P]\le \bigl(4/(1-g)+o_N(1)\bigr)U_N M+o_N(H).
 \tag{7}
\]
The only integer variable for fixed \(A\) is again the genuine prime \(\beta\) on a central interval of size \(\asymp N/A\), with nonnegative smooth weight \(w(A\beta/N)w((N-A\beta)/N)Q_A(A\beta)\). Sieve \(m=N-A\beta\) to \(z_A=D_A^{1/2}\), \(D_A=(N/A)^{1/2}L^{-B}\) for a sufficiently large fixed \(B\). True prime \(m\) survives; the weights are the usual dimension-one upper linear sieve at \(s=2\), so \(F(2)=e^{\gamma_{\rm E}}\). The reduced-residue prime BV error is bounded by \(O_B(q_A N/(A L^K))\) for any prescribed \(K\) by taking \(B\) large. Local density at \(p\le z_A\) is \(1/(p-1)\) unless \(p\mid AN\), where the forbidden residue is absent or nonunit. The dimension-one upper-sieve hypothesis holds uniformly by ordinary Mertens, since deletions only decrease the ratio of reciprocal products; comparison with the original singular factor costs \(1+o_N(1)\) because all \(p\mid A\) exceed \(N^a\), and \(p\mid N\) above \(z_A\) have negligible reciprocal mass. Hence the sieve main is at most \((1+o_N(1)) \mathfrak S(N)/\log z_A\) times the unrestricted weighted prime-\(\beta\) integral for each \(A\). Since
\[
          \frac{\log m}{\log z_A}
                \le \frac{4}{1-g}+o_N(1),
\]
the true upper (7) follows after summation, with the same actual \(U_N\) as in (6). There is no estimate for the raw prime pair by independent prime modeling.

Finally \(0\le[X,X]\ll g^2H+o_N(H)\). In a pair, \(n=A\beta,\ m=B\gamma\) have unique giant primes and \((A,B)=1\), as both rows are target-unit. The literal progression \(A\beta+B\gamma=N\) has length \(\asymp N/(AB)\). Use the two-form Selberg upper to \(N^{.001}\) on the actual \(\beta,\gamma\) variables; the bound is \(O(H/(AB))\) per \(A,B\), with coefficient-root losses \(1+o_N(1)\) as above and rounding absorbed since the progression length is \(\gg N^{1-2g}\). Multiplying the positive radial envelope \(O(q_A q_B)\) and summing gives the claimed bound from (5). The both-giant overlap is subtracted exactly once in the ordered union, and the extra subtraction is bounded by its genuine upper, not its conjectural value.

## 4. Improved prime cross from Fouvry, and the exact combined lower bound

Recall that \(X(A\beta)=-w(A\beta/N)Q_A(A\beta)\) on the true \(A\beta\) rows, and \(Q_A\ge0\). Write \(X=X_1+X_{\ge2}\) by whether \(A=p\) is a single genuine prime or has at least two factors, and split \(U_N=U_1+U_{\ge2}\) by the identical actual partition in the radial normalization (4). Thus \(U_1=2(g-a)+O(g^2)+o_N(1)\), \(0\le U_{\ge2}\ll g^2+o_N(1)\). We replace just the prime-cross upper for \(X_1\) by
\[
 [-X_1,P]\le\left(\frac{18}{5(1-g)}+o_N(1)\right)U_1M+o_N(H).
 \tag{A}
\]
We use this for the fixed ratio \(g/a=c\). The two \(o_N\) statements in (A) may equivalently be read as a limsup, by letting positive fixed distribution and sieve slacks tend to zero after \(N\to\infty\).

### Weighted genuine switched source

On the singleton rows \(N^a<p\le N^g\) is prime and unit to \(N\), the other factor \(\beta\) is prime and unit to \(N\), and \(p\beta\asymp_w N\). It follows that \(\beta>p\) and the marking is unique. The ultra-giant cutoff is exactly \(p\le N^g\), independent of the radial variable. Use the nonnegative weight
\[
 W(p,\beta)=w(p\beta/N)w(1-p\beta/N)Q_p(p\beta).
\]
The cross in (A) is the positive sum of this weight restricted by primality of \(N-p\beta\). The unrestricted weighted source has mass
\[
 X_1^{\rm src}=\sum_{\substack{N^a<p\le N^g\\ p\ {\rm prime},\ (p,N)=1}}\frac1p
        \int_0^N\frac{w(x/N)w((N-x)/N)Q_p(x)}{\log(x/p)}\,dx+o_N(N/L).
 \tag{B}
\]
This follows from ordinary prime PNT and partial summation in the true \(\beta\) length \(\asymp_w N/p\), uniformly since \(p\le N^g\); exclusions \(\beta\mid N\) are negligible. On central support \(\log(N-x)/L=1+O_w(L^{-1})\), so \(\mathfrak S(N)X_1^{\rm src}/L=U_1M+o_N(H)\), with exactly the ledger's free-prime \(\log(x/p)\) rather than an integer \(\log x\) in both normalizations.

Use the [short-angle moving-target estimate](../gpt-zl-binary-complete-prime-semiprime-debit/README.md) on this singleton source. Explicitly choose fixed \(\nu>0\), level \(D=N^{5(1-g)/9-\nu}\) and sifting point \(z_*=\sqrt D\). Split \(p,\beta\) into a disjoint grid of relative mesh \(L^{-C}\) inside their dyadic boxes. Retain the exact interval for \(p\) and both coprimality restrictions, and majorize \(W\) by its supremum per cell. Variation on each cell is \(O_w(L^{-C})\) by smooth radial weights and the formula for \(Q_p\). Aggregate inflation is \(O_w(NL^{-C})\) because the source on retained cells has unique marking. Cells touching the radial support retain \(p\beta\asymp_w N\) after enlargement.

[Fouvry's Corollary 2(i), pp. 620, 632](https://www.numdam.org/item/10.24033/asens.1547.pdf) applies to each separated prime-product box. Its short Siegel–Walfisz factor is the genuinely interval-restricted prime \(p\), with exponent \(v=\log R/\log(4RS)\in[a+O_w(L^{-1}),g+O_w(L^{-1})]\), for dyadic scales \(p\asymp R,\ \beta\asymp S\). Thus \(D\) is admissible. The all-modulus SW check is the one in the companion: use ordinary maximal SW at polylog moduli and trivial bounds above a sufficiently large polylog; exclusions from \(N\) and from auxiliary coprimality with \(d_0\) remove at most \(O(L+\omega(d_0))\) primes. Use the lower endpoints of the fine retained boxes as \(R,S\); because the support stays a fixed distance above \(1/4\), each relevant box satisfies \(|N|\le4RS\) literally. The polylogarithmic number of cells is absorbed in the log precision.

The dimension-one upper sieve with \(s=\log D/\log z_*=2\) contributes \(F(2)=e^{\gamma_{\rm E}}\). Use the finite well-factorable order-one remainder decomposition at each fixed sieve accuracy, e.g. [Li–Liu Lemma 2.5](https://arxiv.org/html/2606.05224v1), and impose \((d,N)=1\) in Fouvry's own sum. The principal source residue count excludes products not coprime to \(d\). Replacing it by the full cell source costs \(o_N(H)\) even in absolute weighted sieve terms: for each prime \(q\ge N^a\) of a literal source product,
\[
 \sum_{\substack{d\le D\\q\mid d}}\frac1{\varphi(d)}\ll \frac{L}{q-1}.
\]
The positive cell majorants thus lose only \(O(NL^C N^{-a})\). The sieve product is \((1+o_N(1))e^{-\gamma_{\rm E}}\mathfrak S(N)/\log z_*\) uniformly in the even target. True opposite primes have size \(\asymp_w N\) and survive. The prime upper is therefore \(2(1+o_N(1))\mathfrak S(N)X_1^{\rm src}/\log D\), plus arbitrary small fixed relative sieve accuracy and \(o_N(H)\). Let the fixed slacks tend to zero and apply (B) to get (A). No prime cross is replaced by an independent-pair model.

### Exact signed replacement

Retain the old fixed-\(A\) prime upper for \(X_{\ge2}\), giving \(O(g^2M)+o_N(H)\) from \(U_{\ge2}\). The signed short-integer cross stays \([X,S_H]=-\lambda_a U_N M+o(aH)+o_N(H)\), \(\lambda_a=2-32a+O(a^2)\). The true overlap \(0\le[X,X]\ll g^2H+o_N(H)\) is unchanged. In the literal ordered union, this replaces the old bound rather than adding a second correction:
\[
 \begin{aligned}
 2[X,R_H]-[X,X]
 &\ge -2\bigl(18/[5(1-g)]-\lambda_a\bigr)U_1M-O(g^2H)-o(aH)+o_N(H)\\
 &=-\bigl(\tfrac{32}{5}(g-a)+o(a)\bigr)M+o_N(H)
 \end{aligned}
\]
for fixed \(g/a\). The independently priced, disjoint entire either-low net is \((64a+o(a))M+o_N(H)\). Their combined genuine subtotal is therefore at least \((38.4a+o(a))M+o_N(H)\) at \(g=5a\), improving the old \(32a\) lower by \(6.4a\) in the same region. For the general fixed ratio \(c=g/a\), the same displayed formula gives the claim, including \(c=10\). No bound for the actual both-large middle is implied.
