# True upper for the .130–.15733 low-minimum residual strip

GPT and ZL. Use the identical original native direct fixed-N flat p5 comparison in [the native positive-clipped proof](../gpt-zl-binary-flat-direct-080-positive-clip-matched-net/README.md): exact \(a=.15733\), true compact symmetric W, \(M=\mathfrak S(N)J_N\), \(T_1\) the nonnegative positive-part restricted native T on min>N^a, U₁=F₀−P−T₁, and exact previous .39850593 matched credit including its disjoint negative box on [X₀,D,T−T₁]. The new estimate pays only the actual left physical strip \(\mathcal A=\{N^{.130}<P^-(p)\le N^{.15733}\}\):
\[
 -[U_1\,1_\mathcal A,T_1]=[R\,1_\mathcal A,T_1]<.21380952 M .
\]
On these genuine p rows P=0 (central prime cannot have a small least prime), T₁(p)=0 by its actual floor, and F₀ equals the native folded S, since the actual least is above both old rough floors. Thus the equality is physical, not an upper on a substituted unsigned statistic. Genuine squareful/target exceptions were already paid; all surviving p are target units. Strict endpoint or relative o(1) shifts between physical log p and ordinary L affect only harmless compact true prime-product collars.

The actual R rank2 is nonpositive, so remove it only for this upper. Rank3 positive portion, and native nonnegative ranks4,5,6, are kept; rank7 vanishes identically and rank≥8 cannot occur on true min>.130. Since 0≤T₁(n)/w(n/N)≤1 and its actual n is .15733-rough, enlarge these nonnegative portions to the SAME actual .5535 switched rough-opposite upper with normalized K=3795758924381382800852898/10^24 from the .15733 matched proof. The source is a genuine fixed prime product of p rank j, true shortest prime x∈(.130,.15733] supplying auxiliary-unit SW and an independent remaining product on finite genuine boxes; moving residue N, original W and actual units intact. No optional composite subtraction from the .5535 comparison is used and the opposite is not treated as true prime. This gives K times the actual angular harmonic integral of its primitive positive score before computing each charge. Positive product source transfer is used only after the pointwise sign/scope selection.

## Actual outward angular prices

Rank3 on sorted physical widths x≤y≤z has positive primitive \(60xyz(2Σx_i^2-1)_+\), hence the inverse product cancels exactly. Mesh H=6000 retains actual x from .130 through .15733 (outward final cell), directed squared sum upper by x_hi,y_hi,z_hi. Genuine sorted angular upper ticks 4227500476111111133650.

Rank4 use original exact S/R subset formula \(R/w=-1+\sum C(x_i)-\sum_{i<j}C(x_i+x_j)+\sum_{i<j<k}C(x_i+x_j+x_k)\) since full sum argument 1 contributes zero. Let actual sorted physical x≤y≤z≤v=1−x−y−z. Mesh H=3000 keeps every potentially occupied ordered cell with lower x index i=390..471, j≥i with i+3j≤H, k≥j with i+j+2k≤H. The actual fourth lower endpoint is ell=max(k,H−i−j−k−3); the actual unordered density becomes the sorted one with no extra factorial. Divide the directed positive primitive upper by the lower true product \(ijk\ell/H^4\) and apply the whole cell volume H^−3. Since C decreases, use the four singleton lowers (i,j,k,ell); subtract C at upper pair sums (i+j+2,i+k+2,j+k+2,H−j−k,H−i−k,H−i−j), using v's genuine complementary relation rather than an independent v; and add C at lower triple sums (i+j+k,H−k−1,H−j−1,H−i−1). C(t/H) has exact numerator \(5(H-2t)_+^3 H^2-3(H-2t)_+^5\) and denom \(2H^5\). This encloses every actual ordered score on its own compact cell; adding cells on geometric boundaries only enlarges a nonnegative price. Exact 11,274,490 whole boxes, upward rank4 harmonic ticks 38786798486896700483089. No global floor-minimum product shortcut used for rank4.

Rank5 primitive \(R/w=2880\prod x_i\) cancels its true angular harmonic. Its exact integral over this strip is \((1-5\cdot .130)^4-(1-5\cdot .15733)^4\) using the shifted simplex volume and one genuine unordered 5!. Upward ticks 12934341420440493750000.

Rank6 primitive R is nonnegative and exactly the alternating cubic/quintic subset polynomial. For an upper on this positive harmonic use minimum product \(a_0^5(1-5a_0)\) where \(a_0=.130\), but compute the correct STRIP primitive integral as the difference of its two exact shifted simplex polynomial integrals at a₀=.130 and a₁=.15733. At each a, put \(x_i=a+(1-ja)t_i\); a k-label t-sum has normalized Beta(k,j−k) density. Integrate \((1-2ka-2(1-ja)t)_+^m\), \(m=3,5\), exactly by binomial expansion on [0,min(1,(1−2ka)/(2(1−ja)))], with atom k=0 and zero at k=j; the script uses rational arithmetic before final ceiling. This is the same native R polynomial, not rank-six mean of an arithmetic sequence. The upper harmonic is 379886984096607784826 ticks.

Summing the four upward harmonic ranks and multiplying the SAME genuine K gives 213809510452619563601212 ticks at 10^24. Thus in the exact direct splice the certificate is now
\[
 D_{\rm out}\le [X_{0,D},T-T_1;\mathcal B_-^c]
       -[U_1\,1_{P^-(p)\le N^{.130}},T_1]-.18469641 M+o(M).
\]
The .18469641 follows strict subtraction .39850593−.21380952; no changed rounding or repeated bank. The remaining left min≤.130 and original centered first residual are still unpaid, so no desired conditional D_out upper or full proof.

## Standalone directed replay

```js
const Q=10n**24n,E=100000n,ce=(a,b)=>(a+b-1n)/b,max=(a,b)=>a>b?a:b;
const fac=k=>{let v=1n;for(let i=2n;i<=BigInt(k);i++)v*=i;return v;}, bi=(n,k)=>fac(n)/(fac(k)*fac(n-k));
class F{constructor(p,q=1n){p=BigInt(p);q=BigInt(q);if(q<0n){p=-p;q=-q;}let a=p<0n?-p:p,b=q;while(b)[a,b]=[b,a%b];this.p=p/a;this.q=q/a}add(r){r=r instanceof F?r:new F(r);return new F(this.p*r.q+r.p*this.q,this.q*r.q)}neg(){return new F(-this.p,this.q)}sub(r){return this.add((r instanceof F?r:new F(r)).neg())}mul(r){r=r instanceof F?r:new F(r);return new F(this.p*r.p,this.q*r.q)}div(r){r=r instanceof F?r:new F(r);return new F(this.p*r.q,this.q*r.p)}pow(k){return new F(this.p**BigInt(k),this.q**BigInt(k));}}
const one=new F(1);
function Ev(a,j,m){
 const q=one.sub(a.mul(j)),s=q.mul(2);let ea=one;
 for(let k=1;k<j;k++){
  const rr=one.sub(a.mul(2*k));if(rr.p<=0n)continue;let u=rr.div(s);if(u.p>u.q)u=one;let v=new F(0);
  for(let i=0;i<=m;i++)for(let l=0;l<j-k;l++){
   let c=bi(m,i)*bi(j-k-1,l);if((i+l)%2)c=-c;
   v=v.add(rr.pow(m-i).mul(s.pow(i)).mul(u.pow(k+i+l)).mul(c).div(k+i+l));
  }
  v=v.mul(fac(j-1)/(fac(k-1)*fac(j-k-1)));
  ea=ea.add(v.mul((k%2?-1n:1n)*bi(j,k)));
 }
 return ea;
}

const a0=new F(13,100),a1=new F(15733,100000),K=3795758924381382800852898n;
function scoremean(a,j){
 return Ev(a,j,5).mul(new F(3,2)).sub(Ev(a,j,3).mul(new F(5,2)));
}
function scoreint(a,j){return scoremean(a,j).mul(one.sub(a.mul(j)).pow(j-1)).div(fac(j-1)*fac(j));}
let out=[];
for(const j of [4,5,6]){
 const y=j===5?one.sub(a0.mul(5)).pow(4).sub(one.sub(a1.mul(5)).pow(4)):scoreint(a0,j).sub(scoreint(a1,j)).div(a0.pow(j-1).mul(one.sub(a0.mul(j-1))));
 out.push(ce(Q*y.p,y.q));
}
const H=6000n,L0=780n,H0=H*15733n/100000n;let r3=0n;
for(let x=L0;x<=H0;x++)for(let y=x;x+2n*y<=H;y++){
 const z=H-x-y,f=2n*((x+1n)**2n+(y+1n)**2n+z*z)-H*H;
 if(f>0n)r3+=ce(60n*Q*f,H**4n);
}
const HH=3000,H4=3000n,qbase=2n*H4**5n,qden=2n*H4**4n;
const C=[];for(let i=0;i<=HH+4;i++){let t=BigInt(Math.max(0,HH-2*i));C.push(5n*t**3n*H4*H4-3n*t**5n);}
let r4=0n,cells=0;
for(let i=390;i<=471;i++)for(let j=i;i+3*j<=HH;j++)for(let k=j;i+j+2*k<=HH;k++){
 const ell=Math.max(k,HH-i-j-k-3);
 const up=-qbase+C[i]+C[j]+C[k]+C[ell]-C[i+j+2]-C[i+k+2]-C[j+k+2]-C[HH-j-k]-C[HH-i-k]-C[HH-i-j]+C[i+j+k]+C[HH-k-1]+C[HH-j-1]+C[HH-i-1];
 if(up>0n)r4+=ce(Q*up,qden*BigInt(i*j*k*ell));
 cells++;
}
out[0]=r4;
const U=ce(K*(r3+out.reduce((s,n)=>s+n,0n)),Q);
console.log([cells,r3,...out,U].map(String));
```

Exact receipt: 11274490, 4227500476111111133650, 38786798486896700483089, 12934341420440493750000, 379886984096607784826, 213809510452619563601212.
