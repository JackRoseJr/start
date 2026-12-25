#include <math.h>
#include <stdint.h>
#include <string.h>
// rasterise triangles in texture space, interpolating k attributes per texel
void raster(int nt,const float*uv,const float*at,int k,int W,int H,float*out,uint8_t*mask){
 for(int t=0;t<nt;t++){const float*u=uv+t*6,*a=at+t*3*k;float x0=u[0],y0=u[1],x1=u[2],y1=u[3],x2=u[4],y2=u[5];float d=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(fabsf(d)<1e-9f)continue;
  int ax=floorf(fminf(x0,fminf(x1,x2))-1),bx=ceilf(fmaxf(x0,fmaxf(x1,x2))+1),ay=floorf(fminf(y0,fminf(y1,y2))-1),by=ceilf(fmaxf(y0,fmaxf(y1,y2))+1);if(ax<0)ax=0;if(ay<0)ay=0;if(bx>=W)bx=W-1;if(by>=H)by=H-1;
  float l0=hypotf(x1-x2,y1-y2)/fabsf(d),l1=hypotf(x2-x0,y2-y0)/fabsf(d),l2=hypotf(x0-x1,y0-y1)/fabsf(d);
  for(int y=ay;y<=by;y++)for(int x=ax;x<=bx;x++){float px=x+.5f,py=y+.5f;float w1=((px-x0)*(y2-y0)-(x2-x0)*(py-y0))/d,w2=((x1-x0)*(py-y0)-(px-x0)*(y1-y0))/d,w0=1-w1-w2;
   int in=w0>=0&&w1>=0&&w2>=0;if(!in&&(w0<-l0*.75f||w1<-l1*.75f||w2<-l2*.75f))continue;int i=y*W+x;if(mask[i]==2||(mask[i]==1&&!in))continue;mask[i]=in?2:1;
   for(int j=0;j<k;j++)out[i*k+j]=w0*a[j]+w1*a[k+j]+w2*a[2*k+j];}}}
static inline float h3(int x,int y,int z){uint32_t h=x*374761393u+y*668265263u+z*2147483647u;h=(h^(h>>13))*1274126177u;h^=h>>16;return (h&0xffffff)/16777215.f;}
static float vn(float x,float y,float z){int ix=floorf(x),iy=floorf(y),iz=floorf(z);float fx=x-ix,fy=y-iy,fz=z-iz;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);fz=fz*fz*(3-2*fz);
 #define L(a,b,t) ((a)+((b)-(a))*(t))
 return L(L(L(h3(ix,iy,iz),h3(ix+1,iy,iz),fx),L(h3(ix,iy+1,iz),h3(ix+1,iy+1,iz),fx),fy),L(L(h3(ix,iy,iz+1),h3(ix+1,iy,iz+1),fx),L(h3(ix,iy+1,iz+1),h3(ix+1,iy+1,iz+1),fx),fy),fz);}
void fbm(int n,const float*p,float f,int oct,float sx,float sy,float sz,float seed,float*out){for(int i=0;i<n;i++){float a=.5f,s=0,t=0,q=f;for(int o=0;o<oct;o++){s+=a*vn(p[i*3]*q*sx+seed*17.3f+o*5.1f,p[i*3+1]*q*sy+seed*9.7f,p[i*3+2]*q*sz-seed*4.1f);t+=a;a*=.5f;q*=2.03f;}out[i]=s/t;}}
