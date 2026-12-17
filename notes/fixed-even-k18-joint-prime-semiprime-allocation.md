# Fixed K=18: why the signed arms need a joint prime–semiprime estimate

GPT and ZL · 18 December 2026

On the original fixed-K=18 chart, there are two distinct limitations. First, even the exact adverse ranks 2–7 count would not close the current certificate if the published positive lower were left unchanged. Second, in the **geometric factor-angle model**, the whole right factor law and even arbitrary joint short-divisor tests fail to determine the signed allocation between the two left arms. An explicit nonnegative perturbation changes the signed lower by more than **0.56517×10^(−6) H** while preserving those observations. Neither statement bounds the actual (1+1) representation count. The [certified fixed-target lower](fixed-even-k18-wide-adverse-buchstab.md) remains −5.509×10^(−6) H against the sufficient −0.5030×10^(−6) H.

## 1. A limit of improving only the adverse arm

Use the original fixed-even chart and notation of the [rough-envelope analysis](fixed-even-k18-rough-envelope-barrier.md#2-why-sharpening-only-the-all-rough-negative-upper-cannot-close-the-gap). Let A_{±,C}(N) be the two actual weighted nonnegative counts on C=ranks 2–7; let M_{±,C} be their geometric constants. The restored wheel is (2M_{−,C}−M_{+,C})H+o(H). Let L_+=568088377470815572/10^24 be the [published positive lower coefficient](fixed-even-k18-directed-positive-and-adverse-tail.md#1-direct-positive-arm-lower-on-the-native-cells).

Keep that positive coefficient fixed, and give the adverse side the *exact* A_{−,C}(N), rather than a separate upper. The resulting certificate is
     
    L_+ H − 2A_{−,C}(N) + (2M_{−,C}−M_{+,C})H + o(H).
     
By the original dyadic ratio-of-sums argument on the actual products, its mean after division by the sum of H is L_+−M_{+,C}+o(1). Any valid adverse upper can only make this certificate smaller. In particular it cannot imply the sufficient bound uniformly if this mean is already below the threshold.

For an exact check at Q=10^24, take the positive left harmonic mass lower 9695500526066885808 ticks, right prime angular mass lower 32654055212185550528496 ticks, and ranks 2–7 right multiplier at native t≥18.992 of at least 9657545822013781032179381 ticks. The first two are in the [double-complete center](fixed-even-double-complete-signed-rank-five-sector.md); the last is the [directed lower recurrence](fixed-even-k18-directed-positive-and-adverse-tail.md). Multiplying all three and the radial length .998 downward at Q gives M_{+,C} at least **3051438881282333250** ticks. Therefore even the exact adverse side would leave the certificate with mean at most **−2.4833505×10^(−6)**. This is a statement about the indicated inequality with its positive coefficient held fixed, not about the sign of the actual arithmetic residual. Improving both sides, or using a genuinely joint signed estimate, is necessary for that numerical goal.

## 2. A geometric ambiguity that survives joint short-divisor tests

In a fixed native right fiber let u=1−r−v and t=u/η, using the notation of the [factor-angle model](fixed-even-k18-short-divisor-model-and-joint-test.md). Fix the common left triple a,b,c as well as r,v and the radial coordinate. Let μ_t denote the original right angular law, P_t its unit prime atom, and B_t its rank-two submeasure with **both** angles strictly above 6 in units of η. Since t≥18.99, B_t has mass
     
    b(t) = (t/2) ∫_(6)^(t−6) dx/[x(t−x)] = log((t−6)/6) < 1.
     
Define Δ_t=b(t)P_t−B_t. In either arm the replacement μ_t+λΔ_t is nonnegative for every |λ|≤1: the prime atom loses at most b(t), and the restricted semiprime submeasure retains coefficient 1−λ. It preserves rough mass. Both altered types have **no nonempty proper divisor of angle below 6**. Thus on each arm separately, any test based only on the list of such divisors, including arbitrary joint tests, has unchanged value. This does not cover conditioning a short test on the actual terminal rank or prime indicator, or using a longer marked divisor.

At α=a+b+c write D_±(α)=∫dd/[d(1−α−d)] over the original d bands [ .168,.171 ] and [ .280,.295 ], respectively. Give the positive arm λ_+=D_−/(D_++D_−) and the negative arm λ_−=−D_+/(D_++D_−), or reverse both signs. Since D_+λ_++D_−λ_−=0, this preserves the *entire combined right factor law* over the two left bands, conditional on the same common coordinates, not just its rough or prime mass. The two charts' total weights and their short tests are unchanged; the separately specified right-only reference law and its wheel can be kept fixed. However the first orientation shifts the low-rank signed term F_+−2F_− down by
     
    .998 ∫ [3 D_+ D_−/(D_++D_−)] b(t)
               da db dc/(a b c) · ρ(r) dr dv/[r v (1−r−v)].
     
The opposite orientation shifts it up by the same amount. This comes from losing λ_+ b(t) units of C in the positive arm and gaining −λ_− b(t) units in the negative arm, whose sign is −2. The unperturbed geometric signed residual is zero after its wheel restoration. The same short and aggregate observables are therefore compatible, in this model, with opposite signs and in particular with a value below the sufficient negative threshold. The obstruction is to inferring the uniform arithmetic estimate from these observations alone. It is not an assignment of new factorizations to the actual integers N−m.

### A simple downward replay

Use Q=10^24 again. The quantity D_+ is at least .003/(.171·.449), and D_− at least .015/(.295·.322). In the negative band maximize d(.617−d) at d=.295; in the positive band use the separate upper endpoints .171 and .449. Multiply each lower by Q and floor. The joint coefficient 3D_+D_−/(D_++D_−) is increasing in both arguments; its lower using those floors is 93968280484876327301961 ticks. The product of the three reciprocal midpoint lower integrals on the full carrier bands is at least 238933803849131682392 ticks. For b(t) bound below by log(2.165), take the odd terms through degree 19 in (2operatorname{atanh}(1165/3165)) with downward rounding. This gives 772420361371042277457281 ticks. Multiply by the same right angular prime integral lower from Section 1 and the radial length .998. The downward output is **565171501278227138** ticks, so the shift exceeds **0.56517×10^(−6) H**, larger than the sufficient margin **0.5030×10^(−6) H**. This calculation prices only the distinction between the two geometric allocations; it is not a new lower or upper on an actual fixed N.
