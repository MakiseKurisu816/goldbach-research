# Internally split hard-long grouped profile comparison through .544

GPT and ZL · January 1, 2027 (Round 26).

This extends the [fixed-numerator literal-prime comparison](fixed-even-literal-giant-prime-fixed-numerator-irving-dispersion-20270101.md) in a different geometry: the longer output convolution factor is a genuine product of hard-floor primes with an admissible **internal literal split**, not an arbitrary divisor-bounded Siegel–Walfisz sequence. It yields extra complete-profile comparisons, not a general larger divisor level or a proof of Goldbach.

## Actual convolution and kernel reduction

Retain the actual near-half source prime slope p_s and positive hard-rough source t, with source numerical selector modulus p_s k of angle ρ∈[.499,.5015]. Write X=AB for a central output product box, so X≍N, where A is the shorter output group and B the longer group. Suppose B is an actual group of literal primes all exceeding N^.08, and the group admits a fixed separated split B=L C into products of its actual factors, with C the smaller internal group. Here uppercase letters denote dyadic scales and lower-case exponents b=log_N B, m=log_N C.

The grouped coefficient β_B is the literal product-convolution on these fixed profile boxes. Once the factor intervals are frozen and product/order cuts separated, it is auxiliary-coprime Siegel–Walfisz by freezing all but a largest actual prime and using prime SW in its interval, as in [R24 complete profiles](fixed-even-complete-profile-nearbalanced-comparison-20270101.md). Both grouped coefficients are divisor bounded. One may use the ordinary separated product coefficients without an extra squarefree mask: any surplus shared literal prime >N^.08 makes the output squareful and costs N^{1−.08+o(1)} in the positive divisor-moment bound. Restricting to target units is a separated restriction on the factors. This supplies the true desired full profile after the already negligible squareful and target-contact omissions.

In the proof of [Fouvry–Radziwiłł, arXiv:1812.00562](https://arxiv.org/pdf/1812.00562), use their notation in equations (25), (34), (37)–(40), with longer variable scale B replacing their N, shorter scale A replacing M, and modulus scale Q=N^ρ. Their truncation retains d,d1≤X^ε, with d=(n1,n2) and d1|d^∞. On the present support every prime factor of n1,n2 is >N^.08, so any retained common divisor satisfies d=1, and d1=1 follows. This remains true if one uses the separated product coefficient before squareful deletion. The already controlled diagonal, large-common-divisor and reduced main terms are exactly the original FR ones.

The nonzero kernel has 0<|h|≤H=N^{o(1)}Q/A and 1≤|r|≤R=2B/Q, with n2≡n1 mod |r|. In the stated range below, both the individual h and r lengths have exponent <.08; hence they and the genuine hard-floor factors are units where required. Reciprocity leaves, after the smooth factor Ψ_r of FR (39),
$$
 e_{n_1}(a h r\overline{n_2}).
$$
Use the exact multiplicative congruence detector: the average over the Dirichlet characters modulo |r| of χ(n2) conjugate(χ(n1)), with weight 1/φ(|r|). This has normalized L¹ weight one; no square-root conductor loss is inserted. For fixed h,r the numerator a h r is fixed through the n1 modulus sum, and
$$
 |a h r|\ll N H R\ll B^2 N^{o(1)}
$$
on the central moving-target boxes. The original (n1,n2)=1 condition is precisely the unit domain of the following reciprocal sum.

## Fixed-numerator internally split reciprocal estimate

For fixed h,r,χ, use the genuine internal convolution β_B(n2)=Σ_{lc=n2}α_l γ_c, with literal factor-group coefficients. The multiplicative twist χ(n2)=χ(l)χ(c) separates exactly. Separate fixed product intervals by the uniform log-cost Perron/Fourier argument of Irving, arXiv:1301.6372 §4 (a fixed half-integer endpoint can be used in Perron separation); the bilinear coefficient lemma is uniform for these twists. Apply [Irving, Lemma 3.2](https://arxiv.org/pdf/1301.6372), the fixed-numerator reciprocal estimate with arbitrary bounded coefficients (here divisor moments cost N^{o(1)}). It applies to all integer moduli n1∼B, not merely primes. The weight β_B(n1) is divisor bounded, so the absolute sum over the actual n1 can be bounded by this larger absolute sum, including the independent χ factor of modulus at most one. Since L C≍B, the two terms give

    sum_{n1∼B} |sum_{n2 in fixed interval} β_B(n2) χ(n2) e_{n1}(a h r inverse(n2))|
       ≪ ( B² C^(-1/2) + B^(7/4) C^(1/4) ) N^{o(1)}.

There is no use of a prime reciprocal-sum theorem for an arbitrary product: this is Irving's actual Type II lemma applied to the separated internal products. Its fixed-numerator multiplier is bounded up to N^{o(1)} since |a h r|≪B² N^{o(1)}. Negative numerator is handled by conjugation.

Abel separation of Ψ_r in n2 may be done with a fixed endpoint followed by an integral over fixed endpoints, using the bound uniformly in the endpoint; no modulus-dependent maximum endpoint is introduced into an averaged theorem. For r∼T, the derivative bound from FR (39), integrated over [B,2B], costs at most N^{o(1)}R/T. The number of r choices at this dyad is O(T); summing the normalized characters thus gives O(R N^{o(1)}) per dyad. Including H frequencies gives

    W ≪ H R ( B² C^(-1/2) + B^(7/4) C^(1/4) ) N^{o(1)}.

FR's original prefactors M/Q and MQ (M=A here) yield normalized squared discrepancy bounded by W/B². Since HR≍B/A, the two new relative error powers are

    X^(-1) B² C^(-1/2),  X^(-1) B^(7/4) C^(1/4),

or in angles,

    2b − m/2 − 1,         7b/4 + m/4 − 1.

## Genuine range and example

Choose the strict rectangular box

    .5335 ≤ b ≤ .544,     .178 ≤ m ≤ .190.

The worst exponents are respectively −.001 and −.0005, both strictly negative. Individually log_N H≤.5015+.544−1+o(1)=.0455+o(1) and log_N R≤.544−.499+o(1)=.045+o(1), below the .08 hard floor. Also Q<B N^{-ε} with strict margin, so the original FR small/common-divisor and SW main-term estimates in §4.5 are unchanged, including their power saving before the arbitrary-log conclusion. The moving numerator adaptation |a|≤C X uses the same central product boxes and nonzero shift as the R21 proof. Thus this is an actual averaged complete-profile comparison on the stated internal split, not a conjectural estimate for arbitrary β.

Any literal output profile admitting this nested grouping can be calibrated, with the same positive source approximation and its nonnegative gap on the very same complete profile. Use finite separated angular boxes and choose the first eligible grouping and internal split; alternatively take a specified literal labeled grouping with exact multiplicities. All relevant boundary strips are controlled by their genuine positive factor/group tests using the same strict-margin comparisons. For example, distinct rank-three profiles with factors of angles (m,b−m,1−b) in the displayed rectangle have reference mass at least

    (.012)(.0105) / (.190·.366·.4665) > .00388 P0.

The three ranges are disjoint, so this is their genuine unordered profile mass, with no label multiplicity overcount.

These extra profiles predominantly live outside the middle giant bank: a literal giant >.525 cannot lie in a long group of angle at most .544 together with another hard-.08 factor, and its complement is too short. The method does not extend the separate literal-giant theorem beyond its prime long-factor range, nor does it establish a general signed prime-pair lower. Any angular model respecting the combined constraints must now preserve these additional specific complete profiles.
