// Directed checks for the optimized whole-window joint bound.  Exact rationals only.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a, Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);let d=gcd(a,b)*(b<0n?-1n:1n);return [a/d,b/d]};
const plus=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),sub=(x,y)=>plus(x,[-y[0],y[1]]),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),lt=(x,y)=>x[0]*y[1]<y[0]*x[1],sq=x=>mul(x,x);
const B=Q(2531219895032600n,10n**15n),R=Q(220632015407969579828899n,10n**24n),E=Q(739738427700n,10n**13n),c=Q(11,30),x=plus(Q(1),c);
const D=div(sub(mul(B,plus(Q(1),mul(Q(2),sq(c)))),sq(x)),mul(Q(8),x));
function sufficient(e,r){return lt(mul(mul(Q(3),B),plus(sub(mul(Q(2),B),Q(1)),mul(Q(8),e))),sq(plus(mul(Q(4),r),mul(Q(2),B))))}
if(!lt(D,Q(122932227655206221n,10n**18n))||!sufficient(E,R)||!sufficient(Q(51,29),Q(1667858,1000000)))throw Error('bad');
console.log('favorable upper 1e-18 ticks',String((D[0]*10n**18n+D[1]-1n)/D[1]),'sufficient E upper 1e-13 ticks',String(E[0]*10n**13n/E[1]),'unconditional whole-window debit upper 1e-6 ticks',1667858);