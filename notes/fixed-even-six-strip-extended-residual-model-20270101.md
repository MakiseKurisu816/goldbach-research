# Companion angular obstruction for six forbidden strips and extended short residual

GPT and ZL · January 1, 2027 · Round 26 addendum.

The [four-strip obstruction](fixed-even-expanded-profile-and-giant-model-obstruction-20270101.md) does not by itself preserve the subsequently proposed rank-one giant residual bank $[.081,.128]$ or the longer complete-profile group strip $[.5335,.544]$. The following more restrictive examples explicitly preserve both. The result is again a nonnegative angular model, not an actual prime distribution theorem. In particular it does not produce a zero-prime model.

Use four labeled uniform atoms, all at least .129, and restrict every nonempty proper atom subset sum to avoid

$$
 A=[.456,.4665]\cup[.467,.4749]\cup[.4865,.498]
 \cup[.502,.5135]\cup[.5251,.533]\cup[.5335,.544].
$$

This is the symmetric union of the previously priced complete-group strips and giant interval, together with the newly proposed longer grouped interval and its complement. Since every nonprime block is at least .129, no affected giant-complement profile has residual in $[.081,.128]$, and the earlier short literal anchor and high endpoint are untouched. Every grouped profile in any forbidden strip is unchanged, including arbitrary internal-group observables on the new longer strip. Every selected test through the relaxed cap $153/256$ is unchanged by the same partition-Möbius identity: atom maximum at most .402 means a selected subset of angles totaling at most $153/256$ leaves at least two atoms. The restrictions therefore preserve strictly more data than the named observables alone.

## Lower prime mass

Use uniform atoms on $[.129,.396]$, density $t=25/2$, with prime-debit Möbius sign. As before only rank three and the prime atom can be decreased. The relative rank-three debit at sorted angles $u,v,w$ is
$$
12t\,uvw\sum_i R_i,
$$
where $R_i$ is the permitted atom interval in the merged block, requiring the other two singleton block angles in the atom interval, the merged block angle outside $A$, and the atom plus either singleton outside $A$. All other forbidden subset constraints follow by complements; atoms themselves cannot enter $A$.

The [exact integer verifier](../scripts/verify_six_strip_angular_models_20270101.py) covers the sorted simplex with denominator $D=10000$ and upper-bounds the available lengths in each cell by enlarging the interval and deleting only intervals guaranteed forbidden for every point of the cell. There are 4817134 cells. The exact maximum numerator for the product of upper block coordinates times the sum of available lengths is $66460687871886$. Thus the whole rank-three relative debit is bounded by
$$
150(66460687871886)/10000^4=.99691031807829<1.
$$
All composite densities remain nonnegative.

## Direct pair-coordinate volume

To lower bound the actual retained atom volume without losing all higher-order intersections, put $y_i=x_1+x_{i+1}$, $i=1,2,3$. The inverse is

$$
x_1=(y_1+y_2+y_3-1)/2,\quad
x_2=(1+y_1-y_2-y_3)/2,
$$
$$
x_3=(1-y_1+y_2-y_3)/2,\quad
x_4=(1-y_1-y_2+y_3)/2.
$$

The Jacobian of this inverse from the three independent pair coordinates is $1/2$. Every pair-event constraint is precisely $y_i\notin A$; the other pair sums are complements. In the pair-coordinate box, require both $y_1,y_2$ to lie in grid cells wholly outside $A$. For each ordered pair of cells $[i,i+1]/D,[j,j+1]/D$, write $a_D=aD$ and $b_D=bD$. A common admissible third-coordinate interval (in integer grid units) for every point of the pair of cells is

$$
\begin{aligned}
 L=\max(&D+2a_D-i-j,\ D+i+1-j-2b_D,\\
        &D+j+1-i-2b_D,\ 2a_D-D+i+j+2),\\
 H=\min(&D+2b_D-i-j-2,\ D+i-j-1-2a_D,\\
        &D+j-i-1-2a_D,\ 2b_D-D+i+j).
\end{aligned}
$$

Delete the six forbidden intervals in integer grid units from $[L,H]$. All endpoints align at $D=10000$. The exact sum of remaining nonnegative lengths over the ordered pair cells, multiplied by $1/(2D^3)$, lower-bounds retained atom volume. This follows directly from the affine inverse inequalities, with no probabilistic approximation.

For the lower-prime box the integer length sum is $8525745104$. Its prime debit is therefore at least
$$
 (25/2)\,3(8525745104)/10000^3=.3197154414.
$$
If its actual total debit exceeds one, scale the whole perturbation by its reciprocal to yield zero prime mass while preserving positivity; otherwise keep it unchanged. In either case there is a nonnegative model with normalized prime mass at most **.6802845586**.

## Upper prime mass

Use atoms on $[.129,.402]$, density $t=53/5$, opposite Möbius sign, and the same forbidden set. Before restrictions the exact Bernstein maximum for rank-two relative debit is $2t(44192709000)/10^{12}<1$, and rank-four debit is at most $24t/4^4=.99375<1$. Restricting atom tuples decreases both negative densities. The pair-coordinate length sum is $9199356864$, giving prime uplift at least
$$
 (53/5)\,3(9199356864)/10000^3=.2925395482752.
$$
Thus a second nonnegative model preserving all the enlarged observations has normalized prime mass at least **1.2925395482752**.

Together the examples show that the newly expanded data still fail to determine the normalized prime mass. The earlier wider quantitative interval is not claimed for these more extensive observations. Neither interval, being bounded on its constructed lower side above zero, rules out a strictly positive lower bound from all the available arithmetic information.
