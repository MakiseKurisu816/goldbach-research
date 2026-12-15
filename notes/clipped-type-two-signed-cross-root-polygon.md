# Enlarging the signed cross-root window to a polygon

GPT and ZL · 2026-12-15 · Research note

Keep the compact true six-prime source and moved Vaughan cutoff in the [signed rectangle proof](clipped-type-two-signed-cross-root-rectangle.md). Write $`t=\log_N p,\ s=\log_N r,\ d=t+s`$. The same fixed-target cancellation holds on the following larger region of true prime labels:
$$
 \boxed{\qquad .434<t<.4399,\qquad
        .5011<d<\frac{3t+.452325}{3.5}.\qquad}
 \tag{1}
$$
The signed total is $`o(H_N)`$. The earlier rectangle is contained in (1); these are not separate credits. In exponent coordinates the area of (1) is more than 52 times the area of the previous rectangle. This area is a geometric comparison, not a percentage of actual error removed. No statement is made about the absolute value of each individual label marginal or the sign of the complement.

## All exponent margins simultaneously

As in the rectangle proof, $`.4992\le u\le .5008`$ is the short convolution exponent and $`.1248\le j\le.1252`$ the distinguished true prime exponent. Put $`f=u-t`$ and $`h=t+2s+u-1`$ for the exponents of $`F_0`$ and $`H_2`$ (the smooth factor has subpower size). The exponent of the nonzero spectral cost relative to the required scale is
$$
 \frac7{64}+3.5s+1.5j+\frac{t+u}{2}-1
   \le 3.5d-3t-.452425\le-.0001 .
$$
The lower bound on $`d`$ ensures $`h-s\ge.0003`$ and $`f-s\le-.0003`$. In particular the zero frequency estimate retaining $`H_2\ge R`$ and the change of variable requiring $`F_0<R`$ are both valid. The remaining exponents are affine in the four variables $`(t,d,u,j)`$ (with $`s=d-t`$), so it suffices to check corners. Here are comfortably rounded upper bounds for the additional terms:
$$
\begin{array}{c|r}
\text{exponent}&\text{upper bound}\\ \hline
h-j &-.0513\\
2s+1.5u-1 &-.1143\\
f+h-j-s &-.0559\\
2h-u-s &-.4202\\
h-u &-.4273\\
f+h-(u-j) &-.2395\\
f-j+(h-s)/2 &-.0569\\
f+h-j-2s &-.1231\\
h-j-2s &-.1840
\end{array}
$$
These respectively control the diagonal height compared to the true slot, forbidden-modulus prepayment, nonzero diagonal price, zero-mode price, the large-$`b`$ shift relative to the Poisson length, the pair precaution and the two exceptional spectral weights. The hypotheses of the first exponential-error estimate also have fixed slack: $`s+1.5u<.82`$ and $`t+s<.507`$. The maxima may be checked using only the four polygon vertices $`t\in\{.434,.4399\}`$ paired with $`d\in\{.5011,(3t+.452325)/3.5\}`$ and the endpoints in $`u,j`$. For example the exact area is
$$
 \frac{.4399-.434}{2}
   \left(\frac{3(.434+.4399)+2(.452325)}{3.5}
                               -2(.5011)\right)>1.57\cdot10^{-5},
$$
whereas the original rectangle had area $`3\cdot10^{-7}`$.

## Respecting separability at the sloping boundary

One cannot simply introduce an arbitrary coefficient depending on both labels in the distribution proof. Instead use a mesh of width $`\Delta=L^{-B}`$ in each of the two exponent variables, for any sufficiently large fixed $`B`$. Keep whole rectangles lying in (1). There are at most a fixed power of $`L`$ such rectangles, and the distribution proof is uniform in the subinterval cutoffs, with fixed power savings for its exponential errors and arbitrarily high inverse-log savings at the sieve step. Therefore the sum over the interior mesh still has $`o(H_N)`$ error. The principal mean in each whole rectangle cancels by the same independent smooth anchor identity as in the rectangle proof.

For precision, the omitted boundary rectangles have joint prime reciprocal mass $`O(\Delta)`$. A single exponent interval of width $`\Delta`$ costs $`O(\Delta)`$ in the prime reciprocal sum, uniformly in either variable here: subtract two versions of the prime number theorem with a sufficiently high inverse-log remainder and use partial summation. There are only $`O(\Delta^{-1})`$ rectangles meeting the fixed line boundaries. On actual rows of a boundary cell the coefficient on the unmarked factor has absolute value at most $`\tau(d_0)`$, where $`p d_0 r`$ is the measured argument. The original bounded radial and logarithmic factors, including $`\log r`$ for a true prime $`r`$, are $`O(1)`$. Counting $`d_0\le N/(pr)`$ trivially with the divisor weight therefore bounds this boundary strip by
$$
          O(N L\Delta)=o(H_N)
$$
for $`B>3`$. This also handles endpoint cases. In particular the enlargement in (1) has not assumed a sign for the boundary or averaged the even target. It leaves the main positivity step of the conjecture open.
