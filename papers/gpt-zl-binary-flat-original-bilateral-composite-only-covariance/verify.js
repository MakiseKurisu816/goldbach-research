// Exact directional constants for the bilateral V0-only composite criterion.
const Q=10n**24n,E=1000000n;
const Lh=1848660611249558816589329n,IhU=1683348317120422326519135n;
const IstarU=-2411758161288n*10n**12n; // exact outward upper -2.411758161288
const d=Lh-IhU;
const need=(d-2n*Q-IstarU)/2n;
const ceil=(a,b)=>(a+b-1n)/b;
const eps=250n,a0=157320n;
const edge=ceil(48n*195n*Q*eps*eps,E*a0);
console.log([d,need,edge].map(String).join("\n"));
if(need<=2885n*10n**20n) throw Error("sufficient threshold not strict");
