# An asymmetric delta kernel for the fixed-target quadratic term

Keep the [balanced triple weight and full ordered normalization](balanced-triple-pointwise-character-dispersion.md), with $`H=C_NN/L^2`$, $`L=\log N`$, and $`b(m)`$ supported on the original central unit rows. This note changes the smoothing scale. It gives an **exact** description of the large-modulus quadratic piece by reflection of real residue counts, without any short-frequency parameter. The deletion of the small-modulus nonprincipal part uses the same **Dirichlet GRH** prime input as the preceding note. It is a fixed-target result, not an average over even targets.

Take a sufficiently large fixed $`B_0`$ and put
$$
 U=\sqrt N L^{B_0},\qquad V=N/U,\qquad
 C_U=\sum_{j\ge1}\omega(j/U)
$$
with the same smooth nonnegative $`\omega\in C_c^\infty(1,2)`$ of integral one. The divisor delta identity holds with $`U`$ in place of $`\sqrt N`$ for every integer $`h`$, including zero:
$$
 1_{h=0}=C_U^{-1}\sum_{d\mid h,d\ge1}
               \{\omega(d/U)-\omega(|h|/(dU))\}.
 \tag{1}
$$
For $`h\ne0`$ use the divisor involution; for zero the second term is identically zero. If $`|h|\le N`$, **every** $`d`$ in the second term satisfies $`d<V`$. On writing $`d=qj`$, all its contribution is therefore on $`q\le V`$. For $`V<q\le2U`$, only the first term of (1) survives, and its weight is independent of $`h`$. Define
$$
       a_q=\frac1{C_U}\sum_{j\ge1}\frac{\omega(qj/U)}j\ge0.
 \tag{2}
$$
These weights satisfy $`a_q\ll1/U`$, uniformly. The factor $`1/q`$ from the Ramanujan expansion has not been included in (2); it cancels against the finite Fourier normalization below.

## Remove the small-modulus nonprincipal part

With $`s=V/q`$ and $`s_U=U/q`$, the small-modulus Fourier kernel is the transform of
$$
 w(v)\,\frac{N}{qC_U}\sum_{j\ge1}
                    \frac{\omega(j/s_U)-\omega(|v|s/j)}j .
$$
For $`q\le V`$, $`s\ge1`$ and $`s_U\ge s`$. The Poisson argument for the [symmetric kernel](balanced-triple-pointwise-character-dispersion.md#an-exact-kernel-with-no-farey-endpoints) applies with $`s_U`$ in the constant-grid error and $`s`$ in the rapidly decaying profile. The transform is therefore $`O_J((1+|t|/s)^{-J})`$, and tends to one for fixed $`t`$ when $`s\to\infty`$. For $`q>V`$, we may represent the constant-in-$`h`$ coefficient on the original range by multiplying that constant by $`w(v)`$; the transform then has bound $`O_J((V/q)(1+|t|)^{-J})`$.

For $`q\le V`$, keep all the common-divisor strata in the character expansion of the preceding note. By its additive second moment (4), the squared weighted norm of the nonprincipal part on these moduli is
$$
 \ll_\delta L^{C_1}\sum_{q\le V}\varphi(q)(1+V/q)
 \ll_\delta V^2 L^{C_1}.
$$
Here the weighted norm has the factor $`N^{-1}`$ as in that note; the finitely many possible common-divisor strata (bounded in terms of $`\delta`$) are harmless. For the principal part its squared weighted norm on $`q\le V`$ remains $`O_\delta(NL^{C_2})`$: expand its Ramanujan sum into divisors $`d\mid q`$, and use the additive period $`N/d`$, which is longer than the kernel scale $`V/q`$. By Cauchy, increasing the fixed $`B_0`$ gives an $`o(H)`$ bound for *both* the quadratic nonprincipal term and the mixed term on $`q\le V`$, since $`V=\sqrt N L^{-B_0}`$.

The principal square still contributes $`(2d_\delta(B)^2+o(1))H`$. To check the changed scales, for $`q\le N^{\delta/2}`$ one has $`V/q\to\infty`$ uniformly, so the scaled Fourier principal calculation from the preceding note is unchanged. For $`q>N^{\delta/2}`$, the integrated bound on the principal square, including its Ramanujan multiplier, is at most
$$
 N(\log N)^{O(1)}\sum_{N^{\delta/2}<q\le2U}
              \frac{\tau(q)^2(q,N)}{\varphi(q)^2}
          \ll_\delta N^{1-\delta/2+o(1)} .
$$
The large-modulus kernel bound above is no larger than the bound needed for this tail. Thus neither the longer primal cutoff nor the shorter dual cutoff changes the main constant.

## The remaining quadratic term is a real residue energy

For each $`q`$, let $`m_q(r)=\sum_{m\equiv r\bmod q}b(m)`$ and let $`p_q(r)`$ be its orbit average under multiplication by units:
$$
 p_q(r)=\frac1{\varphi(q)}\sum_{u\bmod q}^{*}m_q(ur).
$$
Set $`f_q=m_q-p_q`$. Let $`\mathcal P_q`$ be the orthogonal projection, for the usual unnormalized sum inner product on $`\mathbb Z/q\mathbb Z`$, onto additive frequencies $`a\bmod q`$ with $`(a,q)=1`$. Define the real vectors $`Y_q=\mathcal P_q f_q`$ and $`D_q=\mathcal P_q p_q`$. The Fourier coefficients of $`p_q`$ at the reduced numerators are all equal to the full principal term (including nonunits); those of $`f_q`$ are exactly the nonprincipal part. Write $`J_Nf(r)=f(N-r)`$ on this residue space. The projection is invariant under frequency negation and commutes with $`J_N`$.

For $`q>V`$, applying finite Fourier inversion to (1) after the Ramanujan expansion gives a contribution of
$$
 a_q\,\langle D_q+Y_q,\ J_N(D_q+Y_q)\rangle
$$
to the actual unnormalized pair count. In particular the large-modulus quadratic part is exactly
$$
 \mathcal Q(N)=\sum_{V<q\le2U} a_q \langle Y_q,J_NY_q\rangle
       =\sum_{V<q\le2U}a_q\left(
          \|Y_q\|_2^2-\tfrac12\|Y_q-J_NY_q\|_2^2\right). \tag{3}
$$
No frequency integral or model density occurs in (3). The square defect is nonnegative, but it is **subtracted**. We consequently have
$$
 [B,B]=2d_\delta(B)^2+
   \frac{\mathcal Q(N)+2\sum_{V<q\le2U}a_q\langle D_q,J_NY_q\rangle}{H}+o(1).
 \tag{4}
$$
There is no claim that the whole bracket is positive semidefinite. Formula (3) identifies the exact obstruction as the antisymmetric part of the centered residue counts under $`r\mapsto N-r`$.

As an additional deletion within (3), any modulus subfamily of size $`O(UL^{-A})`$ with $`A`$ sufficiently large contributes $`o(H)`$. Indeed character orthogonality and the untwisted instance of the same GRH estimate bound $`\|Y_q\|_2^2\ll_\delta NL^{C_3}`$ at each $`q`$: on each common-divisor stratum divide the reduced-numerator square sum by $`q`$, apply $`\sum_\chi|\tau(\chi)|^2=\varphi^2`$ at its modulus, and sum the bounded number of strata. Since $`a_q\ll1/U`$ this proves the claim by Cauchy on the residue space. For example, moduli divisible by a square $`d^2`$ with $`d>L^A`$ can be discarded in (3), by the elementary count $`\ll U/L^A`$; this does not discard the typical squarefree moduli.

A lower bound exceeding $`-.499998H`$ for the sum of the two displayed remainder pieces in (4) is still needed to pass the balanced-triple model discriminator. In particular the real residue formula does not on its own compare the antisymmetric energy with the full variance, nor prove the strong Goldbach conjecture.
