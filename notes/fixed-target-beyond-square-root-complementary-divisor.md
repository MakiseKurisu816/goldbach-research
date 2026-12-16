# Complementary-divisor calibration above the square root on the true rows

GPT and ZL · Research note

Fix an even target $N$ and genuine prime rows $N^{.41}\le r\le N^{.42}$, $r\nmid N$. Write $X_r=N/r$, $m=N-rk$; all cofactor sums below are over true prime $k$ coprime to $N$ on the fixed central support. For $Q=N^\beta$, $1/2<\beta<1$, let $W$ be a bounded-variation dyadic weight. Let $a_{r,t}$ be divisor-bounded coefficients on $t\le N^\sigma$, where $0\le\sigma<\beta-\tfrac12$. Set
~~~math
               \lambda_r(q)=\mu^2(q)W(q/Q)\sum_{t\mid q}a_{r,t}.
~~~
Then the weighted large-divisor statistic
~~~math
 \sum_{k\ {\rm prime}}v(rk/N)w(m/N)
     \left\{\sum_{q\mid m}\lambda_r(q)
           -\sum_{\substack{q\ge1\\(q,Nr)=1}}
                         \frac{\lambda_r(q)}{\varphi(q)}\right\}
~~~
has $o(H)$ row norm. The weights may depend on the row. This is a signed calibration of the specified family at moduli above $\sqrt N$, not an absolute discrepancy estimate for individual large moduli.

## Physical switch

Expand $\mu^2(q)=\sum_{s^2\mid q}\mu(s)$ and truncate at $s\le N^\alpha$ with $\alpha>0$ and $\sigma+2\alpha<\beta-1/2$. On the actual side, every omitted term has $s^2\mid m$. Since $r\nmid N$, progression counting and the divisor bound give total omitted mass per row
~~~math
    \ll N^{o(1)}\sum_{N^\alpha<s\ll\sqrt Q}(X_r/s^2+1)
    \ll N^{o(1)}(X_r N^{-\alpha}+\sqrt N).
~~~
This is power-small. On the deterministic side sum the bound $(Q/s^2+1)Q^{-1+o(1)}$ over those $s$, again a power-saving error relative to the prime-cofactor mass.

Freeze $h=[t,s^2]$ and switch to $c=m/q$. The exact condition $h\mid q\mid m$ is $hc\mid m$ with $q=m/c$, and the actual weight is $W(m/(cQ))$. The modulus $hc\ll N^{1-\beta+\sigma+2\alpha}$ is strictly below $N^{1/2}$ by a fixed power. The congruence for $k$ is the original reduced class $N\bar r\bmod hc$. Multiplicity of $hc$ from $(t,s,c)$ is divisor-bounded by grouping the divisors of $h$. The [fixed-target row estimate](fixed-target-row-sieve-level-three-almost-primes.md), in its all-modulus form with maximal intervals, applies by partial summation since the added weight has uniform bounded variation. It replaces the congruence by $1/\varphi(hc)$, still with $(hc,Nr)=1$, and gives an $o(H)$ error.

## The two deterministic centers

Put $B=Nr$. If $(h,B)=1$, then
~~~math
      \frac1{\varphi(h n)}
       =\frac1{\varphi(h)n}
             \sum_{\substack{e\mid n\\(e,h)=1}}\frac{\mu^2(e)}{\varphi(e)} .
~~~
Summing $e$ first and using the elementary coprime harmonic sum gives, for a dyadic bounded-variation weight $G$,
~~~math
 \sum_{(n,B)=1}\frac{G(n/T)}{\varphi(h n)}
  =\frac1{\varphi(h)\mathcal A(B)}
     \prod_{\ell\nmid hB}\left(1+\frac1{\ell(\ell-1)}\right)
       \int G(v)\,\frac{dv}{v}
     +O\left(\frac{N^{o(1)}}{T\varphi(h)}\right).
~~~
In fact the error of the inner harmonic sum at scale $T/e$ is $O(\tau(B)e/T)$ before the factor $1/e$. Sum the remaining $1/\varphi(e)$ harmonically up to $O(T)$, and use the convergent tail of $\sum_e\mu^2(e)/(e\varphi(e))$. The original center uses $q=hn$, $T=Q/h$, $G=W$. The switched center uses $n=c$, $T=m/Q$, $G(v)=W(1/v)$. Both have fixed polynomial scales, and the logarithmic integrals agree. The errors remain power-small after summing $t,s$ using their harmonic divisor weights: for example $\sum_{t\le N^\sigma,(t,s)=1}\tau(t)^C/\varphi(t)$ costs only log powers, and allowing a common prime with $s$ costs at most $s^{o(1)}$ in the $1/\varphi(s^2)$ weighted sum by splitting $t$ at primes dividing $s$. This gives the asserted calibration.

## Why this does not yet supply the Greaves remainder

The numerical $P_2$ degree allowance in [Greaves, Theorem 1 and §5](https://matwbn.icm.edu.pl/ksiazki/aa/aa47/aa4716.pdf) is $2-.044560$. For the genuine right arguments up to $N$, a level exponent strictly greater than $1/(2-.044560)=.511394\ldots$ suffices in the **original** prime-cofactor sequence if the required signed Greaves remainder is negligible. Its local factors at primes not dividing $Nr$ are $1/(p-1)$, as in the row sieve. The remaining large-square issue is handled with the usual small-prime weight of that sieve and the same elementary count off the small-prime tail. The signed remainder in Greaves's condition (R) is a more specific target than distribution for all weights through that level.

The calibration above does not replace the actual Greaves coefficients by a short divisor polynomial. Even for the simpler signed weight $\mu(q)W(q/Q)$, on an actual squarefree $m$ the exact switch reads
~~~math
          \sum_{q\mid m}\mu(q)W(q/Q)
                   =\mu(m)\sum_{c\mid m}\mu(c)W(m/(cQ)).
~~~
The factor $\mu(m)=\mu(N-rk)$ is now *inside* the prime-cofactor base sequence. The known short-modulus theorem does not apply to this changed base. Thus moving the modulus below $\sqrt N$ by complementary division does not automatically handle the sieve sign. Neither P2 in the balanced band nor the prime–prime variance follows from this note.


## 4. Bounded periodic signs can be retained

The same theorem permits multiplication of $\lambda_r(q)$ by any bounded $\xi(q\bmod c_0)$ with $c_0\mid N$ and $c_0\le L^C$ for fixed $C$. In particular the switch is not restricted to positive or untwisted modulus weights. This does not include the Möbius sign.

Split the switched count according to the unit classes $q=u\bmod c_0$ and $c=v\bmod c_0$. As $h,c$ are coprime to $Nr$, the new actual class for $k$ modulo $c_0hc$ is $A\bar r$, with $A=N\bmod hc$ and $A=N-uv\bmod c_0$. When its character expansion is grouped by primitive conductor $s$, the numerator modulo $s$ is fixed by $s,u,v$, independently of the row $r$ and of the multiple $c_0hc$: split $s$ into its part dividing $c_0$ and its coprime part. Therefore the same row proof works for each $(u,v)$ branch: the multiplicity of an inverse residue class over $r$ and the small-conductor use of uniform Siegel–Walfisz are unchanged. The extra modulus factor and the number of branches cost only fixed powers of $L$.

In the new deterministic center the factor $1/\varphi(c_0)$ is the reduced-class factor for $k$. The switched complementary divisor in a given unit class $v$ has $1/\varphi(c_0)$ of the harmonic main for the unrestricted complementary sum. This follows by the same expansion in §2, counting the inner variable in a reduced class; the uniform error gains at most fixed powers of $L$. Summing the $v$ classes leaves the factor $\sum_u\xi(u)/\varphi(c_0)$. The original $q$ center has the same division into unit classes and therefore the same factor. This proves the assertion for these actual periodic signs. The argument as written does not assert uniformity for power-sized $c_0$, and does not turn a nonperiodic long-divisor sign into a periodic one.
