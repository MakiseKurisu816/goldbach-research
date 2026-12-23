const E=1000000n,S=10n**24n,a=157330n,ce=(p,q)=>(p+q-1n)/q;
const I4=19000305845763614354358n,I5p=2380421811236359275564n,I5n=9420611156471860879n;
const d6=E-6n*a;
const I6=ce(91n*S*d6**5n*E,864000n*a**5n*(E-5n*a)); // 9.1/(5!6!) times simplex reciprocal vertex upper
const Kd=499650n,Kn=2000000n,I=I4+I5p+I5n+I6;
const native=ce((Kn-Kd)*I,Kd);
const outsidep=2586588627527297082425n,outsiden=41727293642938099989018n;
const outside=ce((Kn-Kd)*(outsidep+outsiden),Kd);
console.log([I6,I,native,ce(Kn*(I-I5n),Kd),ce(Kn*outsidep,Kd),ce(Kn*outsiden,Kd),outside,native+outside].map(String).join("\n"));
