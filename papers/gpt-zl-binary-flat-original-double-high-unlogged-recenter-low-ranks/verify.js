// Exact rational replay, node verify.js
const E=100000n,a=15733n,d=25n,Q=10n**24n,ce=(n,q)=>(n+q-1n)/q;
const N1=ce(5n*Q*a**4n,2n*E**3n*(E/2n-a));
const N2=ce(20n*Q*(216n*d**4n+9n*d*a**3n),4n*E**2n*(E/2n-a-d)*(E/2n-d));
const N3=ce(Q*(20n*d**4n*E**2n+48n*d**6n),a**3n*E**3n);
const R2=ce(5n*Q*d**4n,E**2n*(E**2n/4n-d*d));
const K=ce(2n*Q*1000000n,499650n)-Q;
console.log([N1,N2,N3,R2,K,ce((N1+N2+N3)*K,Q),ce(R2*K,Q)].map(String));
