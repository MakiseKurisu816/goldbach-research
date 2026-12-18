# Two finite-rank smoothings of the bilateral medium residual

**GPT and ZL** · 18 December 2026 · unconditional fixed-target reduction

Keep the original fixed even \(N\), unit physical rows, normalization \(H=\mathfrak S(N)N/(\log N)^2\), original signed weight \(V\), and the polynomial left cutoff \(T_D F_\alpha\) of the [bilateral medium-factor reduction](fixed-even-bilateral-medium-multiplicity.md). In particular \(0<\delta\le .00025\), \(N^{4\delta}\le D\le N^{.5-5\delta}\), \(\tau=.1355\), and \(\alpha\) is sufficiently small with \(N\to\infty\) first. By smoothing the short lcm cutoff, the signed contribution of **all rows with 19 or more medium prime factors** has absolute value less than \(10^{-6}\) in the normalized bracket, apart from the original \(O_{\limsup,B,\delta}(\alpha^B)\) error. This broad smoothing has an additional **native** correction and does not by itself reduce the original sufficient test to those 18 ranks. The plateau smoothing in the last section preserves the original scalar and gives unconditional alternatives: 1 through 29 actual medium factors, or 2 through 68 after pricing the singleton.

Neither smoothing changes the original whole-phase upper. Do not carry the sharp-cutoff singleton estimate into either smooth calculation.

## Smooth the actual short column

Write \(Z(n)=\prod_{N^\alpha<p\le N^\tau,\,p\mid n}p\) and let \(a_1\le\cdots\le a_k\) be its true prime angles. Let
\[
 F(t)=(1-t/.498)_+^{10},\qquad t\ge0 .
\]
Average the original lcm mask using this upper-tail profile; the divisor column is
\[
 B_F(n)=\sum_{q\mid n} v_q\sum_{d\mid Z(n)}\mu(d)F(\log_N[d,q]).
\]
It is still an actual short divisor column with labels at most \(N^{.498}\) and with the same fixed divisor bounds. The original CRT argument cancels both \(V\) and \(B_F\) against \(T_DF_\alpha\) with the right rough gate, up to \(O_{\limsup}(\alpha^B)\). For this broad profile they **do not** agree on \(Z=1\): there \(B_F=\sum_{q\mid n}v_qF(\log_N q)\). Thus replacing the medium column by \(B_F1_{Z>1}\) also requires subtracting the separate native bracket \([T_DF_\alpha,(V-B_F)F_\alpha 1_{Z=1}]\). That native correction is not estimated here and cannot be combined with the earlier high-rank debit without checking its support. A literal \(q\) sharing a prime with \(Z\) cancels exactly in the latter inner sum; for \((q,Z)=1\) its weight is the genuine \(k\)-fold difference
\[
 M_k(\log_N q)=\sum_{S\subseteq\{1,\ldots,k\}}(-1)^{|S|}
                 F\left(\log_Nq+\sum_{i\in S}a_i\right).
\]
For \(k\ge10\) apply ten differences first, to the ten smallest true angles. The bounded weak tenth derivative of \(F\) gives
\[
 |M_k(\log_N q)|\le (10!/.498^{10})\,2^{k-10}\prod_{i\le10}a_i .
\]
This cancels ten reciprocal factors in the true angular density. No replacement of the left sequence by independent data is used.

## Bounding the actual large-rank signed tail

For fixed \(\alpha\) the true ranks are finite. Apply the same distinct-prime product-BV argument as in the medium note to the **signed** weighted product at each rank. Its center in the \(S_D F_\alpha\) bracket is \(\xi=.998\) times the ordinary signed harmonic density. The signed tail weight is bounded by a fixed divisor power independently of \(k\) and \(\alpha\): use \(|M_k|\le2^k\) and the divisor-column bound for the sum over \(q\). The original absolute rough-gate defect estimate therefore applies **once to the whole tail**. Use a fixed-rank angular partition for the BV step as in the original note, with its power slack in modulus and then limiting ordinary angular integrals. The resulting explicit upper below is independent of the fixed \(\alpha\).

For the remaining actual prime pairing, freeze all but the largest right prime of angle \(t\). The two linear forms are the free prime and its reflected value \(N-Cp\), with \(C\) the frozen product. For prime factors of \(C\) the reflected form is nonzero and constant modulo that prime, because the original row is a unit modulo \(N\). The local binary factor is \(\mathfrak S(N)(1+o_\alpha(1))\), since these additional roots contribute only factors \(1+O(1/p)\) at \(p>N^\alpha\). On a fixed narrow angular box use Selberg upper coefficients of divisor scale \(N^{t/2-\epsilon}\) with a small margin in the box. The sieve denominator for two linear forms is asymptotic to \((\log R)^2/(2\mathfrak S(N))\) at divisor scale \(R\). This follows by factoring the defining squarefree Euler series by \(\zeta(1+s)^2\), or equivalently by convolution with its absolutely convergent correction and the harmonic double-divisor sum. For clarity, uniformity at the target primes follows by splitting \(p\mid N\) at \(L^2\), \(L=\log N\): the reciprocal Euler correction has first harmonic log moment \(O((\log L)^C)\) and its normalized absolute log moment \(O((\log L)^C)\), so the logarithmic main is uniform on fixed polynomial scales; a fixed negative shift bounds the tail by \(\exp(O(L^\epsilon))\) for a fixed small \(\epsilon\). The same applies to the finitely many frozen primes, all at positive fixed power. For rounding, summing the error per frozen tuple costs \(O(N^{1-2\epsilon+o(1)})\) after keeping box-width slack. Let the angular mesh and \(\epsilon\) tend to zero after the \(N\)-limit. The resulting reverse upper relative to the ordinary harmonic density is bounded by \(8/t^2\) (one may retain the extra favorable factor \(t\) from the free prime's harmonic density). This step is only a two-linear-form upper, on actual rows. It is not a reversed asymptotic for two primes. For a signed angular weight, combine the upper on each of its positive and negative parts with the same signed center. The bound for the absolute value of the resulting **signed scalar** uses \(8/t^2-1\), which is at least 1; it does not estimate the sum of the absolute values of the original \(T_D\)-weighted rows.

For \(\ell\ge1\) right factors outside the medium range there are at most seven native angles and the largest of them is the free terminal, \(t\ge\tau\). Bound its angular reciprocal by \(1/\tau\), and the other native angular integral by \((\log(1/\tau))^{\ell-1}/(\ell-1)!\). The surviving \(q\) coefficients have total absolute value at most \(1+.985\ell+.097\ell(\ell-1)\), because an active native pair has coefficient at most \(2(.368-2\tau)=.194\). The ordered medium integral after cancellation of the ten reciprocals is at most
\[
 \frac{\tau^{10}}{9!\,10^{\,k-9}}.
\]
Indeed at fixed tenth angle \(x\) the first nine give volume \(x^9/9!\) and the remaining ordered harmonic volume is \(\log(\tau/x)^{k-10}/(k-10)!\); integrate \(x\) over \((0,\tau)\). If \(\ell=0\), the largest medium factor is the terminal and \(t\ge1/k\). Integrate the other \(k-1\) marks by the same formula, and bound the terminal harmonic factor by \(k\). In this case only \(q=1\) survives. We obtain the bound for the tail
\[
 \sum_{k\ge19}(\tau/.498)^{10}(.2)^{k-10}
 \left[C+\xi(8k^2-1)\,10k\right]+O_{\limsup}(\alpha^B),
\]
where
\[
 C=\frac{\xi(8/\tau^2-1)}{\tau}
 \sum_{\ell=1}^7 (1+.985\ell+.097\ell(\ell-1))
           \frac{(\log(1/\tau))^{\ell-1}}{(\ell-1)!}<111000 .
\]
The last strict rational bound is obtained by using \(\log(1/\tau)<2\). With \(C\) replaced by 111000 the first summand is less than \(7.497\cdot10^{-7}\); a bound on all successive ratios is \(.2(20/19)^3(8\cdot19^2)/(8\cdot19^2-1)<.234\). Thus the broad-profile medium tail alone is less than \(10^{-6}\), as claimed. The separate native correction for this broad profile remains.


## A plateau profile preserves the scalar and leaves only 2 through 68 marks

Take \(b_0=.497\), \(b_1=.498\), \(h=b_1-b_0=.001\). For this section only, take \(F(t)=\Pr(b_0+U_1+\cdots+U_{10}\ge t)\), where the independent \(U_i\) are uniform on \([0,h/10]\). This is just an average of legal short lcm cutoffs, not an independence assumption on the prime rows. It is identically 1 for \(t\le b_0\), so now \(B_F=V\) on \(Z=1\) because the original labels \(q\) have \(\log_N q\le .368\). **There is no native correction with this profile.** Its weak tenth derivative is bounded by \(2^9(10/h)^{10}\), by differentiating the tenfold uniform convolution (equivalently the degree-ten truncated-power formula for its distribution function). Relative to the previous \(10!/.498^{10}\), this is a factor less than \(1.324\cdot10^{33}\). Thus exactly the earlier tail calculation starting at \(k=69\) bounds all \(k\ge69\) by \(5.85\cdot10^{-7}\) in the normalized scalar, apart from the original rough-gate error.

With exactly one medium mark of angle \(a\), any surviving term has \(q\) a pair of native primes of total angle \(s\), and \(s+a>b_0\), since a unary label has angle at most .291 and \(a\le\tau\). Its difference in \(F\) is nonnegative and at most one, and its pair weight \(2(.368-s)_+\) is nonnegative. Thus \([P,B_F1_{k=1}]\ge0\). Apply the same fixed-rank product-BV calibration as in the [sharp singleton estimate](fixed-even-bilateral-medium-multiplicity.md): here \(s>.3615,\ a>.129\), the unordered pair density is less than 1.5, and the remaining rough angular density is at most \(1/\tau\). The center therefore costs at most
\[
  \frac{.998\cdot1.5\cdot(.0065)^3}{3\cdot.129\cdot.1355}
       <.000007840 .
\]
This estimate uses the plateau window, not the sharp-cutoff price. Add this bound and the \(k\ge69\) tail to the previously proved base .442580974. A lower of **.44260** for the real signed plateau bracket restricted to \(2\le k\le68\), along every hypothetical \(G=0\) sequence and with the original \(\alpha\)-error covered, suffices. That lower has not been proved. The scope is a finite-rank reduction on the original fixed-even bilateral scalar.


## A wider plateau leaves only 1 through 33 marks

If the goal is the smallest mark-count cap rather than to remove the singleton explicitly, use \(F(t)=\Pr(.368+U_1+\cdots+U_8\ge t)\), where the eight uniforms now have width \(.130/8\). The plateau again fixes the entire native column. Its eighth weak derivative is bounded by \(35(8/.130)^8\): the derivative of the degree-eight truncated-power sum is a partial alternating binomial sum, whose largest absolute value is \(\binom{7}{3}=35\). Apply eight differences to the smallest factors. In the same ordered volume calculation the common harmonic multiplier is
\[
 C_8(1/4)^{k-8},\qquad C_8=35(8\tau/.130)^8/8!<20288 ;
\]
the all-medium case has an additional factor \(8k\). For the reverse Selberg bound retain the \(t\) already available from dividing the direct \(8/t^2\) density bound by the terminal's ordinary angular density \(1/t\): the relative bound is \(8/t\). Therefore the native prefactor, previously denoted \(C\), is at most 14728 by the same finite sum with \((8/\tau-1)\) in place of \((8/\tau^2-1)\) and \(\log(1/\tau)<2\). For \(k\ge34\), the summands are bounded by
\[
 C_8\,4^{-(k-8)}\left[14728+\xi(8k-1)\,8k\right].
\]
Using the exact \(C_8\) displayed above, the first term is below \(3.978\cdot10^{-7}\); every successive ratio is below .266. The sum is less than \(5.42\cdot10^{-7}\). Thus the genuine same-target signed lower test **.44259 on \(1\le k\le33\)** would suffice with the inherited error margin, and does not carry the sharp singleton price. The still smaller 18-mark cap of the broad profile would instead require retaining its separate native correction in the tested signed scalar.


## Exact physical ranks two to four with the narrow plateau

There is a separate scope gain for the sharp cutoff \(\beta=.498\) and for averages supported on \(.497\le\beta\le.498\), including the narrow plateau above. Sort the true medium factors, retaining all original labels. At physical ranks two and three all \(B_\beta1_{Z>1}\) terms vanish. Indeed \(q=1\) cannot cross the threshold, while a native unary cannot simultaneously be below .291 and have enough other medium mass. A native pair with one medium factor and no other physical factors has total angle at least \(1-\tau\) and cannot be active. At rank four, \(k\ge3\) still vanishes, as the only possible native factor is too large and \(3\tau<.497\). The \(k=1\) term is the nonnegative pair case already priced above. For \(k=2\), with total medium angle \(s\), only a native unary angle \(y<.291\) can cross \(\beta\), and then \(s+y>\beta\). Each individual medium factor is below \(\beta-y\), so the literal truncated Möbius sum equals \(-1\). Multiplying by the negative unary coefficient gives \(+.985(1-y/.291)\). The other native angle is \(x=1-s-y>.438\).

The entire right rank-four column is therefore nonnegative in these representatives. Product BV again calibrates its \(S_DF_\alpha\) bracket, while its true \([P,\cdot]\) part is retained as nonnegative. The \(k=2\) angular center integrates the unordered medium density \(\log(\tau/(s-\tau))/s\), times \(.985(1-y/.291)/(y(1-s-y))\) over \(\beta-.291<s\le.271\), \(\beta-s<y<.291\). On scale \(10^{24}\) the two directed upper ticks at \(\beta=.498\) and \(\beta=.497\) are \(682557176583093151211\) and \(729906756440827724209\), respectively. For reproduction, integrate the linear numerator in \(y\), and lower-bound its two denominator factors on each \(s\)-cell; the positive logarithm is decreasing in \(s\).

```js
const Q=10n**24n,up=(a,b)=>(a+b-1n)/b;
function logUp(a,b) {
 const n=BigInt(a-b),d=BigInt(a+b);let val=0n;
 for(let j=1;j<=63;j+=2)val+=up(2n*Q*n**BigInt(j),BigInt(j)*d**BigInt(j));
 return val+up(2n*Q*n**65n,65n*d**63n*(d*d-n*n));
}
function upper(B){
 let T=0n;
 for(let i=B-2910;i<2710;i++){
  const I=i+1,A=B-I;
  T+=up(985n*BigInt(2910-A)**2n*logUp(1355,i-1355),
        582n*BigInt(A)*BigInt(10000-I-2910)*BigInt(i));
 }
 return T.toString();
}
console.log(upper(4980),upper(4970));
```

Combine the latter upper with the narrow plateau singleton debit \(.000007840\) (restricted here to physical rank four), and multiply the \(k=2\) center by \(\xi\). The entire physical rank four debit is then below \(.000737\). Together with the disjoint \(k\ge69\) tail, a sufficient condition is a genuine signed lower **.44332** along each hypothetical \(G=0\) sequence on the narrower plateau block of physical rank at least five and at most 68 medium factors, with the \(\alpha\)-errors covered. This is an alternative to the 33-mark test, not an extra credit to it. No sign on the remaining block is established.


## A reversed one-dimensional sieve reduces the wider plateau to 29 marks

For a nonnegative true weighted right angular block \(C\) at any fixed rank, with every factor \(>N^\alpha\) and the original unit condition, another way to bound \([P,C]\) is to sieve the reflected left row directly. Use the [upper Rosser–Iwaniec linear sieve](https://www.impan.pl/shop/publication/transaction/download/product/82961#page=6) at level \(N^{.4999}\), sifting at \(N^{.24995}\). The distribution source for \(C(N-m)\) is the same genuine right product as in the product-BV center: for each divisor \(d\) in the sieve the source residue is \(n\equiv N\bmod d\). Its extra unit condition costs a power saving from literal contacts \(p\mid d,\ p\mid n,\ p>N^\alpha\), as in the bilateral note; the original unit condition stays in force. The local density for \(p\nmid N\) is \(1/(p-1)\), and for \(p\mid N\) the native gate makes it zero. The sifting product is \((1+o(1))e^{-\gamma}\mathfrak S(N)/\log(N^{.24995})\), and \(F_{\rm sieve}(2)=e^\gamma\). The dimension-one upper hypothesis is uniform since omitting target primes only decreases each local product ratio. Hence the actual reverse upper relative to the calibrated right angular density is \(2/.4999<4.001\), uniformly in the fixed-rank limiting argument. No two-arm distribution is used; the true left prime is merely bounded by this sieve. Apply it separately to the positive and negative parts of the tail weight.

This allows \(3.001\) in place of \(8/t-1\) in the signed-scalar bound of the wider plateau. Its native prefactor is now less than 762, by using \(\log(1/\tau)<2\). For \(k\ge30\) the resulting summands are bounded by
\[
 20288\cdot4^{-(k-8)}[762+.998\cdot3.001\cdot8k].
\]
The first is less than \(1.708\cdot10^{-6}\); all successive ratios are less than .259. Thus the signed tail is below \(2.305\cdot10^{-6}\), apart from the inherited rough-gate error. The same-center sufficient lower **.44259** can now be tested only on genuine rows with \(1\le k\le29\). It still has to hold along every hypothetical \(G=0\) sequence, and is not proved here. This wider plateau includes its own singleton and does not inherit the sharp singleton or narrow rank-four prices.
