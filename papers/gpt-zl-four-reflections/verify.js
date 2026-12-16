// Four reflected prime responses on a fixed even line. GPT and ZL.
// Directed estimates for §9.2 (first two blocks) and §9.3.
{
const M=10000n,R=10n**16n, up=(a,b)=>(a+b-1n)/b;
function low(a,b){
 // log(a/b), a>b
 const x=a-b, y=a+b;
 return 2n*R*x*(15n*y**4n+5n*x*x*y*y+3n*x**4n)/(15n*y**5n)
}
function j(){
 let A=1351n,T=4530n,S=0n;
 for(let i=2n*A;i<T;++i){
   let b=i+1n,a=b-2n*A,
   top=up(2n*R*a*(3n*b*b-2n*a*a),3n*b*(b*b-a*a));
   S+=up(2n*M*(T-i)*top,10n*(T-4000n)*i*(4999n-b))
 }
 return S
}
function tag(A,h,D,H,c){
 let S=0n;
 for(let i=A;i<h;++i){
   let L=2n*M*low(D-i-1n-A,A)/(D-i),U=0n;
   for(let j=A;j<H;++j){
      let E=(j<c?D:4999n);
      U+=up(2n*M*R*(H-j),j*(E-i-j-2n)*(4n*H-M+i))
   }
   S+=L/(i+1n)-up(U,i)
 }
 return S
}
console.log(j(), tag(1730n,1850n,5820n,2200n,1980n), 2n*M*low(5550n-1351n,1351n)/5550n)

}

{
const M=100000n, R=10n**16n, up=(a,b)=>(a+b-1n)/b;
function low(a,b){
 if(!(b>0n && a>=b && a<=3n*b))throw 1;
 let x=a-b,y=a+b,S=0n;
 for(let t=1n;t<=61n;t+=2n)S+=2n*R*x**t/(t*y**t);
 return S
}
function tag(A,h,H,D){
 let S=0n;
 for(let i=A;i<h;++i){
   let w=D-i-1n;
   let L=2n*M*low(w-A,A)/(D-i);
   let U=up(2n*M*(H*(low(H,A)+32n)-(w-H)*low(w-A,w-H)),w*(4n*H-M+i));
   S+=L/(i+1n)-up(U,i)
 }
 return S
}
const table=[[13510,15000,27000,55560],[17300,17600,23500,55560],[17300,17800,23200,55750],[17300,17900,23100,56000],[17300,18100,22800,56500],[17300,18300,22500,57000],[17300,18400,22300,57500],[17300,18500,22200,58000],[17300,18600,22100,58500]];
console.log(table.map(t=>String(tag(...t.map(BigInt)))))
}

{
const M=100000n, R=10n**15n, up=(a,b)=>(a+b-1n)/b;
function root(n){let a=0n,b=n+1n;while(b-a>1n){let m=(a+b)/2n;
 if(m*m<n)a=m;else b=m}return b}
for(let A of [231643n]){
const k0=34197n*R/10000n,H=998n*A; // H / 1e8 = xi*C_A
let S=up(k0*364641000n,H),Q=up(k0*k0*(715554000n+2n*364641000n-H),R*H);
let Qg=k0*k0*k0*10n**8n/(R*R*H),Sg=k0*10n**8n/H;
let h=up(R*123667n,A)-R/8n,low=7n*R/8n;
let W=root(low*(up((low-h)*1000n,150n)+up(h*1000n,22n)));
let Wlow=W;
const D=[55560n,55750n,56000n,56500n,57000n,57500n,58000n,58500n];
const C=[66n,177n,397n,959n,1656n,2358n,3198n,4093n].map(c=>root(up(M*R*R,c)));
for(let j=41490n;j<49000n;++j){
 let d=j<44430n?8n*(99990n-j-1n):178100n+6n*j;
 let k=up(16n*M*R,d),c=(j<47000n?34197n:34321n)*R/10000n;if(c>k)c=k;
 let m=up(M*100000n*R,j*(M-j)*A)
 if(k>k0){S+=up((k-k0)*c*m,R**2n);Q+=up((k*k-k0*k0)*c*c*m,R**4n)}
 if(j>=41780n){
    let l=7;while(8n*D[l]>d)l--;W+=up(C[l]*m,R)
 }
}
let MN=291125000n*R/231241590n
console.log([A,S,Q,Sg,Qg,Wlow,W,R**3n/(W*W),MN**3n/(W*W)].map(String));
}
}
