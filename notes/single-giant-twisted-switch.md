# A twisted three-variable switch with a growing prime conductor

This is a version of the [collapsed Hecke switch (CHS)](collapsed-hecke-switch.md) for an actual Dirichlet character in the long divisor slot. The character need not have logarithmically small conductor. We keep track of the conductor both in completion and in the spectral trace. There is no use of a prime number theorem for this character.

## 1. Local statement

Fix \(0<\lambda<10^{-7}\). Write \(L=\log N\), and let
\[
   N^{\lambda/2}\le \ell\le N^\lambda
\]
be prime. Let \(\psi\) be any **nonprincipal even** character modulo \(\ell\). Use positive integers \(a,c\) with
\[
 (a,c)=1,\quad (\ell,ac)=1,\quad ac\le N^{.5-8000\lambda},
                    \quad (N,ac)\le N^{2\lambda}.
\]
Put \(S=cX,\ V=N/(aR)\). Assume
\[
          X\le T,\quad N/L^{10}\le cXT\le 10N,\qquad
                    X,T,R,V\ge N^{.02}.
\]
Use smooth weights \(W_i\) supported on fixed compact positive dyadic intervals with each fixed derivative bounded by a fixed log power, such that \(cxt<N\) on the support in x,t. In the following \(u=cx\); the additional restriction \(\ell\nmid x\) is intentional. Then
\[
 \begin{split}
  &\sum_{\substack{x,t,v\ge1\\(u,av)=1,\ \ell\nmid x}}
   W_1(x/X)W_2(t/T)W_3(v/R)\psi(v)
    \left(1_{av\mid N-ut}-\frac{1_{(t,av)=1}}{\varphi(av)}\right)\\
  &\hspace{36mm}\ll_\lambda\frac{N}{ac}N^{-100\lambda}.              \tag{1}
 \end{split}
\]
Constants can depend on the fixed support and derivative bounds. No constraint \((v,N)=1\) is present. We allow \(\ell\mid N\). On replacing the even character by the constant weight 1 on **all integers** and omitting \(\ell\nmid x\), the untwisted calculation is the original CHS (4), with its specified power saving; (1) does not assert uniformity for varying weights of v unrelated to \(\psi\).

## 2. A norm bound for the two spectral legs

Let \(r=a\ell\), \(Q=cr\). Use [Drappeau §§4.1–4.2](https://arxiv.org/pdf/1504.05549#page=8), level Q, character \(\psi\), and put
\(C_{f,\mathfrak a}(n)=\sqrt{|n|}\rho_{f,\mathfrak a}(n)\)
in those conventions, including the holomorphic normalization. The spectral measures are those of Lemma 4.5 there: \(1/\cosh(\pi t_f)\) for Maass, the corresponding continuous measure, and \(\Gamma(k_f)\) at holomorphic weight \(k_f\). Throughout this section use all three families separately, up to height or weight \(T_0\ge2\), including exceptional parameters. Lengths are of at most fixed polynomial size in N; arbitrarily small powers are denoted by \(N^{o(1)}\).

For the second cusp use the exact-divisor matrix
\[
        W_r=r^{-1/2}\begin{pmatrix}r&b\\cr&rd\end{pmatrix},
                       \qquad rd-cb=1.                               \tag{2}
\]
It differs from Drappeau's scaling of \(1/c\) by a right translation by \(b/r\), so switching between them only changes a phase depending on the second index. Write \(\mathfrak b\) for this cusp with scaling (2). With \(A\ge1\), \(h\asymp H_1\), \(k\asymp K_1\) positive and \(|w_h|,|v_k|\le1\), we use
\[
 \begin{split}
 &\int_{\le T_0}
  \left|\sum_h w_h\overline{C_{f,\infty}(A h)}\right|
  \left|\sum_k v_k C_{f,\mathfrak b}(\pm k)\right|d\omega_f\\
 &\quad\ll N^{o(1)} T_0^2
    \left(1+\frac{\sqrt{\ell A(A,Q)}}Q\right)^{1/2}
    \left(1+\frac{\sqrt{\ell}\,H_1K_1}Q\right)^{1/2}\sqrt{H_1K_1}.
                                                                         \tag{3}
 \end{split}
\]
Use only the positive sign for holomorphic forms.

### Single coefficient and the ordinary large sieve

At infinity the needed single-index bound is
\[
       \int_{\le T_0}|C_{f,\infty}(n)|^2d\omega_f
            \ll N^{o(1)}T_0^2
                         \left(1+\frac{\sqrt{\ell n(n,Q)}}Q\right).
                                                                         \tag{4}
\]
For Maass and continuous spectra take \(m=n\) in [Humphries, Theorem 2.2](https://arxiv.org/pdf/1609.06740#page=6), with weight parity zero. Multiply by \(\sinh(\pi r')\) and integrate in \(0\le r'\le T_0\). The diagonal has cost \(O(T_0^2)\). [Lemmas 6.1–6.2](https://arxiv.org/pdf/1609.06740#page=18) give the positive majorization of both families and the integrated kernel bound. For imaginary \(t_f\) with \(|\Im t_f|\le1/4\), the integrated positive weight dominates uniformly by restricting to \(1/2\le r'\le1\). In the off-diagonal use the twisted Weil bound with factor \(\sqrt{\ell}\), [Drappeau Lemma 4.2](https://arxiv.org/pdf/1504.05549#page=10). The contribution is at most a constant times
\[
   \sum_{Q\mid j}\frac{\tau(j)^{O(1)}\sqrt{\ell(n,j)}}{\sqrt j}
           \min\{\sqrt{n/j},(n/j)(1+|\log(n/j)|)\}.
\]
For a dyad \(j\asymp M\) the sum of \(\sqrt{(n,j)}\) is
\(\ll M\sum_{e\mid n}\sqrt e/[Q,e]\le M\tau(n)\sqrt{(n,Q)}/Q\).
This proves (4), including the convergent tail. For the holomorphic family apply [Drappeau (4.26)](https://arxiv.org/pdf/1504.05549#page=14) at each weight \(k_f\), using \(|J_{k_f-1}(x)|\ll\min(1,x)\) uniformly for integral \(k_f\ge2\), then sum the factor \(\Gamma(k_f)/\Gamma(k_f-1)=k_f-1\). The same dyadic calculation proves (4) in this case.

For a sequence \(B_m\) on a dyad \(m\asymp M\) we have
\[
  \int_{\le T_0}\left|\sum_m B_m C_{f,\mathfrak b}(\pm m)\right|^2
           d\omega_f\ll N^{o(1)}(T_0^2+\sqrt\ell M/Q)\|B\|_2^2 .     \tag{5}
\]
This is [Drappeau, Proposition 4.7](https://arxiv.org/pdf/1504.05549#page=13), since the cusp invariant is \((c,r)/Q=1/Q\). The possible translation in (2) is absorbed into \(B_m\).

### Character bookkeeping in the collapse

Use full orthonormal unramified Hecke eigenbases, not just newforms. At each continuous parameter one can use the induced eigenvectors in [Humphries §3.1](https://arxiv.org/pdf/1609.06740#page=7), since the trace and squared norms are independent of the orthonormal basis at a fixed parameter. For \((v,Q)=1\) the normalized unramified operator on a form with this character has the action
\[
 C_{T_v^\psi f,\infty}(n)
      =\sum_{j\mid(v,n)}\psi(j) C_{f,\infty}(vn/j^2).
\]
This follows by summing the upper triangular representatives
\(\left(\begin{smallmatrix}a'&b'\\0&d'\end{smallmatrix}\right)\)
with \(a'd'=v,\ b'\bmod d'\), weights \(v^{-1/2}\psi(a')\), in the determinant-normalized slash action. It holds also at a negative n in the weight-zero case. The normalized holomorphic coefficients have the same formula since the ordinary Fourier coefficient is divided by \(|n|^{(k_f-1)/2}\) up to a constant depending only on weight.

For clarity the relevant adjoint and switching identities are
\[
    (T_v^\psi)^*=\overline{\psi(v)}\,T_v^\psi,\qquad
     (T_v^\psi f)|W_r=\psi(v)\,T_v^{\bar\psi}(f|W_r).
\]
Indeed the determinant-v integral matrices with lower-left entry divisible by Q have unit diagonal entries modulo Q and are represented up to left \(\Gamma_0(Q)\) by the triangular list above (use row reduction of the first column). Their coefficient is the character of the upper-left entry, compensating the left slash multiplier. Taking adjugates exchanges the two diagonal entries and conjugating their weights supplies the first identity by the change of variables in the Hecke correspondence. Conjugating the matrices by (2) preserves that integral set with its lower-left divisibility and interchanges the diagonal entries modulo \(\ell\), since \(\ell\mid r\) and \((r,c)=1\). The same computation at determinant one shows the new character is \(\bar\psi\). These facts give the second identity; scalar matrices in the slash action are immaterial. They apply to the unitary spectral fibers as well as to cusp forms. Thus if \(\lambda_f(v)\) is the eigenvalue, its conjugate is \(\overline{\psi(v)}\lambda_f(v)\), which is exactly the eigenvalue of \(f|W_r\) at v.

Now write \(h=h_0h'\) with \(h_0\mid Q^\infty,\ (h',Q)=1\). By unramified inversion,
\[
 \overline{C_{f,\infty}(Ah)}
    =\sum_{d\mid(h',A)}\mu(d)\bar\psi(d)\overline{\lambda_f(h'/d)}
                               \overline{C_{f,\infty}(A h_0/d)} .
\]
The divisor formula just proved verifies this by \(\sum_{d\mid j}\mu(d)=1_{j=1}\), without dividing by a first coefficient. Move the eigenvalue onto the other leg:
\[
 \overline{\lambda_f(v)}C_{f,\mathfrak b}(\pm k)
        =\sum_{j\mid(v,k)}\bar\psi(j) C_{f,\mathfrak b}(\pm vk/j^2).
\]
Thus the **product** inside the absolute value in (3) becomes a sum over \(h_0,d,j\) of one high coefficient at \(Ah_0/d\) times a sequence of length \(\asymp H_1K_1/(h_0 d j^2)\) at the second cusp, before taking absolute values. The sequence norm is
\(\ll N^{o(1)}\sqrt{H_1 K_1/(h_0 d j^2)}\)
by the divisor bound, since each new index factors as \((h'/(dj))(k/j)\). Use (4) and (5) and Cauchy. The \(h_0^{1/2}\) loss from (4) is canceled by the norm, since
\(\sqrt{(Ah_0/d)(Ah_0/d,Q)}\le h_0\sqrt{A(A,Q)}\).
Sum j harmonically, d by the divisor bound, and use \(N^{o(1)}\) choices of \(h_0\) as in CHS §1 (Rankin with any fixed positive exponent over primes dividing Q). This proves (3).

## 3. Completion and the spectral saving

For the principal term in (1) sum t over units modulo \(av\) first. Inclusion-exclusion gives the t integral divided by \(av\) with error \(N^{o(1)}/(av)\) per v. Then
\[
   \sum_{(v,u)=1}\frac{\psi(v)}v W_3(v/R)
                     \ll N^{o(1)}\ell/R
\]
by expanding the unit condition, using cancellation over whole character periods and partial summation. The total relative cost is \(N^{o(1)}(1/T+\ell/R)\), where the reference scale is \(N/(ac)\) and a factor \(L^{10}\) is harmless.

For the true term write \(a v y=N-ut\). At fixed x with \((u,a\ell)=1\), put
\[
  \Phi_x(v,y)=W_3(v/R)W_2((N-avy)/(uT)).
\]
It is smooth on scales \(R,V\); the possible ratio \(N/(uT)\ll L^{10}\) costs only fixed log powers in derivatives, also in \(x/X\). Its support has positive y by the support condition. Summing over \(y\equiv N\overline{av}\pmod u\), \((v,u)=1\), and completing v modulo \(u\ell\), y modulo u, gives
\[
 \frac{\tau(\psi)}{\ell u^2}
   \sum_{k,h\in\mathbb Z}
    \widehat\Phi_x\left(\frac{k}{u\ell},\frac hu\right)
     \psi(u)\bar\psi(k)\,S_K(Nh\overline{a\ell},k;u).                \tag{6}
\]
Here the Fourier transform uses the negative exponential, \(\tau(\psi)=\sum_{z\bmod\ell}\psi(z)e(z/\ell)\) has modulus \(\sqrt\ell\), and \(S_K(j,k;u)=\sum_{w\bmod u}^*e((jw+k\bar w)/u)\). In fact the v sum modulo \(\ell\) gives \(\tau(\psi)\bar\psi(k\bar u)\). The remaining Kloosterman sum with arguments \(k\bar\ell,Nh\bar a\) is exactly the one in (6) by rescaling and symmetry.

Let
\[
    H_* = S/V,\qquad K_* = S\ell/R,\qquad
      H_*K_* = S^2a\ell/N \ll Q .
\]
The last inequality uses \(cXT\le10N,\ X\le T\). Use \(\epsilon=\lambda/100\) and restrict the two absolute frequencies by \(N^\epsilon H_*,N^\epsilon K_*\) respectively, at negligible cost by smoothness. The k-zero axis is identically zero. On \(h=0\) sum the absolute Ramanujan sums in k up to \(K'\) at cost \(\ll K'\tau(u)\), giving a relative cost \(\ll N^{\epsilon+o(1)}\sqrt\ell/R\). In particular no further principal main term is left from (6).

For pairs with both frequencies nonzero, fix signs and dyads \(|h|\asymp H_1,\ |k|\asymp K_1\). Negate both indices if necessary so \(h>0\), changing the Fourier weight correspondingly. Use the cusp shape of [Drappeau, Lemma 4.3](https://arxiv.org/pdf/1504.05549#page=10), with its r set to \(a\ell\) and its s to c. We spell out the conjugation using the [defining sum on p. 9](https://arxiv.org/pdf/1504.05549#page=9), rather than depending on the convention for a bar in that lemma. Apply §2 with the character \(\vartheta=\bar\psi\) in place of \(\psi\); (3) is uniform for either one. With the exact scaling (2) the lower-left entries are \(u\sqrt r=c x\sqrt r\) for \((x,r)=1\). Indeed the matrices in \(\Gamma_0(Q)W_r\) are exactly
\[
 \gamma W_r=
 \begin{pmatrix}\sqrt r\, A'&B'/\sqrt r\\
            \sqrt r\,u&\sqrt r\,D'\end{pmatrix},
       \qquad r A'D'-u B'=1,\quad c\mid u,
\]
with integral parameters, as seen by multiplying back by \(W_r^{-1}\). Here \(\gamma_{22}=-bu+rD'\equiv x\bmod r\), since \(-bc\equiv1\bmod r\). Consequently \(\overline{\vartheta(\gamma_{22})}=\psi(x)\), and as \(D'\) runs over units modulo u the exponential is \(e((Nh\bar r\,\overline{D'}+k D')/u)\). The exact Kloosterman sum in these conventions is therefore
\[
              \psi(x) S_K(Nh\bar r,k;u).
\]
Thus \(\psi(u)=\psi(c)\psi(x)\) in (6) supplies the required multiplier. Using a convention with the conjugate character in the defining sum just exchanges \(\vartheta\) with its conjugate throughout §2. No large-conductor character is being estimated by a total-variation norm.

Normalize \(\widehat\Phi_x\) by RV. Inserting the trace denominator \(1/(u\sqrt r)\) now takes out
\[
        \frac{RV}{S^2}\frac{S\sqrt r}{\sqrt\ell}
                        =\frac{RV}{S}\sqrt a ,
\]
leaving a smooth factor including \(S/u\). The Bessel argument is
\[
      y_0=\frac{4\pi\sqrt{N|hk|}}{u\sqrt r}
                   \asymp \mathscr Y^{-1},
           \qquad \mathscr Y=(H_*K_* /(H_1K_1))^{1/2}.
\]
As in CHS §2 substitute the formula for \(u/S\) in terms of \(h/H_1,|k|/K_1,y_0\), and expand in smooth logarithmic Fourier series in the first two variables. The normalized transform and its derivatives in the scale variables decay faster than any fixed power beyond the natural frequency ranges, by integrations by parts in v and y. Hence the first four scaled derivatives of the test in \(y_0\) have fixed log-power costs summable in the two Fourier indices (use two more derivatives in each logarithm). This step puts one bounded coefficient on each h,k leg independently.

Apply [Drappeau, Lemmas 4.4 and 4.5](https://arxiv.org/pdf/1504.05549#page=11) and (3) with \(A=N\). In the trace there is no diagonal coincidence \(Nh=|k|\), since \(N^\epsilon K_*<N\). On the regular spectra the transform costs fixed log powers times
\(\min(1,(1+\mathscr Y^{-3/2})/(1+|t|^3))\)
up to an absolute constant, with the analogous holomorphic estimate. Thus the height sum against \(T_0^2\) in (3) costs \(O(N^{3\epsilon+o(1)})\), since \(\mathscr Y^{-1}\ll N^\epsilon\). The exceptional cost is at most \(O(N^{o(1)}(1+\mathscr Y^{1/2}))\) by the \(1/4\) bound. Its product with \(\sqrt{H_1K_1}\) is \(\ll N^{\epsilon+o(1)}\sqrt{H_*K_*}\), including very short nonempty dyads. We may also use
\[
 \left(1+\frac{\sqrt{\ell N(N,Q)}}Q\right)^{1/2}
 \left(1+\frac{\sqrt\ell\,H_1K_1}Q\right)^{1/2}
     \ll N^\epsilon\ell^{1/2}(N,Q)^{1/4}
                       (\sqrt N/Q)^{1/2},
\]
since \(Q\le\sqrt N\). Restoring the common normalization, dividing by \(N/(ac)=XRV/S\), and summing logarithmically many dyads gives a relative error
\[
   \ll N^{6\epsilon+o(1)}
         \frac{\sqrt a}X\sqrt{H_*K_*}\,
                   \ell^{1/2}(N,Q)^{1/4}(\sqrt N/Q)^{1/2}
       =N^{6\epsilon+o(1)} (N,Q)^{1/4}(Q/\sqrt N)^{1/2}.             \tag{7}
\]
Since \(Q\le N^{.5-7999\lambda}\), \((N,Q)\le N^{3\lambda}\), this saves much more than \(N^{-100\lambda}\). The principal and zero-frequency errors above also satisfy (1).

This estimate concerns **one fixed character**, not an arbitrary assignment of separate signs to the residue classes or individual prime values. The growth of its conductor is paid in (3), (6), (7).
