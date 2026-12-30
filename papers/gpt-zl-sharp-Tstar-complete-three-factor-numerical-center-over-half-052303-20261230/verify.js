// Complete three-factor wall director at exponent ticks 10^-5.
const D=100000n,E=[11400n,18100n,22800n],R=1n,eps=2n;
const rows=[[190n,6730n,[3,2,3]],[11410n,18120n,[1,2,3]],
[18120n,23000n,[3,1,2]],[23000n,29520n,[3,2,1]],
[29520n,34400n,[1,1,2]],[34400n,40920n,[1,2,1]],
[40920n,44280n,[2,1,1]]];
const chk=(v,m)=>{if(!v)throw Error(m)};
let out=[];
for(const [lo,hi,l] of rows){
 const q=[0n,0n,0n];l.forEach((j,i)=>q[j-1]+=E[i]+R);
 const [a,b,c]=q;
 chk(a+b+c===52303n,'all true modulus factors');
 const s=[lo-a-eps,D-8n*eps-2n*hi-b-2n*c,
  32n*(2n*D-15n*eps-hi-a-5n*b-2n*c)-7n*D,
  32n*(2n*D-15n*eps-hi-a-5n*b-2n*c)-14n*(hi+c-b)];
 chk(s.every(x=>x>0n),'strict primary walls');out.push(s.map(String));
}
for(let i=2;i<rows.length;i++)chk(rows[i-1][1]===rows[i][0],'same-source interval cover');
chk(2n*6725n>11415n&&2n*11415n<44275n,'two real gap slots admit one group');
chk(3n*44275n>D&&44275n>20001n,'at most two large genuine free/density slots');
chk(11415n+10n*200n<13420n,'entire short and gap product');
const margin=2n*D-(2n*13420n+3n*52303n);
chk(margin===16251n,'actual raw complete one/two-free summed reserve');
chk(JSON.stringify(out)==='[["188","19","398592","778958"],["7","41","398944","779464"],["17","8381","5984","543584"],["197","41","398944","779464"],["16","8383","6016","543630"],["196","43","398976","779510"],["16","23","1149056","1388750"]]','all exact receipts');
console.log({out,margin:String(margin)});