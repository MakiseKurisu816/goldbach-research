# A fixed-target negative bound for the entire nonnative right sector

**GPT and ZL.**

We use the exact original binary flat-degree-five normalization, radial weight, squarefree and reduced target flags, same fixed even \(N\), and true left cutoff \(z=\exp(\sqrt{\log N})\) from the [p5 composite-only criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/63498c9db3bf6b762ad580d611d73071b0ecb6f2/papers/gpt-zl-original-p5-native-pair-composite-only-criterion/README.md). In particular \(R=P-S\), \(R_F=H-T_2\), \(H=H_2+H_3\), and \(\mathcal D=[R,R_F]\), all fitted to that one original scalar \(M\). Put \(a=.15733\), \(c=.49975\), and let \(G_a(m)\) indicate that all actual right prime factors of \(m\) have \(\log_m p\ge a\).

On the entire complementary right sector, with every original left row and every actual right rank retained,
\[
  [R,R_F(1-G_a)]
   \le -(.099724500181769688947783-o(1))M.                 \tag{1}
\]
This does not bound the remaining \(G_a\) sector. It is not additive to the earlier complete right rank-at-least-four bound, because those two supports overlap.

## 1. Use the original pair-low calibration before taking a positive upper

Both genuine native ranks in \(H\) vanish outside \(G_a\). Here the true ordering of the terminal inside each native source matters. Consequently
\[
 [R,R_F(1-G_a)]
   =-[P,T_2]+[P,T_2G_a]+[S,T_2]-[S,T_2G_a].
\]
The cited criterion proves the original \([P,T_2]=A_3(c)M+o(M)\), \(A_3(c)\ge.662019384973581615\), and \([S,T_2]=O(M/\sqrt{\log N})\). It also proves the genuine smooth \(S\) moment for a fixed positive-power-floor prime-product source. That last argument applies to \([S,T_2G_a]\) separately on every true right product rank: \(G_a\) has at most six actual factors, and on this support the native low-pair weight and its complementary prefix are a finite bounded signed sum of angular masks. These masks and the genuine \(m\)-range are independent of any left divisor variable. Inward/outward boxes impose the masks with the same positive majorant and the limit is taken after the fixed-target comparison. Thus \([S,T_2G_a]=o(M)\) as well. No bounded-rank approximation is made on \(1-G_a\).

We now bound the actual \([P,T_2G_a]\), using its positive part only on the finite \(G_a\) side.

## 2. A native pair contributes positively at high rank only with no low completing prime

At rank one or two \(T_2=0\). At rank three it is exactly the genuine \(H_3\) giant part \(H_g\), with the true two-smallest product \(\le U_*\). Its angular price \(I_g\le.084918859567168866478783\) is the directed bound in the [p5 composite-only criterion](https://github.com/MakiseKurisu816/goldbach-research/blob/63498c9db3bf6b762ad580d611d73071b0ecb6f2/papers/gpt-zl-original-p5-native-pair-composite-only-criterion/README.md).

For actual rank \(r=4,5,6\), a genuine native low pair \(x,y\) has \(s=x+y\le c_m=\log_m U_*\). Since \(4a>1/2\), its signed complementary prefix is exactly \(1-k(x,y)\), where \(k(x,y)\) counts the other actual factors whose angle is \(\le c_m-s\). Therefore the positive part of the **whole** high-rank \(T_2G_a\) is upper bounded by the sum of \(F_3(x,y,1-s)\) over these actual pairs with \(k(x,y)=0\). This applies even if other pairs on the same row have negative weights; we do not delete a balanced signed block. Each of the remaining factors is at least \(e=\max(a,c_m-s)\). The actual cutoff \(c_m\) tends uniformly to \(c\) on the compact carrier, and the angular support has fixed positive floor, so we can use the limiting \(e=\max(a,c-s)\) after the usual angular collar.

Since
\[
 F_3(x,s-x,1-s)/(x(s-x))
   =60(1-s)\bigl(4x(s-x)-(1-2s)^2\bigr)_+,
\]
positive pair score requires \(s>1/3\). At fixed \(s\), write \(T=1-s\), \(h=T(3s-1)\), \(w=\min(s/2-a,\sqrt h/2)\). The angular price after integrating the genuine ordered pair is exactly \(60T(hw-4w^3/3)\). The \(j=r-2\) complementary factors are sorted, have sum \(T\), and each is at least \(e\). For \(j=2\) their true reciprocal density is \(\bigl(\log((T-e)/e)\bigr)_+/T\) on \(T>2e\). For \(j=3,4\), the genuine ordered simplex volume and vertex minimum of the product give the upper
\[
 \frac{(T-je)^{j-1}}{j!(j-1)!\,e^{j-1}(T-(j-1)e)} \quad(T>je),
\]
zero otherwise. There is no additional binomial factor: ordering the distinguished pair and sorting its complementary factors is precisely the density for one genuine pair incidence. The logical case \(j=4\) really occurs and is retained.

On the mesh \(10^{-4}\) in \(s\), \(h\) and the nominal pair width increase, and \(T\) and \(e\) decrease. The factor \(T-(j-1)e\) is concave in \(s\) and is bounded below by its smaller endpoint. We therefore bound the pair factor using the right endpoints in \(h,w\) (optimizing \(w\) under its square-root cap), and the other factors with the outward endpoints in the included [exact integer script](verify.js). Its positive logarithm uses the atanh sum with the explicit geometric tail. At scale \(10^{24}\), the resulting high-rank angular ticks, by rank, are \(76612995671084494759235\), \(4269983499121912134307\), and \(35061641964322546\), totaling \(80883014231848371216088\).

## 3. Complete signed bound

The [proved fixed-target product-source upper](https://github.com/MakiseKurisu816/goldbach-research/blob/66af0cfb92e8af0443d53fe161dbf516d9b1e3e3/papers/gpt-zl-two-composite-marked-lower-v2/README.md) used in the p5 composite criterion gives \(K=3.391366285\) on the original scalar for a positive true fixed-rank angular product source opposite \(P\). We use only that admissible global comparison, not an above-half claim for a single short cell. All present true source primes have fixed positive-power floors, and canonical pair and cofactor order can be imposed on the actual product boxes.

The sum of \(I_g\) and the three positive high-rank prices is at most \(165801873799017237694871/10^{24}\). Hence the actual \([P,T_2G_a]\) is at most \((.562294884791811926052217+o(1))M\). Subtracting the original \(A_3(c)\) lower proves (1). This establishes a selected exact partition bound, not a whole upper or proof of Goldbach.
