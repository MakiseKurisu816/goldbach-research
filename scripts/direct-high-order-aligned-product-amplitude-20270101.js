const S=10n**24n,n=1000n;const ceil=(a,b)=>(a+b-1n)/b;
function sqrtFloor(x){if(x<0n)throw Error("negative");if(x===0n)return 0n;let h=1n<<BigInt((x.toString(2).length+1)>>1);while(true){let k=(h+x/h)>>1n;if(k>=h)return h;h=k}}
const sqrtUp=x=>{const t=sqrtFloor(x);return t*t===x?t:t+1n};
for(const [dn,dd,cap] of [[27n,200n,1171373n],[81n,800n,1096687n]]){
 const kUp=(tn,td)=>dd*tn<=2n*dn*td?S:ceil(3n*S,4n)+ceil(dn*td*S,4n*(dd*tn-dn*td));
 let O=0n,T=0n,I=0n;
 for(let i=0n;i<n;i++){let tn=i,td=2n*n,zn=2n*n-i-1n,zd=td;
  let lambdaN=dn*zd,lambdaD=dd*zn-lambdaN;
  let Fo=sqrtUp(ceil(dd*zn*S*S,lambdaD)),Ft=sqrtUp(ceil((dd*zn+lambdaN)*S*S,lambdaD)),k=kUp(tn,td);
  O+=ceil(k*Fo,S);T+=ceil(k*Ft,S);I+=ceil(k*kUp(zn,zd),S);
 }
 O=ceil(O,n);T=ceil(T,n);I=ceil(I,n);
 let Uo=ceil(O*O,S),Ut=ceil(T*T,S),P=ceil(dd*S,dd-dn);if(Uo>Ut||Ut>4n*P)throw Error("monotonicity");
 let cost=ceil(P+sqrtUp(P*Uo),2n)+ceil(Ut-Uo,8n);
 if(cost*1000000n>=cap*S)throw Error("cost");
 console.log({d:dn+"/"+dd,odd_norm:O.toString(),total_norm:T.toString(),individual:I.toString(),odd_square:Uo.toString(),all_square:Ut.toString(),cost:cost.toString()});
}