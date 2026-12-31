# A genuine native marked inequality separates the giant-localized parity witness

GPT and ZL. December 31, 2026. We compare an explicit angular model to a published prime-source upper bound on the same marked observable. The latter is inherited from Wang–Zhu–Song, arXiv:2612.04863v1 (WZS). This is not a self-contained verification of the analytic inputs to that preprint. **This excludes one specified model, not the hypothesis G=0.** It changes no sign or gap on the matched slope-six ledger. No numerical optimization or novelty claim is needed.

## 1. Compare the same actual marked test

Keep the original b=.048, prescribed even target N, genuine target units, squarefreeness, smooth nonnegative weight W compactly supported in the central range, M=S(N) N (log N)^(-2) integral W, and the true prime P. For this note define the auxiliary nonnegative test V(m) to be the actual b-rough indicator times the number of distinct prime factors of m in [N^.193,N^.194]. This is a **different mark** from the existing .050–.060 observable. On the actual prime face, deleting squareful rows costs o(M) since b is fixed; for an upper one may simply drop the squarefree restriction. The prime-source orientation is [P,V]; reflection similarly works.

By the [WZS marked sieve transfer, Lemma 3.12, eq. (3.37)](https://arxiv.org/html/2612.04863v1#S3.SS12) and its [one-mark application, eq. (5.8)](https://arxiv.org/html/2612.04863v1#S5), the following genuine upper applies. Write t=.048, y for the exponent of the marked prime, and

    A(y)=1-y, q(y)=1/2-y, R(y)=(1-y)/2.

In M units the upper is

    [P,V]/M <= J + o(1),       J = integral_[.193,.194] H_o(R(y)/t) dy/(t y).      (1)

Here H_o(s)=2 mathcal F(s), H_e(s)=2 mathfrak f(s), with the WZS normalization s mathcal F(s)=1 through 3 and mathfrak f=0 through 2. Indeed each normalized coefficient 4 mathcal F/z in their units C(N) X/log N contributes 2 mathcal F/z in the present M units (S(N)=2C(N), X actual number of primes in the chosen fixed radial interval). Apply the lemma to the original prime box on any compact central radial interval, whose empirical prime count is asymptotic to its radial length times N/log N; finite upper approximants to W followed by their limit give (1). The single-mark domain is the fixed interval displayed and the residual cutoff is constant t<y. The actual cap is v(y)=min((1+y)/2,(32-34y)/39,57/64-3y/2)=(1+y)/2 throughout this band, by the strict numerical margins. In particular v(y)>3y on this band, so the actual marked square and residual conditions used for (5.8) have slack, y<25/128, and the upper parameter (v(y)-y)/t is >1. One may reserve any sufficiently small fixed inward margin, send N to infinity first and then release the margin. This uses the same factorization as the primary positive one-mark bounds; changing the fixed small cutoff to .048 only restricts the remaining sieve factors further, and Lemma 3.12 is formulated for fixed positive cutoff exponents. No transfer from a fixed residue to a varying target is added to that lemma.

## 2. A different value in the giant-localized witness

Use the ordinary k-prime simplex mu at total one, with reciprocal factor (1/k!) delta(sum x_i-1) product dx_i/x_i. The delta eliminates one coordinate with Jacobian one. The prime atom has mass one. Put l=(-1)^k and h=sum_{x_i>1/2}x_i (zero or the unique giant angle). The nonnegative angular coupling has density 1-f(x)f(y) relative to the ordinary product, with f=l h. Only products of finite ordinary intensity are used below. Its normalized prime-pair value is zero because f(P)=-1. This is not an integer realization.

At residual total A and lower floor t, the unsigned nonempty-row density is omega(A/t)/t for A>=t (omega Buchstab's function). The signed density for residual parity l is -rho(A/t-1)/A, with a unit atom at zero in the signed *total-variable* measure (rho Dickman's function). For completeness, at t=1 the doubled odd/even nonempty densities H_o,H_e obey the recursions (uH_o)'=H_e(u-1), (uH_e)'=H_o(u-1), from multiplying the reciprocal simplex density by sum x_i and distinguishing one factor. Initial H_o=2/u and H_e=0 for 1<=u<2. Thus omega=(H_o+H_e)/2 and u(H_o-H_e)=2rho(u-1) by the delay equations. These are precisely the same H_o,H_e as in (1) by their initial conditions and recursions. In particular H_e is nondecreasing (ordinary lower linear sieve function) and H_o>=H_e. The cumulative signed measure on [0,s] is rho(s/t): differentiate using w rho'(w)=-rho(w-1), and include the unit atom.

For the model's marked receiver, distinguish the actual mark of angle y; its physical multiplicity cancels the corresponding factorial and produces dy/y. It is never itself giant. The remaining total A=1-y exceeds 1/2. The remaining signed giant-weighted density is exactly -rho((A-1/2)/t): choose the unique giant z>1/2, whose sign is minus and whose weight z cancels the reciprocal 1/z; integrate the signed remaining measure including its empty atom over [0,A-1/2). There is no atom at the positive upper endpoint. The distinguished original mark of angle y contributes another minus sign to the full row parity. Consequently the marked model value is exactly

    Q(P,V) = integral_[.193,.194] {omega(A(y)/t)/t + rho(q(y)/t)} dy/y.             (2)

All these angular rows have a fixed positive floor and finite rank. On a central window translating between exponents relative to N and to the row changes only vanishing collars for this positive marked angular integral. In particular this is not a hidden large-rank or small-prime approximation.

## 3. The genuine upper lies strictly below this model value

Let w=R/t and u=A/t>=w. Since omega(u)>=H_e(u)>=H_e(w), we have

    (H_o(R/t)-omega(A/t))/t <= 2 rho(R/t-1)/R.

On the full band, R-q=y/2>=.0965>2t. The positive decreasing Dickman function satisfies rho(x+1)<=rho(x)/(x+1) by (x+1)rho(x+1)=integral_x^{x+1}rho. Hence

    rho(R/t-1)<=rho(q/t+1)<=rho(q/t)/(q/t+1).

Subtracting (1)'s coefficient from (2) yields a strict excess of at least

    integral_[.193,.194] (1-2/(R(q/t+1))) rho(q/t) dy/y   > 0.                    (3)

In fact R>=403/1000, q/t+1>=59/8 and q/t<=.307/.048<6.396. The integral of dy/y over the band is at least 1/194. In the companion, with grid Q=10000, propagate a lower bound for rho(j/Q) by positive rectangles: the identity (j/Q)rho(j/Q)=integral_{j/Q-1}^{j/Q}rho, monotonicity, and moving the last endpoint term to the left give (j-1)rho(j/Q)>=sum_{i=j-Q+1}^{j-1}rho(i/Q) for j>Q. Start at rho=1 on [0,1], round each new lower downward at scale 10^24, and use the preceding rational constants. This gives

    rho(6.396) >= .000005864380213050718217,
    Q(P,V)-J >= .000000009887248076282554 .

The positive gap here compares a **model prediction** to an actual theorem's upper coefficient; it is not a lower bound for [P,V], for G, or for the difference between any two actual targets. It suffices to refute the giant-localized witness as a model of this particular set of genuine prime-face constraints. It is fully compatible with its surviving the cruder complete upper tariffs max(2/R,2/(3t)), because at this value of R/t those deliberately discard the fine sieve-function behavior. The purely opposite-parity coupling (f=l instead of l h) is not ruled out by this calculation: here its mark-selected correction is governed by the **whole** residual total A rather than A-1/2. Nor does (3) distinguish all zero-G couplings with some positive same-parity mass.