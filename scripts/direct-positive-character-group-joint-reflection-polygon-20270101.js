const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);let g=gcd(a,b)*(b<0n?-1n:1n);return[a/g,b/g]};
const add=(x,y)=>Q(x[0]*y[1]+x[1]*y[0],x[1]*y[1]),neg=x=>Q(-x[0],x[1]),sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]),sq=x=>mul(x,x);
const avg=(x,y)=>div(add(x,y),Q(2)),zero=Q(0);
const ceil=(a,b)=>(a+b-1n)/b,S=10n**30n;
for(const [sn,sd,fn,fd,bcap,cnum,cden,knum,kden,limit] of [[1n,3n,3n,1n,2611151n,-15n,100n,287n,100n,1460785n],[3n,8n,8n,3n,2499653n,-3n,10n,293n,100n,1328765n]]){
  // B=1/(2s)+4-2((2+b)2s-2) log(2s/(2s-t1)).
  let a=2n*sn*(4n*sn**2n+sd**2n), b=a-4n*sn**2n*sd, logLower=0n;
  for(let j=0n;j<12n;j++)logLower+=2n*S*(a-b)**(2n*j+1n)/((a+b)**(2n*j+1n)*(2n*j+1n));
  let yn=2n*(4n*sn**2n+sd**2n)-4n*sn*sd, yd=sn*sd;
  let B_hi=4n*S+ceil(sd*S,2n*sn)-yn*logLower/yd;
  if(B_hi*1000000n>bcap*S)throw Error("B upper fails");
  let F=Q(fn,fd),B=Q(bcap,1000000),c=Q(cnum,cden),k=Q(knum,kden),d=div(Q(1),mul(Q(8),add(Q(1),c))),e=div(Q(1),mul(Q(8),sub(k,Q(1))));
  let V=[[zero,zero],[F,zero],[F,sub(B,div(F,Q(2)))],[zero,B]];
  const H=(v,w)=>add(mul(d,sq(avg(add(v[1],mul(c,v[0])),add(w[1],mul(c,w[0]))))),mul(e,sq(div(sub(sub(v[1],mul(k,v[0])),sub(w[1],mul(k,w[0]))),Q(2)))));
  let beta=mul(d,B),alpha=div(sub(H(V[1],V[3]),mul(beta,div(B,Q(2)))),div(F,Q(2)));
  let margins=[];
  for(let i=0;i<4;i++)for(let j=i;j<4;j++){let m=sub(add(mul(alpha,avg(V[i][0],V[j][0])),mul(beta,avg(V[i][1],V[j][1]))),H(V[i],V[j]));if(m[0]<0n)throw Error("vertex fails");margins.push(m[0].toString());}
  let debit=sub(add(alpha,beta),mul(d,sq(add(Q(1),c))));if(debit[0]*1000000n>=limit*debit[1])throw Error("debit fails");
  console.log({B_hi:String(B_hi),alpha:alpha.map(String),beta:beta.map(String),debit:debit.map(String),margins,limit:String(limit)});
}