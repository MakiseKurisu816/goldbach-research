# Retaining the pair density on composite slots in the phased sieve

This is an addendum to [TPS](trilinear-sparse-phase.md), using the fixed-shift reduction of [TPM](trilinear-fixed-merge.md). It makes no change in either input note. We retain the original coprimality and roughness conditions on both slots in the opened coefficient at the true target N. The saving is an interpolation on a local factor in the **first term only**, not an application of Ramanujan at a fixed argument.

## 1. Claim

Use the variables, hypotheses on sequences and all scales in TPM §1, including $N/(\log N)^{12}\le X\le10N$, $L$ the length of the second factor, $k_*=\log_X K,\ l_*=\log_X L,\ u=\log_X U$ and $KL\asymp U$. Let $\vartheta=7/32$, $c_*=(.25-l_*)_+$. Require the first two lines of TPM (1), namely
\[
 |\log_X Q-.5|\le\epsilon,\quad .5+\lambda\le u\le.60,\quad
 .18\le l_*\le.31,\qquad
                       2u-1+\lambda\le\min(k_*,l_*),
\]
where $0<\lambda<10^{-4}$ and $0<\epsilon<\lambda/10^5$. Suppose
\[
 \begin{split}
    3u-1.5+\lambda&\le l_*,\\
    .5u+1.5l_*+c_*+\tfrac12\vartheta(u-.5)&\le .75-\lambda,\\
    2.5u+l_*+c_*&\le1.75-\lambda .                               \tag{1}
 \end{split}
\]
Then TPM (2) holds. **No prime support** on the l sequence or supplementary lower bound $u-.5\ge\vartheta l_*+\lambda$ is needed here. When $k_*\ge l_*$ the middle inequality follows with fixed slack: if $l_*\ge.25$ then $l_*\le7/24+o(1)$ by the last one and $u\ge2l_*-o(1)$. Substituting $u\le.7-.4l_*$, the second left side minus $.75$ is at most $1.25625l_*-.378125<-.011$. For $l_*\le.25$ even $u\le.60$ suffices. In particular $k_*=l_*=.29$ is strictly covered; at $k_*=l_*=7/24$ the last inequality is not.

## 2. A local singleton square at the original level

Use TPS §3 notation $z=l_1 l_2,\ (z,N B_f)=1$, $A=N/b$ with $b\mid N$, $n=h_1l_2-h_2l_1\ne0$, $e=(|n|,z^\infty)$, and $d\mid(A,|n|/e)$. At the Fricke cusp in TPM (7) put $A_0=A/d$. The Maass singleton satisfies
\[
 \sum_{|t_\pi|\le T}|c_{\pi,0}(\pm A_0 e)|^2\,d\omega_\pi
        \ll X^{o(1)} T^2 (1+\sqrt N/z)
                          e^\vartheta(e,z)^{1-\vartheta},          \tag{2}
\]
for $T\ge2$. This bound is useful for the term not gaining an inverse power of e in the large sieve. It implies the weaker bound with e in place of the last two factors as well.

For completeness apply Fricke unitarity to the whole squared sum first. At infinity use the orthonormalized old translates of newforms as in [TL §4](trilinear-variable-lift.md), [Assing–Blomer–Li (3.3)–(3.4)](https://arxiv.org/pdf/2005.13915#page=8). A newform F of conductor $z_1\mid z$ is normalized in the ambient level z. The orthonormalization coefficients cost $X^{o(1)}$, and there are only divisor-many choices of $z_1$ and of the translation $F_t(w)=F(tw)$, $t\mid z/z_1$. Its literal coefficient vanishes unless $t\mid A_0 e$, equivalently $t\mid e$ since $(A_0,z)=1$. In that case
\[
          c_{F_t,\infty}(\pm A_0 e)
                = \sqrt t\,\lambda_F(e/t)\,c_{F,\infty}(\pm A_0).
\]
This is multiplicativity on coprime arguments, not an unramified multiplication at a prime dividing $z_1$. At unramified primes the local factor on a power $p^a$ is at most $(a+1)p^{7a/64}$, and at ramified primes with trivial character it is a power of a local factor of modulus at most 1 (possibly zero). Thus the squared cost is at most
\[
   X^{o(1)} t(e/t)^\vartheta\le X^{o(1)}e^\vartheta(e,z)^{1-\vartheta}.
\]
This retains all powers of e, including those higher than their exponent at the level. For each fixed $z_1$ the unshifted F are orthonormal at the ambient level. Enlarge their squared sum at $A_0$ to the full basis by positivity and use [H4 (7)](hecke-fourth-lift.md) there. The factor is $T^2+\sqrt{A_0}/z$, not the pre-trace cost at $A_0 e$. This proves (2).

## 3. Two estimates on the same ordered pairs

After paying the equal pairs by the first line of (1) as in TPS, fix f and b and write $B_f=fb$, $l_1\ne l_2$, $l_1\equiv l_2\bmod B_f$. Both are units modulo $B_f$. For a common dyad $|n|\asymp D'$ put $\rho_D=D'/(HL)$ and use $b_n^{(e)}$ in TPS (5); it counts pairs of h variables on this support, with bounded phases allowed. Denote the sum over these ordered pairs and all their e by $\sum^*$. By TPS (6),
\[
             \sum{}^*\sqrt e\,\|b^{(e)}\|_2
                    \ll X^{o(1)} L^2 H B_f^{-1/2}\sqrt{\rho_D}.
                                                                    \tag{3}
\]
The other estimate is
\[
             \sum{}^*\sqrt{(e,z)}\,\|b^{(e)}\|_2
                    \ll X^{2\epsilon+o(1)} L^2 H B_f^{-1}.         \tag{4}
\]
Indeed write $l_i=g r_i$, $g=(l_1,l_2)$, $(r_1,r_2)=1$. Then $g\ll L/B_f$ by distinctness. With $v=h_1 r_2-h_2 r_1$ one has, with **all powers retained**,
\[
 \begin{split}
  (e,z)&=(|n|,z)=g(|v|,g r_1r_2)\\
       &\le g^2(|v|,r_1r_2)
          =g^2(h_1,r_1)(h_2,r_2).
 \end{split}
\]
No coprimality between g and either $r_i$ is being assumed. At fixed $l_1,l_2,n$, the multiplicity is $O(1+Hg/L)$ by the reduced linear equation. Summing the displayed gcd bound over the h pair by $\sum_{h\le H}(h,r)\le H\tau(r)$ gives
\[
    \sum_e(e,z)\|b^{(e)}\|_2^2
       \ll X^{o(1)}(1+Hg/L)g^2H^2 .
\]
The possible e per pair have cardinality $X^{o(1)}$ by the polynomial-range smooth-divisor bound of [OST §3](one-smooth-trilinear.md). For fixed g the number of ordered l pairs is $O(L^2/(B_f g^2))$, since $(g,B_f)=1$ and $L/g\gg B_f$. Cauchy in e, then the g sum, gives (4), using
\[
       \sum_{g\ll L/B_f}\frac{(1+Hg/L)^{1/2}}g
           \ll X^{o(1)}(1+\sqrt{H/B_f})\ll X^{2\epsilon+o(1)}.
\]
Here $f\gg F/(\log N)^{O(1)}$ and $H/F\ll X^{2\epsilon+o(1)}$ are precisely the estimates before TPM (4).

## 4. The first term and the unchanged costs

For the first term of TPS (5), replace $\sqrt e$ by $e^{\vartheta/2}(e,z)^{(1-\vartheta)/2}$ by (2). Apply Hölder with respective powers $\vartheta,1-\vartheta$ to the **same** sum (3)–(4). It is now
\[
       \ll X^{2\epsilon+o(1)}
                 L^2H\, B_f^{-1+\vartheta/2}\rho_D^{\vartheta/2}.   \tag{5}
\]
The factor $\rho_D^{\vartheta/2}$ absorbs exactly the exceptional short-dyad power $7/64$; the factor $\sqrt{\rho_M}$ still comes from $\sqrt M$. In the other two terms keep the original weaker singleton cost $\sqrt e$ and hence the two estimates of TPS §4 without any changes. This is legitimate by splitting the positive upper terms after the two spectral norms.

Restoring $U\sqrt M/B_f$ with $M\ll X^\epsilon B_f L$ in (5), and allowing the common factor $X^{c_*+130\epsilon+o(1)}$, the first cost is at most
\[
 U L^{5/2} H \sum_{f\asymp F\ \mathrm{up\ to\ log\ factors}}
                        B_f^{-3/2+\vartheta/2}
             \ll X^{o(1)} U L^{5/2} H F^{-1/2+\vartheta/2}.
\]
Relative to $U^2 L/F$ its exponent is at most $.5u+1.5l_*-.75+c_*+\vartheta(u-.5)/2+140\epsilon+o(1)$. Together with the unchanged terms and equal-pair cost this proves the claim. It requires the same physical fixed N and coefficient hypotheses as TPM; it does not assert an unrestricted modulus comparison for arbitrary dependent weights.
