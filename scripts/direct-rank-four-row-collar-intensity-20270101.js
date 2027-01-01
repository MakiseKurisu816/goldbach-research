
const S=10n**21n;
const ceil=(a,b)=>(a+b-1n)/b, floor=(a,b)=>a/b;
const mul=(a,b,up)=>up?ceil(a*b,S):a*b/S;
const rat=(a,b,up)=>up?ceil(a*S,b):a*S/b;
function atanhlog(a,b,up) {
  const z=rat(a-b,a+b,up), z2=mul(z,z,up);
  let p=z,v=0n;
  for(let i=0n;i<26n;i++){
    v+=up?ceil(p,2n*i+1n):p/(2n*i+1n);
    p=mul(p,z2,up);
  }
  return 2n*(v+(up?ceil(p*S,53n*(S-z2)):0n));
}
const ln2=[atanhlog(2n,1n,false),atanhlog(2n,1n,true)];
function lg(a,b,up) {
  if(a<b||b<=0n)throw Error('log ratio');
  let t=0n;while(a>=2n*b){b*=2n;t++}
  return t*ln2[+up]+atanhlog(a,b,up)
}
function bounds(A,B,H) {
 let U=0n, L=0n;
 function at(i,j){
   let d=A*i, R=B*H, num=6n*d*H+j*(R-4n*d);
   let dN=3n*d*H,dD=num;
   let tN=4n*num-3n*H*(R+2n*d),tD=2n*num;
   return {dN:dD===0n?1n:dN,dD:dD===0n?2n:dD,tN:tN>0n?tN:0n,tD:tD===0n?1n:tD,
    gap:3n*R*H-6n*d*H-2n*j*(R-4n*d)}
 }
 function phi(d,t,up){
    const a=d.dN,b=d.dD,c=t.tN,e=t.tD;
    if(a===0n || 2n*c>=e)return 0n;
    if(c*b>=a*e)return mul(rat(a,b,up),lg(e-c,c,up),up);
    return lg((e-c)*b,e*(b-a),up)+mul(rat(a,b,up),lg(b-a,a,up),up);
 }
 for(let i=0n;i<H;i++)for(let j=0n;j<H;j++){
  let ll=at(i,j),lh=at(i,j+1n),hl=at(i+1n,j),hh=at(i+1n,j+1n);
  const d0=A*i,d1=A*(i+1n),R=B*H;
  let gu=lh.gap<hh.gap?lh.gap:hh.gap;
  let gl=ll.gap>hl.gap?ll.gap:hl.gap;
  // integrand factor 4 U/(a·gap)=16 R H (R−4d)/( (R−2d)·gap_num)
  const fu=rat(16n*R*H*(R-4n*d0),(R-2n*d1)*gu,true),
        fl=rat(16n*R*H*(R-4n*d1),(R-2n*d0)*gl,false);
  const up=mul(fu,phi(hl,ll,true),true),dn=mul(fl,phi(lh,hh,false),false);
  U+=ceil(up*A,B*H*H); L+=dn*A/(B*H*H);
 }
 return {lo:L.toString(),hi:U.toString(),scale:S.toString()}
}

for (const [a,b,h] of [[1n,100n,200n],[1n,50n,200n],[1n,20n,200n],[1n,10n,200n],[1n,4n,300n]]) console.log(bounds(a,b,h));
