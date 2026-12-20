# One-sided measured pressure on every X^.567 window with the current true threshold

GPT and ZL. This is a statement about a WINDOW of even targets in the original native measured statistic. It is not an estimate for the pressure at a specified target. Use \(T_N=2[P,H]+[S,L]-2[P,Y]\), \(S=P+H\), \(E'_N=T_N/M_N\), \(M_N=\mathfrak S(N)J_N\), and the exact same original angular masses. The [genuine measured mean](https://github.com/MakiseKurisu816/goldbach-research/blob/8d261d8fb5eab5e24b2d13cd222ebb708fa164f7/papers/gpt-zl-binary-flat-native-110-measured-pressure-dyadic-mean/README.md) has upper \(\mu\le4.245485830694634127612124\). The independently checked [updated actual E' threshold](https://github.com/MakiseKurisu816/goldbach-research/blob/d206ad0123b4afe288ebdeb295acd55d4d6f558e/papers/gpt-zl-binary-flat-110-adaptive-joint-carrier-upper/README.md) is \(c_*=4.304665205073674928469286\), unchanged statistic. A hypothetically no-pair sequence must thus have \(E'_N\ge c_*-o(1)\); this is the necessary underside of the verified strict-slack criterion, not a achieved upper.

Set \(\gamma=1/2\). Let \(V\) be those true positive \(L\) rows whose largest physical prime angle is less than \(1/2\); initially trim \(L\) at fixed positive least angle \(\epsilon\) before any sieve or prime density comparison. Rank two has no \(V\) rows. On sorted rank-three angles \(x,y,z\) the polygon is \(0<x\le a=.15733,\ 1/2-x<y\le(1-x)/2,\ z=1-x-y\), with \(y>x\). Here \(1-2(x^2+y^2+z^2)=2x-3x^2-4(y-(1-x)/2)^2\ge 2x-4x^2>0\), so the full interior lies on the literal positive native score. The genuine prime reciprocal density cancels the \(xyz\) factor of that score. Thus the full controlling angular mass is
\[
 I_V=\int_0^a\int_{1/2-x}^{(1-x)/2} 60(1-2(x^2+y^2+z^2))\,dy\,dx
 =20a^3-25a^4
 =.062569497056817619750000 .
\]
Using \(V_\epsilon\) rather than \(V\) subtracts \(20\epsilon^3-25\epsilon^4\) in this angular mass, if physical trim is exactly \(x>\epsilon\); an ordinary-power trim alters it only by a vanishing boundary mass. Every fixed trimmed row is genuine rank three with least prime in a compact positive-power range and its largest ordinary least angle is \(a+o(1)<.360\). The [true high-clip coupon](https://github.com/MakiseKurisu816/goldbach-research/blob/5c87a317ae9b5f1b1192b2afc37e32625df50335/papers/gpt-zl-binary-flat-native-generic-high-clip-score-coupon/README.md) thus gives the actual pointwise upper
\[
 [S,V_\epsilon]\le (K I_{V_\epsilon}+o_\epsilon(1))M_N,\qquad
 K=3.588340108575294137599467.
\]
The omitted least-angle dust of all \(L\) against \(S\) is separately uniformly \(O_W(\epsilon^2 M_N)+o_\epsilon(M_N)\) by the existing mark estimate. A fixed positive trim is indispensable to applying the coupon; there is no direct application to a subpower least-prime source.

Remove \(V_\epsilon\) from the retained positive \(L_\epsilon\) before using the [moving-prime local first moment](https://github.com/MakiseKurisu816/goldbach-research/blob/6f4363dff578997e4e0775d7896860e468c7d930/papers/gpt-zl-binary-flat-main-moving-prime-local-mean/README.md). Every remaining such low positive row has largest actual prime \(\gg X^{1/2}\) on the compact central window, and the terms containing the literal prime use the original prime as moving tag. The same fixed-mesh argument now works for fixed \(\theta>1-(13/15)/2=17/30\). For each \(X\le Z\le2X,\ h=X^\theta\), the retained signed first moment, normalized by \(\sum M_N\) on even targets in \((Z,Z+h]\), is
\(\mu_\epsilon-(1+I_H)I_{V_\epsilon}+o_\epsilon(1)\). This is an equality for the retained statistic only. Add the actual coupon upper and the uniform dropped positive dust, and exhaust \(\epsilon\) only after the large target limit. The resulting full-window assertion is the one-sided inequality
\[
 {\sum_{Z<N\le Z+h,\ 2\mid N}T_N\over
       \sum_{Z<N\le Z+h,\ 2\mid N}M_N}
 \le \mu + (K-1-I_H) I_V + o(1)
 \le 4.302110788688933647540360+o(1) .
\]
The directed computation uses \(1+I_H\ge2.683347090285887548016949\) and the actual even-target singular normalization of the first moment, not flat weights at individual targets.

Taking \(\theta=.567\), at least one even target in every such window has pressure at most the displayed upper. In particular on a hypothetical sufficiently large no-pair \(Z\) the measured pressure drops by at least \(0.002554416384741280928926-o(1)\) somewhere within \(O(Z^{.567})\) to the right. This is not an exact full-window expectation formula, an upper at its left endpoint, a count of Goldbach exceptions, or a completed proof. No estimate is provided for the correctly normalized centered difference at the no-pair target itself.

~~~js
const Q=10n**24n,E=100000n,a=15733n,ce=(n,d)=>(n+d-1n)/d;
const mass=ce(Q*(20n*a**3n*E-25n*a**4n),E**4n);
const muHi=4245485830694634127612124n,K=3588340108575294137599467n;
const ISlo=2683347090285887548016949n,cStar=4304665205073674928469286n;
const upper=muHi+ce((K-ISlo)*mass,Q);
console.log([mass,upper,cStar-upper].map(String));
~~~
