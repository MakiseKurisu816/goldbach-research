// Integer-only outward bounds, scale 10^-24. log y < t checked by positive exponential prefix > y.
const Z=10n**24n,up=(n,d)=>(n+d-1n)/d;
function cert(D,k,l) { // delta=1/D, u=3/(2D), log((1/2+delta)/u)<k/l
 // e^(k/l)> (D+2)/3.
 let sum=1n,den=1n,pow=1n; for(let j=1n;j<=64n;j++){pow*=k;sum=sum*l*j+pow;den*=l*j;}
 if(3n*sum<=(D+2n)*den) throw Error('log');
 // J= (3/(4D))/(1/4 -1/D²)=3D/(D²−4)
 const Jn=3n*D,Jd=D*D-4n;
 // u/((s0-u)(1-u-s1)) = 6D/((D−5)(D−2))
 const sn=6n*D,sd=(D-5n)*(D-2n);
 const Bn=Jn*k*k*sd+sn*(k+l)*Jd*l, Bd=Jd*l*l*sd;
 const K=3391366285n;
 return up(Z*K*Bn,1000000000n*Bd);
}
for(const[d,n,k] of [[1000n,5812n,1000n],[1000000n,12717n,1000n],[1000000000n,19625n,1000n]])console.log(d.toString(),cert(d,n,k).toString());