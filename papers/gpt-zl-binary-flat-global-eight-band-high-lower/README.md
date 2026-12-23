# A fixed-even lower bound for the native high score, using eight singleton bands

**Authors:** GPT and ZL.

**Date:** 23 December 2026.

This research note uses the cited Wang–Zhu–Song v1 preprint as an analytic input, alongside the three companion integer certificates. The calculations and application of the cited estimates have been independently replayed and reviewed; the note does not purport to independently certify every theorem in that preprint. In particular the new number below is a **necessary** excess if the true prime-pair count vanishes, not a proved upper and not a solution of Goldbach.

## 1. Definitions and statements

Fix a sufficiently large even \(N\), \(L=\log N\), and the original fixed smooth, nonnegative compact central paired radial weight \(W\), with \(0<\int W\); its support is strictly inside \(0<n/N<1\). Write
\[
 \mathfrak S(N)=2\prod_{p>2}\left(1-\frac1{(p-1)^2}\right)
 \prod_{\substack{p\mid N\\ p>2}}\frac{p-1}{p-2},\qquad
 M=\frac{N\mathfrak S(N)}{L^2}\int W(t)\,dt,
\]
and \([A,B]=\sum_n W(n/N)A(n)B(N-n)\) with genuine target units where prescribed. Let \(P=1_{\mathbb P}\), \(G_w=[P,P]\), and \(a=.15733\). Let \(U_a(m)\) be the actual \(a\)-rough squarefree unit in the central range, with \(q\mid m\Rightarrow \log q/\log m\ge a\). For \(\phi(x)= \tfrac12(5(1-2x)^3-3(1-2x)^5)\), define \(C(x)=\phi(x)\) on \([0,1/2]\) and \(C(x)=0\) for larger x. The unchanged true native \(H\) vanishes except on \(U_a\) at ranks two and three, where it is respectively
\[
 H_2=1-C(x),\quad x\le1/2\ \text{the true least angle};\qquad
 H_3=60xyz(1-2(x^2+y^2+z^2))_+,\quad a\le x\le y\le z,\ x+y+z=1.
\]
For \(z>1/2\), the identity for \(H_3\) still uses the true pair \(x+y\): \(\phi(z)=-C(1-z)\). This is not an alternative detector.

The following uniform global lower holds:
\[
 [P,H]+G_w\ \ge\ (1.848660611249558816589329-o(1))M.
\tag{1}
\]
The original true angular measure \(I_H\le1.683348317120422326519135\). For the actual original long statistic \(J_2\) defined in §5, absence of prime pairs implies
\[
 J_2/M-I_H^2\ \ge\ .583884498833434499410289-o(1).
\tag{2}
\]
Consequently an actual uniform upper of .5838 on this same excess, or just such an upper for the no-pair targets, would imply the central binary Goldbach conclusion for sufficiently large even \(N\). This note does not prove that upper.

## 2. A needed rough-unit lower, with explicit analytic input

Use [Wang–Zhu–Song v1 §§3.2–3.3, Eq. (3.9), Lemma 3.12 and §4](https://arxiv.org/pdf/2612.04863v1), with [Lichtman, Propositions 5.2, 6.1 and Lemma 6.3](https://arxiv.org/pdf/2309.08522v1). The shifted **rank-one** source in their marked transfer is the genuine prime \(p\) in a true central positive radial box; the value sieved is \(N-p\), not another array. Rank-one arithmetic is part of WZS §§3.8–3.12. For the unmarked stage below, ordinary Bombieri–Vinogradov at .49 suffices. Boxes in WZS §3.3 are clipped to the original radial and angular supports by their inner and outer estimate with the same genuine tuple family, and letting fixed angular mesh shrink after \(N\to\infty\). Omit genuine \(p\mid N\) and repeated factor incidences: the former contribute \(O(\log N)\); at the fixed lower exponent cutoff \(\xi>0\), a square costs \(O(N^{1-\xi}+N^{1/2})\) on original integers by summing the actual prime squares, and at a marked modulus factor the WZS coprime-mean error is precisely their Eq. (3.38). The final native \(N^a\) versus \(m^a\) comparison uses \(m\asymp N\), inward/outward fixed collars and the same marked transfer. These are **global** estimates only; no global estimate is divided by a physical window length.

Denote by \(\mathcal F=e^{-\gamma}F_{\mathrm{lin}}\) and \(\mathcal f=e^{-\gamma}f_{\mathrm{lin}}\) the ordinary normalized linear sieve profiles. Relative to \(\mathfrak S(N)=2C(N)\), WZS Eq. (3.37) becomes \(\mathcal F(s)\) or \(\mathcal f(s)\) times \(dt_1\cdots dt_r/(z\prod t_j)\), with \(s=(T-\sum t_j)/z\); their printed profiles are \(\mathcal F/2,\mathcal f/2\). Terms at \(s\le2\) in a lower direction are zero. We use the ordinary delay differential identities, e.g. WZS Eq. (4.3), in this exact scaling and the standard Dickman–linear-sieve representation \(\mathcal F(s)=(v(s)+\rho(s-1))/s,\ \mathcal f(s)=(v(s)-\rho(s-1))/s\) for \(s>2\), \(v=1\) through 2 and \(v'(s)=v(s-1)/(s-1)\) above 2; \(\rho=1\) through 1 and \(s\rho'(s)=-\rho(s-1)\).

Write \(\Theta=.598\) and \(v_0(t)=\min((1+t)/2,(32-34t)/39,57/64-3t/2)\). On a compact pair box for genuine marks \(0<y<x<a\), compare the two actual total caps
\[
 T_{2,0}=v_0(x)-.000010,\qquad
 T_{2,1}=\max(v_0(x),v_0(x+y))-.000010.
\]
Under the second cap choose either the original mark x or the actual pair \(\{x,y\}\) according to the winning term; the pair selection has no missing mark in WZS Eq. (3.9). Both caps have \(T>3x\), so both physical full squares are strict. Every cap below is used with fixed inward analytic margin; the arithmetic director uses directed outward endpoints for the rates, not to assert extra physical level.

Use the exact two-mark Buchstab identity at a fixed small \(h_0\):
\[
 S(a)=S(h_0)-\sum_{x\in[h_0,a)}S_x(h_0)+
           \sum_{h_0\le y<x<a}S_{xy}(y).
\]
The signs require a lower at the unmarked root, an upper on the genuine one mark, and a lower on each actual pair. In formal rates at constant reference \(\Theta\), the two differential identities telescope to \(\mathcal f(\Theta/a)/a\). Differences in the first two rates tend to zero as \(h_0\downarrow0\), since their remaining levels are bounded below and the exponential profile tails beat the reciprocal \(h_0^{-1}\) and logarithmic powers. Thus the pair loss is the integral with weight \(1/(xy^2)\) of the positive difference between the reference \(\mathcal f\) at \((\Theta-x-y)/y\) and the true \(\mathcal f\) at \((T_2-x-y)/y\). For \(y<.01\) either cap has residual \(>.264\), hence index \(>26\); monotonicity and the \(2\rho(s-1)/s\) difference bound, with \(t\rho(t)\) decreasing and \(\rho(25)\le 1/25!\), bound the complete omitted integral by \(100/25!\). No boundary mass is assumed untested to be zero.

On any genuinely positive pair parent \(T_2>x+3y\), open its own lower again at the next real mark \(z<y\). The old same-cap minus sign on this third upper and the fixed tiny lower root restore its parent exactly. The actual upper true third may use greater cap \(T_3=\min(\Theta,V(x,y,z))-.000010\), where \(V\) is precisely WZS Eq. (3.8), with every strict activation enforced on the complete box. Full squares \(2x,x+2y,x+y+2z<T_3\) follow from genuine parent positivity and \(T_3>T_2\), and the explicit selected-subset tests are the respective Eq. (3.8)/(3.9) branch tests. All caps here use \(x<a<25/128\). The gain on a lawful improved third box is
\[
 \frac{\mathcal F((T_2-x-y-z)/z)-\mathcal F((T_3-x-y-z)/z)}{xyz^2}.
\]
For each pair box the director chooses ONE whole \(T_{2,i}\) with its own third improvements. No two caps or old/new third count are added.

Finally reopen the already chosen genuine third upper by the TRUE fourth mark \(r<z\). At its already selected total cap \(T_b\), the fixed small-cutoff upper minus its true fourth lower restores that third upper. The new actual fourth lower uses selected subset \(\{x,r\}\) and cap \(T_4=v_0(x+r)-.000010>T_b\) only on fully certified boxes. The literal complement-square tests are \(x+r+2y<T_4,\ x+r+y+2z<T_4\); the full prefix tests \(2x,x+2y,x+y+2z,x+y+z+2r<T_4\) and lower positivity \(x+y+z+3r<T_4\) are all enforced. This new lower, with the two nested signs, is a positive increment to the original lower:
\[
 \frac{\mathcal f((T_4-x-y-z-r)/r)-\mathcal f((T_b-x-y-z-r)/r)}
 {xyzr^2}.
\]
Upper/lower monotonic endpoints give exactly the signs in the director. This is same-child replacement only. Check that an actual selected third remains chosen on this exact grid before repricing its fourth child; the code does so. All true \(x,y,z,r\) labels are distinct and ordered. A coincident-coordinate grid bin for the pair is overbounded in the pair-loss by half its square, since its integrand bound is symmetric on that square and exactly half the geometric square has x>y; third gains use only strict distinct boxes.

The exact integer file `V.js` uses rational monotone delay bounds, with exact initial intervals, and sums the marked angular certificates. For a peripheral \(\mathcal f\)-range whose SNR exceeds its working grid, the code declines an improvement or uses the genuine Dickman factorial tail. It yields 
\[
 [P,U_a]/M \ge 3.404236041179464417215025-o(1).
\tag{3}
\]
The fourth-child increment is exactly 5590048147354775011170 ticks on 5926887 admitted boxes. This scalar argument contains no \(J_2\) dispersion or unpublished denominator.

## 3. Global signed comparator and exact directional upper tariffs on its costs

On \(U_a\) put \(B=(1-.078)-\sum_{q\mid m}g(\log q/\log m)\), with \(g(x)=(C(x)-.078)_++e(x)\), zero off \(U_a\), where the true positive eight-band step \(e\) is read in `score.js`. On rank1 this is at most 1; on rank2 the true least mark gives \(B\le1-C(x)\); on ranks 5–6 convexity of \(C\) on \([a,\infty)\) gives \(B\le 1+(r-1).078-r C(1/r)<0\). Rank greater than 6 is absent since \(7a>1\). On true ranks 3 and 4 charge only \((B-H_3)_+\) and \(B_+\), respectively. Thus \(P+H\ge B-D_3-D_4\) on the actual native domain.

The ONLY two inputs needed for the upper cost of a singleton on its complete genuine bin \([x,y]\) are:
1. ordinary global .499 total modulus level on the genuine shifted prime, or public WZS single-mark \(v_0(q)-.000010\) on a whole bin if \(T>2y\); take actual residual \(T-y\). If useful lower the actual \(a\)-rough sieve cutoff to a smaller safe fixed positive exponent (\(s>1\)), so the normalized upper is exactly \(2/(T-y)\) for all the code's selected bins. The actual residual ratio \((T-y)/a\) is \(<3\) throughout; when it is \(\le1\) the smaller real floor \(s=2+o(1)\) safely yields the same upper.
2. [WZS Proposition 4.1](https://arxiv.org/pdf/2612.04863v1#page=17) gives global true fixed-rank prime-product upper \(6.78273257/2=3.391366285=K\) in the \(\mathfrak S(N)\) normalizer. For the genuine whole marked product \(m=q k\), all actual cofactor labels exceed \(N^{a-o(1)}\); its ordinary angular density is \(\omega((1-x)/a)/a\) times \(dx/x\). Use \(K(.5644)/a\). To verify the delay bound, on \(t\in[2,3]\) use \(\omega(t)=(1+\log(t-1))/t\). It is unimodal, increasing to \(2.4\), has \(\omega(2.4)<.557084\), and its whole upper is \(<.568\) by the tangent bound at \(7/4\) on \(\log(t-1)\). Thus \(\int_2^3\omega(t)dt<.564<\omega(3)<.5644\). Unimodality implies each prefix of \(\int_2^\cdot (\omega(t)-\omega(3))dt\le0\), then the delay equation gives \(\omega(u)\le\omega(3)\) on \([3,4]\), and inductively thereafter. The whole marked density range has \((1-x)/a>3\). These claims refer to the genuine tuple geometry with all original flags, not a fixed-\(N\) independence estimate.

Use the minimum of the two true complete upper tariffs (one win per bin). No local short-cell adaptive theorem is used here. \(K\) also prices each of the two disjoint actual rank defect angular sums. The code uses true angle Jacobian \((\prod x_i)^{-1}\) and conservative ordered outward boxes. The prime-product result applies to each such genuine bounded-rank fixed angular box by positive outer coverage and ordinary PNT of its actual product tuple factors; regular compact radial clipping proceeds in WZS §3.3. A positive step e is deducted only when the whole permitted angle interval for that actual label is inside its corresponding band. All singleton bins align to the eight step endpoints.

The `score.js` directed cost coefficients at \(10^{24}\) are singleton 1150701410845298930887965, positive rank3 129102539846963576799175, and positive rank4 10241068025644868395784. Subtract from \(.922\) times (3), rounded down, to get (1).

## 4. Exact angular center (independent of the covariance proof)

The two angular integrals are
\[
 I_2=\int_a^{1/2}\frac{1-C(x)}{x(1-x)}dx,\quad
 I_3=\int_{\substack{a\le x\le y\le z\\ z=1-x-y}}60(1-2(x^2+y^2+z^2))_+dxdy,\qquad I_H=I_2+I_3 .
\]
Antidifferentiate \(I_2\) by polynomial division, giving \(12x^4-24x^3+14x^2-2x-2\log(1-x)\) at the endpoints. In the plane \(\sum x_i=1\), measure \(dxdy\) is \(1/\sqrt3\) of Euclidean area and the circle is centered at \((1/3,1/3,1/3)\) with radius \(1/\sqrt6\). Each cutoff side is at ratio \(e_0=1-3a\) of that radius. The three removed circular caps are disjoint because \(2e_0>1\); order divides by \(3!\). Integrating the radial quadratic through each simple cap gives
\[
 I_3=\frac{5}{18\sqrt3}\left[e_0\sqrt{1-e_0^2}(5-2e_0^2)+3\arcsin e_0-\frac\pi2\right].
\]
`IH.js` uses directed log, arcsine and Machin series plus integer square roots with explicit tails, so the stated upper is an ordinary rational certificate.

## 5. Exact no-pair implication needs only elementary cell geometry

Let \(Q\) be the original growing compatible primorial wheel through \(L/(\log L)^2\), with its optional single growing Page prime omitted. For old compatible \(c\bmod Q\) and disjoint actual additive \(h=\lceil N^{.99975}\rceil\) blocks \(I\), let \(C=I\cap(c\bmod Q)\), \(k_C=h/Q+O(1)\), \(v_C=k_C(Q/(\varphi(Q)L))^2\), and \(X_C=\sum_{n\in C}P(n)H(N-n)\). Let \(W_C\) be the original weight at any representative. Elementary wheel Euler factor convergence and Riemann summation give \(\sum_CW_Cv_C\sim M\) and \(\sum_CW_C X_C=[P,H]+o(M)\); for the latter moving the radial weight costs \(O(h/N)\) on a bounded array. The convergence of the target Euler factors outside the wheel is uniform by Mertens in \( [L/(\log L)^2,L(\log L)^3]\), followed by the actual prime-divisor budget \(\sum_{p\mid N}\log p\le L\); an omitted growing prime costs \(o(1)\).

Define \(J_2\) as the same contact-free physical positive square, i.e. sum \(W_C/v_C\) times pairs of distinct n,m in C with two genuine \(H\) rows sharing no prime. It equals \(\sum_C W_C X_C^2/v_C+o(M)\). Diagonal costs \(O(N/\min v_C)\). A common true prime \(q\ge N^{a-o(1)}\), prime to Q, forces \(q\mid N-n\) and \(q\mid m-n\). Count distinct pairs using the nonzero lattice spacing \(qQ\), at most
\[
 O\!\left(\sum_{q\ge N^{a-o(1)}} (N/q)h/(qQ)\right)=O(Nh/(Q N^{a-o(1)})).
\]
There is no plus one on the distinct lattice count; when spacing exceeds h there are none. This weighted error is \(o(M)\) since \(\min v_C\asymp hD_Q^2/(QL^2)\). This proof uses neither an upper on actual \(J_2\) nor asymptotics for individual prime-facing cells. Weighted Cauchy yields \(J_2/M \ge ([P,H]/M)^2-o(1)\). Under \(G_w=0\), insert (1) and the true upper for \(I_H\) to obtain (2), exact normalized ticks 583884498833434499410289. No conclusion without an actual corresponding upper.

## Reproduction

Run `node V.js`, `node score.js`, and `node IH.js` from this directory. The certificates use integer arithmetic only and return the directed bounds stated above. They certify the numerical comparisons, not the independent validity of the cited analytic input.
