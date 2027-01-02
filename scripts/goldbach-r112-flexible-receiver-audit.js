// R112 exact rational projection of flexible receiving group targets.
'use strict';
const S=1000000n,ell=1000n,smooth=500n,r=300n;
function eliminate(rows,idx){
 const pos=[],neg=[],zero=[];for(const row of rows){if(row[idx]>0n)pos.push(row);else if(row[idx]<0n)neg.push(row);else zero.push(row)}
 const out=zero.slice();for(const p of pos)for(const n of neg){const a=p[idx],b=-n[idx];out.push(p.map((x,i)=>b*x+a*n[i]))}return out
}
function cmp(a,b){let x=a[0]*b[1]-b[0]*a[1];return x<0n?-1:x>0n?1:0}
function min(a,b){return cmp(a,b)<=0?a:b}function max(a,b){return cmp(a,b)>=0?a:b}
function interval(q,A,l=100000n,v=335000n,sig=5000n){
 const [A1,A2,A3]=A;
 // Each row [coefficient u, coefficient t1, coefficient t2, RHS].
 let rows=[[0n,-1n,0n,-(A1+r)],[0n,0n,-1n,-(A2+r)],
 [0n,1n,1n,q-A3-sig-ell-smooth-r],[-1n,1n,0n,-sig-r],
 [2n,-2n,-1n,S-2n*q-r],
 [32n,-32n,96n,57n*S-64n*q-96n*sig-32n*r],
 [46n,-46n,68n,64n*S-78n*q-68n*sig-32n*r]];
 rows=eliminate(eliminate(rows,2),1);
 let lo=[l,1n],hi=[v,1n];
 for(const [a,b,c,d] of rows){if(b||c)throw Error('elim');if(!a){if(d<0n)return null;continue}
  if(a>0n)hi=min(hi,[d,a]);else lo=max(lo,[-d,-a]);
 }
 return cmp(lo,hi)<=0?[lo,hi]:null;
}
function cover(atoms,q,l=100000n,v=335000n,sig=5000n){
 let ints=[];function walk(i,A){if(i===atoms.length){let a=interval(q,A,l,v,sig);if(a)ints.push({A:A.slice(),a});return;}
 for(let j=0;j<3;j++){A[j]+=atoms[i];walk(i+1,A);A[j]-=atoms[i]}}
 walk(0,[0n,0n,0n]);ints.sort((x,y)=>cmp(x.a[0],y.a[0]));
 let union=[];for(const {a:[lo,hi]} of ints){if(union.length&&cmp(lo,union.at(-1)[1])<=0)union.at(-1)[1]=max(hi,union.at(-1)[1]);else union.push([lo,hi]);}
 return {atoms,q,intervals:ints,union,covered:union.some(([x,y])=>cmp(x,[l,1n])<=0&&cmp(y,[v,1n])>=0)}
}
const result=cover([200000n,160000n,60000n],571000n);
if(!result.covered)throw Error('adaptive full interval failed');
const other=cover([220000n,115000n,65000n],571000n);
const out=JSON.parse(JSON.stringify({example:result,other},(_,x)=> typeof x==='bigint'?x.toString():x));
if(typeof text==='function')text(out);else console.log(JSON.stringify(out,null,2));
