"use strict";
const S=10n**24n,NC=1000n;
const cd=(n,d)=>(n+d-1n)/d;
function sqrt(n){let l=0n,h=1n;while(h*h<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m*m>=n)h=m;else l=m}return n===0n?0n:h}
function expHi(n,d){if(n<0n)throw Error("negative exponent");let z=S,p=1n,q=1n;for(let k=1n;k<=30n;k++){p*=n;q*=d*k;z+=S*p/q}return cd(S*S,z)}
function cap(tn,td,theta,K){return [2n*K*tn*1000n,K*tn*1000n-theta*td]}
function hull(ps){
  let p=ps[0],q=ps[1]||1n,m=p*q,pts=[];
  function B(k){
    if(ps.length===1) return k*(p-k);
    let a=k/p,r=k%p,b=k/q,s=k%q;
    let rows=(p-r)*a*a+r*(a+1n)**2n,cols=(q-s)*b*b+s*(b+1n)**2n;
    return k*m-p*rows-q*cols+k*k;
  }
  for(let k=0n;k<=m;k++){
    let v=B(k);while(pts.length>=2){let [a,x]=pts[pts.length-2],[b,y]=pts[pts.length-1];if((y-x)*(k-b)>(v-y)*(b-a))break;pts.pop()}
    pts.push([k,v])
  }return [m,pts]
}
function energy(Fn,Fd,h){
 let [m,pts]=h,x=m*Fd;
 for(let i=1;i<pts.length;i++){
   let [a,A]=pts[i-1],[b,B]=pts[i];if(x<=b*Fn){
      let n=Fn*(A*(b*Fn-x)+B*(x-a*Fn)),d=m*m*(b-a)*Fd*Fd;
      return [n,d]
   }
 }throw Error("mean outside hull")
}
function rec(ps,ks,theta,mode,T,K,conj){
 let tt=theta+1n,h=hull(ps);
 let [f,fd]=cap(1n,1n,tt,K),[en,ed]=energy(f,fd,h),P=sqrt(cd(en*S*S,ed)),I=0n;
 for(let i=0n;i<NC;i++){let [fn,den]=cap(2n*NC-i-1n,2n*NC,tt,K),[a,b]=energy(fn,den,h);I+=sqrt(cd(a*S*S,b))}
 I=cd(I,NC);
 let tau=S;for(let j=0;j<ps.length;j++){let p=ps[j],k=ks[j],pk=p**k,phi=pk-pk/p;tau=cd(tau*sqrt(cd(pk*S*S,phi*phi)),S)}
 let cn=125000n-64n*T*T,cs=125000n;
 let E1=cd(expHi(44n*(100000n-486n*theta),10000n*theta)*cs,cn);
 let E2n=expHi(44n*(200000n-(mode===1?972n:486n)*theta),10000n*theta)*cs,E2d=cn;
 if(mode===1){if(T!==5n)throw Error('triangular constant only .5');E2n*=248n;E2d*=1000n}
 let E2=cd(E2n,E2d),root=sqrt(E2*S);
 let factor=S;if(conj===1n){let z=cd(I*sqrt(cd(S*S,2n)),S);if(z<factor)factor=z}else if(conj===2n)factor=S/2n;
 let Pslot=cd(P*root,2n*S),Uslot=cd(cd(tau*E1,S)*factor,2n*S),Ualt=cd(I*root,2n*S);
 if(Ualt<Uslot)Uslot=Ualt;
 let v=Pslot+Uslot;
 return [ps.join(","),ks.join(","),theta,mode,T,K,conj,tau,P,I,factor,E1,E2,Pslot,Uslot,v,cd(v,10n**18n)].map(String)
}
const cases=[[[2n,3n],[6n,4n],135n,1,5n,4n,2n],[[2n,3n],[6n,4n],134n,1,5n,3n,1n],[[2n],[6n],126n,1,5n,4n,2n],[[3n],[4n],130n,1,5n,4n,2n],[[101n],[2n],133n,1,5n,4n,2n]];const out=cases.map(c=>rec(...c));
if(JSON.stringify(out)!==JSON.stringify([["2,3","6,4","135","1","5","4","2","41666666666666666666667","963468530726915491550523","971865056388655609993778","500000000000000000000000","330226454724892304079803","26698112058253790068868","78713244527676367669855","3439858903384294834165","82153103431060662504020","82154"],["2,3","6,4","134","1","5","3","1","41666666666666666666667","970432026140163620616198","981847950147976998702007","694271343643745793652367","322291306538704549211789","25430447914168617162101","77377043152931042903276","4661617050735932537011","82038660203666975440287","82039"],["2","6","126","1","5","4","2","250000000000000000000000","1016263311350156550109091","1022803378716736485722241","500000000000000000000000","261641281949305590638755","16759820548541364496938","65782584704743143419011","16352580121831599414923","82135164826574742833934","82136"],["3","4","130","1","5","4","2","166666666666666666666667","974731498146356542639228","987757870570363090381134","500000000000000000000000","291320058511060303339124","20777706369807450879804","70251209692457831124767","12138335771294179305797","82389545463752010430564","82390"],["101","2","133","1","5","4","2","10000000000000000000000","1034048954286409324719217","1047600856721895561584212","500000000000000000000000","314431808691843548827892","24205261299731780690611","80438875687476274852664","786079521729608872070","81224955209205883724734","81225"]]))throw Error('receipt mismatch');for(const r of out)console.log(r.join('\t'));
