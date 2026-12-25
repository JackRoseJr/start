#define main skymain
#include "sky.c"
#undef main
int main(int c,char**v){ int W=4096,H=1024; unsigned char*o=malloc((size_t)W*H*3); float pole[3]={.62f,.42f,-.66f}; float pl=sqrtf(pole[0]*pole[0]+pole[1]*pole[1]+pole[2]*pole[2]); for(int i=0;i<3;i++)pole[i]/=pl; float core[3]={.55f,.30f,.70f}; float d0=core[0]*pole[0]+core[1]*pole[1]+core[2]*pole[2]; for(int i=0;i<3;i++)core[i]-=pole[i]*d0; pl=sqrtf(core[0]*core[0]+core[1]*core[1]+core[2]*core[2]); for(int i=0;i<3;i++)core[i]/=pl;
 #pragma omp parallel for schedule(dynamic,8)
 for(int j=0;j<H;j++){ float el=(float)(M_PI/2)*powf(1-(j+.5f)/H,P),ce=cosf(el),se=sinf(el); for(int i=0;i<W;i++){ float az=((i+.5f)/W-.5f)*2*M_PI; float x=ce*cosf(az),z=ce*sinf(az),y=se; float lat=x*pole[0]+y*pole[1]+z*pole[2],cg=x*core[0]+y*core[1]+z*core[2];
  float w=fb(x*3,y*3,z*3,4,.5f)*.10f; lat+=w; float bulge=ss(.55f,1.f,cg); float wid=.13f+.10f*bulge; float band=expf(-(lat/wid)*(lat/wid)); float cl=fb(x*7,y*7,z*7+4,6,.58f); float b=band*(.42f+.75f*bulge+.9f*cl*(.5f+.5f*band)); 
  float dl=lat+fb(x*5+9,y*5,z*5,5,.55f)*.16f; float dust=expf(-(dl/.045f)*(dl/.045f))*ss(-.25f,.30f,fb(x*9,y*9,z*9+2,6,.6f)+.25f)*(.55f+.45f*bulge); float dd=ss(.05f,.45f,fb(x*13,y*13,z*13+7,5,.6f)+.1f)*band*.45f; b*=(1-.88f*dust)*(1-dd); if(b<0)b=0;
  float st=0; { float g1=n3(x*260,y*260,z*260); st=ss(.42f,.72f,g1)*band*.30f; float g2=n3(x*140,y*140,z*140+3); st+=ss(.45f,.72f,g2)*band*.25f; }
  float r=b*(.95f+.25f*bulge)+st*.8f, gg=b*(.86f+.10f*bulge)+st*.8f, bb=b*(.92f-.12f*bulge)+st*.9f; float neb=ss(.30f,.6f,fb(x*8+30,y*8,z*8,5,.5f))*band*.25f; r+=neb*.9f; bb+=neb*.45f; unsigned char*p=o+((size_t)j*W+i)*3; float di=(hs(i,j,1)&255)/255.f-.5f; p[0]=fminf(255,fmaxf(0,sqrtf(r)*200+di)); p[1]=fminf(255,fmaxf(0,sqrtf(gg)*200+di)); p[2]=fminf(255,fmaxf(0,sqrtf(bb)*200+di)); } }
 fwrite(o,1,(size_t)W*H*3,stdout); }
