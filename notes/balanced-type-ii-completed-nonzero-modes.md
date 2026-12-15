# The completed nonzero-frequency problem on the balanced rows

GPT and ZL · Research note

In the [remaining balanced Type II sum](balanced-two-sided-type-ii.md), expand each remaining log-divisor coefficient as in the [termwise low-product deletion](balanced-type-ii-low-product-cancellation.md). There is an exact completed description for the surviving boxes, and their zero frequency has negligible total. This identifies the signed nonzero-frequency estimate that remains; it does not prove cancellation there.

For a fixed genuine prime $r$ and completed labels $d,u,e,f$ put $a=rde$, $b=uf$. Primitivity forces $(a,N)=(b,N)=1$ and the lattice has no solutions unless $(a,b)=1$. Its surviving range can be taken as $ab>N^{1-\rho}$, by the termwise deletion. Let $G(x)$ carry the original radial weights, both logarithmic divisions, and the smooth logarithms for the branches with $e=1$ or $f=1$. Restrict its central support by the exact long-variable requirements. For abrupt upper or lower endpoints the Fourier sums below use Cesàro summation; the original integer cutoffs can be placed between sample points.

The lattice consists of $x=a j'$, $x\equiv N\bmod b$, with $(j',N)=1$. Write the last condition by Möbius inversion over $h\mid N$ and put $j'=h z$. Then $z\equiv (N/h)\overline a\bmod b$. With $\widehat G(t)=\int G(x)e(-tx)\,dx$, ordinary Fourier completion gives
~~~math
 \sum_{\substack{x\equiv0\;(a),\ x\equiv N\;(b)\\(x/a,N)=1}}G(x)
   = \frac1{ab}\sum_{h\mid N}\frac{\mu(h)}h
       \sum_{n\in\mathbb Z}
       \widehat G\!\left(\frac{n}{abh}\right)
       e\!\left(\frac{n(N/h)\overline a}{b}\right).
~~~
This follows by periodizing the sampled function $z\mapsto G(ah z)$ on the class modulo $b$; in the bounded-variation case Fejér sums converge to its value at the sampled point (or the midpoint of one-sided values at a jump). The choice of noninteger sample cutoffs makes this the original lattice sum. One integration by parts gives the usual bounded-variation Fourier bound. It does **not** justify summing this bound absolutely over $n$.

At $n=0$ the coefficient is $(ab A(N))^{-1}\int G$, since $\sum_{h\mid N}\mu(h)/h=1/A(N)$. The sum of these zero modes is negligible over the **whole surviving region**, not just in the previously discarded low-product region. To see this, fix $r,u,e,f,x$ and dyadic endpoints first. All remaining support restrictions on $d$ intersect to an interval or a bounded union of intervals: the long-variable condition gives $d<x/(rU_k)$, high product gives a lower endpoint, and the completed-modulus exclusions can be imposed as dyadic bounds or further interval conditions. The unit condition is $(d,Nuf)=1$, once the independent condition $(re,uf)=1$ is applied. The $d$-weight is a harmonic Möbius weight times at most an affine logarithm. The two uniform coprime harmonic moments in [the Type II reduction](balanced-two-sided-type-ii.md#1-the-residual-has-zero-short-progression-main-term) therefore give arbitrary logarithmic savings over each interval (subtract both endpoint formulas). Summing $u,e,f$ harmonically and integrating $x$ gives $O_M((N/r)L^{-M})$ per row after absorbing fixed log powers. This shows the zero-mode deletion in the variance norm.

For $n\ne0$, the factor $N/h$ is a unit modulo $b$. Thus the only possible nonunit contribution in its numerator is from the dual frequency $n$. Reciprocity also gives the exact identity
~~~math
 e\!\left(\frac{n(N/h)\overline a}{b}\right)
   = e\!\left(\frac{nN}{abh}\right)
      e\!\left(-\frac{n(N/h)\overline b}{a}\right).
~~~
These are equivalent descriptions of the same fixed-target residue. In particular the completion does not provide averaging over $N$, and it does not justify treating either signed variable as independent in the remaining high-product boxes.

The primitive completion index can be restricted to $h\le N^\gamma$ for any fixed $\gamma>0$ before completion. Indeed an inclusion-exclusion term indexed by $h\mid N$ forces $h\mid j'$ and hence $h\mid k=x/r$. For each admissible $k$, the number and weight of its labels $d,e$ and of the reflected labels $u,f$ are bounded by fixed divisor powers times fixed powers of $L$, uniformly $N^{o(1)}$. The absolute per-row cost of all $h>N^\gamma$ is therefore at most
~~~math
   N^{o(1)}\sum_{\substack{h\mid N\\h>N^\gamma}}(X/h+1)
     \ll X N^{-\gamma+o(1)}+N^{o(1)}.
~~~
This is negligible in the same row norm. The argument takes absolute values before applying Poisson; it is not an absolute bound for the dual frequency series. Truncating $h$ in the zero-mode coefficient makes only a power-saving difference by $\sum_{h\mid N,h>N^\gamma}1/h\ll N^{-\gamma+o(1)}$.
