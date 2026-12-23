// Exact directed arithmetic.
const Q=10n**24n,E=1000000n,r0=35000n,r1=43000n,wlo=109800n,whi=96600n,b0=500100n,b1=500400n,a=157330n;
const area=(r1-r0)*(r0+r1)/5n-(wlo-whi)*(r1-r0);
const Kmin=b0-r1-(whi-3n*r1/5n),Kmax=b1-wlo,xspan=Kmin/2n-a,wmax=whi-3n*r0/5n;
const vol=area*(b1-b0)*xspan;
const J=Q*vol/((r1*wmax)*(Kmax/2n)**2n),W=128n*Q*vol/E**4n;
const Jl=J*543200n,Wl=W*543200n;
if(Jl!==903884811082808738624000n||Wl!==14345569566720000000000n)throw Error("mismatch");
console.log([area,Kmin,Kmax,xspan,wmax,vol,J,W,Jl,Wl].map(String));
