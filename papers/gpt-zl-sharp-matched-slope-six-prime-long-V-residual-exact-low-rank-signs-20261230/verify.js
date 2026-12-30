'use strict';
const V=i=>new Map([[1<<(4*i),1n]]);
const add=(...ps)=>{const m=new Map;for(const p of ps)for(const [k,v]of p)m.set(k,(m.get(k)||0n)+v);return m;};
const sc=(p,c)=>new Map([...p].map(([k,v])=>[k,v*c]));
const neg=p=>sc(p,-1n);
const mul=(p,q)=>{const m=new Map;for(const [k,v]of p)for(const [l,w]of q)m.set(k+l,(m.get(k+l)||0n)+v*w);return m;};
const sq=p=>mul(p,p);
const [A,B,C,H]=[0,1,2,3].map(V);
const receipts=[];
for(const i of [0,1]){
  const x=i?A:add(A,B), y=i?add(A,sc(B,2n),C):add(A,B,C);
  const u=i?add(A,B):A, s=add(x,y), J=add(H,sc(s,2n));
  const z=add(J,neg(s),u), w=add(J,neg(u));
  const K=t=>sc(mul(sq(t),sq(add(J,neg(t)))),-8n);
  const pairs=[[x,y],[x,z],i?[x,w]:[y,z]];
  const P=add(...pairs.map(([a,b])=>sc(add(K(add(a,b)),neg(K(a)),neg(K(b))),2n)));
  const vals=[...P.values()].filter(v=>v!==0n);
  if(vals.length!==(i?15:31)||vals.some(v=>v<=0n))throw Error('bad polynomial');
  const sum=vals.reduce((a,b)=>a+b,0n), min=vals.reduce((a,b)=>a<b?a:b);
  if(min!==32n)throw Error('min');
  receipts.push([vals.length,sum.toString(),min.toString()]);
}
const scale=1000n,K=t=>-2n*t*t*(scale-2n*t)**2n;
const x=[239n,246n,252n,263n];let pos=0n,pairs=0;
for(let i=0;i<x.length;i++)for(let j=i+1;j<x.length;j++){
  const s=x[i]+x[j];if(2n*s===scale)throw Error('not strict');
  if(2n*s<scale){pairs++;pos+=2n*(K(s)-K(x[i])-K(x[j]));}
}
const neg3=2n*[310n,330n,360n].reduce((a,x)=>a+K(x),0n);
if(pairs!==3||pos<=300000000000n||neg3>=-100000000000n)throw Error('witness');
console.log(JSON.stringify({receipts,scale:(scale**4n).toString(),positive:pos.toString(),negative:neg3.toString()}));