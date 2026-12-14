// Fixed-point composite trapezoid for the two restricted Rosser masses.
// C++17; no floating-point arithmetic or nonstandard dependencies.
#include <algorithm>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>
using I = std::int64_t;
static constexpr int n=1200, M=74800, M0=49300, T=24900;
static constexpr I Q=100000000000000LL;
int main(){
    std::vector<I> A(M+1,Q),B(M+1,Q),C(M+1),D(M+1);
    for(int i=n; i<T; ++i){
        const int j=i+1;
        for(int m=0;m<=M;++m){
            C[m]=A[m];
            if(m>3*i){
                const I r=std::min(3,m-3*i);
                C[m] -= (r*(6-r)*B[m-i])/(18*i) + (r*r*D[m-j])/(18*j);
            }
            D[m]=B[m] - (m>=i?A[m-i]:Q)/(2*i) - (m>=j?C[m-j]:Q)/(2*j);
            assert(C[m]>-30*Q && C[m]<30*Q && D[m]>-30*Q && D[m]<30*Q);
        }
        A.swap(C);
        B.swap(D);
    }
    std::cout<<A[M]<<" "<<B[M0]<<" "<<Q<<"\n";
}