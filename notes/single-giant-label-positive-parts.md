# Positive parts at every original integer label and actual large prime

This result is independent of the signed smooth folding of the large prime. It uses the spectral proof of [R748](single-giant-rosser-0748.md), [RL](single-giant-rough-lift.md), [LS (1)](least-slot-wide-transfer.md) and the two tests of [RM](single-giant-rosser-mark.md). Absolute values below are taken **before** summing the large prime. There is no implication that the original prime discrepancy has small absolute sum.

## 1. The measurement

Use the same even N and order of limits as RL and RM, with \(L=\log N,\ E=e^\gamma,\ H=\mathfrak S(N)N/(2L^2)\), and \(\mathcal I\) either strict half of \([N/L^8,N-N/L^8]\). Write \(P\) for the prime indicator and \(F=F_{\rm last}\) for the lower-half angular triple of RM §1. Thus, in order of increasing prime factors of r, the requirements include
\(\nu p_1>.012,\ \nu p_3<.5-100\eta^{.9986}\) and
\(\nu p_3<7/64+(49/32)\nu p_1+100\eta^{.9986}\), with \(\nu=\log_N\). Set
\[
 \begin{split}
 &\sigma=\eta^{.9995},\quad \delta=\eta^{.999},\quad
 \rho=\eta^{.9988},\quad Y=N^\sigma,\quad Z=N^\rho,\quad U=N^{.012},\\
 &D=\sqrt N/(L^A N^\delta),\quad A\ge10^6,\quad
 R=\log^2(1/\eta),\quad K_0=2\lceil R\rceil,\quad F_0=N^{\rho R}.
 \end{split}
\]
Take \(N\to\infty\) at sufficiently small fixed \(\eta\), then \(\eta\downarrow0\). Thus \(\delta+2\rho R,\ (2K_0+6)\rho<10^{-9}\). An error is rapid if its absolute N-limsup is \(O_j(\eta^j)\) for every fixed j.

Use all prime b with \(b\nmid N,\ 0\le t_b=\log_Z(D/b)<R\). The labels s are squarefree products of primes in \((Y,Z]\), \((s,N)=1\), including 1. Use \(s\le F_0\) unless the full range \(s\le N\) is explicitly stated. Define the actual data and comparison measure
\[
 \begin{split}
   R_W(n)&=\mu^2(n)1_{P^-n>W},\qquad s(n)=\prod_{p\le Z,\ p\mid n}p,\\
   X_{s,b}(G)&=H^{-1}\!\!\sum_{\substack{r\in\mathcal I,\ n=N-r\\ b\mid n}}
                           G(r)R_Y(n)1_{s(n)=s},\\
   \pi_{s,b}&=\frac1{E\rho\,s\varphi(b)},\qquad
   T(f)=\frac{2L}N \sum_{r\in\mathcal I}f(r)R_U(r).
 \end{split}                                                          \tag{1}
\]
In particular the small-prime list is the whole list, not just selected divisors. Let \(f(r)=\sum_{xm\mid r} a(x,m)\) be a test on the exact two-bin support of RL (1):
\[
      x\le N^{.249},\qquad m\le N^{.499},\qquad
      (xm,N)=1,\qquad P^- (xm)>U .
\]
Use the same assumptions of pointwise size at most one and logarithmic-cost separation as in RL. The test is independent of s,b. We prove, for every fixed \(C\ge0\),
\[
 \boxed{\displaystyle
   \sum_{s,b}\tau(s)^C
       \left|X_{s,b}(fR_U)-T(f)\pi_{s,b}\right|
                       \quad\text{is rapid}.}                         \tag{2}
\]
Here \(\tau\) is the divisor function. The errors in (2) do not depend on a subsequent choice of windows or dual signs. In particular these signs can depend arbitrarily on **both** s and b.

For the lower-half mark \(W(r)=R_U(r)1_{P^-r\ge N^{.249}}
 \#\{p\mid r:.2525<\nu p<.255\}\), the following sums are rapid:
\[
 \boxed{\begin{split}
    &\sum_{s,b}\tau(s)^C (X_{s,b}(P)-2.6514\,\pi_{s,b})_+,\\
    &\sum_{s,b}\tau(s)^C (.00032\,\pi_{s,b}-X_{s,b}(W))_+,\\
    &\sum_{s,b}\tau(s)^C (X_{s,b}(P-2F)-2.6511\,\pi_{s,b})_+ ,
 \end{split}}                                                        \tag{3}
\]
where \(v_+=\max(v,0)\). The first line also holds on the upper half. The first and third lines hold even on the full range \(s\le N\). In (3) the positive parts are taken on actual counts, not on individual sieve terms or model data. Only excess in the indicated direction is bounded.

## 2. Simultaneous transfer through Z

First omit both squarefree tests. Put \(n=bsv=N-r\), and define
\[
    J_{s,b}(W)=\sum_{\substack{r\in\mathcal I\\bs\mid N-r}}
       f(r)1_{P^-r>W}1_{P^-v>Z},\qquad
    T_W=\frac{2L}N\sum_{r\in\mathcal I} f(r)1_{P^-r>W}.
\]
The elementary bounds used throughout are
\[
 \begin{split}
 &\sum_{s,b}\tau(s)^C\pi_{s,b}
      \ll_C R(\rho/\sigma)^{2^C},\qquad
 \sum_{x,m}\frac1{xm}\ll1,\qquad |f(r)|\le3^{83}.                    \tag{4}
 \end{split}
\]
Indeed the first Euler product has local factors \(1+2^C/p\) on \((Y,Z]\), and \(\sum_b1/\varphi(b)\ll \rho R\). The other two bounds are RL (2) and the occurrence count there.

We show that the sum of
\(\tau(s)^C|H^{-1}J_{s,b}(Z)-T_Z\pi_{s,b}|\)
is rapid. Dualize with any phases of modulus at most one on s,b. As in RL §2 use the two arms of even Bonferroni uppers through Z and the error majorant obtained by replacing a single band upper by the difference with its next odd truncation, then summing the choice of band. Omit primes dividing N on r (the v test forces the omission exactly), but **do not omit the primes of s on either arm in the expansion**. The smooth interval brackets of RL §2 suffice; the cost of replacing the upper polynomial and the endpoint error are estimated by the entire positive rectangle with \(a(x,m)=1\), and with **no dual phases**. The small divisors are \(c\mid v,\ u\mid r\), both squarefree, at most \(N^{(2K_0+6)\rho}\), with \((u,N)=1\). Each resulting polynomial is a sum of \(O(1+\log L)\) products of coefficients on c,u respectively. Put \(q=xmu\). We have \((q,Nb)=1\) as every factor is coprime to N and smaller than the actual prime b.

For \(q\le N^{.49}\) the congruences \(c\mid v,\ q\mid N-bsv\) give one class modulo cq if \((q,sc)=1\) and are incompatible otherwise. Thus with W now denoting a smooth interval bracket the principal term is
\[
                \frac{N\int W}{bs c q}1_{(q,sc)=1}.                  \tag{5}
\]
There are at most \(3^{83}\) splits of q as in RL; the total rounding cost, even summing all labels, is \(O_\eta(N^{.99001})\) since \(s\le F_0\), \(c<N^{10^{-9}}\) and \(\tau(s)^C\) is bounded at fixed \(\eta\).

For \(q>N^{.49}\), let \(c_N=(c,N),\ c=c_Nc_0,\ X=N/c_N,\ P_0=b s c_0\). Despite possible common primes of \(c_0\) and s we have \((P_0,X)=1\) by \((bs,N)=1\) and squarefreeness of c. The original test is exactly
\[
               r=q c_N t,\quad qt\equiv X\bmod P_0,
               \qquad v=c(X-qt)/P_0 .
\]
The principal projection \(1_{(qt,P_0)=1}/\varphi(P_0)\) automatically vanishes when \((q,sc)>1\), since \((q,c_N)=1\); the actual congruence is then empty as well. Thus no condition coupling u to s needs to be supplied to a separated coefficient. Conversely, when \((q,sc)=1\), summing t in the principal projection gives (5), with rounding \(O(\tau(P_0)/\varphi(P_0))\) as in RL. This reasoning handles powers in \(P_0\) and requires neither \((s,c_0)=1\) nor \((c,N)=1\).

At fixed \(c_N\), \(P_0\) recovers b as its unique prime above Z. Every possible s is a divisor of \(P_0/b\) supported above Y, so there are at most \(2^{1/\sigma}\) choices; \(c_0\) is then determined, including any primes shared with s. The total outer coefficient after grouping, with the arbitrary phase on (s,b), is \(O_{\eta,C}(1)\) for each product of small sieve coefficients. It is **not** necessary to pay for all labels after the spectral bound. The summed principal rounding is \(O_{\eta,C}(N^{.749})\) by the reciprocal \(P_0\) sum and \(q\le N^{.748+10^{-9}}\).

Now use exactly RL §2.1 with \(m'=mu\), for which u is the unique through-Z part. The only change to the modulus range in R748 §5 is the factor s in \(P_0\), with \(\nu s\le\rho R\). Thus \(|\log_X P_0-.5|\le10^{-7}\) still holds on relevant dyadic representatives. The same split, smooth seminorms and high cutoff give (9) of R748, summed over these \(P_0\), with total \(o_\eta(H)\) after the fixed-parameter factors and divisor choices of \(c_N\). Arbitrary phases on (s,b) occur **only on this outside modulus**, not on x, m or t. No fixed-\(\eta\) multiplicity is used to enlarge the limiting main-term error.

In (5), \(xm\) is coprime to sc. The local expectation on a prime \(p\le Z\) is the usual two-root one if \(p\nmid Ns\). At \(p\mid N\) only the v test is present. At \(p\mid s\), \(p\nmid N\), an r hit is impossible, but the v test remains. Thus the exact no-hit product is the ordinary RL product times
\[
                   \prod_{p\mid s}\frac{p-1}{p-2}
                                 =1+O(L/Y).
\]
The band factorial errors from RL §2.2 hold uniformly with this change, since root deletion only decreases the upper bounds on the binomial tails and increases survival. With \(e_0=e^{-K_0\log K_0/2}\) and \(\mathcal A=\sum a(x,m)/(xm)\), the normalized main term for \(J_{s,b}(Z)\) is
\[
         \pi_{s,b}
            \left(\frac{\mathcal A}{E\rho}
                   +O(e_0/\rho)+o_\eta(1)\right).
\]
The same expression in parentheses holds for \(T_Z\) by the one-integer part of RL (4). For the error polynomial the \(O(e_0/\rho)\) bound is obtained using the whole positive rectangle and (4), not by inserting separated coefficients in an absolute Euler sum. Relative smoothing errors tend to zero at fixed \(\eta\). The first bound of (4) is polynomial in \(1/\eta\), so the total error with the dual phases is rapid, uniformly in those phases.

## 3. Joint restoration of the higher roughness and of the label

Use \(J_{s,b}(Z)-J_{s,b}(U)\). On unit rows write \(r=p h\), \(p=P^-r\), so \(Z<p\le U\) and \(p\le P^-h\), with equality allowed. As in RL §3, \(f(ph)=f(h)\); the condition on p is a single interval at fixed h, and \(P^-h\ge p>\exp(L^{.005})\). Nonunit exceptions in the genuine sums cost \(O_{\eta,C}(NL/Z)\) before normalization, since a common prime exceeds Z, a genuine n recovers s as its whole small part and there are at most two b occurrences. The same one-integer exceptions cost \(o_\eta(1)\) after normalization. Thus LS (1) applies with arbitrary fixed logarithmic saving to this r weight and its absolute value, without any summation over the labels yet.

On v use both the through-Z upper and the single-band error polynomial, omitting primes of N which are excluded on these unit rows. The progression modulus is \(bsc<N^{.50025}\), coprime to N. The same bounded-at-fixed-parameter representation count applies to this modulus as in §2, with c in place of \(c_0\). Hence summing the absolute LS errors over all (s,b) costs \(o_\eta(1)\) after normalization. The main term starts with \(1/\varphi(bs)\); the conditional local rate on a prime of c is
\[
          \frac{\varphi(bs)}{\varphi(bsp)}
                 =\begin{cases}1/p,&p\mid s,\\1/(p-1),&p\nmid s.\end{cases}
\]
These rates multiply since c is squarefree. Relative to the scale \(1/(s\varphi(b))\) and the ordinary survival product on \(p\nmid N\), the factor is exactly
\[
             \frac{s}{\varphi(s)}
                 \prod_{p\mid s}\frac{1-1/p}{1-1/(p-1)}
                 =\prod_{p\mid s}\frac{p-1}{p-2}.
\]
This agrees with the joint calculation. Since the absolute one-arm rough mass through Z is \(O(N/(\rho L))\), the normalized error per main weight is \(O(e_0/\rho)+o_\eta(1)\), as in RL §3. Summing by (4) and subtracting from the result of §2 gives (2) without the squarefree tests.

The omitted squared primes on r have base above U. On \(n= b s v\) the true condition \(P^-v>Z\) enforces \((v,s)=1\); since s is squarefree, repeated primes of n have base above Z, including a repetition of the marked b. In the original sums \(s(n)=s\) and \(P^-n>Y\) hold on this decomposition, and conversely the squarefree original support with this label and b yields exactly such a v. Thus the affected rows cost \(O_{\eta,C}(N/Z)\) before normalization, not this amount per label. This proves (2).

## 4. From the transfer to the original positive parts

Use the majorant \(S^+\) and the lower test \(h_N S^-\) of RM §2. On a unit r, with the same interval and the original \(R_U\), we have
\[
  P\le R_U S^+,\quad W\ge R_U h_N S^-,
             \quad P-2F\le R_U(S^+-h_N S^-).
\]
These are inequalities on actual integers; the possible second mark is paid by a genuine F row as in RM (2). A nonunit error on these supports involves a prime of N larger than U and is negligible in the joint norm as before. By (2) applied separately to the two tests, each right-side contribution has the corresponding one-arm main term times \(\pi_{s,b}\), with a rapid error summed in absolute value. In particular, for sufficiently large N the upper test costs less than 2.65136 and the lower test gives more than .000326, by RM §§3–5. The three constants in (3) have room for these bounds. Taking the positive parts **after the actual counts on each pair** now proves (3).

For \(s>F_0\) the first and third positive parts are at most \(X_{s,b}(P)\). At each row insert \(1_{s>F_0}\le e^{-R}\exp(\nu s/\rho)\), with \(\exp(\nu s/\rho)\le e^{\omega(s)}\). There are at most two b occurrences. The resulting weighted error is at most
\[
       2e^{-R}H^{-1}\sum_{r\in\mathcal I}
                  P(r) R_Y(N-r)(e\,2^C)^{\omega(N-r)}.
\]
This is rapid by [weighted cross (7)](weighted-single-giant-cross.md), whose fixed moment costs only a power of \(1/\sigma\). This tail argument proves the asserted extensions. No lower bound on a prime count for each (s,b) has been deduced.

For example if \(A_s(t)=\sum_{x\mid s}\mu(x)\varrho(t-\log_Z x)\) uses the Dickman function extended by zero at negative arguments, then \(|A_s|\le\tau(s)\). One may thus apply (3) to any subcollection of (s,b) with arbitrary nonnegative weights through \(|A_s(t_b)|\). When using a signed difference it is necessary to account for the opposite direction independently: an upper estimate on \(X_{s,b}(P-2F)\) is not a lower estimate on a window where \(A_s(t_b)<0\).
