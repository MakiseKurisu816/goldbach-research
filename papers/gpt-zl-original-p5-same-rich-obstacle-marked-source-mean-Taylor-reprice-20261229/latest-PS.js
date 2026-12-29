"use strict";
const S=10n**30n,L=10n**6n,up=(a,b)=>(a+b-1n)/b;
function tt(s){const [p,t=""]=s.split(".");return BigInt(p.padStart(1,"0")+t.padEnd(30,"0"))}
const q=4822512441599795972135100n*L, el=168601922305233987451873n,eh=15958142921829715385454n,E=el+eh,def=up(3391366285n*E*L,10n**9n), lam=174101n;
const psL=tt("1.9002512744844835050118956"),psU=tt("2.0696616063218637419693385"),vP=tt(".005211268700096899564938");
const h=tt("6.097565650548328575036830"),j=tt("2.153185637784584666474597"),vZ=up(13524n*tt(".001301840794428403588543"),1000n);
const z=q+def-lam*psL/L+up(lam*vP,L),cen=q+def+up((L-lam)*psU,L)+up(lam*vP,L),d=cen-h-j+vZ;
const m={E:String(E),def:String(def),PZ:String(z),D:String(d),prime:String(cen),gainPZ:String(tt("5.118796735526014589382818969871")-z),gainD:String(d+tt("1.073009607399425919392683690028"))};
const exact={"E":"184560065227063702837327","def":"625910782768464711349769627321","PZ":"5118494864321193191089948862204","D":"-1074483230969226314955211872129","prime":"7158661962459837196424759595871","gainPZ":"301871204821398292870107667","gainD":"-1473623569800395562528182101"};if(JSON.stringify(m)!==JSON.stringify(exact))throw Error("same-vector latest independent original PS application");console.log(JSON.stringify(m));
