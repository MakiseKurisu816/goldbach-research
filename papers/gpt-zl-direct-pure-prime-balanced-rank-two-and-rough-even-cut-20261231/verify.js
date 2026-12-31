// ES2020. Upper bounds in units of 10^-24; all divisions rounded outwards.
const Z=10n**24n, up=(n,d)=>(n+d-1n)/d, A=3n,B=4000n,x=499n,y=1000n,F=362880n;
const J=up(Z*A*y*y,B*x*(y-x)), R2=up(Z*A*y*y*2391366285n,B*x*(y-x)*1000000000n);
const n=95n*499n*F+8n*1000n,d=16n*499n*F;
const even=up(Z*A*(3n*n*n*16n**2n+95n**2n*d*d),B*d*d*16n**2n);
console.log('J2',J.toString(),'rank2 upper',R2.toString(),'whole even rough upper',even.toString());
if(J!==3000012000048000192001n||R2!==7174127551510206040825n||even!==105761792527283990441395n)throw Error('certificate');