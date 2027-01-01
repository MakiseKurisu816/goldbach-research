// Exact directed proof certificate: positive selected-source prime output via hard-.147 T3/triple bank.
const assert=require('node:assert/strict');
const H=1000,lo=147,S=10n**15n,N=10n**18n;
const fac=[1n,1n,2n,6n,24n,120n,720n],
eul={3:[1n,1n],4:[1n,4n,1n],5:[1n,11n,11n,1n],6:[1n,26n,66n,26n,1n]};
const whi=Array.from({length:H+1},(_,i)=>i<lo?0n:(S+BigInt(i)-1n)/BigInt(i));
const wlo=Array.from({length:H+1},(_,i)=>i<lo?0n:S/BigInt(i+1));
let cvHi=[Array(H+1).fill(0n)],cvLo=[Array(H+1).fill(0n)];cvHi[0][0]=cvLo[0][0]=1n;
for(let r=1;r<=3;r++){
 let hi=Array(H+1).fill(0n),ll=hi.slice();
 for(let j=0;j<=H;j++){if(!cvHi[r-1][j])continue;
  for(let i=lo;i+j<=H;i++){hi[i+j]+=cvHi[r-1][j]*whi[i];ll[i+j]+=cvLo[r-1][j]*wlo[i];}}
 cvHi.push(hi);cvLo.push(ll);
}
// Selected triple occurrence count on the unordered K-factor carrier.
// All cells which can touch selected total <=599.2 are included in the upper.
let vals=[];
for(let K=4;K<=6;K++){
 let raw=0n;
 for(let d=1;d<K;d++)for(let a=3*lo;a<=599;a++){
  let b=H-d-a;if(b>=0)raw+=cvHi[3][a]*cvHi[K-3][b]*eul[K][d-1];
 }
 let den=fac[3]*fac[K-3]*fac[K-1]*S**BigInt(K);
 vals.push((N*BigInt(H)*raw+den-1n)/den);
}
assert.deepEqual(vals,[41873257255521258n,29014348410672065n,258762091517673n]);
const B3=vals.reduce((a,b)=>a+b,0n);assert.equal(B3,71146367757710996n);
// Distinct complete rank-3 regions whose unique largest literal prime
// is in a genuine calibrated full-profile band.
let gl=0n;
for(let d=1;d<3;d++)
 for(let q of [...Array.from({length:30},(_,i)=>503+i),...Array.from({length:10},(_,i)=>487+i)]){
  let s=H-d-q;gl+=wlo[q]*cvLo[2][s]*eul[3][d-1];
 }
let den=2n*2n*S**3n;
const H3lower=N*BigInt(H)*gl/den;
assert.equal(H3lower,134188860164480912n);
// Rank-5 collar: .198<=each atom<=.207.
// T3 partition region one singleton x in [.198,.207], two groups y,z in [.396,.414].
// log(267/147)=log(89/49)<3/5, from positive exponential series through degree 4.
assert.ok(18214n*49n>10000n*89n); // exp(.6)>1+.6+.18+.036+.0054=1.8214
// Integral <= (.009)(.018)*(1/.198)*(1.6/.396)^2 < .0135.
const tnum=9n*18n*1000n*1600n*1600n, tden=1000n*1000n*198n*396n*396n;
assert.ok(tnum*10000n<135n*tden);
// T3 collar test >= 30 H5_collar; multiply H5 by 11 in the final inequality.
const collarCost=4950000000000000n; // 11*(.0135/30)=.00495
// Prior exact rank principal intervals (verify_direct_prime_highrank_principal_20270101.js).
const I3hi=908646155568964837n,I5lo=5888290462537134n,I6lo=12476498449442n;
const lower=N-I3hi+11n*I5lo+60n*I6lo+H3lower-(11n*B3+2n)/3n-collarCost;
assert.equal(lower,25242474478784083n);assert.ok(lower>25n*N/1000n);
console.log(JSON.stringify({B3_each:vals.map(String),B3:String(B3),H3lower:String(H3lower),collarCost:String(collarCost),lower:String(lower),scale:String(N)}));
