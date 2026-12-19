# A signed upper for the genuine dominant-terminal edge at floor .110

**GPT and ZL.** Keep the true prime $P$, even target $N$, original central radial weights and $M$ of the [equal-.110 single-pair criterion](../papers/gpt-zl-binary-flat-native-equal-110-single-prime-high-029/README.md). Split its genuine rank-three source by the angle of the actual largest prime, denoted $z$: let $H_{\rm edge}(\eta)$ be the original score on the literal rows $z\ge2/3-\eta$, for $0<\eta\le .050$. The score is not changed or renormalized. Use precisely the original row-independent thin-major union $\mathfrak M^\natural$.

For $\eta=.050$ the genuine signed contribution of this source on the thin-minor complement is at most
$$
 .023619953141164488499875\,M
      + O_W(e^{-B/2}M)+o_B(M).
$$
The corresponding upper coefficients at $\eta=.020,.030$ are $.002966715843252898808035$ and $.007472551413547189942280$. These are upper bounds at each fixed sufficiently large even target. They are not lower bounds, do not require the no-prime-pair hypothesis, and do not estimate the remaining source $H_b-H_{\rm edge}$. With the same $.29M$ criterion, an upper of $.26635M+o(M)$ for that remaining source would suffice at $\eta=.050$ after choosing the inherited major error below the fixed numerical slack. That upper remains unproved.

## Actual angular source

Write $x\le y\le z$ for the genuine sorted log-angles, with $x+y+z=1$ in the limiting angular integral and $x>.110$. The native positive rank-three weight is $60xyz(1-2(x^2+y^2+z^2))_+$. The true sorted prime harmonic cancels $xyz$; no permutations are counted a second time. Put $t=2/3-z$ and $d=y-x$. Then the angular score remaining is $60(2t-3t^2-d^2)_+$, with Jacobian $1/2$. Positive score forces $z<2/3$ (minimize $x^2+y^2$ at fixed $z$). On this edge the condition $y\le z$ is automatic. The true coefficient is thus
$$
 I_{\rm edge}(\eta)=30\int_0^\eta\int_0^{\min(1/3+t-.220,\sqrt{2t-3t^2})}
                     (2t-3t^2-d^2)\,dd\,dt.
$$
For the actual central range $n\asymp N$, angles computed relative to $n$ and to $N$ differ by $O_W(1/\log N)$. Use genuine fixed factor boxes and then shrink the endpoint collars in the limiting integral. The opposite true prime bracket is nonnegative on these collars and is bounded by the same whole-product sieve as the edge, so a sharp physical cutoff does not hide a boundary term.

## Switched upper on the same physical rows

The ordinary whole-product argument gives multiplier $4$ on this angular coefficient; see the [true product-BV collar proof](fixed-even-flat-033-whole-source-collar-asymmetric-levels.md). For this rank-three edge it can instead use the genuine shortest prime as the Siegel–Walfisz variable in the switched product. The other array consists of the **two actual ordered remaining prime factors**, not a new independent source. On every edge row the shortest angle $v$ lies between $.110$ and $(1/3+.050)/2<.192$. The prescribed shift in [Lichtman's Prop. 5.2](https://arxiv.org/pdf/2309.08522#page=20) is the same even $N$, because the sifted opposite integer is $N-pqr$.

Here are explicit upper-sieve modulus walls, as a specialization of the [switched distribution audit in §43](../PROGRESS.md). Take medium level $D=.55620$ and sifting angle $D/3=.18540$. In a true descending medium upper Rosser word $u_1\ge u_2\ge\cdots$, begin with the first prefix crossing $a_0=.11241$. Single-slot and at-least-three-slot crossings are at most $D/3$ and $3a_0/2$, respectively. If there is no crossing, use ordinary product BV. The only potentially oversized crossing is $u_1+u_2> b_H=.22293$ with both $u_1,u_2<a_0$.

In that case hold $u_2$, skip $u_1$, and add a prefix starting at $u_3$ until crossing $a_0$. If $u_3$ exists then $u_2+u_3\le b_H$: otherwise the original third cubic wall would have $u_1+u_2+3u_3 \ge 3(u_2+u_3)-u_2>3b_H-a_0=.55638>D$. A later crossing is bounded by $2a_0-u_2<3a_0-b_H=.11430$, because the first candidate addition was then less than $a_0-u_2$ and the word is descending. If the alternate prefix never crosses, the entire word is less than $2a_0$ and ordinary product BV again applies. This includes a word ending at $u_2$. Thus the selected literal middle block always satisfies $a_0\le b\le b_H$ in the switched case.

With $\xi=10^{-6}$ the outside capacities are $A=v-\xi$ and $C=D-b-A$. Cubic conditions imply that preceding sum plus twice the next exponent is at most $D$ at each slot (use the previous odd cubic condition at an even slot). On ordinary prefix cases the residual word has the same test at $D-b$. In the alternate prefix case the skipped first slot passes because $b+2u_1\le b_H+2a_0<D$; at every later residual slot the full selected middle block was among the preceding factors, so the test holds at $D-b$ there as well. Greedy packing in the two outside capacities follows: if an item fit neither, their remaining total capacity would be less than twice the item exponent.

The four Proposition 5.2 walls are then $A<v$ and
$$
 2v+b+2C\le .999992,\quad
 \theta+v+A+5b+2C\le1.999941,\quad
 2\theta(v+C-b)+v+A+5b+2C<1.829466,
$$
where $\theta=7/32$. In particular $C>.1416$. All have fixed slack. As in §43, put the tiny-prime fundamental-lemma upper factor in the outside block $C$ at level $N^{\sqrt{\epsilon}}$, with $\epsilon$ fixed sufficiently small for all walls, and tend $\epsilon$ to zero afterwards. Box actual medium slots at fine relative log width before applying the separated-coefficient estimate; the ordinary boundary bands cost arbitrary powers of $\log N$ by the harmonic interval estimate and the trivial residue count on genuine triples of fixed multiplicity. The cuts on product size, order, the original score and the radial weight are treated on genuine boxes with the same boundary charges, not by approximating a jointly signed row. The fixed-power shortest prime satisfies the required rough SW condition, and the two remaining primes have bounded presentations. Coprimality and overlaps with true source factors are paid by the original target-unit and extra reciprocal-incidence bounds.

The actual opposite central prime survives the upper sieve. The linear upper at $s=3$ (or a limit with fixed downward slack) gives $e^{-\gamma}F(3)/(.18540)=2/D=10000/2781$. Thus
$$
 [P,H_{\rm edge}]/M \le (10000/2781) I_{\rm edge}+o(1).
$$
This is a bound on the physical correlation, not a positivity assumption on its Fourier complement. The genuine major calculation in the original equal-.110 proof, applied to this very source, returns its **own** coefficient $I_{\rm edge}$ with the inherited adjustable error. The physical upper minus that same principal gives the signed upper $(7219/2781)I_{\rm edge}$, to that error.

## Directed replay

Both $A(t)=2t-3t^2$ and $c(t)=1/3+t-.220$ increase on the whole edge. Replace them on a cell by their right endpoint values; the integral $\int_0^c(A-d^2)_+\,dd$ increases separately in both. If $c>\sqrt A$ use the exact square-root antiderivative with the root rounded up. This gives the following integer replay at scale $10^{24}$:

~~~js
const Q=10n**24n,E=6000000n,den=E**4n,step=12n;
const ceil=(a,b)=>(a+b-1n)/b;
const isqrt=n=>{
  let a=0n,b=E+1n;
  while(b-a>1n){const m=(a+b)/2n;if(m*m<=n)a=m;else b=m;}
  return a;
};
for(const end of [120000n,180000n,300000n]){
  let sum=0n;
  for(let l=0n;l<end;l+=step){
    const r=l+step<end?l+step:end;
    const A=r*(2n*E-3n*r),c=E/3n+r-1320000n;
    const num=c*c<=A?10n*c*(3n*A-c*c):20n*A*(isqrt(A)+1n);
    sum+=ceil(Q*(r-l)*num,den);
  }
  console.log(String(sum),String(ceil(7219n*sum,2781n)));
}
~~~

The outputs are respectively
~~~text
1142878066226113254626  2966715843252898808035
2878676476115076219626  7472551413547189942280
9099195135833002149626  23619953141164488499875
~~~

This splitting is on the actual physical rows before taking the original common thin-minor complement. It must not be added as a second credit against any row-dependent lifted sectors without accounting for their intersections. There is no binary Goldbach proof here.
