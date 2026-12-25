// cloud maps for the desert skies. out: RGBA8 W x H; R sunlit part, G ambient part, B spare, A cover. v: 0 top (zenith) .. 1 horizon with el=(pi/2)*(1-v)^P
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define P 1.55f
static inline unsigned hs(int x,int y,int z){ unsigned h=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u; h=(h^(h>>13))*1274126177u; return h^(h>>16);} 
static inline float g(unsigned h,float x,float y,float z){ switch(h&15){case 0:return x+y;case 1:return -x+y;case 2:return x-y;case 3:return -x-y;case 4:return x+z;case 5:return -x+z;case 6:return x-z;case 7:return -x-z;case 8:return y+z;case 9:return -y+z;case 10:return y-z;case 11:return -y-z;case 12:return x+y;case 13:return -y+z;case 14:return -x+y;default:return -y-z;} }
static inline float n3(float x,float y,float z){ int i=(int)floorf(x),j=(int)floorf(y),k=(int)floorf(z); float a=x-i,b=y-j,c=z-k; float u=a*a*a*(a*(a*6-15)+10),v=b*b*b*(b*(b*6-15)+10),w=c*c*c*(c*(c*6-15)+10);
 #define G(p,q,r) g(hs(i+p,j+q,k+r),a-p,b-q,c-r)
 float x00=G(0,0,0)+u*(G(1,0,0)-G(0,0,0)); float a1=G(0,0,0),a2=G(1,0,0),a3=G(0,1,0),a4=G(1,1,0),a5=G(0,0,1),a6=G(1,0,1),a7=G(0,1,1),a8=G(1,1,1); (void)x00;
 float p1=a1+u*(a2-a1),p2=a3+u*(a4-a3),p3=a5+u*(a6-a5),p4=a7+u*(a8-a7); float q1=p1+v*(p2-p1),q2=p3+v*(p4-p3); return q1+w*(q2-q1);} 
static float fb(float x,float y,float z,int o,float r){ float s=0,a=.5f; for(int i=0;i<o;i++){ s+=a*n3(x,y,z); x=x*2.03f+17.1f;y=y*2.03f+3.7f;z=z*2.03f+9.2f; a*=r;} return s; }
static float ss(float a,float b,float x){ float t=(x-a)/(b-a); t=t<0?0:t>1?1:t; return t*t*(3-2*t);} 
static float mixf(float a,float b,float t){return a+(b-a)*t;}
// high wisps
static float cirrus(float px,float pz,float ang,float cov,float sd){ float c=cosf(ang),s=sinf(ang); float x=px*c+pz*s,y=-px*s+pz*c; float wx=fb(x*.35f,y*.35f,sd,4,.5f)*1.6f,wy=fb(x*.35f+9,y*.35f,sd+4,4,.5f)*1.1f; x+=wx;y+=wy; float big=fb(x*.30f,y*.55f,sd+2,4,.5f); float f=fb(x*.55f,y*3.4f,sd+7,7,.62f); float ff=fb(x*2.2f,y*15.f,sd+11,5,.6f); float d=ss(-.10f+cov,.42f+cov,big+.62f*f+.20f*ff); return d*(.55f+.45f*ss(-.3f,.35f,f+ff*.6f)); }
// rippled mid-level sheet
static float alto(float px,float pz,float ang,float cov,float sd){ float c=cosf(ang),s=sinf(ang); float x=px*c+pz*s,y=-px*s+pz*c; float w=fb(x*.7f,y*.7f,sd,4,.5f); x+=w*.8f; y+=w*.6f; float big=fb(x*.45f,y*.45f,sd+3,4,.5f); float cell=1-fabsf(fb(x*4.2f,y*7.5f,sd+5,3,.5f))*3.2f; float det=fb(x*14,y*17,sd+8,4,.55f); return ss(.0f,.55f,big*1.5f+cov+ (cell-.45f)*.38f+det*.30f); }
typedef struct{float a,b;} fx2;
static float cumd(float x,float y,float z,float cov,float sd,int lo){ // y 0..1 in layer
 float b=fb(x*.55f,z*.55f,sd,3,.5f)*1.5f+cov; if(b<-.35f) return 0; float prof=ss(0,.09f,y)*(1-ss(.25f+.6f*ss(-.1f,.45f,b),.45f+.75f*ss(-.1f,.45f,b),y)); float d=b*1.25f+ fb(x*1.9f,y*1.5f,z*1.9f+sd,lo?3:6,.52f)*1.15f - .10f; d=d*prof-(1-prof)*.45f; return d<=0?0:(d>.35f?.35f:d)/.35f; }
int main(int c,char**v){ int W=atoi(v[1]),H=atoi(v[2]); const char*k=v[3]; float cov=atof(v[4]),ang=atof(v[5]),sd=atof(v[6]),sel=atof(v[7])*M_PI/180; float cov2=c>8?atof(v[8]):0; unsigned char*o=malloc((size_t)W*H*4); float SX=cosf(sel),SY=sinf(sel); // sun at u=.5 -> direction +x
 #pragma omp parallel for schedule(dynamic,8)
 for(int j=0;j<H;j++){ float el=(float)(M_PI/2)*powf(1-(j+.5f)/H,P); float se=sinf(el),ce=cosf(el); for(int i=0;i<W;i++){ float az=((i+.5f)/W-.5f)*2*M_PI; float dx=ce*cosf(az),dz=ce*sinf(az),dy=se; float R=0,Gc=0,A=0;
   { float R0=60.f; float b=R0*dy; float t=-b+sqrtf(b*b+2*R0*1.f+1.f); float px=dx*t,pz=dz*t; float fade=ss(0.012f,.10f,el); float d=0;
     if(k[0]=='c'||k[1]=='c') d=cirrus(px,pz,ang,cov,sd); if(k[0]=='a'){ float t2=t*1.9f; d=1-(1-d)*(1-alto(dx*t2,dz*t2,ang+.9f,cov2,sd+20)*.93f);} 
     A=d*mixf(.35f,1.f,fade)*ss(0,.03f,el); float dens=k[0]=='a'?A:A*.6f; R=mixf(1.f,.55f,dens*dens); Gc=mixf(1.f,.72f,dens); }
   if(k[0]=='u'){ // cumulus field
     float R0=900.f,h0=1.7f,h1=2.75f; float b=R0*dy; float t0=-b+sqrtf(b*b+2*R0*h0+h0*h0),t1=-b+sqrtf(b*b+2*R0*h1+h1*h1); if(t0<34.f){ int N=56; float dt=(t1-t0)/N; if(dt>.16f)dt=.16f; float T=1,cr=0,cg=0; float jit=(hs(i,j,3)&255)/255.f; for(int q=0;q<N*2&&T>.02f;q++){ float t=t0+(q+jit)*dt; if(t>t1)break; float X=dx*t,Z=dz*t,Y=(sqrtf((R0+dy*t)*(R0+dy*t)+(1-dy*dy)*t*t)-R0-h0)/(h1-h0); float d=cumd(X,Y,Z,cov2,sd,0); if(d>.01f){ float od=0; float st=.07f; for(int m=1;m<=6;m++){ float lt=st*m*(1+m*.25f); od+=cumd(X+SX*lt,Y+SY*lt/(h1-h0),Z,cov2,sd,1)*st*(1+m*.5f); } float li=.72f*expf(-od*9.f)+.28f*expf(-od*2.2f); float pw=1-expf(-d*3.5f-.15f); li*=mixf(.75f,1.f,pw); float amb=.45f+.55f*ss(0,1,Y); float a=1-expf(-d*dt*22.f); cr+=T*a*li; cg+=T*a*amb; T*=1-a; } }
      float ca=1-T; float hz=ss(34.f,20.f,t0); ca*=hz; if(ca>.002f){ float r=cr/(1-T),gg=cg/(1-T); float na=ca+A*(1-ca); R=(r*ca+R*A*(1-ca))/na; Gc=(gg*ca+Gc*A*(1-ca))/na; A=na; } } }
   unsigned char*p=o+((size_t)j*W+i)*4; float dith=((hs(i,j,9)&255)/255.f-.5f); p[0]=fminf(255,fmaxf(0,R*230+dith)); p[1]=fminf(255,fmaxf(0,Gc*230+dith)); p[2]=0; p[3]=fminf(255,fmaxf(0,A*255+dith)); } }
 fwrite(o,1,(size_t)W*H*4,stdout); }
