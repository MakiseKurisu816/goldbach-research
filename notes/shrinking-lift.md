# A balanced two-lift estimate with a shrinking divisor

This is a stand-alone lemma. In particular it does **not** substitute a moving epsilon or a smaller roughness threshold into [Maynard III §13](https://arxiv.org/pdf/2006.08250#page=62). The method is a dispersion argument in the small-lift range; the only exponential-sum input is the classical Weil–Estermann bound for ordinary Kloosterman sums.

## 1. Statement

Write $`L=\log N,\ l=\log L,\ E=\exp(4L^{.23}),\ G=\exp(L^{.24}),\ Z=\exp(L^{.19})`$. Fix any $`C>0`$. Throughout $`i\sim X,j\sim Y,q\sim Q,r\sim R`$ denote positive integer dyads (scale, twice scale], with

~~~math
 \sqrt N L^{-C}\le X,Y\le\sqrt N L^C,\qquad
 \sqrt N e^{-2L^{.23}}\le QR\le\sqrt N e^{2L^{.23}},\qquad
 \tfrac12 e^{L^{.27}}\le R\le N^{.001}.
~~~
Select any pairs with $`(q,r)=1,\ P^-(r)>Z`$. Neither q nor r needs to be squarefree. For every q fix a unit $`b_q\bmod q`$, and choose any unit $`a_{qr}\bmod qr`$ reducing to $`b_q`$. Let $`|\alpha_i|,|\beta_j|\le1`$. Then

~~~math
 \boxed{\sum_{q,r}\left|
   \sum_{i,j}\alpha_i\beta_j
      \left(1_{ij\equiv a_{qr}\ (qr)}
         -\frac{1_{ij\equiv b_q\ (q)}1_{(ij,r)=1}}{\varphi(r)}\right)
                 \right|\ll XY Z^{-1/2}.}                                  \tag{1}
~~~
The same bound holds if $`1_{(ij,r)=1}`$ is dropped. In particular $`e^{O(l^k)}`$ separate boxes or coefficient losses, for any fixed k, can be absorbed to give a final bound $`N\exp(-L^{.18})`$. In the intended application $`P^-r>N^{L^{-.8/.9995}}>Z`$ and $`b_q\equiv a_{qr}\equiv N`$ on $`(qr,N)=1`$.

This is a comparison with a **q-residue**, not yet with the global principal-character mean. No distribution hypothesis on the two coefficient lists is used.

## 2. First Cauchy, large common factors and zero frequency

It suffices to compare any two systems of lifts $`a_{qr}^{(0)},a_{qr}^{(1)}`$ with this same q-residue, by averaging the second over all unit lifts. Put

~~~math
 D_{qr}(i,j)=1_{ij\equiv a_{qr}^{(0)}\ (qr)}
             -1_{ij\equiv a_{qr}^{(1)}\ (qr)} .
~~~
Dualize the absolute values by $`|c_{qr}|\le1`$ supported on the selected pairs. Cauchy in $`(q,j)`$ bounds the square of the result by $`O(QY\mathcal Z)`$, where

~~~math
 \mathcal Z=\sum_q\sum_{j\in\mathbb Z}\psi(j/Y)
                  \left|\sum_{i,r}\alpha_i c_{qr}D_{qr}(i,j)\right|^2.
~~~
Here $`0\le\psi\le1`$, equal to 1 on [1,2], supported on $`[1/2,5/2]`$. Convolve the indicator of $`[3/4,9/4]`$ with $`K=\lceil L\rceil`$ unit-mass centered boxes of width $`1/(2K)`$, to ensure

~~~math
     |\widehat\psi(t)|\le2\min(1,(2K/|t|)^K).
~~~
It suffices to bound $`\mathcal Z\ll \mathcal B/Z,\ \mathcal B=YX^2/Q`$.

Expand the square, with $`g=(r_1,r_2)`$. For $`g>G`$ there are $`O(R^2/G)`$ pairs, by summing over divisors. For each fixed q and pair, first choose $`i_1`$, then j in one residue modulo $`qr_1`$, then $`i_2`$ modulo $`qr_2`$; all the residues of the products are units. These terms cost at most

~~~math
 \ll \frac{QR^2}{G}X(1+Y/(QR))(1+X/(QR))
     \ll \mathcal B E^2/G.
~~~

Now fix $`g\le G`$, write $`r_\nu=g s_\nu,\ (s_1,s_2)=1,\ S=R/g,\ D=[r_1,r_2]=g s_1s_2`$. For each of the four signs, denoting the chosen residues by $`a_\nu`$, impose $`(i_\nu,qr_\nu)=1`$ and

~~~math
                   i_1\bar a_1\equiv i_2\bar a_2\pmod{qg}.
~~~
These are precisely the compatibility conditions. Poisson summation over j gives

~~~math
         \frac{Y}{qD}\sum_{h\in\mathbb Z}
           \widehat\psi(hY/(qD))e\left(\frac{h j_*}{qD}\right),               \tag{2}
~~~
where $`j_*`$ is the CRT residue. For $`g=1`$ compatibility reduces to $`i_1\equiv i_2\bmod q`$ together with the unit conditions, independent of the signs. The four zero frequencies cancel. For $`1<g\le G`$, there are $`O(X/(Qg))`$ choices of $`i_2`$ per $`i_1`$, as $`QG\ll X`$. The zero frequencies for this g therefore cost

~~~math
     \ll Q S^2 X\,\frac{X}{Qg}\,\frac{Yg}{QR^2}
                       =\frac{\mathcal B}{g^2}.
~~~
Every such g exceeds Z, so summing costs $`O(\mathcal B/Z)`$. This argument uses actual compatibility, not an assumed cancellation when g is nontrivial.

## 3. Nonzero frequencies

Truncate (2) to $`0<|h|\le H=\lceil 100 L^3 QR^2/(gY)\rceil`$ for its nonzero part. The discarded tails are $`O_J(N^{-J})`$ even after all polynomially many outer sums, by the displayed Fourier bound. We have $`1\le H\ll SE,\ S\ge R/G`$.

Fix g and one of the four choices of lifts. Write $`i_1=i,\ i_2=i+qk`$, so $`|k|\le X/q`$. Factor out $`Yg/(QR^2)`$. By CRT the remaining inner r,h sum takes the form

~~~math
 U_{q,k}(i)=\!\!\!\sum_{\substack{s_1,s_2\sim S,\ (s_1,s_2)=1\\
                                  0<|h|\le H}}
        w_{q,k,s_1,s_2,h}(i)
             e\left(\frac{h b_q\overline D\,\overline i}{q}\right),
                \qquad (i,q)=1.                                            \tag{3}
~~~
For fixed other indices, $`w(i)`$ is bounded by an absolute constant and **periodic modulo D**. Indeed the residue of j modulo q is $`b_q\bar i`$; its remaining residue modulo D depends only on i modulo D, including the g compatibility and the conditions $`(i,r_1)=(i+qk,r_2)=1`$. Set w to zero when these fail or the pair is not selected. The coefficients c, the remaining Poisson prefactor and Fourier transform are independent of i.

The only other weight is $`\alpha_i\overline{\alpha_{i+qk}}`$. Cauchy in $`(q,k,i)`$ therefore bounds this part of $`\mathcal Z`$ by

~~~math
   \ll \frac{Yg}{QR^2}X
       \left(\sum_{q,k}\sum_{\substack{i,\ i+qk\sim X\\(i,q)=1}}
                                |U_{q,k}(i)|^2\right)^{1/2}.                 \tag{4}
~~~
Here the number of $`(q,k)`$ is $`O(X)`$ since $`Q<X`$.

For each fixed q,k expand the inner square. Put
$`\Delta=hD'-h'D`$.
If $`\Delta\ne0`$, the coefficient of $`\bar i\bmod q`$ is
$`B_q=b_q\overline{DD'}\Delta`$, so $`(B_q,q)\le|\Delta|\ll HR^2`$. Split into residue classes modulo $`J=[D,D']\ll R^4`$, coprime to q. On a class $`i=i_0+Jt`$ the periodic weight is constant and t runs through an interval. Completion using the classical bound

~~~math
   \Big|\sum_{u\bmod q}^{*}e((a u+b\bar u)/q)\Big|
        \le \tau(q)\sqrt q\, (a,b,q)^{1/2}
~~~
gives an absolute bound over all classes of

~~~math
 \ll J(1+X/q)\log(2q)\tau(q)\sqrt{q|\Delta|}
       \ll N^{.004+.001+.25+.0015+o(1)}<N^{.26}.
~~~
Indeed after the invertible affine change $`u=i_0+Jt\bmod q`$, complete periods and the final incomplete interval use the same modulus and the normalized Fourier coefficients of an interval have $`\ell^1`$-sum $`O(\log(2q))`$. There are $`O(S^4 H^2)\le N^{.006+o(1)}`$ pairs of triples, so the total for fixed q,k from these noncollisions is $`O(N^{.27})`$. The $`N^{o(1)}`$ divisor bound is used **only** with fixed power slack.

If $`\Delta=0`$, put $`d=s_1s_2,\ d'=s'_1s'_2`$. For each d,d' the number of nonzero signed frequency pairs is at most $`2H(d,d')/\max(d,d')`$. Each d has at most $`\tau(d)`$ representations, and

~~~math
 \begin{split}
 \#\{\text{collisions}\}
 &\ll H S^{-2}\sum_{a\le4S^2}a
          \left(\sum_{\substack{d\le4S^2\\a\mid d}}\tau(d)\right)^2\\
 &\ll H S^2 L^2\sum_{a\le4S^2}\frac{\tau(a)^2}{a}
       \ll H S^2 L^6.
 \end{split}
~~~
This uses $`(d,d')=\sum_{a\mid d,d'}\varphi(a)`$, submultiplicativity and $`\tau^2\le\tau_4`$. Each collision costs $`O(X)`$, without discarding any diagonal by a cancellation claim. Hence (4) is at most

~~~math
   \ll \frac{Yg}{QR^2}X^2 S\sqrt H\,L^3
        =\mathcal B\,\frac{\sqrt H\,L^3}{R}
        \ll \mathcal B L^3\sqrt{\frac{E}{Rg}}.
~~~
Summing over $`g\le G`$ costs $`O(\mathcal B L^3\sqrt{EG/R})=o(\mathcal B/Z)`$. This proves (1).

## 4. Dropping the r-unit test

For $`p\mid r`$, count $`p\mid i`$ first and then j modulo q, or vice versa, using $`Q<\min(X,Y)`$. The discrepancy added on dropping the test is

~~~math
 \ll XY\sum_{r\sim R,\ P^-r>Z}\frac1{\varphi(r)}
                     \sum_{p\mid r}\frac1p
       \ll XY L\sum_{p>Z}p^{-2}
       \ll XY L/Z,
~~~
since $`\sum_{q\sim Q}1/q\ll1`$ and $`r/\varphi(r)\ll L`$. This is absorbed into (1). The estimate would fail to justify a global principal term without a separate q-only argument.

