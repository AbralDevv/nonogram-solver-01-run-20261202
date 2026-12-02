import{chmodSync as cm,mkdirSync as md,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';import{join as jn}from'node:path';
const E=process.env,I=E.MAKEFUN_INPUT_DIR||'/input',O=E.MAKEFUN_OUTPUT_DIR||'/output',{abs,exp,log,max,min,pow}=Math;
const F=Float64Array,G=Int8Array,K=Int16Array,J=Int32Array,U=Uint8Array,f6=n=>new F(n),i8=n=>new G(n),i3=n=>new J(n),u8=n=>new U(n),S0=a=>a.slice();
const ps=t=>{const l=t.trim().split(/\r?\n/),[W,H]=l[0].trim().split(/\s+/).map(Number),c=s=>{const x=(s||'').trim();return!x||x==='0'?[]:x.split(/\s+/).map(Number)};return{W,H,R:l.slice(1,1+H).map(c),C:l.slice(1+H,1+H+W).map(c)}};
const mD=c=>{const k=c.length;if(!k)return{S:1,a:K.from([0]),b:K.from([-1])};let m=0,s=0;for(let j=0;j<k;j++)m+=c[j];const S=m+k,a=new K(S).fill(-1),b=new K(S).fill(-1);for(let j=0;j<k;j++){a[s]=s;b[s]=s+1;s++;for(let r=1;r<c[j];r++)b[s]=++s;a[s]=j<k-1?++s:s}return{S,a,b}};
const it=rd(I,{withFileTypes:!0}).filter(d=>d.isDirectory()).map(d=>d.name).sort().map(id=>({id,p:ps(rf(jn(I,id,'puzzle.txt'),'utf8'))}));
let L0=80;for(const{p}of it)L0=max(L0,p.W,p.H);
const Z=(L0+1)*(L0+2),al=f6(Z),bC=f6(L0+2),bN=f6(L0+2),pB=f6(L0),qB=f6(L0),bF=u8(Z),kC=u8(L0+2),kN=u8(L0+2),ch=i3(L0),vD=f6(Z),vP=new K(Z),vB=u8(Z);
const eL=(d,L,g,o,t)=>{
const{S,a,b}=d,sl=L-S+1,s1=S-1;if(sl<0)return-1;bF[0]=1;
for(let i=0;i<L;i++){const f=g[o+i*t],e0=f!==1,e1=f!==2,l=max(0,i-sl),h=min(i,s1),p=max(0,i+1-sl),q=min(i+1,s1),B=i*S,N=B+S;for(let s=p;s<=q;s++)bF[N+s]=0;let y=0;for(let s=l;s<=h;s++){if(!bF[B+s])continue;if(e0){const u=a[s];if(u>=p&&u<=q){bF[N+u]=1;y=1}}if(e1){const u=b[s];if(u>=p&&u<=q){bF[N+u]=1;y=1}}}if(!y)return-1}
if(!bF[L*S+s1])return-1;kN.fill(0,0,S);kN[s1]=1;let n=0;
for(let i=L-1;i>=0;i--){const x=o+i*t,f=g[x],e0=f!==1,e1=f!==2,l=max(0,i-sl),h=min(i,s1),p=max(0,i+1-sl),q=min(i+1,s1),B=i*S;let c0=0,c1=0;for(let s=l;s<=h;s++){const w=bF[B+s];let v=0;if(e0){const u=a[s];if(u>=p&&u<=q&&kN[u]){v=1;if(w)c0=1}}if(e1){const u=b[s];if(u>=p&&u<=q&&kN[u]){v=1;if(w)c1=1}}kC[s]=v}if(!c0&&!c1)return-1;if(!f){if(c1&&!c0)ch[n++]=(i<<2)|1;else if(c0&&!c1)ch[n++]=(i<<2)|2}kN.fill(0,0,l);for(let s=l;s<=h;s++)kN[s]=kC[s];kN.fill(0,h+1,S)}
return n};
const bL=(d,L,fx,il,he,ol,o,t,dm,sc=1)=>{
const{S,a,b}=d,sl=L-S+1,s1=S-1;if(sl<0)return 0;
for(let i=0;i<L;i++){const x=o+i*t,f=fx[x];if(f){pB[i]=f===1?1:0;qB[i]=1-pB[i]}else{let z=il[x]+(he?he[x]:0);z=z>9.2?9.2:z<-9.2?-9.2:z;pB[i]=1/(1+exp(-z));qB[i]=1-pB[i]}}
al[0]=1;
for(let i=0;i<L;i++){const l=max(0,i-sl),h=min(i,s1),p=max(0,i+1-sl),q=min(i+1,s1),B=i*S,N=B+S,pi=pB[i],qi=qB[i];for(let s=p;s<=q;s++)al[N+s]=0;for(let s=l;s<=h;s++){const w=al[B+s];if(!w)continue;const u0=a[s],u1=b[s];if(u0>=p&&u0<=q&&qi>0)al[N+u0]+=w*qi;if(u1>=p&&u1<=q&&pi>0)al[N+u1]+=w*pi}let m=0;for(let s=p;s<=q;s++)m+=al[N+s];if(!m)return 0;const iv=1/m;for(let s=p;s<=q;s++)al[N+s]*=iv}
if(!al[L*S+s1])return 0;bN.fill(0,0,S);bN[s1]=1;
for(let i=L-1;i>=0;i--){const l=max(0,i-sl),h=min(i,s1),p=max(0,i+1-sl),q=min(i+1,s1),B=i*S,pi=pB[i],qi=qB[i];let e0=0,e1=0,bs=0;for(let s=l;s<=h;s++){const w=al[B+s],u0=a[s],u1=b[s];let v=0;if(u0>=p&&u0<=q){const bn=bN[u0];if(bn>0){e0+=w*bn;if(qi>0)v+=qi*bn}}if(u1>=p&&u1<=q){const bn=bN[u1];if(bn>0){e1+=w*bn;if(pi>0)v+=pi*bn}}bC[s]=v;bs+=v}const x=o+i*t;if(!fx[x]&&(e0>0||e1>0)){const ln=!e1?-12:!e0?12:max(-12,min(12,log(e1/e0)*sc));ol[x]=ol[x]*(1-dm)+ln*dm}if(!bs)return 0;const iv=1/bs;bN.fill(0,0,l);for(let s=l;s<=h;s++)bN[s]=bC[s]*iv;bN.fill(0,h+1,S)}
return 1};
const pL=(d,L,fx,v,ol,o,t)=>{
const{S,a,b}=d,sl=L-S+1,s1=S-1,NG=-1e18;vD[0]=0;
for(let i=0;i<L;i++){const x=o+i*t,f=fx[x],w1=2*v[x]-1,e0=f!==1,e1=f!==2,l=max(0,i-sl),h=min(i,s1),p=max(0,i+1-sl),q=min(i+1,s1),B=i*S,N=B+S;for(let s=p;s<=q;s++)vD[N+s]=NG;for(let s=l;s<=h;s++){const w=vD[B+s];if(w<=NG*.5)continue;if(e0){const u=a[s];if(u>=p&&u<=q&&w>vD[N+u]){vD[N+u]=w;vP[N+u]=s;vB[N+u]=0}}if(e1){const u=b[s];if(u>=p&&u<=q&&w+w1>vD[N+u]){vD[N+u]=w+w1;vP[N+u]=s;vB[N+u]=1}}}}
for(let i=L,s=s1;i>0;i--){const x=i*S+s;ol[o+(i-1)*t]=vB[x];s=vP[x]}};
const oL=(g,o,t,L,c)=>{let j=0,r=0;for(let i=0;i<L;i++){if(g[o+i*t]===1)r++;else if(r){if(j>=c.length||c[j++]!==r)return 0;r=0}}if(r&&(j>=c.length||c[j++]!==r))return 0;return j===c.length?1:0};
const cB=(p,g,br,bc)=>{const{W,H,R,C}=p;let b=0;for(let y=0;y<H;y++){const o=oL(g,y*W,1,W,R[y]);if(br)br[y]=o?0:1;if(!o)b++}for(let x=0;x<W;x++){const o=oL(g,x,W,H,C[x]);if(bc)bc[x]=o?0:1;if(!o)b++}return b};
const sv0=(p,bd)=>{
const{W,H,R,C}=p,N=W*H,M=H+W,D=[...R.map(mD),...C.map(mD)];
let qS=256;while(qS<=M*2)qS<<=1;
const qM=qS-1,q=i3(qS),iq=u8(M),tr=i3(N+10),all=Array.from({length:M},(_,i)=>i),gB=i8(N).fill(2);
let wk=0,gBB=1e9;
const sv=(g,b)=>{if(b<gBB){gBB=b;gB.set(g)}},c0=g=>{let u=0;for(let i=0;i<N;i++)if(!g[i])u++;return u};
const pr=(g,ls,lm,tO,rn,cf)=>{
let h=0,t=0;for(let i=0;i<ls.length;i++){const id=ls[i];if(!iq[id]){iq[id]=1;q[t++&qM]=id}}
while(h!==t){const id=q[h++&qM];iq[id]=0;if(++wk>lm){while(h!==t)iq[q[h++&qM]]=0;return-2}
const r=id<H,L=r?W:H,o=r?id*W:id-H,s=r?1:W,n=eL(D[id],L,g,o,s);
if(n<0){if(cf)cf[id]++;while(h!==t)iq[q[h++&qM]]=0;return id}
for(let i=0;i<n;i++){const ps=ch[i]>>2,x=o+ps*s,oi=r?H+ps:ps;g[x]=ch[i]&3;if(tO)tr[tO.n++]=x;if(rn)rn[x]=id;if(!iq[oi]){iq[oi]=1;q[t++&qM]=oi}}}
return-1};
const ex=(ci,rn,ht)=>{const sn=u8(M),bf=[ci];sn[ci]=1;for(let bi=0;bi<bf.length;bi++){const id=bf[bi],r=id<H,L=r?W:H,o=r?id*W:id-H,s=r?1:W;for(let i=0;i<L;i++){const x=o+i*s,v=rn[x];if(v===-1)ht[x]++;else if(v>=0&&!sn[v]){sn[v]=1;bf.push(v)}}}};
const df=(g,gL,gC,cp,cf)=>{
const lm=min(bd,wk+cp),tO={n:0},P=[0,0];let ht=0;
const rc=()=>{
let bs=-1,bU=1e9,bS=-1;
for(let id=0;id<M;id++){const r=id<H,L=r?W:H,o=r?id*W:id-H,s=r?1:W;let u=0;for(let i=0;i<L;i++)if(!g[o+i*s])u++;if(u>0&&u<bU){bU=u;bS=-1;for(let i=0;i<L;i++){const x=o+i*s;if(!g[x]){const sc=gL?abs(gL[x]):1;if(sc>bS){bS=sc;bs=x}}}}}
if(bs<0)return!cB(p,g);if(wk>lm){ht=1;return 0}
const y=(bs/W)|0,x=bs%W,v0=gC?gC[bs]:(gL&&gL[bs]>=0?1:2);
for(let vi=0;vi<2;vi++){const mk=tO.n;g[bs]=vi?3-v0:v0;tr[tO.n++]=bs;P[0]=y;P[1]=H+x;const r=pr(g,P,lm,tO,0,cf);if(r===-2){ht=1;return 0}if(r===-1&&rc())return 1;if(wk>lm){ht=1;return 0}while(tO.n>mk)g[tr[--tO.n]]=0}
return 0};return{ok:rc(),hit:ht}};
const f1=(g,lm,rn,ht,mP=6)=>{
for(let ps=0;ps<mP&&wk<lm;ps++){let mv=0;for(let i=0;i<N&&wk<lm;i++){if(g[i])continue;const y=(i/W)|0,x=i%W,g1=S0(g),r1=rn?S0(rn):0;g1[i]=1;if(r1)r1[i]=-3;const c1=pr(g1,[y,H+x],lm,0,r1,0);if(c1===-2)return 0;const g2=S0(g),r2=rn?S0(rn):0;g2[i]=2;if(r2)r2[i]=-3;const c2=pr(g2,[y,H+x],lm,0,r2,0);if(c2===-2)return 0;if(c1>=0&&c2>=0){if(ht){ex(c1,r1,ht);ex(c2,r2,ht)}return-1}if(c1>=0){g.set(g2);if(rn)rn.set(r2);mv=1}else if(c2>=0){g.set(g1);if(rn)rn.set(r1);mv=1}else{const dt=[];for(let j=0;j<N;j++)if(!g[j]&&g1[j]&&g1[j]===g2[j]){g[j]=g1[j];if(rn)rn[j]=g1[j]===1?r1[j]:r2[j];dt.push((j/W)|0,H+j%W)}if(dt.length){const d2=pr(g,dt,lm,0,rn,0);if(d2===-2)return 0;if(d2>=0){if(ht)ex(d2,rn,ht);return-1}mv=1}}}if(!mv)break}
return 1};
const fx=i8(N);pr(fx,all,bd,0,0,0);
const uI=c0(fx);if(!uI&&!cB(p,fx))return{g:fx,wk};
if(uI<=60){const g=S0(fx);if(df(g,0,0,8e3,0).ok)return{g,wk}}
const mR=f6(N),mC=f6(N),tL=f6(N),cd=i8(N),bR=u8(H),b2=u8(W),pBC=i8(N),pBL=f6(N),xv=f6(N),p1=f6(N),rB=f6(N),p2=f6(N),rU=i3(H),cU=i3(W),hE=f6(N);
const sw=(g,r,c,h,dm,sc,ac)=>{for(let y=0;y<H;y++)if(!ac||rU[y]){wk++;if(!bL(D[y],W,g,c,h,r,y*W,1,dm,sc)&&ac)return 0}for(let x=0;x<W;x++)if(!ac||cU[x]){wk++;if(!bL(D[H+x],H,g,r,h,c,x,W,dm,sc)&&ac)return 0}return 1};
const uC=(g,r,c,h)=>{for(let i=0;i<N;i++)if(g[i]){cd[i]=g[i];tL[i]=g[i]===1?24:-24;if(h)h[i]=0}else{const z=r[i]+c[i]+(h?h[i]:0);tL[i]=z;cd[i]=z>=0?1:2}};
const sC=sd=>{mR.fill(0);for(let i=0,s=sd;i<N;i++){s^=s<<13;s^=s>>>17;s^=s<<5;mC[i]=(((s>>>0)/2**32)*2-1)*.02}};
const cR=g=>{let u=0;rU.fill(0);cU.fill(0);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!g[y*W+x]){u++;rU[y]++;cU[x]++}return u};
let pBB=1e9;
for(let t=1;t<=100&&wk<bd;t++){
sw(fx,mR,mC,0,.5,1,0);uC(fx,mR,mC,0);
const b=cB(p,cd,bR,b2);sv(cd,b);if(!b)return{g:S0(cd),wk};
if(b<pBB){pBB=b;pBC.set(cd);pBL.set(tL)}
if(t===35||t===70||t===100)for(const th of t===100?[14,10,6,3.5]:[14,6]){
const g=S0(fx);let lk=0;for(let i=0;i<N;i++)if(!g[i]&&mR[i]*mC[i]>0&&abs(tL[i])>=th){g[i]=cd[i];lk++}
if(lk<uI*.15&&uI>200)continue;
if(pr(g,all,min(bd,wk+3e3),0,0,0)===-1){const u=c0(g);if(!u&&!cB(p,g))return{g,wk};const dC=u<=150?6e3:(b<=35&&u<=450?5e3:0);if(dC&&df(g,tL,cd,dC,0).ok)return{g,wk}}
}}
if(pBB<=20&&wk<bd){cB(p,pBC,bR,b2);const g=S0(fx);for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!bR[y]&&!b2[x])g[y*W+x]=pBC[y*W+x];if(pr(g,all,min(bd,wk+5e3),0,0,0)===-1&&df(g,pBL,pBC,15e3,0).ok)return{g,wk}}
const rR=(zI,mI,bt=.5)=>{
for(let i=0;i<N;i++){const z=max(-8,min(8,zI[i]*.25));xv[i]=1/(1+exp(-z))}
for(let t=1;t<=mI&&wk<bd;t++){
for(let y=0;y<H;y++){wk+=.6;pL(D[y],W,fx,xv,p1,y*W,1)}
for(let i=0;i<N;i++)rB[i]=2*p1[i]-xv[i];
for(let x=0;x<W;x++){wk+=.6;pL(D[H+x],H,fx,rB,p2,x,W)}
let d0=0;for(let i=0;i<N;i++){const d=p2[i]-p1[i];if(d)d0++;xv[i]+=bt*d}
if(!d0){const g=i8(N);for(let i=0;i<N;i++)g[i]=p1[i]>.5?1:2;if(!cB(p,g))return g}
}return 0};
const bpd=(sc,sd,cp,mK)=>{
const bL=min(bd,wk+cp),g=S0(fx),sk=[];sC(sd);let cK=mK,st=0;
const bt=()=>{while(sk.length){const f=sk.pop();g.set(f.g);mR.set(f.r);mC.set(f.c);if(f.a){g[f.i]=f.a;if(pr(g,[(f.i/W)|0,H+f.i%W],bL,0,0,0)===-1)return 1}else{cK=max(1,f.k>>2);return 1}}return 0};
while(wk<bL){
st++;const u=cR(g);if(!u)return!cB(p,g)?g:0;
if(u<=350){const gD=S0(g);if(df(gD,tL,cd,min(12e3,bL-wk),0).ok)return gD;if(!bt())break;continue}
let ok=1;for(let t=1,nI=st===1?20:4;t<=nI&&wk<bL;t++){if(!sw(g,mR,mC,0,.5,sc,1)){ok=0;break}uC(g,mR,mC,0);const b=cB(p,cd);sv(cd,b);if(!b)return S0(cd)}
if(!ok){if(!bt())break;continue}
const cs=[];for(let i=0;i<N;i++)if(!g[i])cs.push([abs(mR[i]+mC[i])+(mR[i]*mC[i]>0?6:0),i]);
cs.sort((a,b)=>b[0]-a[0]);let K2=min(cK,cs.length,max(1,(u*.02)|0)),okB=0;
while(K2>1){const g2=S0(g),ls=[];for(let k=0;k<K2;k++){const x=cs[k][1];g2[x]=cd[x];ls.push((x/W)|0,H+x%W)}const r=pr(g2,ls,bL,0,0,0);if(r===-2)return 0;if(r===-1){if(sk.length<20)sk.push({g:S0(g),r:S0(mR),c:S0(mC),a:0,k:K2});g.set(g2);if(cK<mK)cK=min(mK,cK+2);okB=1;break}K2>>=1}
if(okB)continue;
const bs=cs[0][1],y=(bs/W)|0,x=bs%W,v0=cd[bs],g1=S0(g);g1[bs]=v0;const r1=pr(g1,[y,H+x],bL,0,0,0);if(r1===-2)break;
if(r1>=0){g[bs]=3-v0;if(pr(g,[y,H+x],bL,0,0,0)!==-1&&!bt())break;continue}
const g2=S0(g);g2[bs]=3-v0;const r2=pr(g2,[y,H+x],bL,0,0,0);if(r2===-2)break;
if(r2>=0){g.set(g1);continue}
if(sk.length<20)sk.push({g:S0(g),r:S0(mR),c:S0(mC),i:bs,a:3-v0});g.set(g1);
}return 0};
const wB=(cn,sc,sd,cp,th)=>{
const bL=min(bd,wk+cp),g=S0(fx);sC(sd);hE.fill(0);let fr=-6.8;
for(let t=1;t<=200&&wk<bL;t++){
let u=cR(g);if(!u)return!cB(p,g)?g:0;
if(u<=500&&(t%10===0||u<=220)){const gE=S0(g);if(f1(gE,min(bL,wk+1e4),0,0,4)===-1)return 0;const uE=c0(gE);if(!uE&&!cB(p,gE))return gE;if(uE<u){g.set(gE);u=uE}if(u<=320){const gD=S0(g);if(df(gD,tL,cd,min(12e3,bL-wk),0).ok)return gD}}
if(!sw(g,mR,mC,hE,.5,sc,1))break;uC(g,mR,mC,hE);
const b=cB(p,cd);sv(cd,b);if(!b)return S0(cd);
fr+=.85;for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(g[i])continue;const d=cn===0?y+x:cn===1?H-1-y+W-1-x:cn===2?y+W-1-x:H-1-y+x;hE[i]=max(-8,min(8,(fr>d?min(.85,1-pow(.985,(fr-d)*1.5)):0)*tL[i]))}
if(t>=20&&t%4===0){const cs=[];for(let i=0;i<N;i++)if(!g[i]){const r=mR[i],c=mC[i];if(r*c>0&&abs(r)>=th*.4&&abs(c)>=th*.4&&abs(r+c)>=th)cs.push([min(abs(r),abs(c))+abs(r+c),i])}
if(cs.length){cs.sort((a,b)=>b[0]-a[0]);let K2=min(30,cs.length,max(1,(u*.025)|0));while(K2>=1){const g2=S0(g),ls=[];for(let k=0;k<K2;k++){const x=cs[k][1];g2[x]=cd[x];ls.push((x/W)|0,H+x%W)}const r=pr(g2,ls,bL,0,0,0);if(r===-2)return 0;if(r===-1){g.set(g2);for(let i=0;i<N;i++)if(g[i])hE[i]=0;break}if(K2===1){const x=cs[0][1];g[x]=3-cd[x];hE[x]=0;if(pr(g,[(x/W)|0,H+x%W],bL,0,0,0)!==-1)return 0;break}K2>>=1}}}
}return 0};
const rn=i3(N),ht=i3(N);
const rp=(sn,cp)=>{
const rL=min(bd,wk+cp),cC=S0(sn.cd),sR=sn.mR,sC2=sn.mC,sS=sn.st,cf=f6(N),ul=u8(N);let cM=sn.mb;
for(let i=0;i<N;i++)cf[i]=sS[i]*5+(sR[i]*sC2[i]>0?min(abs(sR[i]),abs(sC2[i])):-50);
cB(p,cC,bR,b2);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!fx[i]&&(bR[y]||b2[x]||sR[i]*sC2[i]<=0))ul[i]=1}
const rR2=f6(N),rC=f6(N),rh=f6(N),rP=i8(N),rS=i3(N),cT=i8(N),rB2=i8(N),rT=f6(N),dC=i3(M);
const uK=()=>{const cc=[];for(let i=0;i<N;i++)if(ht[i]&&!ul[i]&&!fx[i])cc.push(i);if(!cc.length)return 0;cc.sort((a,b)=>cf[a]-cf[b]);for(let k=0;k<min(cc.length,max(4,cc.length>>3));k++)ul[cc[k]]=1;return 1};
for(let st=1;st<=28&&wk<rL;st++){
const g=S0(fx);rn.fill(-2);for(let i=0;i<N;i++)if(!fx[i]&&!ul[i]){g[i]=cC[i];rn[i]=-1}
const co=pr(g,all,rL,0,rn,0);if(co===-2)break;if(co>=0){ht.fill(0);ex(co,rn,ht);if(!uK())break;continue}
const u0=c0(g);if(!u0&&!cB(p,g))return g;
ht.fill(0);if(u0<=1800&&f1(g,min(rL,wk+22e3),rn,ht,6)===-1){if(!uK())break;continue}
const u1=c0(g);if(!u1&&!cB(p,g))return g;
let rBB=1e9;
if(u1<=3500&&wk<rL){cR(g);rR2.fill(0);rC.fill(0);rh.fill(0);rP.fill(0);rS.fill(0);for(let t=1,rI=u1>500?75:35;t<=rI&&wk<rL;t++){if(!sw(g,rR2,rC,rh,.5,1,1))break;const rh2=t<18?0:min(.85,(t-18)*.018);for(let i=0;i<N;i++){if(g[i]){cT[i]=g[i];continue}const tot=rR2[i]+rC[i]+rh[i],sg=tot>=0?1:2;cT[i]=sg;if(sg===rP[i]&&rR2[i]*rC[i]>0&&abs(rR2[i])>2&&abs(rC[i])>2)rS[i]++;else rS[i]=0;rP[i]=sg;if(u1>300)rh[i]=max(-8,min(8,rh2*tot))}const b=cB(p,cT);sv(cT,b);if(b<rBB){rBB=b;rB2.set(cT);for(let i=0;i<N;i++)rT[i]=rR2[i]+rC[i]+rh[i]}if(!b)return S0(cT)}}
if(u1<=1500&&wk<rL){dC.fill(0);const rs=df(g,rBB<1e9?rT:0,rBB<1e9?rB2:cC,min(18e3,rL-wk),dC);if(rs.ok)return g;if(rs.hit&&rBB<1e9&&u1>120&&wk<rL)for(const th of[10,6,3]){const g2=S0(g);let ad=0;for(let i=0;i<N;i++)if(!g2[i]&&rR2[i]*rC[i]>0&&abs(rT[i])>=th){g2[i]=rB2[i];ad++}if(ad&&pr(g2,all,min(rL,wk+3e3),0,0,0)===-1){const u2=c0(g2);if(!u2&&!cB(p,g2))return g2;if(u2<=400&&df(g2,rT,rB2,min(1e4,rL-wk),0).ok)return g2}}const cU2=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(!fx[i]&&!ul[i]&&(dC[y]||dC[H+x]))cU2.push(i)}if(cU2.length){cU2.sort((a,b)=>cf[a]-cf[b]);for(let k=0;k<min(cU2.length,30);k++)ul[cU2[k]]=1;continue}}
if(rBB<cM&&u1>200){cM=rBB;cB(p,rB2,bR,b2);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(ul[i]&&!fx[i]){cC[i]=rB2[i];const r=rR2[i],c=rC[i];cf[i]=rS[i]*5+(r*c>0?min(abs(r),abs(c)):-50);if(!bR[y]&&!b2[x]&&r*c>0&&min(abs(r),abs(c))>=2)ul[i]=0}}continue}
break}return 0};
const sc=[[0,.9,.5,180,3],[1,.9,.5,180,20],[2,.9,.5,180,37],[3,.9,.5,180,54],[0,.65,.4,220,101],[2,.65,.4,220,137],[1,1.25,.45,160,173],[3,1.25,.45,160,211]];
const pS=i8(N),sk=i3(N),df2=[];let rT2=0;
for(let si=0;si<sc.length&&wk<bd;si++){
if(si===1)for(const fn of[()=>wB(1,1,20,32e3,8),()=>bpd(1,13,35e3,25),()=>bpd(.9,7,24e3,40)])if(wk<bd){const r=fn();if(r)return{g:r,wk}}
if(si===4&&df2.length){df2.sort((a,b)=>a.mb-b.mb);for(let di=0;di<min(2,df2.length)&&wk<bd;di++){const r=rp(df2[di],55e3);if(r)return{g:r,wk}}df2.length=0}
const[cn,sp,dm,its,sd]=sc[si];sC(sd);hE.fill(0);pS.fill(0);sk.fill(0);
let cM=1e9;const sCd=i8(N),sMR=f6(N),sMC=f6(N),sHE=f6(N),sSt=i3(N);
for(let t=1;t<=its&&wk<bd;t++){
sw(fx,mR,mC,hE,dm,1,0);const fr=(t-8)*sp;
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(fx[i]){cd[i]=fx[i];hE[i]=0;continue}const tot=mR[i]+mC[i]+hE[i],sg=tot>=0?1:2;cd[i]=sg;if(sg===pS[i]&&mR[i]*mC[i]>0&&abs(mR[i])>2&&abs(mC[i])>2)sk[i]++;else sk[i]=0;pS[i]=sg;const d=cn===0?y+x:cn===1?H-1-y+W-1-x:cn===2?y+W-1-x:H-1-y+x;hE[i]=max(-8.5,min(8.5,(fr>d?min(.92,1-pow(.985,(fr-d)*1.5)):0)*tot))}
const b=cB(p,cd);sv(cd,b);if(!b)return{g:S0(cd),wk};
if(b<cM){cM=b;sCd.set(cd);sMR.set(mR);sMC.set(mC);sHE.set(hE);sSt.set(sk)}
}
const sn={mb:cM,cd:sCd,mR:sMR,mC:sMC,hE:sHE,st:sSt};
if(cM<=6&&wk<bd){if(!rT2){rT2=1;const zI=f6(N);for(let i=0;i<N;i++)zI[i]=sMR[i]+sMC[i]+sHE[i];const r3=rR(zI,200,.5);if(r3)return{g:r3,wk}}if(si===0&&wk<bd){const r=rp(sn,55e3);if(r)return{g:r,wk}}else df2.push(sn)}else if(cM<=25)df2.push(sn);
}
if(df2.length&&wk<bd){df2.sort((a,b)=>a.mb-b.mb);for(let di=0;di<min(2,df2.length)&&wk<bd;di++){const r=rp(df2[di],55e3);if(r)return{g:r,wk}}}
return{g:gB,wk}};
it.sort((a,b)=>a.p.W*a.p.H-b.p.W*b.p.H||(a.id<b.id?-1:1));
let rm=72e4;
for(let i=0;i<it.length;i++){const{id,p}=it[i],bd=max(2e4,(rm/(it.length-i))|0),{g,wk}=sv0(p,bd);rm=max(0,rm-wk);let t='';for(let y=0;y<p.H;y++){for(let x=0;x<p.W;x++)t+=g[y*p.W+x]===1?'#':'.';t+='\n'}const s=jn(O,id),f=jn(s,'solution.txt');md(s,{recursive:!0});wf(f,t,{mode:0o644});try{cm(f,0o644)}catch{}}
