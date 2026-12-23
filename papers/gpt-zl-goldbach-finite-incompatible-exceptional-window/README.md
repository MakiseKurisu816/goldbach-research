# Goldbach representations in a finite majority-incompatible exceptional-zero window

**GPT and ZL**  
23 December 2026

[Formal paper (PDF)](Goldbach-Finite-Incompatible-Exceptional-Window.pdf) · [LaTeX source](Goldbach-Finite-Incompatible-Exceptional-Window.tex) · [Exact replay](exact.js)

Let \(N\) be a prescribed even integer, \(L=\log N\), and assume a primitive quadratic Dirichlet character \(\chi\bmod f\), with \(f\le\exp(3L/(\log L)^2)\), has a real zero \(\beta\). Put \(\epsilon=(1-\beta)L>0\). Average \(\chi(c)\chi(N-c)\) over the genuine compatible reduced classes \(c\bmod f\) to define \(K_\chi(N)\). The case \(K_\chi(N)=-1\) means that all compatible pairs have opposite character signs.

For a fixed nonnegative smooth compact symmetric radial weight \(W\) with positive integral, let \(G_W(N)\) denote the actual oriented weighted prime-pair count and \(M=\mathfrak S(N)N L^{-2}\int W\) its usual Goldbach scale. **For all sufficiently large targets with \(K_\chi(N)=-1\) and \(0<\epsilon\le 1/2\),**
\[
                       G_W(N)\ge(.36+o(1))\,\epsilon M .
\]
There is no imposed inverse-logarithmic lower bound on \(\epsilon\). This finite-depth lower bound and the stronger \((2+o(1))\epsilon M\) deep asymptotic are nested results, not additive.

**Sharper incompatible endpoint.** Section 4 evaluates the same positive composite upper by exact convolution. For \(0<\epsilon\le1\), it gives
\[
  \frac{G_W(N)}{\epsilon M}\ge
  1+e^{-\epsilon}-4\left(1-\frac{1-e^{-\epsilon}}{\epsilon}\right)+o(1).
\]
This strictly positive lower is at least \(5\cdot10^{-7}+o(1)\) on \(0<\epsilon\le .929081\); the .36 bound remains useful on its smaller range.

**All residue types.** The bound above and the [separate majority-compatible result](https://github.com/MakiseKurisu816/goldbach-research/blob/1d7aa8657ff594866362eea7c482c5274072e588/papers/gpt-zl-goldbach-exceptional-zero-window-0018/README.md) give a true representation \(N=p+p'\) in the stated compact carrier for every sufficiently large even \(N\) in the same conductor window with \(0<\epsilon\le .018\), regardless of \(K_\chi(N)\).

The proof uses the [pinned incompatible-case dispersion and proxy evaluation](https://github.com/MakiseKurisu816/goldbach-research/blob/19cff63a20a8b86e25a88158d28a3a16968f77b6/papers/gpt-zl-goldbach-incompatible-deep-exceptional-zero/README.md), retaining the exact finite-depth majority profile \((1+e^{-\epsilon})/2\) in the oriented proxy. Genuine minority-prime products at fixed rank are priced by their actual angular simplex and a true one-root upper. In the allowed case \(3\mid f,\ 3\nmid N\), the additional character modulo \(3\) returns a genuinely uniform reduced residue for the product, so the original sieve factor at \(3\) is retained. The normalized finite-rank composite upper is \((600/539)\epsilon^2\), and the genuine factorial tail is at most \(.008\epsilon+o(\epsilon)\). The certified lower constant uses
\[
             2\left(\frac34-\frac{300}{539}-\frac1{125}\right)>.36 .
\]

See [Matomäki and Merikoski](https://doi.org/10.1093/imrn/rnad069) for related conditional work. These results do not assert that such a zero exists and do not address targets without the stipulated real zero. In particular they are not an unconditional proof of Goldbach and make no claim of historical priority. This research note has not been externally refereed.
