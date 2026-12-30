const Q=10n**30n,T=100000n;
function ceil(x,d){return (x+d-1n)/d;}
const low=3470451949765296265504977164801n,up=8093354927222295538109283480777n;
const N=17n*T**11n;
let p=0n,m=0n,neg=0,guar=0;
for(let i=0n;i<T/2n;i++){
 const a=i,b=i+1n,y=T-2n*a,v=T-2n*b;
 const zs=y**8n*(17n*T**3n+10192n*(2n*b)**3n);
 const ps=N>zs?N-zs:0n,ns=zs>N?zs-N:0n;
 if(ps>0n){p+=Q*(2n*a*v*v)*ps/(T**3n*(T-a)*N);guar++;}
 if(ns>0n){m+=ceil(Q*(2n*b*y*y)*ns,T**3n*(T-b)*N);neg++;}
}
const val=(low*p-up*m)/Q;
if(p!==25236729142076635454744603693n||m!==169792355108710527910426026n||val!==86208666062994771932646435724n||guar!==45885||neg!==4115)throw Error('rank-two receipt');
console.log(JSON.stringify([String(p),String(m),String(val),guar,neg]));