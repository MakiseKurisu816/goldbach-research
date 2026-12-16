// GPT and ZL. Node.js, no dependencies. Inputs: PC §5 and AD final cell sum.
{
const Q=10n**18n, A=11500n, B=29100n, H=100000n, M=50000n
const c=(n,d)=>(n+d-1n)/d, min=(a,b)=>a<b?a:b, max=(a,b)=>a>b?a:b
function ln(n,d,up=false){
 let x=n-d,y=n+d
 if(x<0n||2n*x>y) throw 'log'
 const f=up?c:((p,q)=>p/q)
 let r=f(Q*x,y),w=0n
 for(let j=1n;j<=65n;j+=2n){w+=f(2n*r,j);r=f(r*x*x,y*y)}
 return w+(up?1n:0n)
}
let C=[0n]
for(let i=1n;i<=M;i++)C.push(C.at(-1)+c(ln(i+M,M,true),2n*M+i))
let U=0n,D=57090n,P=0n
function check(i,Y,d){
 // all arguments in 10^-5, h*3 stored at triple scale
 let l=2n*d-99994n
 let v=Y<25150n?178110n-2n*d:3n*(Y<=27300n?21305n:Y<=28000n?19180n:Y<=28500n?18250n:18050n)
 if(2n*v<9n*l||v<3n*11500n||v<min(6n*l,2n*(d-i)))throw 'prefix'
 if(3n*(d-Y)-v<3n*7045n||2n*d+v>178110n||d+Y>83300n||49000n-Y-l<8000n)throw 'HB'
}
for(let i=A;i<B;i++){
 let j=i+1n,Y=j+1n, d=min(49997n+i/2n,89059n-c(3n*j,2n))
 if(i>=21400n)d=min(min(57080n,83300n-Y),max(55500n,44520n+i/2n))
 let low=i<14185n,high=21400n<=i&&i<24990n
 if(low||high)d=D
 else if(i>=21400n)check(i,Y,d)
 if(high){
   let r=min(A,c(d-i,3n)),v=2n*r-21295n
   if(v>0n){
      let h=121010n-8n*r-j,k=d-2n*r-j
      if(h<=6300n||k<=10600n)throw "den"
      for(let m=0n,n=16n;m<n;m++){
       let e=n*21295n+(m+1n)*v;
       let Z=3n*n*(2n*m+1n)-2n*(3n*m*m+3n*m+1n)
       P+=c(Q*197n*(B-i)*H*v**3n*Z,200n*B*i*2n*r*(21295n-r)*((121010n-j)*n-4n*e)*((d-j)*n-e)*n)
      }
   }
 }
 let t=max(0n,d-i-3n*A), z=c(t*M,A)
 let v=min(i*(d-i),j*(d-j))
 let K=c(max(0n,4n*Y-H)**3n*H*Q,24n*Y**3n*(H-3n*Y))
 if(i<21400n&&K)throw 'K'
 let W=197n*(B-i)
 U+=c(2n*(Q+C[z])*W*H*(Q+K),200n*B*v*Q)

}

let pc=1677446999913002817n
let AD=53492392415652682392777n
let B0=4872795948527053631n
let K=U+P
let ADnew=((B0-K)*1000000n+AD)*998n/1000n
let Sold=(B0-K+10519016175347327n-288783405900000000n)*998n/1000n
const values=[U,P,K,pc-K,ADnew,Sold]
const wanted=[1669381676225902447n,331420100848589n,1669713096326751036n,7733903586251781n,3250062094126723366837991n,2918968825550698622n]
if(values.some((v,i)=>v!==wanted[i]))throw Error("unexpected result")
console.log(values.map(String).join(" "))
}
