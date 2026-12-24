"use strict";
// Exact original p5 signed angular cofactor bounds for two actual physical levels.
const E=1000000, B=500000, b=48000, Q=10n**22n, eb=BigInt(E), S=20000, step=250;
const ceil=(a,b)=>(a+b-1n)/b;
const min=(a,b)=>a<b?a:b, max=(a,b)=>a>b?a:b;
const pL=(a,b)=>a*b/Q,pU=(a,b)=>ceil(a*b,Q);
function lg(l,u){
 let m=BigInt(u-l),n=BigInt(u+l),m2=m*m,n2=n*n,M=m,N=n,L=0n,U=0n;
 for(let j=0;j<12;j++){
   let dj=BigInt(2*j+1);L+=2n*Q*M/(N*dj);U+=ceil(2n*Q*M,N*dj);M*=m2;N*=n2;
 }
 U+=ceil(2n*Q*M*n2,N*25n*(n2-m2));
 return [L,U];
}
const digits=53, mask=(1n<<BigInt(4*digits))-1n;
const sum=a=>a.reduce((x,y)=>x+y,0n);
function pack(a){return BigInt("0x"+a.map(x=>x.toString(16).padStart(digits,"0")).reverse().join(""));}
function conv(a,b,n){
 if(!a.length||!b.length)return [];
 if(sum(a)*sum(b)>mask)throw Error("packed coefficient overflow");
 let z=Array(Math.min(n,a.length+b.length-1)),w=z.length*digits;
 const x=(pack(a)*pack(b)).toString(16).padStart(w,"0").slice(-w);
 for(let i=0;i<z.length;i++)z[i]=BigInt("0x"+x.slice(w-(i+1)*digits,w-i*digits));
 return z;
}
function choose(n,k){
 if(k<0||k>n)return 0n;
 let v=1n;
 for(let i=1;i<=k;i++)v=v*BigInt(n+1-i)/BigInt(i);
 return v;
}
function powers(lower=false){
 const len=B/step+13;
 if(B%step||b%step)throw Error("aligned genuine reciprocal bins");
 let P=Array.from({length:6},()=>Array(len).fill(0n));
 const table=[[[Q],[0n],[0n],[0n],[0n],[0n]]];
 for(let x=b;x<B;x+=step){
   const y=x+step,X=BigInt(x),Y=BigInt(y),[m0,m1]=lg(x,y),i=x/step+1;
   for(let k=0;k<=5;k++){
     const a=Y**BigInt(k),den=eb**BigInt(k);
     let lo=m0*a/den,hi=ceil(m1*a,den);
     for(let j=1;j<=k;j++){
       const n=choose(k,j)*Y**BigInt(k-j)*(Y**BigInt(j)-X**BigInt(j))*Q;
       const d=den*BigInt(j),v=n/d,w=ceil(n,d);
       if(j&1){lo-=w;hi-=v;}else{lo+=v;hi+=w;}
     }
     if(lo>hi)throw Error("moment interval");
     P[k][i]=max(0n,lower?lo:hi);
   }
 }
 for(const x of P)while(x.length&&x.at(-1)===0n)x.pop();
 for(let r=1;r<=10;r++){
   const T=Array.from({length:6},()=>[]);
   for(let k=0;k<=5;k++){
     const a=Array(len).fill(0n),den=BigInt(r)*Q;
     for(let u=0;u<=k;u++){
       const w=choose(k,u),z=conv(table[r-1][u],P[k-u],len);
       for(let t=0;t<z.length;t++)a[t]+=w*z[t];
     }
     T[k]=a.map(v=>lower?v/den:ceil(v,den));
     while(T[k].length&&T[k].at(-1)===0n)T[k].pop();
   }
   table[r]=T;
 }
 return table;
}
const sN=22*S, vL=Array(sN+1).fill(Q),vU=Array(sN+1).fill(Q),
  rL=Array(sN+1).fill(Q),rU=Array(sN+1).fill(Q);
const te=ceil(8n*Q,12n*BigInt(S)**3n);
function trap(a,b,k,up){
 const n=k*a+(k-1n)*b,d=2n*k*(k-1n);
 return up?ceil(n,d):n/d;
}
for(let i=S+1;i<=sN;i++){
 const k=BigInt(i),j=k-BigInt(S);
 rL[i]=max(0n,rL[i-1]-trap(rU[i-1-S],rU[i-S],k,true)-te);
 rU[i]=rU[i-1]-max(0n,trap(rL[i-1-S],rL[i-S],k,false)-te);
 if(i>2*S){
   vL[i]=vL[i-1]+max(0n,trap(vL[i-1-S],vL[i-S],j,false)-te);
   vU[i]=vU[i-1]+trap(vU[i-1-S],vU[i-S],j,true)+te;
 }
}
function F(r){
 const i=Math.floor(S*r/b);if(i<2*S||i>sN)throw Error("upper sieve argument");
 return ceil(BigInt(S*E)*(vU[i]+rU[i-S]),BigInt(i*b));
}
function f(r){
 const i=Math.floor(S*r/b);if(i<2*S||i>sN)throw Error("lower sieve argument");
 return max(0n,BigInt(S*E)*(vL[i]-rU[i-S])/BigInt(i*b));
}
function p5(t,up){
 if(t<=0)return Q;
 if(t>=B)return 0n;
 const y=BigInt(E-2*t),den=2n*eb**5n,num=5n*y**3n*eb**2n-3n*y**5n;
 return up?ceil(Q*num,den):Q*num/den;
}
function moment(tab,n,i,y,up){
 let num=0n;
 for(let k=0;k<=n;k++)num+=choose(n,k)*2n**BigInt(k)*y**BigInt(n-k)*eb**BigInt(k)*(tab[k][i]??0n);
 const d=eb**BigInt(n);
 return up?ceil(num,d):num/d;
}
const L=powers(true),U=powers(false);
function run(Kmax){
 const D=Kmax-10, n=B/step+11;
 const sF=Array(n),sf=Array(n),cU=Array(n);
 for(let i=0;i<n;i++){
   const t=i*step;sF[i]=F(D-t);sf[i]=f(D-t);cU[i]=p5(t,true);
 }
 let lo=0n,hi=0n,nlo=0n,nhi=0n,absHi=0n,used=0,crossing=0,blocks=[];
 for(let r=0;r<=10;r++){
   let a=0n,c=0n,na=0n,nc=0n,count=0;
   for(let i=r;i<U[r][0].length;i++){
      const l=i-r;
      if(!U[r][0][i]||!cU[l])continue;
      let ul,uu;
      if(i*step>B){ul=0n;uu=pU(U[r][0][i],cU[l]);crossing++;}
      else{
        const y=BigInt(E-2*i*step);
        ul=max(0n,(5n*moment(L[r],3,i,y,false)-3n*moment(U[r],5,i,y,true))/2n);
        uu=ceil(5n*moment(U[r],3,i,y,true)-3n*moment(L[r],5,i,y,false),2n);
        if(uu<ul)throw Error("clipped integrated p5 direction");
      }
      a+=pL(ul,sf[i]);c+=pU(uu,sF[i]);na+=ul;nc+=uu;count++;
   }
   if(r%2===0){lo+=a;hi+=c;nlo+=na;nhi+=nc;}else{lo-=c;hi-=a;nlo-=nc;nhi-=na;}
   absHi+=c;used+=count;blocks.push(String(count));
 }
 return {Kmax,lo:String(lo),hi:String(hi),nlo:String(nlo),nhi:String(nhi),absHi:String(absHi),used,crossing,blocks};
}

// Genuine one-row Buchstab rate on each exact rank-total interval.
const omL=Array(sN-S+1),omU=Array(sN-S+1),ie=ceil(2n*Q,8n*BigInt(S)**2n);
for(let i=S;i<=sN-S;i++){
 const k=BigInt(i),n=BigInt(S*E);
 omL[i]=n*vL[i]/(k*BigInt(b));
 omU[i]=ceil(n*vU[i],k*BigInt(b));
}
function ordinary(){
 let lo=0n,hi=0n,used=0,crossing=0;
 for(let r=0;r<=10;r++)for(let i=r;i<U[r][0].length;i++){
   const l=i-r,cu=p5(l*step,true);
   if(!U[r][0][i]||!cu)continue;
   let ul,uu;
   if(i*step>B){ul=0n;uu=pU(U[r][0][i],cu);crossing++;}
   else {
     const y=BigInt(E-2*i*step);
     ul=max(0n,(5n*moment(L[r],3,i,y,false)-3n*moment(U[r],5,i,y,true))/2n);
     uu=ceil(5n*moment(U[r],3,i,y,true)-3n*moment(L[r],5,i,y,false),2n);
   }
   const n1=S*(E-i*step),n2=S*(E-l*step);
   const low=Math.floor(n1/b),high=Math.floor((n2+b-1)/b);
   // Pull the actually adjacent whole mesh cells outward. The linearly
   // interpolated ratio is monotone on each, with error from |v''|<=2.
   let bw=omL[low],tw=omU[low];
   for(let k=low+1;k<=high;k++){bw=min(bw,omL[k]);tw=max(tw,omU[k]);}
   const edge=ceil(ie*BigInt(S*E),BigInt(low*b));
   bw=max(0n,bw-edge);tw+=edge;
   if(r%2===0){lo+=pL(ul,bw);hi+=pU(uu,tw);}
   else{lo-=pU(uu,tw);hi-=pL(ul,bw);}
   used++;
 }
 return {ordinaryLower:String(lo),ordinaryUpper:String(hi),used,crossing};
}
const oq=ordinary();
if(oq.ordinaryLower!=="19855361425899264149174"||oq.ordinaryUpper!=="19855365130290205160052"||oq.used!==9441||oq.crossing!==45)throw Error("ordinary Buchstab directed receipts");
console.log(JSON.stringify(oq));
const got=[run(759350),run(998950)];
const exact=[
 ["19855354267061934132489","19855372289130821551571","322494067070589025906436"],
 ["19855360736652185671004","19855365819537283638335","322494060599590937724930"]
];
for(let i=0;i<got.length;i++){
 const z=got[i];
 if(z.used!==9441||z.crossing!==45||z.nlo!=="1697464314266456558419"||z.nhi!=="1697464314356133783455"||JSON.stringify([z.lo,z.hi,z.absHi])!==JSON.stringify(exact[i]))throw Error("directed receipts");
 console.log(JSON.stringify(z));
}
