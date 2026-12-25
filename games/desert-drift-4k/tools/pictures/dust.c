#define main skymain
#include "sky.c"
#undef main
#define S 256
static float dens(float x,float y,float z,float sd){ float r=sqrtf(x*x+y*y*1.15f+z*z); float n=fb(x*1.7f+sd*5,y*1.7f,z*1.7f+sd*3,6,.55f); float w=fb(x*.9f+sd,y*.9f+7,z*.9f,3,.5f); float d=(.70f+w*.55f-r)*2.0f+n*1.75f; d*=ss(1.0f,.78f,r); return d<=0?0:(d>1?1:d);} 
int main(){ int W=S*4; unsigned char*o=calloc(W*W,4);
 #pragma omp parallel for schedule(dynamic,2) collapse(2)
 for(int t=0;t<16;t++) for(int j=0;j<S;j++) for(int i=0;i<S;i++){ float x=((i+.5f)/S*2-1)*1.02f,y=(1-(j+.5f)/S*2)*1.02f,sd=t*1.37f+.3f; float T=1,R=0,L=0,U=0,D=0,B=0,F=0; int N=36; float dz=2.f/N; if(x*x+y*y<1.02f) for(int q=0;q<N&&T>.01f;q++){ float z=1-(q+.5f)*dz; float d=dens(x,y,z,sd); if(d<=.003f)continue; float a=1-expf(-d*dz*5.5f); float od[6]={0}; float dv[6][3]={{1,0,0},{-1,0,0},{0,1,0},{0,-1,0},{0,0,1},{0,0,-1}}; for(int k=0;k<6;k++) for(int m=1;m<=5;m++){ float s=.075f*m*(1+.25f*m); od[k]+=dens(x+dv[k][0]*s,y+dv[k][1]*s,z+dv[k][2]*s,sd)*.075f*(1+.5f*m); } 
   #define TL(k) (.75f*expf(-od[k]*4.f)+.25f*expf(-od[k]*1.3f))
   R+=T*a*TL(0);L+=T*a*TL(1);U+=T*a*TL(2);D+=T*a*TL(3);F+=T*a*TL(4);B+=T*a*TL(5); T*=1-a; }
  float A=1-T; unsigned char*p=o+(((t/4)*S+j)*W+(t%4)*S+i)*4; if(A>.002f){ float k=1/A; p[0]=127.5f+127*fminf(1,fmaxf(-1,(R-L)*k*1.3f)); p[1]=127.5f+127*fminf(1,fmaxf(-1,(U-D)*k*1.3f)); p[2]=255*fminf(1,B*k); } else {p[0]=p[1]=127;p[2]=128;} p[3]=255*A; }
 fwrite(o,1,W*W*4,stdout); }
