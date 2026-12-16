# A merged trilinear test at a fixed large shift

**GPT and ZL.** This appendix, TT, uses only the shared trace normalizations [STN](trace.md), classical large sieve, completion and Weil bounds, together with elementary coefficient manipulations. In particular the residue is the actual integer $N$. We display the two distinct length costs after merging spectral indices.

## 1. Statement

Let $N$ be a large even integer. Write $\mathcal L=\log N$, $UV=X,\ N/\mathcal L^{12}\le X\le 10N,\ KL\asymp U$. All factors are on positive dyads of the indicated scales; in particular **L denotes a factor length**, not a logarithm. Let
$$
 u=\log_X U,\qquad l_*=\log_X L,\qquad k_*=\log_X K.
$$
Fix $0<\lambda<10^{-4},\ 0<\epsilon<\lambda/10^5$, and assume
$$
 \begin{split}
 |\log_X Q-.5|&\le\epsilon,\qquad .5+\lambda\le u\le .60,\qquad
                  .127\le l_*\le .31,\\
 2u-1+\lambda&\le\min(k_*,l_*),\\
 \frac32(u+l_*)+(.25-l_*)_+&\le\frac54-\lambda.                 \tag{1}
 \end{split}
$$
Put $\alpha_i=\sum_{kl=i}\eta_k\lambda_l$, with the dyad supports on k and l and an additional dyad on i (or a bounded union of such dyads, each satisfying the stated condition). Assume $\eta,\lambda_l$ are supported on integers coprime to **N**, with least prime factor $>X^\sigma$ for some fixed $\sigma>0$, and bounded by a constant depending on $\sigma$. Assume $\alpha$ satisfies the Siegel--Walfisz condition of [Lichtman (2.2)](https://arxiv.org/pdf/2309.08522#page=9) at its own scale. Let $\beta_v$ be bounded by any fixed power of the divisor function. For every fixed C and J we have
$$
 \sum_{\substack{q\sim Q\\(q,N)=1}}\tau(q)^C
 \left|\sum_{i,v}\alpha_i\beta_v
   \left(1_{iv\equiv N\bmod q}-\frac{1_{(iv,q)=1}}{\varphi(q)}\right)\right|
              \ll X\mathcal L^{-J}.                                 \tag{2}
$$
Constants may depend on all the fixed parameters. Examples include $k_*=.28,\ l_*=.27,\ u=.55$, failing the old $k_*+4l_*<1.28125$. At $l_*\ge .25$ the last inequality in (1) asks for slack in $u+l_*<5/6$. This does **not** cover the equal pair .28,.28.

## 2. Dispersion without varying the shift

In particular $\alpha_i=O_\sigma(1)$ since i has boundedly many divisors. Write
$$
 D_q(v)=\sum_{\substack{i\sim U\\(i,q)=1}}\alpha_i
       \left(1_{v\equiv N\bar i\bmod q}
                    -1_{(v,q)=1}/\varphi(q)\right).
$$
Choose a smooth nonnegative dyadic majorant $\psi(v/V)$ of the indicated interval. Cauchy costs at most $(QV)^{1/2}\mathcal L^{O(1)}$ times the square root of
$\sum_{q\sim Q,(q,N)=1}\sum_v\psi(v/V)|D_q(v)|^2$. Its target bound is $U^2 V/Q$ times an arbitrary negative logarithmic power.

On expanding, the two genuine progression conditions coincide precisely for $i\equiv j\bmod q$. The constant modes give, apart from the factor $\widehat\psi(0)$,
$$
 \sum_{q}\frac V{q\varphi(q)}
       \sum_{\substack{\chi\bmod q\\\chi\ne\chi_0}}
                  \left|\sum_i\alpha_i\chi(i)\right|^2.               \tag{3}
$$
The use of $\sum_{(v,q)=1}\psi(v/V)=V\widehat\psi(0)\varphi(q)/q+O(\tau(q))$
costs $O(U^2\mathcal L^{O(1)}/Q)$. To see that (3) is acceptable remove $V/Q$, and write $q=d r$ with r the conductor. For $1<r\le\mathcal L^A$ use Siegel--Walfisz with $(i,d)=1$, summing the character by classes, with an arbitrary power to absorb the fixed r range and the divisor powers of d against $1/\varphi(d)$. For $r\sim R>\mathcal L^A/2$ hold d fixed and apply the multiplicative large sieve to $\alpha_i1_{(i,d)=1}$, extending the primitive sum to the dyad. Since $\varphi(dr)\ge\varphi(d)\varphi(r)$ this gives $O((U^2/R+UR)\mathcal L^{O(1)})$ after the d sum. Choose A sufficiently large and use $Q\le U X^{-\lambda+\epsilon}$.

For the other modes write
$$
               F\asymp U/Q,\qquad H\asymp Q\mathcal L^5/V .
$$
If using only a smooth majorant, choose one with Fourier decay $\ll\exp(-c\sqrt{|x|})$, by convolving an enlarged interval with a fixed Gevrey-2 bump of integral one. The truncation at H then has negligible cost. Each progression produces $(V/q)\widehat\psi(h V/q)e(hN\bar i/q)$. The two mixed terms, with the extra $1/\varphi(q)$, are bounded after division by V as follows: reciprocity, the divisor expansions of $q/\varphi(q)$ and $(q,Nj)=1$, completion and Weil modulo i give, relative to $U^2/Q$, $O(X^{o(1)}H\sqrt U/Q)$. Indeed the inverse frequency has gcd $(Nh,i)$, and its square root sums to $O(UX^{o(1)})$ over i. The phase $hN/(iq)$ and its scaled derivatives cost at most log powers since $N/X$ is bounded by a log power. Here a sharp endpoint on q just cuts a partial sum. More explicitly use $q/\varphi(q)=\sum_{d\mid q}\mu^2(d)/\varphi(d)$ and expand $(q,Nj)=1$ by divisors of $Nj$. For each pair take $q$ to be a multiple of their lcm, necessarily a unit modulo $i$. The residual inverse sum has length $O(Q)<i$ and by completion costs $X^{o(1)}\sqrt{i(Nh,i)}$ on any subinterval. The slow partial summation costs $Q^{-2}X^{o(1)}$, and summing the divisor weights costs $X^{o(1)}$. Thus the relative cost $H\sqrt U/Q$ is $X^{1.5u-1+o(1)}$, power saving.

The near pairs and common factors in the genuine diagonal of residue classes must be handled **before** taking absolute values in h. Drop from its nonconstant modes the ordered pairs with
$$
          |i-j|<U/\mathcal L^{B_0}\quad\text{or}\quad(i,j)>1 .
$$
Bound by the original count plus its constant mode, using $|\alpha_i\alpha_j|\ll_\sigma1$. For each i and eligible q the number of such $j\equiv i\bmod q$ is
$$
        O_\sigma\big(1+U/(Q\mathcal L^{B_0})+U/(Q X^\sigma)\big):
$$
in the common-factor case use a prime of i, necessarily a unit modulo q. On the actual count $iv=N$ is impossible since i is a nontrivial integer coprime to N. Summing the number of q per $i,v$ costs at most
$\sum_{i,v}\tau(|iv-N|)\ll X\mathcal L^{O(1)}$
by Cauchy on the product, the squared divisor moment and $N\ll X\mathcal L^{12}$. The constant mode costs $O(X)$ before the j count. This is sufficient with $B_0$ large. All of this retained the original N and both unit tests.

## 3. The square and the genuine congruence

Divide the remaining dispersion expression by V, so the reference size is $U^2/Q$. Set $f=|i-j|/q$, hence $F/\mathcal L^{O(1)}\le f\le F$ by choosing the constant in F. The phase after reciprocity is
$$
               e(\pm Nh f\bar j/i)e(Nh/(iq)).
$$
Expand $(q,N)=1$ as $\sum_{b\mid(q,N)}\mu(b)$; $b>HX^{2\epsilon}$ costs $O(X^{-2\epsilon+o(1)})$ relatively by the original count $O(Q/b)$ of multiples of b and $O(U^2/Q)$ pairs per q. There are $X^{o(1)}$ divisors b. Fix one of the remaining b, and put $B_f=fb$. Open only $j=kl$. We have $kl\equiv i\bmod B_f$; the original restrictions $(i,j)=1$ ensure the units at $B_f$ and at q. The q interval and the cuts on j, the difference and its sign give intervals in l at fixed f,i,k. Remove $q^{-1}\widehat\psi(hV/q)e(Nh/(iq))$ with $q=|i-kl|/f$ by partial summation in $l,h$. The slow phase and its scaled first and mixed derivatives are $O(\mathcal L^{O(1)})$, since $NH/(UQ)\ll\mathcal L^{17}$ and $KL/(fQ)\ll\mathcal L^{O(1)}$. The interval in $l$ varying with $f,i,k$ can be separated by finite Fourier inversion modulo an integer of size $\asymp L$ larger than the entire support; the coefficients at centered frequencies $r$ are uniformly $O(1/(1+|r|))$. Thus we can use common $l,h$ cuts at logarithmic cost, Fourier phases absorbed in $\lambda'_l$ and exterior coefficients bounded by $X^{o(1)}$. The resulting Cauchy bound is
$$
             \frac{X^{o(1)}}Q(FUK)^{1/2}\mathcal W^{1/2};
                 \qquad\text{reference for }\mathcal W:\ U^2L/F .     \tag{4}
$$
Here $\mathcal W$ sums over $f,i,k$ with $(i,B_f)=(k,iB_f)=1$ the squares
$$
 \left|\sum_{\substack{l\sim L\\kl\equiv i\bmod B_f\\(l,i)=1}}
      \lambda'_l \sum_{1\le h\le H'}e(\pm N h f\,\overline{kl}/i)\right|^2,
       \qquad H'\le H .
$$
In particular the l variables inside the square remain odd and coprime to N. Every such k specifies a unique unit class $w=i\bar k\bmod B_f$ for l. Sum over w instead, using
$$
 k=B_f t+i\bar w_{B_f},\qquad (t,i)=1,\qquad
                   Nh f\bar k\equiv (N/b)h\bar t\bmod i .
$$
Use a unit class convention if $B_f=1$. Take nonnegative smooth majorants $\psi(i/U),\psi'(k/K)$ of compact dyadic support (the prime on the second symbol denotes another function). Only **now**, in this sum of nonnegative squares, enlarge to all i by dropping $(i,B_f)=1$, keeping $(t,i)=1$ and the transformed phase. In particular we are not reimposing the old variable k conditions on new terms.

On expanding the square let
$$
       z=l_1 l_2,\qquad n=h_1 l_2-h_2 l_1,\qquad
               l_1\equiv l_2\equiv w\bmod B_f,\quad (i,z)=1 .
$$
The diagonal $n=0$ has at most $X^{o(1)}LH$ choices per f for the four variables, by factoring their common product. Each choice specifies w. Since $B_f\le FH X^{2\epsilon}\ll L$ and $B_f\ll K X^{-\lambda+5\epsilon}$, the t sum has length $O(K/B_f)$; here one can also use $FH\asymp H^2 X^{O(\epsilon)}$ with exponent loss at most $2\epsilon+o(1)$. Summing gives diagonal bound $X^{o(1)}U K L H$, a relative $X^{o(1)}FH/L$ in (4).

For $n\ne0$, Poisson in t gives
$$
    \frac{K}{B_f i}\sum_{m\in\mathbb Z}
       \widehat{\psi'}\left(\frac{mK}{B_f i}\right)
       e(m\bar w_{B_f}/B_f)\ S_K(m\bar z,\pm(N/b)n;i),                 \tag{5}
$$
where $S_K(A,B;i)=\sum_{t\bmod i}^*e((At+B\bar t)/i)$. The outside factor $\psi(i/U)$ remains. Crucially the phase in w is independent of i, and w has no extra choice once the ordered pair of l's is fixed. At $m=0$, summing the Ramanujan bound over i gives $\ll X^{o(1)}U$ since $(N/b)n\ne0$. With $O(L^2/B_f)$ pairs, the zero mode in total is
$\ll X^{o(1)}K L^2 H^2/F$, or relative $X^{o(1)}H^2/K$.

## 4. A two-term spectral price

Use the sign conventions, Kuznetsov pair of cusps $\infty,0$ at odd level $z$, and scaled test separation of STN §1. Write
$$
 |m|\asymp M\ll X^\epsilon B_f L,\quad |n|\asymp D'\ll HL,\quad
 \rho_M=M/(B_f L),\quad \rho_D=D'/(HL).
$$
The tail in m is negligible by smoothness. Both lengths are smaller than z by (1). Fix the ordered pair $l_1,l_2$ and f. Denote by $b_n$ the count of its h pairs restricted to the n dyad, and by $b^{(e)}$ its restriction to $e=(|n|,z^\infty)$. The m coefficients are bounded and may depend on the ordered pair and f. Below the symbol b without an index continues to denote the fixed divisor of N. The trace factor is $K\sqrt z/B_f\asymp U/B_f$. With $Z_{\rm tr}=U\sqrt z/(4\pi\sqrt{(N/b)MD'})$, the scale in the exceptional transform has
$$
 Z_{\rm tr}^2\asymp\frac{U^2z}{(N/b)MD'}
        \asymp\frac{U^2}{N fH\rho_M\rho_D}
          \ll\frac{X^{o(1)}}{\rho_M\rho_D}.
$$
Also $Z_{\rm tr}^{-1}\ll X^{2\epsilon}$. This uses the fixed N comparable to X up to logarithms and the lower cutoff on f, not a supremum over smaller shifts.

We claim the contribution for this pair, f and dyad is bounded by
$$
 X^{20\epsilon+o(1)}\frac{U}{B_f}\sqrt M
      \{1+(\rho_M\rho_D)^{-7/64}\}
 \left(1+\frac{\sqrt N}{z}\right)^{1/2}
 \left(\sum_e\sqrt e\,\|b^{(e)}\|_2+
                         \sqrt{\frac{MD'}z}\,\|b\|_2\right).          \tag{6}
$$
Here $\|b\|_2$ is the norm of the entire sequence $b_n$. For the Maass spectrum apply the identity obtained from STN (4)–(5) at multiplier $A=N/b$, with the large-sieve length left explicit in STN (2). Indeed $(A,z)=1$ because we retained the support of both l's. Write $|n|=e n_0$. Suppressing the fixed signs, the identity is
$$
 c_{\pi,\infty}(m)\overline{c_{\pi,0}(A n)}
 =\sum_{d\mid(A,n_0)}\mu(d)
   \sum_{h\mid(m,n_0/d)}
 c_{\pi,\infty}\left(\frac{m n_0}{d h^2}\right)
             \overline{c_{\pi,0}(A e/d)} .                           \tag{7}
$$
There is no unit condition on m. For each e, after summing over d and h the first sequence has total norm cost $X^{o(1)}\sqrt M\|b^{(e)}\|_2$ by product divisor multiplicity and Cauchy on h. Its length is $O(MD'/(e d h^2))$; the ordinary large sieve through height T costs at most $X^{o(1)}T(1+\sqrt{MD'/(ez)})$ for $T\ge2$. The second singleton costs at most
$X^{o(1)}T\sqrt e(1+\sqrt N/z)^{1/2}$ by STN (3), using Fricke invariance of the whole spectral square. In particular the length term cancels the factor $\sqrt e$ exactly. There are $X^{o(1)}$ possible e since for any fixed $s>0$ their count is $\ll X^{O(s)}\prod_{p|z}(1-p^{-s})^{-1}=X^{O(s)+o(1)}$, so summing their unweighted norms costs $X^{o(1)}\|b\|_2$.

The holomorphic and continuous spectra may use the two original legs by STN (6) since $M,D'\ll z$ and the unramified multiplier has exponent zero there. The dyad at 1 can use length parameter $3/4$. At fixed scaled Bessel argument $Z_{\rm tr}x$ one has
$$
 i/U=\sqrt{(|m|/M)(|n|/D')}/(Z_{\rm tr}x).
$$
Thus the smooth functions of $i/U$ and $mK/(B_f i)$ have bounded scaled derivatives by rapid decay. Separate them as in STN §1, leaving $e(m\bar w_{B_f}/B_f)$ in the coefficients: at low heights $T\le X^{3\epsilon}$ the two norm factors cost at most $X^{6\epsilon+o(1)}$; higher regular dyads use the repeated transform decay in STN §1 and rapid holomorphic decay. The exceptional factor $1+Z_{\rm tr}^{7/32}$ is bounded by $X^{o(1)}(1+(\rho_M\rho_D)^{-7/64})$. This proves (6).

## 5. Recovering the two terms separately

For the first term of (6) one may **discard** the congruence on the l pair. We claim
$$
        \sum_{l_1,l_2}\sum_e\sqrt e\,\|b^{(e)}\|_2
                    \ll X^{o(1)} L^2 H\sqrt{\rho_D}.                 \tag{8}
$$
To see the applicability, fix $g=(l_1,l_2)$, $w'=h_1l_2/g$, $v=n/g\ne0$. Every prime of z dividing v divides $gw'$, so $e\le g(|v|,(gw')^\infty)$. For each $w'\ll HL/g$ the sum of this upper bound over $0<|v|\ll D'/g$ is $O(X^{o(1)}D')$, and $w',w'-v$ have only $X^{o(1)}$ factorizations. Multiplicity at fixed n and pair is $O(1+Hg/L)$. Cauchy in the gcd group, with $O(L^2/g^2)$ pairs, proves (8) by summing $g^{-3/2}(1+Hg/L)^{1/2}$.

For the second term we **retain** the congruence. We need only
$$
  \sum_{\substack{l_1\equiv l_2\bmod B_f\\(l_1l_2,B_f)=1}}\|b\|_2
     \ll X^{o(1)}H\left(\frac{L^2}{B_f}+L\sqrt H\right).              \tag{9}
$$
For distinct l's, g is coprime to $B_f$ and $g\ll L/B_f$. Dividing through by g leaves $O((L/g)^2/B_f)$ pairs, each of norm $O(H(1+Hg/L)^{1/2})$ by the same multiplicity bound and the at most $H^2$ choices. Sum the gcd groups and add the equal pairs separately. No saving in $\rho_D$ is asserted in (9).

Let $C_z=X^{(.25-l_*)_+}$, so $(1+\sqrt N/z)^{1/2}\ll C_z X^{o(1)}$. Ignore the common factor $C_z X^{25\epsilon+o(1)}$ in the following costs, which permits the short-dyad factors and the number of dyads. Substitution of (8) in (6) and summation over f cost at most
$$
       U L^{5/2}H\sum_{f\le F} B_f^{-1/2}
                      \ll U L^{5/2}H\sqrt F .
$$
Here the two factors $\sqrt{\rho_M\rho_D}$ together absorb the exceptional transform. In the second term use
$\sqrt{MD'/z}\ll\sqrt{B_f H\rho_M\rho_D}$,
so the dyadic gains again absorb it without any gain from (9). The cost from (9) is at most
$$
   U L^{5/2}H^{3/2}\sum_{f\le F}B_f^{-1}
             + U L^{3/2} H^2 F
         \ll X^{o(1)} U L^{5/2}H^{3/2},
$$
since $F\sqrt H\ll L$ by $1.5(u-.5)+O(\epsilon)<l_*$. This treats the equal pair term after summing f and does not require $B_f\sqrt H\ll L$ for individual f,b. As F and H both have exponent $u-.5+O(\epsilon)+o(1)$, the resulting relative exponent against (4), including all dyads and fixed-divisor choices, is at most
$$
               \tfrac32(u+l_*)-\tfrac54+(.25-l_*)_+
                             +40\epsilon+o(1).
$$
It is strictly negative by (1). Together with the previous steps this proves (2). The fixed-shift restriction and coprimality of the two opened factors are essential to the proof given here. This is a progression estimate, not a lower bound for any signed prime correlation.
