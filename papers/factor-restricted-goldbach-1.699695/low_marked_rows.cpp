#include <bits/stdc++.h>
using namespace std;
using ll=long long;using i128=__int128_t;
constexpr ll D=1838400000LL, T=10000000000000LL, M=10000000000000000LL, J=400000, Jtop=10*J, a=100*(D/1149);
ll edge[]={a,D*105/1000,D*1195/10000,D*1345/10000,D*14275/100000,D*15175/100000,D*16675/100000,D*18375/100000,25*D/128,D*19825/100000,D*2015/10000,D*21975/100000,D*22975/100000,D*24125/100000,D*25575/100000,D*26275/100000,D*2945/10000};
ll H[2][6][800],F[Jtop+1],f[Jtop+1];
inline ll up(i128 n,ll d){assert(n>=0&&d>0);return (n+d-1)/d;}
inline ll mulup(ll x,ll y,ll d){return up((i128)x*y,d);}
inline ll mullo(ll x,ll y,ll d){return (i128)x*y/d;}
void pre(){
 for(int z=0;z<2;z++)for(int x=0;x<6;x++)for(ll &v:H[z][x])cin>>v;
 vector<ll>A(Jtop+1,T),B(Jtop+1,0),b(Jtop+1,0),c(Jtop+1,T);
 for(int k=2*J;k<Jtop;k++){
  B[k+1]=B[k]+up(A[k+1-J],k-J);
  b[k+1]=b[k]+c[k-J]/(k+1-J);
  if(k>=3*J){
   A[k+1]=A[k]+up(B[k+1-J],k-J);
   c[k+1]=c[k]+b[k-J]/(k+1-J);
  }
 }
 for(int k=1;k<=Jtop;k++){F[k]=mulup(A[k],J,k);f[k]=mullo(b[k],J,k);}
}
struct Box{ll l,u;ll x(int m)const{return m?u:l;}};
inline ll cap(int b,ll t,ll u,ll v){
 if(!b)return D/2;
 ll y=((b&1)?t:0)+((b&2)?u:0)+((b&4)?v:0);
 return min({(D+y)/2,(121*D/64-3*y)/2,105*D/128-y,(32*D-34*y)/39});
}
struct Choice{int mask; ll rlo,rhi;};
inline Choice best_mask(Box x,Box y,Box z){
 // in descending cell order; on ties these tests cover both permutations
 ll t=x.u,u=y.u,v=z.u;
 ll M=t+u+v,m=x.l+y.l+z.l;
 assert(t>=u&&u>=v&&M<D/2);
 ll high=D/2;int mask=0;
 for(int b=1;b<(v?8:4);b++){
  ll sel=((b&1)?t:0)+((b&2)?u:0)+((b&4)?v:0);
  if(100*sel>=27*D)continue;
  ll lo=min(cap(b,x.l,y.l,z.l),cap(b,t,u,v));
  if(lo<=high)continue;
  if(max({2*t,t+2*u,t+u+2*v})>=lo)continue;
  if(!(b&1)){if(sel+2*t>=lo)continue;sel+=t;}
  if(!(b&2)){if(sel+2*u>=lo)continue;sel+=u;}
  if(!(b&4)&&sel+2*v>=lo)continue;
  mask=b;high=lo;
 }
 return {mask,cap(mask,t,u,v)-M,cap(mask,x.l,y.l,z.l)-m+1};
}
inline ll corr(bool pos,Choice W,ll mhi,ll clo,ll chi){
 // H(2+) for the upper if s<2, using reduced cutoff
 ll rlo=W.rlo,rhi=W.rhi;
 if(!W.mask||rhi>=5*clo)return 0;
 int b=max(200,(int)((200*rlo-1)/chi-200)),e=max(200,(int)(200*rhi/clo-200));
 ll tier[]={0,23500001,26500001,31000001,35000001,40000001};
 int i=5;while((D-mhi)*10000000LL<rhi*tier[i])--i;
 ll d=H[pos][i][e];
 for(int j=b;j<e;j++)d=min(d,H[pos][i][j]);
 return mullo(d,clo,rhi);
}
template<bool pos,bool child> inline ll rate(Box x,Box y,Box z,Choice W,ll cut){
 ll clo=child?z.l:cut, chi=child?z.u:cut;
 if(pos&&W.rlo<=2*chi)return 0;
 ll d=corr(pos,W,x.u+y.u+z.u,clo,chi);
 ll sum=0;
 constexpr int n=pos?4:8;
 for(int b=0;b<n;b++){
  ll t=x.x(b&1),u=y.x(b&2),v=z.x(b&4),w=child?v:cut;
  ll r=cap(W.mask,t,u,v)-t-u-v;
  ll j=J*r/w;assert(j>0&&j<=Jtop);
  sum+=pos?f[j]:F[j];
 }
 return pos?sum/n+d:(sum+n-1)/n-d;
}
vector<Box> grid(int i,ll step){
 vector<Box> r;
 for(ll l=edge[i];l<edge[i+1];l+=step)r.push_back({l,min(l+step,edge[i+1])});
 return r;
}
ll paircost(int i,int j,ll step,ll vs){
 ll ans=0;
 vector<Box>Z;for(ll v=a;v>D*48/1000;v-=vs)Z.push_back({v-vs,v});
 auto gx=grid(i,step),gy=grid(j,step);
 for(Box x:gx)for(Box y:gy){
  if(x.u<y.u)continue;
  auto W=best_mask(x,y,{0,0});
  ll best=mullo(4*rate<true,false>(x,y,{0,0},W,a),D,a),debit=0;
  for(auto z:Z){
   auto B=best_mask(x,y,z);
   ll u=rate<false,true>(x,y,z,B,0);
   debit+=up((i128)4*u*D*(z.u-z.l),z.u*z.l);
   best=max(best,mullo(4*rate<true,false>(x,y,{0,0},W,z.l),D,z.l)-debit);
  }
  // exact area down-round at scale M, not T
  ans+=(i128)best*4*(x.u-x.l)*(y.u-y.l)*(M/T)/((x.l+x.u)*(y.l+y.u)*(1+(x.u==y.u)));
 }
 return ans;
}
ll triplecost(int i,int j,int k,ll step){
 ll ans=0;
 auto gx=grid(i,step),gy=grid(j,step),gz=grid(k,step);
 for(Box x:gx)for(Box y:gy)for(Box z:gz){
  if(x.u<y.u||y.u<z.u)continue;
  auto B=best_mask(x,y,z);
  ll u=mulup(4*rate<false,false>(x,y,z,B,a),D,a)*(M/T);
  for(Box t:{x,y,z})u=mulup(u,(t.u-t.l)*(t.u+t.l),2*t.u*t.l);
  ans+=up(u,x.u==z.u?6:1+(x.u==y.u||y.u==z.u));
 }
 return ans;
}
int main(int argc,char**argv){
 pre();ll step=D/atoi(argv[1]),vs=D/atoi(argv[2]),ts=D/atoi(argv[3]);int i,j,k;
 vector<array<int,3>> jobs;
 while(cin>>i>>j>>k)jobs.push_back({i,j,k});
 #pragma omp parallel for schedule(dynamic)
 for(size_t p=0;p<jobs.size();p++){
  auto [x,y,z]=jobs[p];
  ll price=z<0?paircost(x,y,step,vs):triplecost(x,y,z,ts);
  #pragma omp critical
  cout<<x<<" "<<y<<" "<<z<<" "<<price<<"\n"<<flush;
 }
}

