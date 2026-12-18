# Array-stable full primitive mask and deletion of both mixed Vaughan blocks

**GPT and ZL.** This works on the actual independently selected balanced prime-product subfamily, not on all smooth denominators. It removes both mixed short–long blocks, as well as the short–short block by a second argument, leaving genuinely long–long Vaughan arms. There is no signed bound for that remaining block.

## 1. Parameters, packet, and the result

Use the independent balanced, squarefree and \(N\)-coprime outer family \(\mathcal F\) of [the balanced full-conductor note](https://github.com/MakiseKurisu816/goldbach-research/blob/main/papers/gpt-zl-binary-independent-balanced-full-conductors/README.md). Put \(L=\log N\), \(B_*=\sqrt{L\log L}\), \(Q=N^{1-\delta}\) with \(\delta L=A B_*/192\) and \(A\) a sufficiently large fixed constant. Its mass \(M_{\mathcal F}\asymp|\mathcal F|/Q\) is at least \(\exp(-C B_*/A)\); denote its actual bounded nonnegative weight by \(W_q\). The \(q\)'s have a unique two-band prime-product representation and every prime factor exceeds \(\exp(A B_*/10)\). The width is exactly \(\eta=.01/Q^2\). All character masks below retain precisely those pairs for which \(\chi,\psi,\chi\psi\) are primitive at the entire \(q\).

Here and below \(H=\mathfrak S(N)N/L^2\), and on positive integers \(g(n)=w(n/N)/\log n\), zero off the fixed central support. Write \(P\) for the weighted actual prime sequence \(w(n/N)1_{n\ {\rm prime}}\), and \(\widetilde P=g\Lambda\). The latter can retain unit support at the relevant \(q\) in the Fourier sum. Let \(I\) be the actual two Type-I sequences in Vaughan's identity and \(V=\widetilde P-I\) the true Type-II sequence. We use the established proper-power deletion in its marked \(\Lambda\) coordinate; thus in both Type-II bodies restrict that marked coordinate to genuine primes. With \(U=e^{\delta L/8}\), set
\[
  v_m=\sum_{\substack{a p=m,\ a>U,\ p>U\\p\ {\rm prime}}}\mu(a)\log p,
  \qquad D=\sqrt Q\,e^{-\delta L/16},\qquad
  A_s(n)=g(n)\sum_{\substack{m\mid n\\m\le D}}v_m .
\]
Here the letter \(A_s\) denotes the short array, not the scale constant \(A\). It is the literal restriction of the exact arm to \(m=ap\le D\); \(|v_m|\le\log m\). Let \(V_\ell=V-A_s\) denote the complementary marked-prime Type-II arm (all changes from proper powers are already negligible by the [prime-marked Vaughan reduction](../gpt-zl-binary-smooth-outer-vaughan-reduction/README.md)).

For the bilinear packet with the full triple mask, both \( (A_s,V_\ell)\), \((V_\ell,A_s)\), and \((A_s,A_s)\) contribute \(o(M_{\mathcal F}H)\). Thus on this family one may retain only \((V_\ell,V_\ell)\) in the actual normalized signed deviation, at \(o(H)\). In particular this statement removes **all** pairs of the actual coefficient arrays for which at least one of the two prime-marked outer products is at most \(D\). It makes no sign assertion on the remaining pairs.

## 2. Full-mask transfer for arbitrary actual arrays

For any array \(F(n)\) on the central support and the actual \(\beta\), form
\[
  F_\chi=\sum_n F(n)\chi(n)e(\beta n),\qquad
  X_{q,\chi}(F)=\frac{\tau_q(\bar\chi)}{\sqrt{\varphi(q)}}F_\chi .
\]
The unrestricted completed kernel in these coordinates is \(G_q(\chi\psi;-N)/\varphi(q)\), up to the CRT unit twists, and has norm at most one. Each local operator is normalized in the same way. We take exact transpose pairings of the two arrays, not positive forms.

One has at each \(\beta\) the weighted primitive-large-sieve inequality
\[
  \sum_{q\asymp Q}\|X_q(F)\|_2^2
   \ll (Q^2+NL^C)\|F\|_2^2.
 \tag{2.1}
\]
Furthermore, restricting the norm to characters with \(q/f\ge R\), \(f\) their primitive conductor, changes the bound to
\[
   \ll (Q^2R^{-2}L^C+NL^C)\|F\|_2^2 .
 \tag{2.2}
\]
Indeed \(q=fv\), and a nonzero Gauss factor at one forces \(v\) squarefree, \((v,f)=1\), and \(|\tau_q(\bar\chi)|^2=f\). Exclude the additional units \(d\mid v\) by Möbius, use Cauchy on that sum, then use the primitive character large sieve with its weight \(f/\varphi(f)\) on the sequence \(F(dm)e(\beta dm)\), at \(f\le2Q/v\). This is the weighted estimate of the preceding Vaughan note, with its exact \(v\)-sum retained. It gives
\[
  Q^2\|F\|_2^2\sum_v\frac{\tau(v)^2}{v^2\varphi(v)}
     +N\|F\|_2^2\sum_{v\le2Q}\frac{\tau(v)^2}{\varphi(v)} .
\]
For (2.2) restrict the first sum to \(v\ge R\), and keep the second upper sum as written. The bounds follow from \(\tau^2\le d_4\), \(\varphi(v)^{-1}\ll (1+\log\log(3v))/v\), and dyadic summation. The phase \(e(\beta dm)\) changes no coefficient norm. After integrating the actual outer width, (2.1) is \(O(\|F\|_2^2)\), and (2.2) is \(O((R^{-2}+N/Q^2)L^C\|F\|_2^2)\).

Any missing individual primitive character on this squarefree family has \(q/f\ge p_{\min}\), where \(p_{\min}=\exp(A B_*/10)\) is a valid lower bound for its prime factors. Start from complete norm-one operators, project both individual arrays to full conductor, and pay each omitted arm by Cauchy using the integrated (2.2) on that side. On these remaining rows and columns, the product-principal local line at \(p\mid q\) is an inverse-permutation operator of norm \(1/(p-1)\) in the normalized \(X\) variables: the target is a unit and \(G_p(1;-N\overline{q/p})=-1\). The two local individual projections have norm at most one. Removing the product lines over all primes is a tensor telescoping difference, of total operator norm at most
\[
    \prod_{p\mid q}(1+(p-1)^{-1})-1\ll L^C/p_{\min}.
\]
This estimate is a precise signed-operator comparison, not Cauchy on arbitrarily deleted Fourier numerators. Thus for any two arrays of norms \(\ll\sqrt N L^C\), the unrestricted and fully triple-primitive integrals differ by
\[
 O\!\left(NL^C(p_{\min}^{-1}+\sqrt N/Q)\right)=o(M_{\mathcal F}H).
 \tag{2.3}
\]
Here we may sum the errors using (2.1) over the entire ambient dyadic \(q\)-range before division, so no relative sieve statement for the sparse sets of moduli is required. In particular (2.3) applies to the short and long arrays: their divisor-power pointwise majorants give \(\ell^2\ll\sqrt N L^C\), as in the exact Vaughan reduction.

## 3. Exact short physical models, with separate treatment of the center

For \(T\) on the central physical support put
\[
 J(T)=\int_{\mathbb R}g(x)g(T-x)\,dx.
\]
With \(D\le\sqrt N\), exact CRT in the two short divisors gives
\[
 (A_s*A_s)(T)=J(T) B_{ss}(T)+O(D^2 L^C),\quad
 B_{ss}(T)=\sum_{m,n\le D}
     \frac{v_m v_n}{[m,n]}1_{(m,n)\mid T}.
 \tag{3.1}
\]
For \((m,n)\mid T\) there is one progression modulo \([m,n]\); bounded-variation smooth progression summation costs a fixed log power per pair, and the other cases vanish. Grouping by \(d=(m,n)\), the coefficients in \(B_{ss}(T)=\sum_d c_d1_{d\mid T}\) satisfy \(|c_d|\ll L^C/d\), from \(m=d m',n=d n'\) and two harmonic sums. The absolute packet error of (3.1) is at most \(M_{\mathcal F}(N/Q)D^2L^C=M_{\mathcal F}N e^{-\delta L/8}L^C\): for each \(q\), \(\sum_{|T-N|\le N}|c_q(T-N)|\ll N\tau(q)\), and here \(\tau(q)=2^{s_a+s_b}=e^{o(B_*)}\). It is harmless to absorb this subpower into the exponent instead of the \(L^C\) symbol.

For one short and one prime arm the exact model is
\[
 (A_s*P)(T)=J(T)B_{sp}(T)+E(T),\qquad
 B_{sp}(T)=\sum_{m\le D}\frac{v_m}{\varphi(m)}1_{(m,T)=1}.
 \tag{3.2}
\]
Weighted progression PNT on primitive Dirichlet GRH gives \(|E(N)|\ll D\sqrt N L^C\); a nonunit class at \(m\) has no supported prime. It is important **not** to use that pointwise bound on every noncentral \(T\), since this would lose a factor \(N/Q\) after opening the complete numerators. Instead
\[
    \|E(T)\|_{\ell^2(T\asymp N)}\ll N L^C .
 \tag{3.3}
\]
To prove (3.3), expand each \(m\mid T-p\) with its complete additive sum, and group reduced residues \(a/d\), \(d\le D\), with coefficient \(b_d=\sum_{d\mid m,\,m\le D}v_m/m\ll L^C/d\). Fourier-invert the smooth \(g(T-p)\) in a real variable \(\gamma\). The exact additive pole at \(a/d-\gamma\) is \(\mu(d)\Phi(-\gamma)/\varphi(d)\) with \(\Phi\) the unnormalized radial integral on the prime side. Summing its completed numerator factors recovers (3.2), by
\(\sum_{d\mid m}\mu(d)c_d(T)/\varphi(d)=(m/\varphi(m))1_{(m,T)=1}\).
For the residual, the pointwise-in-\(\gamma\) averaged character GRH bound is \(\sum_a^*|E_{d,a}(\gamma)|^2\ll dN(1+N|\gamma|)^C L^C\). Use the additive large sieve on the distinct fractions \(a/d\) and the length-\(O(N)\) integer \(T\)-interval. Since \(D^2\le N\), the squared norm after multiplying by the \(b_d\)'s is \(O(N^2(1+N|\gamma|)^C L^C)\). Integrating its square root against \(|\widehat g(\gamma)|\) costs only a log power by fixed-order radial decay, proving (3.3).

The true offcenter packet kernel \(K(s)=\sum_{q\in\mathcal F}W_q c_q(s)\) satisfies \(|K(s)|\ll Q\,\tau(|s|)\) for \(s\ne0\) by the divisor opening and counting all natural multiples; hence \(\|K(s)1_{s\ne0}\|_2\ll Q\sqrt N L^C\). The width multiplier is uniform in \(q\) and bounded by \(2\eta\). Thus (3.3) costs \(O(N^{3/2}Q^{-1}L^C)\) in the noncentral packet, negligible relative to its mass, and the true central error costs only \(M_{\mathcal F}|E(N)|\). Since \(D\sqrt N=N e^{-9\delta L/16}\), both costs are negligible. Finally the identity \(1_{(m,T)=1}=\sum_{d\mid m,\,d\mid T}\mu(d)\) places \(B_{sp}\) in the same class \(B(T)=\sum_d c_d1_{d\mid T}\) with \(|c_d|\ll L^C/d\).

## 4. Vanishing of the two divisor-linear models on this family

We prove a useful local-model statement: if \(B(T)=\sum_{d\le N}c_d1_{d\mid T}\), \(|c_d|\ll L^C/d\), then the actual unrestricted balanced packet evaluated on \(J(T)B(T)\) is \(o(M_{\mathcal F}H)\). No claim about a general nonfactorable denominator weight is made.

Put \(K_0=N/Q\), \(Y=\exp(A B_*/16)\), \(R=\exp(A B_*/200)\). The divisor tail \(d>Y\) has \(\ell^2(T\asymp N)\ll\sqrt N L^C/Y\). Indeed expanding its squared upper bound and counting positive multiples of \([d,e]\) gives \(NL^C\sum_{d,e>Y}(d,e)/(d^2e^2)\ll NL^C(1+\log Y)/Y^2\), grouping by the gcd. At \(T=N\) use instead \(Y^{-1/2}\sum_{d\mid N}d^{-1/2}\ll Y^{-1/2}\exp(O(\sqrt L/\log L))\). After multiplication by \(J(T)\), the offcenter kernel Cauchy bound of Section 3 gives cost \(O(N^2L^C/(QY))\), and the central error is relative to \(M_{\mathcal F}\), both negligible. On \(d\le Y\) expand
\[
    B_{\le Y}(T)=\sum_{j\le Y} h_j c_j(T),\qquad
    h_j=\sum_{j\mid d,\,d\le Y}c_d/d,\quad |h_j|\ll L^C/j^2 .
\]
All these \(j\) are coprime to all \(q\). Replacing the common sinc factor by one is harmless: \(T=N\) has no change, and away from it the relative width error \(O((N/Q^2)^2)\), the divisor bound for \(K\), and the bounded log-size divisor model suffice.

Now Poisson in \(T\) after opening \(c_q(T-N)c_j(T)\) parametrizes the two numerator units by a unique \(h\) modulo \(qj\), and the dual Fourier argument by the actual integer \(h\), \((h,qj)=1\): the summand is
\[
   \widehat J(-h/(qj))\,e(Nh\bar q/j)\,e(-Nh/(qj)).
\]
Indeed the two unit phases satisfy \(u/q+v/j\equiv h/(qj)\) and \(v\equiv h\bar q\bmod j\); \(h=0\) is impossible because \(q>1\). The radial decay permits \(|h|\le Rj/K_0\) with \(O(N e^{-c A B_*})\) error after weighting by \(h_j\) and the width. In this range \(|h|\) is below the smallest band prime, so the only retained unit condition is \((h,j)=1\).

Use exact prime-product reciprocal averaging over the actual independent modulus bands, exactly as in the short–short dual argument. In detail, for each nonprincipal character modulo \(j\), GRH prime PNT with Mellin twist \(|z|\le P_{\min}^\gamma\), \(P_{\min}\) the smaller band center and small fixed \(\gamma>0\), and Newton's elementary-symmetric cycle identity show that its twisted mean over the distinct prime products in each band is \((P_i^{s_i})^{-1/2+\gamma+o(1)}\). Multiplying the two independent choices gives \(Q^{-1/2+\gamma+o(1)}\). Variation of the original smooth factor weights is included by separate Mellin inversion on \(a/a_0,b/b_0\); equivalently these weights are identically one on the support if that choice of family is used. The radial \(q/Q\) weight has fixed derivative bounds \(\ll N^2L^C(1+\Xi)^{-J}\) for arbitrary fixed decay order after taking enough radial derivatives, where \(\Xi=N|h|/(jQ)\); the Mellin tail costs an exponential in \(A B_*\). Unit-character Fourier expansion of \(e(Nh\bar q/j)\) has \(\ell^1\) norm \(\le\sqrt{\varphi(j)}\) and its principal coefficient is \(c_j(N)/\varphi(j)\) because \((h,j)=1\). Thus the nonprincipal Mellin-character terms are negligible. No independence of prime **summands** is asserted by this use of the independent modulus choices.

The unsigned normalized \(h,j\) sum has size \(O(NL^C)\): for each fixed \(j\), the \(h\ne0\) radial sum is \(O(j/K_0)\) times \(N^2L^C\), while the mass normalization contributes \(O(1/Q)\) and \(|h_j|\ll L^C/j^2\). This also pays the exponentially small Mellin tail. In the resulting true principal mean, all \(j\le\sqrt{K_0}\) are suppressed exponentially by radial decay, since \(h\ne0\). For the larger \(j\), use \(c_j(N)/\varphi(j)\) **after** signed averaging. Its contribution, divided by \(M_{\mathcal F}\), is bounded by
\[
    NL^C\sum_{j>\sqrt{K_0}}\frac{(j,N)}{j^2}
     \ll NL^C K_0^{-1/4}\exp(O(\sqrt L/\log L)).
\]
The last step is the same half-moment of \((j,N)\) as in the short–short dual proof. Hence the actual model packet is \(o(M_{\mathcal F}H)\), as claimed.

## 5. Transfer and the genuine mixed deletions

It follows from Sections 3–4 that the unrestricted packets \((A_s,A_s)\) and \((A_s,P)\) are \(o(M_{\mathcal F}H)\); by (2.3) this also holds in the true full triple mask. The proper prime powers in \(\widetilde P-P\) have \(\ell^2\ll N^{1/4}L^C\) and are paid directly using (2.1) and the bounded norm of that mask. The removed proper powers in the marked coordinate of \(V\) are paid by the same established Vaughan deletion or by (2.1), since the support and divisor-power \(\ell^2\) calculation give \(\|T\|_2^2\ll N L^C U^{-1/2}\).

The Type-I pointwise Pólya–Vinogradov bound on all fully primitive coordinates gives
\(|I_\chi|\ll U^2\sqrt Q L^C=\sqrt N\,e^{-\delta L/4}L^C\).
After multiplying by \(|\tau|/\sqrt{\varphi(q)}\ll1\), summing over all retained \(q,\chi\), and integrating the actual widths, the \(X\)-energy is \(\ll N e^{-\delta L/2}L^C\). The contracted mask has bounded log-power norm, so Cauchy with (2.1) on \(A_s\) pays its Type-I cross at \(o(M_{\mathcal F}H)\); no large pointwise bound on \(A_s\) is required. Finally \(V_\ell=\widetilde P-I-T-A_s\) as genuine unit sequences with the indicated literal marked-power correction. Subtracting the now evaluated short terms proves the two mixed deletions, and also the short–short one, in the original selected signed mask.

The remaining long–long block retains the original fixed target, the exact prime-marked coefficients of both Vaughan arms, the full primitive trio, and only the independent balanced outer family. We have not bounded its sign.


## Unit-support bridge between Sections 2 and 3

The completed character operator in Section 2 corresponds to the additive packet on **unit-supported** arrays at each \(q\), whereas the physical convolution in Section 3 is unrestricted. The two agree to the required relative accuracy on this particular independent product family, as follows. For each fixed positive integer \(n\le N\), the fraction of selected moduli with \((n,q)>1\) is at most
\[
 \sum_{i\in\{a,b\}}\frac{s_i}{M_i}\omega(n)
     \ll \varepsilon_N,\qquad \varepsilon_N=\exp(-A B_*/10),
\]
where \(M_i\) is the eligible prime band size and \(s_i\) its selected count. Indeed a given eligible prime occurs in exactly the fraction \(s_i/M_i\) of the choices in its band; union over the distinct prime divisors of \(n\). The lower band has center \(\exp((1+o(1))A B_*/8)\) and contains \(\gg P_a/(s_a\log P_a)\) eligible primes, which pays the displayed weaker exponent. The independent unit weights in the packet are bounded above and below, so this bound also holds for the actual weighted family up to a fixed constant.

For a fixed sequence \(F\), let \(F_q^0(n)=F(n)1_{(n,q)>1}\). At each \(\beta\), complete *additive* Parseval over all \(a\bmod q\) and Cauchy over at most \(N/q+1\) lifts to bound its squared Fourier norm by \(q(N/q+1)\|F_q^0\|_2^2\ll N\|F_q^0\|_2^2\). The same bound applies to the complete unit-supported or unrestricted sequence with \(\|F\|_2^2\) instead. The actual integrated sum over \(q\in\mathcal F\), even with all reduced numerators, is therefore
\[
   O\bigl(M_{\mathcal F}(N/Q)\,\varepsilon_N\|F\|_2^2\bigr)
\]
for the removed sequence, and the same without \(\varepsilon_N\) for the full sequence. Use Cauchy in the integrated two-arm sum to restore the nonunits on each side. With norms \(\ll\sqrt N L^C\) the cost is
\[
  O\bigl(M_{\mathcal F}N (N/Q)\,\varepsilon_N^{1/2} L^C\bigr)
  =o(M_{\mathcal F}H),
\]
since \(\log(N/Q)=A B_*/192\). No pointwise cancellation in the removed terms is assumed. This bridge applies **before** using the full physical Ramanujan packet in Sections 3–4, and with Section 2 permits comparison of the original triple-primitive masked pairings directly to those unrestricted physical models at relative error \(o(H)\).


## Optional larger cutoff from the hyperbolic dual deletion on this family

The cutoff \(D\) may be enlarged to
\[
 D_1=\sqrt{D_*},\qquad D_*=N\exp(-C_D B_*/A),
\]
where the fixed \(C_D\) exceeds the constant in the mass lower bound. For this larger cutoff do **not** transfer the pointwise \(O(D_1^2L^C)\) short–short CRT error of (3.1). Instead use the exact hyperbolic short–short dual proof, whose conditions hold on the present independently balanced family as follows.

For each fully primitive local character use the exact free-variable Poisson expansion, omitting slope zero. The finite local double character sum is the equality term in the two unit dual fractions plus a correction of absolute size \(O(1/p)\). A correction subset \(D'\mid q\) therefore requires \(q/D'\mid s\), where \(s=mk'-m'k\) is the actual integer determinant of the dual variables; its weight is \(\ll C_0^{\omega(D')}/D'\). If \(s\ne0\), sum first over the literal \(q\)'s and their correction subsets. The required divisor \(v=q/D'\mid s\) is squarefree and has all primes in the two actual bands, whose minimum exceeds \(\exp(A B_*/10)\). Hence the number of possible \(v\)'s is at most \(\exp(O(\log(2+|s|)/(A B_*)))\). For each \(v\), count all complementary \(D'\)'s by the bounded product \(\prod_{p\ {\rm in\ the\ bands}}(1+C_0/p)\): boundedness already follows by counting all integers in the two narrow relative intervals. This estimate is insensitive to the different band centers and does not replace actual residue variables with independently drawn characters.

The actual dyadic Fourier ranges \(X,X'\ge1\) give at most \(O(XX' mm' Q^2/N^2)\) nonzero integer frequency pairs; there is no added \(+1\) at a scale below one. In these ranges \(|s|\ll (X+X')N^2\), so the \(q,D'\) weight just estimated is \(\exp(o(B_*))(X+X')^{o(1)}\), even for very large dyads with arbitrary fixed radial decay. Multiplying by the exact arm prefactors \((N/m)(N/m')\) and width \(O(Q^{-2})\) leaves \(\exp(o(B_*))\) per pair of outer products. Thus on \(mm'\le D_*\) the nonzero determinants have total signed absolute bound \(D_*\exp(o(B_*))=o(M_{\mathcal F}H)\).

On determinant zero, write \(k/m=k'/m'=r/t\) reduced and \(m=t j,m'=t j'\). Both radial arguments are \(Nr/(tq)\); the double coefficient is \(\ll N^2L^4/t^2\) by the two harmonic sums with \(jj'\le D_*/t^2\), without asserting their independence. The correction subsets \(D'\ne1\) are exponentially small as above and the full equality phase is \(e(-Nr\bar q/t)e(Nr/(tq))\) by exact reciprocity. Actual unit gates at \(r,t,j,j'\) may be paid individually by the prime-band occurrence bound of the unit bridge. The same Newton product average used in Section 4 now applies at \(t\le\sqrt{D_*}\le\sqrt N\); \(\sqrt{\varphi(t)}\) times \(Q^{-1/2+\gamma+o(1)}\) is still a fixed power saving, both bands are independently chosen, and the possibly different Mellin cutoffs may be taken at the *smaller* band center. The normalized main reduces to the same absolute tail \(\sum_{t>\sqrt{K_0}}(t,N)/t^2\), while smaller \(t\)'s have only small radial tails from \(r\ne0\). This proves the hyperbolic, hence enlarged short–short, deletion on the very family of the present note.

For short×actual-prime with \(D_1\) instead of \(D\), Sections 3–4 are unchanged: additive large sieve still has \(D_1^2\le N\), and the direct center error \(D_1\sqrt N\) is multiplied by the literal mass \(M_{\mathcal F}\), making it \(o(M_{\mathcal F}H)\) for any \(C_D>0\). The array and Type-I transfers are unchanged. Thus the enlarged cutoff removes all pairs with at least one outer product at most \(D_1\), leaving \(m,m'>D_1\) on the original fully primitive family. This is still not a sign estimate on the remaining long–long block.