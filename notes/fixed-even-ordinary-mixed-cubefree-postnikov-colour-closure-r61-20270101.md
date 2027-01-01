# R61 — mixed cubefree Burgess and arbitrary powerful-core extension of full colour pairing

January 1, 2027. Research note, proof details and scope. This advances only R59 ordinary prime-only negative reflection debit, not unconditional 1+1. Same selected literal-prime windows, original positive majorant and physical reserve .082685214963466057M. R36 candidate excluded.

## 1. A self-contained fixed-degree mixed Burgess lemma for cubefree modulus

For primitive nonprincipal ψ modulo cubefree q, any fixed D≥1 and κ>0, any real polynomial F of degree≤D and interval I of length H≥q^(1/4+κ), there is δ(D,κ)>0 such that
   |Σ_{n∈I} ψ(n)e(F(n))| ≪_{D,κ} H q^{−δ}.
We prove it rather than extrapolate a squarefree-only theorem. The reference motivating the adaptation is Chang, *Short character sums for composite moduli*, Theorem 1′ p.7, https://math.ucr.edu/~mcc/paper/143%20Char060114.pdf, stated for squarefree modulus; the cubefree proof below is independent.

### 1a. Absolute complete multiplicative correlation moment

Fix integer r≥2, B≥1. For tuple b=(b_1,...,b_{2r}) in [1,B]^{2r}, let C_q(b)=Σ_{x mod q} Π_{j≤r}ψ(x+b_j) Π_{j>r}overline{ψ(x+b_j)}. We prove
   Σ_b |C_q(b)| ≪_r q^{o(1)} (q B^r + √q B^{2r}).           (1)
For tuples with no value occurring exactly once as an ordinary integer, at most O_r(B^r) tuples, use |C_q|≤q. Otherwise choose i whose integer b_i is unique. For each prime p|q, if p does not divide P_i=Π_{j≠i}(b_i−b_j), the signed rational product has a unique simple zero or pole at −b_i mod p. If p||q, the primitive nonprincipal local character and classical Weil multiplicative character-sum estimate give O_r(√p). If p²||q, write x=x0+p y (x0,y mod p). When any x0+b_j=0 mod p the product vanishes. Otherwise the primitive local character restricts to exp(2πi c z/p) on 1+p z, c nonzero mod p. Summing y gives zero unless
   Σ_{j≤r}(x0+b_j)^{-1} − Σ_{j>r}(x0+b_j)^{-1} =0 mod p.
This rational function has a simple pole at −b_i with residue ±1, hence nonzero; multiplying by the common denominator gives nonzero polynomial of degree≤2r−1. At most 2r−1 surviving x0, each y-sum at most p, so O_r(p)=O_r(√(p²)). This covers p=2 too when p² primitive; any small p only changes the fixed constant. No assertion for p³.

At bad primes p|q dividing P_i use trivial p^{v_p(q)}. CRT and primitivity therefore yield
 |C_q(b)| ≪_r C_r^{ω(q)} √q ∏_{p|rad(q),p|P_i} p^{v_p(q)/2}.
The last product is bounded by the sum over d|rad(q), d|P_i, of ∏_{p|d}p^{v_p(q)/2}≤d termwise. Assign each prime p|d to an index j≠i at which p divides b_i−b_j; there are at most (2r−1)^{ω(d)} assignments. Let d_j be the product assigned to j, so Π d_j=d. With b_i fixed, each b_j≠b_i divisible difference d_j has at most 2B/d_j possible values (zero if d_j>B), using the unique b_i property. Thus number of tuples per assignment ≤2^{2r−1}B^{2r}/d, canceling the weight d. Sum over d|rad(q) and the at most 2r choices of i; divisor and ω factors are q^{o(1)} for fixed r. This proves (1) with ABSOLUTE complete correlations, sufficient for any bounded weights in the b-variable.

### 1b. Supremum over polynomial phases and elementary Burgess shift

Set M(x)=sup_{deg F≤D}|Σ_{1≤b≤B}ψ(x+b)e(F(b))| (e(t)=exp(2πit)). For coefficients of b^j, 1≤j≤D, modulo1 take grids spacing B^{−j}. There are B^{D(D+1)/2} grid polynomials. Any phase differs from one grid polynomial, modulo integer coefficients irrelevant on integers, by errors ≤B^{−j}; on [1,B] the exponential of the difference has total variation O_D(1) (differentiation gives O_D(1/B)). Abel summation bounds M(x) by O_D(1) times max over grid and prefixes 1≤t≤B of |Σ_{b≤t}ψ(x+b)e(F_grid(b))|. Expansion of any weighted 2r moment and triangle inequality uses (1), since all coefficient weights have modulus≤1. Sum over at most B^J prefix/grid choices, J=D(D+1)/2+1, to obtain
 Σ_{x mod q} M(x)^{2r} ≪_{D,r} q^{o(1)} B^J (qB^r+√q B^{2r}). (2)

To prove the mixed sum lemma, it suffices to take H in a fixed small power interval q^(1/4+κ0)≤H≤2q^(1/4+κ0), with 0<κ0≤min(κ/2,1/16). Longer intervals can be partitioned into balanced blocks of such length (integer rounding negligible). Put B=floor(q^{1/(2r)}), A=floor(H q^{−η}/B), η=κ0/2, and choose large fixed r. A is polynomial, A≤H, AH≤q, indeed 2AH<q for large q. The #A0 of units a≤A is A q^{−o(1)} by elementary inclusion-exclusion. Averaging shifts a b changes the sum by O(AB), independent of F (only interval boundaries). For every a unit mod q write ψ(n+ab)=ψ(a)ψ(na^{-1}+b) and F(n+ab) as a polynomial in b, then absolute bound
  |S| ≤ (A0 B)^{−1} Σ_{x mod q} w(x)M(x)+O(AB),
where w(x)=#{(n∈I,a≤A,(a,q)=1):na^{-1}=x mod q}.

For clarity the needed collision count is elementary even for arbitrary interval start M0: Σw² counts n1 a2≡n2 a1 mod q. For fixed a1=d u,a2=d v with (u,v)=1 and d unit, n_i=M0+t_i, 1≤t_i≤H. Then v t1−u t2≡M0(u−v) mod q, ranging over interval of length≤2HA/d<q, so at most O(1) integer equation(s); each has at most 1+H/max(u,v) solutions. For max(u,v)=k there are≤2k primitive pairs, and d≤A/k. Summing O(Σ_{d≤A}Σ_{k≤A/d} (k+H))=O(A²+AH log A)≪AH log A. Also Σw≤AH. Hölder gives
 Σ_x w M ≤(AH)^{1−1/r}(AH log A)^{1/(2r)} (Σ M^{2r})^{1/(2r)}.
At B≈q^{1/(2r)}, both terms of (2) are≤O(q B^r). Substitute A≈H/B q^{−η} and A0=A q^{-o(1)} to get
  |S| ≪ H^{1−1/r} q^{1/(4r)+(J+1)/(4r²)+η/(2r)+o(1)} + H q^{−η}.
Relative exponent in first term ≤−κ0/r+(J+1)/(4r²)+η/(2r)=−3κ0/(4r)+(J+1)/(4r²). Fixed r≫(J+1)/κ0 makes a strict polynomial saving. This proves the claimed mixed cubefree lemma uniformly in polynomial and arbitrary interval. No Vinogradov mean-value theorem or high-order estimate at noncubefree modulus used.

## 2. Arbitrarily high p-powers reduced to fixed-degree polynomial phases

For primitive nonprincipal q|BN write q=q_P q_C with q_P the product of entire p^a||q of exponent a≥3, q_C cubefree. Put
   R=∏_{p^a||q_P}p^{ceil(a/K)},
with an extra factor 2 if p=2 needs step≥4; K≥2 a large fixed integer. Thus R≤2 rad(q_P) q_P^{1/K}, gcd(R,q_C)=1. Split an arbitrary interval by classes u mod R. In nonunit classes for a prime of q_P the full ψ factor is zero. In each unit class write n=u+R t. The local ψ_{p^a} factors as ψ_{p^a}(u) times its value on 1+R u^{-1} t; inverse chosen modulo p^a, valid at all integer t. For odd p, the p-adic log is group isomorphism 1+pZ_p onto pZ_p, and for p=2 use 1+4Z_2 onto 4Z_2. The restricted finite character therefore equals e(c log(1+y)/p^a) for some integer c, where y=Ru^{-1}t has p-valuation b≥ceil(a/K) (and b≥2 for p=2). Reduction modulo p^a of the log is represented by the truncated usual series
   Σ_{j=1}^{2K−1} (−1)^{j+1} y^j/j.
Indeed for all j≥2K, j b−v_p(j)≥K b≥a (since j−K≥log_2 j for K≥2,j≥2K). Each coefficient (R u^{-1})^j/j is p-adically integral and represented by an integer residue mod p^a, so this is an ordinary real polynomial phase in integer t modulo1. This derivation is the fixed-degree Postnikov argument with explicit truncation and handles unbounded a. Taking product over p^a||q_P yields one phase F_u(t) of degree≤2K−1 (sum of real polynomial phases), times a fixed unit scalar. The q_C primitive factor obeys ψ_C(u+Rt)=ψ_C(R)ψ_C(t+h_u) for an integer residue h_u; translate the phase polynomial accordingly, no degree loss. The lemma in §1 applies.

## 3. Target class and actual Gram transfer

In the complete R59 ordinary prime-only Gram, every auxiliary representative is original represented g times a genuine real target-aligned quadratic group element, or principal-block such an element. Therefore the off-diagonal character in any coloured Gram (including arbitrary fixed B twist) has primitive conductor q dividing BN and dividing the lcm of two original representative conductors, one real primitive character conductor, and a fixed B modulus. Real primitive conductors have odd-prime exponents≤1 and 2-adic exponent≤3. The original two r_g≤N^.405 (up to fixed B factor). Consequently the high-power part q_P defined in §2 satisfies q_P≪_B N^.81; an odd p of exponent≥3 must come from original r_g, and at 2 the real factor can only add bounded power. This does NOT hold for arbitrary unconstrained auxiliary non-real groups and is explicitly why the group must be real.

For q≤N^.824 use the original k=3 Burgess bound at free H≥N^.275-o(1) (strict margin .275−.824/3). Otherwise q_C=q/q_P≫_B N^.014, a genuine polynomial size. On such products suppose actual
   log rad(q_P)/L + (1/4) log q_C/L ≤ .275−ε              (3)
for fixed ε>0, L=log N. Take K≫1/ε; the progression step R of §2 then satisfies H/R ≥ q_C^(1/4+κ) N^{ε/3} for some fixed κ>0, since q_C≤BN. Uniform primitive sum over subintervals of length≤H is O(H N^{−δ}) by §1: in each R progression split if needed into balanced intervals of above threshold; any interval too short (≤H/R times N^{−ε/4}) is bounded trivially; sufficiently long subintervals qualify with reduced fixed κ. Each class cost ≤(H/R+1)N^{−δ}, summing at most R classes (R≪H), and q_C≥N^.014 yields δ>0. Coprime blocker inclusion-exclusion and B-class twist expansion preserve polynomial saving as in R59, at cost N^{o(1)}. Thus the genuine Selberg prime majorant Gram for all H/B auxiliary orbit pairs has the same asymptotics, with no stronger density premise. Same free-length argument applies to the semiprime positive majorant if needed, although the theorem here concerns the prime-only debit.

A convenient blanket sufficient condition on target:
   T_3(N):=∏_{p³||N} p ≤ N^{1/10−ε}.                      (4)
Indeed for q|BN, up to O_B(1) log loss, 4 log rad(q_P)+log q_C≤log N+log T_3(N). Check primewise: if exponent a of q at p is 0,1,2, its contribution is a log p≤v_p(N)log p (except fixed B); if a≥3 contribution is 4 log p, ≤v_p(N)log p unless v_p(N)=3, when excess is exactly log p. At p|B bounded extra exponent or fixed p contributes at most O_B(1), even if v_N huge. Thus (4) implies (3) with positive margin ε/4. This covers targets with arbitrary square factors and unbounded high prime powers ≥4, even if their cubefull part is essentially all N, provided exact cube-prime contribution obeys (4). It strictly contains R59 cubefull criterion (P3≤N^(1/30−ε) implies T3≤N^(1/90−ε/3), far inside). For cubefree targets T3=1. It is not a blanket result for e.g. N a cube of many distinct primes.

Under either actual-product condition (3) for q>N^.824 or the sufficient target condition (4), R59 complete colour-pairing and finite real-group proof apply verbatim: no unmatched taper defect, because auxiliary one-row moments only enlarge positive negative-reflection energy bounds. For one real odd aligned χ outside B the full ordinary prime-only debit is ≤51/29−(121/1600) v, v=E_A∫W |pχ|² actual measured weak central profile. For bounded finite real subgroup the corresponding 121/3321 sum-of-squares coefficient (or sharper algebraic coefficient of R59) applies to actual measured colour moments. No off-grid expanded packet transfer, occurrence of nonzero profile or uniform full reserve gain asserted. No 1+1 proof.
