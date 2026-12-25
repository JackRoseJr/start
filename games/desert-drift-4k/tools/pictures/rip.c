#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
static unsigned s=12345; static inline float rf(){ s^=s<<13;s^=s>>17;s^=s<<5; return (s>>8)*(1.f/16777216.f);}
int main(int c,char**v){ int N=512; float L0=atof(v[1]),b=atof(v[2]),q=atof(v[3]),D=atof(v[4]); int T=atoi(v[5]); float*h=malloc(4*N*N),*g=malloc(4*N*N); for(int i=0;i<N*N;i++)h[i]=(rf()-.5f)*.4f;
 for(int t=0;t<T;t++){
  #pragma omp parallel for
  for(int y=0;y<N;y++)for(int x=0;x<N;x++){int u=((y+N-1)&(N-1))*N,d=((y+1)&(N-1))*N,l=(x+N-1)&(N-1),r=(x+1)&(N-1); float n4=h[u+x]+h[d+x]+h[y*N+l]+h[y*N+r],n8=h[u+l]+h[u+r]+h[d+l]+h[d+r]; g[y*N+x]=h[y*N+x]*(1-D)+D*(n4/6+n8/12);}
  memcpy(h,g,4*N*N);
  for(int y=0;y<N;y++){ float*r=h+y*N,*o=g+y*N; for(int x=0;x<N;x++)o[x]=r[x]-q; for(int x=0;x<N;x++){float L=L0+b*tanhf(r[x]*.5f)*2.f+ (rf()-.5f)*1.0f; if(L<0)L=0; float p=x+L; int i=(int)p; float f=p-i; o[i&(N-1)]+=q*(1-f); o[(i+1)&(N-1)]+=q*f;} }
  memcpy(h,g,4*N*N);
 }
 fwrite(h,4,N*N,stdout); }
