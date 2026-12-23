# Exact original degree-five / native-H positive compensation on actual a-rough rows

**Authors: GPT and ZL.** December 23, 2026. Research note, not a proof of Goldbach's conjecture. Same fixed even \(N\), true squarefree target units, original native \(H=H_2+H_3\) at \(a=.15733\), original actual high-cut \(U_*=N^{.49975}/(Q^3e^{\sqrt{\log N}})\), geometric \(W\) and original \(M\). In this note \(R=P-S\) is the unchanged degree-five word on the original \(z=e^{\sqrt{\log N}}\)-rough rows; every genuinely a-rough row below is in this original detector's support. Use the exact original native right high \(B_R\), the unlogged \(V_0\), and [the all-right-giant \(V_g\) recenter](https://github.com/MakiseKurisu816/goldbach-research/blob/38100daf7708a8e71befbd535ba5f8fdfa8a2e5e/papers/gpt-zl-binary-flat-original-right-all-giants-nested-recenter/README.md). Set \(\mathcal B=B_R-V_0-V_g\), not the different pair-only \(R_F\) alternative.

On every true a-rough original squarefree row \(m\asymp N\), with the true \(c_m=\log U_*/\log m<1/2\),
\[
 R(m)+H(m)-\mathcal B(m)
  = P(m)+\mathcal K(m)+(S_c(m)-S(m)),                             \tag{A}
\]
where \(S_c=\sum_{D\mid m,D\le U_*}\mu(D)C(\log_m D)\) with the unchanged \(C(v)=p_5(1-2v)\), and \(\mathcal K\) is a **literal nonnegative same-row** correction. More strongly,
\[
 \mathcal K(m)\ \ge\sum_{\substack{T\mid m,\ T\le U_*\\ \Omega(T)=2}}
                       (-f_2(T))_+
       +.20218\#\{T\mid m:\ \Omega(T)=3,\ T\le U_*\}.             \tag{B}
\]
Here \(f_2(T)=1-C(x)-C(y)+C(x+y)\) for its true angles. Thus on every genuine native-rough composite of ranks four through six, \(H=0\), so \(R\) pointwise dominates the actual recentered native right score, up to the true root collar. On native ranks two/three the identity matches the actual confounding positive H weight itself. On prime rows the atom on the right of (A) is retained. The total genuine prime-facing normalized **absolute** collar in (A), even before imposing any rank/sign cut, is \(<10^{-12}M+o(M)\) on this a-rough subfamily. There is no assertion about all right inputs with a genuine prime below \(N^a\), no independent cap on \([P,H]\), and no addition to the earlier \(.507228\) positive banks.

## 1. Literal floor/copy identity and exact clipping correspondence

For actual squarefree m, at fixed genuine original native b (a prime or a pair of genuinely ordered distinct prime labels, with original numeric terminal and score \(F_b\)), the high term is the full terminal prime identity minus its genuine d-low part:
\[
 B_R^{(b)}(m)=F_b(m)\left(1_{m/b\ {\rm prime}}-
 \sum_{\substack{d\mid m/b\\bd\le U_*}}\mu(d)
                 \left(1-\frac{\log d}{\log(m/b)}\right)\right).
\]
This is \(\mu*\log=\Lambda\) on the true squarefree terminal. In the exact giant recenter \(V_g\), the small-copy summand associated with this native b and q prime is
\(-F_b(m)\log q/\log(m/b)\), followed by the actual signed \(\mu(s)\) for \(bqs\le U_*\). Group at real \(d=qs\); distinctness is literal because m is squarefree, so \(\mu(s)=-\mu(d)\) for every actual prime q dividing d. The sum of these genuine log contributions is exactly \(\log d\). Therefore \(B_R-V_g\) is exactly the native positive original H minus its **unlogged** marked low sum. This is a full-row identity for every m, not use of the giant identity on nongiants by analogy.

For actual \(D\le U_*\), \(K_D=\log_m D\le c_m<1/2\), and \(4a>1/2\) implies that low D has at most three actual prime factors on a-rough m. At low singleton with angle x the mark is genuinely native (the other numeric terminal is larger), and \(F_2(x)=1-C(x)=f_1(x)\). At low pair T with actual ordered x,y and \(x+y<1/2\), both marks are genuinely native and true numeric terminal \(1-x-y\) is larger than either mark. The full native rank-three clipping on that pair is exactly
\[
 F_3(x,y,1-x-y)=\big(F_2(x)+F_2(y)+F_2(1-x-y)-2\big)_+
               =\big(1-C(x)-C(y)+C(x+y)\big)_+ .
\]
The second equality is the true midpoint polynomial complement \(C(1-v)=-C(v)\), using the analytic extension when needed. All actual native lower/upper endpoints and strict numeric ordering are retained; no third angular flag assumed on the factorization of that numeric terminal.

Let \(f(T)=\sum_{e\mid T}\mu(e)C(\log_m e)\), \(Z_j=\sum_{Ts\mid m,\,Ts\le U_*,\Omega(T)=j}\mu(s)f(T)\), and \(Z_2^\pm\) the same actual rank-two tags with \(f\) replaced by its positive or negative part respectively. These are unweighted exact finite divisor identities here, not claims of zero means. By actual subset convolution \(S_c=Z_0+Z_1+Z_2^+-Z_2^-+Z_3\), because no larger low subset occurs. By the actual full-row identity above and the respective signs \(\mu(b)=-1,+1\), exactly
\[
 \mathcal B=H-Z_0-Z_1-Z_2^+ .
\]
Subtracting gives (A), with \(\mathcal K=Z_2^--Z_3\). No discrepancy or Page parameter enters this pointwise algebra. In particular, on a genuine prime \(Z_0=1,\mathcal B=-1\); its true P in (A) is not declared canceled.

## 2. Coupled positivity without a triangle bound on separate signed words

Because \(4a>c_m\), each actual low rank-three tag has no extra genuine residual factor in its prefix, and a low pair can acquire only one extra actual prime in that prefix. Thus
\[
 \mathcal K=\sum_{\text{actual low pair }T} f_2(T)^-
     +\sum_{\text{actual low triple }T}
          \left(-f_3(T)-\sum_{\substack{S\mid T\\\Omega(S)=2}}f_2(S)^-\right).
\]
For each low triple these are genuine same-row incidences: its three unordered pairs each occur once in their own actual s prefix. An actual triple has true angles \(x_1,x_2,x_3\ge a\), \(u=\sum_i x_i<.5\). Direct expansion of the full finite differences gives the exact bracket
\[
       2-\sum_{i=1}^3 C(x_i)+C(u)
            -\sum_{1\le i<j\le3}f_2(x_i,x_j)^+ .
\]
To bound it uniformly, \(C\) is decreasing and nonnegative on \([0,.5]\). Also \(C''(v)=-60(1-2v)(1-8v+8v^2)>0\) for \(a\le v<.5\), since \(a>(2-\sqrt2)/4\). For a pair with sum \(t\le .5-a\), Jensen gives
\[
 f_2(x,y)\le q(t):=1-2C(t/2)+C(t).
\]
Here \(t/2\ge a\). Thus \(q'(t)=C'(t)-C'(t/2)\ge0\) on the entire true pair interval \([2a,.5-a]\). The upper \(q(.5-a)>0\), and the lower of the triple bracket is therefore
\[
     2-3C(a)-3q(.5-a)
     =\frac{64697948084857174292638816}
            {320000000000000000000000000}
       >.20218 .
\]
For exact replay let \(B=200000,\ A=31466,\ D=68534\), and \(C_B(t)=B^5-30t^2 B^3+100t^3 B^2-120t^4 B+48t^5\). The given numerator is \(2B^5-3C_B(A)-3(B^5-2C_B(D/2)+C_B(D))\), all exact integers. This proves (B). In particular no individual estimate of the original positive bank or the signed new \(\mathcal B\) is being added to obtain this lower.

## 3. Actual weighted root-collar payment

On a-rough m each admissible divisor \(D\) in the only difference \(U_*<D\le\sqrt m\) and its genuine complement have ranks \(j,k\in\{1,2,3\}\), since both their true angle sums are \(.5+O(.00025)\). The relevant row incidence is the tuple of actual sorted primes in D, and actual sorted primes in \(m/D\); sum every actual D once. By [Wang–Zhu–Song Proposition 4.1](https://arxiv.org/html/2612.04863v1#S4) the positive P-facing tuple bound for these real fixed-power pure prime products has coefficient \(K=3.391366285\) in the same \(M\) units. The actual radial, angular and original floor collars are legitimate positive fixed-width box approximations, with limits after the arithmetic. Use true symmetric simplex reciprocal densities \(U_1(t)=1/t\) and, for \(j=2,3\),
\[
 U_j(t)\le\frac{(t-ja)_+^{j-1}}
                {j!(j-1)!\,a^{j-1}(t-(j-1)a)} .
\]
The product denominator minimum is at the true simplex vertex with all but a largest angle a; the factorials are for actual within-component sorting and free simplex area, not for exchanging D and \(m/D\). Direct rational relaxation for all \(t\in[.49975,.50025]\) gives
\[
 \sum_{j=1}^3 U_j(t)\le
 \frac1{.49975}+
 \frac{.50025-2a}{2a(.49975-a)}+
 \frac{(.50025-3a)^2}{12a^2(.49975-2a)}
 <3.75.
\]
Both component angles obey this fixed outward limit after \(c_m\to .49975\); take an arbitrarily small fixed further collar first and then shrink it. Since the **actual** weight satisfies \(C(v)\le20(.5-v)^3\) on the true root interval,
\[
 [P,\,|S_c-S|\,1_{\rm a\text{-}rough}]
 \le \big(5K(3.75)^2(.00025)^4+o(1)\big)M
 <10^{-12}M+o(M).
\]
This is only a global original P-facing bound, not a fabricated cellwise WZS application. It includes genuine r2 (one+one), r3 etc and each possible distinct marked D incidence. Outside this genuine a-rough subset the native omissions change the \(Z_1,Z_2\) coefficients; no inference from (A) to those rows or to the full fixed-even Goldbach \(1+1\) is made.
