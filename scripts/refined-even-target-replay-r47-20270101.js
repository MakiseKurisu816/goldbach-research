'use strict';
// Inputs code24,code6,edgecode,pricecode (source text). Returns complete target-refined atlas exact intervals.
const a=new Function('KSET',code24)([2,4]),b=new Function('KSET',code6)([6]),I=new Function(edgecode)();
if(I.length!==2498||I.at(-1).join('/')!=='2499/226701933516541106834865/226864424200867890888457')throw Error('I edge receipt');
const sum=(x,y)=>x.map((r,i)=>{let z=y[i];if(r[0]!==z[0]||r[1]!==z[1])throw Error('tick alignment');return [r[0],r[1],r[2]+z[2],String(BigInt(r[3])+BigInt(z[3])),String(BigInt(r[4])+BigInt(z[4]))];});
let res={N:sum(a.N,b.N),X:sum(a.X,b.X)},r=new Function('res','I',pricecode)(res,I);
if(r.N.slice(0,2).join('/')!=='-25458876331713247063983/-24480018691095420608212'||r.X.slice(0,2).join('/')!=='-14251313751032519035131/-13236903912116378350151'||r.ALL.slice(0,2).join('/')!=='-39365261213359656513983/-38061851472597908382275')throw Error('R47 target combined replay');
const R46=[6685421356523469632995n,7891305226178779156756n];
let final=[String(R46[0]+BigInt(r.ALL[0])),String(R46[1]+BigInt(r.ALL[1]))],macroOnly=[String(R46[0]+BigInt(r.N[0])),String(R46[1]+BigInt(r.N[1]))];
if(final.join('/')!=='-32679839856836186880988/-30170546246419129225519'||macroOnly.join('/')!=='-18773454975189777430988/-16588713464916641451456')throw Error('enlarged net receipt');
return {r,final,macroOnly};