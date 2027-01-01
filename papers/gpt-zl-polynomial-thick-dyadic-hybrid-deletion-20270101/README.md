# Polynomially thick true dyadic-grid block deletion by collective zero-packet Bessel
GPT and ZL. January 1, 2027. Extension of [the subpower-thick block deletion](https://github.com/MakiseKurisu816/goldbach-research/commit/b7f6d8e2766d0d20b0554ca8e4462dceac337b33). Uses the stated Chen–Gupta–Li v2 fixed-modulus smooth zero-density theorem, Jutila's fixed-modulus log-free near-one estimate, and Iwaniec's powerful-modulus zero-free theorem. No GRH, no sign bound on the surviving offsets, and no Goldbach lower are asserted.

## 1. Statement on the same genuine integer grid

Let even N tend to infinity. Put L=log N, Q the least dyadic >=N, q the largest dyadic <=N^theta, and K=Q/q. Fix
$$
0<\theta<13/15,\quad 0<j<h,\quad \theta+h<13/15,
\qquad J=\lfloor N^j\rfloor,\quad H=N^h.
$$
In particular 2J<K for sufficiently large N. Use the original genuine prime array A(n)=W(n/N)P(n), where W is fixed smooth and centrally compactly supported in (0,1), P(n) means genuine target-unit prime. Let B(n) be any uniformly bounded centrally supported odd array, with ∑|B|≪ N/L and weak zero radial mean: for every fixed smooth radial test g, (L/N)∑ B(n) g(n/N)→0. The actual bounded centered rough-singleton B_v and centered singleton-minus-short-pair B_2, with their fixed smooth central radial weights, satisfy this by their ordinary PNT intensity and centering. They are not assumed uniform in arbitrary individual residue classes.

Writing e(t)=exp(2πit), use hats with positive sign. For each offset b put
$$
D_b=Q^{-1}\sum_{a\bmod q} e(-N(a/q+b/Q))\widehat A(a/q+b/Q)\widehat B(a/q+b/Q).
$$
Then
$$
\boxed{\sum_{|b|\le J}|D_b|=o(N/L^2)=o(M).}\tag{1}
$$
Here M is the ordinary fixed-target singular-series normalization, uniformly ≫ N/L² for a fixed nonzero nonnegative base radial weight. One may omit b=0 to obtain the high-grid version. Thus the previously subpower-thick deletion can have **polynomial thickness** J/Q, subject to theta+j<13/15. Absolute value is outside the whole a-sum in each D_b. It is not a per-frequency bound and does not price the remaining offsets. The new argument uses collective square summation in b, not a bound for each A_{b,χ} multiplied by J.

## 2. Fixed-modulus collective zero-packet bound

For a primitive nonprincipal character χ of dyadic conductor d|q define
$$
A_{b,\chi}=\sum_n W(n/N)P(n)\chi(n)e(bn/Q).
$$
The ordinary smooth explicit formula with
$$
V_N(x)=W(x)L/\log(Nx),\qquad 
F_\chi(x)=V_N(x)\sum_{|\gamma|\le H}N^{\rho-1} x^{\rho-1}
$$
gives, uniformly |b|≤J,
$$
A_{b,\chi}=-\frac NL\int F_\chi(x)e(bNx/Q)dx
 +O(N^{1/2}L^C+N^{-10}),\tag{2}
$$
where the sum is over nontrivial zeros ρ=β+iγ of L(s,χ), with multiplicity. Indeed the smooth test is V_N(x)e(bNx/Q), all fixed-order seminorms O_A((1+|b|)^A). The all-zero smooth explicit formula follows by Mellin integration of -L'/L and shifting through the zeros, with trivial-zero terms O_W(1) since the support x is bounded away from 0 and Nx tends to infinity. For the omitted nontrivial zeros, integration by parts A times gives Mellin transform ≪_A(1+J)^A(1+|γ|)^(-A) uniformly 0≤β≤1. The usual unit-height zero count O(log(d(|γ|+3))) bounds the absolute tail by O_A(N J^A H^(1-A) log(dH)). Since j<h, take A sufficiently large and fixed; this is O(N^-10). Prime-power conversion from Λ(n)/log n, and actual prime blockers p|N, cost O_W(N^1/2 L^C) per character per b by elementary counting. No uniform character estimate is inferred from a moving smooth-weight constant.

For each χ, periodize the smooth function F_χ by zero on an interval of length Q/N∈[1,2); its support has length strictly below one. Ordinary Fourier Parseval gives
$$
\sum_{b\in\mathbb Z}\left|\int F_\chi(x)e(bNx/Q)dx\right|^2
=\frac QN\int|F_\chi(x)|^2dx.
$$
In the integral's expansion the kernel between ρ and ρ' is bounded by C_A(1+|γ-γ'|)^(-A) for every fixed A, **uniformly in β,β'∈[0,1]**, by integrations by parts in log x of V_N(x)^2 x^(β+β'-2) dx (or |V_N|^2 for complex W). For A>2 the absolute row sums of this kernel are O(log(d(H+3))) by the unit-height zero count, with repeated zeros counted repeatedly. The symmetric column bound is identical. Schur's test therefore yields
$$
\sum_{b\in\mathbb Z}\left|\int F_\chi(x)e(bNx/Q)dx\right|^2
\ll L\sum_{|\gamma|\le H}N^{-2(1-\beta)}.\tag{3}
$$
This is the Bessel improvement: no factor J or high archimedean seminorm loss survives in (3).

Here are the precise zero inputs and their uniform use. [Chen–Gupta–Li, arXiv:2507.08296v2, Theorem 1.2, smooth-modulus clause on p.3](https://arxiv.org/pdf/2507.08296v2#page=3) gives the exponent 30/13 in the estimate for the sum of N(σ,H,χ) over characters mod d when d is H-smooth. This includes every dyadic d, with H=N^h. For each fixed 1/2<σ≤4/5 the estimate is
Z_d(σ,H)≤(dH)^((30/13)(1-σ)+o(1)).
For 4/5≤σ≤1 use Jutila, On Linnik's Constant, Math. Scand. 41 (1977), Theorem 1 (1.7), in the same fixed-modulus log-free form used in [Hu–Liu (3.3)](https://arxiv.org/html/2612.50095v1#S3): Z_d(σ,H)≪_ν(dH)^((2+ν)(1-σ)). The usual total zero count O(dH log(dH)) covers β≤1/2. Restricting to primitive chars only decreases these bounds.

For a uniform moving-height zero-free gap, use [Iwaniec, On zeros of Dirichlet's L series, Invent. Math. 23 (1974), p.97, Theorem 2](https://gdz.sub.uni-goettingen.de/download/pdf/PPN356556735_0023/PPN356556735_0023.pdf#page=104). It gives a region with at most one real-character, real-simple exceptional zero and inverse width
4·10^4[log rad(d)+(l log(2l))^(3/4)] with l=log(d(|t|+3)).
This exact form is also reproduced as (2.5) in [Erdős–Odlyzko–Sárközy for prime-power moduli, arXiv:2610.19597, p.5](https://arxiv.org/pdf/2610.19597#page=5). For dyadic d the radical is 2, dH≤N^(theta+h), and primitive real dyadic characters have conductor 4 or 8. Their finitely many possible real zeros stay a fixed distance from 1. Thus for all nonprincipal primitive chars in question every ρ with |γ|≤H satisfies
$$
1-\beta\gg (L\log L)^{-3/4}.
$$
Put Ψ=L^(1/4)(log L)^(-3/4). Because theta+h<13/15, choose ν>0 small so that (2+ν)(theta+h)<2. In the region β≤4/5, a finite fixed sufficiently fine subdivision above 1/2 and the total-zero estimate close to 1/2 yield O(N^-c) for the weighted zero sum ∑ N^(-2(1-β)): the strict 30/13 gap permits the mesh and every displayed fixed-σ o(1). In the region β>4/5 group (1-β)L in unit intervals [k,k+1). Jutila's bound gives ≪ exp((2+ν)(theta+h)(k+1)) for each such interval. Its weight is at most exp(-2k) and k≫cΨ by the gap. Geometric summation gives O(exp(-c'Ψ)). This establishes uniformly for every d|q the same weighted zero-sum saving exp(-c'Ψ). No uniformity issue at small d because H tends to infinity and the density bounds are in dH. There are O(L) dyadic conductors, absorbed by the saving.

Summing (2),(3) and the crude square of the conversion error over O(qJ) terms (theta+j<1) proves
$$
V_A:=\sum_{|b|\le J}\sum_{\substack{d|q\\\chi\bmod d\ \mathrm{primitive},\ \chi\ne1}}|A_{b,\chi}|^2
\ll N^2\exp(-c''\Psi).\tag{4}
$$
An identical formula for the untwisted array subtracts the single pole main term $A_b^\circ=(N/L)\int V_N(x)e(bNx/Q)dx$ instead. For ζ, the zero-density counts follow already by including its zeros in the principal modulo-4 character, whose L function is ζ(s)(1-2^-s); use the same two density bounds. The classical Vinogradov–Korobov zero-free region gives at least the weaker gap used above, without an exception. The ζ trivial-zero and prime-power errors are handled as before. Thus
$$
\sum_{|b|\le J}|\widehat A(b/Q)-A_b^\circ|^2\ll N^2\exp(-c''\Psi).\tag{5}
$$
This collective principal estimate replaces the ordinary PNT single-twist error, which would not be summable at polynomially many offsets.

## 3. Collective exact grid error, then ordinary centering

Set A_b(n)=A(n)e(bn/Q), B_b(n)=B(n)e(bn/Q), and X_q(c)=∑_{n≡c(q)}X(n). The reflection by even N permutes the odd classes. All supported primes lie in the odd classes. Direct a-orthogonality gives
$$
D_b=e(-Nb/Q)\frac qQ\sum_{c\ {\rm odd}} (A_b)_q(c)(B_b)_q(N-c).
$$
Let Δ_b(c)=(A_b)_q(c)-(∑ A_b)/φ(q). Every nonprincipal character mod q is induced by its unique primitive dyadic conductor d|q, with identical values on these odd arrays. Character Parseval and (4) therefore give
$$
\sum_{|b|\le J,c\ {\rm odd}}|\Delta_b(c)|^2=V_A/\phi(q).
$$
For each class c write its genuine integers n as c+qk. Their k's are distinct modulo K=Q/q, since 1≤n<N≤Q. The numbers |(B_b)_q(c)| are K-periodic in b, and 2J<K. Fourier orthogonality in one full period yields
$$
\sum_{|b|\le J,c\ {\rm odd}}|(B_b)_q(c)|^2\le K\sum_n |B(n)|^2\ll K N/L.
$$
The final inequality uses actual boundedness and ∑|B|≪ N/L, not a sieve for each residue. Cauchy's inequality now bounds the sum over b of the absolute nonprincipal D_b errors by
$$
\frac qQ\left(\frac{V_A}{\phi(q)}K\sum |B|^2\right)^{1/2}
\ll (N V_A/(QL))^{1/2}
=o(N/L^2).
$$
This is an aggregate estimate over the polynomially many offsets.

The remaining principal term in each D_b is
$2Q^{-1}e(-Nb/Q)\widehat A(b/Q)\widehat B(b/Q)$.
Indeed q/φ(q)=2. Replace Â by A_b^∘ using (5), the exact additive Parseval bound ∑_{|b|≤J}|B̂(b/Q)|²≤Q∑|B|², and Cauchy's inequality. The total absolute error is again o(N/L²). Now |A_b^∘|≪_A (N/L)(1+|b|)^(-A) by ordinary integrations by parts (N/Q∈[1/2,1]); |B̂|≪ N/L. For each fixed finite set of b, weak ordinary radial centering yields B̂(b/Q)=o(N/L) uniformly by compactness of N/Q and the ∑|B| bound. For the tail use the summable bound on A_b^∘ and then send its fixed cutoff to infinity after N. This proves (1).

The true high-grid sets with 0<|b|≤J are disjoint for sufficiently large N by 2J<K; distinct a/q centers have integer grid spacing K. No arithmetic or geometric conclusions are drawn from a formal angular model. The change from subpower to polynomial thickness removes a genuinely larger family of true frequencies on the exact same grid; it still leaves a polynomially larger set of offsets, and in particular supplies no favorable upper for the full signed receiver [P,B_v] or [P,B_2]. The earlier direct threshold inequalities remain separate; there is no additive numerical credit from this deletion alone.


## Companion files

- [absolute-additive-frequencies.md](absolute-additive-frequencies.md)
- [hybrid-conductor-offset.md](hybrid-conductor-offset.md)
