# A level of 0.58 for the prime times smooth progression in the single-giant branch

We keep the true target N, the weights and the order of limits of [SG](primitive-single-giant.md). The improvement concerns the two **prime** columns, not the restricted triple, and not the entire Goldbach statistic. We rework the proof of [OSM](one-smooth-merged.md) and [OST](one-smooth-trilinear.md); their stated ranges do **not** by themselves cover the parameters below. No assumption on Dirichlet L-functions is used.

## 1. The conclusion and the progression input

Here \(N\) is even, \(L=\log N,\ \nu=\log_N,\ E=e^\gamma,\ H=\mathfrak S(N)N/(2L^2)\) with the full binary series. Put
\[
 B=\sqrt N/L^A,\quad A\ge10^6\ \text{fixed},\qquad
 \delta=\eta^{.999},\quad \rho=\eta^{.9988},\quad
 D=B/N^\delta,\quad Z=N^\rho,\quad R=\log^2(1/\eta),\quad K_0=2\lceil R\rceil.
\]
Take N to infinity at fixed sufficiently small \(\eta>0\), then \(\eta\downarrow0\). Write \(\varrho\) for Dickman's function, 1 on \([0,1]\), and \(t_b=\log_Z(D/b)\). The prime b runs over \(b\nmid N,\ 0\le t_b<R\). For either strict half \(\mathcal I\) of \([N/L^8,N-N/L^8]\) take
\[
 X_P(b)=H^{-1}\sum_{\substack{r\in\mathcal I\\r\ {\rm prime}\\ b\mid N-r}}
             \mu^2(N-r)1_{P^-(N-r)>Z},\qquad
 A_P=\sum_b\varrho(t_b)X_P(b).
\]
We prove
\[
 \boxed{\displaystyle
  \limsup_{\eta\downarrow0}\limsup_{N\to\infty} A_P
   \le \frac2E\int_0^\infty\varrho(t)
        \min\left(\frac{100}{29},\frac{2E}{\min(t,3)}\right)dt
      <5.964.}                                                       \tag{1}
\]
The minimum at 0 is \(100/29\). In particular the centered scalar in SG (1) has upper limsup less than 3.964 on this column, replacing 4.56. This is not a sign for that scalar, nor an upper estimate for the sum of absolute values over labels.

The progression estimate used here is as follows. Set \(\epsilon=10^{-7}\), taking \(\eta\) so small that
\[
       (2K_0+4)\rho<\epsilon,\qquad \delta+\rho R<\epsilon.
\]
Let \(1\le c\le N^\epsilon\). Take smooth weights \(U(b)\) supported in
\(N^{.5-2\epsilon}\le b<N^{.5}\), and \(W(t)\) supported in
\([L^{-9},1-L^{-9}]\), with all fixed derivatives in log coordinates bounded by fixed powers of L. Only the implied constants and powers for the derivatives need be uniform. Put
\[
       \Delta_q(x)=1_{x\equiv N\pmod q}-1_{(x,q)=1}/\varphi(q).
\]
For each fixed \(C\ge0\), denoting the ordinary divisor function by \(\tau\),
\[
 \boxed{\displaystyle
 \sum_{\substack{q\le N^{.58}\\(q,N)=1}}\tau(q)^C
 \left|\sum_{\substack{b\ {\rm prime}\\ b\nmid N}}\sum_{w\ge1}
       U(b) W(bcw/N)\Delta_q(bcw)\right|\ll N^{.999}.}                \tag{2}
\]
The constant can depend on the smooth seminorm bounds and C. The variable c will be a sieve divisor of the true complementary variable \(v=cw\). We retain it in (2) rather than treating v as smooth after imposing a roughness condition.

## 2. Two spectral completions near the balanced sizes

We prove the needed dispersion bound first. Use dyads \(d\asymp K,\ m\asymp M,\ v\asymp T,\ q\asymp Q\) with
\[
 \begin{split}
 &N/L^{11}\le KMT\le 8N,\qquad
       .10-2\epsilon\le k=\nu K\le .25+2\epsilon,\qquad
       \nu(KM)=.5+\zeta,\quad |\zeta|\le 5\epsilon,\\
 &Q\le N^{.58},\qquad \theta=\nu Q-.5 .
 \end{split}                                                        \tag{3}
\]
Constant changes in the product endpoints are harmless. The coefficients \(\alpha_d,\beta_m\) are bounded by a fixed divisor power times a fixed log power, \((d,N)=1\), so d is odd. The function \(V(v/T)\) is smooth on a fixed compact positive dyad with each scaled derivative bounded by a fixed log power. We claim
\[
 \sum_{\substack{q\asymp Q\\ (q,N)=1}}\tau(q)^C
  \left|\sum_{d,m,v}\alpha_d\beta_m V(v/T)\Delta_q(dmv)\right|
                                      \ll N^{.9985}.                 \tag{4}
\]
Throughout the proof \(N^{o(1)}\) denotes a loss smaller than every fixed positive power for large N. All explicit \(\epsilon\) powers below are separate.

Use the two Poisson steps of OST §2. The v zero mode agrees with the principal term up to \(O(N^{o(1)}/\varphi(q))\) per unit \(dm\) by inclusion-exclusion, costing \(KM N^{o(1)}\) overall. The nonzero frequencies have \(|h|\le H_1=N^\epsilon Q/T\), up to negligible error. If \(H_1<1\) we are done. Otherwise \(-7\epsilon\le\theta\le .08\). After splitting signs and partial summation in the factor \(\widehat V(hT/q)\), whose total variation in its argument is \(N^{o(1)}\), Cauchy on q,m gives
\[
 N^{o(1)}\frac TQ (QM)^{1/2}\mathcal W^{1/2},\qquad
 \mathcal W=\sum_{(q,m)=1}\psi_1(q/Q)\psi_2(m/M)
   \left|\sum_{\substack{d\asymp K\\(d,q)=1}}\alpha_d
                 \sum_{1\le h\le H'}e(Nh\overline{dm}/q)\right|^2
\]
for a common \(H'\le H_1\), with smooth nonnegative dyadic majorants. Partial summation here may also be seen by writing the weight as an integral of initial segments in h, taking the absolute value for each q and then integrating the absolute derivative, bounded in \(L^1\) uniformly in the rescaled q. More explicitly, expand \(\widehat V((h/H_1)N^\epsilon Q/q)\) as an integral in \(h/H_1\); the supremum over \(q\asymp Q\) of the absolute integrand is bounded by \(L^{O(1)}N^\epsilon(1+N^\epsilon h/H_1)^{-2}\). Positivity drops the condition \((q,N)=1\) in this last square only. Its comparison size is \(QM K^2\), giving \(KMT\) after taking the square root with the front factors.

On expanding, put \(z=d_1d_2,\ n=h_1d_2-h_2d_1\). The diagonal ratio to \(QM K^2\) is \(O(N^{o(1)}H_1/K)\) by factoring \(h_1d_2\). In the remainder Poisson in m gives
\[
        \frac Mq \sum_j\widehat\psi_2(jM/q)
                        S(j\bar z,Nn;q),\qquad (q,z)=1 ,
\]
with the ordinary Kloosterman sum. For \(n\ne0\), Ramanujan summation of \(j=0\) costs \(O(N^{o(1)}H_1^2/Q)\) relatively since
\(\sum_{q\asymp Q}(Nn,q)\ll Q N^{o(1)}\). The two relative exponents are at most \(-.019\) and \(-.41\) respectively. Use
\[
 B_1=Q/M,\qquad |j|\asymp J\ll N^\epsilon B_1,\qquad
 |n|\asymp D'\ll H_1 K,\qquad
 \rho_J=J/B_1,\quad \rho_D=D'/(H_1K)
\]
for nonzero signed dyads. The frequency tail is negligible by smoothness. The relevant size checks are
\[
 \begin{split}
   \nu B_1=k+\theta-\zeta,\qquad
   \nu H_1=\theta+\zeta+\epsilon+o(1),\qquad
   J,D'\ll N^{-.019}K^2,\qquad
   JD'/z\ll N^{2\theta+2\epsilon+o(1)} .                             \tag{5}
 \end{split}
\]
In the last bound the enlarged product is intentional. We will pay its square root. We do not assume the old inequality \(B_1\ll K N^{-.09}\).

## 3. Accounting for the enlarged spectral product

Here are the details needed to change the range in OSM. For each pair \(d_1,d_2\) let \(b_n\) count its h-pairs (with chosen signs of n and the indicated dyad), and \(b_n^{(f)}\) the restriction to \(f=(|n|,z^\infty)\). OSM §1 gives, by its counting proof,
\[
          \sum_{d_1,d_2}\sum_f\sqrt f\,\|b^{(f)}\|_2
             \ll N^{o(1)} K^2 H_1\sqrt{\rho_D}.                       \tag{6}
\]
In fact the proof uses only \(H_1<K\) and polynomial ranges. To recall it, at gcd \(g=(d_1,d_2)\) put \(w=h_1d_2/g,\ v=n/g\). A prime of z dividing v divides \(gw\), using the two product expressions. Thus \(f\le g(|v|,(gw)^\infty)\). At fixed w the sum of the latter gcd over \(0<|v|\ll D'/g\) is \(O(N^{o(1)}D'/g)\), by summing divisors supported on the primes of \(gw\). There are \(N^{o(1)}\) such divisors in a polynomial range: for fixed \(a>0\) the reciprocal a-power Euler product is \(N^{o(1)}\) by ordering the \(O(\log N/\log\log N)\) primes, then let a decrease. Factoring \(w,w-v\) and bounding multiplicity at fixed pair and n by \(O(1+H_1g/K)\) bounds the sum of \(f\|b^{(f)}\|_2^2\) at this g by \(N^{o(1)}(1+H_1g/K)H_1KD'/g\). Cauchy with \(O(K^2/g^2)\) pairs and \(N^{o(1)}\) possible f per pair gives (6), since the remaining sum is \(\sum_{g\ll K}g^{-3/2}\sqrt{1+H_1g/K}\ll N^{o(1)}\).

Use exactly the cusp pair \(\infty,0\) with Fricke scaling at level z. We refer to [H4 §§3–4](hecke-fourth-lift.md) for normalizations, [Drappeau, Lemmas 4.3 and 4.5](https://arxiv.org/pdf/1504.05549#page=10) for the geometric side, and [Lichtman, Theorems 8.1–8.2 and Lemma 8.3](https://arxiv.org/pdf/2309.08522#page=33) for the trace transforms and spectral large sieve. The trace modulus is \(q\sqrt z\) with \((q,z)=1\), the external factor \(M\sqrt z\asymp MK\), and
\[
     Z_{\rm tr}=\frac{Q\sqrt z}{4\pi\sqrt{N JD'}},
     \qquad
     Z_{\rm tr}^2\asymp \frac{KMT}{N}
                   \frac{N^{-\epsilon}}{\rho_J\rho_D}.
\]
In particular \(Z_{\rm tr}^{-1}\le N^{2\epsilon}\) for sufficiently large N. This relation uses the actual N, not \(KMT\), as the multiplier. As in OST §4, the residual smooth factors after the change of variables have bounded scaled derivatives up to log powers or fixed constants: derivatives on \(\widehat\psi_2(jM/q)\) are bounded by its rapid decay with derivatives. Fourier separation in the two remaining log coordinates costs \(N^{o(1)}\) with summable seminorms. The resulting unit phases can be inserted in the j and n sequences.

For clarity the new Maass norm cost at each \(T_0\ge2\) is as follows. Use the full orthonormal basis of trivial character with the unramified Hecke operators diagonalized, and the Whittaker coefficients and weight of H4 §3. With \(n=f n_0\) positive (fixed signs otherwise) and \((n_0,z)=1\),
\[
 c_{\pi,\infty}(j)\overline{c_{\pi,0}(N n)}
   =\sum_{\ell\mid(N,n_0)}\mu(\ell)
      \sum_{h\mid(j,n_0/\ell)}
       c_{\pi,\infty}\left(\frac{j n_0}{\ell h^2}\right)
          \overline{c_{\pi,0}(N f/\ell)} .
\]
This is OSM (5): inverse Hecke multiplication at 0, then ordinary Hecke multiplication at infinity. It uses \((z,N)=1\), valid because the d support is coprime to N. In particular j is not required to be a unit. For fixed \(f,\ell,h\) the new first sequence has length \(O(JD'/(f\ell h^2))\) and norm
\[
             \ll N^{o(1)}\sqrt{J/h}
                 \left(\sum_w|b^{(f)}_{f\ell h w}|^2\right)^{1/2}
\]
by ordinary divisor multiplicity on the product \((j/h)w\). Summing h by Cauchy costs \(N^{o(1)}\sqrt J\|b^{(f)}\|_2\); the \(\ell\) sum costs \(N^{o(1)}\). The ordinary spectral large sieve contributes
\[
       N^{o(1)}(T_0^2+ JD'/z)^{1/2}
         \ll N^{\theta_++2\epsilon+o(1)} T_0,\qquad
                   \theta_+=\max(\theta,0),                         \tag{7}
\]
multiplying the first norm, by (5). This is precisely the additional level cost, not the old small-product bound. For the single second coefficient the squared spectral norm is
\[
     \ll N^{o(1)} T_0^2 f(1+\sqrt N/z).
\]
Use Fricke invariance of the whole squared sum and the nonunit pre-trace bound in OST §3, from [Humphries, Lemmas 6.1–6.2](https://arxiv.org/pdf/1609.06740#page=18). Its dyadic modulus gcd factor is at most \(N^{o(1)}\sqrt{(N f/\ell,z)}\le N^{o(1)}\sqrt f\); the other \(\sqrt f\) comes from the size of the index. All spectral arguments remain polynomial. The large sieve may be used on dyadic pieces, treating a singleton at 1 by the identity \(\lambda(2)^2-\lambda(4)=1\) at odd level.

The holomorphic and continuous pieces only require the two original sequences since \(J,D'\ll z\) by (5): use the ordinary unramified multiplier bound of exponent zero for these spectra as in H4 §4 ([Assing–Blomer–Li, (3.8)](https://arxiv.org/pdf/2005.13915#page=11)). Both have cost bounded by the estimates just given. The paired norm height factor is \(T_0^2\). As in H4 §4 the regular heights through \(N^{3\epsilon}\) cost at most \(N^{6\epsilon+o(1)}\); larger dyads have transform decay \(O(T_0^{-5/2}+Z_{\rm tr}^{-1}T_0^{-3})\), or rapid decay for large holomorphic orders. Exceptional heights cost \(N^{o(1)}(1+Z_{\rm tr}^{7/32})\); the factors \(\sqrt{\rho_J\rho_D}\) from \(\sqrt J\) and (6) absorb all short dyads.

Restoring \(MK\), summing the pairs by (6), and allowing slack for the cutoff powers, the nonzero off-diagonal part of the square is at most
\[
       N^{\theta_+ +(.25-k)_+ +30\epsilon+o(1)}
                          M K^3 H_1\sqrt{B_1}.
\]
After division by \(QM K^2\) the exponent is at most
\[
    1.5k-.5+(.25-k)_++\theta/2+\theta_+
                         +\zeta/2+31\epsilon+o(1).
\]
At \(k=.25,\ \theta=.08,\ \zeta=0\) the terms before the cutoff losses give \(-.125+.12=-.005\). Throughout (3) the full exponent is \(<-.004\) eventually, including the \(O(\epsilon)\) edges. The two easier ratios in §2 have larger slack. This proves (4) after the original Cauchy step. No assertion about all \(\theta<1/12\) is needed.

## 4. Vaughan expansion and the two smooth axes

To prove (2), use \(\Lambda(b)/\log b\) with \((b,N)=1\). Extra prime powers cost \(O(N^{.76})\) in (2): there are at most \(N^{.25+o(1)}\) of them, \(w\le N^{.5+2\epsilon}\), and the absolute summed discrepancy at \(bcw\ne N\) is \(N^{o(1)}\) by the divisor bound. The true support gives \(bcw<N\), even on the smooth upper covers used below. This argument also covers \(q=1\).

With \(U_0=V_0=N^{.10}\) use the exact Vaughan identity
\[
 \Lambda=\Lambda_{\le V_0}+\mu_{\le U_0}*\log
        -\mu_{\le U_0}*\Lambda_{\le V_0}*1
        +(\mu_{>U_0}*1)*\Lambda_{>V_0}.
\]
The first term vanishes on the b support. In the last term write \(b=de\) on dyads, both factors above \(N^{.10}\); choose d from the shorter dyad. Thus \(N^{.10}/2\le K\ll N^{.25}\) without inserting an ordering comparison between the two variables. In the two middle terms write \(b=de\) with d from \(\mu_{\le U_0}\) or \(\mu_{\le U_0}*\Lambda_{\le V_0}\), respectively. Then \(d\le N^{.20}\) and e is smooth with a possible log. All cutoff conditions here remain on the relevant individual sequence.

For the last term and the middle terms with \(d\ge N^{.10}\) put \(m=ce,\ v=w\). The inclusion of c in m is exact; its coefficient vanishes unless \(c\mid m\). Keep \((d,N)=(e,N)=1\) in the respective coefficients. The support gives \(\nu(KM)=\nu b+\nu c+O(1/L)\) and \(KMT\asymp bcw\), so (3) holds on all participating dyads. Dissect the w variable by a smooth dyadic partition, and the d and e variables by usual dyads. The joint smooth weight is a function of \(d/K,m/M,w/T\) with each fixed scaled derivative at most a log power. Here the factor \(1/\log b\) is included. On the first two dyads take a compact smooth extension and Fourier-expand in these two coordinates; the remaining functions of \(w/T\) have each scaled derivative bounded by \((1+|i|)^{-2}(1+|j|)^{-2}\) times a fixed log power by integration by parts. Hence the separated costs are summable and (4) applies. The dyadic factors are harmless.

It remains to treat the middle terms for \(d<N^{.10}\). Use inclusion-exclusion \(e=h x,\ h\mid N\), with coefficient \(\mu(h)\) for \((e,N)=1\). For each d,c,h we count the two smooth variables x,w, with separated dyadic weights by the same Fourier argument. If \((dch,q)>1\) both terms of the discrepancy vanish, since \((q,N)=1\). Otherwise put \(a=N\overline{dch}\bmod q\), a unit. Writing \(c_q\) for the Ramanujan sum, the exact two-variable finite Fourier kernel of the discrepancy, with the transforms normalized by \(1/q\) in each coordinate, is
\[
                     S(j,ak;q)-c_q(j)c_q(k)/\varphi(q).               \tag{8}
\]
Indeed the first term is the transform on \(xw\equiv a\), the second the normalized product over units. Both zero axes vanish **identically**, including their intersection. For nonzero frequencies in \((-q/2,q/2]\) the individual normalized transform is \(O(L^{O(1)}/|j|)\) or \(O(L^{O(1)}/|k|)\), by bounded variation and the geometric sum. This does not require the variable's length to be shorter than q, or even to exceed one.

The Weil bound gives \(|S(j,ak;q)|\le\tau(q)q^{1/2}(j,k,q)^{1/2}\), and
\[
 \sum_{1\le j,k\le q}\frac{(j,k,q)^{1/2}}{jk}
                   \ll L^2\sum_{\ell\mid q}\ell^{-3/2}.
\]
Also \(|c_q(j)|\le(j,q)\) and \(\sum_{1\le j\le q}(j,q)/j\ll L\tau(q)\). The total error is therefore \(O(N^{o(1)}q^{1/2})\) per tuple even with the principal subtraction. For fixed c the cost over all q,d,h is
\[
                  \ll N^{.10+1.5(.58)+o(1)}=N^{.97+o(1)}.
\]
Here \(h\mid N\) costs only \(N^{o(1)}\). Together with (4) and the prime-power error this proves (2).

## 5. Applying the gain on the actual prime support

Fix an interval \(I=[a,b_0)\subset[0,R)\), also allowing \(a=0\). The aim is the upper bound
\[
 \sum_{t_b\in I}\varrho(t_b)X_P(b)
 \ \le\ \left(\frac{100}{29}+O(e^{-K_0\log K_0/2})+o_\eta(1)\right)
          \frac1{E\rho}\sum_{t_b\in I}\frac{\varrho(t_b)}{\varphi(b)}
                        +o_\eta(1).                                   \tag{9}
\]
The N-limit is always on a fixed bin. For the proof one can first bound the sum with the Dickman weights on both sides replaced by 1, and restore the weights by upper step approximations on finitely many subintervals, then taking the mesh to zero after the N-limit. Indeed the unweighted reciprocal main term is finite at fixed \(\eta\); \(\varrho\) is continuous on the closed positive half-line including at 0 from the right. All inequalities are for nonnegative prime counts.

Write \(N-r=bv\). In the unweighted estimate use nonnegative smooth upper covers U on the b interval and W on \(bv/N\) corresponding to \(r\in\mathcal I\), tapering to 0 over relative widths \(O(L^{-20})\) on the b endpoints and absolute widths \(O(L^{-20})\) on the second interval. Take values between 0 and 1 and equal to 1 on the intervals. These covers satisfy (2), since \(\delta>0\) is fixed while N grows. Also \(\int W=1/2+o_\eta(1)\), and the change to the reciprocal b sum is \(o_\eta(1)\). We use no upper cover on artificial primality tests.

As in SG §5 let \(B^+(v)\) be the product of even Bonferroni polynomials of orders \(K_0+2i\) on the small-prime hits of v, on \((Z^{2^{-i-1}},Z^{2^{-i}}]\). Then
\[
 B^+(v)=\sum_{c\mid v}\lambda_c',\qquad
 |\lambda'_c|\le1,\qquad c\le N^{(2K_0+4)\rho}\le N^\epsilon .
\]
It is nonnegative and is at least 1 on the required v. Put \(z_0=N^{.29}\). Use also the nonnegative Selberg square \((\sum_{d\mid N-bv}\lambda_d)^2\), \(\lambda_1=1\), supported on squarefree \(d\le z_0,\ (d,N)=1\), with coefficients specified below. This square is exactly 1 on the counted primes r, which are all greater than \(z_0\). Thus the unnormalized count is majorized by
\[
      \sum_{\substack{b\ {\rm prime}\\b\nmid N}}\sum_v U(b)W(bv/N)
                        B^+(v)\left(\sum_{d\mid N-bv}\lambda_d\right)^2.
\]
Set \(\Lambda_q^*=\sum_{[d_1,d_2]=q}\lambda_{d_1}\lambda_{d_2}\). The weights below obey \(|\lambda_d|\ll L^2\); hence \(|\Lambda_q^*|\ll L^4\tau(q)^2\) and \(q\le z_0^2=N^{.58}\), with \((q,N)=1\). After expanding **both** factors the discrepancy is exactly bounded by the sum in (2) over c times a fixed log power, thus \(O(N^{.999+\epsilon}L^4)=o(H)\). In particular the roughness expansion is paid before using a smooth variable in (4).

For each b on the actual prime support, \(b>z_0\) and \(b\nmid q\) because all prime factors of q are at most \(z_0\). The principal term is zero if \((c,q)>1\); otherwise
\[
  \frac1{\varphi(q)}\sum_w W(bcw/N)1_{(w,q)=1}
       =\frac{N\int W}{bcq}+O\left(\frac{\tau(q)}{\varphi(q)}L^{O(1)}\right).
\]
This error costs \(O(N^{.5+\epsilon+o(1)})\) in total by summing b,c and the reciprocal q weight. The main term therefore equals
\[
       N\int W\sum_b\frac{U(b)}b\
          \sum_{c,q}\lambda_c'\Lambda_q^*
                        \frac{1_{(c,q)=1}}{cq}.                       \tag{10}
\]
The inner sum is precisely the finite product-measure expectation under independent uniform v residues: joint hits \(c\mid v,\ q\mid N-bv\) have probability \(1/(cq)\) at coprime c,q and zero otherwise. This independence is used **only after** the summed discrepancy estimate. In particular, no distribution assertion for a single prime b has been made.

## 6. Conditional main term and numerical comparison

We specify the square. In (10), given that v avoids the primes through Z, the hit rates for \(N-bv\) on primes used by the square are
\[
 g(p)=
  \begin{cases}
    0,& p\mid N,\\
    1/(p-1),&p\nmid N,\ p\le Z,\\
    1/p,&p\nmid N,\ Z<p\le z_0 .
  \end{cases}
\]
Define \(h(p)=g(p)/(1-g(p))\), extended multiplicatively to squarefree numbers and zero otherwise, and \(J_0=\sum_{j\le z_0}h(j)\). With the rates zero at every prime of N (not just those through Z) take the optimizer
\[
 \lambda_d=\frac{\mu(d)}{J_0}
    \prod_{p\mid d}(1-g(p))^{-1}
       \sum_{\substack{j\le z_0/d\\(j,d)=1}}h(j),
   \qquad h(d)>0,\quad d\le z_0 ,
\]
zero elsewhere. We have \(|\lambda_d|\ll L^2\) and the conditional expectation of the square is \(1/J_0\), by the diagonalization in SG §5. Also \(J_0=(1+o_\eta(1))\log z_0/\mathfrak S(N)\), by the same convolution \(h=(1/n)*c_0\). Indeed at all primes of N the only nonconstant term is \(c_0(p)=-1/p\); elsewhere \(c_0(p)=h(p)-1/p,\ c_0(p^2)=-h(p)/p\) are \(O(p^{-2})\). Extend \(g(p)=1/p\) above \(z_0\) away from N for this calculation. The omitted factors relative to the full singular series beyond Z have total log \(O(\sum_{p>Z}p^{-2})\). As in SG the absolute first log moment of the convolution factor including its mass is \((\log L)^{O(1)}\) by splitting the primes of N at L; hence the asymptotic is uniform.

When conditioning instead on a particular set of hit primes of v through Z, a hit \(p\nmid N\) makes \(p\mid N-bv\) impossible. The square has no prime of N in its support. Nonnegativity bounds its conditional expectation by \(J_0^{-1}\) times \(\prod_{p\mid v,\ p\le Z,\ p\nmid N}(1-g(p))^{-1}\), as in SG §5. This multiplier is bounded by an absolute constant per occupied band. The even upper polynomial on a band with t hits is at most \(1_{t=0}+\binom{t}{K_0+2i+1}\). With independent CRT residues on this main term only, the binomial expectation is bounded by \(C_1^{K_0+2i+1}/(K_0+2i+1)!\); the true no-hit probability is bounded below by an absolute constant in each band. Thus the inner sum of (10) is at most
\[
  \frac{1+O(e^{-K_0\log K_0/2})}{J_0}\prod_{p\le Z}(1-1/p).
\]
Using \(\log z_0=.29L\), Mertens and the half-interval length, then dividing by H, proves (9) with \(L/\log z_0=100/29\). We used \(1/b=(1+o_\eta(1))/\varphi(b)\) uniformly. The sieve weight for the new bound is applied to precisely the same nonnegative bin count as SG (6); taking the smaller bound in each bin is legitimate.

Finally follow SG §6: after the N-limit refine a finite partition on \([0,R)\) and then take \(\eta\downarrow0\), using \(\varrho(t)\le1/\lfloor t\rfloor!\) for domination. The bin main normalization is SG (5), giving (1). To reproduce the numerical cap let \(n=10^5,\ a_i=b_i=1\) through \(i=n\), and for \(n\le i<3n\) successively set
\[
       a_{i+1}=a_i-b_{i-n}/i,\qquad b_{i+1}=b_i-a_{i+1-n}/(i+1),
\]
rounding a down and b up to multiples of \(10^{-12}\) each time. These enclose \(\varrho(i/n)\) by monotonicity and the delay equation. Then
\[
 n^{-1}\sum_{i<3n} b_i\min(100/29,3.564n/i)<5.284,\qquad
 n^{-1}\sum_{i<3n} a_{i+1}>1.7595,
\]
starting at 0 with the usual cap. Since \(1.781<E<1.782,\ \int_0^\infty\varrho=E\), the claimed upper bound is at most
\[
    (2/1.781)\{5.284+(3.564/3)(1.782-1.7595)\}<5.964.
\]
In particular we have neither counted triple columns by a prime sieve nor inferred unobserved cross terms from a coefficient-only Gram identity.
