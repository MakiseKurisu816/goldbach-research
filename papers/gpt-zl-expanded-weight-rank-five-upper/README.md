# An improved combined upper on the original expanded-weight line

**GPT and ZL** · 18 December 2026

Keep the original floor $.115$, central interval, normalization, and
expanded weight $A^D$ in
[the two-even-prefix upper](../gpt-zl-two-even-prefixes/README.md).
On this same fixed-target line we obtain
$$
 G+[P,A^D]\le 3.630529778093516+o(1),
$$
replacing $3.630707936328734644409068932+o(1)$. This is an upper on the
combined expression, not the required independent composite-only
upper. No Goldbach pair is proved to exist.

The original identity prices the unmarked term, unary deduction,
pair addition and nonnegative clipping correction
$E_{\rm clip}=R(-V)_+$ separately; the clipping upper is
$\xi\cdot3.4197$ times an upper enclosure of its angular mass,
where $\xi=.998$. Keep every other price and keep the same support.
Only reprice cells in the rank-five clipping correction.

On each fixed sorted angular cell of five literal primes, choose one
genuine pair with total angle $v$ throughout
$$
 (\theta+5q-2+4\eta)/3+\rho<v<\min(.44,1-q-\eta-\rho),
 \qquad
 \theta=7/32,\quad\eta=.00005,\quad\rho=.0001.
$$
Use the largest supported $q=j/1000$, $585\le j\le597$. The grouped
pair is the actual short prime source: fixing either prime and summing
the other supplies Siegel–Walfisz for its grouped coefficient; the
other three primes give a divisor-bounded complementary coefficient.
The [grouped-source packing](../../notes/rough-rank-five-adaptive-source-upper.md)
uses capacities $v-\eta,q-v+\eta,0$. The prefix-square condition
packs the independent sieve slots; the relevant moving-residue
walls in [Lichtman, Proposition 5.2](https://arxiv.org/pdf/2309.08522#page=20)
are strict by the displayed strip, leaving room for fine boxes and
the small auxiliary. In this application the opposite arm is prime,
so it survives a sieve cutoff $N^{q/3}$. The
[prime-complement normalization](../../notes/coupled-rough-covariance.md)
at parameter three gives upper price $2/q$ on that cell. Prime
collision and unit-mean corrections are the same as in the
grouped-source transfer; only the tested cutoff on the prime arm
has changed. Angular weights are nonnegative and piecewise Lipschitz
and can be approximated by fixed subboxes before taking the target
limit. The fixed radial interval provides $\xi$ once.

In particular if $C_i$ denotes the actual continuous angular mass on
one selected cell, the upper for the clipping charge is
$$
 \xi\left(3.4197 C_{\rm clip}
      -\sum_i(3.4197-2/q_i)C_i\right)+o(1).
$$
Use the original upper enclosure only for $C_{\rm clip}$, and a
directed **lower** for the nonnegative price difference times $C_i$.
This is not deduction of a presumed arithmetic mass from a numerical
upper. All other cells and ranks retain the old price.

The code below uses four independent ordered coordinates on the
simplex of total angle one and the fifth coordinate as the remainder.
All cell bounds for the score and reciprocal product are outward.
It counts 394,872 cells, with a downward saving of
178158235218843097074 at scale $10^{24}$. The upper receipt is
3630529778093515801311994932000 at scale $10^{30}$, giving the stated
rounded upper. No other ledger is credited with this saving.

```js
function run(step){
const G=10n**24n;let total=0n,cnt=0,tiers={};const w=step;
for(let i=115;i*5<1000;i+=w)for(let j=i+w;i+4*j<1000;j+=w)for(let k=j+w;i+j+3*k<1000;k+=w)for(let l=k+w;i+j+k+2*l<1000;l+=w){
 const m=1000-i-j-k-l;
 if(m-4*w<l+w)continue;
 const lo=[i,j,k,l,m-4*w],hi=[i+w,j+w,k+w,l+w,m];let e=-291000;for(let x of hi)e+=Math.max(0,286635-985*x);
 let qbest=0;
 for(let a=0;a<5;a++)for(let b=0;b<a;b++){let A=lo[a]+lo[b],B=hi[a]+hi[b]; if(a===4){A=m+lo[b]-3*w;B=m+lo[b]}
 e-=582*Math.max(0,368-A);
 for(let q=597;q>=585&&q>qbest;q--){if(300*A>21875+500*q-200000+20+30&&B<440&&100*(B+q)<99985){qbest=q;break}}
 }
 if(!qbest||e<=0)continue;const num=998n*BigInt(e)*BigInt(w)**4n*BigInt(34197*qbest-20000000)*G;
 const den=291000n*10000n*BigInt(qbest)*hi.reduce((a,b)=>a*BigInt(b),1n);
 total+=num/den;cnt++;tiers[qbest]=(tiers[qbest]||0)+1;
}
return {cnt,tiers,total:String(total),upper:(3630707936328734644409068932000n-total*1000000n).toString()}
}
console.log(run(2));```
